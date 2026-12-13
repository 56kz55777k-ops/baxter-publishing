/**
 * Stage 8A matrix — persistence through the revision-aware mock (plan §8.2): undo/redo bodies,
 * reload fidelity, a conflict that lands DURING an active resize, and read-only behaviour.
 * Every answer comes from the Node-side mock; nothing reaches real persistence (the fence proves it).
 *
 * Conflict construction (Ben's 8A instruction): an EARLIER save is held by the mock, the next resize
 * gesture is started, and only then is the held save answered 409. No save is invented during a
 * resize preview — the editor does not save mid-gesture, and the test asserts that too.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- page-script globals (Konva's untyped stage, test counters) and loosely typed document elements */
import { test, expect } from '@playwright/test';
import { openEditor, expectFenced, ID, fixtureDoc, type Editor } from './spec-kit';

test('undo and redo send the exact documents: resized → original → resized, each on the previous revision', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  await ed.click(ID.rect);
  await ed.drag(await ed.anchorPoint(ID.rect, 'bottom-right'), [{ x: 72, y: 61 }], { mm: true });
  await ed.waitForPuts(1);
  const resized = ed.lastPut(ID.rect)!;
  expect(resized).not.toEqual({ x: 20, y: 20, width: 40, height: 30 });
  await page.keyboard.press('Control+z');
  await ed.waitForPuts(2);
  expect(ed.lastPut(ID.rect)).toEqual({ x: 20, y: 20, width: 40, height: 30 });
  await page.keyboard.press('Control+Shift+z');
  await ed.waitForPuts(3);
  expect(ed.lastPut(ID.rect)).toEqual(resized);
  expect(ed.mock.puts.map((w) => [w.baseRevision, w.status])).toEqual([[1, 200], [2, 200], [3, 200]]);
  expect(ed.mock.revision).toBe(4);
  // The live node matches the last saved document.
  const l = await ed.live(ID.rect);
  expect([l.geom.x, l.geom.y, l.geom.width, l.geom.height]).toEqual([resized.x, resized.y, resized.width, resized.height]);
  expectFenced(ed);
});

test('reload fidelity: after a resize, a reload loads the mock’s saved document and revision (create-if-absent route)', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'create-if-absent', { seed: fixtureDoc('basic') });
  expect(ed.mock.writes.filter((w) => w.method === 'POST')).toHaveLength(1);
  await ed.click(ID.rect);
  await ed.drag(await ed.anchorPoint(ID.rect, 'top-left'), [{ x: 11.3, y: 14.7 }], { mm: true });
  await ed.waitForPuts(1);
  const saved = ed.saved(ID.rect)!;
  expect(ed.lastPut(ID.rect)).toEqual(saved);
  await page.reload();
  await ed.ready();
  expect(ed.mock.writes.filter((w) => w.method === 'POST')).toHaveLength(2);
  const l = await ed.live(ID.rect);
  expect([l.geom.x, l.geom.y, l.geom.width, l.geom.height]).toEqual([saved.x, saved.y, saved.width, saved.height]);
  // The next save is based on the reloaded revision (2), so the mock accepts it.
  await ed.click(ID.rect);
  await page.keyboard.press('ArrowDown');
  await ed.waitForPuts(2);
  expect(ed.mock.puts[1]!.baseRevision).toBe(2);
  expect(ed.mock.puts[1]!.status).toBe(200);
  expectFenced(ed);
});

