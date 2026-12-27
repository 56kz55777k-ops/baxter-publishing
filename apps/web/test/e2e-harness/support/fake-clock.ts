/**
 * Test-only controllable monotonic clock for the conflict-deadline tests. Time moves only when `run()` fires
 * the next due timer; between timers every pending microtask is flushed. No real sleeps, no wall-clock reads.
 */
import type { DeadlineClock } from './conflict-deadline';

const drainMicrotasks = () => new Promise<void>((resolve) => setImmediate(resolve));

export class FakeClock implements DeadlineClock {
  private t = 0;
  private seq = 0;
  private timers = new Map<number, { at: number; fn: () => void; simulated: boolean }>();
  private earlyWakes: Array<{ target: number; at: number }> = [];

  now() {
    return this.t;
  }
  setTimeout(fn: () => void, ms: number) {
    return this.schedule(fn, ms, false);
  }
  private schedule(fn: () => void, ms: number, simulated: boolean) {
    const id = ++this.seq;
    const due = this.t + Math.max(0, ms);
    // An early wake brings a callback forward, never the clock backwards: only wakes still ahead apply.
    const early = simulated ? undefined : this.earlyWakes.find((w) => due >= w.target && w.at > this.t && w.at < due);
    this.timers.set(id, { at: early?.at ?? due, fn, simulated });
    return id;
  }
  /**
   * Timers of the code under test that are due at or after `target` are dispatched early, at the next of
   * `ats` (ascending) still ahead when they are scheduled — as real timers can be, by about a millisecond.
   * Simulated operations (`sleep`) keep their exact times.
   */
  wakeEarly(target: number, ...ats: number[]) {
    for (const at of ats) this.earlyWakes.push({ target, at });
  }
  clearTimeout(handle: unknown) {
    this.timers.delete(handle as number);
  }
  /** A simulated asynchronous operation taking `ms` of clock time. */
  sleep(ms: number) {
    return new Promise<void>((resolve) => void this.schedule(resolve, ms, true));
  }
  /**
   * Time passes without any due timer firing, as when the event loop is blocked or a timer callback is late.
   * Lets a read complete after the deadline BEFORE the deadline timer has run.
   */
  stall(ms: number) {
    this.t += ms;
  }
  /** Timers still scheduled. */
  pendingTimers() {
    return this.timers.size;
  }
  /** Timers the code under test still has scheduled (simulated operations excluded). */
  ownTimers() {
    return [...this.timers.values()].filter((x) => !x.simulated).length;
  }
  /** Fire due timers in time order (ties: creation order) until none remain, or until `until` is reached. */
  async run(until = Infinity) {
    await drainMicrotasks();
    for (;;) {
      let next: [number, { at: number; fn: () => void; simulated: boolean }] | null = null;
      for (const e of this.timers) if (!next || e[1].at < next[1].at) next = e;
      if (!next || next[1].at > until) break;
      this.timers.delete(next[0]);
      this.t = Math.max(this.t, next[1].at);
      next[1].fn();
      await drainMicrotasks();
    }
    if (until !== Infinity) this.t = Math.max(this.t, until);
  }
}

export type Settled<T> = { state: 'pending' } | { state: 'resolved'; value: T; at: number; ownTimers: number } | { state: 'rejected'; error: unknown; at: number; ownTimers: number };

/** Track a promise against the fake clock: run every timer, then report how and when it settled, and how many timers it left. */
export async function settleWith<T>(clock: FakeClock, p: Promise<T>, until = Infinity): Promise<Settled<T>> {
  let s: Settled<T> = { state: 'pending' };
  p.then(
    (value) => (s = { state: 'resolved', value, at: clock.now(), ownTimers: clock.ownTimers() }),
    (error: unknown) => (s = { state: 'rejected', error, at: clock.now(), ownTimers: clock.ownTimers() }),
  );
  await clock.run(until);
  return s;
}

/** A never-settling browser read. */
export const stalled = <T>() => new Promise<T>(() => {});
