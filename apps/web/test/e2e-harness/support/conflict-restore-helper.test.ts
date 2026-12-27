/**
 * Deterministic tests of the helper the browser tests actually call — Editor.waitForConflictRestore
 * (harness.ts) — with its browser reads replaced by simulated asynchronous samples on a controlled clock.
 * Written against the helper's public contract only, so the same file also runs against the pre-fix helper
 * (6e0d18c), which reads Date.now and page.waitForTimeout: both are routed to the same clock here.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConflictRestoreError, Editor } from '../harness';
import { FakeClock, settleWith, stalled } from './fake-clock';

const EXPECTED = { x: 20, y: 10, width: 40, height: 30, scaleX: 1, scaleY: 1 };
type Sample = { t: number; geom: Record<string, number>; pill: string | null; handles: number; banner: boolean; selected: string[] };
const clean = (): Omit<Sample, 't'> => ({ geom: { ...EXPECTED }, pill: null, handles: 0, banner: true, selected: [] });
const preview = (): Omit<Sample, 't'> => ({ geom: { ...EXPECTED, width: 59.5, height: 42.09 }, pill: '59.5 × 42.09 mm', handles: 0, banner: true, selected: [] });
const pillStays = (): Omit<Sample, 't'> => ({ ...clean(), pill: '59.5 × 42.09 mm' });
const handlesStay = (): Omit<Sample, 't'> => ({ ...clean(), handles: 1 });
const wrongScale = (): Omit<Sample, 't'> => ({ ...clean(), geom: { ...EXPECTED, scaleX: 1.01 } });

type Step = { ms: number; s: () => Omit<Sample, 't'>; lateTimer?: boolean } | 'stall' | { ms: number; error: string };
type Timeline = 'none' | 'ok' | 'stall' | 'error';

function setup(steps: Step[], timeline: Timeline = 'ok') {
  const clock = new FakeClock();
  vi.spyOn(Date, 'now').mockImplementation(() => clock.now());
  const starts: number[] = [];
  let i = 0;
  const page = {
    waitForTimeout: (ms: number) => clock.sleep(ms),
    // the only page.evaluate the helper itself makes is the timeline read
    evaluate: () => {
      if (timeline === 'none') return Promise.resolve(null);
      if (timeline === 'stall') return stalled();
      if (timeline === 'error') return Promise.reject(new Error('Target page, context or browser has been closed'));
      return Promise.resolve({ entries: [{ t: 1, cause: 'install' }], events: [] });
    },
  };
  const mock = { puts: [{ status: 409 }] };
  const ed = new Editor(page as never, mock as never, {} as never, 'basic' as never);
  (ed as unknown as { conflictSample: (id: string) => Promise<Sample> }).conflictSample = () => {
    const step = steps[Math.min(i++, steps.length - 1)];
    starts.push(clock.now());
    if (step === 'stall') return stalled<Sample>();
    if ('lateTimer' in step && step.lateTimer) {
      clock.stall(step.ms); // the read completes before any due timer has run
      return Promise.resolve({ t: clock.now(), ...step.s() });
    }
    return clock.sleep(step.ms).then(() => {
      if ('error' in step) throw new Error(step.error);
      return { t: clock.now(), ...step.s() };
    });
  };
  const wait = (opts: { deadlineMs?: number } = {}) => ed.waitForConflictRestore('rect-1', EXPECTED, { putsBefore: 0, clock, ...opts });
  return { clock, wait, starts };
}

function diag(s: { state: string; error?: unknown }) {
  expect(s.state).toBe('rejected');
  expect(s.error).toBeInstanceOf(ConflictRestoreError);
  return (s.error as ConflictRestoreError).diagnostics as Record<string, unknown> & { elapsedMs: number; samples: number };
}

let unhandled: unknown[] = [];
const onUnhandled = (e: unknown) => unhandled.push(e);
beforeEach(() => {
  unhandled = [];
  process.on('unhandledRejection', onUnhandled);
});
afterEach(() => {
  process.off('unhandledRejection', onUnhandled);
  vi.restoreAllMocks();
});

describe('Editor.waitForConflictRestore — the 1 s deadline bounds the whole wait', () => {
  it('A: clean first sample inside the deadline → success', async () => {
    const t = setup([{ ms: 30, s: clean }]);
    const s = await settleWith(t.clock, t.wait());
    expect(s).toMatchObject({ state: 'resolved', value: { samples: 1, elapsedMs: 30 } });
  });

  it('B: several unclean samples, then clean inside the deadline → success', async () => {
    const t = setup([{ ms: 30, s: preview }, { ms: 30, s: preview }, { ms: 30, s: pillStays }, { ms: 30, s: clean }]);
    const s = await settleWith(t.clock, t.wait());
    expect(s).toMatchObject({ state: 'resolved', value: { samples: 4 } });
  });

  it("C: Codex's reproduction — unclean at 950 ms, 20 ms pause, 550 ms read, clean at 1520 ms → fails", async () => {
    const t = setup([{ ms: 950, s: preview }, { ms: 550, s: clean }]);
    const s = await settleWith(t.clock, t.wait());
    const d = diag(s);
    expect(d).toMatchObject({ deadlineMs: 1000, pendingAtExpiry: true, samples: 1, geometryRestored: false, pillRemains: '59.5 × 42.09 mm' });
    expect(d.elapsedMs).toBeLessThan(1001);
    expect(s.state === 'rejected' && s.at).toBeLessThan(1520); // failed before the late clean read completed
  });

  it('D: the first read returns clean after the deadline → fails, reporting no completed sample', async () => {
    const t = setup([{ ms: 1200, s: clean }]);
    const d = diag(await settleWith(t.clock, t.wait()));
    expect(d).toMatchObject({ pendingAtExpiry: true, noSampleCompleted: true, samples: 0, first: null, last: null, geometryRestored: null });
  });

  it('E: the first read never resolves → fails at the deadline', async () => {
    const t = setup(['stall']);
    const s = await settleWith(t.clock, t.wait());
    const d = diag(s);
    expect(d).toMatchObject({ pendingAtExpiry: true, noSampleCompleted: true, timelineStatus: 'ok' });
    expect(s.state === 'rejected' && s.at).toBe(1000);
  });

  it('F: a later read never resolves → fails at the deadline with the last completed sample', async () => {
    const t = setup([{ ms: 30, s: preview }, 'stall']);
    const s = await settleWith(t.clock, t.wait());
    const d = diag(s);
    expect(d).toMatchObject({ pendingAtExpiry: true, samples: 1, last: { pill: '59.5 × 42.09 mm' } });
    expect(s.state === 'rejected' && s.at).toBe(1000);
  });

  it('G: a pause reaching the deadline begins no further read', async () => {
    const t = setup([{ ms: 990, s: preview }, { ms: 1, s: clean }]);
    const s = await settleWith(t.clock, t.wait());
    diag(s);
    expect(t.starts).toEqual([0]);
    expect(s.state === 'rejected' && s.at).toBe(1000);
  });

  describe('H: an unrestored state at expiry gives an informative failure', () => {
    it.each([
      ['geometry', preview, { geometryRestored: false }],
      ['scale', wrongScale, { geometryRestored: false }],
      ['pill', pillStays, { geometryRestored: true, pillRemains: '59.5 × 42.09 mm', handlesRemain: 0 }],
      ['handles', handlesStay, { geometryRestored: true, pillRemains: null, handlesRemain: 1 }],
    ])('%s', async (_n, s, want) => {
      const t = setup([{ ms: 30, s }]);
      const d = diag(await settleWith(t.clock, t.wait()));
      expect(d).toMatchObject({ ...want, expected: EXPECTED, deadlineMs: 1000, writesAfter: [409], puts: [409], timelineStatus: 'ok' });
      expect(d.samples).toBeGreaterThan(10);
      expect(d.first).not.toBeNull();
    });
  });

  it('I: a pending read settling after the timeout cannot change the failure or go unhandled', async () => {
    for (const late of [{ ms: 400, s: clean }, { ms: 400, error: 'Execution context was destroyed' }] as Step[]) {
      const t = setup([{ ms: 700, s: preview }, late]);
      const p = t.wait();
      const s = await settleWith(t.clock, p);
      diag(s);
      expect(t.clock.now()).toBe(1120); // the late read did settle, afterwards
      await expect(p).rejects.toBeInstanceOf(ConflictRestoreError);
      vi.restoreAllMocks();
    }
    await new Promise((r) => setImmediate(r));
    expect(unhandled).toEqual([]);
  });

  describe('J: diagnostics that stall or fail do not hold back the timeout', () => {
    it.each([
      ['stall', 'timed-out'],
      ['error', 'error: Target page, context or browser has been closed'],
      ['none', 'ok'],
    ] as const)('timeline %s', async (tl, status) => {
      const t = setup([{ ms: 30, s: preview }, 'stall'], tl);
      const s = await settleWith(t.clock, t.wait());
      const d = diag(s);
      expect(d).toMatchObject({ timelineStatus: status, pendingAtExpiry: true, geometryRestored: false });
      expect(s.state === 'rejected' && s.at).toBeLessThanOrEqual(1250); // deadline + the 250 ms diagnostic bound
    });
  });

  describe('K: boundary — a clean sample must complete strictly before the deadline', () => {
    it.each([
      [999, true],
      [1000, false],
      [1001, false],
    ])('clean first read completing at %i ms → passes: %s', async (ms, passes) => {
      const t = setup([{ ms, s: clean }]);
      const s = await settleWith(t.clock, t.wait());
      expect(s.state).toBe(passes ? 'resolved' : 'rejected');
    });
  });

  describe('M: the deadline timer has not run yet when the clean read completes', () => {
    it.each([
      ['first read at 999', [{ ms: 999, s: clean, lateTimer: true }], null],
      ['first read at 1000', [{ ms: 1000, s: clean, lateTimer: true }], 1000],
      ['first read at 1001', [{ ms: 1001, s: clean, lateTimer: true }], 1001],
      ["Codex's timings, clean at 1520", [{ ms: 950, s: preview, lateTimer: true }, { ms: 550, s: clean, lateTimer: true }], 1520],
    ] as Array<[string, Step[], number | null]>)('%s', async (_n, steps, lateAt) => {
      const t = setup(steps);
      const s = await settleWith(t.clock, t.wait());
      if (lateAt === null) return expect(s).toMatchObject({ state: 'resolved', value: { samples: 1, elapsedMs: 999 } });
      // restored, but too late: every condition holds and the wait still fails, saying why
      expect(diag(s)).toMatchObject({
        reason: 'late-clean-sample',
        lateCleanSampleAtMs: lateAt,
        pendingAtExpiry: false,
        noSampleCompleted: false,
        geometryRestored: true,
        pillRemains: null,
        handlesRemain: 0,
      });
    });
  });

  it('L: a valid restoration delayed 400 ms (the existing positive control) passes', async () => {
    const steps: Step[] = Array.from({ length: 20 }, (_, i) => ({ ms: 30, s: i * 50 + 30 >= 400 ? clean : preview }));
    const t = setup(steps);
    const s = await settleWith(t.clock, t.wait());
    expect(s).toMatchObject({ state: 'resolved', value: { elapsedMs: 430 } });
  });

  it('a read that fails before the deadline ends the wait with the read error', async () => {
    const t = setup([{ ms: 30, s: preview }, { ms: 30, error: 'Execution context was destroyed' }]);
    const d = diag(await settleWith(t.clock, t.wait()));
    expect(d).toMatchObject({ reason: 'read-error', readError: 'Execution context was destroyed', samples: 1 });
  });
});