test('conflict during an active resize: an earlier held save answers 409 mid-gesture → read-only, the resize cancels with zero trace, nothing more is saved', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  ed.mock.next({ kind: 'hold', commit: false });
  await ed.click(ID.rect);
  await page.keyboard.press('ArrowRight'); // the earlier edit: x 20 → 20.5
  await expect.poll(() => ed.mock.held.length, { timeout: 10_000 }).toBe(1);
  // Someone else commits meanwhile, so the held write's base is stale.
  ed.mock.humanEdit((d) => {
    (d.pages[0]!.elements.find((e) => e.id === ID.ellipse) as any).x = 33;
  });
  const before = await ed.live(ID.rect);
  expect(before.geom.x).toBe(20.5);
  // Start the next gesture and make it active (a rendered preview).
  const a = await ed.anchorPoint(ID.rect, 'bottom-right');
  await page.mouse.move(Math.round(a.x), Math.round(a.y));
  await page.mouse.down();
  await page.mouse.move(Math.round(a.x) + 60, Math.round(a.y) + 40, { steps: 6 });
  await page.waitForTimeout(60);
  expect((await ed.live(ID.rect)).geom).not.toEqual(before.geom);
  expect(ed.mock.puts).toHaveLength(1); // no save during the preview
  await ed.installConflictTimeline(ID.rect);
  const putsBefore = ed.mock.puts.length;
  await ed.mock.held[0]!.release(); // 409
  await expect(page.locator('[data-testid="read-only-banner"]')).toBeVisible();
  // The cancel runs in a React effect after the read-only render, so the banner can be seen before the
  // node, the pill and the handles catch up. Wait — bounded, 1 s, a test synchronization limit and not an
  // editor performance requirement (Ben, 2026-12-13) — for all of them together, in one sample.
  const restored = await ed.waitForConflictRestore(ID.rect, before.geom, { putsBefore });
  test.info().annotations.push({ type: 'conflict-restore', description: JSON.stringify({ elapsedMs: restored.elapsedMs, browserMs: restored.browserMs, samples: restored.samples, timeline: ed.summarizeConflictTimeline(await ed.conflictTimeline(true), before.geom) }) });
  const after = await ed.live(ID.rect);
  expect(after.geom).toEqual(before.geom); // the preview is gone; the node is the current document
  expect((await ed.stage()).pill).toBeNull();
  expect((await ed.chrome()).handles).toBe(0);
  // Continuing the drag and releasing does nothing.
  await page.mouse.move(Math.round(a.x) + 90, Math.round(a.y) + 60, { steps: 4 });
  await page.mouse.up();
  expect((await ed.live(ID.rect)).geom).toEqual(before.geom);
  // Read-only: no handles; a press on the former anchor point starts nothing; keys edit nothing.
  expect((await ed.chrome()).handles).toBe(0);
  await page.mouse.move(Math.round(a.x), Math.round(a.y));
  await page.mouse.down();
  await page.mouse.move(Math.round(a.x) + 40, Math.round(a.y) + 30, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Delete');
  await ed.expectNoPutsFor(3500);
  expect(ed.mock.puts.map((w) => w.status)).toEqual([409]);
  expect(ed.mock.revision).toBe(2); // only the human edit
  expect((ed.mock.element(ID.rect) as any).x).toBe(20);
  expectFenced(ed);
});

test('423 (window closed) from the mock → read-only with the window message; nothing more is saved', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  ed.mock.next({ kind: 'status', status: 423 });
  await ed.click(ID.rect);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-testid="read-only-banner"]')).toContainText('left the editing window');
  expect((await ed.chrome()).handles).toBe(0);
  await page.keyboard.press('ArrowRight');
  await ed.expectNoPutsFor(3000);
  expect(ed.mock.puts.map((w) => w.status)).toEqual([423]);
  expectFenced(ed);
});

/**
 * Immediate input after the conflict (Ben's authorization 2026-12-13, item 3): waiting for the restore must
 * not hide a window in which the user could still commit the resize once the editor is read-only. Both
 * tests below continue and release the drag at once, without waiting for restoration, then require: no
 * commit, no additional PUT, the stored and live document unchanged, eventual restoration (scale
 * included), and later edits ineffective. A history entry is not observable from the harness (no
 * test-only seam reads the editor's history); the reducer creates one only together with a document
 * change, so "document unchanged" is the observable for "no history entry".
 */
async function conflictDuringActiveResize(page: import('@playwright/test').Page, context: import('@playwright/test').BrowserContext) {
  const ed = await openEditor(page, context, 'basic');
  ed.mock.next({ kind: 'hold', commit: false });
  await ed.click(ID.rect);
  await page.keyboard.press('ArrowRight'); // the earlier edit: x 20 → 20.5
  await expect.poll(() => ed.mock.held.length, { timeout: 10_000 }).toBe(1);
  ed.mock.humanEdit((d) => {
    (d.pages[0]!.elements.find((e) => e.id === ID.ellipse) as any).x = 33;
  });
  const before = await ed.live(ID.rect);
  expect(before.geom.x).toBe(20.5);
  const a = await ed.anchorPoint(ID.rect, 'bottom-right');
  await page.mouse.move(Math.round(a.x), Math.round(a.y));
  await page.mouse.down();
  await page.mouse.move(Math.round(a.x) + 60, Math.round(a.y) + 40, { steps: 6 });
  // A genuinely changed preview: the live node and the pill show the new size.
  await expect.poll(async () => JSON.stringify((await ed.live(ID.rect)).geom) !== JSON.stringify(before.geom), { timeout: 3_000 }).toBe(true);
  expect((await ed.stage()).pill).not.toBeNull();
  expect(ed.mock.puts).toHaveLength(1);
  return { ed, before, a };
}

