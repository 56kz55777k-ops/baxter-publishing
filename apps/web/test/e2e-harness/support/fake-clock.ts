/**
 * Test-only controllable monotonic clock for the conflict-deadline tests. Time moves only when `run()` fires
 * the next due timer; between timers every pending microtask is flushed. No real sleeps, no wall-clock reads.
 */
import type { DeadlineClock } from './conflict-deadline';

const drainMicrotasks = () => new Promise<void>((resolve) => setImmediate(resolve));

export class FakeClock implements DeadlineClock {
  private t = 0;
  private seq = 0;
  private timers = new Map<number, { at: number; fn: () => void }>();

  now() {
    return this.t;
  }
  setTimeout(fn: () => void, ms: number) {
    const id = ++this.seq;
    this.timers.set(id, { at: this.t + Math.max(0, ms), fn });
    return id;
  }
  clearTimeout(handle: unknown) {
    this.timers.delete(handle as number);
  }
  /** A simulated asynchronous operation taking `ms` of clock time. */
  sleep(ms: number) {
    return new Promise<void>((resolve) => void this.setTimeout(resolve, ms));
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
  /** Fire due timers in time order (ties: creation order) until none remain, or until `until` is reached. */
  async run(until = Infinity) {
    await drainMicrotasks();
    for (;;) {
      let next: [number, { at: number; fn: () => void }] | null = null;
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

export type Settled<T> = { state: 'pending' } | { state: 'resolved'; value: T; at: number } | { state: 'rejected'; error: unknown; at: number };

/** Track a promise against the fake clock: run every timer, then report how (and when) it settled. */
export async function settleWith<T>(clock: FakeClock, p: Promise<T>, until = Infinity): Promise<Settled<T>> {
  let s: Settled<T> = { state: 'pending' };
  p.then(
    (value) => (s = { state: 'resolved', value, at: clock.now() }),
    (error: unknown) => (s = { state: 'rejected', error, at: clock.now() }),
  );
  await clock.run(until);
  return s;
}

/** A never-settling browser read. */
export const stalled = <T>() => new Promise<T>(() => {});
