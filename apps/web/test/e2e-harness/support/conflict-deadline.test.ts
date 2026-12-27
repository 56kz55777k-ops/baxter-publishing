/**
 * Deterministic tests of the conflict-restore deadline utility (conflict-deadline.ts), on a controlled clock.
 * The helper the browser tests use (Editor.waitForConflictRestore) is exercised separately in
 * conflict-restore-helper.test.ts.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { boundedDiagnostic, pollUntilDeadline } from './conflict-deadline';
import { FakeClock, settleWith, stalled } from './fake-clock';

type S = { clean: boolean; n: number };

/** Simulated reads: each step takes `ms` of clock time and yields `clean`, or stalls, or rejects. */
function reads(clock: FakeClock, steps: Array<{ ms: number; clean: boolean } | 'stall' | { ms: number; error: string }>) {
  const starts: number[] = [];
  let i = 0;
  const read = () => {
    const step = steps[Math.min(i, steps.length - 1)];
    const n = i++;
    starts.push(clock.now());
    if (step === 'stall') return stalled<S>();
    return clock.sleep(step.ms).then(() => {
      if ('error' in step) throw new Error(step.error);
      return { clean: step.clean, n };
    });
  };
  return { read, starts };
}

let unhandled: unknown[] = [];
const onUnhandled = (e: unknown) => unhandled.push(e);
beforeEach(() => {
  unhandled = [];
  process.on('unhandledRejection', onUnhandled);
});
afterEach(() => {
  process.off('unhandledRejection', onUnhandled);
});

