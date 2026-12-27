/**
 * Test-only: a bounded, monotonic poll used by `Editor.waitForConflictRestore` (harness.ts), kept free of
 * Playwright so it can be exercised deterministically with a controlled clock (conflict-deadline.test.ts).
 *
 * Semantics (one deadline for the whole operation):
 * - The deadline is fixed once, at entry: `deadline = clock.now() + deadlineMs`.
 * - A read is begun only while `clock.now() < deadline`. Every read — the first one included — races a guard timer
 *   for the remaining budget; a read still pending when the deadline is reached ends the poll ("pending at expiry").
 * - The clock decides, never the timer. Real timers can fire about a millisecond early, or late. A guard that
 *   wakes early is re-armed for what remains of the SAME deadline, and the pending read is kept; a read that
 *   completes late, before a late guard has run, is judged by its completion time.
 * - A sample is accepted only if `ok(sample)` holds AND it completed strictly before the deadline
 *   (`completedAt < deadline`). A clean sample completing at or after the deadline is a failure ("late").
 *   Boundary: elapsed 999 ms with a 1000 ms deadline passes; 1000 ms and later fail.
 * - The pause between reads is `min(intervalMs, remaining)`; when the pause ends at or after the deadline no
 *   further read is begun.
 * - A read that rejects while it is still awaited ends the poll as a failure carrying the error message (also when
 *   the rejection is late but the guard's callback is later still: a failure either way, with its cause kept).
 * - A read that settles after the poll has ended is ignored (its result and rejection are both absorbed), so it
 *   can neither change the outcome nor cause an unhandled rejection.
 * - Every timer is cleared on every exit path.
 * `boundedDiagnostic` applies the same rules to its own, separate deadline.
 * Both deadlines are TEST SYNCHRONIZATION budgets, not editor performance requirements. They bound what is
 * accepted, not when the caller resumes: a blocked event loop can deliver any outcome later.
 */

export interface DeadlineClock {
  now(): number;
  setTimeout(fn: () => void, ms: number): unknown;
  clearTimeout(handle: unknown): void;
}

/** Monotonic clock for real runs. */
export const realClock: DeadlineClock = {
  now: () => performance.now(),
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
};

type Raced<T> = { kind: 'value'; value: T; at: number } | { kind: 'error'; message: string; at: number } | { kind: 'expired' };

/**
 * Run `read` once against a fixed deadline. Resolves with how it settled and when, or `expired` once the clock
 * has reached the deadline with the read still pending. A settlement can carry `at >= deadline` when the
 * guard's callback is late: the caller must compare. Never rejects; anything after the outcome is absorbed.
 */
function raceDeadline<T>(read: () => Promise<T>, deadline: number, clock: DeadlineClock): Promise<Raced<T>> {
  return new Promise((resolve) => {
    let done = false;
    let guard: unknown;
    const finish = (r: Raced<T>) => {
      if (done) return;
      done = true;
      clock.clearTimeout(guard);
      resolve(r);
    };
    const arm = () => {
      // whole milliseconds, at least 1: a re-armed guard always waits, and does not wake early by rounding
      guard = clock.setTimeout(() => {
        if (clock.now() >= deadline) finish({ kind: 'expired' });
        else arm();
      }, Math.max(1, Math.ceil(deadline - clock.now())));
    };
    arm();
    let p: Promise<T>;
    try {
      p = Promise.resolve(read());
    } catch (e) {
      p = Promise.reject(e);
    }
    p.then(
      (value) => finish({ kind: 'value', value, at: clock.now() }),
      (e: unknown) => finish({ kind: 'error', message: e instanceof Error ? e.message : String(e), at: clock.now() }),
    );
  });
}

export type PollFailureReason = 'not-clean-at-deadline' | 'pending-at-expiry' | 'late-clean-sample' | 'read-error';

export type PollOutcome<S> =
  | { ok: true; first: S; last: S; samples: number; elapsedMs: number }
  | {
      ok: false;
      reason: PollFailureReason;
      /** null when no read completed before the poll ended. */
      first: S | null;
      last: S | null;
      /** Reads that completed (in time or late). */
      samples: number;
      elapsedMs: number;
      /** A read had been begun and had not settled when the poll ended. */
      pendingAtExpiry: boolean;
      /** A sample that satisfied `ok` but completed at or after the deadline (reason late-clean-sample). */
      late: { sample: S; completedAtMs: number } | null;
      readError: string | null;
    };

export async function pollUntilDeadline<S>(opts: {
  read: () => Promise<S>;
  ok: (sample: S) => boolean;
  deadlineMs: number;
  intervalMs?: number;
  clock?: DeadlineClock;
}): Promise<PollOutcome<S>> {
  const clock = opts.clock ?? realClock;
  const interval = opts.intervalMs ?? 20;
  const start = clock.now();
  const deadline = start + opts.deadlineMs;
  let first: S | null = null;
  let last: S | null = null;
  let samples = 0;
  const fail = (reason: PollFailureReason, extra: { pendingAtExpiry?: boolean; late?: { sample: S; completedAtMs: number } | null; readError?: string | null } = {}): PollOutcome<S> => ({
    ok: false,
    reason,
    first,
    last,
    samples,
    elapsedMs: clock.now() - start,
    pendingAtExpiry: extra.pendingAtExpiry ?? false,
    late: extra.late ?? null,
    readError: extra.readError ?? null,
  });

  const pause = (ms: number) => new Promise<void>((resolve) => void clock.setTimeout(resolve, ms));

  for (;;) {
    if (clock.now() >= deadline) return fail('not-clean-at-deadline');
    const r = await raceDeadline(opts.read, deadline, clock);
    if (r.kind === 'expired') return fail('pending-at-expiry', { pendingAtExpiry: true });
    if (r.kind === 'error') return fail('read-error', { readError: r.message });
    samples++;
    if (first === null) first = r.value;
    last = r.value;
    const inTime = r.at < deadline;
    if (opts.ok(r.value)) {
      if (inTime) return { ok: true, first: first as S, last: r.value, samples, elapsedMs: r.at - start };
      return fail('late-clean-sample', { late: { sample: r.value, completedAtMs: r.at - start } });
    }
    if (!inTime) return fail('not-clean-at-deadline');
    await pause(Math.min(interval, deadline - clock.now()));
  }
}

/**
 * Bounded diagnostic read, with its own deadline `ms` after entry. A value or an error counts only if it
 * settled strictly before that deadline; anything at or after it is `timed-out` and discarded, even when the
 * guard's callback has not run yet. Never rejects; a later settlement is absorbed.
 */
export async function boundedDiagnostic<T>(
  read: () => Promise<T>,
  ms: number,
  clock: DeadlineClock = realClock,
): Promise<{ status: 'ok'; value: T } | { status: 'timed-out' } | { status: 'error'; message: string }> {
  const deadline = clock.now() + ms;
  const r = await raceDeadline(read, deadline, clock);
  if (r.kind === 'expired' || r.at >= deadline) return { status: 'timed-out' };
  return r.kind === 'value' ? { status: 'ok', value: r.value } : { status: 'error', message: r.message };
}
