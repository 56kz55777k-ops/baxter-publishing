/**
 * Test-only: a bounded, monotonic poll used by `Editor.waitForConflictRestore` (harness.ts), kept free of
 * Playwright so it can be exercised deterministically with a controlled clock (conflict-deadline.test.ts).
 *
 * Semantics (one deadline for the whole operation):
 * - The deadline is fixed once, at entry: `deadline = clock.now() + deadlineMs`.
 * - A read is begun only while `clock.now() < deadline`. Every read — the first one included — races a timer for
 *   the remaining budget; a read still pending when that timer fires ends the poll ("pending at expiry").
 * - A sample is accepted only if `ok(sample)` holds AND it completed strictly before the deadline
 *   (`completedAt < deadline`). A clean sample completing at or after the deadline is a failure ("late").
 *   Boundary: elapsed 999 ms with a 1000 ms deadline passes; 1000 ms and later fail.
 * - The pause between reads is `min(intervalMs, remaining)`; when the pause ends at or after the deadline no
 *   further read is begun.
 * - A read that rejects before the deadline ends the poll as a failure carrying the error message.
 * - A read that settles after the poll has ended is ignored (its result and rejection are both absorbed), so it
 *   can neither change the outcome nor cause an unhandled rejection.
 * - Every timer is cleared on every exit path.
 * The deadline is a TEST SYNCHRONIZATION budget, not an editor performance requirement.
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

  /** One read raced against the remaining budget. */
  const readOnce = () =>
    new Promise<{ kind: 'sample'; sample: S; at: number } | { kind: 'expired' } | { kind: 'error'; message: string }>((resolve) => {
      let done = false;
      const guard = clock.setTimeout(() => {
        if (done) return;
        done = true;
        resolve({ kind: 'expired' });
      }, Math.max(0, deadline - clock.now()));
      let p: Promise<S>;
      try {
        p = Promise.resolve(opts.read());
      } catch (e) {
        p = Promise.reject(e);
      }
      p.then(
        (sample) => {
          if (done) return; // late: the poll already ended; ignored
          done = true;
          clock.clearTimeout(guard);
          resolve({ kind: 'sample', sample, at: clock.now() });
        },
        (e: unknown) => {
          if (done) return; // late rejection absorbed
          done = true;
          clock.clearTimeout(guard);
          resolve({ kind: 'error', message: e instanceof Error ? e.message : String(e) });
        },
      );
    });

  const pause = (ms: number) => new Promise<void>((resolve) => void clock.setTimeout(resolve, ms));

  for (;;) {
    if (clock.now() >= deadline) return fail('not-clean-at-deadline');
    const r = await readOnce();
    if (r.kind === 'expired') return fail('pending-at-expiry', { pendingAtExpiry: true });
    if (r.kind === 'error') return fail('read-error', { readError: r.message });
    samples++;
    if (first === null) first = r.sample;
    last = r.sample;
    const inTime = r.at < deadline;
    if (opts.ok(r.sample)) {
      if (inTime) return { ok: true, first: first as S, last: r.sample, samples, elapsedMs: r.at - start };
      return fail('late-clean-sample', { late: { sample: r.sample, completedAtMs: r.at - start } });
    }
    if (!inTime) return fail('not-clean-at-deadline');
    await pause(Math.min(interval, deadline - clock.now()));
  }
}

/**
 * Bounded diagnostic read: resolves with the value, or a status when it fails or does not settle within
 * `ms`. Never rejects; a later settlement is absorbed.
 */
export function boundedDiagnostic<T>(
  read: () => Promise<T>,
  ms: number,
  clock: DeadlineClock = realClock,
): Promise<{ status: 'ok'; value: T } | { status: 'timed-out' } | { status: 'error'; message: string }> {
  return new Promise((resolve) => {
    let done = false;
    const guard = clock.setTimeout(() => {
      if (done) return;
      done = true;
      resolve({ status: 'timed-out' });
    }, ms);
    let p: Promise<T>;
    try {
      p = Promise.resolve(read());
    } catch (e) {
      p = Promise.reject(e);
    }
    p.then(
      (value) => {
        if (done) return;
        done = true;
        clock.clearTimeout(guard);
        resolve({ status: 'ok', value });
      },
      (e: unknown) => {
        if (done) return;
        done = true;
        clock.clearTimeout(guard);
        resolve({ status: 'error', message: e instanceof Error ? e.message : String(e) });
      },
    );
  });
}
