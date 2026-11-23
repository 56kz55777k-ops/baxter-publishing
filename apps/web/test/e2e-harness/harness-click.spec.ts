/**
 * Stage 8A — the harness click helper fails clearly when a click's selection never arrives
 * (Codex's 8A middleware review, P2). The click is made to miss the canvas on purpose: a test-only
 * transparent overlay covers the stage, so the real mouse click lands on the overlay and the editor never
 * selects. The helper must throw ClickSelectionError at its deadline — with the expected and actual
 * selection and what the click hit — instead of letting the next step wait 90 s for an inspector field,
 * and it must not retry the click (one mousedown; a retried Shift-click would toggle twice).
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- page-script probe records and the diagnostics bag are untyped JSON */
import { test, expect } from '@playwright/test';
import { openEditor, expectFenced, ID, ClickSelectionError } from './spec-kit';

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
