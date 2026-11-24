/**
 * Stage 8A — the harness click helper fails clearly when a click's selection never arrives
 * (Codex's 8A middleware review, P2). The click is made to miss the canvas on purpose: a test-only
 * transparent overlay covers the stage, so the real mouse click lands on the overlay and the editor never
 * selects. The helper must throw ClickSelectionError at its deadline — with the expected and actual
 * selection and what the click hit — instead of letting the next step wait 90 s for an inspector field,
 * and it must not retry the click (one mousedown; a retried Shift-click would toggle twice).
 *
 * The demonstrated cause (batch A at 4176c6c, WebKit): the click reached the canvas while Konva's hit test at
 * the point returned no shape — the layer's hit region was not yet drawn — so the stage took it as an empty-
 * canvas click. The last two tests reproduce that state deterministically by clearing the layer's hit canvas
 * (test-only; Konva redraws it on the layer's next draw): the helper must wait for the node to be hittable
 * before its one click, and must refuse to click at all if it never becomes hittable.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- page-script probe records and the diagnostics bag are untyped JSON */
import { test, expect } from '@playwright/test';
import { openEditor, expectFenced, ID, ClickSelectionError, NodeNotHittableError } from './spec-kit';

async function coverStage(page: import('@playwright/test').Page) {
  await page.evaluate(() => {
    const stage = document.querySelector('[data-testid="spread-stage"]') as HTMLElement;
    const r = stage.getBoundingClientRect();
    const o = document.createElement('div');
    o.dataset.testid = 'test-overlay';
    Object.assign(o.style, { position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: '2147483647', background: 'transparent' });
    document.body.appendChild(o);
  });
}

for (const shift of [false, true]) {
  test(`a ${shift ? 'Shift-' : ''}click whose selection never arrives fails at the helper's deadline, with diagnostics and no retry`, async ({ page, context }) => {
    const ed = await openEditor(page, context, 'basic');
    await coverStage(page);
    const t0 = Date.now();
    const err = await ed.click(ID.rect, shift).then(
      () => null,
      (e: unknown) => e
    );
    const elapsed = Date.now() - t0;
    expect(err).toBeInstanceOf(ClickSelectionError);
    const d = (err as ClickSelectionError).diagnostics as any;
    expect(elapsed).toBeLessThan(10_000); // the 3 s deadline, not the 90 s test timeout
    expect(d.actual).toEqual([]);
    expect(d.before).toEqual([]);
    expect(d.hitBefore).toBe(ID.rect); // the shape WAS hittable on the canvas…
    expect(d.elementAtPoint).toBe('div[data-testid=test-overlay]'); // …but the click landed on the overlay
    expect(d.events.konva).toEqual([]); // so the stage dispatched nothing
    expect(d.events.dom.filter((e: any) => e.type === 'mousedown')).toHaveLength(1); // exactly one click: no retry
    expect(d.events.dom.every((e: any) => e.shift === shift)).toBe(true);
    expect((err as Error).message).toContain(`click(${ID.rect}${shift ? ', Shift' : ''}): the selection never arrived`);
    expect((await ed.stage()).selected).toEqual([]);
    expect(ed.mock.puts).toHaveLength(0);
    expectFenced(ed);
  });
}

test('control: the same click without the overlay commits the selection and records the stage hit', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  await ed.click(ID.rect);
  expect((await ed.stage()).selected).toEqual([ID.rect]);
  const probe = await page.evaluate(() => (window as any).__baxterClickProbe);
  expect(probe.konva.some((e: any) => e.type === 'pointerdown' && e.target === ID.rect)).toBe(true);
  expect(probe.konva.some((e: any) => e.type === 'click' && e.target === ID.rect)).toBe(true);
  expectFenced(ed);
});

/** Clear the hit region of `id`'s layer (Konva redraws it on the next draw); optionally redraw after `ms`. */
async function clearHitRegion(page: import('@playwright/test').Page, id: string, redrawAfterMs: number | null) {
  await page.evaluate(
    ({ id, ms }) => {
      const w = window as any;
      const layer = w.Konva.stages[0].findOne('#' + id).getLayer();
      layer.getHitCanvas().getContext().clear();
      w.__baxterRedrawT = null;
      if (ms !== null)
        setTimeout(() => {
          w.__baxterRedrawT = Math.round(performance.now());
          layer.draw();
        }, ms);
    },
    { id, ms: redrawAfterMs }
  );
}

test('DEMONSTRATED CAUSE: a hit region not yet drawn — the helper waits for it, then makes its one click, which selects', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  await clearHitRegion(page, ID.rect, 600);
  const hitNow = await page.evaluate((id) => {
    const st = (window as any).Konva.stages[0];
    const r = st.findOne('#' + id).getClientRect({ skipStroke: true });
    const n = st.getIntersection({ x: r.x + r.width / 2, y: r.y + r.height / 2 });
    return n ? n.id() : null;
  }, ID.rect);
  expect(hitNow).toBeNull(); // the state the failing run captured: the shape is there, its hit region is not
  await ed.click(ID.rect);
  expect((await ed.stage()).selected).toEqual([ID.rect]);
  const { probe, redrawT } = await page.evaluate(() => ({ probe: (window as any).__baxterClickProbe, redrawT: (window as any).__baxterRedrawT }));
  const downs = probe.dom.filter((e: any) => e.type === 'mousedown');
  expect(downs).toHaveLength(1); // one click, no retry
  expect(redrawT).not.toBeNull();
  expect(downs[0].t).toBeGreaterThanOrEqual(redrawT); // pressed only after the hit region was drawn
  expect(probe.konva.some((e: any) => e.type === 'click' && e.target === ID.rect)).toBe(true);
  expectFenced(ed);
});

test('a node that never becomes hittable is never clicked: NodeNotHittableError, no pointer event, no selection', async ({ page, context }) => {
  const ed = await openEditor(page, context, 'basic');
  await clearHitRegion(page, ID.rect, null);
  const t0 = Date.now();
  const err = await ed.click(ID.rect).then(
    () => null,
    (e: unknown) => e
  );
  expect(err).toBeInstanceOf(NodeNotHittableError);
  expect(Date.now() - t0).toBeLessThan(10_000);
  expect((err as NodeNotHittableError).diagnostics).toMatchObject({ lastHit: null });
  const probe = await page.evaluate(() => (window as any).__baxterClickProbe);
  expect(probe.dom).toEqual([]); // the helper did not press
  expect((await ed.stage()).selected).toEqual([]);
  expectFenced(ed);
});
