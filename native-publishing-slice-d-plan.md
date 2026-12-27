# Native Publishing — Slice D plan

**Status:** **Revision 6 (r6), 2026-11-04, plus stages 2–7 and stage 8A implemented on `slice-d-resize`; stage 8A corrected after Codex's review (§6.14) and again after his fresh review (verifier, §6.15, `43b5061`) and his verifier review (middleware, §6.16, `761e11b`, accepted §0.28); harness click reliability §6.17 (`4176c6c`, `24f8bf4`; accepted by Codex, §0.30); the WebKit conflict-test correction §6.18 (`6e0d18c`, accepted by Codex §0.32; CI green on `24a78c6`); the conflict-restoration deadline correction §6.19 (`4cb43ff`, plus the late-timer regressions `6281bd2`, §6.19.8; reviewed by Codex §0.34: one P2, two P3); the final deadline corrections §6.20 (`eae7e9d`; test code only; awaiting Codex's review); at the stage 8A review checkpoint. Stage 8A is NOT accepted; Q8 open; stage 8B not authorized.**
- **Stage 8A corrections (2026-11-19):** Codex reviewed stage 8A (`b3baf08` + records `d35dc96`): accept after corrections — three P2 findings and one P3 (§0.22). Ben authorized the corrections and verification only (§0.23). Corrected in §6.14 (`ffa85d3` … `3773002`). Open for Ben: Q8 (how AC-18 is measured — the corrected measurement shows Firefox failing both the §8.4 gate and a 55/s cadence in the VM) and Q9 (Codex's cleanup-rule recommendation). **2026-11-22/23: hosted CI green on `fa47f72` (run 45111830113); native-Mac WebKit run by Ben on `3773002`: median 5 ms, ~60 updates/s and frame callbacks/s (§6.14).** Awaiting Codex's correction review. Stage 8B is not authorized.
- **Stage 8A (2026-11-19):** Ben accepted Codex's review of stage 7 `b596b92` (no findings, §0.20), approved Q5 and authorized **stage 8A only** (§0.21): the local application harness, fixtures, mocked-persistence tests and performance verification. Implemented in §6.13 (`b3baf08`). Stage 8B (production) is not authorized and still needs Q1 and Q6.
- **Stage 7 (2026-11-18):** Ben accepted Codex's review of stage 6 `d946b2c` (no P1/P2; one P3 evidence label, §0.18) and authorized the R28 label correction and **stage 7 only** (§0.19): D-6 multi-selection border and lock indicators. Implemented in §6.12. Stage 8 (8A harness, 8B production) needs Codex's review, Ben's acceptance and his separate authorization, with its prerequisites (Q5; Q1 and Q6).
- **Stage 6 (2026-11-18):** Ben accepted Codex's review of the stage 5 correction `9c378bd` (both P2 findings closed; §0.16) and authorized **stage 6 only** (§0.17): the D-2 Keep proportions checkbox, its editor-session UI state, and its wiring into Konva's `keepRatio` and the session. Implemented in §6.11; Q4 resolved with the primary caption. Stage 7 needs Codex's review, Ben's acceptance and his separate go.
- **Stage 5 correction (2026-11-18):** Codex reviewed stage 5 (`3fcad11`): accept after corrections, two P2 findings (§0.14) — a cancel before the preview rendered left the live Konva node resized; the host's end callback went on after an owner callback unmounted the stage. Ben authorized the corrections only (§0.15). Corrected in §6.10, with the autosave test explanation corrected. Stage 6 needs Codex's review of the correction, Ben's acceptance and his separate go.
- **Stage 5 (2026-11-14):** Ben accepted Codex's review of the stage 4 correction `fe5ca33` (the disposal finding closed) and authorized **stage 5 only** (§0.13): the Konva wiring. Resize now works in the editor for one selected, unlocked rect or ellipse; Shift supplies ratio mode. Stage 6 (the Keep proportions toggle) needs Codex's review of stage 5, Ben's acceptance and his separate go.
- **Stage 4 correction (2026-11-14):** Codex reviewed stage 4 (`8d2cd0c`) with one P2 lifecycle finding — an owner that disposes the session inside a termination callback still received the later callbacks (§0.12). Corrected in §6.8. Stage 5 needs Codex's review of the correction, Ben's acceptance and his separate go.
- **Stage 4 (2026-11-12):** Ben accepted Codex's stage 3 correction review, the cleanup `17b38cb` and the Q2/Q7 record `201a474`, made four plan clarifications (§0.11), and authorized **stage 4 only**: the Konva-free resize session controller and its policies (§4.3–§4.6, §6.7). Stage 5 (Konva wiring) needs Ben's separate go after Codex's review of stage 4.
- **Stage 3 (2026-11-04):** Ben accepted Codex's stage 2 sign-off at `df0bad3`, approved the zero-H rule, and authorized stage 3 only (§0.7). Stage 3 adds the D-1 inspector W/H floor and the creation-pill correction, and corrects the zero-H explanation (§3.2: Konva may skip or call `boundBoxFunc`; fixture observations). Stage 4 (resize session, Konva wiring) needs Ben's separate go.
- **Stage 2 correction (2026-11-04):** Codex reviewed stage 2 (`9e69c1c`) and Ben accepted the review and the S2-1 recommendation (§0.6). The correction defines resize for a positive stored size that rounds to 0 H (§3.2), aligns §3.2's centre-target wording with the implementation, completes C16's `precision.ts` comment, and adds Ben's S2-1 wording to G9 and a snap-enabled hold example for the harness (§8.2).
- **Stage 2 (2026-11-04):** `hundredths.ts`, `minimums.ts` and `resize.ts` in `packages/domain`, with `slice-d-resize-math.test.ts` (57 tests) and a test-only Konva port fixture. The production maths reproduces the evidence script's B1–B9 and E1–E13 exactly, and section F's 4,000 gestures move by move. Two discrepancies found while doing so, for Codex and Ben (§6.2): Konva's anchor-unchanged return (F2) is not always outcome-neutral, and section F's published counts are doubled. No UI, session or Konva wiring exists yet.
- **r6 (2026-11-04):** Codex reviewed the stage 1 probe (`e7c1831`) and Ben accepted that review. Ben decided F1 (G9's "Not covered" wording, replaced with his text) and F4 (the `destroy()` wording in §4.1 and §4.4), and authorized **stage 2 only** (§0.5). r6 records those decisions and aligns the stage 2 test expectations with them (§7, §10.2 choice 19). The maths (§3.1–§3.6) and the evidence script are unchanged.
- **Stage 1 has run** (Ben's authorization of 2026-10-23, after Codex approved r5 for the probe). The isolated probe drove a real `Konva.Transformer` (locked 10.3.0) with real pointer and keyboard input in Chromium 151, Firefox 153 and WebKit 26.5. It ran 56 cases: **all PASS in all three browsers, 0 not executed**. Real Konva matched the model's port on every one of the 7,124 delivered moves per browser. There are five findings, none needing an algorithm or product-behaviour change (§6.1). It ran in a Linux cloud container, not the Mac VM. Codex reviewed the results; Ben accepted the review on 2026-11-04 (§0.5).
- r5: Codex verified r4's corrected Konva boundary, accepted the conditional-PUT fence argument, and reproduced the r4 evidence output byte for byte. Its one remaining finding — r4 took ownership from outgoing whole-document saves — is answered in §0.4. The maths (§3) and everything else are unchanged from r4.
- r4: Codex reran the r3 evidence script (output byte-identical to the committed file) and asked for two corrections: Konva's exact early-return boundary, and write outcomes that stay unknown after teardown. Both are answered in §0.3. Everything else is unchanged from r3.
- r1 (`8042cc8`) drew seven findings; r2 (`b30373c`) answered them (§0.1).
- Codex then reviewed r2. It independently ran the r2 evidence script and **accepted** the centre capture, the controlling-axis ratio calculation, the integer arithmetic and the preview/commit payload approach. It left three findings, answered here (§0.2).
- Correcting the Konva model (finding 1) **exposed two further defects** in the proposed algorithm: re-anchoring after a ratio crossing, and centre creep across anchor renames. Both are revised and re-evidenced here (§0.2 rows N1 and N2).
- **Decisions D-1…D-6 were approved by Ben on 2026-10-22** (§1).
- **Q2 and Q7 were decided by Ben on 2026-11-12 (§0.10), with clarifications (§0.11).** *(Before that they were open recommendations; exercising the proposed ratio behaviour in a fixture did not settle Q7.)*
- **Stages 2, 3 and 4 are authorized and implemented; stage 4 stops at its review checkpoint. Stage 5 onward is NOT authorized.** **Q1 and Q6 remain prerequisites for any production-write test.**
- Stage 2 is domain code and tests; stage 3 is the first user-visible change (inspector W/H floor, creation pill); stage 4 is the Konva-free session controller, not yet connected to the editor. No dependency or CI change; no Konva wiring (§6.2–§6.7). No production-write test has been run for D.

**Base:** `main` = `790ddf9875f7ea4d35e594c52fc6eb1fdb218467` (PR #19 merge, Next.js 15.5.28), tree `db54dbef235a7a4d771f6e48a158f20f1e110677`. Branch: `slice-d-resize`. r1 = `8042cc8`, r2 = `b30373c`, r3 = `d1f0f3d`, r4 = `8b9b7d2`, r5 = `acca04e`, stage 1 probe and results = `e7c1831` (`e7c18318111b1f85cd5c4fe5c1edfa1e001a8b64`); r6 = `2d8ed45` (`2d8ed45b141e8de1be5a54b5da6ce35240928217`), stage 2 = `9e69c1c` (`9e69c1c2c7db97254e4f0057cc3419b7daf7d25a`); stage 2 correction = `df0bad3` (`df0bad37b1c9b130c2d6847b050028c1c5b0be16`); stage 3 is the next commit on the branch.
**Supersedes for planning purposes:** `native-publishing-slice-d-readiness.md` (2026-10-06), which stays as the historical readiness record, unaltered.
**Scope (production handoff Part 11):** Transformer resize + numeric consistency — `boundResize` (edge-diff, ratio, minimums, quantization, stored-box commit), the live pill, the anchor no-op rule, cursor ownership. Acceptance: preview == commit property tests, the R9 matrix including off-grid positions, cursor table tests. Plus the six approved decisions.
**Contracts:** #2 · #4 · #5 · #9 · #10 · #11 · #18 · #19 · #20 · #21 · #24 · #25 · #26 (and #3 for the creation-pill correction).
**Sources read for this plan:**
- `HANDOFF.md`, `native-publishing-production-implementation-handoff.md` Parts 2, 6, 11 and 12, `native-publishing-slice-d-readiness.md`, `native-publishing-slice-a-blueprint.md` (performance budgets), `docs/adr/ADR-003`, `docs/security-operations.md` §5 and §8, `decisions.md` D-031…D-035.
- The R9 record `~/Desktop/baxter-spikes/review9-progress-for-chatgpt.md` (T1–T18) and the spike source `spike-c2/src/Workspace.jsx`.
- The editor code on `790ddf9`: notably `precision.ts`, `snapping.ts`, `num-field.ts`, `SpreadStage.tsx`, `use-viewport-measure.ts`, `use-editor-keyboard.ts`, `use-autosave.ts`, `editor-island.tsx`, `editor-gate.tsx`, `next.config.js`, `middleware.ts`, `editor-smoke.spec.ts`.
- **Konva 10.3.0's `lib/shapes/Transformer.js`** (the installed version). Every Konva claim below was read from that source, not from memory or docs. It was re-read for r2, and for r3 its anchor branches (`_handleMouseMove`) and the start of `_fitNodesInto` were ported line by line into the evidence script. For r4, `lib/Util.js` `_inRange` (`left <= val && val < right`) was read for the early-return boundary.
- **The save path** (`apps/web/app/api/editor/[id]/route.ts`, `apps/web/lib/editor/db.ts` `saveEditorDocumentConditional`), read for r4's write-outcome rules (§8.5).
- **For r5's ownership rules (§8.5):** `apps/web/components/editor/state/save-payload.ts` (every PUT body is `{ doc, baseRevision, clientId }`: the whole document); `autosave-core.ts` and `use-autosave.ts` (one save in flight, never aborted by the client; a 409 is terminal, with no reload or merge); `packages/domain/src/editor/elements.ts` and `moves.ts` (create, duplicate, paste and drag re-parenting act only on the current unit's pages); `EditorShell.tsx` (`onCreate`, `onDuplicate` and `onPaste` select exactly the new ids); `use-editor-keyboard.ts` (⌘D duplicates).
- **Maths evidence:** `docs/evidence/slice-d-math-check.js` and its output `docs/evidence/slice-d-math-check.out.txt` (renamed from `slice-d-r2-math-check.*` in r3).
  - The script is isolated: not imported, not linted, not run by CI.
  - It reproduces Codex's r1 counterexamples.
  - It checks the rules with deterministic examples (§3.8), crossing-and-return paths, an exhaustive representation check, and 4,000 seeded random gestures (312,818 bounded moves) driven through the Konva port.
  - r4 adds Konva's early-return boundary cases (section H) and an exhaustive model of the production write-outcome protocol (section I, §8.5).
  - r5 adds section J (§8.5): ownership registered only by attributed creations and kept apart from the write journal, against r4's snapshot-derived rule, with unrelated elements present. Sections A–I and their output are unchanged.
  - Run: `node docs/evidence/slice-d-math-check.js` (exit 0; output byte-identical on every run).
  - **It is mathematical-model evidence.** Real Konva in three browsers is checked by the stage 1 probe (§6.1). The probe ran on 2026-10-23 and matched the port on every move.
- **Stage 1 probe:** `docs/evidence/slice-d-konva-probe/` (README; `results/summary.md`, `results.json`, per-browser traces; `results/investigation/`; `results/negative-controls/`). It is isolated in the same way as the evidence script and uses only the repo's installed `konva` and `@playwright/test`.

---

## 0 · Review resolution

### 0.1 Codex review of r1 `8042cc8` (2026-10-22) — answered in r2

Numbers in this table come from the r2 run of the evidence script. The current (r3) run is in §3.8; r3 leaves all of them unchanged except where §0.2 says otherwise.

"Correction" means the r1 *implementation approach* was wrong and is replaced. None of the findings reopens an approved decision. Finding 5 separates an unresolved product choice from what was approved.

| # | Finding | Kind | Resolution in r2 | Sections | Evidence |
|---|---|---|---|---|---|
| 1 | Centred resizing accumulates drift: r1 recomputed the centre from the previous rounded box each move. | Correction | A **segment** model: the centre is captured once per uninterrupted centred segment, in doubled hundredths, and never recomputed. Only the active-anchor-side raw edge is read from Konva. Alt pressed or released mid-gesture starts a new segment from the last bounded box. Max centre error 0.005 mm, no accumulation. | §3.3, §3.4, §3.5 step 4, §3.7 G6, §3.8 B1–B2, §7 | Script A1 reproduces r1's 5 → 5.02 mm. B1/B2 show r2 stable. Random: r1 drifts in 115,285 of 148,146 centred moves (max 0.14 mm); r2 max error 0.005 mm. |
| 2 | Unsnapped ratio resizing violates G5 (4.03 × 4 at 1.0087 → 4.07 × 4.03, error 0.0097 mm). | Correction | A **controlling axis** is always chosen: the snapped axis, otherwise the larger start axis, with ties defined. It is quantized first; the dependent size is derived from it in exact integer arithmetic and quantized. Floors are applied to the controlling size after quantization, using exact integer ceilings, so both axes meet their floors. Covers ratio + Alt and grandfathered shapes. | §3.5 step 5, §3.6, §3.7 G5/G7, §3.8 B3–B7, §7 | A2 reproduces r1's error. B3: the same input gives 4.07 × 4.04 (error 0.0003 mm). Random: r1 exceeds 0.005 mm in 5,289 of 40,000 moves; r2 max 0.005 mm. |
| 3 | Floating-point "exactness" claims are incompatible with JavaScript arithmetic (`0.03 - 0.01`). | Correction | All grid maths in **integer hundredths of a millimetre**. Four layers are distinguished: integer model, stored payload, geometric reconstruction, formatted text. Each gets an explicit guarantee or tolerance. Unchanged fields keep their original stored numbers, and no-op gestures write nothing. The r1 idempotence claim (G8) was false at odd parity and at the snap radius, and is replaced. | §3.1, §3.2, §3.6, §3.7 (G1–G8 rewritten), AC-2/5/7/8, §7 | A3 reproduces the float case. Exhaustive ±2000 mm: `toH(fromH(h)) === h`, `quantizeInspector` identity and `formatNum` = integer formatting, 0 mismatches in 400,001 values. Random: 0 non-integer outputs, 0 payload mismatches. |
| 4 | Wheel pan/zoom during a resize is undefined: `SpreadStage.onWheel` has no gesture guard. | Correction (proposed policy) | **Viewport freeze for the whole resize session**, from anchor press (including threshold-pending) to release or cancel. Wheel pan and zoom are suppressed (`preventDefault`, view unchanged). The viewport-size refit is deferred and applied once at session end. Keyboard routes are covered by the key guard, which now also blocks native Space/Enter activation of a focused control mid-gesture. Normal behaviour returns immediately on release, Escape, blur or unmount. | §4.6, §4.5, AC-20, §7, §8.2, §11 C14 | `SpreadStage.tsx` `onWheel` (lines 224–237); `useEffect([size])` refit (lines 108–113); `use-editor-keyboard.ts` control-target rule. |
| 5 | Space during an active resize still needs Ben's explicit decision. | Unresolved product question | The r1 claims that "no new product decision is needed" are removed. **Q2** carries Codex's recommendation ("Finish the current resize; if Space is still held after release, enable panning.") as a recommendation, not an approval. Stage 4 cannot complete, and the Space-mid-resize code and tests are not written, until Ben answers. | §1 D-4, §4.5, §6 stage 4, §10.3 Q2 | — |
| 6 | Grandfathered objects can be browser-tested. | Correction | r1's "not testable in a browser" claim is removed. A **local harness** runs the real editor island (`EditorGate` → `EditorIsland` → `SpreadStage` → Transformer) on fixture documents with mocked persistence: a fresh clone with no `.env` files, Playwright fulfilling every `/api/editor/*` request in the browser, and no production data. It covers enlargement, prohibited shrinkage, ratio, no initial jump and inspector edits. It is separate from the production suite, and its mechanism needs Codex's and Ben's agreement (Q5). | §8.2, §5, §6 stage 8A, §10.2 choices 15–16, §10.3 Q5, §11 C13 | `editor-island.tsx` boots from a `docRow` prop and saves only via `fetch('/api/editor/…')`. The editor components import no Supabase client. |
| 7 | Production-write budget and cleanup. | Correction | Separate **action** and **cleanup** allowances, write counting at request time, a hard stop enforced at the network layer, and cleanup in a fresh browser context with its own allowance. Ownership is checked before every delete, and a per-run journal plus a recovery mode handle interrupted runs. Residual risks and Ben-only approvals are listed. Most interaction coverage moves to the harness, so the production estimate falls from ≈38 to ≈19 PUTs per browser. **Not approved; no production-write test runs.** | §8.3, §8.5, §10.3 Q1/Q6 | `docs/security-operations.md` §8; `editor-smoke.spec.ts` (identity-by-geometry cleanup, `finally` path). |

**Preserved, as Codex accepted:** the staged implementation with review checkpoints (§6); the three-browser Konva probe before integration (stage 1); the generic `COMMIT`, autosave, authorization and editor-isolation invariants (§3.6, §5 "Not changed"); no silent bundle-budget increase (§9.2); D-1…D-6 as approved, except the D-4 interpretation now open as Q2.

### 0.2 Codex review of r2 `b30373c` (2026-10-22) — answered in r3

**Accepted by Codex:** the centre capture, the controlling-axis ratio calculation, the integer arithmetic, and the preview/commit payload approach. Codex also ran the r2 evidence script successfully.

**Kept in r3, with two refinements the corrected model forced (N2), stated so nothing accepted changes silently:**
- The first centre capture is unchanged. Re-capture while Alt stays held is replaced by **carrying** the centre.
- The controlling-axis logic is unchanged. Only the **input** to the ratio scale changes: the anchor position against our integer reference, rather than Konva's projected corner.

| # | Finding | Kind | Resolution in r3 | Sections | Evidence (current run) |
|---|---|---|---|---|---|
| 1 | The evidence script's Konva model kept the dragged corner's original direction in ratio mode. Real Konva 10.3.0 flips each axis when the anchor crosses the comparison point (the opposite corner, or the centre with Alt), producing negative extents and an anchor rename. | Evidence correction | The model is replaced by a line-by-line port of `_handleMouseMove`'s anchor branches (per-axis `reverseX`/`reverseY`, centred mirroring) and the start of `_fitNodesInto` (the early return — modelled in r3 as an inclusive [−1, 1] px, corrected in r4 to Konva's exact [−1, 1); the rename before `boundBoxFunc`). New crossing-and-return paths E1–E13 cover ratio with and without Alt, crossing x, y and both, checking negative-extent rejection, renaming, segment capture, floors and recovery. The same cases are added to the stage 1 real-Konva probe. | §3.8, §4.1, §6 stage 1, §7 | Script section D shows the per-axis reverse and rename. Sections E and F are summarised in §3.8. |
| N1 | **Defect exposed by the corrected model:** in one-edge ratio mode (corner + Keep proportions/Shift, no Alt), crossing the fixed corner on one axis while the other axis is still large makes Konva rename the anchor. r2's freeze-then-re-capture then re-anchors the box at its **far** corner. | Algorithm correction (behaviour choice for Ben: Q7) | **Ratio anchor clamp:** in `anchorDragBoundFunc`, after the threshold, the dragged anchor is kept at least the minimum box's extent away from the fixed corner on each axis. Konva therefore never sees a crossing in this mode: no negative extent, no rename, no skipped move. Beyond the corner the box follows the remaining axis's distance, or holds at the minimum box when the pointer is past both axes. It is continuous, and returning the pointer restores the earlier box exactly. Free and centred modes keep Konva's rename (unchanged #11 behaviour; continuous). | §3.5 step 0, §3.7 G9, §4.3, §10.2 choice 19, §10.3 Q7, AC-24 | r2: jumps of 9.5–15.8 mm per 0.2 mm pointer step; 150–202 out/back mismatches (E1, E2, E4); random gestures: 594 freezes/renames in this mode. r3: 0 freezes, 0 renames, 0 skips; max jump ≤ 0.09 mm; 0 out/back mismatches; one-move jump past the corner lands on the minimum box (E12). |
| N2 | **Defect exposed by the corrected model:** with Alt held, each anchor rename (centre crossing) re-captured the centre from the rounded box. The centre could then creep by 0.005 mm per crossing, unbounded. | Algorithm correction | While Alt stays held, the centre is **carried** across every segment change (rename, ratio toggle). It is re-captured from `prev` only when Alt is newly pressed. In ratio + Alt, the scale is computed from the anchor position against the carried centre, not from Konva's corner (which Konva projects from its own rounded node centre). | §3.3, §3.4, §3.5 step 5.1, §3.7 G6/G9 | E13: six centre crossings — r2 creep 0.010 mm, r3 0.005 mm. E5–E7: 0 out/back mismatches. Random: max centre error per continuous Alt hold 0.005 mm. |
| 2 | Production write-budget enforcement was imprecise: §8.5 blocked the request after the cap, and that blocked request itself exceeded the stated count. | Process correction | Three counters per phase (`attempted`, `admitted`, `blocked`). Caps A = 24 and C = 8 apply to **admitted** writes, reserved synchronously in the route handler before forwarding, so concurrency cannot exceed them. Admitted writes consume allowance whatever their outcome; retries consume again. Exhaustion terminates the action at its next await, takes the context offline, then closes it. Cleanup always runs in a fresh context under C with the same enforcement. Mocked tests are planned for the boundary, concurrency, retries, failures and cleanup after A exhaustion. | §8.5, §7, AC-22, §10.3 Q1 | Design only; the tests are planned for stage 8A (no production). |
| 3 | Automatic cleanup needs proven ownership: geometry cannot prove it, and a fresh context loads the newest revision, so human edits need not conflict. | Process correction | **Recorded element ids are mandatory** for automatic cleanup, checked against the pre-run baseline id set. **Geometry-only deletion is removed**; geometry remains a consistency check. An interruption before an id is recorded, or any ambiguity in ownership or current state, stops and reports for manual recovery. Nothing restores a baseline document over newer changes. Without the id instrumentation (Q6), the production suite and automatic cleanup stay blocked. | §8.5, §8.3, §10.3 Q6, §11 C17 | Design only. |

### 0.3 Codex review of r3 `d1f0f3d` (2026-10-23) — answered in r4

Codex reran the r3 evidence script and confirmed its output matches the committed output byte for byte.

| # | Finding | Kind | Resolution in r4 | Sections | Evidence actually run |
|---|---|---|---|---|---|
| 1 | Konva's early-return interval is [−1, 1), not the inclusive [−1, 1] the model used: `Util._inRange(val, left, right)` is `left <= val && val < right`. Exactly +1 px proceeds; exactly −1 px returns early. | Evidence and plan correction | `konvaStep` now uses `-1 <= v && v < 1` for width and height. §4.1, §3.5 step 0 and G9 are corrected. New deterministic boundary cases cover width and height at −1, 0 and +1 px and their 2^-20 neighbours, with the other dimension outside the interval — in the port and through the session. They are also added to the stage 1 real-browser/model comparison. | §4.1, §3.5, §3.7 G9, §3.8, §6 stage 1, §7 | Section H: every case as expected (−1 − 2^-20 proceeds and renames; −1, −1 + 2^-20, 0 and +1 − 2^-20 skip; +1 and +1 + 2^-20 proceed; through the session, +1 px reaches `boundResize` and lands on the floor). **No existing count or outcome changed**: across all 1,307,784 width/height values the earlier sections evaluate, none is exactly ±1 px or within 1e-6 px of it (closest 0.0019 px). |
| 2 | An admitted write whose outcome is unknown can still commit after teardown. Going offline or closing a context stops new traffic but undoes nothing the server has received; a delayed write could land after cleanup loads the document. | Process correction | §8.5 now tracks every admitted write's **outcome** — pending, committed, not-committed or unknown — from the route's actual status contract. All stay charged. Cancellation, connection failure, timeout and context closure are never proof of non-commit. Before going offline, the action phase **settles**: it waits a bounded time for admitted writes to answer. Cleanup resolves unknowns with a **fence**: the first committed cleanup write, which by the route's conditional update makes every older write permanently unable to commit. An explicit marker create-and-delete serves when nothing else needs writing. Ids are journaled from each write's body **before** it is forwarded (r5: those bodies now go to a write journal that never grants ownership; §0.4). Any outcome still unknown (including a cleanup write's own) → journal kept unfinished, recovery pending, new runs blocked, never declared clean. No whole-document restore. | §8.5, §7, §8.2, AC-22, §10.2 choices 22–24, §10.3 Q1, §11 C20–C21 | Section I (a model of the protocol, not the editor), over 360 exhaustive interleavings of late commits, browser-level duplicates, human edits and lost cleanup responses. **r3's outcome handling: 64 false "clean" reports with residue left after late commits. r4: 0 false "clean", 0 journals cleared with residue, 0 non-owned deletions, at most 3 cleanup writes.** The mocked browser tests are planned, not run. |

**No further defect was exposed.** Two improvements are made explicit:
- r3's "offline, then close" order would have aborted already-admitted writes and needlessly turned them into unknowns. r4 settles first.
- A browser may re-send an idempotent PUT below Playwright's interception. That cannot commit twice, because the update is conditional on the base revision (§11 C21).

### 0.4 Codex review of r4 `8b9b7d2` (2026-10-23) — answered in r5

**Accepted by Codex and preserved unchanged:** the corrected Konva boundary [−1, 1) and the conditional-PUT fence argument. Codex's own run of the r4 evidence script matched the committed output byte for byte. No maths change was requested and none is made: sections A–I of the script and their output lines are byte-identical to r4.

| # | Finding | Kind | Resolution in r5 | Sections | Evidence actually run |
|---|---|---|---|---|---|
| 1 | Write journaling and cleanup ownership must be separate. r4 defined `B0` as the current unit's ids but treated as owned every id outside `B0` in outgoing saves. Baxter saves the whole document, so those bodies carry existing elements on other pages, and a fresh cleanup document can carry someone else's new element through a delete save or the fence marker's save. Appearing in an outgoing write does not prove test ownership. | Process correction | **Two records, never mixed.** The **ownership registry** (the created-by-this-run set) is written only by the attribution step of a **declared test creation** — create, duplicate, paste, or the fence marker. The intent (run, kind, target unit) is fsynced first, saves are held while the creation is pending, the new id is read from this page's own unit ids before and after the gesture plus the selection, and the record (run, intent, target unit, id) is fsynced **before** any save containing the id is released. Zero or several new ids, a selection mismatch or a timeout → the held saves are aborted unforwarded, nothing is registered, the suite stops and reports. The **write journal** keeps every outgoing body's snapshot, base revision and outcome for late-write reconciliation and the model-consistency check; it never adds ownership, and neither does absence from `B0` or appearing after a reload. A guard aborts, unforwarded, any body with an id on the run's unit that is neither in that page's `B0` nor registered, and stops the suite (report, no ownership). Deletion: registered ids only, on their recorded unit, with the existing selection and model-consistency checks. The fence, the separate allowances, the recovery approvals and the no-restore rule are unchanged; the marker's creation and deletion are charged to C. | §8.5, §8.2, §7, §5, AC-22, §10.2 choices 21, 24–25, §10.3 Q1/Q6, §11 C22 | Section J (a model of the protocol, not the editor): 864 exhaustive runs per protocol — 6 action scripts × 6 other-party cases × 6 late-delivery slots × duplicate deliveries × lost cleanup responses. **r4's rule: an unrelated id entered the ownership set in all 864 runs, and a commit deleted an unrelated element in 590 (`p1` on another page in 590, a human's `h1` in 72, `h2` in 72); every run that r4's rule reported "clean" had deleted `p1`.** The other 274 r4 runs had stopped as recovery pending first (264 on the consistency check, 10 on a lost cleanup response), not because the rule was safe. **r5: 0 unrelated ids owned, 0 unrelated elements deleted or changed in any commit, 0 owned ids outside attributed creations, 0 false "clean", 0 test residue left unreported, 0 unattributed test elements forwarded, at most 2 cleanup writes.** Nine deterministic cases, covering every scenario Codex listed, are spelled out in the output. The browser cases are **planned, not executed**. |

**Why r4's evidence did not show this:** section I's model used a whole-document baseline and took owned ids only from action-phase bodies, unlike the plan's text (a unit baseline; every outgoing body, including the marker's). Its "0 non-owned objects deleted" could not have failed. Section I stays unchanged as the evidence for the outcome and fence protocol; section J applies r4's rule as written, with unrelated elements present.

### 0.5 Codex review of the stage 1 probe `e7c1831`; Ben's decisions (2026-11-04) — recorded in r6

Codex reviewed the stage 1 results (§6.1). Ben accepted that review and authorized **stage 2 only**, continuing on `slice-d-resize` from `e7c1831`, with the stage 2 row of §6 as the scope.

| # | Finding (§6.1) | Ben's decision | Where r6 records it |
|---|---|---|---|
| F1 | G9's "Not covered" wording is incomplete. | **Replaced with Ben's wording:** "When Konva skips a move because its proposed width or height falls in [−1, 1) CSS px, the box keeps its previous bounds. This can happen during a free or centred crossing, including a single move directly to the fixed edge or centre. The one-edge ratio clamp prevents crossing the fixed corner. A grandfathered axis can still be small enough on screen to trigger the skip." Conflicting stage 2 test expectations are aligned. | G9 (§3.7); §3.5 step 0; §7 (the one-edge ratio property; Ben's regression cases); §10.2 choice 19 |
| F2 | Konva's anchor-unchanged early return is not in the port. | The stage 2 fixture models it and distinguishes it from the extent skip in its callback trace (Ben's instruction). No algorithm change. | §7 (Konva port fixture) |
| F3 | Firefox zooms on an unprevented Ctrl+wheel mid-transform. | No plan change; §4.6's `preventDefault()` is required. | §4.6 (already annotated) |
| F4 | `destroy()` fires only the Transformer's `transformend`. | **Accepted:** when `destroy()` detaches the node during an active transform, only the Transformer emits `transformend`, without an event. The cancellation listener belongs on the Transformer. | §4.1, §4.4 |
| F5 | `listening(false)` while hovering an anchor leaves Konva's inner cursor set. | No plan change; §4.7's clear is required. | §4.7 |

**Unchanged by these decisions:** Q2 and Q7 remain open product questions; exercising the proposed ratio behaviour in a fixture does not settle Q7. Q1 and Q6 remain prerequisites for production-write testing. Stage 2 stops at its review checkpoint, before stage 3, any production-write test or merge.

### 0.6 Codex review of stage 2 `9e69c1c`; Ben's decisions (2026-11-04) — answered in the stage 2 correction

Ben accepted Codex's stage 2 review and the S2-1 recommendation, and authorized one stage 2 correction commit from `9e69c1c`.

| # | Item | Decision or finding | Resolution |
|---|---|---|---|
| S2-1 | Konva's anchor-unchanged return holds a box the port would snap (§6.2). | **Accepted (Ben): keep Konva's native hold.** When the bounded anchor is unchanged, the anchor stays in place and the previous box is preserved. Separate from Q7. The 13 differences across 6 gestures are fixture results. | G9 carries Ben's wording. A snap-enabled example is recorded for the browser harness (§8.2) and pinned as a fixture test. |
| 1 | A schema-valid rect at x = 0, width 0.004 mm, height 20 mm has a start width of 0 H; `ratioMinimumBox` returned NaN. | Define resize when one or both positive stored sizes round to 0 H; finite results; original values kept on a no-op; D-1 grandfathering kept. | §3.2 "Zero-H axes"; `ratioDefined`, `ratioMinimumBox`, `boundResize` (`ratioUndefined`); regressions for width only, height only and both, with payloads (§6.3). |
| 2 | §3.2 said a centre target is `2·toH(x) + toH(w)`; the implementation uses the sum of the two rounded edges. | Keep the implementation's rule (halfway between the rounded edges) and align §3.2. | §3.2 reworded; regression x 20.004, w 10.004 → centre target 25.005 mm (§6.3). |
| 3 | C16's `precision.ts` comment correction (planned for stage 2) was not made. | Complete it. | Comment attributes exact fixed-edge arithmetic to integer hundredths and keeps §3.7's float-reconstruction tolerance. |

### 0.7 Codex's stage 2 sign-off at `df0bad3`; Ben's decisions (2026-11-04)

- **Stage 2 signed off** by Codex at `df0bad37b1c9b130c2d6847b050028c1c5b0be16`; accepted by Ben.
- **Zero-H rule approved (Ben):** when either dimension at the start of a resize rounds to 0 H, a proportional corner drag holds the previous box, and a no-op release preserves the original stored dimensions exactly (§3.2).
- **Zero-H explanation corrected** (Ben's instruction): Konva can skip such a move or call `boundBoxFunc`; when it calls `boundBoxFunc`, the domain guard holds the previous box, and the guard stays. Side-handle skips on a shape below one screen pixel, and free corner growth, are recorded as fixture observations (§3.2), not as decided behaviour.
- **Stage 3 authorized** (only): the stage 3 row of §6 — the D-1 inspector W/H floor with the shared domain minimum, and the creation-pill correction.
- **Creation under the click threshold:** asked and confirmed (Ben, 2026-11-04): anchor dot only, no box and no pill (§4.9, choice #12 unchanged).
- Stage 4 (resize session, Konva wiring) needs Ben's separate go. Q2 and Q7 open; Q1 and Q6 gate production-write tests.

### 0.8 Codex review of stage 3 `f367b58` (2026-11-12) — answered in the stage 3 correction

- **One P2 finding: an off-grid floor that rounds upward.** `commitNum`/`stepNum` clamped to the minimum, then rounded, then guarded only against results *below* the minimum. A grandfathered 2.506 typed to 2 or stepped down became 2.51 (0.006 → 0.01; 3.999 → 4): a changed value, a history entry and a save — contrary to D-1 and §6.4. Stage 3's tests covered only values that round downward (2.504, 0.004).
- **The same growth by a second route:** focus shows the rounded display ("2.51"); leaving the field without editing committed that text.
- **Ben's instruction (2026-11-12):** shrink attempts preserve the exact stored value with no history entry or save; regression tests for 2.506, 0.006 and 3.999 covering typing, ArrowDown, and untouched focus/blur; do not start stage 4.
- Codex's other results: inspector W/H minima independent and correct on-grid; creation release, preview and pill share `creationGeometry` with no defect; the two Slice B expectation changes legitimate; scope confined to the 11 stated files.
- Answered in §6.5.

### 0.9 Codex sign-off of the stage 3 correction `2186526`; Ben's acceptance (2026-11-12)

- **Signed off for the stage 3 checkpoint; the P2 finding is resolved; no blocking findings.** Accepted by Ben 2026-11-12.
- Codex accepted the display-text no-op rule across numeric fields as text equality (retyping exactly the displayed text is a no-op), not edit tracking; mixed fields receive no current value.
- Codex's limits, recorded: the shell tests assert history and document identity with autosave mocked, so they are not HTTP-request assertions and do not prove an already-pending save cannot occur; the audit increase is not independently triaged, and an unchanged lockfile alone does not establish its cause.
- **Two non-blocking notes** — the typed-shrink-then-blur test pressed Enter first; HANDOFF's stale resume heading and "Stage 3 onward is NOT authorized" — addressed in §6.6 at Ben's instruction.
- **Q2 and Q7 presented to Ben for decision (2026-11-12). Stage 4 is not authorized** until he answers both and gives an explicit go.

### 0.10 Ben's decisions on Q2 and Q7 (2026-11-12)

Presented with options (a)/(b)/(c) for Q2 and (a)/(b) for Q7; Ben answered **"a"**, confirmed as **"a for both"**.
- **Q2 — decided: (a) finish the resize, then pan.** Pressing Space during an active resize session does not change it: the shape keeps following the handle and release commits one history entry, exactly as without Space. If Space is still held at release (or cancel), Space panning is available from then on; if it was released, the editor returns to normal. The viewport freeze (§4.6) holds for the whole session. Rejected: (b) cancel the resize on Space; (c) switch to panning mid-gesture.
- **Q7 — decided: (a) hold the fixed corner.** With Keep proportions or Shift on and Alt not held, a corner dragged past the fixed corner never re-anchors: the box keeps following the pointer's distance on the other axis, becomes the minimum box when the pointer is past both axes, and returns exactly when the pointer comes back (the ratio anchor clamp, §3.5, E1–E4, E12) — subject to F1, S2-1 and the zero-H rule (§0.11 clarification 3). Rejected: (b) re-anchor at the far corner. Free (non-ratio) handles keep the accepted #11 behaviour and centred (Alt) crossings stay continuous, unchanged by this decision.
- These answers remove the Q2/Q7 blocks on completing stage 4. **Stage 4 is still not authorized until Ben's explicit go.**

### 0.11 Ben's stage 4 authorization and clarifications (2026-11-12)

Ben accepted Codex's review of the cleanup `17b38cb` and of the Q2/Q7 record `201a474`, and authorized **stage 4 only**, from `201a474`. Q2 (a) and Q7 (a) stay decided and are not reopened. Clarifications, recorded in his words where given:

1. **Escape and window blur differ.**
   - Escape cancels the resize, preserves the selection, and may preserve a held Space.
   - Window blur cancels the resize and clears Space under contract #26. Returning focus must not leave panning stuck.
   - Pan becoming available after release or Escape means a **new** pointer gesture; the existing resize drag is never transferred into panning.
2. **Release commits at most once:** only after the 3 px threshold is crossed and the final geometry differs from the start in H. Clicks, unchanged geometry and cancelled sessions create no history entry and no new save.
3. **Q7 (a) retains F1, S2-1 and the zero-H rule.** The minimum-box / exact-return wording is not an unconditional guarantee: Konva's accepted skips (F1; a grandfathered axis small enough on screen), its unchanged-anchor hold (S2-1) and the zero-H ratio hold (§3.2) still apply.
4. The stale "written after Q2" lines (§7 session tests, §8.2 harness) and the unresolved-Q2 reference in §4.6 are replaced with the decided behaviour (done in this revision).

**Stage 4 scope and boundary (Ben):** the Konva-free session controller and its tests — threshold-pending and active lifecycle; segments, fixed references and centre carry; the Q7 ratio anchor clamp; synchronous bounded geometry and payload; release, cancellation and idempotent cleanup; keyboard suppression and accurate Space tracking; viewport-freeze policy and deferred-refit bookkeeping. Explicit inputs and callbacks, no Konva import; shared helpers may be extracted where resting behaviour is preserved; tests exercise the production policies stage 5 will consume. **Stage 5 stays unauthorized:** no real Transformer, no live node mutation or preview layer, no shell `onResize`, no live wheel/refit/pan integration. **Q3 stays at its default: resize only.** The release-point rule stays: commit the last synchronously processed bounded payload, not Slice C's mouseup-coordinate behaviour.


### 0.12 Codex review of stage 4 `8d2cd0c` (2026-11-12) — answered in the stage 4 correction

- **One P2 finding: disposal during termination did not stop owner callbacks.** `finish()` called `onCommit` → `onPreview(null)` → `onEnd` in sequence without checking whether an earlier callback had disposed the session. An owner that unmounts synchronously inside `onCommit` (its cleanup calling `dispose()`) still received `onPreview(null)` and `onEnd`; disposing inside `onPreview(null)` still received `onEnd` — so a deferred refit or a Space sync could reach a dead owner, contrary to §0.11 and choice 29. Codex reproduced both orders against the committed controller. Required: track disposal separately; stop every later owner callback after a disposing callback; keep the at-most-once commit and the normal order; regressions for disposal from `onCommit` and from `onPreview(null)` on release and cancel, with a pending refit and held-key residuals; no callbacks after disposal, no refit, listeners and timers cleared, later terminations no-ops; ordinary reentrancy unchanged.
- Codex's other conclusions: the stage 4 / stage 5 boundary is respected; threshold, segment capture before Konva, ratio clamp, synchronous payload, changed-only commit, Escape/blur and deferred refit match the authorized design; the session-owned capture guard is an acceptable alternative to a shared ref; Space's keyup reaching the shell is intended; silent disposal is right; the `crossed` equivalent mutant is reasonable.
- **Carried into stage 5 (Codex):** preserve the guard's ownership and residual cleanup — do not dispose the session routinely on release if that would discard required residual suppression; prove that syncing `onEnd.spaceHeld` and the later Space keyup cannot leave the shell's Space stuck; port/session agreement is not an independent proof of the clamp (it now shares the production function), so the numerical cases, the stage 1 evidence and the clamp negative control stay.
- Hosted CI on `8d2cd0c` (read by Codex): Node 24.22.2, 41 files / 629 tests, build, budget +986 B of +1024 B — all passed.
- Answered in §6.8.

### 0.13 Ben's acceptance of the stage 4 correction and stage 5 authorization (2026-11-14)

- Ben accepted Codex's review of the stage 4 correction at `fe5ca339af8901a249e9d73156443d360a30d4c9`; the disposal finding is closed. Hosted CI on it: 639 tests on Node 24.22.2; shared-JS headroom 38 B.
- **Stage 5 only** authorized, from `fe5ca33`: wire the reviewed `ResizeSession` into the editor, the controller as the source of resize behaviour, a thin adapter. (1) `SelectionTransformer` on the real Konva Transformer: start on an eligible anchor press; anchor moves, proposed boxes, active-anchor names and modifiers through the controller; `transformend` on the Transformer — a real mouseup releases, an eventless `stopTransform`/`destroy` cancels. (2) Preview through `ElementsLayer` with a shared `nodeAttrsFor` for rect and ellipse, node scale normalized to 1; preview, pill and guides from the bounded session result; release passes the last synchronously bounded payload through `updateElement` and one changed-only COMMIT `'Resize'`; selection and page ownership kept; clicks, unchanged releases and cancellations: zero history entries, zero new saves. (3) Handle eligibility, cursor ownership (extend the wrapper resolver), keyboard and viewport freeze; handles visible but inactive under Hand or Space; Q2 (a) and Q7 (a) with F1, S2-1 and zero-H; **Shift supplies ratio mode; the Keep proportions UI is stage 6.** (4) Keep the session's keyboard cleanup alive until a swallowed key's sequence finishes; dispose silently on owner unmount, including ended sessions with listeners left; a later Space keyup clears the shell's held state; disposal during a callback prevents every later owner callback. (5) Wheel and deferred refit from the anchor press, threshold-pending included; at most one deferred refit with the latest size after a live release or cancel; unmount never dispatches a refit into a disposed owner.
- Tests through the actual adapter and shell entry points (changed, no-op and cancelled releases; release before React renders; rect and ellipse preview geometry; Space held through release/Escape vs blur; focused-control keyup; deferred refit) with focused negative controls; report separately what ran against real Konva, in jsdom or through the port, and which native checks remain NOT EXECUTED. No write testing against a preview that shares production data.
- **Excluded:** stages 6–9, the Q5 harness, Q6 instrumentation, production writes, dependency or lockfile changes, any bundle-allowance increase. Q3 stays resize-only.
---

### 0.14 Codex review of stage 5 `3fcad11` (2026-11-18) — answered in the stage 5 correction

Verdict: accept after corrections; two P2 findings, both reproduced by Codex. Hosted CI on `3fcad11` passed (44 files / 676 tests, Node 24.22.2, budget +986 B of +1024 B). Codex reran the 14-case probe (14 / 14, Chromium 157) and found the scope as authorized.
1. **P2 — a cancel before the preview renders leaves the live node resized** (`SelectionTransformer.tsx` 95–98). The adapter's `transform` writes the node imperatively; a cancel only stopped Konva and cleared the preview state. When React coalesces the preview and its clearing, the rendered props never change, and react-konva's non-strict updates apply only changed props — so nothing repaired the node. Reproduced in Chromium 157 with real Konva: after a move and Escape delivered in one browser task, the node stayed 69.88 × 50.92 mm while the document stayed 40 × 30 mm with no history entry. Required: restore authoritative model geometry and scale on cancellation, independent of a preview render; rect and ellipse, before and after a rendered preview; live node attributes asserted.
2. **P2 — the host's end callback continues after an owner callback unmounts the stage** (`use-resize-host.ts` 122–124). Reproduced with the real hook and an injected `onSpaceSync` that unmounts synchronously: `space → unmounted → refit-after-unmount → adapter-after-unmount`. Not observed in ordinary production use.
- Notes: W16 is equivalent for the tested scheduling case only; keeping layout cleanup is right. `EditorShell.onResize`'s refs are updated during render — they do not observe queued reducer actions before render. **The briefing's autosave explanation was wrong:** `AutosaveScheduler` clears max-wait before `performSave`, so max-wait cannot fire during that save; the staged advances matter because React applies the save acknowledgement at `act` boundaries. No double-save defect was demonstrated (R1 counts one PUT).

### 0.15 Ben's authorization of the stage 5 corrections (2026-11-18)

- Fix the two findings, add the regressions, correct the autosave explanation; nothing else. (1) Cancellation restores authoritative model geometry and scale independently of whether React rendered a preview, refreshing the Transformer; from the current document, never stale captured geometry over a newer update. Rect and ellipse, before and after a rendered preview; live position, size/radii and scale asserted with document, history and preview; a later resize still works and a changed release commits once; a real Chromium/Konva regression for the same-task move/Escape, failing before and passing after. (2) Track host lifetime across callback boundaries; tests for unmount inside `onSpaceSync` and `onRefit`, the existing `onResize` case, normal order, deferred refit, exactly-once termination and residual suppression; valid under StrictMode; the injected reproduction distinguished from production behaviour. (3) Correct the autosave explanation in the briefing, test comments and handoff; no autosave behaviour change.
- **Excluded:** stage 6, merging, deploying, dependency versions, any bundle-allowance increase.

### 0.32 Codex's review of the conflict-test correction `6e0d18c` / `24a78c6` (2026-12-14) — accepted, one P2

Codex reviewed `073834c` → `24a78c6`; tree IDs matched the briefing:
- **Accepted:**
  - the simultaneous geometry/scale/pill/handles check;
  - both immediate-input tests;
  - the negative controls. The control removing the reducer's terminal `COMMIT` guard failed only in the synthetic case (in both browsers); real input alone would have missed it.
- **No evidence for an editor change.**
- **Evidence audit:**
  - all five delivery checksums and 611 archived file hashes matched;
  - an independent local unit run passed 970 tests in 49 files;
  - build `84HkFuE_z8SlaM53K-1Wq` summaries: A 159 + B 75 + C 69 + D 15 = 318; the second B run passed 75 again; stresses 100, 50 and 50.
  - Codex did not replay the browser matrix or rebuild.
- **Hosted CI passed on `24a78c6`:** [run 49212916130](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/49212916130) (push, `slice-d-resize`, head `24a78c6b4590c5c2a215fa5fad9c1c196542e8e2`; every step succeeded: install, typecheck, test typecheck, lint, test, build, budget).
- **P2 — a clean sample after the deadline still passed.** `waitForConflictRestore` checked elapsed time only after an *unclean* sample. A slow first read, or a later read crossing the deadline, returned success when it came back clean; a stalled evaluation could outlive the budget.
  - Codex reproduced it on the extracted method with a controlled clock and stubbed reads: unclean at 950 ms, 20 ms pause, a 550 ms read returning restored geometry → success with `elapsedMs` 1520 against the 1000 ms default.
  - This is a harness reproduction with simulated timings, not a measured editor delay.
  - In the 109 final ordinary restoration annotations the helper's own elapsed time was at most 286 ms: no late pass was observed. The immediate tests did not retain the helper's elapsed time.
- **Wording:**
  - the real-input 2/100 are releases that reached the page *before the first observed clean sample*, which alone does not establish that the session was still active (amended in §6.18);
  - the 409 ms maximum is a time to *observe* clean state on that VM: not cancellation or paint time, and no product threshold;
  - the two old failures remain individually unexplained.
- **Recommended, test-only:** extend the existing terminal-conflict reducer test with an unchanged-state identity assertion; no product seam.

### 0.33 Ben's authorization: the conflict-restoration deadline correction only (2026-12-14)

Ben accepted Codex's review of `6e0d18c` and `24a78c6` (§0.32), and authorized only:
1. **The deadline fix:**
   - one monotonic deadline fixed at entry, used throughout;
   - the first read, later reads and pauses bounded by the remaining budget;
   - the deadline checked before a clean result is accepted, so a clean result observed after it fails;
   - a stalled read must not hold the helper indefinitely;
   - exact geometry (position, dimensions and scale), the cleared pill and absent handles still required in one sample;
   - `ConflictRestoreError` and its diagnostics preserved, and timeout reporting not dependent on another unbounded evaluation;
   - late resolution or rejection must not turn a failure into success, change the result or go unhandled;
   - timers and observation resources cleaned up;
   - the 1 s default kept, with no weakening. It is a test synchronization budget, not an editor requirement.
2. **Deterministic regressions A–L** on a controllable monotonic clock (no real sleeps or scheduling luck), shown to expose the pre-fix implementation; a small test-only deadline utility is allowed if the real helper uses it.
3. **Diagnostics:**
   - deadline and elapsed time;
   - expected geometry;
   - first and last completed observations;
   - completed-sample count;
   - whether a read was pending;
   - unsatisfied conditions;
   - extra writes and PUT statuses;
   - the timeline where safely available.

   An explicit statement when no sample completed.
4. **The terminal-conflict reducer test:** a blocked `COMMIT` returns the unchanged state object, with document and history unchanged. No product seam and no reducer change.
5. **Evidence wording** as in §0.32, recording run 49212916130.
6. **Verification:**
   - the full set, as in §0.31;
   - the controls: delayed 400 ms (pass), beyond 1 s (fail), a clean sample after the deadline (fail) and a stalled read (bounded fail);
   - earlier controls kept under their original identities, and re-run where affected;
   - every failed attempt kept;
   - hosted CI on the final or a documented code-equivalent docs-only head. Pushing is authorized; merge and deployment are not.
7. **Q8 unchanged:** AC-18, thresholds, gating, the reference machine, fps interpretation, the recorder and the measurement policy. Performance is not rerun.
8. **Unchanged:** editor behaviour, resize maths, persistence, autosave, middleware, the write gate, the accepted click helper, the build verifier, dependencies, lockfiles, the bundle allowance and CI policy. No Q9, Q1/Q6 or stage 8B, and no production runs of any kind.

### 0.34 Codex's review of the deadline correction `24a78c6..41ea820` (2026-12-27) — targeted corrections requested

The original P2 (§0.32) is closed: a clean sample at 1520 ms cannot pass. Codex reproduced the old failure and the new behaviour, reran the 1015 tests, confirmed that group M closes the mutation gap, and accepted carrying the `4cb43ff` browser evidence to `41ea820`. No reason to change the editor. Three findings:
- **P2 — an early guard timer rejects a valid 999 ms result.** The guard's callback marked the read expired without checking the clock. Unclean at 950, pause 20, clean at 999, guard waking at 998.8 → `pending-at-expiry` at 998.8. In Codex's real-clock probe 40 of 100 deliberately stalled polls expired before 1000 ms, the earliest at 998.808. That count says nothing about browser failure rates.
- **P3 — the diagnostic could accept a result beyond 250 ms.** With the timer callback delayed, a timeline read completing after 400 ms was reported as `ok`. Diagnostics delay delivery of the failure, and no JavaScript timer can guarantee 1250 ms.
- **P3 — §6.18 still said two releases arrived "before the cleanup".** 2/100 earlier and 0/50 at `4cb43ff` (one equal timestamp) preceded the first observed clean sample; that is all the timestamps show.

Codex also noted that a change to the shared polling utility calls for rerunning the affected conflict scenarios and controls.

### 0.35 Ben's authorization: the three final deadline corrections only (2026-12-27)

1. **Early guard:** recheck the monotonic clock on wake-up; if early, re-arm for the rest of the same deadline, rounded up to a positive delay; keep the original read pending; clear the replacement guard; no extension, tolerance, grace or retry. 999 passes; 1000 and 1001 fail. The 1 s default and 20 ms pause stay.
2. **Diagnostics:** their own fixed monotonic 250 ms deadline, checked when a read fulfils or rejects; a late one is `timed-out`; a genuine in-budget error is preserved. The `ConflictRestoreError` stays authoritative. No promise of delivery at 1250 ms.
3. **The §6.18 wording**, history preserved; the two original failures are not claimed to be explained.
4. **Tests and mutations** (groups N, O, P; every mutation checked to have applied), the full verification with fresh browser runs and negative controls, hosted CI on the submitted commit.
5. **Unchanged:** product and editor behaviour, resize, autosave, reducer, write gate, click helper, build verifier, dependencies, lockfiles, CI policy, bundle allowance, performance thresholds and methodology. No production use, merge or deployment. Q8 and Q9 stay open, Q1 and Q6 unapproved, stage 8B not authorized. Then stop for Codex's review and Ben's decision.

### 0.30 Codex's review of the click-reliability correction `24f8bf4` / `073834c` (2026-12-13) — accepted

Codex accepted the click-helper correction at `24f8bf4` and the wording correction through `073834c` (reviewed range from `54dea3e`):
- **Closed:** the click-helper P2 (the helper checks the intended Konva hit target before pressing, presses once, then checks the committed selection; each wait has its own 3 s limit; the delayed-redraw regression reproduces the captured state; the no-redraw case expects zero clicks) and the documentation P3 (the earlier uninstrumented inspector failures stay unattributed, as the records now say).
- **Hosted CI passed on `073834c`:** [run 49073535018](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/49073535018), 970 tests. This supersedes the "pending CI" note in §6.17.
- **Evidence audit:** all five delivery checksums and all 658 archive digests matched; December manifests matched their results JSON; A + B + C = 296/297 with either batch B attempt, D 15/15, 311/312 overall; both click stresses 100/100; the modified conflict probe 99/100 (the pill assertion).
- **Suggestion, not done:** rename `clickT` in the click diagnostics to `precheckT`, or use the recorded mousedown time — the current value is taken before the hit-target wait and can predate the press by seconds.
- **Open P2 — conflict cancellation under WebKit:** both clean batch B attempts at `24f8bf4` failed the geometry comparison at `matrix-persistence.spec.ts` line 81 (preview 59.5 × 42.09 instead of 40 × 30). An isolated 100/100 series does not resolve them. The probe's times are test-side observation times, not cancellation or paint times. `SpreadStage.tsx` cancels in a React effect after `readOnly` changes, so the banner can be seen before the effect and the cleanup finish — consistent with the evidence, without establishing the cause of both failures. Codex recommended a test-only correction (§0.31).

### 0.31 Ben's authorization: the WebKit conflict-test correction only (2026-12-13)

Ben accepted Codex's review (§0.30) and authorized the conflict-test correction and investigation only. Decisions:
- **Observation time:** restoration may be *observed* up to about 250 ms after the banner on this slow VM. This is provisional, for tests only, and not a product threshold. Observation time is not cancellation time.
- **A bounded state wait** is authorized, initially **1 s**.
- **The cancellation contract is unchanged:** no commit, no history entry, no extra save.

Required:
- **Correct the test.** After the banner, poll — together, one browser evaluation per sample, 1 s deadline — for the complete geometry (position, dimensions and scale), the pill gone and the handles absent. On timeout report expected and actual geometry, pill and handles remaining, the first and last states, browser timestamps, elapsed time, extra writes and the session/selection state. Keep every existing check; do not weaken equality, raise unrelated timeouts or add retries.
- **A separate immediate-input regression:** an active resize with a changed preview → 409 → read-only detected → continue the drag and release at once → no commit, no extra PUT, no history or document change, eventual restoration including scale, later edits ineffective. A deterministic browser-side variant if real input cannot reach the interval, with real-input coverage kept separately. If a product seam would be needed, explain and return for review.
- **Negative controls** in disposable scratch copies, each against a passing unmodified control: geometry never restores; wrong position, dimensions or scale; the pill remains after the geometry restores; handles remain; the resize commits after the conflict; an additional save after the 409; a delayed but successful restore within the window passes. Real versus synthetic coverage documented.
- **Investigate** read-only taking effect, the session cancel, the geometry restore, pill and handle removal, and the automation's observation time. No root cause claimed without evidence. If the editor can commit, change the document, create history or save after read-only, that is a product defect: report it to Ben and Codex before any product change. Test-harness and test code only.
- **Verification** on the final commit: focused tests, the full unit suite, typechecks, lint, builds, budget, the harness-exclusion checks and the verifier regressions; the harness build from the final code; the scenario in Chromium, Firefox and WebKit; WebKit × ≥ 100 of the corrected test and the immediate regression repeated in WebKit; full batch B ≥ 2 times under the original conditions; the full matrix with the click suite and the new tests, reporting the actual new totals; every failure kept; diagnostic runs separate from clean ones; hosted CI on the final or a code-equivalent docs head (pushing authorized; merge and deployment are not).
- **Unchanged:** Q8 (AC-18, thresholds, reference machine, browser gating, fps interpretation, the timing recorder, performance policy), Q1/Q6/Q9, stage 8B, dependencies and lockfile, CI policy, the bundle allowance, production access of any kind.

### 0.28 Codex's review of the middleware-verifier correction `761e11b` / `54dea3e` (2026-11-23) — accepted

- **Accepted; the P2 middleware finding is closed.** Codex reran his reproduction on a copy of the real local build: the pristine copy passes, and the middleware and runtime deletions fail as candidate and as baseline. He also checked Next's middleware plugin: the `middleware` and `functions` maps are built from the same `edgeFunctionDefinition`, keyed by `page`, so the shared entry schema is supported by Next's code, not just assumed. Upgrades should revalidate it. A non-empty `matchers` requirement is not to be added.
- Hosted CI on `54dea3e` passed ([run 45290975056](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/45290975056): 970 tests; budget +986 B of +1024 B). All checksums match. The browser manifests agree with the reported runs, but 297 is not a clean first pass.
- **P2 (follow-up, unchanged code):** the harness `click()` silently continues after its 3 s selection deadline. It should fail clearly with diagnostics and have a regression test. The missed selection should be investigated with committed diagnostics in representative single-worker runs, with a regression for any demonstrated cause. No automatic retries; no weakened assertions.
- **P3:** narrow §6.16's causal claim to "intermittent WebKit selection failure; root cause unconfirmed", keeping the exact run counts and conditions.
- Full stage 8A acceptance remains pending Q8 and this browser-test reliability issue. Stage 8B stays on hold.

### 0.29 Ben's go-ahead for both follow-ups (2026-11-23)

Ben accepted the middleware fix and agreed both follow-ups, answering "Do both now". The scope offered and accepted:
- make the click helper fail clearly and investigate the WebKit selection failure — test-harness code only, single-worker runs, no automatic retries, no weakened checks;
- correct the plan, HANDOFF and briefing wording.

Stage 8B and Q8 are untouched.

### 0.26 Codex's review of the verifier corrections `43b5061` / `734156c` (2026-11-23) — one further correction

- **Closed:** the falsy-JSON finding and the timing-documentation finding. The earlier six cases fail correctly on a real build, as candidate and baseline. The extension-keyed client entry (`…/page.harness`) is accepted for the current build configuration. Hosted CI on `734156c` is confirmed through status and logs ([run 45117205447](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/45117205447): 934 tests; budget +986 B of +1024 B). The browser manifests (297) match their results.
- **P2 — middleware-manifest references not validated:** only the outer `middleware`, `functions` and `sortedMiddleware` types were checked. On a copy of a real build, deleting `server/middleware.js` (declared in `middleware["/"].files`, and not listed in required-server-files) still returned `ok: true`, as candidate and as baseline; deleting the edge runtime as well also passed. The fixture used empty maps although the real build has active middleware. Required: validate nested entries and their declared files; check sortedMiddleware against the entries; apply the same to function entries and to baselines; add an active-middleware fixture and regressions; repeat the real-build deletion check.

### 0.27 Ben's authorization: the remaining stage 8A middleware-verifier correction only (2026-11-22 23:27 local)

Fix the middleware completeness gap in the verifier only, using the existing artifact-reading and error conventions. Preserve legitimate empty maps and valid current Next output. Do not change product behaviour, middleware, the recorder, the write gate or performance policy. Required regressions:
- a valid active-middleware build;
- a missing executable and a missing edge runtime;
- a directory substituted for a file;
- an unreadable file where permissions allow;
- malformed nested entries and file lists, including falsy values and wrong types;
- invalid and escaping paths;
- sortedMiddleware referencing an absent entry;
- function entries;
- legitimate empty maps;
- every invalid input as candidate and as baseline;
- a controlled CLI failure.

Show the regressions exposing the pre-fix verifier, and repeat the real-build deletion with a pristine passing control. Complete verification: focused and full tests; typechecks; lint; default builds with the flag absent and `=0`; the harness build; real outputs against a valid baseline; the middleware cases failing through the CLI; the browser matrix. Hosted CI for the final code or a code-equivalent docs head; pushing for CI is authorized, merge and deployment are not. Correct summary-generation mistakes. **Q8 stays open**; performance need not be rerun and must not be relabelled. Deliver and stop for Codex's review.

### 0.24 Codex's fresh review of the stage 8A corrections (2026-11-23) — corrections still required

Reviewed `3773002` and the evidence through `5f159ca` (all 767 evidence hashes and the supplied checksums matched; code under `apps` and `packages` identical to `3773002`).
- **Satisfactory:** the shutdown-attribution fix (no remaining instance of the bypass; 11 helper regressions pass) and the per-commit timing recorder (7 regressions pass; a newer input cannot reset an earlier sample's start). Hosted CI on `fa47f72` confirmed through job status **and logs** (790 tests; shared JS +986 B of +1024 B). The native-Mac WebKit run audited against its raw samples (median 5 ms, p95 6, max 16; 60.48 committed previews/s; 59.48 distinct callback frames/s; negative control 142 ms).
- **P2 — falsy JSON bypasses validation** (`e2e-harness-verify.mjs` truthiness guards): `null` build manifest, `false` app-build manifest, `null` server app-paths manifest and `null` routes manifest each returned `ok: true, valid: true`.
- **P2 — incomplete artifacts certified:** required-server-files `files` ignored (a nonexistent declared file passed); an expected route passed with only its route name (server-manifest entry removed, server subtree deleted). The positive fixture lacked `server/pages-manifest.json`, which the briefing called required.
- **P3 — timing lifecycle prose inaccurate:** `end()` does not cancel samples; reset is not per gesture; §8.4 still described the obsolete mark/measure.
- **Q8:** Codex recommends Ben's native Mac as the interactive-performance reference with Chromium and Firefox measured there under a repeatable protocol; committed previews/s is not fps (recorded in §10.3 Q8; not decided).

### 0.25 Ben's authorization: stage 8A verifier corrections only (2026-11-22 22:42 local)

Fix both verifier findings, add meaningful regression tests (table-driven falsy and malformed values for candidate and baseline; omitted entries as well as deleted files; required-server-files entries and artifacts; pages manifests; directories substituted for files; unreadable artifacts; invalid baselines; valid default and harness builds), with fixtures aligned to the real build output; show every Codex reproduction failing and the new tests detecting the pre-fix verifier. Correct the timing documentation without changing the satisfactory implementation. **Keep Q8 open:** no change to AC-18, the reference machine, thresholds, browser gating or the fps interpretation; no optimisation or measurement-policy change. Complete verification (focused and full tests, typechecks, lint, default builds with the flag absent and `=0`, the harness build, the verifier on real outputs and a valid baseline, controlled failures, the functional browser matrix, existing performance evidence kept under its original identities), obtain hosted CI for the final code (pushing the branch for CI authorized; merge, production deployment and stage 8B not). No dependency, lockfile, CI-policy or allowance changes. Deliver, state "Stage 8A awaits Codex's independent review. Q8 remains open. Stage 8B is not authorized.", and stop.

### 0.22 Codex review of stage 8A `b3baf08` / `d35dc96` (2026-11-19) — accept after corrections

Verdict: accept after corrections; stage 8A not signed off; 8B unauthorized; Q1/Q6 not approved. All 30 checksums matched; bundle and evidence digests matched.
- **P2 — shutdown bypasses pending creation attribution** (`write-gate.ts` `endPhase` / `declaredCreate` / `release`): `endPhase` closed admission but released held saves while a declared creation was unresolved; the guard is not a substitute for attribution (a held save with only B0 ids passes it), and the creation could later register an id and return success after the context closed. Reproduced with the real gate, mock, journal and registry and a paused gesture (`repro-gate.cjs`): after shutdown one write forwarded and, on resumption, `new` registered.
- **P2 — performance samples not tied to the committed preview** (`SpreadStage` timing; the mark in `SelectionTransformer`; `perf-resize.spec.ts`): the frame callback measured from the newest global move mark at callback time, so a later input could replace the start and clearing all marks collapsed other pending callbacks. Reproduced deterministically (`repro-timing.cjs`): commit at 0 ms, a newer mark at 100 ms with no commit, the callback at 101 ms → **1 ms**. The supplied cadence data (Firefox 42–48/s; WebKit ~6/s, oldest-unserved 87–98 ms) showed the gate could pass numerically without establishing AC-18's ≥ 55 fps.
- **P2 — the exclusion verifier accepts missing artifacts** (`e2e-harness-verify.mjs`): missing manifests became empty objects; an empty directory passed as a default build, alone and with an empty baseline (exit 0, `ok: true`, `filesScanned: 0`). Leakage in the supplied default build is not shown; the gate could certify an invalid input.
- **P3 — packaged perf reports referred to failed invocations:** `runs/perf1.results.json` and `perf2.results.json` record zero tests and "port 3008 already in use", while separate logs report successful runs.
- **Other answers:** the Q5 architecture fits; harness-only attributes do not approve Q6; the conservative "recovery pending after a pre-fence 409" follows the literal rule and is not an unsafe-clean defect — Codex recommends a narrow amendment (Q9), not authorization; closing admission first is correct and offline alone is not a barrier; correct the unload wording to `beforeunload`; the cursor-after-release item is pre-existing and separate; a proxy URL can carry credentials, so "no credentials" was too broad. Codex reran the web suite (46 / 752, macOS, Node 22.22.3); GitHub had no workflow runs for either SHA (hosted CI unverified, not failed). Not executed by Codex: rebuilds, the three-browser suite, performance, runtime isolation, native-Mac WebKit, production anything.

### 0.23 Ben's authorization: stage 8A corrections and verification only (2026-11-19 02:22)

- Fix the three P2 findings, reconcile the performance evidence, add regression tests, complete stage 8A verification. Stage 8A is not yet accepted; 8B unauthorized; Q1 and Q6 unapproved.
- **1 · Shutdown × attribution:** close admission first; held saves stay held until attribution succeeds or is definitively rejected; bound the waits; on ambiguity, timeout, gesture failure or cancellation abort held saves unforwarded and record the outcome; no stale continuation may register, forward or return success after teardown; keep intent → attribution → registration → forwarding; keep atomic caps, charging and exactly-once outcomes; the id guard is an extra check, not attribution. Regressions: shutdown while the gesture is paused; during before/after observations; a thrown gesture and a timeout; cap exhaustion during a pending creation; held writes with existing ids and with new ids; a continuation resuming after shutdown; attribution succeeding inside the shutdown window; plus Codex's reproduction before/after and a real-harness race test.
- **2 · Performance:** bind moves to the bounded preview and its commit; an explicit coalescing rule; no later-input reset; no cross-gesture or post-teardown contamination; latency and cadence separate; rAF callbacks not called painted frames; harness-only. Regressions: Codex's 0/100/101 ms case; coalesced moves; several commits before a frame; moves with no new preview; cancellation, unmount and a next gesture; a delayed-frame negative control. Re-run with real paced input; report moves, coalescing, samples, elapsed, latency, cadence, environment, rendering. **Reconcile §8.4's median ≤ 18.2 ms with AC-18's ≥ 55 fps without claiming equivalence or weakening either; present any conflict for Ben's decision.** Complete the native-Mac WebKit remeasurement or report it outstanding; existing-drag data is context, not a substitute.
- **3 · Verifier:** positive evidence of a completed, valid build; missing artifacts are errors; a valid baseline; keep route equality, marker exclusion and the positive control. Tests for empty, missing/malformed manifests, partial builds, bad baselines, unreadable artifacts, valid default and harness builds, leaked routes/markers; show Codex's empty-directory commands failing.
- **4 · Evidence:** preserve failed attempts, labelled; capture JSON, logs, metrics and exact commands from the same invocations; unique per-run directories; commit/tree, build id, browser versions, environment and exit status; screenshots and metrics tied to their run; report all failed, skipped and unexecuted checks. Correct the `beforeunload`/`pagehide` wording; document accurately what the sanitized build environment allows. **Do not fold in the cursor issue. Keep the cleanup rule unchanged; record Codex's proposal separately.**
- **5 · Verification** from a fresh clone of the exact correction commit: the full battery, default builds (flag absent and `=0`), the harness build, route equality vs the baseline, 404s, absence of fixtures/test globals/attributes/mock code/timing hooks, the three-browser harness, performance separately, negative controls, interception and isolation with positive controls, bundle deltas without raising the allowance; hosted CI for the exact SHA when pushed, otherwise pending and never represented by local checks.
- **Boundaries:** no 8B, production credentials, data, writes, acceptance, cleanup or recovery; no Q1/Q6; no dependency, lockfile, CI-policy or allowance change, merge or deployment. Stop for Codex's review; if anything required is unavailable or fails, say so and leave acceptance pending.

### 0.20 Codex review of stage 7 `b596b92` (2026-11-18) — accepted

Verdict: accept `b596b92f9bcf2cb3ca90e5923e2bacb9ad02a6f5` as stage 7; no blocking findings, no required corrections. Parent `d946b2c`, tree `c74551ca…`; all 11 checksums matched. Codex confirmed: the union consumes the displayed selected boxes (page offsets; drag deltas only for movers), locked members stay and count, off-unit members never enter; the mixed-drag screenshot matches; total selection count deciding "multi" is consistent with handle eligibility (one displayed member of a larger selection → dashed border, no handles — a separate semantic choice if ever changed, not a correction); padlocks use inverse view scale and never listen; Konva's source confirms `strokeScaleEnabled={false}` resets the transform before the dash; 10 × 10 px inside the 11 px design box meets the size requirement; lines, images and text have no content renderers yet, so a locked one shows a padlock over empty canvas — disclosed, within scope, to revisit with their renderers. R28 relabelled `mixed` closes the stage 6 P3 (it does not make the setup actions real input). Reruns: web suite 45 files / 744; real-Konva Chromium 157 probe 36 / 36; two negative controls (padlock without page offset → 1 failure; no inverse zoom → 4). Exact-SHA hosted CI passed (Node 24.22.3; 744 tests; build; budget +986 B of +1024 B, **38 B headroom**; Konva editor-only). Not tested by Codex: Firefox, WebKit, screen readers, touch, trackpad, real OS focus loss, the styled Next app, the deployed app, production writes; no accessibility validation claimed.

### 0.21 Ben's acceptance, the Q5 decision and the stage 8A authorization (2026-11-18 23:37)

- Ben accepted that review; **stage 7 is accepted.**
- **Q5 — DECIDED (approved approach):** a `page.harness.tsx` route under `app/(editor)/e2e-harness/[fixture]/`; the harness page extension enabled only when `BAXTER_E2E_HARNESS=1`, normal extensions and routes preserved; a separate Playwright config on port 3008; a production-mode `next build` + `next start`; the real EditorGate → dynamic EditorIsland → EditorShell → SpreadStage → Transformer with normal app CSS and fixture docRows through the normal parser; an allowlisted fixture identifier, no arbitrary filesystem loading. **The harness must be absent from a default build** — runtime hiding, an unlinked URL, authentication or `notFound` alone are not evidence of exclusion; verify the mechanism against the installed Next version and stop if it does not exclude the route.
- **Authorized: stage 8A only** — the harness, fixtures, mocked-persistence tests and performance verification; stop for Codex's review afterwards.
  - **Isolation:** a fresh clone of the exact commit without `.env` files, production credentials, authenticated browser state or production documents; build and server processes with an explicit sanitized environment and placeholder public configuration; every editor API request intercepted and fulfilled from fixture state before navigation, never falling through; service workers and unexpected external requests blocked; only necessary localhost assets and mocked endpoints; an unexpected request fails the test; middleware/server rendering confirmed to need no production service; revision-aware mocked state; the esbuild probe supplementary only.
  - **Coverage in Chromium, Firefox and WebKit:** the §8.2 matrix (grandfathering; zero-H, F1, S2-1, minimum and rounding; all 8 anchors, fixed and moving edges, page offsets, right-page margins, cross-gutter, exact saved geometry; Keep proportions and Shift, side independence, gesture-start ratios, Q7, Alt centring and transitions; clicks, sub-threshold moves at several zooms, unchanged releases, Escape, blur, Hand and Space with geometry, selection, history and save counts; release before React paints; stage 5 cancel restoration before and after a rendered preview, then a next resize; the viewport freeze pending and active, the deferred refit with the latest size, wheel recovery; Space/Enter native-control activation and residual suppression; stage 6 checkbox keyboard, preference lifetime, typed/stepped W/H; stage 7 union borders, mixed locked drag, spread offsets, constant-size padlocks, pass-through in the styled app; undo/redo, mocked reload fidelity, conflict cancellation (an earlier held save answered 409 while the next gesture is active — no invented save during a preview), cursor ownership). Real input preferred; programmatic setup, synthetic same-task events and dispatched blur labelled; no claim of real OS focus loss, touch or trackpad without running them.
  - **Mock-only budget/ownership suite** (`editor-write-budget.harness.spec.ts` + helpers) covering the §8.2/§8.5 protocol against local mocks only; any observation seam harness-only and excluded from normal builds. **This does not approve the Q6 production attributes or the Q1 production-write allowances;** the helpers are not wired into production acceptance or cleanup.
  - **Performance (§8.4):** the 30-element reference fixture; resize-move handling through the next frame after React commits; a 2 s sweep with ≥ 60 delivered moves; samples, median, p95, max, browser/version, hardware, rendering mode and instrumentation; Chromium and Firefox median ≤ 18.2 ms; WebKit reported separately (native-Mac remeasurement if a VM result fails); handler time not equated with frame latency; instrumentation harness-only or proven eliminated; focused fixes only, any redesign reported.
  - **Verification:** typecheck, test typecheck, lint, full tests, default build, harness build, bundle checks in separate clean build directories; the default route manifest (flag absent and `=0`) without the harness and otherwise equal to baseline; the direct harness URL 404 on a default server; no fixtures, test globals, mock code or harness hooks in default output; the styled editor with all saves mocked; no unexpected external or real persistence traffic; shared-JS allowance unchanged (headroom and lazy deltas reported); focused negative controls (geometry, interception, route exclusion, budget/ownership); browsers installed without dependency or lockfile changes; anything unrunnable NOT EXECUTED; no harness execution added to CI and no CI-policy change.
- **Excluded — stage 8B is NOT authorized:** no production credentials, data access, writes, acceptance, cleanup or recovery runs; no Q1 allowance or Q6 production instrumentation; no merge, deployment, stage 9 or bundle-allowance increase.

### 0.18 Codex review of stage 6 `d946b2c` (2026-11-18) — accepted

Verdict: accept `d946b2c` as stage 6; no P1/P2. **P3:** the probe labelled R28 `real` although it locks the rectangle through a programmatic document COMMIT (`page.evaluate`) — a reporting correction, not a product defect. Codex verified all 16 checksums; reran the web suite (725) and the probe in Chromium 157 (28 / 28); reproduced N1 (11 failing of 63) and N12 (4) in a separate fixture. Exact-SHA hosted CI passed (Node 24.22.2, 725 tests, 38 B headroom). Recorded limits: N12 surviving the real-browser probe is valid — committed geometry can hide a Konva disagreement, so browser success must not be described as detecting it; mid-gesture pinning is covered by an injected UI dispatch only; toggle-ON browser cancellation covers rect-before-render and ellipse-after-render, not a full shape × timing matrix; the differently proportioned case is jsdom only. Not executed: Firefox, WebKit, screen readers, the deployed app, real OS focus loss, trackpad, touch, production writes.

### 0.19 Ben's acceptance and stage 7 authorization (2026-11-18)

- Ben accepted that review; stage 6 is accepted.
- **Authorized:** (1) correct R28's label to `mixed` and regenerate the evidence so runner, JSON, summary and briefing agree — no product change; (2) **stage 7 only**: D-6 selection and lock indicators; (3) tests, verification and a Codex handoff.
  - **Multi-selection border:** one dashed oxblood border around the union of the selected objects shown on the current unit, locked members included, replacing per-object outlines; no multi-object resize or handles; the [3, 2] dash and the existing screen-space overlay conventions; bounds in unit coordinates with page offsets; nothing from units not displayed; selection eligibility and navigation unchanged.
  - **Drag preview:** the border follows the displayed preview; only the members the existing drag moves are moved; locked members stay put and still count; the union is recomputed from displayed bounds, never the original union translated; cancel and release leave it on the resulting document geometry.
  - **Lock indicators:** a small vector padlock on every locked object on the unit, selected or not; ~11 screen px, inset at the top-left (choice 11), constant across zoom; no emoji, no icon dependency; placement from displayed bounds for every existing type, not node origins; a selected locked single keeps its solid outline and padlock, no handles; non-interactive (no selection, drag, marquee, pan, hover or cursor interception; no click-to-unlock).
  - **Visibility:** borders under Select and Hand, hidden under creation tools with the selection kept; padlocks independent of selection chrome; Hand/Space handle behaviour for eligible singles unchanged; presentation only — no change to geometry, selection, page ownership, history, dirty state or autosave.
  - **Preserved:** stages 5 and 6 (live-node restore, disposal checks, Keep proportions, independent W/H, keyboard cleanup, wheel freeze, deferred refit); Q3 resize-only; the accepted creation readout not reopened.
  - **Tests:** A multi-selection, B lock indicators, C visibility and non-mutation, D the isolated Chromium probe extended (multi bounds, mixed locked drag preview, lock placement, zoom stability, pointer pass-through; rendered node bounds and attributes; screenshots; R28 relabelled; focused negative controls for omitted locked members, wrong page offsets or preview translation, zoom-scaled padlocks and intercepting overlays); real input, programmatic setup, jsdom models and NOT EXECUTED kept separate.
- **Excluded:** stage 8 — no 8A harness or Q5 mechanism, no 8B production testing or writes, no Q1/Q6 assumptions or instrumentation (extending the isolated probe does not authorize the harness); no dependency, lockfile, persistence or CI-policy change; no bundle-allowance increase; no merge or deployment.

### 0.16 Codex review of the stage 5 correction `9c378bd` (2026-11-18) — accepted

Verdict: accept `9c378bd` as stage 5; both P2 findings resolved; no new blocking findings. Codex checked all 14 checksums; reran the two changed suites (52 / 52) and the same tests against `3fcad11`'s source (11 fail, 41 pass); reran the full web suite (697); reran the probe in Chromium 157 (18 / 18); reran its host reproduction (`["space","unmounted"]`). Exact-SHA hosted CI passed (Node 24.22.2, 697 tests, budget +986 B of +1024 B, 38 B headroom). Qualifications recorded: skipping restoration on a committed release is necessary because the final model props may equal the preview props; `elementById` is a latest-rendered-state mechanism, not a view of queued state; the live-attribute fake models react-konva's non-strict update for these attributes only, with real Konva as the complementary evidence; "no double-save defect was demonstrated" is the bounded conclusion. Not executed by Codex: Firefox, WebKit, the deployed app, real OS focus loss, trackpad pinch, touch, production writes.

### 0.17 Ben's acceptance and stage 6 authorization (2026-11-18)

- Ben accepted that review; both stage 5 P2 findings are closed.
- **Stage 6 only** authorized, from `9c378bd`: the D-2 Keep proportions checkbox, its client UI state, and its connection to the existing resize implementation.
  - **State:** default OFF; in the existing ephemeral editor UI state; kept across selection changes in the editor session; reset on reload / a new editor session; never in the document, localStorage, history or save payloads; toggling never dirties the document, creates history or schedules a save.
  - **UI:** a native checkbox labelled "Keep proportions", in the single-object inspector's Position & Size section directly below the X/Y/W/H grid; for rectangles and ellipses (no image support); disabled by the existing locked/read-only fieldset rules; the primary caption "Corner handles only. Shift does the same. W and H are typed separately." linked by `aria-describedby`, existing caption styling — **this resolves Q4**; native checkbox keyboard operation and editor shortcuts after checkbox interaction preserved.
  - **Behaviour:** the same preference drives Konva's `keepRatio` and the `ResizeSession` input; ratio only for corner handles when Keep proportions OR Shift; Shift adds, never inverts; side handles independent even with the toggle and Shift; the gesture-start box's ratio; the preference fixed for the active session per the controller's input contract, no new mid-gesture toggle, Konva and the controller never disagreeing; typed and stepped W/H independent; Alt, Q7, F1, S2-1, zero-H, minimums and grandfathering preserved; the accepted controller/domain behaviour reused, any contradiction reported rather than silently redesigned.
  - **Preserved:** the stage 5 corrections (uncommitted ends restore live geometry; committed releases keep theirs; host callbacks stop after synchronous unmount, StrictMode included) and keyboard cleanup, residual suppression, Space, wheel freeze and deferred refit.
  - **Tests:** state/UI (A), behaviour through the editor wiring for rect and ellipse (B), the Chromium probe extended with real checkbox interaction, proportional resizing, toggle-enabled side handle, Alt and Q7, and toggle-enabled cancellation before and after a preview render with live node and Transformer fit (C); focused negative controls; synthetic events, injected unmounts and browser coverage labelled.
- **Excluded:** stage 7 and later, the Q5 harness, Q6 instrumentation, production-write testing, merge, deployment, dependency, lockfile, persistence or CI-policy changes, any bundle-allowance change.

## 1 · Approved decisions (Ben, 2026-10-22)

The left column is Ben's decision as approved. The right column is how this plan makes it precise; it is reviewable, and if Codex or Ben finds it does not match the decision, the decision wins. **One interpretation is still open:** what Space does when pressed during an active resize (Q2).

| # | Approved | Precise definition used by this plan |
|---|---|---|
| **D-1** Minimum size | 4 mm per axis for shape resizing **and** inspector W/H. Existing smaller shapes are preserved, never enlarged automatically. An already undersized axis must not shrink further or jump unexpectedly. Changing the inspector's 2 mm floor is approved. | **Effective floor of an axis = `min(4 mm, the axis's value when the gesture or edit starts)`**, in integer hundredths (`min(400, start)`).<br>• A normal axis (≥ 4 mm) can go down to 4.<br>• An undersized axis (e.g. 2.5) can never go below its starting value. It **can** be enlarged, including to values still below 4 (2.5 → 3.2 is allowed), and the new value becomes its floor for the next edit.<br>• Nothing moves at gesture start, on selection, or below the D-5 threshold.<br>**Floors are checked after quantization** (§3.5).<br>**Typed edits:** a value below the floor clamps to the floor. For an undersized axis that clamp equals the current value, so the edit is a **no-op**: no history, no save, and the field shows the unchanged value. On a normal axis, typing 3 commits 4.<br>**Arrow steps:** same floor. Down from 2.5 is a no-op; up from 2.5 commits 3.5.<br>**Proportional (ratio) resize:** the controlling size is floored at the exact integer ceiling that keeps **both** axes at or above their floors (§3.5 step 5). If either axis is undersized, both sizes stay ≥ their start values: the shape can scale **up** proportionally but not down.<br>Applies to rect and ellipse in D (images inherit it in E; text has its own 10 mm width rule in G). |
| **D-2** Keep proportions | The toggle affects **corner-drag resizing only**. Typed W/H stay independent. Side handles never preserve ratio. Client-only, remembered for the editor session. Shift also enables proportional corner resizing. | `keepProportions` is client UI state (Part 6 already lists "ratio-lock toggle" as client editor state). It is never persisted, never in history, never autosaved, and resets on reload.<br>Ratio applies iff `(keepProportions ∨ Shift) ∧ the active anchor is a corner`. This is exactly Konva's own `keepRatio() ∨ shiftKey`, applied only in its corner branches. With the toggle on, Shift changes nothing.<br>The ratio is the **gesture-start** box's ratio: Konva computes its `sin`/`cos` at mousedown (§4.1).<br>What happens when the dragged corner passes the fixed corner in ratio mode is not covered by D-2 or #11; r3 proposes holding the fixed corner (§3.5 step 0) and asks Ben to confirm (Q7).<br>Wording and placement are proposed in §4.10. |
| **D-3** Cancel a resize | Escape or loss of window focus during a resize restores the original position and size, keeps the selection, and creates no save or history entry. | It extends the Slice C rule (C-5 / decision 2) to resize. **One meaning per press:** Escape during a resize cancels only the resize; the next Escape (no gesture) deselects and returns to Select, as today. Window blur cancels the same way. The viewport freeze (§4.6) ends at the cancel. |
| **D-4** Panning takes priority | While Hand is active or Space is held, handles stay **visible but inactive**, the hand cursor shows, and accidental resizing is impossible. Specify Space pressed **during** an active resize. | Handles render but do not receive pointer events. A press on one pans, exactly as a press anywhere else does. The inner Konva cursor is cleared at the moment handles become inactive, so a stale resize cursor can never show (§4.7).<br>**Space pressed during an active resize: OPEN — Q2 (Ben).** Today's drag behaviour does not settle it. Codex recommends: *"Finish the current resize; if Space is still held after release, enable panning."* That is a recommendation, not an approval. The code that depends on it (the session's Space policy, its tests and its acceptance case) waits for Ben's answer (§6 stage 4). |
| **D-5** Intent threshold | 3 **screen** px of movement before resizing begins, matching object drag. A handle click or sub-threshold movement changes nothing and creates no save or history entry. Define across zoom and at the crossing. | **Distance:** Euclidean, in CSS px, from the anchor-press point to the current pointer — the same measure as `DRAG_THRESHOLD_PX` in `use-stage-gestures.ts`. It is zoom-independent on screen, so in model terms it is `3 / (3.4 · zoom)` mm: 5.88 mm at 15%, 0.88 mm at 100%, 0.11 mm at 800%.<br>**Below it:** the box, guides and pill do not change at all.<br>**At the crossing:** the box jumps to the **full** displacement since the press (no swallowed distance), then is bounded and snapped like any other move. Same as drag.<br>**Latching:** once crossed, the gesture stays live even if the pointer returns within 3 px.<br>Modifiers pressed below the threshold take effect at the crossing. The viewport freeze (§4.6) applies from the press, including below the threshold. |
| **D-6** Selection and lock indicators | The specified dashed group border for multi-selections and the lock indicator for locked objects. Neither multi-selections nor locked objects get handles. Multi-object resize stays out of scope. | **Multi:** one dashed oxblood border around the **union** box of the selected objects shown on the unit (locked members included), replacing the per-object solid outlines. This follows the spike, where the multi border was the Transformer's border around all nodes with `borderDash [3,2]`. It travels with a drag preview.<br>**Lock indicator:** a small padlock on **every** locked object on the unit (the spike showed it on all locked objects, not only selected ones).<br>Both are implementation choices in §10.2 so Codex or Ben can object. |

**Naming note.** "D-1…D-6" are Slice D's decision labels (from the readiness document). They are unrelated to `decisions.md`'s three-digit log (D-001…D-035). The resize precision rules (§3) and D-1's contract amendment land in the log as **D-036** with the implementation (§13).

---

## 2 · Scope, exclusions, acceptance criteria

### 2.1 In scope
- Konva Transformer resize for **one** selected, **unlocked**, **non-line** element (rect, ellipse), using the Select tool, with the phase writable.
- The pure `boundResize` maths in integer hundredths (§3), the live `W × H mm` pill, snap guides, and the anchor no-op rule.
- Cursor chain extension (#21) and Hand/Space inertness (D-4); Space during an active resize as decided in Q2 (§0.10, §0.11).
- Cancel (D-3), the intent threshold (D-5), and the 4 mm floor with grandfathering in both resize and inspector (D-1).
- The Keep-proportions toggle (D-2), multi dashed border and lock indicator (D-6).
- The **creation-pill correction**: creation's preview box and pill show exactly what creation commits (§4.9).
- A keyboard guard (§4.5) and a viewport freeze (§4.6) during an active resize session.
- A **local browser harness** with mocked persistence for interaction, grandfathering and performance coverage (§8.2), subject to Q5.

### 2.2 Excluded
- Images, R2 and frame re-crop (E).
- Crop (F).
- Text resize — width-only, 10 mm (G; the domain function is written so G can reuse it).
- Fonts (G).
- Lines and endpoint handles (H).
- Rotation.
- **Multi-object resize** and multi position/size fields (#5).
- Page management and viewing modes (I).
- Export.
- Any change to D-035's 0.1 mm creation/drag/nudge grid.
- Moving E2E off production.
- Next.js upgrades and any dependency change. The open Dependabot alerts #86/#87 are tracked separately (§12).

### 2.3 Acceptance criteria

Each criterion is proved by the tests named in §7 and the browser cases in §8. "H" means integer hundredths of a millimetre (§3.1).

| AC | Criterion | Contract | R9 / decision |
|---|---|---|---|
| AC-1 | A moving edge snaps to the shared target set (page edges, centre lines, margins, other elements' edges and centres, locked included); the guide shows while engaged; released past the 1.6 mm radius it commits the free position. | #8, #9, #20 | T1, T2, T3, T5, T6, T17 |
| AC-2 | Only moving edges snap. Within a segment, fixed edges are **equal in H** to their captured values. An unchanged stored field keeps its **original stored number** (`Object.is`). A fixed edge reconstructed in floating point from stored values is within 1e-9 mm of its H value. | #9 | T2, Part 12 "off-grid X 20.05 → right edge exactly 70.00" (exact in H and in the stored `w`) |
| AC-3 | Corner drags without ratio snap both axes independently. | #9 | T4 |
| AC-4 | Ratio (toggle or Shift, corners only): one controlling axis — the snapped one, else the larger start axis, ties per §3.6. The controlling size is exact on the grid; the dependent size is derived from it within 0.005 mm. The fixed corner is pinned. | #10 | T10, D-2 |
| AC-5 | Alt/centred scaling: a centred axis does not snap. Its centre is captured when Alt is pressed and **carried while Alt stays held**, including across anchor renames and ratio toggles. Every bounded box during that hold has its centre within 0.005 mm of it, with **no accumulation** over any number of moves or crossings. Releasing and re-pressing Alt captures a new centre from the last bounded box. | #9 (tiebreaker) | T11 |
| AC-6 | Minimums, checked after quantization: ≥ 4 mm per axis, pinned to the fixed edge or centre. The minimum outranks the snap (guide dropped) and the ratio (factor floored exactly). No flip. Drag-through in free and centred modes freezes at the last good box for one move, then resumes per #11; in one-edge ratio mode the crossing never reaches Konva (AC-24). Grandfathered axes per D-1. | #11 | T7, D-1 |
| AC-7 | **Payload equality:** the committed patch is the stored bounded-preview payload, the same numbers (`Object.is`), not recomputed at release. **Canonical values:** every changed stored value is `h / 100` for an integer h. **Text:** pill text = `formatNum` of the payload = inspector text after commit. Top/left anchors commit position too. | #9, #19 | T1–T18, Part 12 stale-position regression |
| AC-8 | One history entry per changed gesture. Zero for anchor clicks, sub-threshold movement, a gesture whose release box equals the start box in H, cancel, or a locked target; in all these the document reference is unchanged, so stored values are untouched. One autosave per changed gesture; zero for the rest. Undo/redo restores box and selection exactly. | #24, #25 | T8, T9, D-3, D-5 |
| AC-9 | Resize never re-parents; a cross-gutter stretch keeps the owning page and may produce negative page-relative X. | #2 | T18 |
| AC-10 | Handles only for one unlocked non-line object with the Select tool. Hidden under creation tools (selection persists). Visible-but-inactive under Hand or Space. None for multi or locked (the border remains). | #4, #5, #20 | T16, D-4, D-6 |
| AC-11 | Cursor: Konva's directional anchor cursors on the inner element; the wrapper resolver extended, never forked. The resize cursor is held through the gesture; `grab` when handles are inactive; no stale cursors after cancel, blur or tool change. | #21 | D-4 |
| AC-12 | Escape or blur mid-resize restores the original box, keeps the selection, and writes nothing. | — | D-3 |
| AC-13 | 3 px intent threshold at every zoom, with the crossing behaviour of D-5. | — | D-5 |
| AC-14 | Inspector W/H floor of 4 mm with grandfathering; typed W/H independent of the toggle. | #19 (amended by D-1) | D-1, D-2 |
| AC-15 | Multi dashed union border; lock indicator on locked objects. | #5, #20 | D-6 |
| AC-16 | Creation preview and pill equal the committed element. | #3, #19 | readiness §4 |
| AC-17 | Reload fidelity: committed boxes survive autosave and a full reload exactly. | #25 | — |
| AC-18 | Resize frame time on the 30-element reference document meets ≥ 55 fps (§8.4). | blueprint budget table | — |
| AC-19 | Shared First-Load JS grows **0 B**; Konva stays editor-only; the island chunk is measured and reported; the production build contains no harness route. | blueprint A7 | — |
| AC-20 | **Viewport freeze:** from anchor press (threshold-pending included) to release or cancel, wheel pan/zoom changes nothing and the viewport-size refit is deferred to session end. Normal wheel behaviour and any deferred refit apply immediately after release, Escape, blur or unmount. | — | Codex finding 4 |
| AC-21 | **Grandfathering in a real browser** (local harness): an undersized axis enlarges, cannot shrink, does not jump at press or crossing; ratio on an undersized shape scales up only; inspector edits per D-1. | #11, #19 | D-1, Codex finding 6 |
| AC-22 | **Production writes** (only when Q1 and Q6 are approved): attempted / admitted / blocked counted per phase; **admitted** writes never exceed A = 24 (actions) or C = 8 (cleanup) per browser, including under concurrency. Every admitted write's outcome is recorded as committed, not-committed, not-forwarded or unknown, and nothing treats a lost response as non-commit. The action phase settles before going offline. Cleanup runs in a fresh context and fences unknown outcomes with a committed write. **Ownership comes only from attributed declared creations**, registered before any save containing the id is forwarded, in a registry kept apart from the write journal; ambiguous attribution stops the suite with nothing forwarded. Automatic deletion only of registered ids on their recorded unit; unrelated elements (other pages, other people's, unregistered `B0` ids) never enter the registry and are never deleted or changed by cleanup. "Clean" only when nothing remains unknown and no registered id remains; otherwise the journal stays unfinished and recovery is pending. | security-operations §8 | r1 finding 7; r2 findings 2–3; r3 finding 2; r4 finding 1 |
| AC-23 | **Space during an active resize** (Q2 (a), §0.10–§0.11): it does not change the session — threshold-pending or active; release commits at most once; Escape cancels with zero commit, selection kept, Space kept if held; window blur cancels with zero commit, selection kept, Space cleared. Panning is available only to a **new** pointer press after the session ends; Space held before the anchor press means no session starts (D-4). | #26 | D-4 |
| AC-24 | **Ratio crossing** (one-edge ratio: corner + Keep proportions/Shift, no Alt), subject to Q7. The dragged anchor never crosses the fixed corner's minimum-box extent: no freeze, no anchor rename, the fixed corner never moves. The box is continuous across the crossing; beyond both axes it is the minimum box. Returning the pointer to an earlier position restores the earlier box exactly. Centred crossings (Alt) stay continuous and recover exactly with the centre carried. | #10, #11 | r2 finding 1; N1, N2 |

**R9 cases not in D:** T12a–c (text, Slice G) and T14 (image frames, Slice E). Its "top/left resize commits x/y" regression is covered here with rect and ellipse. T15 (multi union move) shipped in Slice C.

---

## 3 · The resize calculation (pure domain)

### 3.1 Representation: integer hundredths
All grid maths runs on **integers counting hundredths of a millimetre ("H")**. Floating point appears in exactly three places, each with a stated rule:
- **Raw pointer input** (Konva's proposed box, px → mm) is a float. It enters the integer model once, through `toH`.
- **Stored values** are the doubles `h / 100`.
- **Geometric reconstruction**, such as `x + w` computed by other code, is float arithmetic on stored values.

Helpers (new `packages/domain/src/editor/hundredths.ts`; pure):
- `toH(mm) = Math.round(mm * 100)`, with `-0` normalised to `0`. For every canonical stored value it is exact: `toH(h / 100) === h` for all integers h in ±200,000 (±2 m), checked exhaustively.
- `fromH(h) = h / 100`, with `-0` normalised. This is the **canonical stored value** for h. It equals `quantizeInspector(fromH(h))`, so it is the same double the inspector path would store. `formatNum(fromH(h))` equals the decimal digits of h (checked exhaustively).
- Integer `floorDiv(a, b)`, `ceilDiv(a, b)` and `roundHalfUpDiv(a, b) = floorDiv(2a + b, 2b)`. The float quotient is corrected by the exact integer remainder. All intermediates stay below 2^53 for documents up to 1 m (asserted in tests).
- Snap and centre targets are held in **doubled hundredths ("H2")**, because an element centre can fall on a half-hundredth. `halfUp(t2) = floorDiv(t2 + 1, 2)` converts H2 to H, rounding ties toward +∞.

**Box in unit space:** `{ x, y, w, h }` in H. Page offsets (148/210 mm trims → 14,800/21,000 H) are integers for every current format preset (148×210, 210×297, 210×210; margins 12/15/19 mm).

### 3.2 Inputs and start box
- **`start`** — the element's box at gesture start, unit space, in H. Edges are converted edge-wise:
  - `L = toH(x) + offH`
  - `R = toH(x + w) + offH`
  - `T = toH(y)`
  - `B = toH(y + h)`
  - `w = R − L`, `h = B − T`.

  For canonical stored values this equals `toH(x) + toH(w)` exactly (200,000 random pairs, 0 mismatches). For a legacy non-canonical value — the schema permits one, no current code path writes one — each edge is within 0.005 mm of its stored geometry.
- **`floors`** — `fl.w = min(400, start.w)`, `fl.h = min(400, start.h)`.
- **Zero-H axes (stage 2 correction).** The schema accepts any positive stored size, so an axis can be positive in mm and still have `start.w = 0` or `start.h = 0` after edge rounding (x 0, width 0.004 mm). Such an axis is defined and finite:
  - its floor is `min(400, 0) = 0`, so D-1 grandfathering holds: it never shrinks below its start and can grow;
  - free, side and centred (Alt) moves work as for any axis; an edge dragged through the fixed edge freezes as usual (§3.5 step 1);
  - **ratio needs a proportion**, so when either start axis is 0 H a ratio move (corner + Keep proportions/Shift, with or without Alt) **holds the previous box**: no snap, no guide (`ratioUndefined`). `ratioMinimumBox` is the start box. **Approved by Ben, 2026-11-04.** Konva can either skip such a move (its proposed extent is under 1 px) or call `boundBoxFunc`; when it calls `boundBoxFunc`, this domain guard holds the previous box, and the guard stays;
  - a release whose box equals the start in H commits nothing, and the payload keeps the original stored numbers (§3.9), so a 0 H axis is never written as 0. A move that gives it size commits a canonical value.
  - **Fixture observations** (the test-only Konva port, stage 3 correction; to confirm in the browser harness). The port draws the node from the H box (0 px on a 0 H axis); real Konva draws the stored 0.004 mm, which is 0.014 px at 100 % and 0.11 px at 800 %, so both are under 1 px:
    - **ratio:** on a shape with one 0 H axis, Konva skips an ordinary drag (5 mm: proposed 0.017 px). A very long drag (800 %, 200 mm) reaches `boundBoxFunc` (proposed 1.2 px), and the guard holds. On a shape with both axes 0 H, Konva's ratio basis is ~1:1 from the stored 0.004 × 0.004 mm, so it calls `boundBoxFunc` on every move, and the guard holds;
    - **free side handles:** the side handle that grows the 0 H axis proceeds (width 0 → right handle +5 mm → 5 × 20). A side handle that moves only the other axis is skipped, because the untouched 0 H axis is under 1 px on screen. On a shape with both sides under 1 px, every side handle is skipped for that reason;
    - **free corner handles** proceed and grow both axes together (0 × 0 → 5 × 3).
  - **For someone resizing such a shape:** a corner handle with proportions off grows it in both directions; the side handle on its thin side widens it. With Keep proportions or Shift on, the corners do not change it, and a side handle along its long side does nothing until the thin side has some size.
- **`targets`** — H2 values from `buildTargets` geometry: page edges, centre lines and margins, plus every other element on the unit (locked included, #20), excluding only the resized element. Element edges are `2·toH(edge)`. An element's centre target is **halfway between its two rounded edges**: `toH(left) + toH(right)` in H2, exact at a half-hundredth (stage 2 correction). For canonical values this equals `2·toH(x) + toH(w)`; for a legacy non-canonical element it can differ by half a hundredth (x 20.004, w 10.004: rounded edges 20.00 and 30.01 → centre 25.005 mm, where `2·toH(x) + toH(w)` would give 25.00). They are built once at gesture start. The snap radius stays 1.6 mm (`SNAP_RADIUS_MM`), applied in mm through the existing `bestSnap`. Its tie rule — smaller correction, then the lower target value — is unchanged and deterministic.
- **`raw`** — Konva's proposed box (absolute stage px), converted to unit-space mm with the existing inverse `mm = (px − view.x|y) / view.scale` (contract #9). **Only the raw edges on the active anchor's side are read** (§3.4). Konva's own fixed edges and centre are never used.
- **Modifiers and anchor** — `ratio = (keepProportions ∨ shiftKey) ∧ isCorner(anchor)` and `alt = altKey`, sampled from the same DOM event Konva uses. `anchor = tr.getActiveAnchor()`, which reflects Konva's rename on drag-through.

### 3.3 Segments
A **segment** is a maximal run of moves with the same key `(active anchor, ratio, alt)`. A segment starts at the first bounded move after the threshold crossing, and whenever the key changes: Alt pressed or released, Shift or the toggle changing ratio on a corner, or Konva renaming the anchor after a drag-through. At a segment start, the per-axis references are **captured from `prev`**, the last bounded box (integers, exact):
- **One-edge axis:** the fixed edge `F` is `prev`'s edge opposite the active side. `dir = +1` when the moving edge is right/bottom, −1 when left/top.
- **Centred axis (Alt):** the doubled centre `C2`. When Alt is newly pressed (or the gesture starts with it), `C2 = 2·prev.pos + prev.size`. **While Alt stays held, `C2` is carried unchanged into the new segment** (anchor rename, ratio toggle) and is never re-derived from a rounded box. *(r3, N2: re-capturing from `prev` at each rename crept 0.005 mm per crossing.)*
- **Axis not touched by the anchor** (side handles): it keeps `prev`'s values.

Inside a segment these references **never change**. That is the fix for r1's finding 1: no reference is ever re-derived from a rounded box mid-segment. A fixed edge captured from `prev` is exact, because `prev`'s fixed edge equals it. A centre is carried rather than re-captured while Alt is held, because `prev`'s centre may sit 0.005 mm off.

### 3.4 What Konva contributes per move
Konva moves the dragged anchor to the pointer (`anchorDragBoundFunc` may adjust it first). Then:
- **Free and centred modes:** the raw edge on the active side **is** the anchor's coordinate. Konva's other edges come from the node box we set on the previous move; with Alt, it mirrors them about **its current node centre**, which is the rounded `prev` — the value r1 fed back and drifted on.
- **Ratio mode:** Konva places the dragged corner at `comparePoint + hyp·(cos, sin)`, with a per-axis sign. `comparePoint` is the opposite corner of the current node box, or its centre with Alt; `hyp` is the full Euclidean distance from `comparePoint` to the anchor (not a projection); `cos`/`sin` come from the gesture-start box. Each axis flips independently when the anchor is strictly past `comparePoint` on that axis (§4.1).

The bounded-move maths therefore reads only:
- **free and centred axes:** `e = raw edge on the active side` (right → `raw.x + raw.width`; left → `raw.x`; same for y);
- **ratio:** the **anchor position** `a` (after the threshold and the ratio clamp, §3.5 step 0), measured against the segment's own integer reference. This is Konva's own hypotenuse rule without Konva's rounded node box (r3, N2);
- **all modes:** the raw extent sign, for the drag-through freeze.

### 3.5 Algorithm (one bounded move; order encodes the precedence of §3.6)
0. **Ratio anchor clamp** (in `anchorDragBoundFunc`, after the D-5 threshold; one-edge ratio only, i.e. corner + ratio, no Alt; r3, N1; behaviour subject to Q7).
   - Compute the minimum box: `kMin` on the larger start axis and its derived partner, as in step 5.5.
   - On each axis, if the proposed anchor is closer to the segment's fixed corner `F` than that axis's minimum extent (measured toward the natural side), move it to exactly that extent: `a_axis = F_axis + dir·minExtent_axis` (stage px).
   - Konva then never computes a negative extent and never renames the anchor.
   - For a normal axis it never produces a raw extent inside Konva's early-return interval [−1, 1) px (§4.1), because a 4 mm floor is ≥ 2 px even at 15% zoom (4 mm × 0.51 px/mm). A grandfathered axis can still be small enough on screen (its minimum-box extent under 1 px) to trigger Konva's skip, and the box then keeps its previous bounds (G9, F1).
   - Step 0 runs in `anchorBound`; steps 1–6 run in `boxBound`.
   - Beyond the corner on one axis, the box is driven by the other axis's distance; beyond both, it is exactly the minimum box. One fast move past the corner lands on the minimum box too (§3.8 E12).
1. **Drag-through freeze** (free and centred modes; it cannot occur in one-edge ratio after step 0). If `raw.width ≤ 0` or `raw.height ≤ 0`, return `prev` with no guides.
   - Konva has already renamed the anchor before calling `boundBoxFunc` (§4.1), so the next move starts a new segment.
   - **Free axis:** the new fixed edge comes from `prev`, so the gesture resumes from the opposite edge. Contract #11 accepts this; the box is continuous because it was pinned at the floor. Ben's recorded "hold until mouseup" preference is **not** adopted for free axes (#11: do not change it pre-emptively).
   - **Centred axis:** the centre is carried (§3.3), so the symmetric box continues unchanged.
2. **Segment key.** If the key differs from the current segment's, capture a new segment from `prev`, carrying the centre while Alt stays held (§3.3). In the session this happens in `anchorBound`, before Konva runs, so the clamp in step 0 always uses the current segment's fixed corner.
3. **Free one-edge axis** (no ratio, no Alt), fixed edge `F`, direction `dir`, floor `fl`:
   1. Snap: `bestSnap([{ value: e, rate: 1 }], targets)` in mm. If it engages, `E = halfUp(t2)` and the guide is `t2`. Otherwise `E = toH(e)`.
   2. Floor, **after quantization**: if `dir·(E − F) < fl`, then `E = F + dir·fl` and the guide is dropped.
   3. `size = dir·(E − F)`; `pos = F` when `dir = +1`, else `E`. Both are integers.
4. **Centred axis** (Alt, no ratio), centre `C2`, floor `fl`:
   1. No snap.
   2. `W = max(fl, toH(2·dir·(e − C2/200)))`. The width comes from the dragged edge against the **segment** centre.
   3. `pos = floorDiv(C2 − W, 2)`. The centre is exact when `C2 − W` is even; otherwise it sits half a hundredth (0.005 mm) low, deterministically, and **the error never accumulates** because `C2` is fixed for the whole Alt hold.
5. **Ratio** (corner; both axes one-edge, or both centred with Alt). `S0w`, `S0h` are the **gesture-start** sizes in H (Konva's ratio basis):
   1. **Raw scale** from the anchor position `a` (mm × 100, a float in H) and the start diagonal `hyp0 = hypot(S0w, S0h)`. One-edge: `s = hypot(a − F) / hyp0`. Centred: `s = 2·hypot(a − C2/2) / hyp0`. This is exactly Konva's corner rule (`hyp·cos`, `hyp·sin`) applied to our integer references. (r2 read Konva's raw corner instead. That is identical for one-edge ratio, but with Alt it inherits Konva's rounded node centre — N2.) The larger start axis `big` (x when `S0w ≥ S0h`) still decides the default controlling axis.
   2. **Snap candidates** (one-edge only; centred axes never snap): for each axis, the candidate moving edge `F + dir·S0·s` (mm) is checked with `bestSnap`.
   3. **Controlling axis `k`, deterministic:** the axis whose snap engaged; if both engaged, the one with the smaller correction (mm); if the corrections are equal, `big`; if the start sizes are also equal, x. With no snap, `k = big`.
   4. **Controlling size:** snapped → `E = halfUp(t2)` and `size_k = dir·(E − F)`; otherwise `size_k = Math.round(S0k·s)`.
   5. **Floor, exact:** `size_k ≥ kMin = max(fl_k, ceilDiv(fl_o·S0k, S0o))`. If raised, the guide is dropped. This guarantees `size_k·S0o/S0k ≥ fl_o`, so the dependent size also meets its floor. With an undersized axis, `kMin ≥ S0k`, so both sizes stay ≥ their start values (D-1).
   6. **Dependent size:** `size_o = roundHalfUpDiv(size_k·S0o, S0k)`, exact integer arithmetic.
   7. **Positions:** one-edge from the fixed corner (`pos = F` or `F − size`); centred `pos = floorDiv(C2 − size, 2)` per axis.
6. Return `{ box, guideX, guideY }` (guides in H2). A guide is reported only for a snap that survived its floor. In ratio mode only the controlling axis can report one.

### 3.6 Precedence and ties (highest first)
1. **Segment references:** fixed edges, the fixed corner, and centres. Never moved within a segment.
2. **Floors (D-1)**, checked after quantization. They outrank ratio (the controlling size is floored exactly) and snap (the guide is dropped).
3. **Ratio:** one controlling axis exact on the grid; the dependent size derived from it.
4. **Snap:** moving one-edge axes only; nearest target within 1.6 mm; `bestSnap`'s tie rule (smaller correction, then lower value). In ratio mode the axis tie rule is §3.5 step 5.3.
5. **Raw pointer**, via the active-side edge only.
6. **Quantization to H:** `Math.round` for raw values; round-half-up (`halfUp`) for half-hundredth targets.

### 3.7 Guarantees and tolerances
Four layers are kept apart: **(M)** the integer model in H; **(P)** the stored payload; **(G)** geometric reconstruction in floating point; **(T)** formatted text.

| Id | Guarantee | Layer and tolerance |
|---|---|---|
| G1 | Fixed edges stay fixed within a segment. | **M:** exact integer equality.<br>**P:** an unchanged field emits its original stored number (`Object.is`), so a no-op gesture changes nothing and a moved left edge never rewrites the stored right-side values it does not own.<br>**G:** float `x + w` from stored canonical values is within 1e-9 mm of the H edge (measured max 1.1e-13 mm).<br>**Legacy non-canonical values:** the fixed edge is within 0.005 mm. |
| G2 | Every changed stored value is canonical. | **P:** exact. `v === fromH(h)` for an integer h; equivalently `quantizeInspector(v) === v`. |
| G3 | Commit == last preview == pill text == inspector after commit. | **P:** exact. The commit sends the stored payload object built from the last bounded box; nothing is recomputed at release.<br>**T:** exact. The pill and the inspector both apply `formatNum` to the same numbers. |
| G4 | A snapped moving edge sits on its guide. | **M:** exact when the target is on the 0.01 grid (even H2): page geometry, margins, element edges. **≤ 0.005 mm** for an element centre of odd size in H, the model grid's resolution (the same bound D-035 records for drag). |
| G5 | Ratio preserved. | **M:** the dependent size is within **0.005 mm** of `size_k · S0o / S0k`, as an integer inequality: `abs(2·(size_o·S0k − size_k·S0o)) ≤ S0k`. Relative error ≤ `0.005 / size_o`: about 0.007% at 70 mm, **up to 0.125% at the 4 mm floor** (§11 C7). Holds with and without snap, with Alt, and for grandfathered shapes. |
| G6 | Centred scaling keeps its centre. | **M:** width exact; centre within **0.005 mm** of the centre captured when Alt was pressed, for **every** move while Alt stays held — across anchor renames and ratio toggles. No accumulation. A new Alt press captures a new centre from `prev` by design (§3.3). |
| G7 | Floors. | **M:** exact integer comparisons, after quantization. Size ≥ the effective floor per axis. An undersized axis is never below its start value. With ratio and any undersized axis, both sizes are ≥ their start values. Nothing changes at press or below the threshold. |
| G8 | No-op preservation and determinism. | **M/P:** if the release box equals `start` in H, no `COMMIT` is dispatched and the document reference is unchanged. The same session state and input always give the same output. *(Replaces r1's G8 idempotence claim, which does not hold: a centred odd-parity box fed back as raw moves by 0.01 mm, and an edge just outside the radius snaps when fed back.)* |
| G9 | Crossing and recovery (r3). | **M:** within a segment the bounded box is a pure function of the anchor position, so returning the pointer to an earlier position with the same modifiers restores the earlier box exactly.<br>**One-edge ratio:** Konva never renames (step 0), so this holds across fixed-corner crossings; the fixed corner never moves.<br>**Centred modes:** renames carry the centre, so it holds across centre crossings.<br>**Free axes:** a crossing re-anchors per #11, with the box continuous at the floor.<br>**Not covered (F1; Ben's wording, 2026-11-04):** When Konva skips a move because its proposed width or height falls in [−1, 1) CSS px, the box keeps its previous bounds. This can happen during a free or centred crossing, including a single move directly to the fixed edge or centre. The one-edge ratio clamp prevents crossing the fixed corner. A grandfathered axis can still be small enough on screen to trigger the skip.<br>**Not covered (S2-1; Ben's wording, 2026-11-04):** If the bounded anchor position is unchanged, Konva keeps the previous box and does not reevaluate snapping. Returning the pointer to that position can therefore preserve different bounds depending on the preceding move. |

**Explicitly not guaranteed:**
- A snapped edge, an exact ratio and an exact centre **simultaneously**. They cannot all hold on a 0.01 grid.
- That the pointer and the moving edge coincide after a floor clamp, a freeze or a ratio projection. The edge stays where the rules put it.
- Bit-identity of floating-point reconstructions such as `x + w`. Those carry the stated tolerance.

### 3.8 Worked examples (from `docs/evidence/slice-d-math-check.out.txt`)

| # | Case | r1 result | r2 result |
|---|---|---|---|
| B1 | Centred (Alt), x 0, w 10 (centre 5), right handle at 10.005 / 10.010 / 10.015 / 10.020 mm (widths 10.01–10.04). | Centre drifts to **5.02**. | Widths 10.01 / 10.02 / 10.03 / 10.04; x −0.01 / −0.01 / −0.02 / −0.02; centre 4.995 / 5 / 4.995 / 5. Within 0.005 mm, no drift. |
| B2 | Right handle on 20 × 30 → free to 55.37 → Alt at 57.00 → Alt at 57.50 → Alt released at 60.00. | — | x 20 w 35.37 → centre 37.685 captured: x 18.37 w 38.63 → x 17.87 w 39.63 (centre still 37.685) → fixed left = 17.87, w 42.13. |
| B3 | Ratio, 4.03 × 4, scale 1.0087, no snap. | 4.07 × 4.03 (error **0.0097 mm**). | Controlling x: **4.07 × 4.04**; exact 4.039702; error 0.0003 mm. |
| B4 | R9 T10: ratio 4:3 (40 × 30 at 10, 10), target x = 60. | — | 50 × 37.5 exactly; guide x 60; fixed corner (10, 10). |
| B5 | Ratio 40 × 30, targets x 60 (correction 0.08) and y 47.60 (correction 0.04). | — | Controlling **y**: h 37.60 exact, w 50.13 (exact 50.133…); guide y 47.60. |
| B5b | Square 40 × 40, both edges 0.50 mm from a target. | — | Tie → larger start axis → equal → **x**: 50.5 × 50.5. |
| B6 | Floors: normal axis raw 3.994 → 4.00. Grandfathered 2.5 × 20: shrink to 2.4 → 2.5; enlarge to 3.2 → 3.2. Ratio on 2.5 × 20: scale 0.9 → 2.5 × 20; 1.1 → 2.75 × 22. | — | As listed. |
| B7 | Ratio + Alt on 30.01 × 20, corner pointer (33.30, 22.10). | — | 36.5 × 24.33 about the start centre; centre error 0.005 mm; ratio error 0.0048 mm. (Unchanged in r3: the scale now comes from the anchor position.) |
| B8 | Snap ties: two targets 0.50 mm either side (20.00 / 21.00) → lower wins: 20.00. Half-hundredth target 25.005 (centre of a 10.01-wide element) → edge 25.01. | — | Edge within 0.005 mm of its guide. |
| B9 | Target at 3.00 inside the 4 mm floor. | — | w 4.00, guide dropped. |

**Konva port check (script section D;** node 40 × 30 at (100, 100) mm, bottom-right anchor, ratio**):**
- Natural quadrant: raw 53.67 × 40.25.
- Pointer past the fixed corner in **x only**: raw width −48.66 → anchor renamed `bottom-left`.
- In **y only**: raw height −18.97 → `top-right`.
- **Both**: −11.31 × −8.49 → `top-left`.
- With Alt, crossing the centre flips the same way.

**Crossing-and-return paths (script section E;** start 40 × 30 at (100, 100), 100% zoom, 0.2 mm pointer steps, out and back along the same path**):**

| Path | r2 (freeze + Konva rename) | r3 |
|---|---|---|
| E1 ratio, crosses x only | 1 freeze, 1 rename; jump **13.67 mm** in one step; 202 out/back mismatches; back at the start point 48.42 × 36.32 instead of 57.69 × 43.27 | 0 freezes, 0 renames; max step 0.09 mm; 0 mismatches; exact return |
| E2 ratio, crosses y only | jump **9.47 mm**; 152 mismatches | 0 / 0; max 0.07 mm; exact return |
| E3 ratio, crosses both (through the corner) | 2 renames; 6 mismatches | 0 / 0; holds the 5.34 × 4.01 minimum box; exact return |
| E4 ratio, top-left anchor, crosses x | jump **15.82 mm**; 201 mismatches | 0 / 0; max 0.08 mm; exact return |
| E5–E7 ratio + Alt, crosses the centre in x / y / both | continuous, 0 mismatches (the paths cross only twice) | same; centre carried |
| E8–E9 free corner / free side cross the fixed edge (#11) | 2 freezes, 2 renames; max step 0.60 mm (continuous at the floor); returns to the start box | unchanged (accepted #11 behaviour) |
| E10 ratio near the fixed corner | — | smallest box 5.34 × 4.01: `kMin = ceil(4 × 40/30)` = 5.34 on the controlling axis, dependent 4.005 → 4.01 |
| E11 ratio on grandfathered 2.5 × 20 | — | never below 2.5 × 20; 0 freezes; exact return |
| E12 one fast move from (150, 140) past the corner to (60, 50) | frozen, then re-anchored at the far corner: 100.5 × 75.38 at (50.72, 63.04) | lands on the minimum box 5.34 × 4.01 at the fixed corner (100, 100) |
| E13 Alt held, 6 centre crossings, start centre 105.005 | centre creeps **0.010 mm** | 0.005 mm (carried) |

**Random evidence (script section F;** 4,000 seeded gestures through the Konva port: random views at 0.51–27.2 px/mm, all 8 anchors, mid-gesture ratio/Alt toggles, renames, 25% undersized starts**):**
- r3: 312,818 bounded moves; 47,126 segments; 530 Konva early-return skips (raw extent in [−1, 1) px; the same 530 under r3's inclusive and r4's half-open interval); 6,652 freezes and renames (free and centred modes only); 6,322 clamped moves.
  - *(Stage 2 correction, §6.2: every count in this list and in the r2 line below counts each gesture **twice** — section F's determinism rerun adds to the same counters. Per distinct gesture: 156,409 bounded moves, 23,563 segments, 265 skips, 3,326 freezes and renames, 3,161 clamped moves; r2's 594 one-edge-ratio freezes and renames are 297. The property results (0 violations, tolerances) are unaffected.)*
- r3 one-edge ratio: **0 freezes, 0 renames, 0 skips**.
- r3 properties: 0 non-integer outputs, 0 floor violations, 0 undersized shrinks, 0 fixed-edge changes within a segment.
- r3 tolerances: max centre error 0.005 mm, both per segment and per continuous Alt hold; max ratio error 0.005 mm; max snapped-edge-to-guide 0.005 mm.
- r3: 0 payload or format mismatches, 0 px round-trip failures, 0 non-deterministic reruns.
- r2 on the same gestures: **594 freezes and 594 renames in one-edge ratio mode** (each one a potential N1 re-anchoring); otherwise the same property results.
- r1 (section G): centred drift > 0.005 mm in 115,285 of 148,146 moves (max 0.14 mm); unsnapped ratio error > 0.005 mm in 5,289 of 40,000 (max 0.0098 mm).

**Konva early-return boundary (script section H, r4):**
- Width (right handle) and height (bottom handle), with the other dimension at 30/40 px:
  - −1 − 2^-20 px: proceeds with a negative extent and a rename;
  - −1, −1 + 2^-20, 0 and +1 − 2^-20 px: skip;
  - +1 and +1 + 2^-20 px: proceed.
- Through the session: a skipped move holds `prev`; +1 px reaches `boundResize` and lands on the 4 mm floor; −1 − 2^-20 px freezes and renames.
- The earlier sections' 1,307,784 width/height evaluations contain no value within 1e-6 px of ±1 (closest 0.0019 px). That is why correcting the interval changed no existing count.

**What this evidence is and is not:**
- It verifies the proposed maths against a **port** of Konva 10.3.0's anchor logic.
- It does **not** verify real Konva in real browsers: event timing, the anchor drag offset, float agreement between our fixed-corner px and Konva's `comparePoint`, layering, or cursors. The stage 1 probe (§6) checks those in Chromium, Firefox and WebKit before any integration, including every crossing path above.

### 3.9 Commit mapping
- The session stores the bounded box in H and, beside it, the **payload**: `{ x, y, width, height }` as stored numbers. For each field, if its H value equals `start`'s, the payload holds the element's **original stored number**; otherwise it holds `fromH(h − offH)` (page-relative). The pill renders from this payload; release commits this payload object.
- The owning page never changes (#2). Negative page-relative x is allowed (T18).
- The patch goes through the existing `updateElement`. It skips locked elements structurally and returns the **same document** when every field is `Object.is`-equal to the stored value, so a no-op is dropped by the generic `COMMIT` (#24/#25). The reducer, autosave, the revision-guarded PUT, authorization and the desktop gate are unchanged.

---

## 4 · Gesture lifecycle in the editor

### 4.1 Konva 10.3.0 facts this design relies on (read from the installed source)
- **`transformstart` fires on anchor mousedown**, before any movement. `_handleMouseDown` also records `sin`/`cos` of the **current** node rect, which is the ratio basis for the whole gesture.
- **`transformend` fires on mouseup** through a capture-phase window listener (`_handleMouseUp` → `_removeEvents(e)`). It is passed the mouseup event and **does not process its coordinates**: the node holds the last move's geometry.
- **`stopTransform()` and `destroy()` also fire `transformend`, with no event** (`_removeEvents()`). **When `destroy()` detaches the node during an active transform, only the Transformer emits `transformend`, without an event**; the node's own `transformend` does not fire. The cancellation listener therefore belongs on the Transformer (stage 1 F4; accepted by Ben 2026-11-04).
- **`anchorDragBoundFunc(oldAbs, newPos, evt)`** runs on every move before the anchor moves and receives the DOM event. If it returns `oldAbs`, Konva sees `oldAbs === newAbs` and returns early: no transform, no `boundBoxFunc`, no `transform` event.
- **Ratio:** `keepProportion = keepRatio() || evt.shiftKey` (with `shiftBehavior 'default'`), applied **only** in the four corner branches.
  - The dragged corner is placed at `comparePoint ± hyp·(cos, sin)`, where `comparePoint` is the opposite corner of the current box, or its centre with Alt, and `hyp` is the Euclidean distance from `comparePoint` to the anchor.
  - The sign is chosen **per axis**: `reverseX = -1` when the anchor is strictly past `comparePoint` on x (top-left: `tl.x > c.x`; top-right: `tr.x < c.x`; bottom-left: `c.x < bl.x`; bottom-right: `br.x < c.x`), and likewise for y.
  - So crossing one axis flips only that axis: a negative extent, then a rename in `_fitNodesInto`. r2's model missed this (r2 review, finding 1).
- **Centring:** `centeredScaling = centeredScaling() || evt.altKey`. With it, Konva moves the opposite anchors by the dragged anchor's offset **relative to the transformer's current box**, so it mirrors about the current node centre on every move. This is why r2 never reads Konva's centre (§3.4).
- **Anchor renaming:** in `_fitNodesInto`, a negative proposed width or height renames the active anchor (left ↔ right, top ↔ bottom) **before** `boundBoxFunc` is called, which receives the negative extent. A proposed width or height in **[−1, 1) px** returns early: `update()`, no `boundBoxFunc`, no rename. The check is `Util._inRange(width, -padding*2 - 1, 1)` and then the same for height (padding 0), with `_inRange(val, left, right)` defined in `lib/Util.js` as `left <= val && val < right`. So exactly −1 px returns early and exactly +1 px proceeds. (r3 wrongly stated an inclusive [−1, 1].)
- **Defaults to override explicitly:** `keepRatio` defaults to **true**, `flipEnabled` to **true**, `rotateEnabled` to **true**.
- **Cursors:** anchors write `stage.content.style.cursor` on `mouseenter` and clear it to `''` on `mouseout`. `destroy()` clears it if one was set.
- **Bundle:** Transformer code is **already in the editor's Konva chunk** (`8593.*.js`, 193,907 B; contains `_handleMouseDown` and `anchorDragBoundFunc`), so using it adds no Konva bytes.

### 4.2 Configuration
- `rotateEnabled={false}`, `flipEnabled={false}`, `keepRatio={keepProportions}` (D-2), `shiftBehavior="default"`, `centeredScaling={false}` (Alt enables it per event), `ignoreStroke`, `padding={0}`.
- `borderEnabled={false}`: the existing solid selection outline stays the single border, so there is no double border.
- All 8 anchors for rect/ellipse. Anchor style from the spike: 7 px, oxblood stroke, white fill, radius 2, constant on screen.
- The Transformer sits in **its own listening `Layer` above the overlay layer**, not inside the zoomed `Group`. Konva's Transformer ignores ancestor transforms anyway; a separate top layer keeps anchors above guides and outlines.
- It attaches by node id (`id={element.id}` on `ElementNode`) only when all of these hold:
  - exactly one id is selected;
  - it is on the shown unit, unlocked and not a line;
  - the tool is Select or Hand;
  - the phase is writable.
- Under Hand or Space it is present but `listening={false}` (D-4).

### 4.3 Transient gesture state (ADR-003 invariant 4)
A plain-TypeScript **resize session** controller (`resize-session.ts`) owns all gesture state in refs. It needs no Konva, which is why it is unit-testable in jsdom (no canvas exists in the test environment). A session exists **from anchor press (`transformstart`) to release or cancel**, including while the threshold is pending. It holds:
- `pressPoint` (stage px), `crossed` (the D-5 latch);
- `start`, `floors`, `targets` (H / H2);
- `segment` — key, fixed edges or centres (§3.3);
- `prev` (H), `payload` (stored numbers, §3.9);
- `activeAnchorAtStart` (for the held cursor), `cancelled`, `pendingRefit` (§4.6).

It exposes three hooks, wired to Konva by the thin `SelectionTransformer.tsx`:
- **`anchorBound(oldAbs, newPos, evt)`** — runs first on every move. It:
  - samples Shift/Alt and the pointer from `evt` (the same event Konva reads);
  - enforces the 3 px threshold by returning `oldAbs` until crossed (§1 D-5);
  - determines the segment key from `tr.getActiveAnchor()` and the modifiers, capturing a new segment from `prev` (or carrying the centre) when the key changes (§3.3);
  - in one-edge ratio mode, applies the anchor clamp (§3.5 step 0);
  - records the final anchor position for `boxBound`.
- **`boxBound(oldBox, newBox)`** — reads `tr.getActiveAnchor()`, converts the active-side raw edges (and, in ratio mode, the recorded anchor position) px → mm, and calls `boundResize`. It writes the result and its payload **synchronously** into `prev`/`payload`, and returns the box converted back to px.
- **`onTransform(node)`** — re-applies the bounded box to the node as unscaled render attrs: `x, y, width, height` for a rect; `x/y` centre plus `radiusX/radiusY` for an ellipse; `scaleX = scaleY = 1`. One shared function `nodeAttrsFor(element, box)` is used here and by `ElementsLayer`, so the preview renders exactly as the committed element will (stroke and corner radius are never scaled). Konva's own `update()` positions the anchors from it.

The pill, the guides and an `ElementsLayer` **`resizePreview` override** (like Slice C's `dragPreview`) are React state mirrored from `payload`. **The document is untouched until one COMMIT**, so no preview frame can reach history or autosave (#24/#25).

### 4.4 Release, commit, cancel, cleanup
- **Release** (`transformend` carrying a real `mouseup`, not cancelled):
  - If `crossed` and `prev` differs from `start` in H: call `onResize(id, payload)`. The shell runs `updateElement`, then **one** `COMMIT { label: 'Resize', selection: unchanged }`.
  - Otherwise nothing.
  - Either way: the preview override, pill and guides clear; the viewport freeze ends and any deferred refit is applied (§4.6). React's next render applies the committed (or unchanged) model attrs.
- **Release point.**
  - The commit reads `payload`, written synchronously in `boxBound` during the last processed move. It does not depend on any React render having happened — the Slice C Firefox lesson (`570934b`).
  - Konva itself ignores the mouseup's coordinates, so the committed box is exactly the last drawn box (G3).
  - The harness asserts this in Firefox, which delivers mouseup before rendering, by comparing the PUT body with the last pill (§8.2).
- **Cancel** — any of:
  - Escape: a capture-phase window `keydown` registered at `transformstart`, calling `stopImmediatePropagation` so the shell's resting-state Escape does not deselect (D-3).
  - Window `blur`.
  - `readOnly` becoming true (a save conflict or the window closing).
  - The Transformer unmounting.
  - Any `transformend` **without** a mouseup event (Konva's `stopTransform`/`destroy` path), listened for **on the Transformer**: on `destroy()` only the Transformer emits it (§4.1, F4).

  On cancel: `cancelled ← true`, `tr.stopTransform()`, the preview override is cleared (React restores the model attrs), pill and guides clear, and the viewport freeze ends (deferred refit applied). **No COMMIT, no save, selection unchanged.**
- **Cleanup:** every listener the session adds (capture `keydown`, `blur`) is removed on release, cancel and unmount; the session ref is cleared, which lifts the wheel suppression (§4.6). Konva removes its own window listeners in `_removeEvents`.

### 4.5 Keyboard during an active resize session
`use-editor-keyboard.ts` has **no gesture guard today**: ⌘Z, Delete, the arrows, ⌘D/C/X/V/A and the tool letters act even mid-drag (§11 C4). For resize this would break AC-8 — for example, an undo mid-gesture followed by a commit onto the undone document.

D adds a guard for the whole resize session (press to release or cancel). **As implemented in stage 4 (implementation choice 26, §10.2):** the session itself registers capture-phase `keydown`/`keyup`/`click` listeners and a `blur` listener on `window` at the press and calls `stopImmediatePropagation`, so no key reaches the shell's bubble-phase handlers; no shared `gestureActiveRef` is needed. While the session lives:
- Every document-mutating, tool-switching and unit-navigating key is ignored.
- **Escape** is handled by the session's capture listener (cancel).
- **Native activation is blocked:** today `isControlTarget` lets Space and Enter activate a focused button or checkbox natively (C-6). During a session, the session's capture listener calls `preventDefault` for Space and Enter on such targets, on both keydown and keyup (browsers differ on which one activates), so a focused toolbar control (fit, zoom, unit navigation) cannot fire mid-gesture.
- **Space:** the session's capture listeners track Space on keydown and keyup **whatever the focused target** (a focused button included, where the shell hook returns early), so the session knows whether Space is held at its end; the key never reaches the shell's handlers mid-session. **Q2 decided (Ben, 2026-11-12, §0.10–§0.11): finish the resize, then pan.** Space does not affect the session. At the end the session reports `spaceHeld`: release and Escape report the tracked value (a held Space stays held); window blur reports `false` (contract #26). Panning then needs a **new** pointer press (`panMayStart`, stage 4); the resize drag is never converted into a pan.
- **After the session:** a Space, Enter or Escape keydown the session swallowed has its keyup (and a keyboard-initiated `click`, `detail === 0`, on the same target) suppressed after the session ends, so a focused control cannot activate on keyup and a held Escape's auto-repeat never reaches the resting-state deselect. These residual suppressions end on that keyup, window blur or `dispose()`.

Whether the same guard (and the viewport freeze of §4.6) should also cover Slice C's drag, creation and marquee is **Q3** (§10.3). The default in this plan is resize only.

### 4.6 Viewport freeze during a resize session (proposed policy — Codex finding 4)
The screen-to-model mapping (`view.x`, `view.y`, `view.scale`) must not change while a resize session exists; otherwise the pointer and the bounded box disagree mid-gesture. Every route that can change it is listed:

| Route (code today) | During a session | After release, Escape, blur, unmount |
|---|---|---|
| Wheel pan / ctrl-or-⌘-wheel zoom, including trackpad pinch delivered as ctrl+wheel (`SpreadStage.onWheel`, unguarded) | `preventDefault()` and return: no `SET_VIEW`, no page scroll or browser zoom. Applies from press, threshold-pending included. *(Stage 1 probe: required. Firefox zooms the page on an unprevented Ctrl+wheel during a transform — §6.1 F3.)* | Next wheel event behaves normally (the guard reads the live session ref; nothing to restore). |
| Viewport size change → refit (`useEffect([size])` dispatches `fitUnitView`; `useViewportMeasure`'s ResizeObserver). Window resizing, a panel opening, browser zoom. | The Stage canvas resizes (pointer coordinates stay stage-relative, so the mapping holds), but the **refit is deferred**: `pendingRefit ← true`, no `SET_VIEW`. | If `pendingRefit`, exactly one `fitUnitView` for the current size, after the commit or cancel. |
| Keyboard: tool letters, unit navigation, ⌘ chords (`use-editor-keyboard.ts`) | Ignored by the key guard (§4.5). | Normal. |
| Focused toolbar control activated by Space/Enter (fit page/unit, 100%, unit navigation in `EditorShell`) | Native activation blocked (§4.5). | Normal. |
| Toolbar or pointer clicks elsewhere | Impossible without releasing the button, which ends the session first. | — |
| Hand / Space drag-pan | Not startable: `enabled` gates new gestures, and the anchor press owns the pointer (`panMayStart` is false while a session lives). Space pressed mid-session does not change the session (Q2 (a), §0.10–§0.11). | A **new** pointer press may pan if Space is held (release, Escape) or Hand is active; blur clears Space (#26). Per D-4. |
| `readOnly` (conflict, window closed) | Cancels the resize (§4.4). | — |
| Device-pixel-ratio change (window moved between displays) | No mapping change (CSS px). Konva redraws. | — |
| Safari trackpad pinch (WebKit `GestureEvent`; the editor does not handle it today) | Visual-viewport zoom only: layout, the stage rect and client coordinates stay consistent, so the mapping holds. Not intercepted. Cannot be driven in the VM's Playwright WebKit; recorded, not tested. | — |

Tests: §7 (`slice-d-viewport-freeze.test.tsx`) and §8.2.

### 4.7 Cursor (contract #21 — extend, never fork)
- **`resolveCursor` gains `resizing: { cursor } | null`, at the top of the chain beside `dragging`.** While a resize is live, the wrapper holds the active anchor's directional cursor, taken from the anchor at gesture start (`nwse-resize`, `nesw-resize`, `ns-resize`, `ew-resize`). If the pointer leaves the anchor — for example while held at the minimum — Konva's `mouseout` clears the inner element and the wrapper shows the same cursor, so the cursor never flickers. This replaces the readiness plan's resolver input `resizing: boolean`, because the wrapper must name the specific cursor.
- **Inactive handles (D-4).** When Hand or Space makes handles inactive and no resize is live, `SelectionTransformer` clears `stage.content.style.cursor` if an anchor had set it. This mirrors Konva's own `mouseout`/`destroy` behaviour, so the inner element never shows a resize cursor that a press could not honour; the wrapper shows `grab`. It is the only write to the inner element outside Konva itself, and it only ever clears.
- **Stage mousedown guard.** `onStageMouseDown` ignores presses whose target is a Transformer child, so an anchor press never also starts a marquee. When handles are inactive the anchors don't hit, so the press reaches the stage and pans.
- **Priority:**
  1. `resizing` (held) / `dragging` (held, `move`)
  2. active pan (`grabbing`)
  3. hand available (`grab`)
  4. creation tool (`crosshair`)
  5. marquee / other gesture (`default`)
  6. object hover
  7. `default`

  Konva's anchor cursor on the inner element wins by containment while set (unchanged architecture).

### 4.8 Visibility rules
- **Selection outline and handles visible:** Select or Hand tool.
- **Hidden:** under creation tools (#4: selection persists).
- **Change to existing behaviour:** `SpreadStage` currently hides outlines whenever the tool is not `select`, so they also vanish under **Hand**. That contradicts #4 (hidden only for creation tools) and D-4. D shows them under Hand (§11 C3).
- **Multi:** dashed union border, no handles.
- **Locked single:** solid outline and lock indicator, no handles.

### 4.9 Creation-pill consistency correction (approved)
Today the creation pill and preview show the **unquantized** box, while `onUp` commits `quantizeCreate` values (x, y, w, h to 0.1 mm, minimum 4). During a drag still under the 3 mm click threshold, they show a 4 mm box although release creates the default-size element. D makes both exact:
- **Past the click threshold:** the preview box and pill show the element that will commit, converted back to unit space for drawing. Positions are quantized page-relative, then the page offset is added; sizes are `quantizeCreate(max(4, size))`. The pill formats the same numbers the commit sends (G3's rule applied to creation).
- **Under the click threshold:** only the anchor dot shows — no box, no pill. Release there is a click (#3: "tiny drag = click = default-size element"), so showing a box would misstate the outcome. This is an implementation choice (§10.2).

Creation's guide can still sit up to 0.05 mm from the committed edge, because creation commits on the accepted 0.1 grid (#19 / D-035). The pill no longer pretends otherwise.

### 4.10 Inspector (D-1 floor, D-2 toggle)
- **Floor:** `SIZE_BOUNDS` (`{ min: 2 }`) becomes `sizeBounds(current) = { min: effectiveMin(current, 4), step: 1, shiftStep: 5 }`. NumField's existing clamp-at-bounds and no-op rules then deliver D-1's typed and stepped behaviour unchanged. **Stage 3 addition:** `commitNum` and `stepNum` never return a value below the declared minimum after rounding to the 0.01 grid. Only an off-grid minimum is affected — a grandfathered legacy value such as 2.504 mm, which would otherwise round a shrink attempt to 2.5 — and the result is the minimum itself, i.e. the current value: a no-op. A stored 0.004 mm is likewise never written as 0. NumField already quantizes to 0.01 through `quantizeInspector` and displays through `formatNum`, both consistent with §3.1 (exhaustively checked).
- **Typed W/H stay independent:** typing W pins the left edge, as today.
- **Keep proportions** (proposed wording and placement; Ben may adjust the words without reopening D-2):
  - **Placement:** single-object inspector → *Position & Size*, a full-width row directly under the X/Y/W/H grid.
  - **Control:** a native checkbox. C-6 already keeps shortcuts live after clicking a checkbox.
  - **Label:** **Keep proportions**.
  - **Caption** (caption style, ink-soft, linked by `aria-describedby`): **"Corner handles only. Shift does the same. W and H are typed separately."**
  - Shown for sized objects (rect, ellipse; images in E). Disabled with the fieldset when the object is locked. The state persists across selections for the session.
  - **Alternative caption** if Ben prefers shorter: "For corner dragging. W and H stay independent." *(Not chosen: Ben chose the primary caption on 2026-11-18, §0.17.)*

---

## 5 · Files

**New (implementation, after authorization)**
- `packages/domain/src/editor/hundredths.ts` — `toH`, `fromH`, `floorDiv`, `ceilDiv`, `roundHalfUpDiv`, `halfUp` (§3.1).
- `packages/domain/src/editor/minimums.ts` — `MIN_SHAPE_MM`, `effectiveMin`.
- `packages/domain/src/editor/resize.ts` — `boundResize` (segment-aware, §3.3–3.5), `startBoxH`, `resizePayload`, `isCornerAnchor`, `anchorCursor`.
- `apps/web/components/editor/resize-session.ts` — the Konva-free session controller (§4.3–4.6).
- `apps/web/components/editor/SelectionTransformer.tsx` — the thin Konva adapter.
- Unit tests (Vitest):
  - `apps/web/test/editor/slice-d-resize-math.test.ts`
  - `slice-d-resize-session.test.tsx`
  - `slice-d-viewport-freeze.test.tsx`
  - `slice-d-cursor.test.ts`
  - `slice-d-inspector.test.tsx`
  - `slice-d-creation-readout.test.tsx`
  - `slice-d-overlays.test.tsx`
  - `slice-d-shell-resize.test.tsx`
- **Local harness (subject to Q5):**
  - `apps/web/app/(editor)/e2e-harness/[fixture]/page.harness.tsx` — renders the real `EditorGate` with a fixture `docRow`. It is compiled only in a harness build (§8.2).
  - `apps/web/test/e2e/fixtures/*.json` — fixture documents: grandfathered shapes, the 30-element reference document, a spread with snap targets.
  - `apps/web/playwright.harness.config.ts` — its own port (:3008), no credentials.
  - `apps/web/test/e2e/editor-resize-harness.spec.ts`.
- **Production suite:** `apps/web/test/e2e/editor-resize-acceptance.spec.ts` — committed, but **skipped unless `E2E_ACCEPTANCE=1`** and credentials are present; never in CI (§8.3, §8.5).
- Shared helpers:
  - `apps/web/test/e2e/support/write-budget.ts` — synchronous reservation; attempted/admitted/blocked counters; exhaustion signal.
  - `apps/web/test/e2e/support/write-journal.ts` — one record per outgoing write (phase, sequence, base revision, element models, outcome) and the fence state. It never grants ownership (r5).
  - `apps/web/test/e2e/support/ownership-registry.ts` — creation intents, the hold on saves while a creation is pending, attribution, registration, the unattributed-id guard and the deletion decision (r5; replaces r4's `ownership-journal.ts`).
- Their tests:
  - `apps/web/test/e2e-support/write-budget.test.ts`, `write-journal.test.ts` and `ownership-registry.test.ts` (Vitest, pure, no browser);
  - `apps/web/test/e2e/editor-write-budget.harness.spec.ts` (harness, mocked persistence).

**Modified (implementation, after authorization)**
- `packages/domain/src/index.ts` — exports.
- `packages/domain/src/editor/precision.ts` — doc comment only: the fixed-edge identity rests on integer hundredths (§11 C16).
- `apps/web/components/editor/`:
  - `SpreadStage.tsx` — Transformer layer; stage-mousedown guard; resolver input; outlines under Hand; pill/guides from the session; wheel suppression and deferred refit (§4.6).
  - `ElementsLayer.tsx` — node `id`s, `resizePreview` override, `nodeAttrsFor`.
  - `StageOverlays.tsx` — multi dashed union border, lock indicator.
  - `cursor.ts` — `resizing`.
  - `use-stage-gestures.ts` — imports minimums from the domain; quantized creation preview/pill; no box under the click threshold.
  - `state/editor-ui.ts` — `keepProportions` + `SET_KEEP_PROPORTIONS`.
  - `EditorShell.tsx` — `onResize` → one COMMIT; `gestureActiveRef`.
  - `use-editor-keyboard.ts` — the guard, including blocked native activation during a session.
  - `inspector/Inspector.tsx` — toggle; per-element size bounds.
  - `inspector/NumField.tsx` — `sizeBounds`.
  - If Q6 is approved: `data-unit-element-ids` and `data-selected-ids` on the stage wrapper (test instrumentation, like `data-view`).
- `apps/web/next.config.js` — **subject to Q5:** `pageExtensions` includes `harness.tsx` only when `BAXTER_E2E_HARNESS=1`. The default production build is unchanged and verified so (§9.2).
- `apps/web/test/e2e/editor-smoke.spec.ts` — one corner resize, with persistence and reload, under the write budget (§8.3, §8.5).
- Docs at the end (§13).

**Evidence (documentation only):** `docs/evidence/slice-d-math-check.js` and `.out.txt` (added in r2 as `slice-d-r2-math-check.*`; renamed and extended in r3). They are isolated: outside the npm workspaces, so not linted, type-checked, tested or built.

**Not changed:** the reducer (`COMMIT` is generic), autosave, the API route, the schema, migrations, authorization, middleware, the desktop gate, `budget.json` and the budget allowance, CI, dependencies.

---

## 6 · Implementation stages and review checkpoints

Each stage is one or two commits on `slice-d-resize`. Every commit runs the full battery (§9.1) on its exact tree.

| Stage | Content | Checkpoint / dependency |
|---|---|---|
| **0** | The plan (docs only). r1 `8042cc8`, r2 `b30373c`, r3 `d1f0f3d` and r4 `8b9b7d2` reviewed by Codex; **r5 (this)**. | **Codex re-reviews r5 → Ben authorizes the stage 1 probe and implementation.** |
| **1** | **Konva probe** — no production code. A throwaway page in the Mac VM, run under Playwright with the installed Konva 10.3.0 in Chromium/Firefox/WebKit. It records:<br>• boundBox coordinate space with a zoomed parent `Group`;<br>• the threshold via `anchorDragBoundFunc`;<br>• drag-through rename and the negative extent passed to `boundBoxFunc`;<br>• Alt mirroring about the current node box;<br>• the `keepRatio` default;<br>• `listening(false)` and inner-cursor clearing;<br>• layer hit order;<br>• scale normalisation in `transform`;<br>• wheel events delivered during a transform.<br>**Added in r3:** every crossing path of §3.8 E1–E13 replayed with real pointer events — ratio with and without Alt; crossing x, y and both; out and back; one fast move past the corner. For each move it records the anchor name, the raw box passed to `boundBoxFunc` (or a skip), and the bounded box, and compares them with the evidence script's port (a mismatch stops the plan). It also measures the ratio clamp (no rename, no skip, exact return) and the px agreement between our fixed corner and Konva's `comparePoint` (expected ≤ 1e-6 px; the clamp needs well under the minimum extent).<br>**Added in r4:** the early-return boundary — width and height at exactly −1, 0 and +1 px and their 2^-20 neighbours, with the other dimension outside [−1, 1). It records whether `boundBoxFunc` is called, with which extent and anchor name, and compares with the port's section H. Exact sub-pixel pointer positions are produced by placing the node at controlled fractional coordinates; if a browser cannot deliver them, that case is recorded NOT EXECUTED with the reason, and the port remains the evidence. | Findings reported to Codex. If any contradicts §4.1 or the port, **stop and amend the plan** before stage 2. **Ran 2026-10-23: results and findings in §6.1. Codex reviewed them; Ben accepted the review and recorded F1 and F4 on 2026-11-04 (§0.5).** |
| **2** | Domain: `hundredths.ts`, `minimums.ts`, `resize.ts`, and the maths tests (R9 matrix, §3.8 examples, sequence and property tests). The production code must reproduce the evidence script's B1–B9 outputs and its E1–E13 results exactly when driven by the same Konva port (now a test fixture). The fixture also models Konva's anchor-unchanged early return (F2) and carries Ben's regression cases (§7). | **Authorized by Ben 2026-11-04 (stage 2 only). Implemented 2026-11-04 (§6.2); reviewed by Codex; corrected (§0.6, §6.3).** **Codex reviews the maths before any UI exists.** |
| **3** | Visible small changes: D-1 inspector floor + tests; creation-pill correction + tests. | **Authorized by Ben 2026-11-04 (stage 3 only). Implemented 2026-11-04 (§6.4); reviewed by Codex 2026-11-12 (one finding, §0.8); corrected (§6.5); **signed off by Codex and accepted by Ben 2026-11-12 (§0.9)**; cleanup (§6.6).** |
| **4** | Resize session controller + tests: segments (centre carry), threshold, ratio anchor clamp, cancel, release point, one commit, key guard, viewport freeze. | **Q2 and Q7 answered by Ben 2026-11-12 (§0.10). Authorized by Ben 2026-11-12 (stage 4 only, §0.11). Implemented 2026-11-12 (§6.7); reviewed by Codex (one P2 finding, §0.12); corrected 2026-11-14 (§6.8); **correction accepted by Ben 2026-11-14 (§0.13).** |
| **5** | Konva wiring: `SelectionTransformer`, `SpreadStage`, `ElementsLayer`, shell `onResize`, cursor chain, Hand/Space inertness, outlines under Hand, wheel suppression and deferred refit. | **Authorized by Ben 2026-11-14 (stage 5 only, §0.13). Implemented 2026-11-14 (§6.9); awaiting Codex's review.** |
| **6** | D-2 toggle (UI state + inspector). | — |
| **7** | D-6 chrome: multi dashed union border, lock indicator. | — |
| **8A** | **Local harness:** harness build flag, harness page, fixtures, harness spec in three browsers; grandfathering; the viewport freeze in a browser; performance on the reference document. **Zero production access.** | **Requires agreement on the harness mechanism (Q5).** |
| **8B** | **Production suite:** smoke extension + small env-gated acceptance; three browsers; admitted writes under the caps; zero residue or an explicit manual-recovery report. | **Blocked until Ben approves both Q1 (write allowances) and Q6 (id instrumentation).** Without Q6 there is no automatic cleanup and therefore no production run. Every recovery run needs its own approval. Not run before then. |
| **9** | Docs (§13); PR opened, **not merged**. | **Codex reviews the PR → Ben's acceptance → merge.** |


### 6.1 Stage 1 probe — results (2026-10-23; reviewed by Codex, accepted by Ben 2026-11-04)

**Authorization and scope.** Ben authorized stage 1 on 2026-10-23, after Codex approved r5 for it. The probe changed no application code, dependency or CI, ran no production-write test, and integrated nothing.

**What ran.** The probe is `docs/evidence/slice-d-konva-probe/`; its README describes it.
- A real `Konva.Transformer` sits on one element inside a zoomed, translated `Group`, configured as §4.2. It uses the locked Konva 10.3.0 from `node_modules/konva/lib`, file hashes recorded.
- The §4.3 hooks are wired to the reviewed model: the shared section of `slice-d-math-check.js`, served verbatim, plus the D-5 threshold and the §3.5 step 0 clamp exactly as `gestureMove` has them.
- The matrix has 56 cases. Real Playwright pointer and keyboard input drives all of them except six:
  - programmatic: LC4 (a synthetic mouseup elsewhere), LC5 (`stopTransform()`), LC6 (`destroy()`), LC8 (a window blur event) and LC9 (defaults);
  - mixed: C1 (`listening` and the cursor clear are programmatic).
- Every delivered move was replayed through the port (`konvaStep` + `bound`) and through the evidence script's own `gestureMove()`, then compared field by field.

**Where.**
- A Linux cloud container: Ubuntu 24.04, x86_64, Node v22.22.0.
- @playwright/test 1.62.1 with its own browser builds: Chromium 151.0.7922.34 (headless shell), Firefox 153.0 and WebKit 26.5 (Playwright's build, not Safari). Device pixel ratio 1.
- **This is not the Mac VM named in the stage row.** That VM session had 1.4 GB of free disk and no browser builds. The runner is portable (README).

**Result: all 56 cases PASS in all three browsers (168 of 168); 0 not executed.** Two consecutive full runs produced byte-identical `summary.md`, `results.json` and traces.

| Per browser (identical in all three) | Value |
|---|---|
| Moves through `anchorDragBoundFunc` | 7,124 |
| — threshold pending (returned `oldAbs`; Konva did nothing) | 122 |
| — Konva early return, anchor position unchanged | 444 |
| — Konva [−1, 1) px skip | 24 |
| — `boundBoxFunc` ran | 6,534, of which 18 froze with a rename |
| — ratio anchor clamp engaged | 1,318 |
| **Per-move differences from the model** | **0** |
| Max \|Konva proposed box − port\| | 1.7e-13 px (tolerance 1e-6) |
| Max \|Konva comparePoint − our fixed corner\|, 3,522 one-edge ratio moves | 5.7e-14 px (expected ≤ 1e-6; the smallest clamp extent was 2.04 px) |
| Max \|Konva centre − our carried centre\|, 1,517 Alt moves | 0.017 px = 0.005 mm at 100 %: the half-hundredth §3.4 predicts |
| Max \|Konva centred box centre − current box centre\|, 1,509 Alt moves | 1.1e-13 px: Konva mirrors about the current box (§4.1) |
| Max \|anchor / oldBox − model box\|; max \|client rect − bounded box\| | 1.1e-13 px; 5.7e-14 px |

**The early-return boundary (§3.8 H), with real pointer events.**
- All 14 cases delivered the exact value. Pointers are integers; the exact extent comes from the node geometry at (v + 40)/32 px/mm.
- In width and height, in all three browsers, Konva tested exactly:
  - −1 − 2^-20 → proceeds and renames;
  - −1, −1 + 2^-20, 0 and +1 − 2^-20 → skip;
  - +1 and +1 + 2^-20 → proceed, and the session lands on the 4 mm floor.

**The crossing paths (§3.8 E).**
- E1–E4: 0 freezes, renames, skips and out/back mismatches; max edge jump 0.13 / 0.10 / 0.33 / 0.12 mm.
- E5–E7: freeze and rename at the centre, exact return, centre within 0.005 mm.
- E8–E9: the accepted #11 behaviour, with 4 out/back mismatches each, as in the evidence script.
- E10: minimum box 5.34 × 4.01.
- E11: never below 2.5 × 20.
- E12: the fast move lands on 5.34 × 4.01 at (100, 100), with no freeze or rename.
- E13: the centre stays within 0.005 mm across 6 renames.
- The probe's paths use integer px at 3.4 px/mm (≤ 1 px per move) instead of the script's 0.2 mm steps. Where they coincide, the boxes reproduce: E1 is back at 57.69 × 43.27, and E5 starts at 78.79 × 59.09.

**Confirmed as the plan states:**
- transformstart fires on the press (with the mousedown), and sin/cos come from the current box;
- transformend fires on mouseup, through the window capture listener, carrying the mouseup;
- Konva does not process the mouseup coordinates (LC4, programmatic);
- after `stopTransform()`, transformend fires without an event and later input is inert (programmatic);
- `anchorDragBoundFunc(oldAbs, newPos, mousemove)` runs on every move, and returning `oldAbs` means no transform;
- Konva renames the anchor before `boundBoxFunc`, which receives the negative extent;
- keepRatio, flipEnabled and rotateEnabled all default to true (programmatic);
- `keepRatio || Shift` acts only in the corner branches; all 8 anchors behave as ported;
- `boundBoxFunc` boxes are absolute stage px under a zoomed, translated parent at 15 / 100 / 800 %;
- the unscaled re-application in `transform` is exact for a rect and an ellipse;
- Escape (a real key) cancels in the capture phase and never reaches the shell handler; a blur cancels (programmatic);
- the Transformer layer on top takes the anchor press (control: a listening layer above it steals the press);
- a plain wheel event arrives mid-transform and does not touch it.

**Findings for Codex.** None proposes an algorithm or product-behaviour change. Q2 and Q7 remain open: exercising the proposed behaviours in the probe approves nothing.
- **F1 — G9's "Not covered" wording is incomplete.**
  - Konva's skips are not confined to sub-2 px axes. In free and centred modes, Konva skips the drag-through move itself whenever its proposed extent lands in [−1, 1) px. Per browser: E7 2, E8 4, E9 4, E13 6. These include exactly −1 and 0 from integer pointers, and the port behaves identically.
  - Each skip held the floor box (or the minimum ratio box), so the box stays continuous. The exact return still holds for centred ratio (E7), and free axes never claimed it (#11).
  - Proposed replacement for G9's last cell: "**Not covered:** moves Konva itself skips, where its proposed width or height falls in [−1, 1) px (§4.1). They keep `prev`. They occur (a) at a drag-through crossing in free and centred modes, where `prev` is already the floor box, and (b) where a box axis is under ~2 px on screen (a grandfathered axis below ~2 mm at ≤ 15% zoom). One-edge ratio never reaches them (step 0)."
  - **Decision (Ben, 2026-11-04):** G9 now carries Ben's own wording (§0.5), not this proposal. It differs on one point: a grandfathered axis can trigger the skip in one-edge ratio too, where the clamp's minimum extent is under 1 px.
- **F2 — Konva has a third early return that the port omits.**
  - `_handleMouseMove` returns when the anchor's position did not change (`oldAbs === newAbs`).
  - Besides the designed threshold use, it fired 444 times per browser: 443 when the clamp held the anchor at the minimum box's corner beyond both axes (E3 170, E10 68, E11 204, E12 1), and once in GF1, where the pointer target landed exactly on the floored corner.
  - In every case the port would have produced the same box had Konva proceeded. The port's exact-equality prediction agreed on all 444.
  - Proposed: the stage 2 test fixture models this branch, so that call-level traces match. No algorithm change. **Adopted (Ben, 2026-11-04).**
- **F3 — Firefox zooms the page on an unprevented Ctrl+wheel during a transform.**
  - In W3, `innerWidth` went from 1000 to 917 CSS px, and later pointer input and wheel deltas arrived in the new CSS px. In an earlier run the box jumped 11.8 mm between two adjacent physical pointer positions.
  - With the §4.6 freeze's `preventDefault()` (W2), nothing changed. Chromium and WebKit headless did not zoom either way.
  - So the freeze's `preventDefault()` is required, not defensive. No plan change.
- **F4 — `destroy()` fires only the Transformer's `transformend`.** It fires without an event, as §4.1 says, but the node's own `transformend` does not fire, because `destroy()` detaches the node first. The session's cancel path must therefore listen on the Transformer, which is where §4.4 wires it. This is a wording precision. **Accepted (Ben, 2026-11-04); §4.1 and §4.4 carry it.**
- **F5 — `listening(false)` while hovering an anchor leaves Konva's inner cursor set** (no `mouseout`), in all three browsers. §4.7's clear is required. No plan change.

**How the result was reached.**
- The first two runs failed four cases:
  - E3, E7 and C2, from probe defects (the threshold fell inside the measured path; a marker came before a setup);
  - Firefox W1, which is F3.
- The investigation, the failing traces and the fixes are in `results/investigation/INVESTIGATION.md`.
- Negative controls ran the replay against a deliberately wrong Node-side model while the browser kept the reviewed one: r3's inclusive interval, no clamp, and r2's centre re-capture. Each was detected (`results/negative-controls/`).

**Not verified by stage 1:**
- real Safari or Chrome on macOS, and the arm64 Mac VM;
- device pixel ratio ≠ 1, trackpad pinch (WebKit `GestureEvent`) and touch;
- a real window blur;
- the editor itself (React, the reducer, autosave) — stages 2–8.

**Checkpoint (closed 2026-11-04).** Codex reviewed the probe and these findings; Ben accepted the review, recorded F1 and F4 (§0.5), and authorized stage 2 only. The maths in §3.1–§3.6 is unchanged.

### 6.2 Stage 2 — the domain maths (2026-11-04; reviewed by Codex; corrected in §6.3)

**Authorization and scope.** Ben authorized stage 2 only on 2026-11-04, after accepting Codex's review of the stage 1 probe (§0.5). Scope: the stage 2 row of §6. No UI, session controller, Konva wiring, production-write test or merge.

**Files (all new except the index):**
- `packages/domain/src/editor/hundredths.ts` — `toH`, `fromH`, `floorDiv`, `ceilDiv`, `roundHalfUpDiv`, `halfUp` (§3.1).
- `packages/domain/src/editor/minimums.ts` — `MIN_SHAPE_MM`, `MIN_SHAPE_H`, `effectiveMin` (mm, for the inspector in stage 3), `effectiveMinH`.
- `packages/domain/src/editor/resize.ts` — anchors (`anchorAxes`, `isCornerAnchor`, `anchorCursor`), `startBoxH`, `resizeTargetsH2`, segments (`captureSegment`, `withSegment`, `segmentKey`), `ratioMinimumBox`, `boundResize`, `resizePayload`, `sameBoxH`.
- `packages/domain/src/index.ts` — exports.
- `apps/web/test/editor/slice-d-resize-math.test.ts` — 57 tests.
- `apps/web/test/editor/support/slice-d-konva-port.ts` — the test-only Konva port and gesture driver, with the anchor-unchanged return (F2) and a callback trace.
- `apps/web/test/editor/support/slice-d-evidence-model.ts` — loads the evidence script's shared model section verbatim into a `vm` context, as the stage 1 probe does, for move-by-move comparison.

**Implementation choices for review** (none changes the maths of §3.1–§3.6):
1. **`boundResize` is immutable.** It returns the next state with the box instead of writing `prev` in place; the session (stage 4) keeps the returned state in its ref, synchronously, as §4.3 requires.
2. **Ratio always reads the anchor position** (§3.4). The evidence script's fallback for direct calls (scale from the raw corner when no anchor position is given) is not ported. The direct-call tests (B3–B6) pass the raw corner as the anchor position, and their results equal the evidence script's `bound()` on the same input (tested).
3. **`resizeTargetsH2`** is new (§5 did not name it): H2 targets built from geometry, with an element centre as the sum of its two H edges. For canonical values this equals §3.2's `2·toH(x) + toH(w)`.
4. **`withSegment` and `ratioMinimumBox` are exported** for the session's `anchorBound` (segment before Konva, §3.5 step 2; the clamp extent, step 0). The clamp's application to Konva's anchor stays in the session (stage 4) and in the test fixture; Q7 is not settled by either.
5. **`MIN_SHAPE_MM` exists twice until stage 3:** the domain's new constant, and `use-stage-gestures.ts`'s existing one (creation), which stage 3 switches to the domain.

**Verification on the commit's tree** (Node 22.23.4 locally; CI runs Node 24):
- `npm run typecheck`, `npx tsc -p apps/web/tsconfig.test.json`, `npm run lint` (0 warnings), `npm run test` (**37 files / 488 tests**; `main` had 36 / 431), `npm run build`, `npm run budget -w @baxter/web`.
- **Bundle (AC-19):** shared First-Load JS 343.1 kB, +986 B over the budget baseline — the same bytes as §9.2's pre-D measurement, so **0 B growth**. Konva chunk 193,907 B, editor island 43,953 B, editor route page 4,738 B: identical to §9.2. Nothing in the app imports the new code yet.
- `node docs/evidence/slice-d-math-check.js` output byte-identical to the committed file. The evidence script and the stage 1 probe are unchanged.

**What the tests establish:**
- **Representation:** `toH`/`fromH`/`quantizeInspector`/`formatNum` exhaustively over ±2,000 mm; the integer division helpers against BigInt references up to 2^50.
- **B1–B9** reproduced number for number, and equal to the evidence script's own `bound()` on the same inputs.
- **R9 matrix** on a real spread (148 × 210 mm, 12 mm margins): T1–T7, T10, T11, T13, T17, T18, the Part 12 off-grid fixture, a legacy non-canonical value, and the no-op payload (`Object.is` per field).
- **E1–E13** reproduced: freezes, renames, skips, segments, clamp counts, start/return boxes, maximum jump, the 5.34 × 4.01 minimum box, E11's grandfathered floor, E12 with and without the clamp, E13's carried centre. **Every move of every path equals the evidence script's `gestureMove`** (box, freeze, rename, skip, clamp, guides, controlling axis, anchor name).
- **Section H** boundary through the port and through the maths.
- **Ben's regression cases** (§7): 32 × 30 mm onto the fixed edge in one move → proposed width 0 px, skipped, 32 × 30 held; at 15 % a grandfathered 1 × 20 mm enlarged to 4 × 80 mm, then past the fixed corner → the clamp targets 0.51 px, Konva skips, 4 × 80 held; and F2's trace (`anchorDragBoundFunc`, `return:anchor-unchanged`) kept apart from the extent skip (`… inRange:width [inRange:height] return:extent-skip`) and from a move that reaches `boundBoxFunc`.
- **Sequences:** 200 centred moves from even and odd widths; parity alternation (centre stays within {999, 1000} H2); modifier transitions with segment references equal to `prev` and constant within a segment, centre carried while Alt stays held.
- **Ratio:** controlling-axis selection, including exact equal-correction ties; G5 over 5,000 random scales; an exact half-hundredth tie where float division would round the wrong way; floors outranking snap and ratio; D-1 on an undersized shape.
- **Section F, 4,000 seeded gestures, twice:** (a) with the port as the evidence script has it, the production maths equals the evidence model on every move, and doubling the distinct counts reproduces section F's published line exactly; (b) with F2 modelled, every move outside the 13 cases below equals an F2-aware twin. All §7 properties hold in both: integers, floors, no undersized shrink, fixed references, centre and ratio and guide tolerances, canonical payload and text, px round trip, determinism; one-edge ratio never freezes or renames, and is skipped only where the minimum extent is under 1 px (F1).
- **Negative controls** (each mutation of `resize.ts` made the suite fail, then was reverted): no centre carry (6 failing tests); floor checked before quantization (2); floor keeps the guide (4); `kMin` by floor instead of ceiling (4); dependent size by float division (1, after adding the exact-tie test, which the first run of this control showed was missing).

**Discrepancies for Codex and Ben:**
- **S2-1 — Konva's anchor-unchanged return (F2) is not always outcome-neutral. Needs a decision.** The stage 1 probe saw 444 such returns with the same outcome as the port, but it had no snap targets. Section F has them: of 241 anchor-unchanged returns, **13 (in 6 gestures) differ**. In every one the mode is one-edge ratio, the box is already the ratio minimum box, the clamp holds the anchor exactly at its corner, and a snap target lies within 1.6 mm of its moving edge. The port, which proceeds, snaps the box larger; real Konva returns early and holds it. 6 of the 13 are at the gesture's start, on a grandfathered shape whose minimum box is the start box (seed 1106: 3.00 × 3.04 mm held; the port gives 4.06 × 4.11 snapped to a target 1.07 mm away).
  - **In production, Konva's hold is what happens**: `boundBoxFunc` is not called, so `boundResize` never sees the move. `boundResize` is not involved and the stage 2 code is unaffected.
  - **Effect:** at such a position the box stays at the minimum box instead of snapping; it is never below its floors and never shrinks. G9's exact return can fail at those positions: arriving from the minimum box holds it, while arriving from a snapped box keeps the snapped box.
  - **Recommendation:** accept Konva's hold — no snap engages while the clamp pins the anchor at the minimum box's corner — and record it as a second "Not covered" case beside F1 in G9 (wording for Ben). The alternative would be the session nudging the anchor off its current position so Konva proceeds, which adds code to change behaviour that is already safe.
  - The test pins the 13 cases and their characterization, so any change surfaces.
- **S2-2 — section F's published counts are doubled.** The evidence script calls each gesture twice (the determinism check) and both runs add to the same counters. §3.8 is annotated with the distinct counts. The evidence script is left unchanged, as reviewed. Nothing else in the plan depended on the absolute counts.

**Not in stage 2:** the session (threshold, clamp application, cancel, release point, key guard, viewport freeze — stage 4), Konva wiring (stage 5), the inspector floor and creation pill (stage 3), Q2/Q7 behaviour, the harness and any browser run, any production write.

**Checkpoint (closed 2026-11-04).** Codex reviewed stage 2; Ben accepted the review and decided S2-1 (keep Konva's hold; §0.6). Three findings are answered in §6.3.

### 6.3 Stage 2 correction (2026-11-04; at the stage 2 checkpoint)

**Scope.** One correction commit from `9e69c1c`, authorized by Ben, answering Codex's three findings and recording S2-1. No UI, session or Konva wiring.

**Changes:**
- `packages/domain/src/editor/resize.ts` — `ratioDefined(start)`; `ratioMinimumBox` returns the start box when a start axis is 0 H; `boundResize` holds `prev` in ratio mode when a start axis is 0 H and reports `ratioUndefined` (§3.2 "Zero-H axes"). Module note documents the rule.
- `packages/domain/src/editor/precision.ts` — comment only (C16): exactness comes from integer hundredths; float reconstruction keeps §3.7's tolerance.
- `apps/web/test/editor/slice-d-resize-math.test.ts` — 8 new tests (65 in all).
- `apps/web/test/editor/support/slice-d-konva-port.ts` — `newGesture` takes an optional Konva ratio basis (the node's stored size, as real Konva reads it at mousedown), so a 0 × 0 H box does not give the fixture a 0/0 basis. Default unchanged.

**Zero-H regressions** (stored x 0 / width 0.004 / height 20 → start 0 × 20.00 H; height only: width 20, height 0.004; both: 0.004 × 0.004):
- start box, floors (`{0, 400}`, `{400, 0}`, `{0, 0}`), `ratioDefined` false, `ratioMinimumBox` = the start box, all finite;
- ratio, with and without Alt, with snap targets in range: box held, no guide, `ratioUndefined`; release payload identical to the stored numbers (`Object.is`);
- free and side moves: width only → right edge to 5 → 5 × 20 (x and height keep their numbers); ratio off corner → 3 × 4 (the 20 mm axis keeps its 4 mm floor); height only → 20 × 7.5; both → 6 × 4; Alt on the 0 H axis → centred, finite;
- a move leaving the 0 H axis at 0 H is a no-op with the original 0.004 kept; an edge dragged through the fixed edge freezes;
- through the Konva port with the stored basis: ratio moves are held (Konva skips, or calls `boundBoxFunc` and the maths holds); free corner moves proceed (the stage 3 correction adds the side-handle and long-drag observations, §3.2);
- property: 3,000 random gestures from 0 H starts (all anchors and modes, toggles, zooms, snap targets): always finite, never negative, never below floors, ratio never changes the box, the payload never writes a size ≤ 0, a release equal to the start keeps the stored numbers.

**Other regressions:** the legacy centre target (x 20.004, w 10.004 → 25.005 mm; `2·toH(x) + toH(w)` = 25.00 is not a target); the S2-1 harness example as a fixture test (§8.2).

**Negative controls:** removing the zero-H rule fails 4 tests; switching `resizeTargetsH2` to `2·toH(x) + toH(w)` fails the legacy centre test.

**Verification** and the commit ID are reported with the commit (HANDOFF; the review briefing). **Checkpoint:** stage 3 requires Ben's explicit go. Q2 and Q7 remain open; Q1 and Q6 still gate production-write testing.

### 6.4 Stage 3 — inspector floor and creation readout (2026-11-04; reviewed by Codex 2026-11-12; corrected in §6.5)

**Scope.** Stage 3 only (§0.7), from `df0bad3`. No resize session, Konva wiring, toggle (stage 6) or production write.

**Changes:**
- `packages/domain/src/editor/num-field.ts` — `commitNum`/`stepNum` never return below the declared minimum after rounding (off-grid minimums only; §4.10).
- `apps/web/components/editor/inspector/NumField.tsx` — `SIZE_BOUNDS` replaced by `sizeBounds(current)`, using the domain `effectiveMin` (D-1).
- `apps/web/components/editor/inspector/Inspector.tsx` — W/H use `sizeBounds(value)`.
- `apps/web/components/editor/use-stage-gestures.ts` — `creationGeometry` and `createdElement`: one function feeds release, preview and pill; `MIN_SHAPE_MM` now comes from the domain (re-exported for existing imports).
- `packages/domain/src/editor/resize.ts` — comment only (zero-H explanation corrected).
- Tests: new `slice-d-inspector.test.tsx` (11) and `slice-d-creation-readout.test.tsx` (9); `slice-d-resize-math.test.ts` +1 (zero-H fixture observations; one test renamed); `slice-b-numfield.test.tsx` — two expectations updated from the old 2 mm floor to D-1's 4 mm.

**User-visible behaviour:**
- **Inspector W/H:** a shape at 4 mm or more cannot be typed or stepped below 4 mm (typing 3 gives 4). A smaller (grandfathered) side can grow — 2.5 → 3.2 — and never shrink: typing 2, or ↓, leaves 2.5 with no history entry and no save. After a change, the new size is the floor for the next edit. Typed W and H stay independent.
- **Creation:** past 3 mm, the preview shape and the `W × H mm` pill show exactly what release creates: 0.1 mm-quantized position and size, each side at least 4 mm. A drag of 30.33 × 20.27 mm now reads 30.3 × 20.3, the size that is created (before, the pill read 30.33 × 20.27). Under 3 mm only the anchor dot shows; release creates the default-size shape at the press point. Creation snapping can carry a short move past 3 mm, and the preview then shows the box.

**Negative controls:** a fixed 2 mm floor fails 10 stage 3 tests; removing the minimum guard after rounding fails 3; the raw-drag preview fails 5.

**Checkpoint.** Codex reviews stage 3; stage 4 needs Ben's separate go.

### 6.5 Stage 3 correction `2186526` (2026-11-12; signed off by Codex, accepted by Ben — §0.9)

**Scope.** Codex's stage 3 finding only (§0.8), from `f367b58`. No resize session, Konva wiring, toggle, dependency, CI or production write.

**Changes:**
- `packages/domain/src/editor/num-field.ts` — one `resolveNum` for typing and stepping: clamp; **a value at or below the minimum resolves to the minimum itself, before rounding** (so an off-grid floor is never rounded up or down); a value above the minimum that rounds below it is still held at the minimum (2.5041 at a 2.504 floor → 2.504). On-grid minimums (0, 4) behave as before. `commitNum` takes an optional `current`: **a draft equal to `formatNum(current)` is unedited and resolves to `current`** — so focus then blur or Enter without editing writes nothing, even when the stored value is off the grid.
- `apps/web/components/editor/inspector/NumField.tsx` — passes the model value as `current` (not when mixed).
- `apps/web/test/editor/slice-d-inspector.test.tsx` — +36 tests (11 → 47).

**The unedited rule applies to every numeric field**, not only W/H: a legacy off-grid X (20.004, shown "20") left unedited also stays 20.004. That is contract #19's existing statement ("visiting a field and leaving creates no history entry and no autosave"), which off-grid values had violated. Typing exactly the displayed text (e.g. "2.51" at a stored 2.506) is therefore a no-op; any other text is parsed as before.

**Codex's table, after the correction** (typed 0 / ArrowDown / untouched focus-blur): 2.504 → 2.504 · 2.506 → 2.506 · 0.004 → 0.004 · 0.006 → 0.006 · 3.999 → 3.999, each with no patch, no history entry and the same document reference. Growth is unchanged: 2.506 ↑ → 3.51, typed 3 → 3.

**Tests:** pure rule (typed shrinks incl. 0 and −1; ↓ and Shift+↓; the unedited display text, with surrounding whitespace; growth; the downward cases kept; the rule is display-exact only); Inspector (no patch for typed shrink, ↓, Shift+↓, focus+blur, focus+Enter); real shell — for each of 2.506, 0.006, 3.999 on both W and H: typed shrink + Enter, typed shrink + blur, ↓, Shift+↓, untouched focus+blur, untouched focus+Enter → history 0, `state.doc` the same reference, both dimensions `Object.is` the stored value; plus a control that a real growth still commits one entry.

**Red, then negative controls:** the new tests against `f367b58`'s source: 32 of 47 fail. Rounding before the floor check (floor-first removed): 23 fail. The unedited rule removed from the domain: 26 fail. `NumField` not passing `current`: 22 fail.

**Checkpoint.** Codex reviews the correction; stage 4 needs Ben's separate go. *(Signed off and accepted 2026-11-12, §0.9.)*

### 6.6 Stage 3 cleanup (2026-11-12; Codex's non-blocking notes, at Ben's instruction)

**Scope.** Test coverage and documentation only. No production code, dependency, CI or production write; no stage 4 work.

- `slice-d-inspector.test.tsx`: a `typeOnly` helper (focus and type, no commit boundary); `enter` now types through it, then presses Enter. The shell action "typing a shrink + blur" uses `typeOnly` then blur, so **blur is the first and only commit boundary** for the typed shrink. New control: a typed growth (2.506 → 3) committed by blur alone writes exactly one entry, and typing alone writes none. 47 → 48 tests.
- Evidence: against `f367b58`'s source the three blur-only shrink tests fail (2.51 / 0.01 / 4 committed on blur) — 32 of 48 fail in the file; with `NumField`'s blur commit removed, the new control fails (the shrink tests alone could not detect that).
- HANDOFF: the stale 2026-11-04 resume heading and "Stage 3 onward is NOT authorized" replaced with the accepted stage 3 checkpoint and "Stage 4 onward is NOT authorized"; §8, §9, §11 brought up to date.

**Checkpoint.** Stage 4 needs Ben's answers to Q2 and Q7 and his explicit go. *(Q2 and Q7 answered 2026-11-12, §0.10; the go is still required.)*

---

### 6.7 Stage 4 — the resize session controller (2026-11-12; reviewed by Codex — one finding, §0.12; corrected in §6.8)

**Scope.** Stage 4 only (§0.11), from `201a474`. Konva-free; **not connected to the editor**. No Transformer, node mutation, preview layer, shell `onResize`, or live wheel/refit/pan integration (stage 5). Q3 at its default (resize only). No dependency, lockfile, CI, persistence or production write.

**Files:**
- `apps/web/components/editor/resize-session.ts` (new) — `ResizeSession` and the pure policies `resizeMayStart`, `panMayStart`, `ratioAnchorClamp`.
- `apps/web/components/editor/geometry.ts` — `INTENT_THRESHOLD_PX`, `pastIntentThreshold` (shared, choice 30).
- `apps/web/components/editor/use-stage-gestures.ts` — the drag threshold uses the shared helper (behaviour identical).
- `apps/web/test/editor/support/slice-d-konva-port.ts` — the clamp is the production function (choice 31).
- Tests: `slice-d-resize-session.test.tsx` (57), `slice-d-viewport-freeze.test.tsx` (18).

**Interfaces (what stage 5 will wire):**
- `new ResizeSession(input, { onPreview, onCommit, onEnd })` at `transformstart` — input: element id, stored geometry, page offset (H), targets (H2), the active anchor, the frozen view, the press point (stage px), Keep proportions, the key target (`window`).
- `anchorBound(oldAbs, proposed, pointer, mods, activeAnchor)` ← `anchorDragBoundFunc`; `boxBound(oldBox, raw, activeAnchor, mods)` ← `boundBoxFunc`.
- `release()` ← mouseup; `transformEnd(hadMouseUp)` ← `transformend`; `cancel('readOnly' | …)`; `dispose()` ← unmount.
- `handleWheel(evt)` ← `SpreadStage.onWheel` (true = consumed); `noteViewportSize(size)` ← the refit effect (true = deferred; `onEnd.refit` carries the latest size).
- `onEnd({ reason, committed, spaceHeld, refit })`, exactly once except after `dispose()`.
- `resizeMayStart({ spaceHeld, tool, readOnly, selectionCount, locked })`; `panMayStart({ spaceHeld, tool, session })`.

**Behaviour proved in jsdom:**
- Threshold at zoom 0.15 / 1 / 8, the full displacement on crossing, the latch; an anchor click commits nothing.
- Every bounded box equals the stage 2 port's after the crossing, move by move, on E1–E10 (≥ 300 moves each), plus E12, E13 (the centre carried across 6 renames, ≤ 0.005 mm), Shift transitions, and the clamp on the crossing move itself and on a Shift press past the corner.
- Release commits the last `boxBound` payload object (`Object.is`) with no coordinates; at most once; nothing when unchanged in H, uncrossed or cancelled (Escape, blur, readOnly, transformend without mouseup); reentrant and repeated termination commit nothing more; `dispose()` calls nothing.
- The real `useEditorKeyboard` mounted beside the session: 17 shortcuts (⌘Z, ⇧⌘Z, Ctrl+Z, Delete, Backspace, four arrows, ⌘D/C/X/V/A, V, H, R) reach no handler in pending and active sessions, and do after the session ends; Escape and its auto-repeats never reach the resting-state deselect.
- Q2 (a), pending and active: Space pressed and released mid-session leaves the resize identical to a control session; held through release → `spaceHeld: true`, at most one changed-only commit; held through Escape → zero commits, no deselect, `spaceHeld: true`; through blur → zero commits, no deselect, `spaceHeld: false`, no stuck pan after refocus; Space held before the press → `resizeMayStart` false. Pan is never allowed while a session lives.
- A focused button: Space tracked though the shell hook ignores it; Space/Enter prevented on keydown and keyup; after release, Escape or readOnly, the keyup and a keyboard click cannot activate it, a pointer click still can; blur drops every residual.
- Wheel blocked from the press (pending included) and released on every exit path; one deferred refit with the latest size; none without a size change; listener add/remove balanced on every exit.

**Negative controls** (each a deliberate defect in `resize-session.ts`; failing tests out of 75): threshold removed 5 · commit despite unchanged H 2 · commit of a recomputed payload copy 1 · non-idempotent termination 2 · guard lets keys through 9 · blur keeps Space 2 · Escape not held as residual 2 · keyup activation not prevented 4 · no keyboard-click guard 3 · wheel blocked only after crossing 2 · refit keeps the first size 5 · `dispose()` dispatches 2 · clamp disabled 8 · Space not tracked 7 · pan allowed mid-session 5 · resize starts under Space 1 · listeners never detached 9 · no segment capture before Konva 2 · `boxBound` running before the crossing 1. **One equivalent mutant:** dropping `crossed` from the commit condition fails nothing, because `boxBound` cannot change the box before the crossing; the redundant check is kept as defence in depth.

**Not executed:** real Konva (stage 5); native keyboard activation of a focused control and Firefox's Ctrl+wheel page zoom in a browser (stage 8A harness, Q5); Node 24 locally (hosted CI).

**Checkpoint.** Codex reviews stage 4; stage 5 needs Ben's separate go.

---

### 6.8 Stage 4 correction — disposal during termination (2026-11-14; reviewed by Codex, accepted by Ben — §0.13)

**Scope.** Codex's finding only (§0.12), from `8d2cd0c`. Still Konva-free and unconnected; no stage 5 work.

**Change (`resize-session.ts`):** a separate `disposed` flag, set only by `dispose()`. `finish()` keeps its order — commit → preview cleared → end — but checks `disposed` before each owner callback, so once a callback disposes the session no later callback runs (the deferred refit and the Space report included). `phase = 'ended'` still makes every later termination a no-op, and `dispose()` still clears residuals, the click-guard timer and every listener. `boxBound` returns the old box if the owner disposes the session inside a move's preview.

**Tests (+10; `slice-d-resize-session.test.tsx` 57 → 67):** for release (disposed in `onCommit`; in `onPreview(null)`) and for Escape, blur, readOnly and transformend (disposed in `onPreview(null)`), each with a pending refit, a held Enter residual and an armed click-guard timer: the callback log stops at the disposing callback; no `onEnd`, so no refit; the commit count is unchanged (1 on release, 0 on cancel); `listening` false, no residual keys, `vi.getTimerCount() === 0`; later `release`/`cancel`/`transformEnd`/`dispose`/`handleWheel`/`noteViewportSize` are no-ops with no callback; the shell's handlers run again. Controls: the normal order with no disposal (commit → preview cleared → end, refit delivered); disposal inside `onEnd`; disposal inside a move's preview (old box returned, later moves inert); ordinary reentrancy (release inside `onCommit`, cancel inside `onPreview(null)`) unchanged.

**Red and negative controls (85 tests):** the new tests against `8d2cd0c`'s controller: 7 fail. No guard before `onPreview(null)`: 1. No guard before `onEnd`: 6. `dispose()` not marking disposal: 7. `boxBound` ignoring disposal: 1. **Equivalent mutant:** removing the guard before `onCommit` fails nothing — `onCommit` is the first callback, and a disposed session never reaches `finish`; kept for symmetry. The 19 stage 4 controls, rerun on the corrected code, still fail 1–10 tests each (the `crossed` mutant stays equivalent).

**Checkpoint.** Codex reviews the correction; stage 5 needs Ben's acceptance and his separate go.

---

### 6.9 Stage 5 — the Konva wiring (2026-11-14; awaiting Codex's review)

**Scope.** Stage 5 only (§0.13), from `fe5ca33`. Resize is live in the editor for one selected, unlocked rect or ellipse on the shown unit, under Select (handles visible but inactive under Hand or Space). Shift supplies ratio mode; Keep proportions (D-2) is stage 6. No dependency, lockfile, CI, persistence or production change; no production write; Q3 resize-only.

**Files:**
- `SelectionTransformer.tsx` (new) — the thin adapter. `transformstart` → `host.begin` (refused, and Konva stopped, unless `resizeMayStart`); `anchorDragBoundFunc` → `session.anchorBound(oldAbs, newAbs, stage pointer, {shift, alt} from the event, getActiveAnchor())`; `boundBoxFunc` → `session.boxBound(..., getActiveAnchor() after Konva's rename, the same modifiers)`; `transform` → `node.setAttrs(nodeAttrsFor(type, payload))` (scale 1); `transformend` on the **Transformer** → `transformEnd(evt present)`. On a session cancel it calls `stopTransform()` (Konva's eventless transformend then reaches an ended session — a no-op). Konva options explicit (§4.2): rotate and flip off, `keepRatio` false until stage 6, `shiftBehavior` default, `centeredScaling` false (Alt per event), `ignoreStroke`, padding 0, no border, 8 anchors, 7 px oxblood/white. `listening` false under Hand or Space (D-4), and an anchor cursor left on Konva's inner element is cleared then (§4.7).
- `use-resize-host.ts` (new) — the session's owner on the stage: builds a session at the press (stored geometry, page offset, snap targets `resizeTargetsH2` from the unit's other elements and page guides, the view, the press point); `onPreview` → preview state; `onCommit` → the shell's `onResize`; `onEnd` → cursor cleared, `onSpaceSync(spaceHeld)`, one `onRefit` with the latest size. Ended sessions are **not** disposed (residual suppression must finish, Codex §0.12); every still-listening session is disposed silently in a layout-effect cleanup on unmount (implementation choices 32–33).
- `node-attrs.ts` (new) — `rectNodeAttrs`, `ellipseNodeAttrs`, `nodeAttrsFor`: one model-to-node mapping, scale 1.
- `ElementsLayer.tsx` — renders with `node-attrs`; nodes carry `id={element.id}` (the Transformer attaches by id); a `resizePreview` override for the resized node.
- `SpreadStage.tsx` — the host and the handle layer (its own listening `Layer` above the overlays, outside the zoomed group); handle eligibility; `resizing` cursor input; `panMayStart` for pan; a press on a Transformer child never reaches the marquee or pan; `handleWheel` first in `onWheel`; `noteViewportSize` defers the refit; `readOnly` cancels a live session; outlines under Select **and Hand** (§4.8, §11 C3) following the resize preview; pill and guides from the preview.
- `cursor.ts` — `resizing` at the top of the chain (§4.7).
- `use-editor-keyboard.ts` — returns `syncSpaceHeld` (the session reports Space at its end; implementation choice 34).
- `EditorShell.tsx` — `onResize`: `updateElement(latest doc, id, payload)` → one COMMIT `'Resize'` with the current selection if the document changed (reads the latest document and selection through refs, so a release before React renders uses current state).
- Tests: `slice-d-shell-resize.test.tsx` (25), `slice-d-resize-host.test.tsx` (6), `slice-d-cursor.test.ts` (6).
- Evidence (not production code, outside the workspaces): `docs/evidence/slice-d-stage5-probe/` — the real editor bundled with esbuild into a standalone page and driven by real input in Chromium (§6.9 below).

**What ran where:**
- **Real Konva 10.3.0 + real Chromium 153 (headless, Playwright 1.62.1), the real editor tree, `fetch` stubbed** — 14 / 14 PASS, twice: changed release (pill = commit, one `Resize`, one PUT, cursor `nwse-resize`); anchor click (0/0); out and back to the press point (0/0); Escape mid-drag (0/0, selection kept); Space held through release (one commit, then the anchor press pans, after keyup it resizes); Space held through Escape (0 commits, a new press pans); Space through blur (blur/focus programmatic; no stuck pan); Q7 with Shift — a fast drag far past the fixed corner commits the ratio minimum box 5.34 × 4.01; wheel and Ctrl+wheel consumed during the resize, panning after; ellipse top-left (pill = commit, the fixed corner kept); **Chromium's native activation of a focused button by Space or by Enter during a resize does not fire** (focus put on the button programmatically mid-drag, because a canvas press moves focus to the body — the controls confirm the button activates normally without a resize); ⌘Z/Delete/H swallowed mid-resize; Hand tool: anchor press pans.
- **jsdom, real shell and session, react-konva stood in by a fake Transformer that calls the adapter in Konva's order with Konva's proposed boxes from the stage 2 port** — 25 integration tests: changed release (one `Resize`, page and selection kept, one PUT through the real autosave hook with `fetch` stubbed, undo restores); release before React renders (press, moves and mouseup in one `act`); rect and ellipse node attributes = `nodeAttrsFor(payload)` and = ElementsLayer's props; a snap; click, out-and-back, Escape (Konva stopped), blur, a save conflict (read-only), eventless transformend — zero entries and zero PUTs; Space through release / Escape / blur; Space held before the press (adapter refuses, stops Konva); Hand and creation tools; the Transformer-child press guard; focused-button keyup and keyboard click after release; shortcuts mid-resize; wheel frozen from the press; one deferred refit with the latest size (release and Escape); no refit without a size change; unmount mid-resize with a pending refit (no error, capture listeners removed).
- **jsdom, the host alone** — 6: a synchronous (flushSync) owner unmount inside `onCommit` gets no Space sync or refit; a batched one is still mounted while the callbacks run; release keeps a session with a residual until its keyup; unmount disposes it silently.

**Negative controls (jsdom, 37 stage 5 tests):** transformend always a release 1 · transform not setting node attrs 3 · COMMIT label not `Resize` 2 · wheel not frozen 1 · refit not deferred 2 · Space not synced 4 · anchor press reaching the stage 1 · session disposed routinely at its end 3 · handles always listening 3 · preview not passed to ElementsLayer 2 · Konva not stopped on cancel 2 · unmount not disposing 3 · resize cursor not passed 1 · pill not from the preview 2 · no handles under Hand 1 · readOnly not cancelling 1 · adapter skipping the start check 1. **One survivor:** moving the host's unmount cleanup from a layout effect to a passive effect fails nothing — React 19 runs passive cleanups synchronously in a `flushSync` commit too; the layout effect is kept as the explicit guarantee. **Through the real-Konva probe:** wheel not frozen → R9 fails (13 / 14). Disposing the session routinely at its end → still 14 / 14: in Chromium, a focused button whose Space keydown was prevented does not activate on keyup, so the residual keyup suppression is defence in depth there (Firefox and WebKit unverified).

**Not executed:** Firefox and WebKit (no builds here) — including the Firefox release-point timing and Ctrl+wheel page zoom, and WebKit's keyboard activation; trackpad pinch; real window blur (programmatic); the Next app itself (the probe bundles the editor tree without Next, Supabase or the API route); any production write (stage 8B, Q1/Q6); the Q5 harness (8A).

**Checkpoint.** Codex reviews stage 5; stage 6 needs Ben's acceptance and his separate go. *(Reviewed 2026-11-18: two P2 findings, §0.14; corrected in §6.10.)*

### 6.10 Stage 5 correction (2026-11-18; awaiting Codex's review)

**Scope.** The two P2 findings and the autosave explanation (§0.14–§0.15) only. No dependency, lockfile, CI, persistence or budget change; no stage 6.

**Finding 1 — cancel restores the live node.**
- `SelectionTransformer.tsx`: on every end that did not commit (Escape, blur, readOnly, eventless `transformend`, and a release that committed nothing), after stopping Konva the adapter writes `nodeAttrsFor(type, current element)` — position, size or radii, **scale 1** — onto the live node, calls `tr.forceUpdate()` and redraws the layer. A committed release is skipped: its COMMIT render carries the new geometry as changed props (restoring there first would leave the node at the old geometry, because the committed props equal the preview props React last applied — negative control C3).
- "Current" is the element in the latest rendered document, through a new `elementById` prop from `SpreadStage` — not the geometry captured at the press, and not `target`, which a read-only conflict nulls. A newer document that has not rendered yet reaches the node as changed props when it renders.
- Implementation choice 36.

**Finding 2 — host lifetime.**
- `use-resize-host.ts`: a `mounted` ref, set in the layout effect's setup (so StrictMode's simulated cleanup → setup leaves a mounted host live) and cleared in its cleanup. `onEnd` returns before the Space sync if the host is gone, and re-checks after `onSpaceSync` and after `onRefit`, so a synchronous unmount inside either stops the refit and the adapter's end hook. Implementation choice 37.

**Autosave explanation (no behaviour change).** The staged fake-timer advances in `slice-d-shell-resize.test.tsx` exist because the hook's `isDirty()` reads React state, which takes the save acknowledgement only when React renders at an `act` boundary. Measured: one 6 s advance inside one `act` → 3 PUTs for one commit (redundant attempts on stale dirty state); with the acknowledgement rendered, no further PUT follows. Max-wait does not fire during the in-flight save — `AutosaveScheduler` clears it before `performSave`. The probe's R1 counts one PUT. The test comment, the briefings and `HANDOFF.md` are corrected.

**Tests.**
- `slice-d-shell-resize.test.tsx` (25 → 35): the fake shapes now keep **live** attributes as react-konva's non-strict mode does (a render applies only changed props; `setAttrs` writes directly). New: rect and ellipse × {Escape before the first preview render, Escape after a rendered preview, the next resize after a before-render cancel commits once and is drawn as committed}; a newer document update mid-resize (rendered, and unrendered in the same `act`) is not overwritten; a read-only conflict in the same `act` as the move; blur and an eventless `transformend`. Each asserts live position, size/radii and scale with document, history, pill and PUTs.
- `slice-d-resize-host.test.tsx` (6 → 17): release, Escape and blur × unmount inside `onSpaceSync` (no refit, no adapter end) and inside `onRefit` (no adapter end); the stage 4 `onResize` case; a mounted owner's order (Space, refit with the latest size, adapter last, exactly once); residual suppression after the end; StrictMode mounted (every callback) and StrictMode unmounted (stops). These are **injected** unmounts; production's Space setter and refit do not unmount the stage.
- **Red on `3fcad11`'s source:** 11 of the 52 fail (4 shell, 7 host). The after-render, newer-document-rendered, read-only and next-resize cases pass on the old code too: there the preview's clearing changes props, which repairs the node — they are controls.
- **Negative controls on the corrected code (52 tests):** no restore 4 · no `forceUpdate` 2 · restore also on a committed release 2 · press-time geometry instead of the current element 9 · `mounted` check after `onSpaceSync` removed 4 · after `onRefit` removed 3 · `mounted` never set in setup 24 · `mounted` set only at creation (StrictMode) 2. **Equivalent:** the `mounted` check at the top of `onEnd` (a host torn down before `onEnd` has already disposed the session, which never calls it) and `target` instead of `elementById` (a read-only cancel runs after a render that showed the preview, so the clearing repairs the node) — both kept as defence.
- **Real Konva, Chromium (probe R15–R18, new):** R15 rect and R16 ellipse — a real anchor press, then one synthetic `mousemove` and `Escape` keydown in a single browser task (Codex's ordering) → live node = model, scale 1, Transformer box = node box, zero history, pill cleared; then a real resize commits one `Resize`, one PUT, drawn as committed. R17 rect and R18 ellipse — Escape by real input after a rendered preview → live node = model. **On `3fcad11`'s source: 16 / 18** (R15: node 69.88 × 50.92 mm while the model is 40 × 30; the next press at the model's anchor landed inside the oversized node and made a **Move**, not a resize. R16: radii 26.94 / 19.46 vs 12 / 9). **Corrected: 18 / 18.**

**Not executed:** Firefox and WebKit; human-paced input for the before-render ordering (R15–R16 force it with synthetic events in one task, as Codex did); real OS focus loss and trackpad pinch; the Next app and Vercel deployment; any production write.

**Checkpoint.** Codex reviews the correction; stage 6 needs Ben's acceptance and his separate go. *(Reviewed and accepted 2026-11-18, §0.16–§0.17.)*

### 6.11 Stage 6 — D-2 Keep proportions (2026-11-18; awaiting Codex's review)

**Scope.** Stage 6 only (§0.17), from `9c378bd`. No dependency, lockfile, CI, persistence or budget change; no stage 7.

**Files:**
- `state/editor-ui.ts` — `keepProportions: boolean` in `EditorUiState`; `SET_KEEP_PROPORTIONS` (returns the same state when unchanged). Selection actions spread the state, so the preference survives selection changes.
- `state/editor-ui-context.tsx` — `INITIAL.keepProportions = false`: every new provider (a reload, a new editor session) starts OFF. Nothing reads or writes storage.
- `inspector/Inspector.tsx` — `KeepProportions`: a native `<input type="checkbox">` in a `<label>` ("Keep proportions"), its caption `<p class="text-caption text-ink-soft">` linked by `aria-describedby` (ids from `useId`), the row directly after the X/Y/W/H grid inside the Position & Size `<fieldset>` — so the fieldset disables it for a locked object or a read-only editor. Rendered for `rect` and `ellipse` only (an image has W/H but no checkbox until Slice E). W and H `onCommit` are unchanged: `{ width }` / `{ height }` only.
- `EditorShell.tsx` — passes `ui.keepProportions` and `onKeepProportions` → `uiDispatch(SET_KEEP_PROPORTIONS)`. No `COMMIT`, so no history entry, no dirty document and no save.
- `SpreadStage.tsx` — passes `ui.keepProportions` to `SelectionTransformer`.
- `SelectionTransformer.tsx` — at `transformstart` the adapter reads the preference once (`latest.current.keepProportions`), passes it as the session's `keepProportions` input, sets `tr.keepRatio(keep)` imperatively, and holds the Transformer's `keepRatio` prop at that value (`sessionKeep`) until the session ends (cleared in `onEnded`, or at once if no session starts). Between sessions `keepRatio` follows the preference. Implementation choice 38.
- Tests: `slice-d-shell-resize.test.tsx` (35 → 63); two older tests gain the new field in typed UI-state literals (`slice-b-history.test.ts`, `slice-c-marquee-add.test.tsx`).
- Evidence: probe R19–R28 (`docs/evidence/slice-d-stage5-probe/`; `page.tsx` also exposes `docDispatch` for R28).

**How one value reaches both sides.**
- Konva 10.3.0: `keepProportion = keepRatio() || evt.shiftKey` (`shiftBehavior` 'default', which the adapter sets), applied only in the corner branches of `_handleMouseMove`; the sin/cos of the ratio are taken at mousedown from the node's current size — the gesture-start box.
- Session (stage 4, unchanged): ratio iff `(keepProportions || shift) && corner`, from the stored geometry captured at the press.
- Both get the same boolean, read once at `transformstart`. A preference change during the gesture (not reachable by a user: the session swallows keys and the pointer is on the canvas) changes neither: the session's input is fixed, and the Transformer's `keepRatio` is pinned until the end.
- No domain or controller code changed; no contradiction with the accepted contract was found.

**Tests (jsdom, real shell and session, fake Konva Transformer — `slice-d-shell-resize.test.tsx`, +28):**
- The fake now models `keepRatio()` (set by the prop when it changes, or by the adapter) and Konva's three-way `shiftBehavior` rule, and records Konva's `keepProportion` on each move (`lastKonvaKeep`), so a test can check that Konva and the session agree.
- **A — state and UI (9):** default OFF (checkbox, UI state, Konva `keepRatio`); toggling keeps the same document reference, no history, `doc === savedDoc`, 0 PUTs; kept across another object, deselect and back; a remount starts OFF, localStorage unchanged, the document has no `keepProportions`; label, caption text, `aria-describedby`, `text-caption`, inside Position & Size directly after the grid; not for an image or a line; disabled for a locked object and after a save conflict; Space and Enter on the focused checkbox not prevented and no editor Space-pan; ⌘Z, H, V and Delete work with the checkbox focused (undo leaves the preference alone).
- **B — behaviour (19):** for a 4:3 rect and a 2:1 ellipse each: OFF free (exact free box, Konva not proportional); ON (Konva proportional, the hand-checked AC-4 box 64.5 × 48.38 / 52.15 × 26.08, fixed corner pinned); OFF + Shift = the same box; ON + Shift = the same box (Shift adds); side handles independent with ON and with ON + Shift; ON: a click, an unchanged release and Escape → 0 history, 0 PUTs, then a changed release → one `Resize`, one PUT. Plus: a differently proportioned object uses its own ratio; after a free resize the gesture-start (new) ratio is used; typed W, ↑ on H and Shift+↓ on W stay independent; Konva and the session agree for a whole gesture when the preference changes mid-gesture (pinned `keepRatio`, ratio commit, back to the preference after release); ON + Alt centred and proportional; ON Q7 → 5.34 × 4.01 at (20, 20); ON Escape before the first preview render restores the live node, and the next resize commits once, drawn as committed.
- **Negative controls (63 tests):** the stage not passing the preference 11 · session built OFF while Konva is ON 2 · Konva `keepRatio` never ON 3 · `keepRatio` not pinned during the session 1 · typed W coupling H 1 · stepped H coupling W 1 · default ON 23 · selection change resetting the preference 2 · toggle routed through a document COMMIT 6 · caption not linked 1 · checkbox outside the fieldset 2 · checkbox for images too 1 · Shift inverting the toggle (`shiftBehavior` 'inverted') 4. All caught.

**Real Konva, Chromium 153 (probe R19–R28; 28 / 28 with R1–R18):**
- R19 rect: a real click on the checkbox → checked; 0 history, 0 PUTs; a real bottom-right drag → 65.33 × 49 (4:3), pill = commit, one `Resize`, one PUT, live node = committed, scale 1, Transformer fitted. R20 ellipse: toggled with the rect selected, still checked after selecting the ellipse; a real top-left drag → 42 × 31.5, fixed corner (54, 78) kept, live and fit. R21 ON + real Shift → 65.33 × 49. R22 ON: middle-right → H unchanged; bottom-center + Shift → W unchanged. R23 ON + real Alt → 73.57 × 55.18, centre within 0.005 mm (doubled H). R24 ON, no Shift: Q7 → 5.34 × 4.01. R25 ON rect, before-render cancel (**mixed**: real press, then one synthetic `mousemove` + `Escape` in one task) → live = model, scale 1, fitted, 0 history; the next real resize commits once, proportional, drawn as committed. R26 ON ellipse, real Escape after a rendered preview → live = model, fitted, 0 PUTs. R27 the focused checkbox by real keys: Space toggles it natively; Ctrl+Z undoes; H selects Hand; focus stays on the checkbox. R28 a locked rect (lock applied by a programmatic COMMIT) → the checkbox is disabled.
- **Probe negative controls:** the stage not passing the preference → **23 / 28** (R19, R20, R23, R24, R25 fail). Konva's `shiftBehavior` 'inverted' → **28 / 28**: with real Konva the session's own `keep || shift` still enforces the ratio from Konva's proposed box, so the disagreement does not show in the committed geometry; the jsdom check on Konva's own `keepProportion` catches it (4 failing).

**Verification:** typecheck, test typecheck, lint, 44 files / 725 tests, build; bundle budget PASS — shared First-Load JS 343.1 kB, +986 B of +1024 B, unchanged (38 B headroom).

**Not executed:** Firefox and WebKit; human-paced before-render ordering (R25 forces it with synthetic events in one task); real OS focus loss; trackpad and touch; screen-reader announcement of the caption (the association is asserted, not heard); the Next app and Vercel deployment; any production write.

**Checkpoint.** Codex reviews stage 6; stage 7 needs Ben's acceptance and his separate go. *(Reviewed and accepted 2026-11-18, §0.18–§0.19; R28 relabelled `mixed` in §6.12.)*

### 6.12 Stage 7 — D-6 selection and lock indicators (2026-11-18; accepted by Ben 2026-11-18, §0.20–§0.21)

**Scope.** Stage 7 only (§0.19), from `d946b2c`, plus the R28 evidence label. No dependency, lockfile, CI, persistence or budget change; no stage 8.

**Files:**
- `selection-chrome.ts` (new, pure) — `unionBox(boxes)`; `lockAnchors(pages, geom)`: the displayed top-left of every locked element on the unit in unit mm — rect, ellipse and image `(x, y)` (the stored box, not the ellipse's centre-origin node), a line's normalised `(min(x, x+w), min(y, y+h))`, text `(x, y)` (it has no stored height) — each plus its page offset.
- `StageOverlays.tsx` — `MultiSelectionBorder` (one `Rect`, `name="multi-selection-border"`, oxblood selection colour, 1.5 px, `dash [3, 2]`, `strokeScaleEnabled={false}` so stroke and dash are screen pixels, `listening={false}`); `LockIndicators` (per anchor a `Group name="lock-indicator"` at the anchor + 2 screen px, scaled by `1 / view.scale` so it is drawn in screen pixels at every zoom: a Konva `Arc` shackle over a rounded `Rect` body with a white keyhole — no emoji, no icon dependency; every part `listening={false}`); `LOCK_ICON_PX = 11`, `LOCK_INSET_PX = 2`; the single outline gains `name="selection-outline"`.
- `SpreadStage.tsx` — `isMulti = selection.length > 1`; the border is `unionBox(selectedBoxes)`, where `selectedBoxes` are the existing displayed boxes (unit space, page offsets applied by `elementBoxes`, the drag preview applied only to `dragPreview.ids` — the members the drag moves — and the resize preview to its element); per-object outlines only when not multi; `LockIndicators` from `lockAnchors(pages, geom)` after the selection chrome. Both in the existing non-listening overlay layer.
- Tests: `slice-d-overlays.test.tsx` (new, 19); `slice-d-shell-resize.test.tsx` gains `Arc` in its react-konva stand-in.
- Evidence: probe R29–R36 and screenshots (`results/screens/`); R28 relabelled `mixed`; the input-kind legend made exact (below).

**Behaviour decisions.**
- **Multi = `selection.length > 1`**, so a selection with members on several units shows the dashed union of the members on the shown unit (one member shown → a dashed box around it, still no handles). Members on other units are not in `boxes` and never reach the union. Text has no box (no stored height) and is not in the union or the outlines, as before.
- **Preview:** the union is recomputed from the displayed boxes on every render, so during a mixed drag the locked member stays and the union stretches; Escape returns `dragPreview` to null and the union to the document's; release and undo/redo follow the document.
- **Padlocks** are document-derived and shown under every tool, selected or not. A locked element never moves, so they need no preview. They are not hidden with the selection chrome under creation tools.
- **Screen size:** the glyph is 11 px in its own coordinates; rendered it measures **10 × 10 px** (Konva client rect) at every zoom, 2.5 / 3 px from the node's top-left (the inset plus the glyph's own margin).

**Tests (jsdom, real shell, Konva as inspectable DOM — `slice-d-overlays.test.tsx`, 19):** the stand-in renders every Konva component as a `<div>` with its kind, `name`, `id`, primitive props and nesting, so the tests read the chrome actually rendered (geometry, group scale, `listening`) and drive drags through the element nodes' `onMouseDown` and window mouse events into the real gesture hook.
- **A (9):** two objects with different origins and sizes → one `[3, 2]` border = (20, 30, 84 × 76), no outlines, no handles, not listening · a locked member is inside the union, gets a padlock, no handles · both pages of a spread (real unit-list click) → the recto member at its page offset · a selected id on another unit does not change the shown unit's union · none → single (solid, handles) → multi (dashed, no handles) → single → none · Lock all / Unlock all → padlocks come and go, border stays · mixed drag preview: A moves (+20, −20), locked L stays, union (30, 10, 50 × 120), not the translated original (40..80 × 10..110); release → one `Move`, same union · Escape mid-drag → back to the document union, no history · undo / redo of a move → the border follows.
- **B (6):** padlocks on every locked object, selected or not, none on unlocked · placement: rect and ellipse at their box top-left (the ellipse not at its centre (65, 70)), a line at its normalised bounds (60, 60) not its endpoint (100, 90), text at its top-left · a recto locked element carries the page offset · Lock / ⌘Z / Lock / Unlock update it at once; a locked single keeps its outline and has no handles · group scale × view scale = 1 at 0.5, 3.4 and 27, inset 2 screen px, the glyph's extent ≤ 11 and > 9.5 px · every padlock part and the border `listening=false` inside a `listening=false` layer.
- **C (4):** borders under Select and Hand, none under rect/ellipse tools with the selection kept; padlocks under every tool and after deselecting · Hand keeps a single unlocked rect's (inactive) handles; a locked single and a multi never get handles · selecting, zooming, tool changes and navigating units → the same document reference, 0 history, not dirty, 0 PUTs · control: the setup actions themselves (a drag, Lock all) are one save each.
- **Negative controls (19 tests each):** locked members left out of the union 3 · padlock without the page offset 1 · the original union translated by the preview 2 · padlock scaled with zoom 4 · padlock listening 1 · per-object outlines kept in a multi 2 · ellipse padlock at the Konva centre 1 · line padlock at the stored endpoint 1 · border only under Select 1 · padlocks hidden with the selection chrome 5 · padlocks only on selected objects 6 · border not dashed 1. All caught.

**Real Konva, Chromium 153 (probe R29–R36; 36 / 36 with R1–R28):** rendered chrome read through Konva (`getClientRect`, `dash()`, `listening()`, the layer's `listening()`, `getAbsoluteScale()`, `stage.getIntersection`), screenshots in `results/screens/`.
- R29 (real): selection by real clicks (rect, then Shift-click the ellipse) → one border = the union of the two rendered nodes (±0.75 px), dash `[3,2]`, border and layer not listening, no outlines, no handles.
- R30 (mixed: the ellipse locked by a programmatic COMMIT; selection and drag real): mid-drag the rect moved (+160, −40 px), the locked ellipse did not move, the border = the union of the displayed nodes and ≠ the translated original; after release the border = the document's; history `Setup, Move`; padlock on the ellipse; no handles.
- R31 (mixed: locks by COMMIT): padlocks 10 × 10 px, absolute scale 1, 2.5 / 3 px inside the rect's and the ellipse's bounding-box top-left; not listening.
- R32 (mixed: lock by COMMIT; zoom by real Ctrl+wheel about the rect's corner): scales 3.35 → 0.51 → 27.2; the padlock stays 10.00 × 10.00 px at (2.50, 3.00) px from the node.
- R33 (mixed: lock by COMMIT; Hand set by the UI dispatch; pointer real): `stage.getIntersection` at the padlock is the rect; the cursor over the padlock equals the cursor elsewhere on the locked rect; a real click on the padlock selects the rect; under Hand a real press on the padlock pans.
- R34 (mixed: two elements added on the spread's pages and the recto one locked by COMMIT; navigation and selection by real clicks): page offsets `0 148`; the border spans both pages = the union of the rendered nodes; the recto padlock at its node; no handles.
- R35 (mixed: lock by COMMIT; keys real): R hides the border with the selection kept and the padlock shown; H and V show the border.
- R36 (mixed: lock by COMMIT; click real): a locked single → solid outline, padlock, no handles, no dashed border.
- **Probe negative controls (R29–R36 only):** locked members left out of the union → R30, R34 fail · padlock without page offset → R34 · the original union translated → R30, R35 · padlock scaled with zoom → R31, R32, R34 · padlocks made hit-testable (parts listening, in a listening layer) → R31, R33. (A first attempt that only moved the padlocks into a listening layer left their own `listening={false}` in place, and R33 still passed — a non-test of interception; it is not counted.)
- **R28 relabelled `mixed`.** The legend now says exactly what "real" covers: the behaviour under test is driven only by Playwright input, while setup before it may be programmatic and is named — the initial selection in R1–R27 is set through the UI dispatch, and R14 and R33 set the Hand tool the same way. This was true before stage 7 and is now stated.

**Verification:** typecheck, test typecheck, lint (0 problems), 45 files / 744 tests, build; bundle budget PASS — shared First-Load JS 343.1 kB, +986 B of +1024 B, unchanged (38 B headroom).

**Not executed / limits:** Firefox and WebKit; screen readers (padlocks are canvas-only, with no accessible name — the lock state is announced by the inspector's banner, as before); touch and trackpad; the Next app and deployment; production writes; the stage 8 harness. The probe page has no Tailwind, so the editor's surrounding layout is unstyled; the canvas drawing (padlock, border, colours) is Konva's own and is real. In that unstyled page the layout moves when the inspector panel changes with the selection, so the probe reads node positions after each click (a coordinate read before a selection change can miss — seen while writing R29 and R35, not a product defect).

**Checkpoint.** Codex reviews stage 7; stage 8A or 8B needs Ben's acceptance, his separate authorization and its prerequisites (Q5 for 8A; Q1 and Q6 for 8B).

---

### 6.13 Stage 8A — local application harness (2026-11-19; Codex: accept after corrections, §0.22 — corrected in §6.14)

> **Superseded in part by §6.14:** the performance figures below were measured with the flawed instrumentation (Codex's P2 #2) and are not evidence for AC-18; the exclusion verifier described here accepted incomplete inputs (P2 #3); the baseline comparison's "resize" figures were not a resize; the proxy sentence was too broad. The record is kept as it was reviewed.

**Scope.** Stage 8A only (§0.21), from `b596b92`. Implementation commit **`b3baf08`** (tree `58da18f8…`); this record is a separate docs-only commit. No dependency, lockfile, persistence, CI or bundle-allowance change; no production access of any kind; no stage 8B.

**Mechanism (Q5) and its exclusion proof.**
- `next.config.js`: `BAXTER_E2E_HARNESS === '1'` adds `harness.tsx` to `pageExtensions`, inlines the flag through `env` (`'1'` or `'0'`), and sends the harness build to `distDir: '.next-harness'`. Next 15.5.28's `createValidFileMatcher` treats `page.harness.tsx` as a page only when `harness.tsx` is an extension — checked in the installed source, then by building.
- `app/(editor)/e2e-harness/[fixture]/page.harness.tsx`: a server component; `notFound()` unless the fixture is allowlisted; otherwise the real `EditorGate` (→ `next/dynamic` `EditorIsland` → `EditorShell` → `SpreadStage` → Transformer) with `publicationId 'e2e-harness'` and the fixture's `docRow`, entering through the normal parser, inside the normal app layout and CSS.
- `test/e2e-harness/fixtures.ts`: an in-code allowlist (`basic`, `grandfathered`, `s21`, `spread`, `reference30`, `budget`, `create-if-absent`); no filesystem loading.
- `scripts/e2e-harness.mjs`: refuses to run if any `.env*` exists in `apps/web`; builds with an explicit environment (PATH, a temp HOME, telemetry off, the flag, a placeholder Supabase URL **pointing at a local canary** `127.0.0.1:59321` and a placeholder key; build-time only, the proxy variables `next/font/google` needs — *corrected in §6.14: proxy variables are not inherently credential-free; the build now refuses a proxy URL carrying userinfo and records only facts about them*); serves with `next start -H 127.0.0.1 -p 3008` and no proxy; a TCP canary logs any contact with the placeholder URL; `--strace` records the server's `connect()` calls. It snapshots and restores `tsconfig.json`, which `next build` rewrites when `distDir` is custom.
- `scripts/e2e-harness-verify.mjs` (test tooling): reads a build's route manifests and server output and greps every shipped file for ten harness markers (route name, fixture ids, the page title, mock and fixture code names, the two data attributes, the two performance mark names, the test path).
- **Default builds of `b3baf08` (CI's placeholder env), flag absent and `=0`, each in its own directory:** no harness route in any manifest, no harness file under `server/app`, **zero marker hits in 218 files**, and the route list **identical** to a default build of `b596b92`. Positive control: the harness build shows the route, three server files and the markers.
- **Default server:** `/e2e-harness/basic`, `/e2e-harness/create-if-absent` and an encoded traversal → **404**, byte-identical to `b596b92`'s 404 once build hashes are masked. (`/e2e-harness` with no fixture answers 200 on both: it is the existing public `[handle]` route, as any unknown handle is.)
- **Negative control R1:** a config that ignores the flag → the verifier fails (2 routes, 3 server files, 4 markers, baseline diff).

**Harness-only seams in product code** (constant-false in a default build):
- `SpreadStage`: `data-unit-element-ids` and `data-selected-ids` on the wrapper (for the mock ownership tests; **not** the Q6 production instrumentation), and the resize frame measure in a module-level `useResizeFrameTiming` called only behind the build-time constant (`if (HARNESS) …`, with a documented rules-of-hooks suppression: within one build the call is always or never made). A first version kept an always-registered effect whose body was constant-false; the default build retained it as an empty `useEffect` — found by diffing the island chunk against `b596b92` and removed before the commit was finalised.
- `SelectionTransformer`: `performance.mark('baxter:editor:resize-move')` at the top of `anchorDragBoundFunc` (earlier than the plan's `boxBound`, so each sample is a slightly longer span).
- **Default-build residue, exact:** shared First-Load JS **byte-identical** to `b596b92` (351,299 B; budget +984 B of +1024 B in this environment — CI recorded +986 B / 38 B headroom for `b596b92`; this stage adds **0 B**). Editor island lazy chunk **+6 B** (58,957 → 58,963): the inert `...{}` left by the data-attribute spread's false branch; with minified names normalised it is the only difference. Three other page chunks move by −2 B (hash-reference churn). No harness string, hook, call or function remains.

**Isolation and network.**
- Verified from `git clone --no-local` of `b3baf08` with a fresh `npm ci` (no `.env` files; the committed `.env.example` holds only empty names).
- Every context installs a `context.route('**/*')` fence before navigation, with service workers blocked: the editor API goes to the **Node-side revision-aware mock** (POST create-if-absent; PUT conditional on the base revision → 200/409; scripted 409/423/500; held writes that can commit late, after a context closes); same-origin GETs for `/_next/static/`, the harness page and the favicon continue; Next `<Link>` prefetches are aborted and listed separately; **everything else is aborted and recorded, and every test ends by asserting none occurred**.
- Middleware and server rendering: with no session cookie the middleware's `getUser()` makes no request. Across all **291** browser tests (three batches) the canary logged **0** contacts and strace recorded **0** `connect()` calls (one batch's log holds only six SIGPIPE lines from the server writing to sockets the budget tests had closed). **Positive control:** a dummy session cookie makes the middleware dial the placeholder URL — the canary logs it and strace records `connect(…127.0.0.1:59321)`.
- Negative controls: **I1** the fence lets the editor API fall through to the real route → 6 / 7 smoke and persistence tests fail; **I2** an other-origin request, another publication's API and another API path are aborted and recorded in all three browsers.

**Browsers** (Playwright 1.62.1, installed with `npx playwright install` and `install-deps`; no dependency or lockfile change): Chromium 151.0.7922.34 headless shell (SwiftShader), Firefox 153.0, WebKit 26.5 — Linux VM, 2 vCPU Xeon 2.1 GHz, 8 GB, headless.

**Results from the fresh clone** — typecheck, test typecheck, lint: pass; Vitest **46 files / 752** (744 + the 8 helper unit tests); default builds and bundle budget: pass; harness suite **97 tests × 3 browsers = 291 passed** (smoke 3, grandfather 11, anchors 23, gestures 16, viewport 10, stage 6/7 9, persistence 4, budget/ownership 21) plus performance 2 × 3. Input kinds are labelled in each spec header: REAL (Playwright mouse, keyboard, wheel, `setViewportSize`), SYNTHETIC SAME-TASK, DISPATCHED BLUR, PROGRAMMATIC FOCUS, INJECTED (page `fetch`), HUMAN (a mock-side edit); fixtures are setup through the normal parser.
- **Grandfathering, minimum, zero-H, S2-1, rounding:** out-and-back no-op; shrink refused, enlarge snaps to exactly 3.2 (rect and ellipse); ratio corner via toggle and Shift; inspector 2 → no-op, 3, ↑ 4, ↓ no-op; minimum 4 mm; zero-H: ratio hold, F1 skip (0 saves), canonical width; S2-1 at > 15× zoom: 3 × 3.04 → 4.06 × 4.11 with one guide, held on the way back, PUT 4.06 × 4.11; pill = PUT.
- **Anchors and geometry:** all 8 anchors (fixed edges exact in H, untouched stored numbers kept, moving edges at the pointer, saved = pill, canonical); recto saved page-relative; T17 margin snap → width exactly 36; T18 cross-gutter stays on the verso, snaps at 160 → width 40; free drag-through.
- **Ratio and Alt:** toggle, Shift and both, rect and ellipse; side handles independent with toggle + Shift; gesture-start ratio (2:1 kept, not 4:3); Q7 → 5.34 × 4.01 at (20, 20); Alt held through 120 moves, centre within one doubled hundredth at every sample; Alt pressed mid-gesture keeps the last box's centre, released → free from the last box.
- **No-op paths and cancel:** anchor click; sub-threshold (2 px, 2.83 px) at the fitted, +8-notch and −3-notch zooms — no preview, no save, empty history (Ctrl+Z sends nothing); unchanged release. Escape after a rendered preview (REAL) and before React paints (SYNTHETIC SAME-TASK move + Escape) and DISPATCHED BLUR, rect and ellipse: live geometry, client rect, scale 1 and handle fit restored; selection kept; held-Escape repeats do not deselect, a fresh Escape does; the next resize saves exactly its pill.
- **Release before paint (SYNTHETIC SAME-TASK move + mouseup):** the PUT equals the box Konva held at the release.
- **Space and Hand:** Space held → a press on an anchor pans (`grab` → `grabbing`, inner cursor clear), no save; Hand (H) → handles visible, the press pans, V restores resizing; Space pressed mid-resize changes nothing (Q2 (a)), the release commits, then `grab`.
- **Viewport:** wheel and Ctrl+wheel do nothing while pending or active (no browser zoom); the resize continues and commits; the wheel recovers after Escape and DISPATCHED BLUR; two real window resizes mid-gesture → no refit while live, **exactly one** after the release, equal to a fresh editor's fit at the latest size.
- **Native controls:** pressing the canvas moves focus to `<body>` (all three browsers) and Tab is prevented mid-session, so the real-input route is after the release: Enter held from mid-resize, Tab to Lock — repeats do not press it, a fresh Enter does; Space held from mid-resize, Tab to Lock or the checkbox — its keyup does not activate them, a fresh Space does; PROGRAMMATIC FOCUS on Lock during a live resize, Space and Enter → no activation, the resize commits once.
- **Stage 6:** Tab to the checkbox, Space toggles (no save); Ctrl+Z still undoes the document; H selects Hand; focus stays; the setting survives selection changes and resets on reload; typed W pins the left edge, ↑ +1, Shift+↑ +5 with the toggle on.
- **Stage 7 in the styled app** (locks applied by real clicks on the inspector's Lock): one `[3, 2]` border = the union of the rendered nodes (±0.75 px), no outlines or handles, not listening; mixed locked drag — the rect moves, the locked ellipse stays, the border is the displayed union (not the translated original), one save; padlocks constant in size, inset and absolute scale across zooms of +10 and −16 notches; pass-through on a locked rect (`getIntersection` is the rect, same cursor, a click selects it, Hand pans); a spread selection across the gutter, recto padlock at its node; R hides the border (selection kept, padlocks shown), H and V show it. Styled screenshots in all three browsers.
- **Persistence:** undo/redo PUTs carry resized → original → resized on revisions 1, 2, 3; reload through create-if-absent shows the saved geometry and the next save is based on revision 2; **conflict during an active resize** — an earlier save held by the mock, a HUMAN edit, the next resize made active, then the held save answered 409 → read-only banner, the preview gone (live = current document), the continued drag and release do nothing, no handles, keys edit nothing, no further PUT; 423 → the window message, nothing more saved.
- **§8.5 against local mocks** (`support/write-budget.ts`, `write-journal.ts`, `ownership-registry.ts`, `write-gate.ts`; harness-only, unit-tested): INJECTED 10 concurrent writes with A = 3 → exactly 3 admitted (load + 2), attempted = admitted + blocked = request events; exhaustion stops the action at its next await; retries after a 500 charged twice (unknown, committed); a fresh cleanup context with its own C deletes exactly the registered id; a cleanup that exhausts C → recovery pending and the unfinished journal blocks the next run; late creation committed before the load, between load and fence, and after the fence (rejected 409); late update; fence forced to fail (500, or C too small) → recovery pending; HUMAN h1 at the cleanup load and through the marker's two saves, unchanged and never registered; a late creation beside a HUMAN p1 edit and h2 → owned cleaned, the edit and h2 kept; p1 in every PUT body and never registered; ambiguous attribution (a duplicate with two selected; a create gesture under Select) stops with a report and the new ids never reach the mock; an undeclared Ctrl+D is aborted unforwarded by the guard; an owned element changed by someone else is not deleted (recovery pending). Every held mock write is drained before final assertions.
- **Negative controls** (a scratch clone, Chromium unless stated): **G1** saved width +0.01 → 13 / 39 fail (left-moving anchors, spread/margin/gutter, all six ratio cases; right-moving anchors pass because the pill formats the same payload and 0.01 is inside their 0.5 mm pointer tolerance); **G2** page offset not removed → the recto test fails; **G3** `restoreLiveNode` removed → exactly the two before-paint Escape cases fail (after-preview cases restore through props); **B1** no cap → 6 / 21 fail; **B2** guard off → the undeclared test fails; **B3** ownership from bodies → 9 / 21 fail; **B4** no consistency check → the someone-else test fails; plus R1, I1 and I2 above.

**Performance (§8.4), fresh clone, solo, two runs — SUPERSEDED (§6.14): the latency below is the reviewed newest-mark metric.** Instrumentation as above; the end is the start of the next frame after the React commit — not handler time, not a paint timestamp. 120 REAL moves paced over 2 s, all delivered; a warm-up sweep first.

| | Chromium 151 | Firefox 153 | WebKit 26.5 |
|---|---|---|---|
| Plan metric (latest move → frame): median / p95 / max | 0.6–0.7 / 1.1 / 16.8–17.5 ms | 13–15 / 20–23 / 22–26 ms | 12–14 / 22–62 / 22–62 ms |
| Samples | 114–118 | 98–99 | 12 |
| Frames per second during the sweep | 54–58 | 42–48 | ~6 |
| Oldest unserved move → frame: median / p95 | 0.6–0.7 / 1.1–17 ms | 14–17 / 34 ms | 87–98 / 101–137 ms |
| Existing object drag vs resize, frames/s (same pacing) | 60 / 60.5 | 42–47 / 49–50 | 5.6 / 5.5–5.7 |
| Rendering | SwiftShader (headless shell), DPR 1 | no WebGL reported, DPR 1 | DPR 2 |

- **Gate:** Chromium and Firefox medians ≤ 18.2 ms — **pass**. Firefox timings are 1 ms-coarsened.
- **WebKit:** the plan's metric can look small when frames are rare, so the supplementary rows are reported: the VM's WebKit draws any canvas gesture at ~6 frames/s — the existing Slice C drag included — while idle rAF runs at ~60 and a hover at ~115. Not resize-specific; **no focused fix warranted. Native-Mac remeasurement: NOT EXECUTED** (needed before any conclusion, per §8.4).
- Chromium's headless shell produces frames on demand; its sub-millisecond numbers are scheduling, not a vsync-bound frame.

**Findings for review (reported; no product change made for them).**
1. **Cursor after release (cosmetic; all three browsers).** After a resize released away from the anchor, Konva's inner element keeps the anchor cursor — and it is the visible cursor — until the first pointer move, which delivers the anchor's `mouseout` and clears it (Konva fires no mouseover/out while transforming). §4.7 describes the clear as happening when the pointer leaves the anchor. A fix would clear the inner cursor at the session's end when the pointer is not over an anchor; not authorized in 8A.
2. **§8.5 "clean" rule (plan question).** "Clean only if every cleanup write is committed" conflicts with §8.5's own "a 409 before the fence: reload, re-plan": a late commit landing between the load and the fence makes the first fence attempt 409, cleanup re-plans, deletes the owned id with a committed fence and verifies — and the literal rule still reports recovery pending. Implemented literally and pinned by a test. Proposal for Codex and Ben: a pre-fence 409 is a known non-commit and should not block "clean"; unknown or blocked cleanup writes should.
3. **`setOffline` is not the barrier (protocol, for 8B).** In the harness, with the route handler in the request path, `context.setOffline(true)` alone did not stop the editor's keepalive PUT in Chromium (3 / 3) or Firefox (2 / 2); WebKit blocked it (0 / 2). The barrier that holds is §8.5 step 1 — closing the phase first — asserted: with the phase closed, online or offline, the mock receives nothing. For 8B (`route.continue()` to the real network) the offline behaviour is unverified; the phase must close first.
4. **Plan wording:** the editor's keepalive flush is on `beforeunload` (`use-autosave.ts`), not `pagehide`; delivery is best effort (Firefox and WebKit each sent nothing in 1 of 3 online tries).
5. **Harness facts, not product defects:** Playwright's Firefox delivers no `pointerup`/`mouseup` for a release outside the browser viewport (Chromium and WebKit do), so off-viewport release is not covered in Firefox; a synthetic keydown dispatched *at* `window` reaches the shell's bubble listener before the session's capture listener, which real key events (targeting an element) never do — the synthetic Escape tests dispatch on the focused element.

**Other implementation notes.** Specs live in `test/e2e-harness/`, not `test/e2e/`, so the existing Playwright config cannot pick them up; the plan's single `editor-resize-harness.spec.ts` is split into `harness-smoke`, `matrix-*` and `perf-resize` specs. ESLint ignores `.next-harness/**` (as it ignores `.next/**`); harness files use the repo's file-level `no-explicit-any` disable for Konva's untyped globals. The helper unit tests run in the normal Vitest suite (pure Node); no harness execution was added to CI.

**Not executed / limits:** hosted CI on `b3baf08` (no push access; Ben pushes); Node 24 locally (Node 22.23.4 here; CI uses Node 24); the native-Mac WebKit remeasurement; real OS focus loss, touch, trackpad, screen readers; a release outside the window in Firefox; the deployed app; any production access, write, acceptance, cleanup or recovery run (stage 8B). The harness's own browser versions are older than Codex's Chromium 157.

**Checkpoint.** Codex reviews stage 8A; stage 8B needs Ben's acceptance, his separate authorization and Q1 and Q6.

### 6.14 Stage 8A corrections (2026-11-19; awaiting Codex's review — stage 8A NOT accepted)

Authorized by Ben (§0.23) after Codex's review (§0.22). Review baseline `b3baf08` / `d35dc96`. Commits (all on `d35dc96`, test and harness code only except where stated):

| Commit | Content |
|---|---|
| `ffa85d3` | Main corrections: write gate (P2 #1), timing recorder and perf rewrite (P2 #2), verifier (P2 #3), per-run evidence runner and proxy facts (P3/Fix 4), regression tests |
| `e5aa3be` | Test-side: wait until Konva has drawn the anchor before pressing it (WebKit race found during verification) |
| `5eab0f5` | Test-side: the perf baseline "resize" now really resizes (waits for the earlier save; asserts the anchor hit and a saved new size) |
| `8f509a0` | Test-side: `settledPill()` — read the size pill only once it is stable across two double-rAFs |
| `3773002` | Test-side: `click()` waits for the committed selection — **verified code head** |

Product code touched: `SpreadStage.tsx` and `SelectionTransformer.tsx` (harness-only branches calling the new `components/editor/resize-timing.ts`; dead code when the flag is off — default build shared JS **0 B** change, island chunk **+6 B**).

**P2 #1 — shutdown vs. creation attribution (`write-gate.ts`).**
- Order kept: intent → attribution → registration → forwarding. While a declared creation is pending, every new save is held.
- `endPhase` closes admission first (`budget.close()`), then waits for the pending creation to settle, bounded (`attributionMs`, default 5 s). If it has not settled it is cancelled (`cancelled-at-shutdown`). Only then: in-flight writes settle → unknown; the gate is marked torn down; offline; close. It returns `creation: 'none' | 'resolved-in-window' | 'cancelled'`.
- `declaredCreate` races every await (before read, gesture, observation loop) against a cancel signal and an overall deadline (default 15 s → `timeout`). A thrown gesture → `gesture-failed`. Registration and the release of held saves happen in one synchronous block that first re-checks `cancelled`, `torndown` and that this creation is still current — so a stale continuation can never register, forward or return success.
- On any failure the held saves are aborted **unforwarded**, each recorded once as `not-forwarded`; the stop report is `creation-failed` with the reason and the aborted sequence numbers. A creation requested after admission closes is refused (`phase-closed`, no intent recorded). Atomic caps and exactly-once outcomes are unchanged; the unattributed-id guard still runs as an extra check.
- Tests: `support/write-gate.test.ts` (11 helper regressions: shutdown while the gesture is paused, during the before and after observations; thrown gesture; timeout; cap exhaustion while pending; held saves with only existing ids and with new ids; a continuation resuming after shutdown; attribution succeeding inside the window; creation after close). **On `b3baf08`: 9 fail, 2 pass. On the fix: 11 pass.** Plus two real-harness race tests in `editor-write-budget.harness.spec.ts` (paused gesture cancelled: 0 PUTs, journal `not-forwarded`, registry empty; attribution inside the window: registered before the PUT, PUT 200, order checked by high-resolution timestamps), green in all three browsers.
- Codex's `repro-gate.cjs`, before → after: one write forwarded and `new` registered after close → **0 forwarded, journal `not-forwarded`, creation rejected `cancelled-at-shutdown`, nothing registered**.

**P2 #2 — performance instrumentation (`resize-timing.ts`, `perf-resize.spec.ts`).**
- Definitions. A *move* is one `anchorDragBoundFunc` call. A *commit* is a React layout effect for a new bounded preview; it **claims every move not yet claimed** (coalescing rule: all pending moves go to the next commit) and schedules its own rAF. *Latency* of a sample = that rAF callback's time − the **oldest** move it claimed. A later move can never replace an earlier start. *Update cadence* = commits per second of the sweep. *Frame-callback cadence* = distinct rAF callback frames per second. A rAF callback is **not** proof of paint. *Lifecycle (corrected 2026-11-23, Codex's fresh-review P3; the code is unchanged, this sentence was wrong):* `end()` (preview cleared: release or cancel) **closes the gesture** and counts any moves still unclaimed as `unservedAtEnd`; callbacks already scheduled by that gesture's commits **may still finish into their own samples** (each callback is bound to the sample object it was scheduled for, so a late callback can never write into another gesture's samples); the next move starts a new gesture. `teardown()` (stage unmount) and `reset()` **cancel** every pending callback (those samples are marked `cancelled`, and a callback that fires anyway changes nothing); `reset()` also clears all samples and counters. The performance spec calls `reset()` **explicitly before each sweep** — reset is not automatic per gesture. Harness-only (`window.__baxterResizeTiming`), absent from default output (verifier markers).
- Tests: `test/editor/slice-d-resize-timing.test.ts` (7, fake clock): Codex's 0/100/101 ms case → **101 ms** (old algorithm: 1 ms); coalesced moves; several commits before one frame; moves with no new preview; cancellation, unmount and next gesture; a delayed-frame negative control (≥ 79 ms; old algorithm ≤ 15).
- Re-run: 120 real paced mouse moves over ~2 s, 30-element reference document, two solo runs per browser, Linux VM (2 vCPU Xeon 2.1 GHz, 8 GB), Playwright 1.62.1. Rendering: Chromium headless shell on SwiftShader/ANGLE-Vulkan, dpr 1; Firefox no WebGL reported, dpr 1; WebKit software, dpr 2.

| | Chromium 151 | Firefox 153 | WebKit 26.5 (VM) |
|---|---|---|---|
| Moves delivered / commits / coalesced commits | 120 / 120 / 0 | 120 / 105–106 / 14–15 | 120 / 111–119 / 1–5 |
| Latency p50 / p95 / max (ms) | 17.3 / 17.8–18.0 / 18.2–20.3 | 32–39 / 49–51 / 62–63 | 61–77 / 99–126 / 140–159 |
| move→commit / commit→callback p50 (ms) | 6.6–7.2 / 10.1–10.6 | 17–20 / 16–18 | 1–2 / 59–74 |
| Update cadence (/s) | 59.0–59.5 | 44.2–50.4 | 56.0–57.7 |
| Frame-callback cadence (/s) | 58.5–59.0 | 44.0–50.0 | 5.5–5.7 |
| §8.4 gate (median ≤ 18.2 ms) | **pass** | **fail** | fail (not gated) |
| Negative control (70 ms busy rAF) p50 | 147 ms | 175 ms | 120–139 ms |
| Existing object drag, rAF/s (context) | 60.2–60.8 | 43.9–45.6 | 6.1–6.6 |

- The suite asserts the §8.4 gate for Chromium and Firefox, so **both perf runs exit FAILED (8 of 9 tests pass; the Firefox gate fails)**. The reviewed `b3baf08` figures (Firefox passing) came from the flawed newest-mark metric.
- **§8.4 vs AC-18 (not reconciled — Ben's decision, Q8).** They are not equivalent: a median latency ≤ 18.2 ms does not imply ≥ 55 updates or frames per second, and vice versa (WebKit here: 56–58 updates/s but 5.6 frame callbacks/s). Firefox in this VM fails both readings. The existing Slice C object drag in the same Firefox also runs 44–46 rAF/s, so the shortfall is not resize-specific. Neither requirement is weakened here.
- **Native-Mac WebKit remeasurement — EXECUTED by Ben, 2026-11-23T04:27Z** (run `2026-11-23T04-27-24-952Z-perf-mac`; fresh clone at `3773002`, tree `bacf6fba…`, clean; harness BUILD_ID `BayZalF5CDxpSu5c4KGBL`; Apple M2 Pro ×12, 16 GB, darwin 27.2.0 arm64, Node 22.22.3, Playwright 1.62.1, WebKit 26.5 headless, dpr 2, Apple GPU): 3/3 passed, exit 0. 120/120 moves in 2002 ms, 120 commits, 0 coalesced, 0 unserved. **Latency p50 / p95 / max 5 / 6 / 16 ms** (move→commit 1 ms, commit→callback 4 ms). **Update cadence 60.5/s; frame-callback cadence 59.5/s** (interval p50 17 ms). §8.4 gate: pass; both AC-18 readings ≥ 55. Negative control (70 ms busy rAF): p50 142 ms, 7.1/s — detected. Baseline rAF/s: idle 61, hover 60.8, object drag 60.4, resize 60.7. So the VM's ~5.6 frame callbacks/s is the VM's software rendering, not the resize. Chromium and Firefox were not installed on that Mac and were not run there.

**P2 #3 — verifier (`scripts/e2e-harness-verify.mjs`)** — *incomplete: Codex's fresh review (§0.24) found falsy-JSON and incomplete-artifact bypasses; corrected in §6.15.* A build is valid only with a `BUILD_ID`, readable and well-formed manifests (build, app-build, app-paths, pages, routes, prerender, required-server-files), every listed file present, the server files present and the expected app routes (`/`, `/sign-in`, `/studio/editor/[id]`, `/api/editor/[id]`). Missing or unreadable artifacts are errors; an invalid build or baseline is never OK. Route equality, marker exclusion and the harness positive check are kept. 20 tests in `support/verify-build.test.ts` (one `chmod 000` case skipped as root; an EISDIR unreadable case runs instead). Codex's commands, before → after: empty directory `ok: true, filesScanned: 0` (exit 0) → **`VERDICT FAIL (12 errors)`, exit 1**; with an empty baseline → **FAIL (24 errors)**.

**P3 / Fix 4 — evidence.** `scripts/e2e-harness-run.mjs <label>` gives each run its own `harness-artifacts/runs/<UTC>-<label>/` with `manifest.json` (exact command, commit, tree, dirty flag, harness build id, Node, Playwright and launched browser versions, platform, CPU, memory, start/end, status, exit code, test summary), `output.log`, `results.json`, perf JSON and screenshots from that same invocation. A busy port or missing build is recorded as `failed-precondition`. Failed attempts are kept and labelled (`superseded-<sha>/`). `build-env.json` records only facts about the proxy (present, scheme, loopback host, no userinfo); the build refuses a proxy URL with userinfo or that is not a URL. **Proxy variables are not inherently credential-free**; what the sanitized build allows is now enforced and recorded. The unload wording is corrected to `beforeunload`. Not changed, as instructed: the post-release cursor item, and the "clean after pre-fence 409" rule (Codex's amendment recorded as Q9).

**Test-side races found during verification (WebKit) and fixed** (each failing attempt preserved as superseded evidence): anchor not yet drawn when pressed (`e5aa3be`); the baseline comparison computed the anchor from a stale stored box — it never resized, so the `b3baf08` baseline "resize" figures were not a resize (`5eab0f5`); stale pill read (`8f509a0`); selection not yet committed when the anchor press began (`3773002`). Stress after the last fix: 80/80 and 80/80 (an earlier 79/80 had one uncaptured failure). Four WebKit workers on 2 vCPUs time out from starvation; that configuration was set aside as too heavy, not counted as a pass.

**Verification of `3773002` from a fresh clone (fresh `npm ci`, no `.env*`, no production credentials).**
- typecheck, test typecheck, lint: pass. Vitest: 49 files, **789 passed, 1 skipped** (the root `chmod` case).
- Default build with the flag absent and `=0`, and the baseline (`d35dc96`'s accepted build path): budget **+986 B of +1024 B** (unchanged, 38 B headroom); shared JS 351,301 B, **0 B** change; island chunk +6 B; no allowance change.
- Verifier: default and `=0` vs the baseline → OK (valid, 0 markers, identical routes); baseline valid; the harness build OK as harness and FAIL as default; empty inputs FAIL.
- Default server: every fixture URL and traversal attempt → 404; all 9 checked pages equal the baseline with hashes masked.
- Harness (BUILD_ID `tSORLUSX4n3AWD4iRlaQf`), three batches × three browsers: **297/297** (99 tests × 3). Canary contacts 0 and `connect()` to non-loopback 0 everywhere; the positive control (a dummy cookie) produced a canary contact and a traced connect.
- Negative controls, all detected: B1–B6 gate breakages, T1 (later move resets the start, 6/7 fail), V1 (verdict ignores validation, 14/20 fail), I1/I2 interception, R1 route leak (exit 1), G1/G3.
- **Hosted CI: green on `fa47f72`** (pushed by Ben 2026-11-23; run 45111830113, push event: npm ci, typecheck, test typecheck, lint, test, build, budget all success; Vercel Preview Comments success). `fa47f72`'s code tree equals `3773002`'s (docs only). Logs, and so the CI test count and Node version, were not read (they need authentication).
- **Native-Mac WebKit: executed** (above).

**Stage 8A acceptance stays pending** until Codex's review of these corrections and Ben's Q8 decision (hosted CI and the native-Mac WebKit measurement are now done).

### 6.15 Stage 8A verifier corrections (2026-11-23; awaiting Codex's review — stage 8A NOT accepted)

Authorized by Ben (§0.25) after Codex's fresh review (§0.24). One code commit on `5f159ca`: **`43b5061`** (tree `cd599fa1…`), changing only `apps/web/scripts/e2e-harness-verify.mjs` and `apps/web/test/e2e-harness/support/verify-build.test.ts`. The timing recorder, the write gate and all product code are unchanged.

**What a valid build now means** (rules taken from this app's real Next 15.5 output and checked against real default, `=0`, harness and baseline builds):
- Each artifact is read with distinct errors: missing, not a regular file (a directory substituted for a file), unreadable, malformed JSON, or parsed but invalid. Every path must stay inside the build directory.
- Every required manifest — build, app-build, app-path-routes, server/app-paths, **server/pages**, **server/middleware**, routes, prerender, required-server-files — must parse to an **object** of the expected shape. `null`, `false`, `0`, `""`, arrays and wrongly typed fields fail, and they are checked before any field is used for paths, iteration or `.map()`. A falsy but well-typed field, such as `version: 0`, is accepted.
- Every referenced file must be a readable regular file:
  - client chunks (build-manifest `rootMainFiles`, `polyfillFiles`, `lowPriorityFiles`, `pages`; app-build-manifest `pages`);
  - server pages (`server/pages-manifest.json`, including `/_app`, `/_error`, `/_document`, `404.html`);
  - each server entry with its `_client-reference-manifest.js` and `.js.nft.json`;
  - **every entry in required-server-files `files`**, which must be under `config.distDir` and must list the core manifests.
- Route entries, server entries and client build entries must correspond. A page built through an extra page extension is keyed by its source name: in the real harness build, `…/e2e-harness/[fixture]/page` is built as `…/page.harness`.
- Each expected route (`/`, `/sign-in`, `/studio/editor/[id]`, `/api/editor/[id]`) must be named, have its server entry and files, have its client build entry, and appear in routes-manifest.
- The verifier never throws: an unexpected exception is a failure report, and the CLI exits 1 with `VERDICT FAIL (n error(s))`. Baselines get identical validation. Marker exclusion, route comparison and the harness positive control are unchanged.

**Tests:** `verify-build.test.ts`, rewritten around a fixture that mirrors the real build: 163 tests + 1 skipped as root. They cover:
- top-level `null`/`false`/`0`/`""`/`"text"`/`[]` for each of the 9 manifests;
- 38 wrongly typed fields;
- each core artifact missing, and replaced by a directory;
- 12 referenced files deleted with their entries kept, and replaced by directories;
- required-server-files entries missing, a directory, outside the dist dir, escaping, or omitting a core manifest;
- omitted entries: server, client and route-name, the routes-manifest entry, and a non-expected route;
- Codex's six cases;
- invalid baselines; leaks; route diff; the harness control;
- CLI exit codes with no stack trace.

Every invalid case is asserted as candidate **and** as baseline, with its specific error.

**Before → after:**
- **Codex's `verifier-repro.mjs`, unmodified fixture** (only its import made configurable):
  - `3773002`: 6/6 `ok: true` — identical to his log.
  - Fix: 6/6 `ok: false`. His fixture itself is now also incomplete: it has no pages or middleware manifest, no polyfill or low-priority files, and no client-reference or trace files.
- **Codex's six cases applied to a copy of a real default build** (`codex-cases-on-real-build.mjs`, run on the 2026-11-19 build and on this verification's build):
  - `3773002` certifies all six as the candidate.
  - The fix rejects each, as candidate and as baseline, with only its targeted error: `build-manifest.json: expected a JSON object, got null`; `… got boolean`; `server/app-paths-manifest.json … null`; `routes-manifest.json … null`; `missing required-server-files.json → server/missing.js`; `route entry /(editor)/studio/editor/[id]/page … has no server/app-paths-manifest.json entry` together with `expected application route /studio/editor/[id]: no server entry …`. The unmodified real build passes under both verifiers.
- **New tests on the old verifier:**
  - 146 of 164 fail (strict: error text included).
  - With a verdict-only variant (ok/valid asserted, error text ignored), **93 cases are wrongly certified** by `3773002`; all 163 pass on the fix.

**Timing documentation (P3):** §6.14's lifecycle sentence and §8.4's obsolete mark/measure description are corrected. The code was not changed.

**Verification of `43b5061`** — fresh clone, fresh `npm ci`, Node 22.23.4, no `.env*` apart from `.env.example`, no production credentials:
- typecheck, test typecheck, lint: pass. Vitest: **49 files, 933 passed, 1 skipped** (the root `chmod` case).
- Builds: baseline `b596b92` (BUILD_ID `GA6U1BIa5qM4o20lSHINy`); default with the flag absent (`5eM-Hw2nt0aGWC3AAsFSF`); `=0` (`D6-rpbh7r9GcdJhr-1R7A`).
  - Budget **+986 B of +1024 B** (PASS, allowance unchanged).
  - Shared JS 351,301 B, 0 B change.
  - Island chunk 58,957 → 58,963 B, as before.
- **Verifier on real outputs:** default and `=0` against the baseline → `VERDICT OK`; the baseline alone → OK. The harness build (`u3JxLNT58ugaLtmzeGDzj`) → OK in harness mode and FAIL in default mode.
- **Invalid real-build copies → exit 1, `VERDICT FAIL`, empty stderr**, as candidate and as baseline: `null` build manifest; `false` app-build manifest; pages manifest removed; a root chunk replaced by a directory. Empty directories → FAIL (14 / 28 errors).
- Default server: fixture URLs and traversal → 404; 9 page bodies equal the baseline with hashes masked.
- **Functional browser matrix on the final harness build**, through `e2e-harness-run.mjs` with run manifests at commit `43b5061`, tree `cd599fa1`, clean: batch A 159/159, B 69/69, C 69/69 = **297/297** (99 tests × Chromium 151, Firefox 153, WebKit 26.5). Canary contacts 0; non-loopback `connect()` 0; batch C has 6 SIGPIPE lines, as before. The isolation positive control was not rerun; the harness and isolation code is unchanged, and the 2026-11-19 positive-control evidence stands.
- **Performance: not rerun.** The existing evidence keeps its original identities: VM runs at `3773002` (BUILD_ID `tSORLUSX4n3AWD4iRlaQf`) and native-Mac WebKit at `3773002` (`BayZalF5CDxpSu5c4KGBL`). Firefox in the VM still fails the existing gate; native Chromium and Firefox are not measured. **Q8 stays open.**
- **Hosted CI:** green on `734156c` (code-equivalent to `43b5061`): [run 45117205447](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/45117205447), confirmed by Codex through status and logs (934 tests).
- **Incomplete — corrected in §6.16:** middleware-manifest entries and their files were not validated (Codex, §0.26).

### 6.16 Stage 8A middleware-verifier correction (2026-11-23; awaiting Codex's review — stage 8A NOT accepted)

Authorized by Ben (§0.27) after Codex's review (§0.26). One code commit on `734156c`: **`761e11b`** (tree `133bece5…`), which changes only `apps/web/scripts/e2e-harness-verify.mjs` and its test. No change to product code, middleware, the recorder, the write gate or performance policy.

**Validation added** (shape taken from this app's real Next 15.5 output: `middleware["/"] = { files: ["server/edge-runtime-webpack.js", "server/middleware.js"], name, page: "/", matchers: [{ regexp, originalSource }], wasm: [], assets: [], env }`, `functions: {}`, `sortedMiddleware: ["/"]`):
- **Entry shapes.** Inside the manifest schema, before any field is used, each `middleware` and `functions` entry must be an object with:
  - `files`: a non-empty list of file paths;
  - `name`: a string;
  - `page`: equal to its key;
  - `matchers`: a list of `{ regexp }`;
  - `wasm` and `assets`: lists of `{ name, filePath }`;
  - `env`: an object.
- **sortedMiddleware** and the middleware entries must correspond in both directions.
- **Declared files.** Every declared file, and every wasm and asset `filePath`, must be a readable regular file inside the build. The checks use the existing artifact reader, so the errors are the same kinds: missing, not a regular file, unreadable, path escapes the build directory, invalid path.
- **Empty maps** (`middleware: {}`, `functions: {}`, `sortedMiddleware: []`) remain valid.
- **Baselines** get the same rules.

**Tests.** The fixture now has active middleware as in the real build, with empty maps kept as a passing case. 36 new tests (35 run; the mode-000 one is skipped as root), 198 passed + 2 skipped in total:
- a valid active-middleware build, and empty maps;
- each executable missing, and replaced by a directory;
- a mode-000 executable (skipped as root);
- 26 malformed entry, field and file-list cases: `null`, `false`, `0`, `""` and `[]` entries; `files` `null`, `false`, `[]`, a string, `[0]`, `[""]` or absent; a bad `name`, `page`, `matchers`, `wasm`, `assets` or `env`; sortedMiddleware with an absent entry, a missing entry or `[null]`; malformed function entries;
- escaping and absolute paths;
- missing wasm and asset files;
- a valid and a missing-file edge function;
- the CLI giving exit 1 with empty stderr.

Every invalid input is asserted as candidate and as baseline, with its specific error.

**Before → after:**
- **Codex's `middleware-repro.mjs`.** Only the import and source path were made configurable. Run on real default builds from the previous verification (`5eM-Hw2nt0aGWC3AAsFSF`) and from this one (`AJ38FitnXGFXFNcHtSLDp`):
  - `43b5061`: the pristine copy passes. Deleting `server/middleware.js`, then the edge runtime, passes as candidate and as baseline, identical to Codex's log.
  - `761e11b`: the pristine copy passes. Each deletion fails as candidate and as baseline with `missing server/middleware-manifest.json middleware["/"] → server/middleware.js` (and `→ server/edge-runtime-webpack.js`).
- **`middleware-cases-on-real-build.mjs`.** Each case runs on a fresh copy of the real build, alongside a pristine copy as the passing control:
  - the control passes under both verifiers;
  - eight cases, each certified by `43b5061` as candidate and as baseline, are rejected by `761e11b` both ways with their own error: middleware only deleted; edge runtime only deleted; a directory in place of the executable; a `null` entry; `files: false`; an escaping file; sortedMiddleware naming an absent entry; a function entry with a missing file.
- **New tests on the old verifier:** 33 of the 35 new tests that run fail. The two that pass are the valid-build control and `sortedMiddleware [null]`, which the old schema already rejected. All 165 earlier tests, including Codex's six cases, pass on both verifiers. The verdict-only variant gives the same 33.

**Verification of `761e11b`** (fresh clone, fresh `npm ci`, Node 22.23.4, no `.env*` apart from `.env.example`, no production credentials):
- typecheck, test typecheck and lint pass. Vitest: **49 files, 968 passed, 2 skipped** (the two `chmod` cases, skipped as root).
- **Builds**, each with build exit 0 and budget exit 0 (`builds.txt` now records the real build and budget exit codes; the earlier summary's `budget-exit` field recorded an unrelated command):
  - baseline `b596b92` (`XbRU1Lo9Ic5PXzfiXQFiv`);
  - default with the flag absent (`AJ38FitnXGFXFNcHtSLDp`);
  - `=0` (`anJ7xu9prIO5yuHQC-ccm`);
  - harness build (`LEpxJN1WIZDjuS0cHx3i4`).

  Budget PASS **+986 B of +1024 B** on all three default-type builds; the allowance is unchanged.
- **Verifier on real outputs:**
  - default and `=0` against the baseline → `VERDICT OK`; the baseline alone → OK;
  - harness build → OK in harness mode, FAIL in default mode;
  - empty inputs → FAIL.
- **Real-copy CLI failures** (exit 1, `VERDICT FAIL`, empty stderr), each as candidate and as baseline: the earlier four (`null` build manifest, `false` app-build manifest, pages manifest removed, a directory in place of a chunk) plus **middleware executable removed, edge runtime removed, and `middleware["/"] = null`**.
- **Codex's six earlier cases** on this build: the pristine copy passes; all six fail under `43b5061` and under `761e11b`.
- Default server: fixture URLs and traversal → 404; page bodies equal the baseline with hashes masked.
- **Functional browser matrix on the final harness build:** run through `e2e-harness-run.mjs`, with run manifests at commit `761e11b`, tree `133bece5`, clean, BUILD_ID `LEpxJN1WIZDjuS0cHx3i4`, in Chromium 151, Firefox 153 and WebKit 26.5.
  - **First batch A: 158/159 — FAILED.** One WebKit test, `matrix-grandfather` "inspector on the 2.5 mm width…", timed out waiting for the W field. The click on the shape never produced a selection: the inspector still showed "Page" after 90 s. My real-build reproduction scripts were running at the same time as this batch.
  - Batch B 69/69 and batch C 69/69.
  - **Batch A rerun alone: 159/159.** So the latest full set is 159 + 69 + 69 = 297/297, but **only after a rerun**. The failed run is preserved.
  - **Focused stress of that test**, WebKit, 4 workers, no other load: **39/40 — one failure** with the same symptom.
  - A further 60/60 ran with an uncommitted diagnostic probe in `click()`; the run is labelled `…UNCOMMITTED-PROBE` and its manifest records the dirty file. No failure occurred, so the cause was not captured.
  - The app and test code this test runs are identical to `43b5061` and `3773002` (`761e11b` changes only the verifier and its test). *Corrected 2026-11-23 after Codex's review (P3):* **intermittent WebKit selection failure; root cause unconfirmed.** `761e11b` does not touch the app or the harness interaction code, so it did not introduce this. The evidence does not establish the cause, rule out product behaviour, or give a stable failure rate: it mixes a loaded full run (1 of 159), a 4-worker stress (1 of 40) and a modified diagnostic run (60/60, not verification of the unmodified commit). At the time, the harness `click()` waited ≤ 3 s for the selection and then continued silently. Followed up in §6.17.
  - Canary contacts 0 and non-loopback `connect()` 0 in every batch.
- **Performance: not rerun.** The existing evidence keeps its original identities (`3773002`). **Q8 is open.**
- **Hosted CI:** pending Ben's push (see the delivery).

### 6.17 Stage 8A harness click reliability (2026-11-23/24; awaiting Codex's review — stage 8A NOT accepted)

Agreed by Ben (§0.29) after Codex's review (§0.28). Test code only, in `apps/web/test/e2e-harness/harness.ts` and the new `harness-click.spec.ts`. No product, verifier, recorder, write-gate or performance change.

**1 · The helper fails clearly — `4176c6c`** (tree `27427412…`).
- `Editor.click()` now throws `ClickSelectionError` at its 3 s deadline instead of continuing. The error carries:
  - the expected and actual selection;
  - the click point;
  - Konva's hit test at the point before the click and at the deadline;
  - the element at the point;
  - the node rect and whether it is listening;
  - the DOM pointer and mouse events, and the Konva pointer and click events, the click produced.
- Observers are test-side only: capture-phase window listeners and a namespaced stage listener. They never stop or alter an event.
- The click is never retried.
- Regressions: a plain click and a Shift-click covered by a test-only overlay each fail in under 10 s with the diagnostics, exactly one mousedown and the right Shift state. A control click selects.

**2 · Investigation with the committed diagnostics, at `4176c6c`.** Focused runs of the earlier failing test (`matrix-grandfather` › "inspector on the 2.5 mm width…", WebKit):

| Run | Result | Note |
|---|---|---|
| 4 workers × 100 | 100/100 | — |
| 1 worker × 60 | 46 passed before interruption | Interrupted by a cloud-environment restart. Its manifest shows two uncommitted documentation files and status `running`, so it is not counted. |
| 1 worker × 60, rerun | 60/60 | — |
| 4 workers × 100, two CPU-burning processes alongside | 100/100 | — |

No failure was reproduced in those 306 runs.

The **full matrix at `4176c6c`** then captured a missed selection in a different WebKit test.
- Batch A was 158/159. The failure was in `matrix-anchors` › "bottom-center…"; batches B, C and D (the new spec) passed.
- The diagnostics show the click point inside the node's rect.
- **`hitBefore: null`:** Konva's hit test at that point returned no shape when the click was made.
- The DOM `pointerdown → click` reached the canvas, and Konva dispatched them to the **Stage**, an empty-canvas click, so nothing was selected.
- 3 s later, `hitNow` returned the node.
- **Demonstrated cause, for this failure:** the click was made while the node's hit region was not yet drawn. Konva draws a layer's scene and hit regions together on its next animation frame. The helper aimed from the node's model geometry, not from what was drawn. This is the same class of wait already handled for anchors (`anchorDrawn`, `e5aa3be`).
- Whether the earlier inspector failures had the same cause is **unconfirmed**: they were not captured with diagnostics, though their symptom (no selection, inspector showing "Page") matches.
- Product behaviour is not implicated by this capture: a click where nothing is drawn selecting nothing is correct. This is an inference from the hit test, not a recording of the canvas pixels.

**3 · The fix for the demonstrated cause — `24f8bf4`** (tree `0b9ad8f1…`).
- `click()` first waits (≤ 3 s) until Konva's hit test at the click point returns the node, then makes its one click.
- If the node never becomes hittable, it throws `NodeNotHittableError` **without clicking**.
- This is a precondition wait, not a retry; the selection assertion is unchanged.
- Regressions reproduce the captured state deterministically by clearing the layer's hit canvas (test-only):
  - **with a redraw after 600 ms:** the helper presses only after the redraw (one mousedown, timestamp ≥ the redraw) and selects;
  - **with no redraw:** `NodeNotHittableError`, no pointer event, no selection.
- **On the previous helper (`4176c6c`), the first regression fails in all three browsers** with the same `ClickSelectionError` signature as the captured run (`hitBefore: null`).

**4 · Verification of `24f8bf4`.**
The paused session (2026-11-24) had run, at `24f8bf4` from a fresh clone (Node 22.23.4, BUILD_IDs: baseline `3IXwaG89lkpvkNl4LaZDe`, default `PjvFQAhn45xNiOz9X4cRj`, `=0` `33QNIyXcstYDjUGyjmt8L`, harness `AnqRiEcA3H0HQmNs-vubi`):
- typecheck, test typecheck and lint passed; Vitest 49 files, 968 passed + 2 skipped;
- budget **+986 B of +1024 B** on all three builds;
- the verifier was OK on real outputs and FAIL on invalid real copies (exit 1, empty stderr);
- browser batches A, B, C and D passed, and the inspector-test stress (WebKit × 100) passed.

Those runs' console logs are kept. Their run directories were lost with that session's workspace, so their manifests cannot be shown. The bottom-center stress was cut off at 54/100 by the pause.

**Resumed 2026-12-13 in a new cloud environment** (Node 22.23.5; Playwright 1.62.1 with Chromium 151.0.7922.34, Firefox 153.0, WebKit 26.5; 2 × Xeon 2.3 GHz, 8 GB). Fresh clone at `24f8bf4`, fresh `npm ci`, harness build `kTjQXDRoSgvzTm8Jgj0dm`. Every run went through `e2e-harness-run.mjs`, with a manifest at commit `24f8bf4`, clean unless marked:

| Run | Result |
|---|---|
| batch A | **159/159** |
| batch B | **68/69 — FAILED** (see 5) |
| batch C | 69/69 |
| batch D (`harness-click`) | 15/15 |
| stress, WebKit × 100: `matrix-anchors` bottom-center (the test that captured the cause) | **100/100** |
| stress, WebKit × 100: `matrix-grandfather` inspector (the earlier failing test) | **100/100** |
| batch B rerun | **68/69 — FAILED**, same test (see 5) |

Canary contacts 0 and non-loopback `connect()` 0 in every traced batch. **No click-selection failure occurred** in this verification.

**5 · A different intermittent WebKit failure, found in this verification — cause not confirmed; not fixed (outside the agreed scope).**
- **The test:** `matrix-persistence` › "conflict during an active resize: an earlier held save answers 409 mid-gesture → read-only, the resize cancels with zero trace…" failed in WebKit in **both** full batch B runs. It reads the node **60 ms** (a fixed wait) after the read-only banner appears, and found the node still at the preview size (59.5 × 42.09 instead of 40 × 30). The test dates from `b3baf08`. `4176c6c` and `24f8bf4` change only the click helper, which this test uses once at its start to select the rect; they touch neither the failing step, the app nor the cancellation code.
- **Alone, unmodified:** WebKit × 100 → **100/100**.
- **With an uncommitted probe** that polls the node every 20 ms for up to 5 s after the banner (labelled `…UNCOMMITTED-PROBE`; its manifest records the dirty file; not verification of the commit):
  - WebKit × 100 alone: in all 100 runs the node returned to the document geometry, 2–242 ms after the banner (median 10 ms; 7 runs over 60 ms).
  - One run failed a later line: the size pill still read "59.5 × 42.09 mm" just after the geometry had returned.
  - Inside full batch B, the WebKit run's first probe read returned only after 201 ms, already restored. Under that load a single read of the page takes about as long as the restore, so the restore time could not be measured more finely.
- **What this shows:** in every probed run the cancellation did take effect, sometimes later than the test's fixed 60 ms and the pill's display. It does **not** show what happened in the two failed runs, because they were not probed. It is consistent with a fixed-wait timing race in the test under load, but a slow cancel after a 409 is not ruled out.
- **Two decisions for Ben:**
  - whether a cancel appearing up to ~0.25 s after the read-only banner in the VM's WebKit is acceptable;
  - whether to authorize replacing the test's fixed 60 ms waits with a bounded wait for the restored geometry and cleared pill. That would keep the same assertions and add diagnostics on timeout.
- Until then, the functional matrix at `24f8bf4` is **not clean**: 296/297 in two consecutive full runs in this environment.
- *Added 2026-12-13:* both decided by Ben (§0.31) — observation up to ~250 ms is provisional and for tests only; a bounded 1 s state wait is authorized. Corrected in §6.18 (`6e0d18c`). Hosted CI for `073834c` passed (run 49073535018, §0.30).

### 6.18 Stage 8A WebKit conflict-test correction (2026-12-13; reviewed by Codex §0.32 — accepted with one P2, corrected in §6.19; stage 8A NOT accepted)

Authorized by Ben (§0.31) after Codex's review (§0.30). **Test code only**: `apps/web/test/e2e-harness/harness.ts` and `matrix-persistence.spec.ts`. No product, verifier, recorder, write-gate, performance, dependency or CI change. Commit **`6e0d18c`** (`6e0d18cdc13db2d83311935428aa1bfff1ba67a2`, tree `87c482b7…`), parent `073834c`.

**1 · The two original failures (recorded in §6.17 item 5).** Full batch B at `24f8bf4`, WebKit, 2026-12-13, runs `2026-12-13T05-13-09-736Z-batch-B` and `…05-39-39-106Z-batch-B-rerun`: both failed the geometry comparison at `matrix-persistence.spec.ts` line 81 — the node still at the preview 59.5 × 42.09 instead of 40 × 30, read once after a fixed 60 ms wait following the read-only banner. Both are kept in the evidence.

**2 · Observation time is not cancellation time.** What a test sees is when its own read of the page returned, not when the editor cancelled or when the browser painted. Under load one read of the page took about as long as the restore itself (§6.17). The browser-side timeline below narrows this, but it is still observation: geometry changes that touch no DOM node are seen only at the next animation frame (about 5–6 frames per second in this VM's WebKit), so the geometry times are upper bounds. Pill removal is seen by a DOM observer, at the end of the task that removed it.

**3 · The correction (`6e0d18c`).**
- **`Editor.waitForConflictRestore(id, expected, { deadlineMs = 1000, putsBefore })`** replaces the fixed 60 ms wait after the banner. Every 20 ms it takes one browser evaluation (`conflictSample`) returning, together: the node's geometry (x, y, width and height, or radii, and scaleX/scaleY), the size-pill text, the Transformer's node count (handles), the banner, the selection and `performance.now()`. It succeeds only when, in the same sample, the geometry equals the expected geometry exactly (same keys, `Object.is` on every value), the pill is absent and there are no handles. At 1 s it throws **`ConflictRestoreError`** with: deadline, elapsed time, expected geometry, the first and last samples (with browser timestamps and selection), the sample count, which conditions failed (geometry, pill, handles), the writes made after the 409, all PUTs, and the browser timeline. No retry; no other timeout changed.
- **`installConflictTimeline` / `conflictTimeline` / `summarizeConflictTimeline`** (diagnostics only, observing, never altering): a DOM mutation observer plus an animation-frame loop record each change of banner, pill, handles and geometry with browser timestamps, and the window `mousemove`/`mouseup` events with `isTrusted`.
- **The conflict test** keeps every earlier check (geometry equal to the pre-resize geometry, pill null, the drag continued and released doing nothing, handles 0, a later drag and keys ineffective, no PUT for 3.5 s, PUTs `[409]`, revision 2, the stored rect, `expectFenced`) and adds an explicit `handles === 0` after the wait. Its earlier 60 ms wait *before* the conflict (letting the preview render) is unchanged.
- **New: "IMMEDIATE REAL INPUT after the conflict…"** — active resize, preview changed (polled ≤ 3 s), 409; as soon as the banner is attached, one real `mouse.move` and `mouse.up`, without waiting. Then: eventual restore (same wait), geometry equal, a later drag plus ArrowRight and Delete ineffective, handles 0, no PUT for 3.5 s, PUTs `[409]`, revision 2, stored rect unchanged (x 20, 40 × 30), live geometry equal, `expectFenced`. It records whether the release reached the page before the first observed clean sample (`releasedBeforeCleanup`; the name says more than the timestamp can show, §0.34).
- **New: "IMMEDIATE SYNTHETIC INPUT after the conflict (deterministic, browser-side)"** — the same scenario, except that a DOM mutation observer, in the same task that inserts the banner, records the state and dispatches a window `mousemove` (buttons 1) and `mouseup`. It asserts the interval was really hit: at that moment the Transformer is still transforming and the pill still shown. Then the same post-conditions as the real-input test.
- **History is not observable from the harness**, and adding a seam would be a product change, so none was added. The reducer creates a history entry only together with a document change (`COMMIT`), so "document and stored revision unchanged" stands in for "no history entry". This is stated in the test.

**4 · Investigation (committed `6e0d18c`, WebKit, 4 workers, clean manifests; harness build `kTjQXDRoSgvzTm8Jgj0dm` — made from `24f8bf4`, whose application code is identical to `6e0d18c`; the commits differ only in test files).** Times are milliseconds after the banner appeared, from the browser timeline:

| Run | Result | Handles gone | Geometry restored (min / median / p95 / max) | Pill gone (median / max) | At the banner (all runs) |
|---|---|---|---|---|---|
| corrected conflict test × 100 | **100/100** | 0 ms in all 100 | 9 / 26 / 177 / **409** | 27 / 409 | handles 0, pill shown, geometry still the preview |
| real immediate input × 100 | **100/100** | 0 ms | 8 / 34 / 172 / 271 | 35 / 271 | same |
| synthetic immediate input × 100 | **100/100** | 0 ms | 8 / 24 / 53 / 86 | 24 / 86 | same; transforming true, pill shown when the synthetic release fired |

Playwright-side wait in the corrected test: 3 / 21 / 234 ms (min / median / max).

What this establishes:
- **The handles go in the same render as the banner** (0 ms in all 300 runs): the `resizeTarget` memo returns null when read-only.
- **Geometry and pill go later, close together** (medians 26 and 27 ms; the same 409 ms maximum), up to 409 ms after the banner — beyond Ben's provisional ~250 ms observation figure, within the 1 s test window. This is consistent with the cancel running in a passive React effect after the read-only render (`SpreadStage.tsx` ~145–148) on a slow VM, but the timeline does not separate "effect ran" from "frame drawn", so **the cause of the delay is not confirmed**.
- **Real input mostly misses the interval:** in this investigation **2 of 100** real-input releases reached the page before the first observed clean sample; in the later 50-run verification (§6.19.6) zero preceded it, with one equal timestamp. All of them passed (no commit, no save). Timestamps alone cannot establish that the resize session was still active when a release arrived. The synthetic scenario is the direct evidence for that. *(Corrected 2026-12-27, §0.34; the original sentence claimed more than the timestamps show.)* The synthetic test hits the interval in **every** run (100/100: release dispatched while transforming, pill shown, geometry still the preview) and passed.
- **No product defect found.** Neither a commit, a document change nor a save after read-only occurred in any run. The code agrees: the reducer's `COMMIT` returns the state unchanged when the save phase is terminal (409), and autosave treats a read-only document as not dirty; the autosave scheduler also stops after a 409.
- **The two original failures are not reproduced or explained individually** — they were not instrumented. They match the observed restore delay exceeding the old test's 60 ms; a slower path is not excluded.

**5 · Negative controls** (scratch clone `/tmp/neg` at `6e0d18c`; one product modification each, harness rebuilt each time; WebKit and Chromium; the three tests above — M = conflict test, R = real immediate, S = synthetic immediate; every diff, build log, console and run directory kept):

| Control (modification) | M | R | S | Failure attribution |
|---|---|---|---|---|
| none (control) | pass | pass | pass | — |
| never restores (read-only cancel effect removed) | **fail** | pass | pass | M: `ConflictRestoreError`, geometry still 59.5 × 42.09, pill shown. In R and S the user's own release ends the session and restores the node at the `mouseup` (timeline). |
| wrong position (x + 0.5 after the cancel restore) | **fail** | **fail** | pass | x 21 vs 20.5 |
| wrong dimensions, attempts 1–3 | — / pass / pass | | | Attempt 1 (width + 1 written with `any`) failed the build's lint: nothing ran. Attempts 2 and 3 (width + 1 written on the live node at the cancel restore, immediately or on a 0 ms timer) **did not produce a wrong size**: every geometry check in all six runs saw 40. `ElementsLayer` passes the preview geometry as props, so React re-renders the element from the model when the preview ends ("restores the model's on cancel"), overwriting the injected width. A modification that did not create the defect proves nothing either way; kept and reported. |
| wrong dimensions, attempt 4 (`ElementsLayer` renders the element 1 mm wider after its preview ends) | **fail** | **fail** | **fail** | width 41 vs 40 |
| wrong scale (scaleX 1.01 after the cancel restore) | **fail** | **fail** | pass | scaleX 1.01 vs 1 |
| pill stays (stale pill while read-only) | **fail** | **fail** | **fail** | geometry restored, pill "59.5 × 42.09 mm" |
| handles stay (`resizeTarget` ignores read-only) | **fail** | **fail** | **fail** | geometry restored, handles 1 |
| commits after the conflict (reducer's read-only guard removed) | pass | pass | **fail** | S: geometry 67.19 × 34.59 — the committed release. M releases after the cancel and R's release arrived after it, so only S reaches the interval. |
| extra save, attempt 1 (guard removed + autosave ignores read-only) | pass | pass | **fail** | S fails on the commit (geometry), not on a save: the scheduler's own stop after the 409 prevented any save, so this did not isolate the save path. |
| extra save, attempt 2 (autosave ignores read-only + the scheduler carries on after a 409) | **fail** | **fail** | **fail** | `expectNoPutsFor`: 1 PUT after the 409 |
| restore delayed 400 ms (succeeds inside the window) | pass | pass | pass | — the **original 60 ms test from `24f8bf4`** (run alongside) **fails** in both browsers with the batch B signature (59.5 × 42.09) |
| restore delayed 1500 ms (beyond the window) | **fail** | pass | pass | M: `ConflictRestoreError`; R and S restore at the release; the original test fails |

Real and synthetic coverage: M and R use real Playwright input; S's release is a dispatched DOM event (untrusted) and is the only test that deterministically exercises "release while read-only but before the cancel". The handles, pill, geometry and extra-save conditions are each detected by real-input tests; the commit-after-conflict condition only by S.

**6 · Final verification of `6e0d18c`** (fresh clone from GitHub plus `6e0d18c` fetched from the working clone; fresh `npm ci`; Node 22.23.5; no `.env*` apart from `.env.example`; no production credentials; run sequentially with nothing else running):
- **Checks:** typecheck, test typecheck and lint pass. Vitest **49 files, 968 passed, 2 skipped (970)** — unchanged, since this commit adds browser tests only.
- **Builds** (build exit 0, budget exit 0 each): baseline `b596b92` in its own clone (`Dd4YbF28gyjQz2Xa_rJUy`), default with the flag absent (`Q3KNr1FdiaqVr1Xo_5CU9`), `=0` (`g1qaV_DlGO75UJgLJyMuC`). Budget PASS **+986 B of +1024 B** on all three; the allowance is unchanged.
- **Verifier on real outputs:** default and `=0` against the baseline → `VERDICT OK`; the baseline alone → OK; empty inputs → FAIL (14 and 28 errors). Real-copy failures (exit 1, empty stderr), each as candidate and as baseline: `null` build manifest, `false` app-build manifest, pages manifest removed, middleware executable removed, edge runtime removed, `middleware["/"] = null`. The harness build (`84HkFuE_z8SlaM53K-1Wq`, from `6e0d18c`) → OK in harness mode, FAIL in default mode.
- **Default server:** the four fixture URLs and the encoded traversal → **404**, identical sizes to the baseline. Eight of nine page bodies equal the baseline with build hashes masked; `/sign-in` differed only in its server-action id and one webpack module number (both build-generated identifiers); with those also masked, all nine are equal. Both comparisons are kept.
- **Browser runs**, all through `e2e-harness-run.mjs` on the harness build `84HkFuE_z8SlaM53K-1Wq`, manifests at commit `6e0d18c`, tree `87c482b7`, clean; Chromium 151.0.7922.34, Firefox 153.0, WebKit 26.5; 4 workers; strace on:

| Run | Result | Restore after the banner, browser timeline (min / median / p95 / max) |
|---|---|---|
| the conflict scenario (3 tests) in Chromium, Firefox and WebKit | **9/9** | — |
| WebKit × 100, corrected conflict test | **100/100** | 7 / 33 / 175 / 345 ms; handles 0 ms in all |
| WebKit × 50, real immediate input | **50/50** | 5 / 30 / 146 / 173 ms; in all 50 the release did not precede the first observed clean sample |
| WebKit × 50, synthetic immediate input | **50/50** | 6 / 21 / 48 / 68 ms; release dispatched inside the interval in all 50 |
| **batch B, first** (original conditions) | **75/75** | WebKit conflict test restored 64 ms after the banner |
| **batch B, second** | **75/75** | WebKit conflict test restored 187 ms after the banner |
| batch A | **159/159** | — |
| batch C | **69/69** | — |
| batch D (`harness-click`) | **15/15** | — |

  **Full matrix: 159 + 75 + 69 + 15 = 318/318** on the first attempt of every batch (batch B is 75, not 69: the two new tests × three browsers). No failure occurred in this verification, so none is retained from it; the earlier failures (the two batch B runs at `24f8bf4`) are kept.
- Canary contacts 0 in every run. The server's `connect()` log is empty in every run (batch C's log holds only five SIGPIPE signal lines, no `connect()`).
- Under batch load the WebKit restore was observed at 64 and 187 ms after the banner — both beyond the old fixed 60 ms read, inside the new 1 s window. This is consistent with the two original failures but does not prove their cause.
- **Performance: not rerun. Q8 is open.**
- **Hosted CI:** *(added 2026-12-14)* passed on `24a78c6` — [run 49212916130](https://github.com/56kz55777k-ops/baxter-publishing/actions/runs/49212916130) (§0.32).

**7 · Limitations, exactly.**
- The browser timeline is observation: geometry is seen at the next animation frame (upper bound), so neither cancellation time nor paint time is measured.
- Real input's release reached the page before the first observed clean sample in only 2 of the 150 real-input runs of this section (which alone does not show the session was still active — §0.32); the commit-after-conflict control is caught only by the synthetic test, whose release is an untrusted DOM event, not native input.
- "No history entry" is asserted through "document and stored revision unchanged" (no harness seam for history).
- `waitForConflictRestore` returns at the first good sample. A later drift away from the restored state is caught only by the test's later geometry checks (after the release and after the 3.5 s no-save window), not by the wait itself.
- The two original batch B failures were not instrumented; their individual cause stays unconfirmed.
- The investigation runs (§6.18.4) used a harness build made from `24f8bf4`; application code is identical, and the final verification used a build from `6e0d18c`.
- `npx playwright --version` in the verification script ran before `npm ci` and so reported the latest published Playwright (1.63.0), not the project's; the run manifests record the version actually used (1.62.1). No dependency or lockfile changed.
- Codex's `clickT` naming suggestion (§0.30) was not applied: outside this authorization.

### 6.19 Stage 8A conflict-restoration deadline correction (2026-12-14; reviewed by Codex §0.34 — one P2 and two P3, corrected in §6.20; stage 8A NOT accepted)

Authorized by Ben (§0.33) after Codex's review (§0.32). **Test code only.** Commit **`4cb43ff`** (`4cb43ffabef52bd8717d00af9f9c7cd68aef72ab`, tree `7d1d1d53…`), parent `24a78c6`. Files:
- `apps/web/test/e2e-harness/harness.ts`
- new `test/e2e-harness/support/conflict-deadline.ts`
- new `test/e2e-harness/support/fake-clock.ts`
- new `test/e2e-harness/support/conflict-deadline.test.ts`
- new `test/e2e-harness/support/conflict-restore-helper.test.ts`
- `test/editor/reducer.test.ts`

No product, verifier, click-helper, recorder, dependency or CI change.

**1 · The defect.** `waitForConflictRestore` (from `6e0d18c`) read `Date.now()` only after an unclean sample. A clean sample whose read finished after the 1 s deadline was accepted, and a browser read that never settled kept the helper waiting until Playwright's 90 s test timeout. Codex's reproduction is in §0.32.

**2 · The implementation** (`support/conflict-deadline.ts`, test-only, free of Playwright; the real helper calls it):
- **One deadline.** `deadline = clock.now() + deadlineMs`, fixed at entry on a monotonic clock (`performance.now()`), and used for every step.
- **Every read is bounded.** The first read included, each browser read races a timer for the remaining budget. A read still pending when that timer fires ends the wait: `pending-at-expiry`.
- **Pauses are bounded.** The pause between reads is `min(20 ms, remaining)`. No read is begun once the clock reaches the deadline: `not-clean-at-deadline`.
- **Boundary semantics.** A clean sample is accepted only if its read completed **strictly before** the deadline. With 1000 ms: 999 passes; 1000 and 1001 fail. A clean sample completing at or after the deadline is `late-clean-sample`. *Corrected 2026-12-27:* this was described as reachable only on an exact tie with the deadline timer. It is also reachable whenever the timer's callback runs late (a blocked event loop) and the read's completion is processed first; the clock check then refuses the sample (§6.19.8).
- **Read errors.** A read that rejects before the deadline ends the wait: `read-error`, carrying its message. The previous helper let that error escape unwrapped.
- **Late settlement.** A read that resolves or rejects after the wait has ended is absorbed: it can neither change the outcome nor raise an unhandled rejection. The underlying `page.evaluate` keeps running in the browser and is discarded when it settles or the page closes.
- **Cleanup.** Every timer the wait creates is cleared or has fired by the time it returns (checked in the tests).
- **Diagnostics are bounded too.** On failure the helper reads, and stops, the browser timeline through `boundedDiagnostic` with its own 250 ms limit. The result is `timelineStatus`: `ok`, `timed-out` or `error: …`. A stalled or failing diagnostic never replaces the restoration failure. *Corrected 2026-12-27 (§0.34, §6.20): it does delay its delivery, because the helper awaits the diagnostic, within its own budget, before it throws.*
- **What `ConflictRestoreError` now reports:**
  - `deadlineMs` and `elapsedMs`;
  - `reason`, `pendingAtExpiry`, `readError` and `lateCleanSampleAtMs`;
  - `expected`, and `noSampleCompleted` (true, with `first`/`last` null, when no read completed — no state is invented);
  - `first` and `last` (completed samples only), and `samples`;
  - `geometryRestored`, `pillRemains` and `handlesRemain`;
  - `writesAfter`, `puts`, `timelineStatus` and `timeline`.
- **Unchanged:** the 1 s default; exact geometry with the same keys and `Object.is` on x, y, width, height or radii, and scaleX/scaleY; pill null and handles 0 in the same sample; the 20 ms interval; the success return shape `{first, last, samples, elapsedMs, browserMs}`.

**3 · Deterministic regressions** (Vitest, on a controlled clock: `fake-clock.ts` advances time only by firing the next due timer and drains microtasks between timers; no real sleeps, no wall-clock reads, no tolerances).
- **`conflict-deadline.test.ts`: 15 tests on the utility:**
  - A — in-budget clean sample;
  - B — 3 unclean, then clean at 180 ms; reads begun at 0, 50, 100 and 150;
  - C — Codex's case: fails at 1000, the late read completes at 1520 and changes nothing;
  - D — first read clean at 1200;
  - E — first read stalls;
  - F — later read stalls;
  - G — unclean at 990; the pause is cut to 10 ms and no read is begun at 1000;
  - I — a late resolve or reject: the outcome object is unchanged, with no unhandled rejection;
  - a read error;
  - K — 999 / 1000 / 1001, plus a later read completing at 999 / 1000;
  - L — a valid restore at 430 ms passes;
  - `boundedDiagnostic` — ok, timed-out, error, late rejection absorbed, no timers left.
- **`conflict-restore-helper.test.ts`: 20 tests on the real `Editor.waitForConflictRestore`** with simulated asynchronous samples. They cover A–L as above, plus:
  - H — informative failures for wrong geometry, wrong scale, a persistent pill and remaining handles;
  - J — timeline stalled → `timed-out`, rejecting → `error: …`, absent → `ok`; each failure is delivered by 1250 ms on the controlled clock with timers on schedule. *This is not a guarantee for real runs: a late timer or a blocked event loop can deliver it later (§6.20).*
- **`reducer.test.ts`:** the terminal-conflict test now commits once before the conflict, then asserts that the blocked `COMMIT` returns the **identical state object**, with `doc`, `history` (one entry) and `future` the same objects. In a scratch copy with the reducer's terminal guard removed, this test (and the window-closed test) fails.

  The guarantee holds at three levels, kept distinct:
  - the browser shows rendered geometry, selection and stored fields;
  - the server shows revision 2 and PUTs `[409]`;
  - the reducer test shows that no history entry is created.

**4 · The pre-fix implementation is exposed** (same helper tests run against `harness.ts` from `6e0d18c`; that helper reads `Date.now` and `page.waitForTimeout`, both routed to the same clock):
- **Overall:** 16 of 20 fail. A, B, K-999 and L pass.
- **Wrongly resolved:** C, D, G, I and K-1000/1001 resolved successfully when they should fail.
- **Never settled:** E, F and the three J cases never settled.
- **Missing fields only:** H (4 cases) fails on diagnostic fields the old helper lacks.
- **Error escaped:** the read-error case let a raw `Error` escape.

Codex's case through the real helper:
- **before** (`6e0d18c`): resolved at 1520 with `elapsedMs: 1520`, `samples: 2` — Codex's result reproduced;
- **after** (`4cb43ff`): rejected at 1000 with `ConflictRestoreError`, `reason: pending-at-expiry`, `samples: 1`, last sample still the preview.

**5 · Negative controls** (scratch clones; WebKit + Chromium; the three conflict tests M/R/S; harness rebuilt for every product change; test-side changes reuse the control's build):

| Control | at `4cb43ff` (corrected) | at `6e0d18c` (pre-fix test code) |
|---|---|---|
| none | 6/6 pass | 6/6 pass |
| **clean read after the deadline** (test-side: the first browser read of each wait completes 1200 ms late) | **6/6 fail** at 999.2–1001 ms (`pending-at-expiry`, `noSampleCompleted`) | **6/6 pass** — the late clean read was accepted |
| **stalled read** (test-side: the first browser read never settles) | **6/6 fail** at 999.7–1002.8 ms (`pending-at-expiry`, `noSampleCompleted`, `timelineStatus: ok`) | **6/6 timed out** at Playwright's 90 s test limit |
| restore delayed 400 ms | 6/6 pass | (passed at `6e0d18c`, §6.18) |
| restore delayed 1500 ms | M fails (`pending-at-expiry`, geometry and pill not restored); R, S pass (they restore at the release) | (same, §6.18) |

The earlier controls, re-run at `4cb43ff` because all of them go through the corrected helper, gave the same pattern as at `6e0d18c`:
- **never restores:** M fails;
- **wrong position:** M and R fail;
- **wrong size (v4):** all three fail;
- **wrong scale:** M and R fail;
- **pill stays:** all three fail, geometry restored and pill present;
- **handles stay:** all three fail, geometry restored and handles 1;
- **commits after the conflict:** S only fails;
- **extra save (v2):** all three fail on the PUT count.

Their original runs at `6e0d18c` keep their identities (§6.18).

Elapsed times reported at the deadline range from 998.8 to 1002.8 ms. The deadline timer and `performance.now()` can disagree by about a millisecond (observed: some failures report 998.8–999.9 ms); the failure is still the deadline firing, never an earlier verdict on state.

**6 · Final verification of `4cb43ff`** (fresh clone from GitHub plus `4cb43ff` fetched from the working clone; fresh `npm ci`; Node 22.23.5; Playwright 1.62.1 — read after `npm ci` this time; no `.env*` apart from `.env.example`; no production credentials; run sequentially with nothing else running):
- **Checks:** typecheck, test typecheck and lint pass. Vitest **51 files, 1003 passed, 2 skipped (1005)** = 970 + the 35 new tests. Focused runs: deadline utility + helper **35/35**; reducer + autosave **20/20**.
- **Builds** (build exit 0, budget exit 0 each): baseline `b596b92` in its own clone (`LE9ZFvy0XbW2Ay79JQxGg`), default with the flag absent (`RMflViZ0ru-DaHelrSnjC`), `=0` (`BZFAoJvbL0M4Apf-KERLA`). Budget PASS **+986 B of +1024 B** on each; the allowance is unchanged.
- **Verifier on real outputs:**
  - default and `=0` against the baseline → `VERDICT OK`; the baseline alone → OK;
  - empty inputs → FAIL (14 and 28 errors);
  - six invalid real copies (`null` build manifest, `false` app-build manifest, pages manifest removed, middleware removed, edge runtime removed, `middleware["/"] = null`) → FAIL (exit 1, empty stderr), as candidate and as baseline;
  - harness build `pxuxRv64QsZ-5J3CgqEGV` (from `4cb43ff`) → OK in harness mode, FAIL in default mode.
- **Default server:** the four fixture URLs and the encoded traversal → **404**, with the same sizes as the baseline. With build hashes masked, 8 of 9 bodies equal the baseline; `/sign-in` also needs its server-action id and one webpack module number masked, and then all 9 are equal. Both comparisons are kept.
- **Browser runs:** all through `e2e-harness-run.mjs` on `pxuxRv64QsZ-5J3CgqEGV`; manifests at commit `4cb43ff`, tree `7d1d1d53`, clean; Chromium 151.0.7922.34, Firefox 153.0, WebKit 26.5; 4 workers; strace on.

| Run | Result | Observed clean after the banner, browser timeline (min / median / p95 / max) |
|---|---|---|
| conflict scenario (3 tests) in Chromium, Firefox and WebKit | **9/9** | — |
| WebKit × 100, conflict test | **100/100** | 7 / 38 / 204 / 348 ms; handles 0 ms in all; the helper's own elapsed time 6 / 23 / 298 ms (min / median / max) |
| WebKit × 50, real immediate input | **50/50** | 9 / 39 / 243 / 297 ms; release before the first observed clean sample in 0 of 50 |
| WebKit × 50, synthetic immediate input | **50/50** | 9 / 26 / 54 / 83 ms |
| **batch B, first** | **75/75** | WebKit conflict test: clean observed 54 ms after the banner (helper 20 ms) |
| **batch B, second** | **75/75** | 54 ms (helper 21 ms) |
| batch A | **159/159** | — |
| batch C | **69/69** | — |
| batch D (`harness-click`) | **15/15** | — |

  **Full matrix: 159 + 75 + 69 + 15 = 318/318**, every batch on its first attempt. No failure occurred in this verification. The failures that did occur in this round are kept: the lint error during development (below) and the controls of §6.19.5.
- Canary contacts 0 and server `connect()` calls 0 in every run (batch C's strace log holds seven SIGPIPE lines, no `connect()`).
- **Performance: not rerun.** Q8 is open. Native-Mac WebKit meets the measured targets, Firefox in the VM fails the existing gate, native Chromium and Firefox are unmeasured; neither CI nor this correction changes that.
- **Hosted CI:** `4cb43ff` and `60922e3` were not pushed on 2026-12-14; see §6.19.8.

**7 · Failed attempts and limitations, exactly.**
- **Failed attempt — lint during development:** `npm run lint` failed once on the working tree before the commit, with one `no-explicit-any` in `conflict-restore-helper.test.ts` (`Record<string, any>`). The cast was narrowed to `Record<string, unknown> & { elapsedMs: number; samples: number }`; the committed code passes lint.
- **Failed attempt — Codex's reproduction:** the first run of my adaptation printed nothing (Vitest swallowed `console.log`); it was rerun writing to a file. No result was lost or replaced.
- **The real `page.evaluate` is not cancelled.** After a `pending-at-expiry` failure it runs on in the browser and is discarded; the wait itself no longer depends on it.
- **The late-timer case.** *Corrected 2026-12-27:* the original text said the controlled-clock 1000 ms case resolves as `late-clean-sample`. It does not: the timer is scheduled first, so tests C, D and K end as `pending-at-expiry`, and none of the 35 tests reached the clock check. §6.19.8 adds the tests that do. In real runs the timer normally ends the wait first. Both are failures.
- **Timer agreement.** The deadline timer and `performance.now()` can disagree by about a millisecond, so failures report 998.8–1002.8 ms.
- **What the browser tests can see.** They see rendered state, stored fields, the revision and PUTs. The history guarantee is shown at reducer level (§6.19.3), not in the browser.
- **The real-input result.** "Release before the first observed clean sample" (2/100 in §6.18, 0/50 here) does not by itself show that the resize session was still active. The synthetic test remains the evidence for a release inside the interval.
- **No new threshold.** The 409 ms (§6.18) and 348 ms (here) maxima are observations on this VM, not cancellation or paint times, and not product thresholds.
- **The two original batch B failures** at `24f8bf4` remain individually unexplained.

**8 · Follow-up (2026-12-27): the deadline check itself was not protected by a test.** Commit **`6281bd2`** (`6281bd257972a846d626cdc8b64d41bbb600bc8f`, tree `8ddb1294…`), parent `60922e3`.
- **How it was found.** A new session, given the same authorization (§0.33), found the 2026-12-14 delivery unpushed, audited it instead of repeating it, and mutated `pollUntilDeadline`. Removing the completed-before-deadline check, or relaxing `<` to `<=`, left **all 35 tests green**. In every late case the deadline timer fired first. The implementation was correct; the tests did not pin it.
- **The addition — Vitest files only.** `fake-clock.ts` gains `stall(ms)`: time passes without a due timer firing. Group **M** adds 6 tests on the utility and 4 on the real helper:
  - a clean first read completing at 999 passes; at 1000, 1001 and (utility only) 1520 it fails as `late-clean-sample`;
  - Codex's timings (950, 20, 550) fail at 1520 as `late-clean-sample`, with every restoration condition reported as satisfied;
  - an unclean late read ends the wait without another read.
- **Mutations after the addition** (45 tests): late sample accepted → 7 fail; tie accepted → 2; pause unbounded → 2; guard timer not cleared → 1; no check before a read → 2.
- **Against the pre-fix helper** (`6e0d18c`): **19 of 24** helper tests fail (16 of 20 before).
- **Verification of `6281bd2`** (fresh clone, `npm ci`, macOS arm64, Node 22.22.3):
  - typecheck, test typecheck and lint pass; Vitest **1015/1015** in 51 files, none skipped; focused 45/45 and 20/20;
  - baseline, default and `=0` builds pass; budget **+984 B of +1024 B** here (the Linux builds of 2026-12-14 measured +986 B, and 38 B of headroom stays the figure of record);
  - verifier: default and `=0` OK against the baseline; harness build OK in harness mode and FAIL in default mode; empty input FAIL; five corrupted copies FAIL as candidate and as baseline;
  - removing the reducer's terminal `COMMIT` guard fails the reducer test (2 failures).
- **Browser runs were NOT repeated on `6281bd2`.** Those of §6.19.5–6 are at `4cb43ff`. The three changed files are loaded only by Vitest: `harness.ts`, `conflict-deadline.ts`, the browser specs, the configuration and all product code are byte-identical, so that evidence is carried over by code equivalence. No Playwright browsers were installed on this machine.
- **Failed attempts, kept:** the first mutation run matched no test files (a shell quoting error) and its non-zero exit was not counted; the first reducer control changed nothing (the pattern did not match) and so passed. Both were rerun correctly.
- **Hosted CI:** run 52135610829 passed on `41ea820` (+986 B of +1024 B; recorded 2026-12-27).

### 6.20 Stage 8A final deadline corrections (2026-12-27; awaiting Codex's review — stage 8A NOT accepted)

Scope: §0.35. Commit **`eae7e9d`** (`eae7e9d2a9af77a8210cddcb5d517cbd465c6e8a`, tree `cb50c568…`), parent `41ea820`. Five files, all under `apps/web/test/e2e-harness/`; `harness.ts` changes in one comment only.

**1 · The guard timer.** `raceDeadline(read, deadline, clock)`, internal to `conflict-deadline.ts`, runs one read against a fixed deadline and now serves both the poll and the diagnostic.
- When the guard wakes it reads the clock. At or past the deadline it expires the wait. Otherwise it is re-armed for `max(1, ceil(remaining))` ms of the **same** deadline; the read stays pending and no second read is started.
- Any settlement clears the current guard, including a replacement. Late settlements are absorbed.
- A sample still counts only if it completed strictly before the deadline. No tolerance, grace, retry or extension was added.
- Rounding up means the wait may end up to about 1 ms after the deadline (timer lateness comes on top). This cannot admit a late sample.

**2 · The diagnostic.** `boundedDiagnostic` fixes its own deadline when it starts (250 ms by default) and checks the completion time of values and errors. Late → `timed-out`; an error inside the budget stays `error: …`.
- Budgets: 1 s to observe the restoration, then a separate 250 ms to read the timeline. The helper awaits the timeline before it throws.
- Scheduling or a blocked event loop can deliver the error later than the sum of the two. A late timeline is still rejected. `elapsedMs` covers the observation only.
- Neither budget is an editor performance requirement.

**3 · Wording.** §6.18.5, §6.19.1 and §6.19.4 corrected as in §0.34. The two original batch B failures remain individually unexplained.

**4 · Tests: 45 → 84.** `FakeClock` can wake timers early at given times (`wakeEarly`) and reports the timers left when a call settles; its time only moves forward.
- **N** — early guard, on the utility and the real helper: 999 passes, 1000 and 1001 fail; repeated early wakes; fractional remainders; one read only; no timers left; late settlement ignored.
- **O** — diagnostic deadline: values and errors before, at and after the limit, with timers on time, early and late.
- **P** — through `Editor.waitForConflictRestore`: the restoration failure is always the error delivered, with the right `timelineStatus` and `elapsedMs`.
- **Against the uncorrected `41ea820`:** 28 of 84 fail, including both of Codex's reproductions. The other 11 new tests describe behaviour that was already right.
- **Mutations:** 19, each applied alone and checked to have changed the file; **all 19 caught** (1 to 28 failures each), among them all nine that Ben required. Two are caught by a single test: a re-arm delay that may not be positive, and ignoring the handles.
- **Real clock** (Node 22.22.3, 100 stalled polls one after another, deliberately built to hit the case): before, **12 of 100** expired early (earliest 999.28 ms); after, **0 of 100** (earliest 1000.51). My first version ran the 100 polls at once and showed no early expiry in either version, so it proved nothing; both are kept.

**5 · Verification of `eae7e9d`** (clean clone, `npm ci` from the lockfile, macOS 27.3 arm64, Node 22.22.3, Playwright 1.62.1):
- Typecheck, test typecheck and lint pass. Vitest **1054/1054** in 51 files (1015 + 39). Focused: deadline and helper 84/84, reducer and autosave 20/20.
- Builds: baseline `b596b92`, default with the flag absent, `=0` and harness pass. Budget **+986 B of +1024 B** on the first three; allowance unchanged.
- Verifier: **20/20** checks as expected (4 valid outputs OK; 16 empty, mismatched or corrupted ones FAIL).
- Default server: the four fixture URLs and the encoded traversal → **404**; `/e2e-harness` itself → 200, the same page as for any unknown handle. All 9 bodies equal the baseline once build ids and hashes are masked.

**6 · Browser runs, all fresh on `eae7e9d`** (harness build `Siw2MGcpPAr59C-ZKSnTr`; Chromium 151.0.7922.34, Firefox 153.0, WebKit 26.5; 4 workers, one run at a time).

| Run | Result | Clean first observed after the banner (min / median / p95 / max) |
|---|---|---|
| three conflict scenarios × Chromium, Firefox, WebKit | **9/9** | — |
| WebKit × 100, ordinary conflict | **100/100** | 4 / 7 / 10 / 11 ms (100 records); helper elapsed 2 / 5 / 30 ms (min / median / max) |
| WebKit × 50, real immediate input | **50/50** | 4 / 6 / 10 / 11 ms (50 records); release before the first observed clean sample in 0 of 50, equal timestamp in 0 |
| WebKit × 50, synthetic immediate input | **50/50** | 3 / 4 / 5 / 6 ms (50 records) |
| batch B, first | **71/75** | — |
| batch B, second | **71/75** | — |
| batch A | **159/159** | — |
| batch C | **69/69** | — |
| batch D (`harness-click`) | **15/15** | — |

**Full matrix: 159 + 71 + 69 + 15 = 314/318**, plus the second batch B 71/75. Outside batch B nothing failed.

**The four batch B failures are the same four WebKit tests both times, and they are a difference between macOS and Linux, not an effect of this correction.** Each stops at "Tab never reached `keep-proportions`" or "`lock-toggle`": the keyboard toggle test in `matrix-stage67`, and the "Enter held" and two "Space held" tests in `matrix-viewport`. On macOS with keyboard navigation off (the system default, and the state of this Mac), WebKit's Tab key skips buttons and checkboxes; Option+Tab reaches them. Shown by:
- a bare page with no Baxter code: WebKit's Tab goes from text field to text field, Option+Tab visits the button and the checkbox, Chromium's Tab visits them all; the same with and without the empty home folder of §6.20.8;
- the same four tests at the parent `41ea820` on this Mac: 4 of 4 fail;
- a disposable copy with only `Tab` changed to `Alt+Tab` in the two spec helpers: 4 of 4 pass.

Earlier 318/318 results were on Linux, where Tab visits every control. The two specs are outside §0.35 and were **not changed**. So on this Mac the unmodified matrix is 314/318, and a fresh 318/318 on `eae7e9d` has not been obtained. Making the two helpers use the platform's key is a separate, test-only decision for Ben.

**7 · Browser negative controls** (each defect injected alone in a disposable copy; Chromium and WebKit; M = ordinary conflict, R = real immediate input, S = synthetic immediate input).

| Injected | M | R | S | What detected it |
|---|---|---|---|---|
| nothing (control) | pass | pass | pass | — |
| restore delayed 400 ms | pass | pass | pass | — |
| restore delayed 1500 ms | **fail** | pass | pass | width 59.5 instead of 40; height 42.09 instead of 30; pill "59.5 × 42.09 mm" still shown |
| clean read arriving after the deadline | **fail** | **fail** | **fail** | `pending-at-expiry` at the deadline, bounded |
| read that never settles | **fail** | **fail** | **fail** | `pending-at-expiry` at the deadline, bounded |
| never restores | **fail** | pass | pass | width 59.5 instead of 40; height 42.09 instead of 30; pill "59.5 × 42.09 mm" still shown |
| wrong position | **fail** | **fail** | pass | x 21 instead of 20.5 |
| wrong size | **fail** | **fail** | **fail** | width 41 instead of 40 |
| wrong scale | **fail** | **fail** | pass | scaleX 1.01 instead of 1 |
| size pill stays | **fail** | **fail** | **fail** | pill "59.5 × 42.09 mm" still shown |
| handles stay | **fail** | **fail** | **fail** | handles 1 |
| commit after the conflict | pass | pass | **fail** | width 67.19 instead of 40; height 34.59 instead of 30 |
| extra save after the 409 | **fail** | **fail** | **fail** | 1 PUT after the 409 (`expectNoPutsFor`) |

Chromium and WebKit agree on every row. A 1500 ms delay is caught by M only, because in R and S the user's own release restores the node; the commit after the conflict is caught by S only, because real input arrives after the cancel. The failure of a commit after the conflict shows the committed size, 67.19 × 34.59. Not every scenario is expected to catch every defect.

**8 · Failed attempts and limitations.**
- **Firefox did not start at first.** Playwright 1.62.1's Firefox hangs at launch on macOS 27, which protects the Firefox application-data folder (microsoft/playwright#42768; fixed in a later Playwright). The first three-browser run was stopped by hand with no Firefox test run. A second attempt stalled because the runner opens all three browsers to record their versions. Every run therefore sets `CFFIXED_USER_HOME` to an empty temporary folder. No project file, dependency or system setting changed.
- **Network evidence is weaker than on Linux.** There is no `strace` on macOS. The server's sockets were sampled about three times a second (`lsof`), so a very short connection could be missed. In 4668 samples over the 22 runs no peer outside this machine was seen, and the Supabase canary was contacted 0 times.
- **A read that rejects after the deadline while the guard is later still** is reported as `read-error`, not `pending-at-expiry`. Both are failures; `elapsedMs` shows the time. Unchanged, and now pinned by a test.
- The browser's `page.evaluate` is not cancelled when a wait expires; its result is ignored.
- Real input does not reach the interval on demand; the synthetic scenario remains the direct evidence.
- Performance was not rerun. Q8 stays open.
- **Hosted CI:** run 52140714177 passed on `eae7e9d` (Node 24, all steps, +986 B of +1024 B; it has no browser step). The run on the documentation commit is recorded in the review briefing.

## 7 · Tests (Vitest, jsdom where needed; no new dependencies)

Property tests use a small seeded PRNG written inside the test (no `fast-check`). Every failure prints its seed. All geometry assertions are stated per layer (§3.7): integer equality in H, `Object.is` on payload fields, string equality on text, and an explicit tolerance for float reconstruction.

**`slice-d-resize-math.test.ts` (pure)**

*Representation:*
- `toH(fromH(h)) === h`, `quantizeInspector(fromH(h)) === fromH(h)`, and `formatNum(fromH(h))` equals the integer's decimal digits, exhaustively for ±200,000.
- Integer division helpers against BigInt references at the 2^53 bounds used.
- `0.03 − 0.01` style cases: edges built from H never subtract floats.

*R9 matrix,* in unit space with explicit targets (expected values in H):
- **T1:** right edge raw 69 → 70; w 50; guide.
- **T2:** left edge to margin; right edge equal in H, stored `x`/`w` per G1.
- **T3:** bottom to page centre.
- **T4:** corner, both axes snap independently.
- **T5:** release outside range → free 0.01 value; no guide.
- **T6:** engage/hold, then release past.
- **T7:** minimum pinned at the fixed edge; drag-through freezes and the next move starts a new segment from `prev`.
- **T10:** ratio 4:3, snap on x → w 50, h 37.5; fixed corner pinned (B4).
- **T11:** centred → no snap; width exact; centre within 0.005.
- **T13:** ellipse — same box maths.
- **T17:** right-page margin target 160 = 148 + 12 → commits page-relative x 12.
- **T18:** cross-gutter → owning page unchanged; negative page-relative x.

*Part 12 fixture:* off-grid X 20.05 → right edge exactly 70.00 in H; stored `w` = 49.95 canonical; stored `x` is the original number.

*Worked examples:* §3.8 B1–B9 reproduced exactly (the same numbers as the evidence script).

*Crossing and return (r3)* — the evidence script's Konva port becomes a test fixture (`konva-port.ts`, test-only):
- E1–E4 and E10–E12 (one-edge ratio): 0 freezes, 0 renames, 0 skips; continuity; exact out/back recovery; the minimum box beyond both axes and after a fast jump.
- E5–E7 and E13 (centred, with and without ratio): continuity; the centre carried across renames (≤ 0.005 mm per continuous hold); exact recovery.
- E8–E9 (free axes, #11): freeze and rename, then resume from the opposite edge; continuity at the floor.
- Grandfathered shapes under every crossing: never below their start sizes.
- **Early-return boundary (r4):** the section H cases, through the port and through the session.
- **Konva port fixture, anchor-unchanged return (F2; Ben, 2026-11-04):** the fixture models `_handleMouseMove`'s `oldAbs === newAbs` early return, where the bound anchor target equals the active anchor's position on the current node box. Its callback trace distinguishes it from the [−1, 1) extent skip: `anchorDragBoundFunc` then `return: anchor unchanged`, versus `anchorDragBoundFunc`, the width (and height) range checks, then `return: extent skip`, versus a move that reaches `boundBoxFunc`.
- **Regression cases (Ben, 2026-11-04):**
  - 32 × 30 mm, free right handle moved directly onto the fixed edge in one delivered move: proposed width 0 px; Konva skips; the box stays 32 × 30 mm.
  - At 15% zoom, a grandfathered 1 × 20 mm box enlarged proportionally to 4 × 80 mm, then moved past the fixed corner with ratio on and Alt off: the clamp targets a minimum width of 0.51 CSS px; Konva skips; the box stays 4 × 80 mm.
  - F2's anchor-unchanged return, distinguished from the extent skip in the callback trace.

*Sequence tests (finding 1):*
- **Repeated centred moves:** 200 consecutive moves in one Alt segment from even and odd start widths; every box's centre within 0.005 mm of the captured centre; max over the sequence asserted.
- **Width-parity changes:** alternating odd/even widths (B1 pattern) with no accumulation.
- **Modifier transitions:** free → Alt → free → Alt; ratio on → off → on (Shift press/release); ratio + Alt → Alt only. Each transition starts a segment whose references equal `prev`'s and stay constant until the next.
- **Drag-through:** the rename sequence (negative extent → freeze → new segment).

*Ratio (finding 2):*
- Codex's 4.03 × 4 case (B3).
- Controlling-axis selection: one snap, both snaps (smaller correction wins), equal corrections (larger start axis, then x).
- Floors after quantization, including exact `kMin` at fractional ratios.
- Ratio + Alt (B7).
- Grandfathered shapes, ratio up only (B6).

*D-1:* undersized start (2.5 × 20): no change at press or crossing; cannot shrink; can enlarge to 3.2. The minimum outranks the snap and the guide is dropped (B9).

*Snap ties and half targets:* B8 cases; `bestSnap` tie rule unchanged.

*Legacy values:* a document with a non-canonical stored `x`: the unchanged field keeps its number; the fixed edge is within 0.005 mm.

*Properties* — driven through the Konva port, with random on-grid start boxes (25% with undersized axes); all 8 anchors; random mid-gesture ratio/Alt toggles; random views at 0.51–27.2 px/mm with offsets; random targets including half-hundredths. Checked on every move:
- integers;
- floors and undersized rules (G7);
- fixed references constant within a segment (G1);
- centre ≤ 0.005 (G6), ratio ≤ 0.005 (G5), guide ≤ 0.005 (G4);
- payload canonical and `formatNum` consistent (G2/G3);
- px round trip;
- determinism (G8);
- one-edge ratio never freezes or renames; it is skipped only when the clamp's minimum-box extent on an axis is under 1 px on screen (a grandfathered axis, F1), and a skipped move keeps `prev`; the centre is stable per continuous Alt hold (G9).

**`slice-d-resize-session.test.tsx`** (session controller driven with synthetic boxes and real window events)
- **D-5 threshold** at zoom 0.15 / 1 / 8: under 3 px → `anchorBound` returns `oldAbs` and `boxBound` is never called; the crossing applies the full displacement; the latch holds after returning within 3 px; an anchor click gives zero `onResize` calls.
- **Release point:** a mouseup immediately after a move, before any React render, commits that move's **payload object** (`Object.is` per field).
- A gesture whose release box equals the start in H → zero commits.
- **D-3:** Escape (capture phase; shell Escape not reached; selection kept) and blur → zero commits, preview cleared.
- `transformend` without an event → cancel. `readOnly` flip → cancel. Unmount → cancel.
- Shift sampled per move; corner vs side; toggle on + Shift.
- **Ratio anchor clamp** in `anchorBound`: proposed anchors past the minimum extent on x, y or both are clamped to it, and nothing else changes. The clamp follows segment changes (Shift press/release, Alt press/release). It is inactive below the threshold and in free/centred modes.
- **Key guard:** ⌘Z, Delete, arrows, V/H/R, unit navigation ignored mid-session; Space/Enter on a focused button do not activate it mid-session; Escape cancels.
- **Space mid-resize (Q2 (a), §0.11)** — each threshold-pending and after crossing: Space pressed then released mid-session → the resize continues unchanged, the viewport stays frozen, normal mode after exit; Space held through release → at most one changed-only commit, `spaceHeld` reported true, pan only for a new press; Space held through Escape → zero commits, selection kept, `spaceHeld` true, pan only for a new press; Space held through blur → zero commits, selection kept, `spaceHeld` false, no stuck pan; Space held before the anchor press → no session starts (`resizeMayStart`).
- Repeated (auto-repeat) keydowns never restart or alter the session; a held Escape's repeats after its cancel never reach the shell's deselect; Space/Enter swallowed on a focused control cannot activate it on keyup after release or cancel.
- Termination is idempotent: a second release/cancel/dispose commits nothing and leaks no listener or guard; `dispose()` on unmount calls no owner callback.

**`slice-d-viewport-freeze.test.tsx`** (finding 4)
- Wheel (plain and ctrl/⌘) during a **threshold-pending** session → no `SET_VIEW`, `preventDefault` called.
- Same during **active resizing**.
- After **release**, **Escape**, **blur** and **unmount** → the next wheel event changes the view normally.
- A viewport-size change during a session → no `SET_VIEW`; exactly one refit after release, and after cancel.
- No size change during the session → no refit at the end.
- The session ref is cleared in every exit path (no leaked suppression).

**`write-budget.test.ts`**, **`write-journal.test.ts`** and **`ownership-registry.test.ts`** (pure; r3, split in r5; §8.5)
- Budget, with fake routes:
  - exact boundary: cap N → writes 1…N admitted, N + 1 blocked; `attempted = admitted + blocked`;
  - 50 concurrent requests with cap 24 → exactly 24 admitted, 26 blocked;
  - an admitted write that then fails (5xx), errors on the network, or never completes still counts, with no refund;
  - a retry consumes a new reservation;
  - after exhaustion every later write is blocked and the exhaustion signal fires once;
  - auth requests do not consume A or C; any other non-GET request is blocked and fails the run;
  - a cleanup phase starts with its own C counters after A is exhausted;
  - **outcomes (r4):** 200 → committed; 400/401/404/409/413/423 → not-committed; 5xx, network error, abort, timeout, settle deadline, or context closed in flight → unknown. Every outcome stays charged;
  - **journal-before-forward (r4; r5 wording):** the request is not forwarded until its write record (base revision, element models) is fsynced to the write journal; a crash between the reservation and that record forwards nothing (outcome `not-forwarded`);
  - **protocol (r4):** the section I interleavings as unit tests over a mock server with the route's conditional-update semantics. A late creation and a late update land before load, between load and the fence, after the fence (rejected), as duplicates, and never. Also covered: a lost cleanup response, a human edit to an owned object, and a human creation. Assertions: "clean" never with residue after draining every delayed write; the journal never marked finished unless clean; non-owned objects never deleted.
- Ownership (r5): `ownership-registry.ts` and `write-journal.ts` are separate modules, so the tests exercise the distinction itself.
  - Recording any outgoing body in the write journal never changes the registry. This is asserted after every journaled body in every case below.
  - A declared creation registers exactly one id, and only when this page's unit ids before and after the gesture differ by exactly that id and `data-selected-ids == [id]`. The intent record precedes the gesture; the registration precedes the release of any held save.
  - Saves arriving while a creation is pending are held, then released in arrival order after registration. On ambiguity they are aborted unforwarded (`not-forwarded`, still charged), and the suite stops with a report.
  - Zero new ids, two new ids, a selection mismatch, a reload between the two reads, or the attribution timeout → ambiguous: nothing registered.
  - The fence marker follows the same protocol (intent `fence-marker`); its create and delete are charged to C.
  - The guard: a body with an id on the run's unit that is neither in that page's `B0` nor registered is aborted unforwarded and stops the suite. It never registers that id.
  - Deletion only of registered ids that are present now on one of their recorded unit's pages, with `data-selected-ids == [id]` and a current model equal to one in a journaled outgoing body. A registered id found on another page → recovery pending, not deleted.
  - **Section J's cases as unit tests** over the conditional-update mock server, each with `u0` (baseline, on the unit) and `p1` (baseline, on another page) present:
    - whole-document saves carrying `p1`;
    - a human element on the unit before cleanup loads (`h1`), carried through a cleanup delete save, and through a fence-marker save;
    - a human element on another page (`h2`); a human edit to `p1`; a human edit to an owned element; an owned id found off its recorded unit;
    - a late test creation and a late update alongside those;
    - ambiguous attribution (two new ids; none); an undeclared new element.
  - Assertions: unrelated ids never enter the registry, are never deleted or changed in any commit, and survive cleanup; every test-owned id is cleaned or listed as recovery pending; "clean" never with residue after draining every delayed write; no body containing an unattributed test element is forwarded.
  - An intent without a registered id is reported, never acted on. Unregistered ids are never touched.

**`slice-d-shell-resize.test.tsx`** (reducer + commit observer)
- One COMMIT `'Resize'`; selection unchanged; one autosave.
- Zero entries and zero saves for every no-op path; document reference unchanged.
- Undo/redo restores the box and the selection.
- A locked target → same document.

**`slice-d-cursor.test.ts`** (resolver table)
- `resizing` outranks pan, hand, creation and hover, and holds through.
- Hand/Space with no resize → `grab`.
- After cancel and after blur → no stale state.
- All existing rows unchanged.

**`slice-d-inspector.test.tsx`**
- Floor matrix: normal 10 → type 3 → 4; step down from 4.3 → 4; undersized 2.5 → type 2 = no-op; type 3 → 3; ↑ → 3.5; ↓ = no-op. *(Stage 3 adds: 2.5 → 3.2, then 2.8 = no-op; legacy 2.504 and 0.004 never rounded below themselves; no history entry and an unchanged document through the shell.)*
- Keep proportions: session state; not in history; not autosaved; disabled when locked; caption present; W/H independent.

**`slice-d-creation-readout.test.tsx`**
- Pill and preview equal the committed element at random pointer paths.
- Under 3 mm → anchor dot only, no pill.
- Existing creation tests updated where they asserted the unquantized preview.

**`slice-d-overlays.test.tsx`**
- Multi → one dashed union box, no per-object outlines, no handles.
- Locked → indicator present.
- Outlines visible under Hand, hidden under creation tools.

**Battery:** all existing suites stay green (main has 36 files / 431 tests).

---

## 8 · Browser acceptance, performance, production fixture

Two suites with different purposes and blast radii. **Interaction behaviour is proved locally with zero production access (8.2). Production runs prove only what needs the real save path (8.3).**

### 8.1 Where and how
- **Where:** Ben's Mac Linux VM; Chromium, WebKit and Firefox. Never in GitHub Actions.
- **Browser gates (C-7):** each browser is recorded PASS / FAIL / NOT EXECUTED (reason). None is waived. If a browser cannot run in the VM, it runs natively on Ben's Mac from his Terminal against the same committed build and suite.
- **Pointer aiming:** pointers are aimed with the stage's `data-view` / `data-page-offsets` instrumentation (approved as internal test instrumentation, 2026-10-06). Anchor screen positions are computed from the model box and the view.

### 8.2 Local harness suite (`editor-resize-harness.spec.ts`; finding 6; mechanism subject to Q5)
**Mechanism:**
- A **fresh `git clone --no-local`** of the exact commit, containing **no `.env` files**, so no production credential exists in the process (security-operations §5).
- Built and started with `BAXTER_E2E_HARNESS=1` and placeholder public Supabase variables (as the verification battery already uses), on `next start` port 3008.
- The flag makes `page.harness.tsx` a route. It renders the **same `EditorGate`** (→ `next/dynamic` → `EditorIsland` → `EditorShell` → `SpreadStage` → Transformer) with `publicationId: 'e2e-harness'` and a fixture `docRow`. The island boots through its normal `parseEditorDoc` path.
- **Persistence is mocked in the browser:** Playwright `page.route('**/api/editor/**')` fulfils every request — PUT → `200 { revision: n + 1 }`, or `409`/`423` where a test asks for them — and records each request body. Requests to any other origin fail the test.
- Nothing reaches Supabase. Middleware's `getUser()` without a session cookie makes no request, and the placeholder URL would fail anyway.

**Cases (all three browsers):**
- **Grandfathering (AC-21):** fixtures with 2.5 × 20 and 3.2 × 3.2 rects and a 2.5 × 20 ellipse.
  - Press and cross the threshold without net change → no movement, 0 PUTs.
  - Shrink the undersized axis → stays; 0 PUTs.
  - Enlarge to 3.2 → PUT body `width: 3.2`.
  - Ratio corner (toggle and Shift) down → unchanged; up → both ≥ start.
  - Inspector: type 2 → no-op; type 3 → 3; ↑ → +1; ↓ at floor → no-op.
- **Anchor families:** all 8 anchors, side and corner; the moving edge checked against the PUT body; the fixed edge's stored number unchanged.
- **R9:** T1–T7 and drag-through; T10/T11; T13 ellipse; T17 right-page margin; T18 cross-gutter (spread fixture).
- **Ratio** via the toggle and via Shift; side handles not ratio-locked.
- **Alt:** centred hold for ≥ 100 moves, and Alt pressed/released mid-gesture (finding 1, in a browser).
- **No-op paths (0 PUTs):** anchor click; sub-threshold wiggle at three zooms; Escape mid-resize (selection kept; a second Escape deselects); window blur mid-resize; Space held over an anchor (no resize, pans, `grab` cursor, inner cursor cleared); Hand tool over an anchor.
- **Viewport freeze (AC-20):** wheel and ctrl-wheel during threshold-pending and active resize → `data-view` unchanged; resizing the browser viewport mid-gesture → no refit until release, then one; after release/Escape/blur the wheel works.
- **Locked single:** outline + indicator, no anchors. **Multi:** dashed union border, no anchors.
- **Undo/redo:** box and selection restored; PUT bodies match.
- **Release point (all browsers, Firefox the motivating case):** the last PUT body's numbers equal the pill text at release; `formatNum` strings equal.
- **Conflict mid-resize:** the next PUT answered with 409 → `readOnly` → an active resize cancels.
- **Cursor readings** over each anchor family: inner element vs wrapper.
- **S2-1 — anchor-unchanged hold with a snap target (Ben, 2026-11-04; fixture result to confirm in the browser):** a grandfathered 3.00 × 3.04 mm rect at (50, 40) on page 1 (its ratio minimum box is itself) and another element whose top edge is at 44.11 mm (1.07 mm below the rect). Bottom-right anchor, Shift held:
  1. pointer inside the rect (51.5, 41.5): the clamp holds the anchor at its corner, Konva returns early, the box stays 3.00 × 3.04 with no guide;
  2. pointer out to (53.3, 43.34): the bottom edge snaps to 44.11, box 4.06 × 4.11, guide shown;
  3. pointer back to (51.5, 41.5): the box stays 4.06 × 4.11.
  Release → the PUT body carries 4.06 × 4.11. The fixture test in `slice-d-resize-math.test.ts` records the expected boxes.
- **Space during an active resize** (AC-23, Q2 (a)): in each browser, Space pressed and released mid-resize, held through release, held through Escape, and blur — the resize, commit count, selection and next-press pan behaviour as in §7. Native activation of a focused control by Space/Enter during and after the session is checked here; jsdom cannot prove it.

**`editor-write-budget.harness.spec.ts` (r3; mocked persistence, no production):** the budget helper, the write journal and the ownership registry run against the real editor in three browsers. **Executed in stage 8A against local mocks only (§6.13); not wired into any production script; Q1 and Q6 remain unapproved.**
- With A set small (e.g. 3): exhaustion stops the action within one await; the context goes offline and then closes; the mock receives zero requests after going offline, including the editor's keepalive flush of unsaved changes (on `beforeunload` in `use-autosave.ts`; this plan said `pagehide` until 2026-11-19).
- Concurrent writes, injected with `Promise.all` in the page, never exceed the cap.
- Retries after mocked 500s consume allowance.
- A fresh cleanup context deletes only registered ids, under its own C, and a cleanup exhausting C stops and reports.
- **Late commits (r4).** The mock server is Node-side and shared by every context. It implements the route's conditional update (PUT applies iff its base revision equals the current one; 200/409) and can hold a received write and commit it later, after the browser has gone offline or its context has closed.
  - **Late creation:** the action phase creates an object. The mock receives its PUT and holds it; teardown begins (budget stop and normal end, both).
    - The held write commits (a) before the cleanup load, (b) between load and the fence, or (c) after the fence, where the mock must reject it with 409.
    - With the fence forced to fail (mock 500 on the fence, or C too small), the run must report recovery pending.
  - **Late update:** the same, with a held resize of an owned object.
  - **Assertions, after draining every held write:** the run never reports "clean" or marks its journal finished while an owned id exists in the mock document; a pending report keeps the journal unfinished and makes the next run refuse to start.
- **Ownership versus whole-document saves (r5) — planned, not executed.** The fixture has `u0` on the target unit and `p1` on another page. "Human" changes are made by the Node-side mock directly in its document, at a new revision.
  - **Other-page elements:** every PUT body the mock receives contains `p1` (asserted); `p1` never appears in the registry; after cleanup `p1` is deep-equal to the fixture.
  - **Human element at cleanup load:** the mock adds `h1` on the target unit before the cleanup context loads. The cleanup delete save carries `h1`; `h1` is not registered, not deleted and not changed.
  - **Human element through a marker save:** the same `h1`, with nothing owned left at load and one action-phase outcome forced unknown (the mock holds that write and never commits it). The marker is created through the creation protocol, registered before its save is released, then deleted: two writes from C. `h1` survives both saves unchanged.
  - **Late writes alongside unrelated elements:** a late test creation and a late resize of an owned element, held by the mock, with a human edit to `p1` and a human `h2` on another page; committed before the cleanup load, between load and fence, or after the fence (409). Owned ids are cleaned or listed as recovery pending; `p1` keeps the human's edit; `h2` survives.
  - **Ambiguous attribution:** a duplicate declared as one creation with two elements selected (two new ids), and a declared create gesture made with the Select tool still active (no new id). The held save is aborted: the mock receives no body containing the new ids, nothing is registered, and the suite stops with a report naming the intent and the before/after ids.
  - **Undeclared element:** ⌘D pressed without a declared creation. The guard aborts the next save unforwarded; the suite stops; the id is reported, never registered.
  - **Owned element changed by someone else:** the mock edits an owned element's model → not deleted; recovery pending.
  - Every case also asserts that recording a body in the write journal left the registry unchanged.

### 8.3 Production suite (minimal; needs Q1 and Q6)
Purpose: prove what only production can — the real autosave PUT, the revision guard, persistence and reload — for resize.
- **Smoke extension** (`editor-smoke.spec.ts`, first spread, its own rectangle): one corner resize; inspector W/H == the pill at release; exactly one PUT for it; undo then redo; reload with exact values. In D the smoke's cleanup moves to the same **registry-based ownership** as the acceptance suite (§8.5); its existing geometry identity becomes a consistency check only (§11 C17).
- **Acceptance** (`editor-resize-acceptance.spec.ts`, `E2E_ACCEPTANCE=1`, back cover — must be empty at the start, deleted at the end, asserted empty after a reload):
  - Create one rect and one ellipse.
  - One each: left-side resize (commits x and w); top-left free corner (commits x, y, w, h); Shift ratio corner; Alt centred; inspector W.
  - Undo + redo.
  - No-op checks with 0 PUTs: anchor click; Escape mid-resize; blur mid-resize; wheel during a resize.
  - Reload fidelity of every committed box.
  - Cleanup.

### 8.4 Performance (AC-18)
- **Target:** resize frame time ≤ 18.2 ms (≥ 55 fps; blueprint budget "Drag / resize frame rate ≥ 55 fps on reference doc", C/D) on the 30-element reference document.
- **Where:** the **harness** with the reference-document fixture (30 elements, reference-doc C composition). This needs no production writes. r1 built the document on production with ≈ 6 writes.
- **Measurement (per-commit recorder since the stage 8A correction, §6.14; the earlier `performance.mark`/`measure` design is obsolete):** the harness-only recorder `components/editor/resize-timing.ts` timestamps each resize *move* at `anchorDragBoundFunc` entry; each React *commit* of a new bounded preview claims every unclaimed move of its gesture and schedules its own animation-frame callback; a sample's latency = that callback's time − its **oldest** claimed move. Reported separately: latency (median, p95, max; move→commit and commit→callback), committed-preview cadence (commits/s), distinct frame-callback cadence and intervals, coalescing, and unserved moves. A frame callback is not proof of paint. The spec resets the recorder, then sends 120 real paced mouse moves over 2 s on the 30-element reference document.
- **Gate:** median ≤ 18.2 ms in Chromium and Firefox in the VM.
- **WebKit:** measured and reported. The VM's WebKit is software-rendered and not representative (HANDOFF §7). If its median exceeds the target, it is re-measured natively on the Mac before any conclusion.
- Exceeding the budget makes optimisation part of D (blueprint rule).
- **Measured in stage 8A (§6.13) — superseded:** that latency was the newest-mark metric (Codex's P2 #2).
- **Re-measured after the correction (§6.14), per-commit latency and cadence, Linux VM:** Chromium passes the gate (median 17.3 ms; ~59 committed previews/s, ~59 frame callbacks/s); **Firefox fails it (median 32–39 ms; 44–50 committed previews/s, 44–50 frame callbacks/s)**; the VM's WebKit makes 56–58 committed previews/s but ~5.6 frame callbacks/s (median 61–77 ms). Latency, committed-preview cadence and frame-callback cadence are different measurements. How AC-18 is measured is open (Q8).
- **Native-Mac WebKit (§6.14, Ben's M2 Pro, 2026-11-23):** median 5 ms (p95 6, max 16), 60.5 committed previews/s, 59.5 distinct frame callbacks/s — meets the numerical targets. This does **not** resolve Q8: Firefox in the VM fails the existing gate, and native Chromium and Firefox have not been measured.

### 8.5 Production writes: allowances, enforcement, ownership, recovery — needs Ben's approval (Q1 and Q6)
**No production-write test for D has run or will run before Ben approves Q1 and Q6.** Each recovery run needs its own approval.

**Estimate per browser** (unchanged from r2):
- Smoke: today's 5 PUTs + resize, undo, redo = **8** (7 action + 1 cleanup).
- Acceptance: 2 creations + 5 resizes/edits + undo + redo = **9 action** + **1 cleanup**.
- Together **≈ 19 per browser (16 action + 3 cleanup), ≈ 57 for three browsers**, all to one `editor_documents` row.

**Request classes** (decided per request in a `page.route('**/*')` handler; service workers blocked for the context so every request passes through it):

| Class | Definition | Treatment |
|---|---|---|
| **Write** | Any request to the app origin with a method other than GET/HEAD/OPTIONS whose path is `/api/editor/<fixture publication id>`: autosave PUT, create-if-absent POST, the `beforeunload` keepalive PUT. These are the only requests that can change the fixture document. | Budgeted (below). |
| **Auth** | The sign-in form's server-action POST to `/sign-in` (Supabase is called server-side). | Allowed, counted separately; at most 3 per context, beyond which the run fails. |
| **Other non-GET** | Anything else: other paths, other publication ids, other origins. | Blocked and the run fails at once. Unexpected by construction, so it is never silently allowed. |

**Phases and caps.** Each phase has its own browser context and its own counters:
- **Action:** cap A = **24** admitted writes per browser.
- **Cleanup:** cap C = **8** per browser (3 planned + 5 reserve).
- **Recovery:** cap 8, separate approval each time.

**Counters** (per phase): `attempted` (every write request reaching the handler), `admitted` (reserved against the cap and then forwarded with `route.continue()` — or, from r5, aborted before forwarding as `not-forwarded`; either way charged), `blocked` (refused at reservation and aborted with `route.abort()`). Invariants: `attempted = admitted + blocked` and `admitted ≤ cap`. `page.on('request')` cross-checks `attempted`.

**Synchronous reservation.** The write branch of the handler runs, before any `await`:
1. If the phase is closed or `admitted ≥ cap`: `blocked += 1`; signal exhaustion; `route.abort()`.
2. Otherwise: `admitted += 1` (the reservation), then `route.continue()`.

Playwright invokes route handlers on Node's single event loop, and the check-and-increment has no `await` between them, so concurrent requests cannot both pass: at most `cap` writes are ever admitted.

**Accounting:**
- An admitted write consumes allowance **whatever happens next** — 200, 409, 5xx, network error, or no answer. There are no refunds.
- A retry (the autosave retry ladder, or a re-sent keepalive) is a new request and needs a new reservation.

**Two records, kept apart (r5).** r4 took owned ids from outgoing bodies. Baxter saves the whole document (`save-payload.ts`: `{ doc, baseRevision, clientId }`), so every body also carries other pages' elements and, during cleanup, anything someone else has added. r5 therefore keeps two append-only files per run, each fsynced per record:
- **The write journal** — per outgoing write: phase, sequence number, base revision (from the body), every element id with its model, and the outcome below. It serves late-write reconciliation, the fence, and the model-consistency check before a deletion. **It never adds an id to the ownership registry.**
- **The ownership registry** — the created-by-this-run set. One record per *attributed declared creation* (below): run id, intent sequence, intent kind, target unit (label and page ids), the element id, and the page it landed on. Nothing else writes to it — not an id's presence in a snapshot, not its absence from `B0`, not its appearance after a reload.

**Journal before forwarding (r4; now the write journal).**
- After the synchronous reservation, and before `route.continue()`, the handler fsyncs the write's record to the write journal.
- The reservation stays synchronous; only the forward waits.
- A crash between reservation and record forwards nothing.

**Write outcomes (r4)** — from the route's actual contract (`route.ts`, `db.ts`). A PUT authorizes (401/404/423), reads (413/400) and validates (400), then runs one conditional `UPDATE … WHERE revision = base` that sets `revision = base + 1`. It answers 200 `{revision}`, or re-selects and answers 409 (stale base) or 404 (no row); a database error answers 500.

| State | Meaning |
|---|---|
| `pending` | admitted; no response yet |
| `committed` | 200 |
| `not-committed` | 400, 401, 404, 409, 413 or 423 — returned before the update, or because it matched no row |
| `not-forwarded` | reserved, then aborted by the harness before `route.continue()` (ambiguous attribution, the unattributed-id guard, or a crash before its record). It never reached the server (r5) |
| `unknown` | 5xx; network error; request aborted or cancelled; timeout; still pending at the settle deadline; or the context closed with it in flight |

**None of the `unknown` causes is treated as proof that the server did not commit.** The local server's handler keeps running after the browser goes away, so a write it has received can commit later. Every outcome, `not-forwarded` included, stays charged.

**End of the action phase** (normal end, failure, timeout, or budget exhaustion):
1. **Close the phase.** Every later write is blocked; the `exhausted` promise rejects, so a running action throws `WriteBudgetExhausted` at its next await (`Promise.race([action, exhausted])`). A creation still pending finishes its attribution first (or times out as ambiguous), and its held writes are released or aborted by the creation rules below.
2. **Settle.** Wait up to 30 s for every `pending` write to answer, **before** going offline. These writes are already admitted and within the cap; letting them answer turns would-be unknowns into known outcomes. Anything still pending at the deadline becomes `unknown`.
3. `context.setOffline(true)` — no further request leaves, including the editor's `beforeunload` keepalive flush — then `context.close()`. Unsaved editor state in that page is discarded with it, by design.

**Cleanup** (always, after success, failure, timeout, exhaustion or a `readOnly`/conflict state):
- It runs in a **fresh context**: a new sign-in, its own C counters, and the same enforcement. It loads the newest revision `R_load`. Reaching A therefore never prevents cleanup.
- **The fence** (needed only when some action-phase outcome is `unknown`):
  - Every action-phase write carries a base revision ≤ `R_load`, and a PUT applies only when its base equals the current revision, which only increases. So the **first cleanup write that is `committed`** leaves the revision above every action-phase base. From that moment no action-phase write — including one still in transit, or a browser-level duplicate — can ever commit.
  - That first committed write is the fence. If cleanup has nothing of ours to delete, it creates a marker object as the fence through the **declared-creation protocol** below (intent `fence-marker`; its id registered before its save is released), then deletes it under the normal deletion rules: two writes from C. The marker's saves are whole-document saves and carry everything else in the loaded document unchanged.
- **A 409 before the fence** (a late action-phase commit, or someone else's edit): reload, re-run the ownership and consistency checks below, re-plan. Each attempt counts against C.
- **After a committed fence**, reload: that document is final with respect to every action-phase write. Delete the remaining owned ids, then reload to verify.
- **"Clean" is reported, and the journal marked finished, only if all of these hold:**
  - every action-phase `unknown` was fenced by a committed cleanup write;
  - every cleanup write is `committed`;
  - the final reload shows no registered id.
- **Otherwise: recovery pending.** This covers a cleanup write whose own outcome is `unknown`, a fence not confirmed, C exhausted, or an ownership/consistency stop.
  - The journal stays unfinished.
  - The report lists each unknown write (sequence number, base revision, ids, intended change) and each remaining registered id.
  - New runs are blocked, and nothing is declared clean.
- Cleanup never restores or re-saves a whole earlier document. It only deletes registered ids through the editor.

**Ownership — the created-by-this-run set (Q6; rewritten in r5):**
- **Instrumentation:** `data-unit-element-ids` (every element id on the shown unit) and `data-selected-ids` (the current selection) on the stage wrapper — internal test instrumentation, like the approved `data-view`. **Without Q6 approval there is no automatic cleanup, and therefore no production run.** There is no geometry-only fallback.
- **`B0`, per page:** each page — action or cleanup — records the unit's ids when it loads, before its first gesture. The action page's `B0` is fsynced to the run directory (the acceptance suite also asserts it is empty). `B0` is used only by the guard below. It is never a source of ownership, in either direction: a registered id can be in a cleanup page's `B0`, and an unregistered id outside every `B0` is still not ours.
- **Declared creation** — every test step that can add an element (create a rect or ellipse, duplicate, paste) and the fence marker:
  1. **Intent first.** Fsync an intent record: run id, sequence, kind, target unit, intended geometry (for the report only).
  2. **Hold saves.** Mark the creation pending. The route handler still reserves each arriving write synchronously, but forwards none while a creation is pending. Autosave keeps one save in flight and never aborts its own request (`autosave-core.ts`), so a held save only looks like a slow network to the editor. The `beforeunload` keepalive is held the same way.
  3. **Read, act, read.** Read `before` = `data-unit-element-ids`; perform the gesture; wait up to 5 s for the unit's ids to change.
  4. **Attribute.** `fresh` = after − before. Attribution succeeds only if `fresh` is exactly one id, `data-selected-ids` is exactly `[that id]` (the editor sets the selection to exactly the new ids on create, duplicate and paste: `EditorShell.tsx` `onCreate`, `onDuplicate`, `onPaste`), and no reload or remount happened between the two reads.
     - This is attribution, not inference. The page's document changes only through our own gestures: autosave never merges server state, and a 409 is terminal with no reload (`autosave-core.ts`, `use-autosave.ts`). Exactly one declared gesture runs between the two reads.
  5. **Register, then release.** Fsync the registry record (run, intent, target unit, id, page). Then clear the pending mark and release the held saves in arrival order, each through the guard and the write journal.
  6. **Otherwise: ambiguous.** Nothing is registered. The held saves, and every later save from that context, are aborted unforwarded (`not-forwarded`: a known non-commit, still charged). The suite stops; no further test starts in that invocation. The report names the intent, the before and after ids, and the selection. Cleanup still runs for the ids already registered.
  - Geometry and absence from `B0` are never used to decide ownership.
- **The unattributed-id guard** (defence in depth; never a source of ownership). Before any write is forwarded, the handler parses `doc.pages[].elements[].id`. If the body has an id on one of the run's target-unit pages that is neither in that page's `B0` nor registered, the write is aborted unforwarded and the suite stops with a report.
  - It catches a gesture that added an element without being declared (an unexpected duplicate, say), so no unregistered test element can reach the server from the target unit.
  - Other pages are not checked against a load set. The editor's creation and re-parenting paths act only on the current unit's pages — `addElement` on a given page, `duplicateElements` on the source element's own page (the source comes from the unit's selection), `pasteElements` onto the current unit's pages, `applyMoves` only for members on the unit's pages — and the tests show and select only the target unit.
- **Later actions** on an owned element journal their intent; their bodies go to the write journal like any other.
- **Automatic deletion** happens only if **all** of these hold:
  - the id is in the ownership registry;
  - the id is present now, on one of its **recorded unit's** pages (found on any other page → recovery pending, never deleted);
  - selecting the element yields exactly `data-selected-ids == [id]`;
  - its current model equals that id's model in **some journaled outgoing body** — a committed or an unknown write. That covers a late update that did commit. Geometry is a **consistency check**, never proof of ownership.
- Deletion uses the editor's normal Delete and the revision-guarded autosave. That save is a whole-document save of the freshly loaded revision, so every unrelated element and edit in it is carried unchanged. A 409 means reload in a fresh page (with a new `B0`) and re-plan, as above.
- **Never deleted or changed by cleanup:** any unregistered id, wherever it is and however it appeared (in a `B0`, on another page, in a snapshot or a cleanup document, after a reload); and a registered element whose model matches none of our bodies (someone else changed it) or that is off its recorded unit. Registered ids among these are listed as recovery pending. Ambiguous or unattributed test elements never reach the server (their saves are aborted) and are named in the stop report. Other people's elements are simply left alone.
- **No baseline restore.** Nothing ever restores or re-saves a whole earlier document over newer changes.
- A fresh cleanup context loads the newest revision, so a concurrent human edit elsewhere causes no conflict, and the registry makes such edits irrelevant: only registered ids are touched. An edit to an owned element is caught by the consistency check.

**Interrupted runs and unknown outcomes:**
- An unfinished journal — killed run, recovery pending, or unknown outcomes — blocks new runs.
- `E2E_RECOVER=<journal>` — **only on Ben's go, each time** — opens a fresh context with the recovery cap and applies exactly the cleanup procedure above: fence, reload, ownership and consistency checks, deletion of registered ids, and the same "clean" conditions.
- Writes reserved but never forwarded (`not-forwarded`, or no write-journal record) cannot have reached the server. An intent with no registered id is reported, not acted on. Recovery takes what to delete from the registry only; the write journal serves the fence and the consistency check.
- If the journal is lost (VM reset), Ben inspects the fixture manually. Nothing is deleted by guesswork.

**Residual risk (accepted only by Ben):**
- Between a kill and a recovery, test objects remain on the fixture's back cover or first spread (one test-only document; no other publication touched).
- A fence or deletion may itself end `unknown` (a 5xx or a lost response). The run then stays recovery pending until a later approved recovery run confirms a fence.
- Admitted writes that failed still count, so a flaky network can exhaust A early. The run then stops; it does not continue.
- The guard checks only the target unit's pages. A declared gesture that also added an element on another page would not be caught; the editor's creation paths cannot do that today (§8.5 guard), and any change to them must revisit the guard.
- The fixture password exposure noted in security-operations §8 is unchanged by D.

**Requires Ben's approval:**
- running D's production suite at all (Q1);
- the A, C and recovery caps (Q1);
- the id instrumentation (Q6);
- each recovery run;
- any manual removal of unregistered or ambiguous objects — Ben does that himself;
- any change to these rules.

---

## 9 · Verification gates

### 9.1 Every commit
- A fresh linux-x64 `git clone --no-local` of the exact commit, then `npm ci`.
- **The tested tree hash equals the committed tree hash.**
- Typecheck, test-tree typecheck, lint, all suites (guard suite included), forced build, `npm run budget`, preflight 6/6, `npm audit --omit=dev` unchanged (41: 33 moderate / 8 high / 0 critical on `790ddf9`).
- Run on Node 24 (CI and Vercel) and Node 22.
- From stage 2: `node docs/evidence/slice-d-math-check.js` still passes, and the domain tests reproduce its §3.8 numbers.

### 9.2 Bundle and build (AC-19; baseline measured on `790ddf9`)

| Measure | Value | D target |
|---|---|---|
| Shared First-Load JS | 343.1 kB (baseline 342.1 kB, +986 B of +1024 B; **38 B headroom**) | **+0 B**. Any growth stops work and is reported. The budget is not raised. |
| Konva chunk (`8593.*.js`) | 193,907 B (58,602 B gzip); Transformer already inside | Unchanged |
| Editor island chunk (`3934.*.js`) | 43,953 B (13,436 B gzip) | Measured and reported; expected growth a few kB, all island-only |
| Editor route page chunk | 4,738 B | Unchanged |
| Production route list (default build, no `BAXTER_E2E_HARNESS`) | — | **Contains no `/e2e-harness` route** (checked from the build's app-path manifest); otherwise identical to the pre-change route list |

### 9.3 Per stage
Codex checkpoints at stage 0 (r1 done, r2 now), stage 2 and stage 9; the stage 1 probe report goes to Codex. Ben's answers gate stage 4 (Q2, Q7), 8A (Q5) and 8B (Q1 and Q6).

### 9.4 Final (stage 9)
- Harness suite in three browsers, recorded per browser, with performance numbers.
- Production smoke + acceptance per §8.3, with attempted/admitted/blocked counts per phase and zero residue (or a manual-recovery report) — only if Q1 and Q6 were approved.
- Hosted CI + CodeQL + Vercel preview editor check on the PR head.
- PR opened, **not merged**.

---

## 10 · Decisions, implementation choices, open questions

### 10.1 Approved (not reopened)
- D-1…D-6 as in §1; the D-4 interpretation for Space during a resize was decided as Q2 (a) (§0.10, §0.11).
- Contract #11's accepted drag-through behaviour, kept as is. Ben's recorded "hold at minimum" alternative is not adopted, per #11.

### 10.2 Implementation choices made by this plan (Codex/Ben may object; each has a reason)
1. **Integer hundredths for all grid maths** (§3.1). This is what makes "exact" provable rather than hoped for.
2. **Segments** (§3.3): fixed edges and centres are captured from `prev` when the anchor/ratio/Alt key changes, and never recomputed inside a segment.
3. **Only the active-side raw edge (free and centred axes) or the anchor position (ratio) is read from Konva** (§3.4). Konva's other edges, its centre and its ratio-projected corner derive from our rounded box.
4. **Ratio controlling axis:** snapped axis; else the larger start axis (finer pointer tracking: it moves in 0.01 steps, and the smaller axis follows within 0.005); ties per §3.5 step 5.3. The dependent size is derived and quantized.
5. **Centred scaling: exact width, centre within 0.005 mm per segment**, with `floorDiv` rounding at odd parity (G6). The alternative — an exact centre with the width forced to a parity — would change sizes the user didn't ask for.
6. **Unchanged fields emit their original stored numbers** (§3.9), so no-ops and untouched axes never rewrite stored values.
7. **The threshold is implemented in `anchorDragBoundFunc`**, using Konva's own early return. There are no extra window listeners.
8. **Preview renders unscaled node attrs** (`nodeAttrsFor`), not Konva's scale. Strokes and corner radii are content in mm and must not scale during preview.
9. **The resolver holds the gesture-start anchor's cursor** for the whole gesture, including after an accepted rename. Calm over clever.
10. **Multi selection:** a dashed union border **replaces** per-object outlines, as in the spike. The alternative is to keep per-object outlines inside the dashed border.
11. **The lock indicator is a vector padlock at constant screen size (~11 px), inset at the object's top-left, on every locked object on the unit.** The spike used an emoji at 4 mm (zoom-dependent). Emoji fonts are absent in the Linux test browsers, and a mm-sized glyph vanishes at 15% and dominates at 800%.
12. **Creation preview and pill hidden under the 3 mm click threshold** (§4.9).
13. **Clearing the inner cursor when handles become inactive** (§4.7). It is the only touch of Konva's inner element outside Konva, and it only ever sets `''`, exactly as Konva's own `mouseout`/`destroy` do. Without it, Space pressed while hovering an anchor would leave a resize cursor showing over a press that pans.
14. **Viewport freeze policy** (§4.6) — Codex's recommendation, recorded as the proposed policy: wheel suppressed from press to release or cancel; the size refit deferred to session end; native control activation blocked.
15. **Local harness mechanism** (§8.2): a build-flagged `page.harness.tsx` route, fresh clone without `.env`, persistence mocked in the browser. Subject to Q5.
16. **Interaction coverage lives in the harness; production proves persistence only** (§8.2–8.3). This cuts production writes by about half and removes production writes from performance measurement.
17. **The acceptance and harness specs are committed** (production acceptance env-gated), unlike Slice C's one-off script, so Codex can review the exact evidence.
18. **Write-budget enforcement at the network layer** with synchronous reservation against admitted writes, termination via offline-then-close, and cleanup in a fresh context (§8.5).
19. **Ratio anchor clamp at the minimum box's corner** (§3.5 step 0; r3, N1). This keeps Konva from ever renaming the anchor in one-edge ratio mode. Clamping at the minimum extent rather than at the corner itself also means Konva does not skip the move (a raw extent in [−1, 1) px) wherever the minimum box's extent is at least 1 px on screen, so a fast move past the corner still lands exactly on the minimum box. A grandfathered axis can still be small enough on screen to trigger the skip; the box then keeps its previous bounds (G9, F1). The visible behaviour is Q7.
20. **The centre is carried while Alt stays held, and the ratio scale is taken from the anchor position** (§3.3–3.5; r3, N2).
21. **Ownership only by recorded element ids**, with geometry as a consistency check (§8.5; r2 review finding 3). From r5 the ids are those registered by attributing a declared creation (choice 24).
22. **Outcome states from the route's contract, and settling before going offline** (§8.5; r3 review finding 2). Unknown is never read as not-committed.
23. **The fence: the first committed cleanup write**, or an explicit marker create-and-delete when there is nothing else to write. It relies on the route's conditional update to make every older write permanently unable to commit (§8.5).
24. **Write journal and ownership registry kept apart** (r5; replaces r4's "owned ids taken from each outgoing body"). Every outgoing body is journaled before it is forwarded, for reconciliation and consistency only. Ownership comes only from attributing a declared creation, registered before the first save containing the id is released, with saves held while a creation is pending (§8.5; r4 review finding 1).
25. **An unattributed-id guard on the target unit** (r5): an outgoing body with an id on the unit that is neither in the page's `B0` nor registered is aborted unforwarded and stops the suite. Defence in depth; it never grants ownership (§8.5).

26. **The key guard is session-owned capture listeners, not a shared `gestureActiveRef` read by `use-editor-keyboard.ts`** (stage 4, §4.5). The session that owns the gesture also owns its keyboard policy and removes its own listeners on every exit path, so the shell hook is unchanged and no flag can be left set after an exit. Every non-modifier key is stopped mid-session; page defaults are prevented for Space, Escape, Enter, arrows, Delete/Backspace, Tab and the editor's ⌘ chords.
27. **Residual suppression after the session** (stage 4, §4.5): a Space/Enter/Escape swallowed mid-session keeps its keyup — and a keyboard `click` (`detail === 0`) on the same control within the same task — suppressed after the session ends, and Escape/Enter auto-repeats stay swallowed until the keyup. A fresh (non-repeat) press ends the residual (a missed keyup); window blur and `dispose()` end all residuals. Space's keyup after the session still reaches the shell (it clears the shell's Space state).
28. **The session reports Space at its end (`onEnd.spaceHeld`); the owner syncs its own Space state from it in stage 5.** Mid-session the shell never sees Space, so its `spaceHeld` cannot flip `SpreadStage` into pan mode under a live resize.
29. **`dispose()` is silent**: unmount ends the session and its residuals with no owner callback (no preview clear, no end, no refit), because the owner is gone. Plan §4.4's "Unmount → cancel" is satisfied without dispatching.
30. **The intent threshold is one shared helper** (`pastIntentThreshold`, `INTENT_THRESHOLD_PX = 3` in `geometry.ts`); Slice C's drag now calls it (`DRAG_THRESHOLD_PX` is the same constant), with identical behaviour (Euclidean, inclusive at 3 px).
31. **The stage 2 test port's ratio clamp now calls the production `ratioAnchorClamp`** (stage 4), so the fixture carries no copy of the policy; every stage 2 expectation is unchanged.

32. **Ended sessions are kept until their key sequences finish** (stage 5, Codex §0.12): `useResizeHost` never disposes a session on release or cancel; a session detaches itself when its last residual keyup arrives, and the host forgets detached sessions at the next press. Every session still listening is disposed on unmount.
33. **The host disposes in a layout-effect cleanup**, so a synchronous unmount from inside a session callback disposes the session before that callback returns (the stage 4 correction then skips every later callback). With React's default batching the owner is still mounted while the callbacks run.
34. **Space sync:** the session swallows Space while it lives; at its end the host calls the shell's `syncSpaceHeld(end.spaceHeld)` (blur reports false). The later keyup, which the session lets through, clears it in the shell hook as before.
35. **The shell's `onResize` reads the latest document and selection through refs**, not the render closure, so a release delivered before React has re-rendered commits against current state. (Codex, §0.14: the refs are updated during render, so "current" means the latest rendered state; they do not observe queued reducer actions before render.)
36. **A cancel restores the live node imperatively** (stage 5 correction): every end that commits nothing writes the current element's `nodeAttrsFor` (scale 1) onto the node and refits the Transformer, because react-konva re-applies only changed props and a coalesced preview changes none. The current element comes from the latest rendered document (`elementById`), so a newer document is never overwritten with press-time geometry; a committed release is left to its render.
37. **The host checks its own lifetime between `onEnd`'s steps** (stage 5 correction): a `mounted` ref set in the layout effect's setup and cleared in its cleanup; a synchronous unmount inside `onSpaceSync` or `onRefit` stops the rest.
38. **Keep proportions is read once per gesture** (stage 6): at `transformstart` the adapter passes the editor-session preference to the session's `keepProportions` input and pins Konva's `keepRatio` to the same value until the session ends, so the two sides of the boundary cannot disagree mid-gesture; between gestures `keepRatio` follows the preference. The preference is editor UI state (`SET_KEEP_PROPORTIONS`), never a document change.
39. **Multi = more than one selected id** (stage 7): the dashed union covers the selected members shown on the unit, computed from the displayed boxes (so a drag moves only its movers); padlocks are derived from the document for every locked element on the unit, under every tool, at 1 / view-scale so they keep their screen size; both sit in the non-listening overlay layer.

### 10.3 Genuinely open
- **Q1 — Ben; blocks stage 8B.** Approve D's production-write allowances?
  - **A = 24 admitted test-action writes and C = 8 admitted cleanup writes per browser** (96 total ceiling for three browsers), enforced by synchronous reservation, with the counting, termination, ownership and recovery rules of §8.5.
  - A recovery run has a cap of 8 and needs your separate go each time.
  - From r4: when an outcome is unknown, cleanup may spend up to two of its C writes on a fence (a marker created and deleted). Any outcome that stays unknown leaves the run "recovery pending" and blocks new runs until an approved recovery run resolves it.
  - From r5: an ambiguous creation or an unattributed id stops the suite; the held writes are aborted before they leave the browser and stay charged.
  - Not approved yet; no production-write test runs before Q1 **and** Q6 are approved.
- **Q2 — DECIDED by Ben 2026-11-12 (§0.10): (a) finish the current resize; if Space is still held after release, enable panning.** *(The question as it was asked:)* What happens when Space is pressed **during** an active resize?
  - **Codex recommends:** *"Finish the current resize; if Space is still held after release, enable panning."*
  - Alternatives: cancel the resize when Space is pressed; or switch to panning mid-gesture (which would also need a commit-or-discard rule).
  - Slice C's drag currently behaves like the recommendation, but that is existing behaviour, not a decision for resize.
- **Q3 — Ben; non-blocking; default resize only.** Extend the in-gesture keyboard guard (§4.5) **and the viewport freeze (§4.6)** to Slice C's drag, creation and marquee? Today ⌘Z, Delete, the arrows and the wheel act mid-drag (§11 C4, C14). Recommendation: yes, as one small separate commit in D, with regression tests.
- **Q4 — RESOLVED by Ben 2026-11-18 (§0.17):** the primary caption, "Corner handles only. Shift does the same. W and H are typed separately." Implemented in stage 6 (§6.11).
- **Q5 — DECIDED by Ben 2026-11-18 (§0.21): the build-flagged `page.harness.tsx` mechanism, with the isolation and exclusion-proof requirements stated there.** Implemented and verified in stage 8A (§6.13): with Next 15.5.28 the flag-gated page extension excludes the route from a default build (route manifests, server output and a direct-URL 404 checked against the `b596b92` baseline).
- **Q6 — Ben; blocks the whole production suite (stage 8B) and any automatic cleanup.** Add `data-unit-element-ids` (every element id on the shown unit) and `data-selected-ids` (the current selection) to the stage wrapper as internal test instrumentation, like the approved `data-view`?
  - From r5, ownership comes only from attributing a declared creation with these two attributes (the unit's ids before and after, and the selection), registered before any save containing the id is forwarded (§8.5). No further attribute is requested.
  - **If Q6 is not approved, automatic cleanup and the production suite stay blocked**; the geometry fallback has been removed.
- **Q7 — DECIDED by Ben 2026-11-12 (§0.10): (a) hold the fixed corner.** *(The question as it was asked:)* When the dragged corner passes the fixed corner **with Keep proportions or Shift on (no Alt)**, should the box:
  - **(a) hold the fixed corner** — proposed (N1). The box keeps following the pointer's distance on the other axis, becomes the minimum box when the pointer is past both axes, never re-anchors, and returns exactly when the pointer comes back; or
  - **(b) re-anchor at its far corner** as r2 would have — evidenced as defective: jumps of 9.5–15.8 mm in one 0.2 mm step, the original corner lost, no exact return (§3.8 E1–E4, E12)?
  - Free (non-ratio) handles keep the accepted #11 behaviour either way, and centred (Alt) crossings are continuous either way.
  - Exercising the proposed behaviour in the stage 2 fixture does not settle Q7 (Ben, 2026-11-04).

- **Q8 — Ben; blocks stage 8A acceptance of AC-18.** The §8.4 gate (median latency ≤ 18.2 ms in Chromium and Firefox) and AC-18 (≥ 55 fps) are different measurements, and the corrected harness shows them diverging (§6.14): Chromium meets both; **Firefox in the VM fails both** (median 32–39 ms; 44–50 updates/s; its existing object drag is 44–46 rAF/s too); the VM's WebKit makes 56–58 preview updates/s but only ~5.6 frame callbacks/s, while native-Mac WebKit makes 60.5 / 59.5 at a 5 ms median. Proposed wording for Ben to accept, amend or reject:
  - *AC-18 (proposed):* "On the 30-element reference document, with real paced input, resize meets **both** (1) update cadence ≥ 55 committed previews per second and (2) median move-to-frame-callback latency ≤ 18.2 ms, in Chromium and Firefox on the reference machine. WebKit is measured natively on a Mac. A rAF callback is not treated as proof of paint."
  - and a choice of **reference machine** for Firefox: (a) keep the Linux VM as the gate (then Firefox fails and optimisation becomes part of D, per the blueprint rule); or (b) gate on native hardware (Ben's Mac) and report the VM as context.
  - **Codex's view (fresh review, 2026-11-23) — recorded, not decided:** do not adopt the wording above unchanged: committed previews per second is not fps. Keep latency, committed-preview cadence and distinct frame-callback cadence separate. Codex recommends choosing Ben's native Mac as the interactive-performance reference and measuring Chromium and Firefox there under a pre-agreed repeatable protocol (VM failures kept as diagnostics); if Ben approves a callback-based proxy, require ≥ 55 distinct resize-associated frame callbacks/s and median input-to-callback latency ≤ 18.2 ms, reporting p95/max, frame intervals and pending/unserved samples, with a fixed measurement window and a repeat-run rule; literal painted-fps acceptance needs rendering evidence.
  - **Status (2026-11-23):** native-Mac WebKit meets the numbers; Firefox in the VM fails the existing gate; native Chromium and Firefox are not measured. Neither the native WebKit result nor green CI resolves Q8. AC-18, the reference machine, thresholds, browser gating and the fps interpretation are unchanged.
  - Until Ben decides, the AC-18 acceptance item stays unresolved.
- **Q9 — Ben; recommendation only, rule unchanged.** §8.5 says cleanup is "clean" only if every cleanup write is committed, and a 409 before the fence means reload and re-plan. Implemented literally, a run whose first fence write gets a 409 (e.g. a late creation committed between load and fence), then re-plans, deletes what it owns, commits the fence and verifies, still ends **recovery pending** (a test pins this). Codex recommends a narrow amendment: a pre-fence 409 is a known non-commit and should not by itself block "clean"; only unknown or blocked writes should. The plan keeps the conservative rule (recovery pending after a pre-fence 409) until Ben authorizes a change. Not implemented.

---

## 11 · Conflicts and corrections found while planning
- **C1 — spec vs code.** Part 11 says Slice D "introduces the resolver + Konva inner-element convention". Both already exist on `main` (`cursor.ts`, `SpreadStage.tsx`). D **extends** them; the code is right and the spec text is historical.
- **C2 — contracts #11 and #19** state the inspector W/H floor as 2 mm. D-1 changes it to 4 mm with grandfathering (approved). This is recorded as **D-036** when D lands; the contract text gets an amendment note rather than a silent edit.
- **C3 — outlines under Hand.** `SpreadStage` hides selection outlines whenever the tool is not `select`, so they vanish under Hand. This contradicts #4 (hidden only under creation tools) and D-4. Fixed in stage 5.
- **C4 — no keyboard guard during gestures.** `use-editor-keyboard.ts` acts on ⌘Z, Delete, the arrows, the clipboard chords and the tool letters mid-drag. This is pre-existing and not caught by Slice C acceptance. D guards resize; Q3 covers the rest.
- **C5 — creation pill/preview.** They show the unquantized box, and a 4 mm box under the click threshold, while the commit is 0.1-quantized or default-size. Corrected (§4.9).
- **C6 — spike vs production pill precision.** The R9 spike pill displayed 0.1 mm. Production displays the exact committed values (`formatNum`, ≤ 2 dp), as AC-7 / G3 require.
- **C7 — contract #10's "≈ 0.007% worst case"** holds for ~70 mm sizes only. At the 4 mm floor, dependent-axis rounding can reach 0.125%. This plan states the true bound (G5) and promises nothing stronger.
- **C8 — Konva defaults.** `keepRatio`, `flipEnabled` and `rotateEnabled` default to `true` in 10.3.0 and are set explicitly. The readiness document's "~0 chunk delta" is confirmed: the Transformer is already in the editor's Konva chunk.
- **C9 — documents.** The handoff was stale (`main` = `351274b`; D-1…D-6 pending). It was brought to the r1 checkpoint and now to r2.
- **C10 — budget headroom.** 38 B remains after Next 15.5.28. D adds 0 B to shared JS. A future framework patch could exceed the allowance on its own, which would be Ben's budget decision, separate from D.
- **C11 — the readiness document's `resizing: boolean`** resolver input becomes `resizing: { cursor }`. The wrapper must name the directional cursor once the pointer leaves the anchor (§4.7).
- **C12 — tiny objects at low zoom.** The 7 px anchors can cover a 4 mm object entirely (4 mm × 0.51 px/mm ≈ 2 px at 15%), so a drag there needs zoom-in. This is spike-identical; it is recorded as a known limitation, not fixed.
- **C13 — (r1 claim withdrawn).** r1 said grandfathering could not be exercised in a browser. That was wrong: the local harness loads fixture documents with undersized shapes into the real editor without touching production (§8.2, AC-21).
- **C14 — wheel and viewport during gestures.** `SpreadStage.onWheel` changes the view with no gesture guard, and a viewport-size change refits the view at any time. This is pre-existing for drag, creation and marquee. D freezes the viewport for resize (§4.6); Q3 covers the rest.
- **C15 — r1 maths.** r1's centred rule drifted (finding 1), its unsnapped ratio rule exceeded its own G5 (finding 2), and its exactness claims assumed exact float arithmetic (finding 3). All are replaced in §3, with the counterexamples reproduced in the evidence script.
- **C17 — the existing Slice C smoke's cleanup** identifies its objects by geometry (C-8). That is no longer accepted as proof of ownership for D's production runs (r2 review, finding 3). D moves the smoke's cleanup to registered ids (§8.3, §8.5). Whether pre-D smoke runs should also be held to this rule is Ben's call; this plan does not run them.
- **C18 — r2's evidence model was simplified** (it kept the ratio corner's direction). The r3 port corrected it, and two algorithm defects followed (N1, N2). Model evidence still needs real-Konva confirmation in the stage 1 probe.
- **C19 — `kMin` is conservative by design.** It uses the exact ceiling of the proportional floor, so the minimum ratio box may sit 0.01 mm above a box rounding alone would allow: 5.34 × 4.01 rather than 5.33 × 4.00 for 4:3, §3.8 E10. That keeps both the exact and the stored dependent at or above the floor.
- **C20 — r3's write-outcome handling (r3 review, finding 2).** r3 charged unknown outcomes but treated a fresh cleanup context as stable, and its "offline, then close" order aborted already-admitted writes. Section I shows that handling can report "clean" while a late commit leaves residue: 64 of 360 interleavings. r4 replaces it (§8.5).
- **C22 — r4's ownership source (r4 review, finding 1).** r4 treated as owned the ids in outgoing bodies that were not in the unit's `B0`. Whole-document saves made every other page's elements — and anything someone else added before a cleanup or marker save — look owned. Section J reproduces it: with r4's rule an unrelated id is owned in all 864 runs and an unrelated element is deleted in 590. Section I had not shown it, because its model used a whole-document baseline and took owned ids only from action-phase bodies, unlike the plan's text. r5 separates the ownership registry from the write journal (§8.5).
- **C21 — browser-level PUT retries.** A browser may re-send an idempotent PUT below Playwright's interception after a connection reset, so one admitted write can reach the server twice. The conditional update allows at most one of them to commit. The budget counts the admitted request once, and the fence covers the duplicate.
- **C16 — `precision.ts` comment.** It says the commit-boundary grids make "the fixed-edge identity in contract #9's resize maths exact". That holds in integer hundredths (§3.1), not for float subtraction; the comment is corrected in the stage 2 correction commit (comment only; §6.3).

---

## 12 · Not in D
- Images (E), crop (F), text and fonts (G), lines (H), rotation, viewing modes (I).
- Multi-object resize; multi W/H.
- Page management, export.
- Moving E2E off production; running the harness in CI (a separate decision).
- `/[handle]/[slug]` outage handling.
- D-032's platform half, EasyPost keys, the security-operations §9 follow-ups.
- Dependabot #17, and the open Dependabot alerts **#86/#87** on `next` (status reported separately; no dependency change in this plan).
- Any Next.js upgrade.

---

## 13 · Document maintenance
- **r6 (2026-11-04):** Ben's decisions on F1 and F4 and the stage 2 authorization are recorded (§0.5); the evidence script and the probe are unchanged.
- **Stage 2 (2026-11-04):** §6.2 records the implementation, its verification and the two discrepancies; §3.8 is annotated (S2-2). `HANDOFF.md` is brought to the stage 2 checkpoint.
- **Stage 2 correction (2026-11-04):** §0.6, §3.2, G9, §6.3, §8.2 and §11 C16. `HANDOFF.md` updated.
- **Stage 3 (2026-11-04):** §0.7, §3.2 (zero-H explanation), §4.10, §6.4, §7. `HANDOFF.md` updated and propagated where accessible.
- **Stage 1 (2026-10-23):** the isolated probe `docs/evidence/slice-d-konva-probe/` and its results are committed beside the evidence script, and §6.1 records them. `HANDOFF.md` is brought to the stage 1 checkpoint and propagated with checksums.
- **Stage 0, r5:**
  - This plan is revised in place on `slice-d-resize`; r1 (`8042cc8`), r2 (`b30373c`), r3 (`d1f0f3d`) and r4 (`8b9b7d2`) remain in history.
  - The evidence script (`docs/evidence/slice-d-math-check.*`) gains section J; sections A–I and their output are unchanged. Its output is re-committed and is byte-identical on every run.
  - `HANDOFF.md` is brought to the r5 checkpoint and propagated byte-identical to the canonical and Vault copies, with checksums.
  - `native-publishing-slice-d-readiness.md` is left unaltered as the historical record.
- **At stage 8B:** `docs/security-operations.md` §8 gains D's measured per-browser attempted/admitted/blocked counts per phase, the write-budget rules, the write journal and the ownership-registry rules of §8.5, once approved.
- **At stage 9:**
  - `decisions.md` **D-036** — the integer-hundredths representation, segments and the centre carry, the ratio anchor clamp (per Ben's Q7 answer), precedence and tolerances (§3), and D-1's amendment of #11/#19.
  - `HANDOFF.md` Phase entry with the measured results, propagated again.
  - This plan's status line updated to "implemented on `slice-d-resize`", with Ben's acceptance decisions appended (Slice C's precedent).