describe('pollUntilDeadline — one monotonic deadline for the whole wait', () => {
  it('A: a clean first sample well inside the deadline passes', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 30, clean: true }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', value: { ok: true, samples: 1, elapsedMs: 30 } });
    expect(c.pendingTimers()).toBe(0);
  });

  it('B: unclean samples, then a clean one inside the deadline, pass', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 30, clean: false }, { ms: 30, clean: false }, { ms: 30, clean: false }, { ms: 30, clean: true }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    // reads at 0, 50, 100, 150 (30 ms read + 20 ms pause); clean at 180
    expect(s).toMatchObject({ state: 'resolved', value: { ok: true, samples: 4, elapsedMs: 180 } });
    expect(r.starts).toEqual([0, 50, 100, 150]);
    expect(c.pendingTimers()).toBe(0);
  });

  it("C: Codex's reproduction — unclean at 950, 20 ms pause, 550 ms read, clean at 1520 — fails at the deadline", async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 950, clean: false }, { ms: 550, clean: true }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'pending-at-expiry', pendingAtExpiry: true, samples: 1, elapsedMs: 1000 } });
    expect(r.starts).toEqual([0, 970]);
    expect(c.now()).toBe(1520); // the late clean read did complete afterwards — and changed nothing
    expect(s.state === 'resolved' && s.value.ok).toBe(false);
  });

  it('D: a clean first read that completes after the deadline fails', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 1200, clean: true }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'pending-at-expiry', samples: 0, first: null, last: null } });
  });

  it('E: a first read that never resolves fails at the deadline', async () => {
    const c = new FakeClock();
    const r = reads(c, ['stall']);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'pending-at-expiry', pendingAtExpiry: true, samples: 0 } });
    expect(c.pendingTimers()).toBe(0);
  });

  it('F: a later read that never resolves fails at the deadline', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 30, clean: false }, 'stall']);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'pending-at-expiry', samples: 1, last: { clean: false } } });
  });

  it('G: a pause reaching the deadline begins no further read', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 990, clean: false }, { ms: 1, clean: true }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    // unclean at 990; the pause is cut to the remaining 10 ms; at 1000 no read is begun
    expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'not-clean-at-deadline', samples: 1, pendingAtExpiry: false } });
    expect(r.starts).toEqual([0]);
    expect(c.pendingTimers()).toBe(0);
  });

  it('I: a pending read that resolves or rejects after the timeout changes nothing and is not unhandled', async () => {
    for (const late of [{ ms: 400, clean: true }, { ms: 400, error: 'page closed' }] as const) {
      const c = new FakeClock();
      const r = reads(c, [{ ms: 700, clean: false }, late]);
      const p = pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c });
      const s = await settleWith(c, p);
      expect(s).toMatchObject({ state: 'resolved', at: 1000, value: { ok: false, reason: 'pending-at-expiry', samples: 1 } });
      expect(c.now()).toBe(1120); // the late read settled after the outcome
      expect(await p).toBe(s.state === 'resolved' ? s.value : null); // the same, final object
    }
    await new Promise((r) => setImmediate(r));
    expect(unhandled).toEqual([]);
  });

  it('a read that rejects before the deadline ends the wait with its error', async () => {
    const c = new FakeClock();
    const r = reads(c, [{ ms: 30, clean: false }, { ms: 30, error: 'Execution context was destroyed' }]);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', at: 80, value: { ok: false, reason: 'read-error', readError: 'Execution context was destroyed', samples: 1 } });
  });

  describe('K: the boundary — a clean sample must complete strictly before the deadline', () => {
    it.each([
      [999, true],
      [1000, false],
      [1001, false],
    ])('clean read completing at %i ms → passes: %s', async (ms, passes) => {
      const c = new FakeClock();
      const r = reads(c, [{ ms, clean: true }]);
      const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
      expect(s.state).toBe('resolved');
      if (s.state !== 'resolved') return;
      expect(s.value.ok).toBe(passes);
      if (!s.value.ok) expect(['pending-at-expiry', 'late-clean-sample']).toContain(s.value.reason);
      expect(c.pendingTimers()).toBe(0);
    });

    it('a later clean read completing at 999 passes; one completing at 1000 fails', async () => {
      for (const [last, passes] of [[29, true], [30, false]] as const) {
        const c = new FakeClock();
        const r = reads(c, [{ ms: 950, clean: false }, { ms: last, clean: true }]); // 950 + 20 + last
        const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
        expect(s.state === 'resolved' && s.value.ok).toBe(passes);
      }
    });
  });

  describe('M: the deadline timer has not run yet when the read completes — the clock decides, not the timer', () => {
    /** Reads that complete with the clock moved on by `ms` while the deadline timer is still waiting to fire. */
    const stallReads = (c: FakeClock, steps: Array<{ ms: number; clean: boolean }>) => {
      let i = 0;
      return async () => {
        const step = steps[i++];
        c.stall(step.ms);
        return { clean: step.clean, n: i };
      };
    };

    it.each([
      [999, true],
      [1000, false],
      [1001, false],
      [1520, false],
    ])('clean first read completing at %i ms → passes: %s', async (ms, passes) => {
      const c = new FakeClock();
      const s = await settleWith(c, pollUntilDeadline({ read: stallReads(c, [{ ms, clean: true }]), ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
      expect(s).toMatchObject({
        state: 'resolved',
        value: passes
          ? { ok: true, elapsedMs: ms }
          : { ok: false, reason: 'late-clean-sample', pendingAtExpiry: false, samples: 1, late: { sample: { clean: true }, completedAtMs: ms } },
      });
      expect(c.pendingTimers()).toBe(0);
    });

    it("Codex's timings (950, pause 20, 550) with a late timer: the clean read at 1520 is refused", async () => {
      const c = new FakeClock();
      const read = stallReads(c, [{ ms: 950, clean: false }, { ms: 550, clean: true }]);
      const s = await settleWith(c, pollUntilDeadline({ read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
      expect(s).toMatchObject({ state: 'resolved', value: { ok: false, reason: 'late-clean-sample', samples: 2, first: { clean: false }, late: { completedAtMs: 1520 } } });
      expect(c.pendingTimers()).toBe(0);
    });

    it('an unclean read completing late ends the wait without another read', async () => {
      const c = new FakeClock();
      const read = stallReads(c, [{ ms: 1200, clean: false }]);
      const s = await settleWith(c, pollUntilDeadline({ read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
      expect(s).toMatchObject({ state: 'resolved', value: { ok: false, reason: 'not-clean-at-deadline', samples: 1, late: null } });
      expect(c.pendingTimers()).toBe(0);
    });
  });

  it('L: a valid restoration delayed 400 ms passes', async () => {
    const c = new FakeClock();
    const steps = Array.from({ length: 20 }, (_, i) => ({ ms: 30, clean: i * 50 + 30 >= 400 }));
    const r = reads(c, steps);
    const s = await settleWith(c, pollUntilDeadline({ read: r.read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));
    expect(s).toMatchObject({ state: 'resolved', value: { ok: true, elapsedMs: 430 } });
  });
});

describe('boundedDiagnostic', () => {
  it('returns the value, a timeout or the error — never rejects, absorbs late settlement', async () => {
    const c = new FakeClock();
    expect(await settleWith(c, boundedDiagnostic(() => c.sleep(10).then(() => 'tl'), 250, c))).toMatchObject({ state: 'resolved', value: { status: 'ok', value: 'tl' } });
    expect(await settleWith(c, boundedDiagnostic(() => stalled(), 250, c))).toMatchObject({ state: 'resolved', value: { status: 'timed-out' } });
    expect(await settleWith(c, boundedDiagnostic(() => c.sleep(10).then(() => Promise.reject(new Error('gone'))), 250, c))).toMatchObject({
      state: 'resolved',
      value: { status: 'error', message: 'gone' },
    });
    expect(await settleWith(c, boundedDiagnostic(() => c.sleep(400).then(() => Promise.reject(new Error('late'))), 250, c))).toMatchObject({
      state: 'resolved',
      value: { status: 'timed-out' },
    });
    expect(c.pendingTimers()).toBe(0);
    await new Promise((r) => setImmediate(r));
    expect(unhandled).toEqual([]);
  });
});

describe('N: the deadline guard wakes early — the clock decides, and the original deadline stands', () => {
  const poll = (c: FakeClock, read: () => Promise<S>) => settleWith(c, pollUntilDeadline({ read, ok: (x) => x.clean, deadlineMs: 1000, clock: c }));

  it("Codex's reproduction: unclean at 950, pause 20, guard early at 998.8, clean at 999 → success with two reads", async () => {
    const c = new FakeClock();
    c.wakeEarly(1000, 998.8);
    const r = reads(c, [{ ms: 950, clean: false }, { ms: 29, clean: true }]);
    expect(await poll(c, r.read)).toMatchObject({ state: 'resolved', at: 999, ownTimers: 0, value: { ok: true, samples: 2, elapsedMs: 999 } });
    expect(r.starts).toEqual([0, 970]);
    expect(c.now()).toBe(999); // the replacement guard was cleared: nothing was left to run
  });

  it.each([
    ['one early wake', [998.8]],
    ['several early wakes', [500.5, 998.8, 999.2, 999.6]],
  ])('first read, %s, clean at 999.7 → success', async (_n, wakes) => {
    const c = new FakeClock();
    c.wakeEarly(1000, ...wakes);
    const r = reads(c, [{ ms: 999.7, clean: true }]);
    expect(await poll(c, r.read)).toMatchObject({ state: 'resolved', at: 999.7, ownTimers: 0, value: { ok: true, samples: 1 } });
    expect(r.starts).toEqual([0]);
    expect(c.now()).toBe(999.7);
  });

  it.each([1000, 1001])('early guard, then a clean sample at %i → failure', async (ms) => {
    const c = new FakeClock();
    c.wakeEarly(1000, 998.8);
    const r = reads(c, [{ ms, clean: true }]);
    const s = await poll(c, r.read);
    expect(s).toMatchObject({ state: 'resolved', ownTimers: 0, value: { ok: false } });
    if (s.state !== 'resolved') return;
    expect(s.at).toBeGreaterThanOrEqual(1000);
    expect(s.at).toBeLessThan(1001);
    expect(r.starts).toEqual([0]);
  });

  it('several early wakes and a stalled read → failure at the genuine deadline, one read, no spinning', async () => {
    const c = new FakeClock();
    c.wakeEarly(1000, 400.4, 998.8, 999.2, 999.6);
    const armed = vi.spyOn(c, 'setTimeout');
    const r = reads(c, ['stall']);
    const s = await poll(c, r.read);
    expect(s).toMatchObject({ state: 'resolved', ownTimers: 0, value: { ok: false, reason: 'pending-at-expiry', pendingAtExpiry: true, samples: 0 } });
    if (s.state !== 'resolved') return;
    expect(s.at).toBeGreaterThanOrEqual(1000);
    expect(s.at).toBeLessThan(1001);
    expect(armed).toHaveBeenCalledTimes(5); // the first guard and one per early wake
    for (const [, ms] of armed.mock.calls) expect(Number.isInteger(ms) && ms >= 1).toBe(true);
    expect(r.starts).toEqual([0]);
  });

  it('an unclean sample at 999.5 after an early wake begins no read at the deadline', async () => {
    const c = new FakeClock();
    c.wakeEarly(1000, 998.8);
    const r = reads(c, [{ ms: 999.5, clean: false }, { ms: 0.1, clean: true }]);
    expect(await poll(c, r.read)).toMatchObject({ state: 'resolved', at: 1000, ownTimers: 0, value: { ok: false, reason: 'not-clean-at-deadline', samples: 1 } });
    expect(r.starts).toEqual([0]);
  });

  it('a read rejecting in budget after a re-arm keeps its error and leaves no timer', async () => {
    const c = new FakeClock();
    c.wakeEarly(1000, 998.8);
    const r = reads(c, [{ ms: 999, error: 'Execution context was destroyed' }]);
    expect(await poll(c, r.read)).toMatchObject({ state: 'resolved', at: 999, ownTimers: 0, value: { ok: false, reason: 'read-error', readError: 'Execution context was destroyed' } });
    expect(c.now()).toBe(999);
  });

  it('a rejection at 1200 before the late guard has run is a failure that keeps its cause', async () => {
    const c = new FakeClock();
    const s = await poll(c, async () => {
      c.stall(1200);
      throw new Error('page closed');
    });
    expect(s).toMatchObject({ state: 'resolved', at: 1200, ownTimers: 0, value: { ok: false, reason: 'read-error', readError: 'page closed', elapsedMs: 1200 } });
  });

  it.each([
    ['resolution', { ms: 1400, clean: true }],
    ['rejection', { ms: 1400, error: 'page closed' }],
  ] as const)('a %s after the genuine expiry is ignored', async (_n, late) => {
    const c = new FakeClock();
    c.wakeEarly(1000, 998.8);
    const p = pollUntilDeadline({ read: reads(c, [late]).read, ok: (x) => x.clean, deadlineMs: 1000, clock: c });
    const s = await settleWith(c, p);
    expect(s).toMatchObject({ state: 'resolved', ownTimers: 0, value: { ok: false, reason: 'pending-at-expiry', samples: 0 } });
    expect(s.state === 'resolved' && s.at).toBeLessThan(1001);
    expect(c.now()).toBe(1400);
    expect(await p).toBe(s.state === 'resolved' ? s.value : null);
    await new Promise((r) => setImmediate(r));
    expect(unhandled).toEqual([]);
  });
});

describe('O: the diagnostic has its own monotonic deadline', () => {
  const diag = (c: FakeClock, read: () => Promise<string>) => settleWith(c, boundedDiagnostic(read, 250, c));
  const ok = { status: 'ok', value: 'tl' };
  const timedOut = { status: 'timed-out' };

  it.each([
    [10, ok],
    [249, ok],
    [250, timedOut],
    [251, timedOut],
  ])('a value at %d ms', async (ms, want) => {
    // with the timer on schedule, and with its callback late (only the clock can tell)
    const c = new FakeClock();
    const s = await diag(c, () => c.sleep(ms).then(() => 'tl'));
    expect(s).toMatchObject({ state: 'resolved', ownTimers: 0 });
    expect(s.state === 'resolved' && s.value).toEqual(want);
    const c2 = new FakeClock();
    const s2 = await diag(c2, async () => (c2.stall(ms), 'tl'));
    expect(s2).toMatchObject({ state: 'resolved', at: ms, ownTimers: 0 });
    expect(s2.state === 'resolved' && s2.value).toEqual(want);
  });

  it("Codex's reproduction: 400 ms pass before the late timer callback, then the value arrives → timed-out", async () => {
    const c = new FakeClock();
    const s = await diag(c, async () => (c.stall(400), 'tl'));
    expect(s).toMatchObject({ state: 'resolved', at: 400, ownTimers: 0 });
    expect(s.state === 'resolved' && s.value).toEqual(timedOut);
  });

  it('an early wake, then a value in budget → accepted, the replacement guard cleared', async () => {
    const c = new FakeClock();
    c.wakeEarly(250, 100.5, 248.8);
    expect(await diag(c, () => c.sleep(249).then(() => 'tl'))).toMatchObject({ state: 'resolved', at: 249, ownTimers: 0, value: ok });
    expect(c.now()).toBe(249);
  });

  it('repeated early wakes and a stalled diagnostic → timed-out at its genuine deadline', async () => {
    const c = new FakeClock();
    c.wakeEarly(250, 100.5, 248.8, 249.4);
    const s = await diag(c, () => stalled());
    expect(s).toMatchObject({ state: 'resolved', ownTimers: 0, value: timedOut });
    expect(s.state === 'resolved' && s.at).toBeGreaterThanOrEqual(250);
    expect(s.state === 'resolved' && s.at).toBeLessThan(251);
  });

  it('an error in budget is preserved: asynchronous, after an early wake, and synchronous', async () => {
    const c = new FakeClock();
    c.wakeEarly(250, 248.8);
    expect(await diag(c, () => c.sleep(249).then(() => Promise.reject(new Error('gone'))))).toMatchObject({ state: 'resolved', at: 249, ownTimers: 0, value: { status: 'error', message: 'gone' } });
    const c2 = new FakeClock();
    const thrown = await diag(c2, () => {
      throw new Error('sync');
    });
    expect(thrown).toMatchObject({ state: 'resolved', at: 0, ownTimers: 0, value: { status: 'error', message: 'sync' } });
  });

  it.each([250, 400])('a rejection at %i ms, before the late timer callback → timed-out, not an error', async (ms) => {
    const c = new FakeClock();
    const s = await diag(c, async () => {
      c.stall(ms);
      throw new Error('late');
    });
    expect(s).toMatchObject({ state: 'resolved', at: ms, ownTimers: 0 });
    expect(s.state === 'resolved' && s.value).toEqual(timedOut);
  });

  it('a value or rejection after the timeout changes nothing and is not unhandled', async () => {
    for (const settle of [() => 'tl', () => Promise.reject(new Error('late'))]) {
      const c = new FakeClock();
      const p = boundedDiagnostic(() => c.sleep(400).then(settle), 250, c);
      const s = await settleWith(c, p);
      expect(s).toMatchObject({ state: 'resolved', at: 250, ownTimers: 0, value: timedOut });
      expect(c.now()).toBe(400);
      expect(await p).toEqual(timedOut);
    }
    await new Promise((r) => setImmediate(r));
    expect(unhandled).toEqual([]);
  });
});
