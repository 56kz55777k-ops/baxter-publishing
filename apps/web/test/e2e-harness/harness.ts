/**
 * Slice D stage 8A — shared helpers for the harness specs.
 *
 * Everything is read from the real application in the browser:
 * - geometry aim: the stage's approved `data-view` / `data-page-offsets`;
 * - live Konva state: `window.Konva` (Konva registers its own global; the app
 *   adds nothing for this);
 * - selection and the unit's ids: `data-selected-ids` / `data-unit-element-ids`,
 *   which exist only in a harness build (stage 8A seam; not Q6);
 * - saves: the Node-side mock.
 * Input is Playwright's real mouse and keyboard unless a step says otherwise.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- page-script globals (Konva's untyped stage, test counters) and loosely typed document elements */
import { expect, type Page, type BrowserContext } from '@playwright/test';
import type { EditorDoc } from '@baxter/domain';
import { EditorMock, fence, type Fence } from './mock';
import { fixtureDoc, type HarnessFixtureName } from './fixtures';
import { boundedDiagnostic, pollUntilDeadline, realClock, type DeadlineClock } from './support/conflict-deadline';

export type Anchor = 'top-left' | 'top-center' | 'top-right' | 'middle-left' | 'middle-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
export const ANCHORS: Anchor[] = ['top-left', 'top-center', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-center', 'bottom-right'];
export interface Box { x: number; y: number; width: number; height: number }

export const H = (mm: number) => Math.round(mm * 100);

/** This invocation's artifact directory (set per run by scripts/e2e-harness-run.mjs). */
export const RUN_DIR = process.env.HARNESS_RUN_DIR || '../../harness-artifacts';

/** The selection a click should commit never arrived; `diagnostics` says what the click hit and saw. */
export class ClickSelectionError extends Error {
  constructor(readonly id: string, readonly shift: boolean, readonly diagnostics: Record<string, unknown>) {
    super(`click(${id}${shift ? ', Shift' : ''}): the selection never arrived — ${JSON.stringify(diagnostics)}`);
    this.name = 'ClickSelectionError';
  }
}

/** The node never became hittable at its click point; no click was made. */
export class NodeNotHittableError extends Error {
  constructor(readonly id: string, readonly diagnostics: Record<string, unknown>) {
    super(`click(${id}): the node never became hittable at its click point, so it was not clicked — ${JSON.stringify(diagnostics)}`);
    this.name = 'NodeNotHittableError';
  }
}

/** After a conflict, the node did not return to the document within the deadline (see waitForConflictRestore). */
export class ConflictRestoreError extends Error {
  constructor(readonly id: string, readonly diagnostics: Record<string, unknown>) {
    super(`conflict restore(${id}): not restored within ${diagnostics.deadlineMs} ms — ${JSON.stringify(diagnostics)}`);
    this.name = 'ConflictRestoreError';
  }
}

export class Editor {
  constructor(readonly page: Page, readonly mock: EditorMock, readonly net: Fence, readonly fixture: HarnessFixtureName) {}

  /** Wait for the island, the canvas and a stable view (the stage fits after its first measure). */
  async ready() {
    await this.page.waitForSelector('[data-testid="spread-stage"] canvas', { timeout: 30_000 });
    let last = '';
    let since = Date.now();
    for (;;) {
      const v = await this.page.evaluate(() => {
        const w = document.querySelector('[data-testid="spread-stage"]') as HTMLElement;
        return w.dataset.view + '|' + JSON.stringify(w.getBoundingClientRect());
      });
      if (v !== last) {
        last = v;
        since = Date.now();
      } else if (Date.now() - since > 300) return;
      await this.page.waitForTimeout(50);
    }
  }

  async stage() {
    return this.page.evaluate(() => {
      const w = document.querySelector('[data-testid="spread-stage"]') as HTMLElement;
      const r = w.getBoundingClientRect();
      const [x, y, scale] = w.dataset.view!.split(' ').map(Number) as [number, number, number];
      return {
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
        view: { x, y, scale },
        dataView: w.dataset.view!,
        offsets: w.dataset.pageOffsets!.split(' ').map(Number),
        cursor: w.style.cursor,
        selected: (w.dataset.selectedIds ?? '').split(' ').filter(Boolean),
        unitIds: (w.dataset.unitElementIds ?? '').split(' ').filter(Boolean),
        pill: document.querySelector('[data-testid="size-readout"]')?.textContent ?? null,
      };
    });
  }

  /** Page coordinates of a unit-space mm point. */
  async at(mm: { x: number; y: number }) {
    const s = await this.stage();
    return { x: s.left + s.view.x + mm.x * s.view.scale, y: s.top + s.view.y + mm.y * s.view.scale };
  }

  /** Unit-space box of an element in the mock's stored document (page offset added). */
  async unitBoxOf(id: string, doc: EditorDoc = this.mock.doc!): Promise<Box> {
    const s = await this.stage();
    const units = unitPagesOf(doc);
    for (const pages of units) {
      const k = pages.findIndex((p) => p.elements.some((e) => e.id === id));
      if (k >= 0) {
        const e = pages[k]!.elements.find((x) => x.id === id) as unknown as Box;
        return { x: (s.offsets[k] ?? 0) + e.x, y: e.y, width: e.width, height: e.height };
      }
    }
    throw new Error(`element ${id} not found`);
  }

  async anchorPoint(id: string, anchor: Anchor, doc?: EditorDoc) {
    const b = await this.unitBoxOf(id, doc);
    const fx = anchor.includes('left') ? b.x : anchor.includes('right') ? b.x + b.width : b.x + b.width / 2;
    const fy = anchor.startsWith('top') ? b.y : anchor.startsWith('bottom') ? b.y + b.height : b.y + b.height / 2;
    const p = await this.at({ x: fx, y: fy });
    const pt = { x: Math.round(p.x), y: Math.round(p.y) };
    await this.anchorDrawn(pt, anchor);
    return pt;
  }

  /**
   * Wait (≤ 3 s) until the anchor at `pt` is actually on the canvas: Konva's hit test there returns that
   * Transformer anchor — or the handles are deliberately inactive (Hand/Space, D-4: not listening) or
   * absent. Konva draws a layer's scene and hit regions together on its next animation frame, so right
   * after a selection change (or a refit) the anchor can be neither visible nor hittable yet; in the VM's
   * WebKit (≈ 6 frames/s) a press 60 ms after selecting occasionally landed on empty canvas (2 of 40 runs).
   * A user cannot press an anchor that is not drawn, so the test waits for it rather than racing it.
   */
  async anchorDrawn(pt: { x: number; y: number }, anchor: Anchor) {
    const deadline = Date.now() + 3_000;
    for (;;) {
      const state = await this.page.evaluate(
        ({ x, y, name }) => {
          const st = (window as any).Konva.stages[0];
          const tr = st.findOne('Transformer');
          if (!tr || tr.nodes().length === 0) return 'no-handles';
          if (!tr.listening() || !tr.getLayer().listening()) return 'inactive';
          const box = st.container().getBoundingClientRect();
          const n = st.getIntersection({ x: x - box.left, y: y - box.top });
          return n && n.name() === name ? 'drawn' : 'pending';
        },
        { x: pt.x, y: pt.y, name: `${anchor} _anchor` }
      );
      if (state !== 'pending') return state;
      if (Date.now() > deadline) throw new Error(`anchor ${anchor} at ${pt.x},${pt.y} never became hittable`);
      await this.page.waitForTimeout(20);
    }
  }

  /**
   * A real click inside the element's rendered node (Konva client rect), optionally with Shift, then wait
   * (≤ 3 s) for the editor to COMMIT the selection the click makes: a plain click selects `id`; a Shift-click
   * toggles it. If that selection never arrives the helper FAILS here, with expected/actual selection and
   * click diagnostics (ClickSelectionError) — it never continues into a later step that would time out
   * waiting for something else (Codex's 8A middleware review, P2), and it never retries the click (a retried
   * Shift-click would toggle twice).
   *
   * Diagnostics, collected by test-side listeners only (capture-phase DOM listeners on window and a
   * namespaced Konva stage listener; they observe, never stop or alter an event):
   * - before the click: Konva's hit test at the click point (`hitBefore`) — the shape a user would hit;
   * - the DOM pointer/mouse events that reached the page and their targets, and the Konva mousedown/click
   *   targets the stage dispatched;
   * - at the deadline: the hit test again, the element at the point, the node's rect, the selection.
   *
   * Precondition (the demonstrated cause, run 2026-11-24T00-50-44-300Z-batch-A at 4176c6c): before pressing,
   * wait (≤ 3 s) until Konva's hit test at the click point returns this node. Konva draws a layer's scene and
   * hit regions together on its next animation frame; in the VM's WebKit a click right after the editor
   * loaded once reached the canvas while the hit test there returned no shape (`hitBefore: null`; the stage
   * dispatched the click to the Stage itself, an empty-canvas click, so nothing was selected) and returned
   * the node 3 s later. A user cannot click a shape that is not drawn, so the helper waits for it, as
   * `anchorDrawn` does for anchors. If the node never becomes hittable, it fails clearly (NodeNotHittableError)
   * WITHOUT clicking. This is a wait before the one click, never a retry.
   */
  async click(id: string, shift = false, opts: { deadlineMs?: number } = {}) {
    const pre = await this.page.evaluate((id) => {
      const w = window as any;
      const st = w.Konva.stages[0];
      const node = st.findOne('#' + id);
      const r = node.getClientRect({ skipStroke: true });
      const c = st.container().getBoundingClientRect();
      const p = { x: c.left + r.x + r.width / 2, y: c.top + r.y + r.height / 2 };
      const describe = (t: any) => (t && t.tagName ? `${t.tagName.toLowerCase()}${t.dataset?.testid ? `[data-testid=${t.dataset.testid}]` : ''}` : String(t));
      const shapeName = (n: any) => (n ? n.id() || n.name() || n.getClassName() : null);
      w.__baxterClickProbe = { dom: [] as any[], konva: [] as any[] };
      if (!w.__baxterClickProbeDom) {
        w.__baxterClickProbeDom = true;
        for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'])
          window.addEventListener(type, (e: any) => w.__baxterClickProbe?.dom.push({ type, target: describe(e.target), x: e.clientX, y: e.clientY, shift: e.shiftKey, t: Math.round(performance.now()) }), true);
      }
      if (st.__baxterClickProbe !== true) {
        st.__baxterClickProbe = true;
        st.on('pointerdown.baxterClickProbe mousedown.baxterClickProbe pointerup.baxterClickProbe click.baxterClickProbe', (e: any) => w.__baxterClickProbe?.konva.push({ type: e.type, target: shapeName(e.target), t: Math.round(performance.now()) }));
      }
      return { p, hitBefore: shapeName(st.getIntersection({ x: p.x - c.left, y: p.y - c.top })), rect: r, t: Math.round(performance.now()) };
    }, id);
    pre.hitBefore = await this.nodeHittable(id, pre.p, opts.deadlineMs ?? 3_000);
    const before = (await this.stage()).selected;
    if (shift) await this.page.keyboard.down('Shift');
    await this.page.mouse.click(pre.p.x, pre.p.y);
    if (shift) await this.page.keyboard.up('Shift');
    // Under load the VM's WebKit committed the selection later than the old fixed 60 ms (1 failure in 159 on
    // 8f509a0's batch A), hence the bounded wait.
    const want = (sel: string[]) => (shift ? sel.includes(id) !== before.includes(id) : sel.includes(id));
    const deadline = Date.now() + (opts.deadlineMs ?? 3_000);
    let selected = (await this.stage()).selected;
    while (!want(selected) && Date.now() < deadline) {
      await this.page.waitForTimeout(20);
      selected = (await this.stage()).selected;
    }
    if (!want(selected)) {
      const after = await this.page.evaluate(
        ({ id, p }) => {
          const w = window as any;
          const st = w.Konva.stages[0];
          const c = st.container().getBoundingClientRect();
          const node = st.findOne('#' + id);
          const n = st.getIntersection({ x: p.x - c.left, y: p.y - c.top });
          const el = document.elementFromPoint(p.x, p.y) as HTMLElement | null;
          return {
            hitNow: n ? n.id() || n.name() || n.getClassName() : null,
            elementAtPoint: el ? `${el.tagName.toLowerCase()}${el.dataset?.testid ? `[data-testid=${el.dataset.testid}]` : ''}` : null,
            nodeRect: node ? node.getClientRect({ skipStroke: true }) : null,
            nodeListening: node ? node.listening() && node.getLayer().listening() : null,
            container: { left: c.left, top: c.top, width: c.width, height: c.height },
            events: w.__baxterClickProbe,
            t: Math.round(performance.now()),
          };
        },
        { id, p: pre.p }
      );
      throw new ClickSelectionError(id, shift, { expected: shift ? `${id} toggled from ${JSON.stringify(before)}` : `includes ${id}`, before, actual: selected, point: pre.p, hitBefore: pre.hitBefore, clickT: pre.t, ...after });
    }
    await this.page.waitForTimeout(60);
  }

  /** Wait (≤ deadlineMs) until Konva's hit test at page point `p` returns node `id`; returns that hit's id. */
  async nodeHittable(id: string, p: { x: number; y: number }, deadlineMs = 3_000) {
    const start = Date.now();
    let last: string | null = null;
    for (;;) {
      last = await this.page.evaluate(
        ({ id, x, y }) => {
          const st = (window as any).Konva.stages[0];
          const c = st.container().getBoundingClientRect();
          const n = st.getIntersection({ x: x - c.left, y: y - c.top });
          return n ? (n.id() === id ? id : n.id() || n.name() || n.getClassName()) : null;
        },
        { id, x: p.x, y: p.y }
      );
      if (last === id) return last;
      if (Date.now() - start > deadlineMs) throw new NodeNotHittableError(id, { point: p, lastHit: last, waitedMs: Date.now() - start });
      await this.page.waitForTimeout(20);
    }
  }

  /** Live Konva state of an element node and the Transformer, in stage px. */
  async live(id: string) {
    return this.page.evaluate((id) => {
      const st = (window as any).Konva.stages[0];
      const n = st.findOne('#' + id);
      const tr = st.findOne('Transformer');
      const nb = n.getClientRect({ skipStroke: true });
      const isRect = n.getClassName() === 'Rect';
      const geom = isRect
        ? { x: n.x(), y: n.y(), width: n.width(), height: n.height(), scaleX: n.scaleX(), scaleY: n.scaleY() }
        : { x: n.x(), y: n.y(), radiusX: n.radiusX(), radiusY: n.radiusY(), scaleX: n.scaleX(), scaleY: n.scaleY() };
      const attached = tr ? tr.nodes().length : 0;
      const handles = attached ? { x: tr.x(), y: tr.y(), width: tr.width(), height: tr.height() } : null;
      const fits = !handles || (Math.abs(handles.x - nb.x) < 0.5 && Math.abs(handles.y - nb.y) < 0.5 && Math.abs(handles.width - nb.width) < 0.5 && Math.abs(handles.height - nb.height) < 0.5);
      return { kind: n.getClassName() as string, geom, attached, fits, rect: { x: nb.x, y: nb.y, width: nb.width, height: nb.height } };
    }, id);
  }

  /**
   * One browser-side sample of everything the conflict-cancellation checks need, taken in ONE evaluation so
   * the values describe the same moment: the node's live geometry (position, size or radii, scale), whether
   * the size pill is shown and its text, how many nodes the Transformer holds (resize handles), the read-only
   * banner, the selection, and the browser's clock (`performance.now()`).
   */
  async conflictSample(id: string) {
    return this.page.evaluate((id) => {
      const st = (window as any).Konva.stages[0];
      const n = st.findOne('#' + id);
      const tr = st.findOne('Transformer');
      const isRect = n.getClassName() === 'Rect';
      const geom = isRect
        ? { x: n.x(), y: n.y(), width: n.width(), height: n.height(), scaleX: n.scaleX(), scaleY: n.scaleY() }
        : { x: n.x(), y: n.y(), radiusX: n.radiusX(), radiusY: n.radiusY(), scaleX: n.scaleX(), scaleY: n.scaleY() };
      const w = document.querySelector('[data-testid="spread-stage"]') as HTMLElement;
      return {
        t: Math.round(performance.now() * 10) / 10,
        geom,
        pill: document.querySelector('[data-testid="size-readout"]')?.textContent ?? null,
        handles: tr ? tr.nodes().length : 0,
        banner: !!document.querySelector('[data-testid="read-only-banner"]'),
        selected: (w.dataset.selectedIds ?? '').split(' ').filter(Boolean),
      };
    }, id);
  }

  /**
   * Test-side browser timeline for the conflict-cancellation scenario (diagnostics only; observes, never
   * alters). Records, with browser timestamps, every change of {read-only banner, size pill, Transformer
   * nodes (handles), the node's live geometry} — sampled on every DOM mutation (a MutationObserver: its
   * callback runs at the end of the task that mutated the DOM) and on every animation frame — plus the
   * window mousemove/mouseup events that reach the page. Read it with `conflictTimeline()`.
   */
  async installConflictTimeline(id: string) {
    await this.page.evaluate((id) => {
      const w = window as any;
      const st = w.Konva.stages[0];
      const tl = { entries: [] as any[], events: [] as any[], stopped: false };
      w.__baxterConflictTimeline?.stop?.();
      let last = '';
      const snap = (cause: string) => {
        const n = st.findOne('#' + id);
        const tr = st.findOne('Transformer');
        const geom = n.getClassName() === 'Rect'
          ? { x: n.x(), y: n.y(), width: n.width(), height: n.height(), scaleX: n.scaleX(), scaleY: n.scaleY() }
          : { x: n.x(), y: n.y(), radiusX: n.radiusX(), radiusY: n.radiusY(), scaleX: n.scaleX(), scaleY: n.scaleY() };
        const state = {
          banner: !!document.querySelector('[data-testid="read-only-banner"]'),
          pill: document.querySelector('[data-testid="size-readout"]')?.textContent ?? null,
          handles: tr ? tr.nodes().length : 0,
          geom,
        };
        const key = JSON.stringify(state);
        if (key !== last) {
          last = key;
          tl.entries.push({ t: Math.round(performance.now() * 10) / 10, cause, ...state });
        }
      };
      const mo = new MutationObserver(() => snap('mutation'));
      mo.observe(document.body, { subtree: true, childList: true, characterData: true });
      const onEvent = (e: MouseEvent) => tl.events.push({ type: e.type, t: Math.round(performance.now() * 10) / 10, x: e.clientX, y: e.clientY, trusted: e.isTrusted });
      window.addEventListener('mousemove', onEvent, true);
      window.addEventListener('mouseup', onEvent, true);
      const frame = () => {
        if (tl.stopped) return;
        snap('frame');
        requestAnimationFrame(frame);
      };
      (tl as any).stop = () => {
        tl.stopped = true;
        mo.disconnect();
        window.removeEventListener('mousemove', onEvent, true);
        window.removeEventListener('mouseup', onEvent, true);
      };
      w.__baxterConflictTimeline = tl;
      snap('install');
      requestAnimationFrame(frame);
    }, id);
  }

  /** The recorded timeline (see installConflictTimeline); stops recording when `stop` is true. */
  async conflictTimeline(stop = false): Promise<{ entries: any[]; events: any[] } | null> {
    return this.page.evaluate((stop) => {
      const tl = (window as any).__baxterConflictTimeline;
      if (!tl) return null;
      if (stop) tl.stop();
      return { entries: tl.entries, events: tl.events };
    }, stop);
  }

  /**
   * Order of the observable steps after the conflict, from the browser timeline (browser ms): the banner
   * in the DOM, the handles gone (Transformer empty), the node back at `expected`, the pill gone. Each is the
   * first timeline entry, at or after the banner, where it holds. null = not observed while recording.
   */
  summarizeConflictTimeline(tl: { entries: any[]; events: any[] } | null, expectedGeom: object) {
    if (!tl) return null;
    const exp = JSON.stringify(expectedGeom);
    const i0 = tl.entries.findIndex((e) => e.banner);
    const after = i0 < 0 ? [] : tl.entries.slice(i0);
    const at = (f: (e: any) => boolean) => after.find(f)?.t ?? null;
    const banner = i0 < 0 ? null : tl.entries[i0].t;
    return {
      banner,
      handlesGone: at((e) => e.handles === 0),
      geometryRestored: at((e) => JSON.stringify(e.geom) === exp),
      pillGone: at((e) => e.pill === null),
      allClean: at((e) => e.handles === 0 && e.pill === null && JSON.stringify(e.geom) === exp),
      atBanner: i0 < 0 ? null : { handles: tl.entries[i0].handles, pill: tl.entries[i0].pill, geomRestored: JSON.stringify(tl.entries[i0].geom) === exp },
      mouseup: tl.events.find((e) => e.type === 'mouseup')?.t ?? null,
      entries: tl.entries.length,
    };
  }

  /**
   * After a conflict made the editor read-only: wait (bounded, default 1 s — a TEST SYNCHRONIZATION limit, not
   * an editor performance requirement) until, in one sample, the node's live geometry equals `expected`
   * exactly (every key, scale included), the size pill is gone and the Transformer holds no node (no
   * handles). The deadline is fixed once at entry on a monotonic clock and bounds every browser read and
   * pause (support/conflict-deadline.ts): a clean sample must complete strictly before it; a clean sample
   * completing at or after it, a read still pending at it, or a read error is a failure. On failure, throws
   * ConflictRestoreError with the expected and first/last completed states (or `noSampleCompleted`), browser
   * timestamps, the elapsed observation time, whether a read was pending, which conditions failed, writes
   * after `putsBefore`, the selection and the browser timeline if one was installed. The timeline is awaited
   * before the error is thrown, under its own 250 ms budget (`timelineStatus`; a later result is discarded as
   * `timed-out`), and never replaces the failure; `elapsedMs` excludes it. A blocked event loop can deliver the
   * error later than both budgets together. Never retries anything; it only observes.
   * `clock` exists for the deterministic tests.
   */
  async waitForConflictRestore(
    id: string,
    expectedGeom: object,
    opts: { deadlineMs?: number; putsBefore?: number; clock?: DeadlineClock; diagnosticMs?: number } = {},
  ) {
    const deadlineMs = opts.deadlineMs ?? 1_000;
    const clock = opts.clock ?? realClock;
    const expected = expectedGeom as Record<string, number>;
    type Sample = Awaited<ReturnType<Editor['conflictSample']>>;
    const same = (g: Record<string, number>) => {
      const ka = Object.keys(expected).sort();
      const kb = Object.keys(g).sort();
      return ka.length === kb.length && ka.every((k, i) => k === kb[i] && Object.is(g[k], expected[k]));
    };
    const ok = (x: Sample) => same(x.geom as unknown as Record<string, number>) && x.pill === null && x.handles === 0;
    const out = await pollUntilDeadline<Sample>({ read: () => this.conflictSample(id), ok, deadlineMs, clock });
    if (out.ok) {
      return { first: out.first, last: out.last, samples: out.samples, elapsedMs: out.elapsedMs, browserMs: Math.round((out.last.t - out.first.t) * 10) / 10 };
    }
    const last = out.late?.sample ?? out.last;
    const timeline = await boundedDiagnostic(() => this.conflictTimeline(true), opts.diagnosticMs ?? 250, clock);
    throw new ConflictRestoreError(id, {
      deadlineMs,
      elapsedMs: Math.round(out.elapsedMs * 10) / 10,
      reason: out.reason,
      pendingAtExpiry: out.pendingAtExpiry,
      readError: out.readError,
      lateCleanSampleAtMs: out.late ? Math.round(out.late.completedAtMs * 10) / 10 : null,
      expected,
      noSampleCompleted: out.samples === 0,
      first: out.first,
      last,
      samples: out.samples,
      geometryRestored: last ? same(last.geom as unknown as Record<string, number>) : null,
      pillRemains: last ? last.pill : null,
      handlesRemain: last ? last.handles : null,
      writesAfter: opts.putsBefore === undefined ? null : this.mock.puts.slice(opts.putsBefore).map((w) => w.status),
      puts: this.mock.puts.map((w) => w.status),
      timelineStatus: timeline.status === 'error' ? `error: ${timeline.message}` : timeline.status,
      timeline: timeline.status === 'ok' ? timeline.value : null,
    });
  }

  /** Rendered selection/lock chrome, through Konva. */
  async chrome() {
    return this.page.evaluate(() => {
      const st = (window as any).Konva.stages[0];
      const rect = (n: any) => { const r = n.getClientRect({ skipStroke: true }); return { x: r.x, y: r.y, width: r.width, height: r.height }; };
      const border = st.findOne('.multi-selection-border');
      const tr = st.findOne('Transformer');
      return {
        border: border ? { ...rect(border), dash: border.dash(), listening: border.listening(), layerListening: border.getLayer().listening() } : null,
        outlines: st.find('.selection-outline').length,
        handles: tr ? tr.nodes().length : 0,
        locks: Object.fromEntries(st.find('.lock-indicator').map((g: any) => [g.id().replace(/^lock-/, ''), { ...rect(g), absScale: g.getAbsoluteScale().x, listening: g.listening(), layerListening: g.getLayer().listening() }])),
      };
    });
  }

  /** Wait until the mock has received `n` PUTs (autosave debounce is 2 s). */
  async waitForPuts(n: number, timeout = 10_000) {
    await expect.poll(() => this.mock.puts.length, { timeout }).toBeGreaterThanOrEqual(n);
  }

  /** Assert no PUT arrives within `ms` (longer than the 2 s debounce). */
  async expectNoPutsFor(ms = 3_000) {
    const before = this.mock.puts.length;
    await this.page.waitForTimeout(ms);
    expect(this.mock.puts.length - before).toBe(0);
  }

  /** The stored element's geometry after the last save. */
  saved(id: string) {
    const e = this.mock.element(id) as unknown as Box | undefined;
    return e && { x: e.x, y: e.y, width: e.width, height: e.height };
  }

  /** The element as carried by the last PUT body. */
  lastPut(id: string) {
    const w = this.mock.puts.at(-1);
    for (const p of w?.doc?.pages ?? []) for (const e of p.elements) if (e.id === id) return { x: (e as any).x, y: (e as any).y, width: (e as any).width, height: (e as any).height };
    return undefined;
  }

  /**
   * A real resize drag: press at `from` (page px), move to each `to` in turn (page px or unit mm via `mm`),
   * optional modifier held from the press, read the pill before releasing, then release (unless `release: false`).
   */
  async drag(
    from: { x: number; y: number },
    path: { x: number; y: number }[],
    opts: { mm?: boolean; key?: 'Shift' | 'Alt'; steps?: number; release?: boolean } = {}
  ) {
    const pts = [];
    for (const p of path) pts.push(opts.mm ? await this.at(p) : p);
    await this.page.mouse.move(from.x, from.y);
    await this.page.mouse.down();
    if (opts.key) await this.page.keyboard.down(opts.key);
    for (const p of pts) await this.page.mouse.move(Math.round(p.x), Math.round(p.y), { steps: opts.steps ?? 8 });
    await this.page.waitForTimeout(40);
    const pill = await this.settledPill();
    if (opts.release !== false) {
      await this.page.mouse.up();
      if (opts.key) await this.page.keyboard.up(opts.key);
      await this.page.waitForTimeout(40);
    }
    return { pill };
  }

  /**
   * The pill once the editor has caught up with the input already sent: the same value across two
   * consecutive animation frames (≤ 3 s). A slow renderer (the VM's WebKit, ~6 frames/s) can still be
   * processing queued moves 40 ms after the last one; reading then compared a stale pill with the save
   * of the final position (1 failure in 159 on 5eab0f5's batch A). The app's own rule — the save equals
   * the last bounded preview at release — is tested separately (release-before-paint).
   */
  async settledPill() {
    const frame = () => this.page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
    const deadline = Date.now() + 3_000;
    let prev = (await this.stage()).pill;
    for (;;) {
      await frame();
      const cur = (await this.stage()).pill;
      if (cur === prev || Date.now() > deadline) return cur;
      prev = cur;
    }
  }

  /** Marquee-select by a real drag on empty canvas between two unit-mm points. */
  async marquee(a: { x: number; y: number }, b: { x: number; y: number }) {
    const p = await this.at(a);
    const q = await this.at(b);
    await this.page.mouse.move(p.x, p.y);
    await this.page.mouse.down();
    await this.page.mouse.move(q.x, q.y, { steps: 6 });
    await this.page.mouse.up();
    await this.page.waitForTimeout(60);
  }

  /** The inspector's numeric field ('w' | 'h' | 'x' | 'y'). */
  field(name: 'w' | 'h' | 'x' | 'y') {
    return this.page.locator(`[data-testid="num-${name}"]`);
  }

  /** Real Ctrl+wheel zoom about a page point. */
  async zoom(at: { x: number; y: number }, notches: number) {
    await this.page.mouse.move(at.x, at.y);
    await this.page.keyboard.down('Control');
    for (let i = 0; i < Math.abs(notches); i++) await this.page.mouse.wheel(0, notches > 0 ? -250 : 250);
    await this.page.keyboard.up('Control');
    await this.page.waitForTimeout(120);
  }

  /** The current unit by its unit-list button (real click). */
  async goToUnit(index: number) {
    await this.page.locator('ul li button').nth(index).click();
    await this.ready();
  }
}

/** Pages grouped by unit, as `computeUnits` groups them (cover | spreads | back). */
export function unitPagesOf(doc: EditorDoc) {
  const cover = doc.pages.filter((p) => p.kind === 'cover');
  const back = doc.pages.filter((p) => p.kind === 'back');
  const interior = doc.pages.filter((p) => p.kind !== 'cover' && p.kind !== 'back');
  const out = [cover];
  for (let i = 0; i < interior.length; i += 2) out.push(interior.slice(i, i + 2));
  out.push(back);
  return out.filter((u) => u.length);
}

/**
 * Open the harness on a fixture: a fresh mock seeded from the same fixture, the network fence
 * installed BEFORE navigation, then the page loaded and the editor ready.
 */
export async function openEditor(page: Page, context: BrowserContext, fixture: HarnessFixtureName, opts: { seed?: EditorDoc | null } = {}) {
  const seed = opts.seed !== undefined ? opts.seed : fixtureDoc(fixture);
  const mock = new EditorMock(seed ?? fixtureDoc('basic'), 1);
  const net = await fence(context, mock);
  await page.goto(`/e2e-harness/${fixture}`);
  const ed = new Editor(page, mock, net, fixture);
  await ed.ready();
  return ed;
}

/** Every test ends here: no request left the allowlist. */
export function expectFenced(ed: Editor) {
  expect(ed.net.unexpected, `unexpected requests: ${ed.net.unexpected.join(', ')}`).toEqual([]);
}