async function afterImmediateRelease(ed: Editor, page: import('@playwright/test').Page, before: Awaited<ReturnType<Editor['live']>>, a: { x: number; y: number }, putsBefore: number) {
  // Eventual restoration to the pre-resize geometry, scale included; no pill, no handles.
  await ed.waitForConflictRestore(ID.rect, before.geom, { putsBefore });
  expect((await ed.live(ID.rect)).geom).toEqual(before.geom);
  // Later edits stay ineffective: a press on the former anchor, a drag, keys.
  await page.mouse.move(Math.round(a.x), Math.round(a.y));
  await page.mouse.down();
  await page.mouse.move(Math.round(a.x) + 40, Math.round(a.y) + 30, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Delete');
  expect((await ed.chrome()).handles).toBe(0);
  await ed.expectNoPutsFor(3500);
  expect(ed.mock.puts.map((w) => w.status)).toEqual([409]); // no additional PUT after the 409
  expect(ed.mock.revision).toBe(2); // only the human edit
  expect((ed.mock.element(ID.rect) as any).x).toBe(20); // the stored rect: untouched
  expect((ed.mock.element(ID.rect) as any).width).toBe(40);
  expect((ed.mock.element(ID.rect) as any).height).toBe(30);
  expect((await ed.live(ID.rect)).geom).toEqual(before.geom); // the live document: unchanged (no commit)
  expectFenced(ed);
}

test('IMMEDIATE REAL INPUT after the conflict: the drag continues and releases as soon as the read-only banner is in the DOM → no commit, no PUT, the document unchanged, restored, later edits ineffective', async ({ page, context }) => {
  const { ed, before, a } = await conflictDuringActiveResize(page, context);
  await ed.installConflictTimeline(ID.rect);
  const putsBefore = ed.mock.puts.length;
  await ed.mock.held[0]!.release(); // 409
  // The strongest DOM observation available to real input: the banner attached (no visibility wait).
  await page.locator('[data-testid="read-only-banner"]').waitFor({ state: 'attached', timeout: 10_000 });
  await page.mouse.move(Math.round(a.x) + 90, Math.round(a.y) + 60); // one move, no steps
  await page.mouse.up();
  await afterImmediateRelease(ed, page, before, a, putsBefore);
  const sum = ed.summarizeConflictTimeline(await ed.conflictTimeline(true), before.geom);
  // Real input cannot be timed against the cleanup; record whether this release beat it (informative).
  test.info().annotations.push({ type: 'immediate-input-timing', description: JSON.stringify({ ...sum, releasedBeforeCleanup: sum !== null && sum.mouseup !== null && (sum.allClean === null || sum.mouseup < sum.allClean) }) });
});

test('IMMEDIATE SYNTHETIC INPUT after the conflict (deterministic, browser-side): a move and release dispatched from a MutationObserver as the banner is inserted, before the read-only effect can cancel → no commit, no PUT, the document unchanged, restored, later edits ineffective', async ({ page, context }) => {
  const { ed, before, a } = await conflictDuringActiveResize(page, context);
  await ed.installConflictTimeline(ID.rect);
  // Arm: on the DOM mutation that inserts the banner, dispatch window mousemove + mouseup (the events Konva's
  // Transformer listens to) at once, and record the state at that moment.
  await page.evaluate(
    ({ id, x, y }) => {
      const w = window as any;
      w.__baxterImmediate = { fired: null };
      const mo = new MutationObserver(() => {
        if (w.__baxterImmediate.fired || !document.querySelector('[data-testid="read-only-banner"]')) return;
        mo.disconnect();
        const st = w.Konva.stages[0];
        const n = st.findOne('#' + id);
        const tr = st.findOne('Transformer');
        const state = {
          t: Math.round(performance.now() * 10) / 10,
          pill: document.querySelector('[data-testid="size-readout"]')?.textContent ?? null,
          handles: tr ? tr.nodes().length : 0,
          transforming: tr ? tr.isTransforming() : false,
          geom: { x: n.x(), y: n.y(), width: n.width(), height: n.height(), scaleX: n.scaleX(), scaleY: n.scaleY() },
        };
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, buttons: 1, bubbles: true }));
        window.dispatchEvent(new MouseEvent('mouseup', { clientX: x, clientY: y, button: 0, bubbles: true }));
        w.__baxterImmediate.fired = state;
      });
      mo.observe(document.body, { subtree: true, childList: true });
    },
    { id: ID.rect, x: Math.round(a.x) + 90, y: Math.round(a.y) + 60 }
  );
  const putsBefore = ed.mock.puts.length;
  await ed.mock.held[0]!.release(); // 409
  await expect(page.locator('[data-testid="read-only-banner"]')).toBeVisible();
  const fired = await page.evaluate(() => (window as any).__baxterImmediate.fired);
  test.info().annotations.push({ type: 'immediate-synthetic-state', description: JSON.stringify(fired) });
  // The interval was really exercised: at the release the editor was read-only while the resize was still
  // live (Konva transforming, the pill shown) — the readOnly effect had not yet cancelled it.
  expect(fired).not.toBeNull();
  expect(fired.transforming).toBe(true);
  expect(fired.pill).not.toBeNull();
  await page.mouse.up(); // end the real button press (Konva's listeners are already gone)
  await afterImmediateRelease(ed, page, before, a, putsBefore);
  test.info().annotations.push({ type: 'immediate-synthetic-timeline', description: JSON.stringify(ed.summarizeConflictTimeline(await ed.conflictTimeline(true), before.geom)) });
});
