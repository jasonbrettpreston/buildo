---
id: TASK-563
title: >-
  McAdopt card: the engine's motion on the one shared engine, the loader and web
  landing moved onto it, the old exports and sample scene deleted
  (ADOPT.ENGINE-2; RR-1267, RR-1278, RR-1281)
status: BUILT
assignee:
  - '@lane-mcadoptmotion'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T23:50:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-562
references:
  - docs/reports/reviews/task-563/GROUNDER-PLAN.md
  - docs/reports/reviews/task-563/TRIAGE-PLAN.md
  - docs/reports/reviews/task-563/seat-integration-1.md
  - docs/reports/reviews/task-563/seat-reality-check-1.md
  - docs/reports/reviews/task-563/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md
  - docs/reports/lanes/2026-12-22/mcadoptmotion/GROUNDER.md
  - docs/reports/lanes/2026-12-22/mcadoptmotion/TRIAGE.md
priority: high
type: build
ordinal: 234210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the engine's motion on the one shared engine, the loader and web landing moved onto it, the old exports and sample scene deleted (ADOPT.ENGINE-2; RR-1267, RR-1278, RR-1281)

This card is ADOPT.ENGINE-2. Engine parity frames are the outputs the repo engine produces for a fixed list of inputs, committed as engine data with the name and sha256 of the mock engine file that gave the same outputs; a test holds the repo engine equal to them. This card adds the motion frames to the frames ADOPT.ENGINE-1 (task-562) wrote. It completes the one shared engine: one engine core in mobile/src/lib/ that the phone report, the loader and the web landing all run.

What it builds:
1. The mock engine's motion ported into mobile/src/lib/buildFrame.ts (403 lines, 34,353 bytes today). buildFrame.ts stays in place, because the light table admits it (src/tests/backlog/rule-lists-table.logic.test.ts:569).
2. The loader and the web landing run on the one engine.
3. The old engine exports are deleted. src/components/surfaces/web/sampleScene.ts (884 lines, 74,914 bytes) is deleted.
4. Engine parity frames for the motion.

Not on this card: the loader's page (ADOPT.LOADER, task-564); Build it on the report (ADOPT.BUILDIT, task-568); any scene, page file, mock-only text or trial data (RR-1281 as amended by RR-1289).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock; its engine files are pinned in the ADOPT.ENGINE-1 port record.

Size: expected about 304,000 bytes of review diff, stop 340,000. R 88k, D 143k, G 3k, F 44k. D = 38.4 + about 30 + 74.9 = 143.3k; deleted bytes count, because the review diff is plain git diff (scripts/analysis/rule-lists.mjs:40). Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.ENGINE-1 (task-562). Card zero (task-558) is built and folded. ADOPT.LOADER (task-564) and ADOPT.BUILDIT (task-568) wait on this card. The board rewrite sets task-16, whose one-engine job moves here, and task-537 to depend on it.

Ids claimed in the ledger: MF-151, round-292. FE ids are claimed at plan time. No migration.

Named readers: every importer of the deleted exports and of sampleScene.ts, including the web landing; every test that reads buildFrame.ts; the light table test at src/tests/backlog/rule-lists-table.logic.test.ts:569. All traced at A2 before the planner starts.

Known failure points: a missed importer of a deleted export. Unverified at registration: that the engine runs on Hermes and in the web build. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-151-1.json, docs/reports/panels/MF-151.json, docs/reports/red-evidence/MF-151/, mobile/src/lib/buildFrame.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/hooks/useParcelLookup.ts, src/components/surfaces/web/sampleScene.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, src/components/surfaces/web/landing-sample.css, mobile/__tests__/fixtures/engine/, mobile/__tests__/engineParity.logic.test.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/useParcelLookup.test.ts, src/tests/property/buildFrame.property.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/00-architecture/00_system_map.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: applies to any report frame the motion change alters; that switch subset's evidence from ADOPT.COMPARE is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [x] #3 M3: the schema check is green at the first step and at close; strict RS-13 is stated for every option touched, by whether ADOPT.GEN-1 has landed.
- [x] #4 M4: the motion shows no report field; its numbers are engine constants, with no literal in a binding.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with sampleScene.ts and the old exports named as deleted and buildFrame.ts as kept in place.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the diff holds engine code and motion parity frames only; no mock page file, mock-only text or trial data.
- [x] #8 The motion parity frames pass and a test holds buildFrame.ts equal to them, proven red on a planted change.
- [x] #9 The loader and the web landing import the one engine; no second engine copy remains.
- [x] #10 sampleScene.ts and the old exports are deleted and every importer is traced and changed or named not changed.
- [x] #11 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-563-v2 · task-563 · McAdopt card 5, ADOPT.ENGINE-2 · lane mcadoptmotion · MF-151. Cites were read at 2d43a330514dfe2428773f7da3859f9dcc5ab95b (wf2/board, task-562 folded at 251388b1b). The board head is now 168073afcc59f7a2dcb8b0e400b1845132ed4282; it moved by review records only (git diff 2d43a3305..168073afc -- mobile src scripts docs/specs is empty), so every cite holds at that head. This is the one planner fold of the round-1 ruling, docs/reports/reviews/task-563/GROUNDER-PLAN.md (Plan-Grounder-T5): folds F-1 to F-38 are applied as decided.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole. Checklist A to F is section 10, M1 to M7 section 11, the seats section 12.

Domain: Admin (mobile/ and src/components). Execution provider: claude.

==================================================================
1. WHAT THIS CARD BUILDS
==================================================================
1.1 Motion port.
- The mock's motion rules (MOTION) and size table (SIZE) are ported, typed, into mobile/src/lib/buildFrame.ts, between new marker lines "// MOTION PORT BEGIN (task-563)" and "// MOTION PORT END".
- Source: the pinned v29-motion.js (record mobile/src/constants/engine-port-record.json:26-36).
- What comes over: wrap (:20), lims (:22), needT and allow (:24-25), knots (:28-43), govern (:47-80), windows (:81-86), isRest (:87), finish (:90-92), rawT (:94), at (:96-98), PA (:19) and SIZE (:142-147).
- Shape: export function makeMotion(R = ENGINE_MOTION), plus export const MOTION = makeMotion() and export const SIZE.
- The return members liftH, rowFix, restsOn, growU and ease are imported from '@/lib/buildScene' (buildScene.ts:1481-1485) and never copied. makeMotion reads PV from its R.PV (ENGINE_MOTION.PV), the one source. (folded plan-compliance-ms-1#3 under F-24; folded integration#7 under F-24)
- The mock numbers MOTION reads go into mobile/src/constants/buildAnimation.ts:
- ENGINE_MOTION (buildAnimation.ts:428, today { grow: 14, PV: 1.875 }) gains turn 55, turnAcc 110, place 220, placeAcc 520, scale 40, scaleAcc 100, restTurn 0.5, restScale 0.3, restPlace 2, knotTurn 2, knotScale 3, knotPlace 8 and minMove 300 (v29-settings.js:9-18).
- New ENGINE_SIZES holds { Shorter, Standard, Large, narrow } (v29-settings.js:27-30).
- ENGINE_MOTION and ENGINE_SIZES sit in mobile/src/constants/buildAnimation.ts, the data module. The thresholds are data there, and none is typed in a src module (fe.47: OWED, its lock owed). (folded plan-compliance-surface-136#2 under F-22)
- noSpin and guardWindow are not ported: MOTION does not read them, page code does.
- The mock's line-1 comment (the "ADOPT INTO" header) is not copied. The scratch-mock lock bars that marker (src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts:34).
- First app callers of MOTION and SIZE are task-564 (loader camera track, locked, anchor 'end', mock page :7838) and task-568 (report moves). SIZE has no caller on screen until task-564 or task-568.

1.2 Loader on the one engine.
- buildFrame.ts stops importing the old region of buildScene.ts. It reads one shared engine instance, loaderEngine(), added below the ENGINE CORE PORT END line of buildScene.ts.
- The instance gives optionAt, turnStart, landAt, thetaAt, camAt (the port's camAt4), piecesAt, modelSVG, cityLayer, specAt, holdNow, scope, flatD, setTheta and marks (buildScene.ts:1466-1468).
- Thin functions stay in buildFrame.ts and are exported there, because the engine lacks them or its version breaks an operator ruling: marks (adds HOLD_AT, HOLD_MS and STORY_MS on top of E.marks()), sceneAt, titleAt, sampleOf, lotFillAt and rollerAt. glowOf lives below END in buildScene.ts (F-4).
- Why rollerAt stays: the engine's rollerAt (buildScene.ts:1251-1262) rises with no target and can roll back down. That breaks RR-0769 Ruled item (6), retire the roll-back (the counter never rolls back down). It also breaks the roll to the option's sample that task-499 labelled R2 (a plan label in buildFrame.ts:12, not a ruling). The repo's rollerAt honours both (buildScene.ts:425-430). (folded plan-compliance-mobile-99#1 under F-14)
- rollerAt stays thin. This is MINE, a finding against A4's four-function list. Undo: adopt the engine's rollerAt and re-pin S5 to S7.
- The loader keeps its own hold (HOLD_MS 1020), list end (35,000 ms, RR-0750 (2)) and STORY_MS 39,790 as inputs on top of the engine's marks: T_FOLD 34600, T_READY 35850, STORY_MS 38770 (scene.parity.json consts). This is scope ruling 2a, default built.

1.3 Old engine deleted (C3).
- In mobile/src/lib/buildScene.ts, lines 4-535 are deleted: the old engine and its history comments.
- Lines 1-3 (SPEC LINK) stay, and a short task-563 dated comment is added. The ENGINE CORE PORT BEGIN and END markers stay.
- Inside the port, one line, "thumbSVG, ISO_VB," with a trailing comment, goes into the instance's return object after buildScene.ts:1466. The members already exist in the closure (buildScene.ts:1352-1358) but are not returned. One line is added inside the port markers (the return member, C2), recorded in engine-port-record.json in C2; no other ported text changes. (folded plan-compliance-mobile-98#3 under F-2)
- Below END, C2 adds:
- loaderEngine();
- glowOf (F-4);
- MODEL_ROWS;
- PHONE_VIEW (= ENGINE_NUMBERS.PHONE_VIEW), added below END in C3 together with the deletion of the old export at buildScene.ts:353; the web reads it from C4.
- Below END, C3 adds export const ISO_VB and export const thumbSVG = (n) => loaderEngine().thumbSVG(n), after the old ones are deleted.
- The old rows in mobile/src/constants/buildAnimation.ts are deleted (4.4).

1.4 Web landing on the one engine.
- src/components/surfaces/web/sampleScene.ts is edited in place (scope ruling W2).
- Deleted:
- its engine copy, lines 108-465 (projection, faces, city, rows specsAll, modelSVG, thumbSVG);
- the player's own piecesAt, camAt, thetaAt, optFrame and SPECS (lines 509-607).
- Kept:
- the glue, lines 1-107 (sceneOptionsOf, sceneCoverOf, TIMING with options.each read from ENGINE_NUMBERS.BUILD_TIMING.options.each (3450; prior 2400, RR-1306), timesOf, LOT_STEPS);
- fillThumbs (466-478);
- the DOM player.
- The player calls loaderEngine() from '../../../../mobile/src/lib/buildScene' by relative path. The precedent is src/components/surfaces/web/SearchBinding.tsx:36-39.
- The web takes the engine's pace (RR-1306) and plays the engine through engineTimeOf(t, ns), which now only maps a built subset onto the engine's rows (4.5).
- Eight model rows are kept. o9 to o13 draw nothing (hasModel, sampleScene.ts:26), as today.

1.5 Motion parity frames: mobile/__tests__/fixtures/engine/motion.parity.json (new), checked by a motion block in mobile/__tests__/engineParity.logic.test.ts. A property block goes in src/tests/property/buildFrame.property.test.ts (F-30).

==================================================================
2. THE MOCK AND ITS ENGINE FILES
==================================================================
- The signed mock is phone report mock v34 (RR-1303): ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076. That equals review-v34/checks/bytes.sha.txt.
- There are no separate v34 engine or motion files. The v34 lane's src/ holds only v34-hb.js and v34.css. The page is built from v33 by exact text edits (build-v34.mjs:1-12), and none of them touches MOTION, SIZE or the engine.
- Read-only check (grep -F -x per line): every line of the three pinned files is a whole line of the v34 page. v29-engine.js 1131 lines, 0 missing; v29-motion.js 147, 0 missing; v29-settings.js 167, 0 missing. This proves presence, not order (UNVERIFIED).
- The six pinned files re-hash equal to engine-port-record.json: engine 28f5dab5..., motion e098715e..., settings c48b8751..., sections cc29e566..., sections-ext 37789bbc..., splice e0bd992d.... So no motion file differs, and the port comes from the pinned v29-motion.js.
- Record edits:
- C1: "standard" moves from v32 to v34; the prior value is kept in the dated line.
- C1: the motion entry (engine-port-record.json:32) gains portedTo "mobile/src/lib/buildFrame.ts" and its scope is extended with the 1.1 line list.
- C1: the settings scope gains ":9-18 the motion ceilings MOTION reads, :27-30 the size table".
- C1: "generator" gains the motion script.
- C1: two dated lines, the task-563 line and task-562 review#2. Review#2 says the fit frames came from ~/Buildo-scratch/lanes-20261222/mcadoptengine/fit-gen.mjs, a scratch script reading the written fit spec (plan 3.5) that was never in the repo; the claim is internal consistency with that spec.
- C2: a dated line for the return member.
- C4: a dated line for any root-typecheck fix list.
- The scratch-mock lock stays green:
- portedTo entries are tracked and under mobile/src (lock :62-66);
- no marker string goes into buildFrame.ts, the record or motion.parity.json (lock :34);
- no tracked file equals a pinned mock file;
- the generator stays outside the repo.
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "const PV = 1.875, PA = 10 / Math.sqrt(3);"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "return { liftH, rawT, finish, R, ease, lims, needT, allow, knots, govern, at, rowFix, restsOn, growU, wrap, PV, PA };"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function finish(G, end, w) { const L = lims(w), M = G.moves"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "const cls = (h) => (h >= 900 ? 'Large' : h < 770 ? 'Shorter' : 'Standard');"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "turn: 55,          /* rule 1: the camera's turn (and tilt), degrees a second, at most */"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "knots closer than this are one knot (no move shorter than this)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "stroke-width:1.2; vector-effect:non-scaling-stroke"
(The last quote is the mock's lot-line rule at report-phone-v34.html:554: a 1.2 width kept at screen size by non-scaling-stroke. The same attribute is on drawn paths, for example :2870. The mock draws the block outline in page code at v34 :6088-6090.)

==================================================================
3. SCOPE RULING RE-VERIFIED AGAINST THE FOLDED TREE
==================================================================
Measured with wc -c and sed -n (MEASURED):
- buildScene.ts lines 1-535: 38,794 B. Lines 4-535: 38,488 B. Port 536-1486: 80,056 B. Whole file 118,850 B / 1486 lines.
- buildAnimation.ts lines 1-194: 16,667 B; lines 195-287: 9,599 B. Whole file 40,636 B / 448 lines. ENGINE_NUMBERS is lines 288-448.
- sampleScene.ts lines 1-107: 9,945 B; 108-478: 32,823 B; 479-884: 32,146 B. The deletable engine is 108-465.
- buildFrame.ts: 403 lines, 34,353 B.
Where the tree differs from the ruling and the sizer:
- buildScene.logic.test.ts lines moved with task-562: S1 :74, S2 :81, S3 :94, S9 :160, S9b :174, S10 :191-192.
- web-landing.ui.test.tsx at head: split test :602-611; Option 2 strings :656-662; lis toHaveLength(10) :619; '4,137' :650; '5,420' :679; T13 :902.
- Motion frames placement: the motion frames go into a new motion.parity.json. The scope grounder's point 2e, a reading and not an operator ruling, allowed either a new motion.parity.json or role entries in the scene.parity.json mocks. The roles engine, motion and settings are already in scene.parity.json at :3, so the note's mocks-list requirement is met with no edit. (folded plan-compliance-inc-1#2 under F-15; folded plan-compliance-mobile-99#2 under F-15; folded plan-compliance-ms-1#2 under F-15; folded plan-compliance-plan-protocol#2 under F-15)
- build-animation-content.logic.test.ts does not change. It reads only kept rows (:17-21) and the planOf text pin (:99-100).
- Spec 126, 135 and 136 leave the ruling's Files line.
- Why: task-560 (ADOPT.GEN-1) is RUNNING with all three on its Files line. Trap 4 applies, and parallel edits would conflict at the fold.
- The dated note goes on mcadopt-standard.md section 1 instead.
- Undo: if task-560 folds before launch, the grounder may restore them.
- rollerAt is added to the thin functions (1.2).
- One port-internal line is added in C2, the return member (1.3).
- Line widths. The old loader's widths (task-499 lines) depend on the old modelSVG's ppu argument. The engine's modelSVG(theta, st, pieces, iso) has none (buildScene.ts:1293).
- Phone: the thin layer keeps the computed width pass with ppu. One pure function, atScreenWidth(xml, ppu), in buildFrame.ts: in every opening tag that starts with path or g, each stroke-width x becomes Math.round((x / ppu) x 1e4) / 1e4. Ellipse and circle tags are left alone, so the disc edge .6 and the crowns .5 stay in model units, as the old code and test :334 have it.
- The pass is applied to three strings: the model string, with the ppu frameOf already computes (buildFrame.ts:364); the cover pictures, with ppu = thumbXmls' scale argument, keeping its cache key; and the city string (F-3).
- It is a string pass over engine output; no ported text changes.
- Rule: RR-0787 and RR-0789 (thick perimeter lines), fix 754b094da, RR-1221 and standard 2.4 (reuse the existing pattern).
- The pass is MINE, pending the operator's device pass on vector-effect (section 17, item 1). If SvgXml honours vector-effect, a later card retires the pass by a ruling. Undo: replace the pass by vector-effect on the drawn paths and re-pin F26 to F28 (plan v1's reading).
- Web: no pass. landing-sample.css:16 already gives every stage path a screen width through non-scaling-stroke, and the web cover pictures stay in model units as today.
- (folded plan-compliance-mobile-98#1 under F-1; folded plan-ux#1 under F-1; folded regression#2 under F-1; folded plan-compliance-surface-136#1 under F-1)
- Facts found by the grounder:
- The engine's modelSVG draws no block outline; st.glow is read only at buildScene.ts:488, in the old region (F-4).
- The web's own modelSVG reads discScale, lane, block, sink and body, which the engine ignores (F-6).
- The engine pins the plate at 0.672 x 424 points from the top (buildScene.ts:1446) (F-6, F-7).

==================================================================
4. DESIGN DETAIL
==================================================================
4.1 buildFrame.ts motion region.
- BEGIN/END markers; typed with the port's Dyn convention for track objects.
- Exports: makeMotion, MOTION, SIZE, and the types MotionTrack and Governed. No DOM, no React.
- Order of arithmetic and inline literals are kept as written, so outputs equal the mock bit for bit.
- makeMotion's parameter is typed { [K in keyof typeof ENGINE_MOTION]: number }, so { ...ENGINE_MOTION, turn: 56 } (p2) and knotTurn 2.5 (p3) typecheck under the phone tsconfig. (folded integration#6 under F-33)

4.2 buildFrame.ts thin layer and rewire (C2).
- Imports:
- line 28 keeps '@/constants/buildAnimation' and gains ENGINE_MOTION, ENGINE_SIZES, ENGINE_NUMBERS and BUILD_ROLLER;
- lines 29-31 keep '@/lib/buildScene', with the names loaderEngine, glowOf, liftH, rowFix, restsOn, growU and ease.
- The '@/' specifiers are unchanged (scope ruling 4). The vi.mock aliases at buildFrame.property.test.ts:18-19 and build-animation-content.logic.test.ts:15-16 still resolve.
- const E = loaderEngine(). PHONE_VIEW is read from ENGINE_NUMBERS.PHONE_VIEW (buildAnimation.ts:418, the same 358 x 440).
- camAt becomes E.camAt(s, { W: PV.W, H: PV.H, K: 1, Hn: PV.H }), giving fy = 0.672 x 424 / 440, the old S4b pin. The gap's wider meaning is task-568's.
- The model string is built in this order:
- glowOf(th, st.glow, LN.glow) when st.glow > 0.001 (F-4);
- then E.modelSVG(th, st, E.piecesAt(s), false);
- then atScreenWidth over the whole string with frameOf's ppu.
- LN.glow is passed raw into glowOf, and the pass divides it, so the glow width is LN.glow / ppu exactly as the old code drew it.
- City string: cityXmlOf removes the one attribute ' stroke-width=".5"' from the engine city string (buildScene.ts:1053), once, cached as today.
- The SvgXml root prop strokeWidth (BuildAnimation.tsx:198) stays the width source: frame.city.stroke = ST.lines.city / ppu.
- The old city group had no width (buildScene.ts:255-257). Undo: re-pin buildFrame.logic.test.ts:346 and let the city line scale, the thick-line defect, which is not recommended.
- (folded integration#3 under F-3; folded regression#1 under F-3)
- Cover pictures: thumbXmls takes E.thumbSVG(i + 1) and applies atScreenWidth at its scale argument. It keeps the cache key and drops the ppu argument of today's call (buildFrame.ts:193). buildFrame reads ISO_VB from E.ISO_VB. At C2 the old two-argument thumbSVG export still exists below, but buildFrame no longer calls it. (folded integration#2 under F-2; folded regression#3 under F-1 and F-2)
- rollerAt, sampleOf, titleAt, lotFillAt and sceneAt move from buildScene.ts:399-430 and :70-74 unchanged in body. They read E.landAt, E.turnStart, E.firstInAt and E.specAt.
- marks() returns:
- { T_FOLD, T_READY } from E.marks();
- HOLD_AT = T_FOLD - BUILD_TIMING.fold.clear;
- HOLD_MS = max(0, list.end + list.beat - HOLD_AT);
- STORY_MS = E.marks().STORY_MS + HOLD_MS.
- planOf and listAt are unchanged (content pin :99-100).
- What visibly changes in the loader:
- The camera at rest is identical: fy = 0.672 x 424 / 440, and the stops and scales equal the old BUILD_STOPS and restScales.
- The pieces' rows move. The engine paces every piece's start and duration by BUILD_PACE 2 (buildScene.ts:751), so the label times (firstInAt, titleAt), the landing times and the counter's illustrative sample numbers change.
- The cover pictures come from the engine's thumb string at the same angles.
- The block outline is drawn by the thin layer (F-4).

4.3 buildScene.ts below END.
- loaderEngine is a memoised getter: let L: Engine | null = null; export const loaderEngine = (): Engine => (L ??= makeEngine()).
- When it builds:
- the phone builds it at the import of buildFrame.ts (const { T_FOLD, HOLD_AT, HOLD_MS, STORY_MS } = marks(), buildFrame.ts:33), and so at the import of useParcelLookup.ts;
- the web builds it at the first call inside startSample.
- The cost is accepted. An engine that throws fails every phone test at import, so it cannot ship (the parity frames run first).
- The web never imports buildFrame. The C2 commit message records the phone wide-set wall time before and after C2. A rise over 25 percent goes to the grounder at E2.
- (folded integration#4 under F-8; folded regression#4 under F-8)
- glowOf(th, op, widthPt) (C2):
- runs E.setTheta(th) and reads { BX0, BW, BD } from E.scope();
- returns the path with d = E.flatD(BX0, BX0 + BW, 0, BD, 0.36), fill none, stroke #e08a00, stroke-opacity f1(op) and stroke-width widthPt.
- This is the mock's own glow (v34 :6088-6090). The phone and the web share this one copy.
- MODEL_ROWS (C2) = ENGINE_NUMBERS.BUILD_SEQUENCES.length, a number read at import that builds no engine.
- PHONE_VIEW below END: added in C3 (the old export at buildScene.ts:353 stays through C2, so a second export of the name would not typecheck); C2 adds none.
- Later: task-537 turns loaderEngine() into a keyed getter (F-38 note).

4.4 buildAnimation.ts rows deleted in C3 (no reader left after C2):
- lines 43-50 (BUILD_PIECE_MOTION);
- lines 73-93 (BUILD_STOPS, BUILD_THETA_CITY, BUILD_THUMB_ANGLES, BUILD_CAMERA);
- lines 115-191 (BuildMaterial, BUILD_ISO_MATERIALS, the B6/In/Out types, BuildPieceRow, BuildSequenceRow, box, gab, EXIST, HOUSE, BUILD_PLINTH, BUILD_NEIGHBOURS, BUILD_TREES, BUILD_SEQUENCES).
- Total 10,303 B over 106 lines (MEASURED).
- C3 also edits the comments (:1-19, :43, :78, :94, :104, :145) that name sampleScene.ts's deleted engine copy. (folded integration#5 under F-25 and F-26)
- Kept: BUILD_TIMING, BUILD_ROLLER, BUILD_OPTION_KEYS, BUILD_CITY, BUILD_MATERIALS (ENGINE_RAW reads both by reference, buildAnimation.ts:288-300), BUILD_LI_MARK, BUILD_CARD_*, BUILD_LIST, BUILD_STAGE, ENGINE_* and SECTION_*.

4.5 Web player adapter (sampleScene.ts, C4).
- E = loaderEngine(), built at startSample's first call.
- engineTimeOf(t, ns), with ns the built options' engine numbers (o.n) and n = ns.length:
- if n is 0, it returns min(t, E.turnStart(1));
- before TIMING.options.start (7000) it returns t;
- in web option i (0-based) it returns E.turnStart(ns[j]) + (t - (TIMING.options.start + i x TIMING.options.each)), with j = min(i, n - 1). TIMING.options.each is read from ENGINE_NUMBERS.BUILD_TIMING.options.each, never typed, so the scale is 1 and on a full set the map is the identity (RR-1306);
- after the web fold it returns E.turnStart(ns[n - 1]) + E.each + (t - webT_FOLD). For ns ending in 8 this equals E.marks().T_FOLD + (t - webT_FOLD).
- (folded plan-error-paths#1 under F-12)
- The pace is the engine's (RR-1306: the sample looks like the mock; grounder ruling F-12 as amended).
- Reason: RR-1306 says the sample on the new engine looks like the mock; the mock's pace is the engine's each 3450. The web fold moves from 26,200 ms to 34,600 ms (+8.4 s), equal to E.marks().T_FOLD. The pins :583 and the seek cases :633-:680 are re-pinned with the change named (section 6).
- Undo: restore the scale E.each / TIMING.options.each and each 2400, with the prior pins kept in comments.
- The landing runs at the engine's own pace, the same as the phone loader; its length rises from 26,200 ms to 34,600 ms at the fold (RR-1306).
- (folded plan-compliance-mobile-98#2 under F-12; folded plan-ux#2 under F-12; folded reality-check#5 under F-12; folded plan-compliance-inc-1#5 under F-12)
- Known approximation: on a built subset (T13: o6, o7, o8), the engine draws each option from its own previous row n-1, not from the previous built option. This is named in the task-16 note (F-38). (folded plan-ux#3 under F-13; folded plan-compliance-surface-136#4 under F-12 and F-13)
- Camera inputs:
- The player calls E.thetaAt(te), E.camAt(te, { W, H, K, Hn: PHONE_VIEW.H }), E.piecesAt(te) and E.modelSVG(th, st, pcs, false), with te = engineTimeOf(t, ns).
- Hn is the constant phone view height 440, not the live stage height. With Hn = H the plate would sit at 285/H of the stage, 0.838 on the 340-point stage. With 440 it sits at 0.6475 of any stage height, the same fraction as the phone loader. K keeps today's formula, min(W / 358, H / 360).
- The web reads PHONE_VIEW.H and MODEL_ROWS from buildScene.ts and imports no other mobile file (scope ruling 4).
- State map from the web's ModelState to the engine:
- dz, g, disc, plinth, lot, ctx and fill pass by name;
- block becomes a glowOf(th, block, 1.5) prefix, with no ppu because the css rule gives screen width;
- body below 0.999 wraps the engine string in a group with opacity f1(body);
- sink, discScale and lane are not read by the engine and are dropped. Each is listed in c4-before-after.txt as the mock's look under RR-1306.
- The engine's camera uses its own rows and stops (RR-1248, RR-1278).
- New export webCameraOf(te, W, H) returns { s: c.s x K, fy: c.fy, ts: c.ts, y: H x c.fy }, with K = min(W / 358, H / 360). The player's render calls it. (folded regression#6 under F-6 and F-7)
- THUMB[i].p (sampleScene.ts:611-617) is set to [0, 0] for every cell. The engine's ts is the plate centre (0, -dz) (buildScene.ts:1426), and the picture is drawn with dz 0, so its plate centre is the projection origin. optFrame and the SPECS arrays are deleted with it. Undo: keep optFrame for THUMB only, rewritten over E.proj, E.setTheta and E.specAt (about +1,500 characters).
- builtShare reads E.specAt(n).pieces at the mapped tl. The city is E.cityLayer(), which takes its width from the css rule, as before.
- Cover pictures: sampleScene.ts exports its own thumbSVG(n), the engine string after three edits, and web-landing.ui.test.tsx:26 still imports it from sampleScene. The three edits:
- the root tag becomes <svg class="rc-svg" viewBox="..." preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">, with attributes in exactly the order :737 matches;
- no palette edit: the engine's crown fill and stroke stand (RR-1306); the wrapper does not touch colours;
- url(#soft) and url(#softer) become url(#lsa-soft) and url(#lsa-softer) only if the C4 red run shows a duplicate or dangling id; the iso thumbs draw no filter (buildScene.ts:522), so this edit is expected not to be needed.
- n = 0 draws the existing house. Pin :737 (the root tag) stays as written. Pins :826-834 are re-pinned to the engine's measured strings with the prior pins in comments and each change named in c4-before-after.txt (RR-1306). The engine's iso lot already draws #d98a00 at 1.3 with fill-opacity .2 (buildScene.ts:1313), so :827-828 are expected to hold.
- A pinned palette line (:829-834) that fails at the C4 red run is re-pinned to the engine's measured value, named in c4-before-after.txt. A warm colour is accepted only where it comes from an engine row. :835-838 and :841 (the lsa-defs svg, lsa-sage, lsa-sph and lsa-soft, and the css rule at landing-sample.css:79) are re-pinned: when a grep finds no url(#lsa- consumer after C4, the defs svg and that rule are removed and the pins assert their absence.
- Rule: RR-1306 (the landing sample looks like the mock; the mock wins over the earlier pinned look, RR-0545 and RR-0546; sample content stays illustrative, RR-0601 to RR-0603). Undo: restore the wrapper's palette mapping and the defs from the prior lines kept in comments, and ask the operator to re-pin. BUILD_THUMB_ANGLES equals ISO_TH (buildAnimation.ts:79, :315 against sampleScene.ts:105), so the picture angles do not change. (folded integration#1 under F-5; folded plan-ux#4 under F-5)
- hasModel reads MODEL_ROWS (buildScene.ts below END, ENGINE_NUMBERS.BUILD_SEQUENCES.length), so the server render of sceneOptionsOf builds no engine.
- Sponsor boxes: the scene draws none. The sponsor slots are drawn by ReportView.tsx from the sample json for the shown options. This card changes neither, and the shown set (thirteen cards, web-landing.ui.test.tsx:815) is pinned and unchanged. (folded plan-compliance-inc-1#1 under F-23; folded plan-compliance-surface-136#6 under F-23)
- LandingSampleAnimation.tsx loses the always-drawn 0x0 defs svg (lsa-sph, lsa-sage, lsa-soft, lsa-softer) when the C4 grep finds no consumer; landing-sample.css loses its rule at :79 with it. Both are on the Files line.

4.6 What the deletion leaves unread. BUILD_STAGE.lines edge, lot, trunk and glow stay as screen widths, read by the width pass and F26 to F28.

4.7 Motion parity frames and generator.
- File: mobile/__tests__/fixtures/engine/motion.parity.json, schema "engine-parity-motion-v1".
- mocks: [{ role "motion", sha e098715e... }, { role "settings", sha c48b8751... }], checked by mocksProblems (engineParity.logic.test.ts:38-46).
- Inputs: track keyframes plus one sampler rule in text, "S[i].t = i x 1000/60 from 0 to the last keyframe; each channel linear between keyframes; tl 0 when absent". The test and the generator share the rule, so no sampled arrays are stored.
- Outputs: scalars exact; lists and objects by sha256 of canonical JSON (canon, engineParity.logic.test.ts:31).
- Tracks, all synthetic (RR-1251):
- M1: turn only, unlocked, w 390: rest 0-300 at th 0; th 0 to 90 over 300-2300; rest to 2600.
- M2: scale only, unlocked, w 390: lz 0 to 0.4055 over 300-1300; rest to 1600.
- M3: place only, unlocked, w 360: X 0 to 160 and Y 0 to -60 over 300-900 (too fast, so f > 1); rest to 1200.
- M4: swing back, unlocked, w 390: th 0 to 40 (300-1300), 40 to 37.8 (1300-1500, a 2.2 degree swing), 37.8 to 60 (1500-2500); tl 0 to 10 over 300-2500.
- M5: locked, anchor 'end', w 390: th 128 to 116 (0-1000); rest 1000-1600; th 116 to 130 in 300 ms (1600-1900); rest to 2500; lz 0 to 0.3 with the first move.
- M6: locked, roll false, w 430: th 0 to 30, then lz 0 to 0.2, then X 0 to 40, with 400 ms rests between.
- M7: unlocked, w 360, accShare 0.8, knots ['th','tl'], tol { th: 1 }: a six-knot zigzag on th and lz over 4000 ms.
- M8: locked, w 390, then finish(G, { th: 95, tl: 0, lz: 0.1, X: 5, Y: -3 }, 390).
- M9: locked, w 390, anchor 'end', the real loader's run. th keyframes at the BUILD_CAMERA_V4 stops and lz at its scales (ENGINE_NUMBERS). One move per option every 3450 ms from 7000, rests of 400 ms, ending at the 34,600 fold (about 35,000 ms). The sampler stores no arrays.
- M10: unlocked, w 390: th 0 to 20 over 300-1000 ms, then rest to 1500. The 700 ms is under needT 1.025 s (the acceleration ceiling binds where the speed ceiling needs 0.68 s), so f is above 1. (folded reality-check#6 under F-10)
- Records:
- per track: knots (1), govern (1: sha of moves, f, small.length, end) and at() at 12 times (1: sha, th at the middle and at the end). That is 30 for 10 tracks;
- rawT at 6 times for M1, M2, M3, M4 and M7: 5;
- finish ms for M5 and M8: 2;
- lims(w) at undefined, 360, 390 and 430: 4;
- needT for d in [0, 1, 10, 90, 400] x L in { th, lz, P at 390 }: 15;
- allow for T in [0.1, 0.5, 1, 3] x the same L: 12;
- wrap at [-540, -190, -180, 0, 179, 180, 190, 540]: 8;
- ease at [-0.5, 0, 0.25, 0.5, 1.2]: 5;
- SIZE.of at (740,360), (740,390), (769,375), (770,374), (844,390), (899,430), (900,360), (932,390), (932,430): 9;
- SIZE.cls at 769, 770 and 900: 3.
- Total 93 records. Bytes expected about 14,800, high 26,500 (high if any list must be stored whole for a readable failure).
- Not exercised: guardWindow and noSpin (page code, not read by the motion file). grow is covered through rowFix by the scene frames.
- Generator: ~/Buildo-scratch/lanes-20261222/mcadoptmotion/gen-motion.mjs, scratch only, never committed.
- It reads engine-port-record.json and refuses on a missing pinned file or a sha or size mismatch for motion and settings (form of ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs:18-27).
- It runs v29-settings.js plus v29-motion.js in node:vm and computes every record in memory.
- It writes its temp file in the lane's scratch folder (mcadoptmotion, same volume) and copies it over motion.parity.json only after the whole run succeeds. A failed run leaves nothing in mobile/__tests__/fixtures/engine/. The lane checks git status is clean for that folder before staging C1. (folded plan-error-paths#3 under F-31)
- "--dry" prints counts and writes nothing. The lane runs it with node, which is not a test runner.
- Planted cases in the motion block, each red-detecting:
- p1: M1's governed moves with moves[1].b + 1e-9: the sha differs, and a firstDiff helper names move 1;
- p2: makeMotion({ ...ENGINE_MOTION, turn: 56 }) changes M1's govern sha;
- p3: knotTurn 2.5 changes M4's knots;
- p4: a wrong motion sha is refused, "role motion sha ... differs from the record";
- p5: ENGINE_SIZES with narrow 0.93 changes SIZE.of(740,360);
- p6: a frames object without "mocks" makes need() throw "parity: the motion frames lacks mocks".

4.8 Web-import proof (task-562 review#4; E1; not committed).
- Probe steps:
- add one import line, import { loaderEngine } from '../../../../mobile/src/lib/buildScene', plus a use, to sampleScene.ts;
- run npm run typecheck (root: noUncheckedIndexedAccess and exactOptionalPropertyTypes, tsconfig.json:8-9);
- record the error count for the port region (buildScene.ts 536-1486) separately from the old region (4-535), which C3 deletes, and for buildAnimation.ts;
- run npm run build and record whether the import resolves;
- restore with git checkout -- src/components/surfaces/web/sampleScene.ts;
- save docs/reports/red-evidence/MF-151/e1-web-import.txt (committed in C1).
- The first green C4 run constructs the engine in the web-landing test, which proves runtime construction.
- Port-region errors are fixed in C4 as typed fallbacks that never trigger, ix(a, i, d) as task-562 used. The parity frames prove the outputs unchanged, and each fix is listed in the port record. More than 60 fix lines, or any fix that moves a parity frame, goes to the grounder (E2).
- react-native-web: the Next build does not pass through expo-router. buildScene.ts imports only '../constants/buildAnimation' (:542), which has no import line, so the module the Expo web target lacked is not in this graph.

==================================================================
5. COMMIT SEQUENCE (each typechecks and is green on its own)
==================================================================
Hook facts:
- Pre-commit runs:
- the root typecheck;
- lint;
- "vitest related" on staged src/ and scripts/ sources (.husky/pre-commit-checks.sh:44-47, :70-83);
- the pin route (scripts/hooks/pin-tests.mjs).
- Pre-commit never runs the phone tests or the phone typecheck (pre-push does, .husky/pre-push-checks.sh:12-13).
- So before every commit the lane runs:
- npm --prefix mobile run typecheck;
- npm --prefix mobile run test:ci -- --coverage=false --silent on the phone wide set: engineParity.logic, buildScene.logic, buildFrame.logic, buildAnimation.behaviour, reportChecked.behaviour, useParcelLookup.test, trackedScreens.golden, reportScreen.mount.behaviour and reportScreen.gateStability.behaviour.
- The counts go in the commit message.
- Staging useParcelLookup.ts routes fix-tune.logic and search-reports-left.logic (pin-tests.mjs:43-52). The import swap keeps every line number.
Red evidence procedure:
- Root tests: a commit attempt with only the test file and the task file staged, and the source not yet written.
1. Write the test change only.
2. git add <test> <task file>.
3. git commit -F <message file in the lane scratch folder> 2>&1 | tee <lane scratch>/<name>.out. The hook refuses at its related run.
4. Copy the failing lines to docs/reports/red-evidence/MF-151/<name>.txt.
5. git restore --staged <test> <task file>.
6. Write the source, then make the real commit.
- The root runner is never typed by hand. A test whose import would fail typecheck first is staged in two steps (C4) so the red comes from the related run.
- Phone tests: the hook cannot run them. Red is taken with npm --prefix mobile run test:ci -- --coverage=false __tests__/<file>, the form pre-push-checks.sh:13 calls and task-562 used (docs/reports/red-evidence/MF-150/c1-s9-red.txt), with the test written and the source absent.
- Measured values: a new value is never accepted by reflection. Each is checked against the ENGINE_NUMBERS rows (buildAnimation.ts:315 on) and recorded in a before-and-after file with a one-line judgement.
Commit form:
- Subjects use task-562's form: feat(126_maxbld_surface_standard): MF-151 Cn, ...
- Messages name no register id, no M-n and no R-XX token; rows are named in words.
- Trailers:
- Operator-Ruling: RR-1248 (2026-12-21, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6797), RR-1281 (:6990), RR-1305 (:7126), RR-1292 (:7061)
- Spec-diff: <form as 562>
- Task: task-563
- McFrontend-Task: MF-151
- Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Size reading after every commit: node scripts/hooks/check-lane-close.mjs --review-diff task-563 | wc -c (deleted lines count with their "-" prefix; DIFF_ARGS --no-renames, scripts/analysis/rule-lists.mjs:40).

C0 records only.
- Subject: docs(137_mcqueue): task-563 commit 0, prereg-MF-151-1 (round 292) alone with the card file and the panel record. Form of task-562's f03f55e00.
- prereg-MF-151-1.json: schema coa-round-prereg-v1, round 292, task MF-151.
- rules [FE-05, FE-06, FE-15, FE-54], each RULED in the last cell of its Spec 135 row at the C0 parent (today :27, :28, :37, :76). The scratch-mock rule and the tunables rule read OWED (:70, :69) and are named in words only.
- rulings: RR-1248, RR-1278, RR-1281, RR-1305, RR-1292, RR-1238, RR-1221, RR-0750 and RR-1303, verbatim.
- expected_tests T1-T4 and expected_repin P1-P9 (section 6), including the fold additions.
- CoA totals copied by script from prereg-MF-157-1.json (round 298), never typed.
- expected_moves [] and expected_other_moves "no engine value moves; the system map only if its writer moves it".
- docs/reports/panels/MF-151.json: MF-150 form, class E, stage 1, verdict "PLAN RULED; OUTPUT owed", cards with RR-1305, RR-1248, RR-1281 and RR-1292 verbatim.
- Card note via the backlog CLI. No tests. Reading about 9,400.

C1 motion port.
- Subject: feat(126_maxbld_surface_standard): MF-151 C1, the engine's motion rules and size table ported typed into buildFrame.ts, their numbers and the motion parity frames.
- Files:
- buildFrame.ts (motion region only);
- buildAnimation.ts (ENGINE_MOTION, ENGINE_SIZES);
- engine-port-record.json (section 2, C1 items);
- motion.parity.json (new);
- engineParity.logic.test.ts (motion block);
- buildFrame.logic.test.ts (F10 cuts the motion region; new F10b);
- red evidence: c1-motion-red.txt, c1-motion-planted.txt, e1-web-import.txt, e1-coverage.txt.
- Red (phone): with the block and the frames written and buildFrame.ts unchanged, engineParity fails "makeMotion is not a function". F10b fails its marker refusal "motion markers: BEGIN x0, END x0".
- Re-pinned: P1. Green: the motion block, 93 frames and p1-p6. No src/ is staged; typecheck green. Reading about 53,000.

C2 loader on the one engine (old code still present).
- Subject: feat(126_maxbld_surface_standard): MF-151 C2, the phone loader drawn by the one engine, the counter, hold and list kept as its inputs.
- Files:
- buildScene.ts: the return-member line inside the port; loaderEngine, glowOf and MODEL_ROWS below END (PHONE_VIEW is not added until C3);
- engine-port-record.json: dated line for the return member;
- buildFrame.ts: thin layer, rewire, atScreenWidth, the city attribute strip, the glow prefix and the thumbXmls rewire;
- BuildAnimation.tsx:48 becomes import { sceneAt } from '@/lib/buildFrame' (one line in place);
- useParcelLookup.ts:22 becomes import { marks } from '@/lib/buildFrame' (one line in place);
- tests: buildScene.logic, buildFrame.logic, buildAnimation.behaviour, reportChecked.behaviour, useParcelLookup.test and buildFrame.property (section 6, plus the F-30 block);
- red evidence: c2-phone-red.txt, c2-property-red.txt, c2-before-after.txt, m2-compare-before.txt, m2-compare-c2.txt.
- Red, phone: buildScene.logic and buildFrame.logic re-pointed to the buildFrame exports and loaderEngine fail "is not a function" before the source lands. The measured re-pins take their Received values from a second run after the source lands. The new F27 and F28 cases fail on their planted copies.
- Red, root: buildFrame.property re-pointed and staged alone with the task file; the related run fails "frame.marks is not a function". The F-30 block tests C1 code, so it is green at first run. Its red-detecting proof is a planted property, a wrap copy shifted by 1e-6 that fc.check reports failed.
- c2-before-after.txt: one row per moved pin, with file:line, old value, new value and a judgement against the mock engine's row. The rows:
- S11 firstInAt [240, 600, 400, 500, 560, 520, 0, 240] and the S11 titles;
- S12 grow and overlap;
- S14 [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484];
- the :197-:200 arrays and F3 :219;
- the camera at eight times, old camAt against E.camAt(t, { W: 358, H: 440, K: 1, Hn: 440 }) (expected equal).
- The commit message carries the counts only.
- Re-pinned: P2 to P6. Pin route green. Reading about 89,000.

C3 old engine deleted.
- Subject: refactor(126_maxbld_surface_standard): MF-151 C3, the old phone engine and its rows deleted, the cover pictures from the one engine.
- Files:
- buildScene.ts: lines 4-535 deleted, the header comment, and the thumbSVG, ISO_VB and PHONE_VIEW (= ENGINE_NUMBERS.PHONE_VIEW) exports below END;
- buildAnimation.ts: 4.4 rows deleted and the F-25 comments edited;
- buildScene.logic.test.ts: S9 and S9b merged;
- red evidence.
- buildFrame.ts no longer imports thumbSVG or ISO_VB from buildScene.ts (C2); C3 adds no buildFrame edit.
- Red, phone: the merged S9 run before the deletion fails, because typedIn outside the port holds the old region's [0.5, 0.5, 0.5, 0.55, 0.22, 0.5] where [] is expected (c3-s9-red.txt).
- Re-pinned: P7. The root property test runs again at the C4 related run and at the station. Reading about 144,000.

C4 web landing on the one engine.
- Subject: feat(126_maxbld_surface_standard): MF-151 C4, the web landing sample played by the one engine at its pace and look, its engine copy deleted.
- Files:
- sampleScene.ts (engineTimeOf with the clamp, webCameraOf, the state map, the thumbSVG wrapper, THUMB p [0, 0], hasModel on MODEL_ROWS);
- web-landing.ui.test.tsx;
- buildScene.ts and engine-port-record.json only if E1 found root-typecheck fixes;
- LandingSampleAnimation.tsx and landing-sample.css: the dead lsa defs svg and its rule are removed when the grep finds no consumer;
- red evidence: c4-web-red-a.txt, c4-web-red-b.txt, c4-before-after.txt.
- Red, root, in two steps:
- a: the inverted split, the re-pointed Option 2 test, the wrapper's dangling-url case and the webCameraOf cases, staged with the task file; the related run fails;
- b: the engineTimeOf cases; typecheck refuses the missing export.
- c4-before-after.txt: the mid-build seek numbers re-measured and judged against the engine rows, plus the dropped sink, discScale and lane.
- Re-pinned: P8 and P9, and the RR-1306 pins (section 6). Green: the whole web-landing file; the root typecheck now covers buildScene.ts. Reading about 202,000.

C5 records and notes.
- Subject: docs(126_maxbld_surface_standard): MF-151 C5, the dated note on the standard: the motion entered and the loader and the landing run the one engine.
- Files:
- mcadopt-standard.md: one dated note on section 1 quoting RR-1248 and RR-1305, prior text kept;
- the system map only if node scripts/generate-system-map.mjs moves it (recorded "moved" or "not moved").
- No test change (mcadopt-cards.logic.test.ts:18-20 reads marker lines that stay). Reading about 204,000.
Then the station, output review and close, per E3 to E5.

==================================================================
6. EVERY PIN AND COUNT THE WORK MOVES
==================================================================
P1 (C1, C2) mobile/__tests__/buildFrame.logic.test.ts:150 `expect(typedIn(src)).toEqual([0.5, 0.7, 0.3, 0.35, 0.7, 0.3]);`.
- C1: survives, because src becomes the text outside the motion region; new F10b, a measured pin of the mock text ported as written.
- C2: re-measured, after the moved thin functions land in buildFrame.ts; the count after the move is named, with a prior-pin comment. :151 the same. (folded regression#8 under F-29)
P2 (C2) mobile/__tests__/buildScene.logic.test.ts:
- :22-48 imports: old-region names from loaderEngine(); marks, sampleOf, rollerAt and lotFillAt from '@/lib/buildFrame'; ENGINE_NUMBERS.PHONE_VIEW and BUILD_CAMERA_V4. BUILD_CAMERA, BUILD_SEQUENCES and BUILD_STOPS leave.
- :74 survives.
- :77 `expect(BUILD_SEQUENCES).toHaveLength(BUILD_OPTION_KEYS.length + 1)` re-pointed to ENGINE_NUMBERS.BUILD_SEQUENCES (value 9).
- :81 `expect(marks()).toEqual({ T_FOLD: 34600, T_READY: 35850, HOLD_AT: 34280, HOLD_MS: 1020, STORY_MS: 39790 })` survives.
- New hold assertion at :81: marks().STORY_MS equals loaderEngine().marks().STORY_MS + max(0, BUILD_TIMING.list.end + BUILD_TIMING.list.beat - (loaderEngine().marks().T_FOLD - BUILD_TIMING.fold.clear)), so a list.end retune cannot desync the hold. The literal 39790 pin stays. (folded reality-check#2 under F-9)
- :84 `const MOVE = EACH - BUILD_CAMERA.holdMs` becomes EACH - E.holdNow() (3050).
- :94 restsAt(BUILD_STOPS) becomes ENGINE_NUMBERS.BUILD_CAMERA_V4.stops (same values, buildAnimation.ts:422). :108 restScales becomes BUILD_CAMERA_V4.scales.
- :115 `const pin = (BUILD_CAMERA.pinY * BUILD_CAMERA.stageH) / PHONE_VIEW.H` becomes (BUILD_CAMERA_V4.pinY x 424) / PHONE_VIEW.H, the same number.
- New case: E.camAt at t at or after 7630 with Hn 440 and with Hn 480 gives fy x Hn equal to 0.672 x 424 in both. (folded reality-check#4 under F-32)
- :124-147 S5-S7 re-pointed (rollerAt thin). :147 toBe(0).
- :153-157 S8: thumbSVG(8) comes from the old export in C2 and from the wrapper in C3, the same string.
- :191-192 S10 re-pointed; values unchanged.
- :197 `[240, 600, 400, 500, 560, 520, 0, 240]`, :198 `[7240, 11050, 14300, 17850, 21360, 24770, 27880, 31390]` and :200: measured (BUILD_PACE 2), prior pins in a comment, rows in c2-before-after.txt.
- S12 :221 and :224 `{ 1: { max: 109.5, ... }, 8: { max: 156.8, ... } }`: the overlap case (buildScene.logic.test.ts:224) is kept. The first case widens to options 1 to 8, and the measured values are pinned with the prior pins in a comment. A planted case is added: a copy of the rows with one block shifted must report more than 0.5 m3. (folded regression#5 under F-27)
- :233-235 S13 sortCycleCount() becomes E.cyc(); the delta stays 0.
- :239 `[3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484]`: measured.
- :244 and :250-252 survive.
P3 (C2) mobile/__tests__/buildFrame.logic.test.ts:
- :28 import re-pointed (camAt, landAt, optionAt, turnStart from loaderEngine(); sceneAt, titleAt, sampleOf, marks from buildFrame; ISO_VB from buildScene). :36, :40, :194 `expect(STORY_MS).toBe(39790)`, :205 and :259 toHaveLength(19) survive.
- :219 `expect(turnStart(1) + titleAt(1)).toBe(7240)`: measured (prior 7240).
- F26 to F28 (:330-334, :343, :346, :359-361) are unchanged: the pass divides each width by ppu, so width x ppu equals BUILD_STAGE.lines.<key> as before. :334 [0.6, 0.5] stays (ellipse and circle untouched).
- New F28 case: the cover pictures' glow, edge, lot and trunk widths read at two thumbScale values.
- F27 :343 (GLOW) stays and now proves the outline survives the C3 deletion. New case: at a time before blockGlow.in, the xml holds no glow path.
- :346 stays. New F27 case: the city xml holds no stroke-width attribute on its group, and a planted copy that keeps it fails the same check.
- :351-356 and :378-382 read ISO_VB (same values -32.91, -20.86, 74.36, 45.36).
P4 (C2) mobile/__tests__/buildAnimation.behaviour.test.tsx:38 `import { landAt, marks, turnStart } from '@/lib/buildScene'` split: marks from buildFrame; landAt and turnStart from loaderEngine(). :51, :111, :114, :140-162, :172, :184-185, :197, :343-360 and :388-389 survive.
P5 (C2) mobile/__tests__/reportChecked.behaviour.test.tsx:42 and mobile/__tests__/useParcelLookup.test.ts:44 `import { marks } from '@/lib/buildScene'` become '@/lib/buildFrame'. :413 and :364 survive.
- The hook proof useParcelLookup.test.ts:375-376 (storyDoneOf false at S - 1, true at S) takes S from buildFrame's marks().
- New case with literals: storyDoneOf false at elapsedMs 39789 and true at 39790, and marks().STORY_MS toBe 39790. This proves the hook reads the thin marks(), not the engine's 38,770.
P6 (C2) src/tests/property/buildFrame.property.test.ts:
- :30-36 casts: scene gives loaderEngine; frame gives sampleOf, rollerAt and marks; rows gives ENGINE_NUMBERS. :38 marks from frame.
- :64 BUILD_CAMERA.holdMs becomes E.holdNow().
- :65 `thetaAt(t) - (BUILD_STOPS[k - 1] ?? NaN)` becomes ENGINE_NUMBERS.BUILD_CAMERA_V4.stops[k - 1], and restScales becomes BUILD_CAMERA_V4.scales.
- :67 `expect(BUILD_STOPS).toHaveLength(8)` becomes BUILD_CAMERA_V4.stops toHaveLength(8).
- :18-19 vi.mock lines unchanged.
- New motion property block (fast-check, Spec 00 section 12.12), with frame gaining MOTION and SIZE in the casts (folded plan-engineering-eng-all#1 under F-30):
- wrap(x) is in [-180, 180), and wrap(x + 360) equals wrap(x);
- ease(0) is 0, ease(1) is 1, ease is monotone and clamps outside 0 and 1;
- allow(needT(d, L), L) is at least |d| - 1e-9, needT is monotone in |d|, and allow is monotone in T;
- for arbitrary unlocked single-channel tracks, every governed move lasts at least needT of its travel, f is at least 1, and moves are time-ordered;
- SIZE.cls is monotone in height.
- Bounds: wrap [-180, 180); ENGINE_MOTION turn and turnAcc are the ceilings the duration property reads.
P7 (C3) mobile/__tests__/buildScene.logic.test.ts:
- :57 `const TYPED = [0.5, 0.5, 0.5, 0.55, 0.22, 0.5]` is deleted, with a prior-pin comment.
- :160-172 S9 and :174-188 S9b merge: outside the port typedIn equals []; inside it equals PORT_TYPED (:62, unchanged; the inserted line types no number). The refusals of :184-187 are kept.
P8 (C4) src/tests/surfaces/web-landing.ui.test.tsx:602-611 inverted: "the split: sampleScene.ts holds the glue and the player and declares no engine; it imports the one engine by relative path".
- sampleScene.ts declares none of cityLayer, specsAll, modelSVG, faces, boxS or gableS.
- It matches the relative buildScene import.
- It still declares startSample, sceneOptionsOf and timesOf.
- It has no @ts-nocheck, no React import and no 'use client'.
- :609-610 survive.
P9 (C4) web-landing.ui.test.tsx:656-662: the text search for Option 2's piece strings is replaced with a numeric deep-equal on ENGINE_NUMBERS.BUILD_SEQUENCES[2].pieces.
- It covers the six pieces: f1 to f4 and roofF2, with their grow, drop, u and d values (buildAnimation.ts:350-351).
- It covers the out map (buildAnimation.ts:359).
- The prior strings stay in a comment.
Survives in web-landing.ui.test.tsx:
- :26 (sampleScene's own thumbSVG);
- :619;
- the 5 s seek (:633-642) and the end figures '4,137' and '5,420' (:650, :679);
- :663-664;
- :737 as written (the root tag, F-5);
- :815 thirteen cards.
The mid-build seek numbers are re-measured into c4-before-after.txt.
Re-pinned in web-landing.ui.test.tsx for RR-1306 (prior pins in comments, each change named in c4-before-after.txt):
- :583 timesOf 26200, 27450, 29250 become 34600, 35850, 37650 (the lane measures; offsets over the fold as before);
- the seeks at :630-:680 keep their offset in the window: 10400 to 11450, 14100 to 17250, 24800 to 32150, 26100 to 34500, and the NaN loop :664 to [9500, 11450, 13900, 14100, 15100];
- :826-834, :835-838 and :841 as ruled in 4.5 (palette, defs svg and css rule).
New in web-landing.ui.test.tsx (C4):
- Dangling references: every url(#X) in the rendered .lsa markup has an element with id="X" in the same container.
- T13 (:902): ENGINE_NUMBERS.BUILD_SEQUENCES.length toBe 9, MODEL_ROWS toBe 9, and o9 not built. No planted 10-row copy, because hasModel reads a number, not a table. (folded regression#7 under F-28)
Unaffected by grep:
- report-no-maths.logic.test.ts:84, :274, :289;
- trackedScreens.golden.test.ts:143;
- build-animation-content.logic.test.ts:99-100;
- surface-conformance.logic.test.ts:953-969;
- search-reports-left.logic.test.ts:138-141.
No test-count pin exists for these files.

==================================================================
7. TEST PLAN FOR THE WEB LANDING (C4)
==================================================================
- P8, P9, the dangling-url case and T13 (section 6).
- engineTimeOf:
- controller.TIMING.options.each equals ENGINE_NUMBERS.BUILD_TIMING.options.each (3450; prior 2400, RR-1306);
- engineTimeOf(8200, [1..8]) is 8200;
- engineTimeOf(webT_FOLD, ns) is E.marks().T_FOLD (34600);
- engineTimeOf(5000, ns) is 5000;
- for ns [6, 7, 8], web option 1 maps into E.turnStart(6);
- ns [6, 7, 8] is finite at every option window boundary and 1 ms either side;
- ns [] is finite.
- webCameraOf, at (W, H) of (358, 440), (330, 300), (390, 340) and (1100, 340), for ns [1 to 8], [6, 7, 8] and []:
- every 100 ms of web time from 0 to the web fold, webCameraOf(engineTimeOf(t, ns), W, H) is finite, with no NaN;
- for engine time at or after options.start - reframeLead + reframeDur (7630, read from ENGINE_NUMBERS), fy equals 0.672 x 424 / 440 to 6 places, and 0.5 x H <= y <= 0.75 x H;
- at the web fold, thetaAt of the engine time equals ENGINE_NUMBERS.BUILD_THUMB_ANGLES[last built n - 1] to within 0.05 degree (the player rounds theta to 0.05, sampleScene.ts:646). For [1 to 8] and [6, 7, 8] both sides are 100. The prior ISO_TH value is kept in a comment. A gap above 0.5 degree goes to E2.
- jsdom has no layout, so the cell landing is a browser look item (section 17).
- Every seek case (:614-700) runs with no NaN, at the re-pinned times (section 6). The fold, Skip, Replay and calm cases (:700-899) run unchanged; the calm path is the Reduce Motion case.
- report-no-maths runs at the station. The root related run at C4 covers web-landing.ui and every importer of sampleScene.

==================================================================
8. A1 SIZE TABLE (review-diff bytes; tests apart and included)
==================================================================
Measuring command after every commit: node scripts/hooks/check-lane-close.mjs --review-diff task-563 | wc -c. Exempt paths per rule-lists.json exempt. Deleted lines count with prefixes.
Each size line is GUESS unless it names its measuring command. The three deleted-line rows and the file sizes are MEASURED (wc -c and sed -n at 2d43a3305); every other band is GUESS. Time estimate (GUESS): C0 0.5 h, C1 3 h, C2 5 h, C3 1.5 h, C4 4 h, C5 0.5 h. (folded plan-compliance-plan-protocol#3 under F-20)
Source (expected / high):
- buildFrame.ts: 20,000 / 28,000
- buildAnimation.ts added: 3,000 / 5,000
- buildAnimation.ts deleted (MEASURED 10,303 + 106): 10,400 / 10,400
- buildScene.ts deleted 4-535 (MEASURED 38,488 + 532): 39,000 / 39,000
- buildScene.ts added: 2,500 / 3,500
- buildScene.ts root-typecheck fixes: 0 / 20,000
- phone consumers: 600 / 1,500
- sampleScene.ts: 42,000 / 47,000
- LandingSampleAnimation.tsx: 0 / 1,000
- engine-port-record.json: 1,500 / 2,500
- Source total: 119,000 / 157,900
Tests and frames:
- motion.parity.json: 14,800 / 26,500
- engineParity motion block: 6,000 / 10,000
- buildScene.logic: 9,000 / 16,000
- buildFrame.logic: 4,000 / 9,000
- buildAnimation.behaviour: 1,000 / 3,000
- reportChecked and useParcelLookup tests: 600 / 1,500
- property test: 2,000 / 4,000
- web-landing.ui: 6,000 / 12,000
Records and docs:
- prereg, panel, red evidence: 14,000 / 18,000
- mcadopt-standard.md: 1,500 / 2,500
- system map (contingent): 0 / 12,000
Added by the grounder folds (F-11 table, carried):
- F-1, F-3, F-4 (pass, city string, glow, F28 and F27 cases): 4,000 / 7,000
- F-5 (web wrapper and its tests; the palette mapping is gone, RR-1306): 3,000 / 5,500
- F-6, F-7 (state map, webCameraOf, pins): 3,500 / 7,000
- F-8 (hook case, comment edits): 500 / 1,000
- F-9 (before and after record, hold assertion): 3,000 / 6,000
- F-10 (frames): 1,800 / 2,500 (already in the motion.parity.json row above)
- F-12 (clamp and tests; scale gone, RR-1306): 800 / 1,500
- RR-1306 (pace and look re-pins, the seek and fold pins, the defs and css removal): 3,000 / 5,500
- F-19, F-27 to F-29, F-32 (assertions): 2,500 / 5,000
- F-30 (property block): 2,500 / 5,000
- F-25, F-26 (comments, P9 form): 1,200 / 2,000
- prereg growth: 1,000 / 2,000
- Total added: about 28,000 / about 51,000
Total: about 204,000 expected / about 322,000 high, against the stop of 340,000.
- The high is under the stop by about 18,000; nothing is cut.
- The grounder rules the plan's measured rows stand over A4's pre-measurement 222k / 312k basis.
Expected path of the readings: C0 9.4k, C1 53k, C2 89k, C3 144k, C4 202k, C5 204k.
Decision point:
- A reading more than 15% over its path, or any reading over 322,000 (the high), stops new work until a grounder rules (E2). Options then: the grounder re-prices; the stop is the operator's (precedent RR-1297, 355.9k accepted on card 4); no split (RR-1238, RR-1305) and nothing cut (RR-1221).
- A reading over 340,000 is the stop.

==================================================================
9. A2 READERS (A2-READERS-tool-2.out, 2,108 lines, and READERS-PLAN.md at the review; each on the Files line or named here)
==================================================================
Importers:
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/app/(app)/parcel-tool/account.tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/app/(app)/parcel-tool/index.tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it imports useParcelLookup whose exports and line count are unchanged by the one-line import swap
mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it imports useParcelLookup whose exports are unchanged by this card
mobile/src/hooks/useTrackedLots.ts: not changed, it imports useParcelLookup whose exports are unchanged by this card
mobile/src/hooks/useWallState.ts: not changed, it imports useParcelLookup whose exports are unchanged by this card
mobile/src/components/surfaces/ReportBinding.tsx: not changed, its type import of ListWords and StoryRow from buildFrame.ts (:35) keeps both types unchanged
mobile/src/components/surfaces/ReportPageHost.tsx: not changed, it imports BuildAnimation and markXmlOf and readyParts from buildFrame, all kept with the same signatures
mobile/src/lib/buildSections.ts: not changed, it imports SECTION_MATERIALS and SECTION_SKINS (:11), which stay byte-identical
src/components/surfaces/web/StaticBinding.tsx: not changed, it imports LandingSampleAnimation (:83) whose props and export stay the same
src/components/surfaces/web/landing-sample.css: changed in C4 only to remove the dead :79 .lsa-defs rule (RR-1306); its :16 rule gives the stage paths screen width and gives .rc-th .rc-svg its box; read by the pins at web-landing.ui.test.tsx:840-841
src/tests/surfaces/report-page.ui.test.tsx: not changed, :727-730 read landing-sample.css as lines and need the cover-hiding rule (css :105) on the line after the section rule (css :104); removing the :79 rule leaves both lines adjacent
src/app/globals.css: not changed, :6 imports landing-sample.css whole and pins no line of it
scripts/analysis/gates/rule-map.mjs: not changed, it reads Spec 136 as text and this card no longer edits Spec 136
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads Spec 135 as text and this card no longer edits Spec 135
scripts/surfaces/generate-surface-handbook.mjs: not changed, it reads Spec 135 as text and this card no longer edits Spec 135
scripts/violations/generate-surface-registry.mjs: not changed, it reads Spec 126 as text and this card no longer edits Spec 126
(BuildAnimation.tsx, buildFrame.ts, buildScene.ts, useParcelLookup.ts and LandingSampleAnimation.tsx are on the Files line.)
Tests not on the Files line:
mobile/__tests__/accountPage.behaviour.test.tsx: not changed, it mocks or imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, it imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/maxbldAppGate.behaviour.test.tsx: not changed, it imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx: not changed, it imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it imports useParcelLookup; the story end it reads stays 39,790 ms
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it imports useParcelLookup; the story end it reads stays 39,790 ms
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx: not changed, it imports useParcelLookup whose exports and behaviour are unchanged
mobile/__tests__/trackedScreens.golden.test.ts: not changed, it pins BUILD_LI_MARK.d at :143 and that row stays byte-identical
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, it reads only kept rows (:17-21) and the planOf text pin (:99-100), which stays
Snapshot and golden readers:
src/tests/fixtures/surfaces/: not changed, surface goldens hold no engine output; BuildAnimation.tsx changes one import line and buildFrame keeps its exports
mobile/__tests__/fixtures/surfaces/: not changed, phone surface goldens hold no engine output and the read files keep their exports and svg imports
src/tests/fixtures/report-page/: not changed, report page props and fixtures hold no loader frame values and no page-table key moves here
src/tests/fixtures/mcbylaws-gate/: not changed, the gate driver reads Spec 135, which this card does not edit
mobile/__tests__/fixtures/account.situations.json: not changed, the light table reads it as a fixture and buildFrame.ts stays admitted at :569
mobile/__tests__/fixtures/lotMap.situations.json: not changed, situation fixture read with useParcelLookup whose behaviour is unchanged
mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, situation fixture read with useParcelLookup and the light table, both unaffected
mobile/__tests__/fixtures/tracked.situations.json: not changed, situation fixture whose readers see no export or value change from this card
mobile/__tests__/fixtures/wall.situations.json: not changed, situation fixture whose readers see no export or value change from this card
(mobile/__tests__/fixtures/engine/ is on the Files line. fit, scene and sections parity frames are carried unchanged; their writers stay ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs and fit-gen.mjs, not re-run.)
Count or pin readers:
src/tests/backlog/check-lane-close.logic.test.ts: not changed, :2640 and :2662 quote old Files lines as strings and judge no file content
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :569 and :598-599 judge fixtures; buildFrame.ts stays in place and admitted
src/tests/deepseek-exec-policy-parity.infra.test.ts: not changed, names the system map path at :74; the path is unchanged whether or not the map moves
src/tests/fix-tune.logic.test.ts: not changed, the cite-line pin on useParcelLookup.ts holds because the import swap keeps every line number
src/tests/gate-spec-diff.infra.test.ts: not changed, names the system map path at :99; no spec path is added or renamed by this card
src/tests/mcbylaws-frontend.logic.test.ts: not changed, reads Spec 135 rows at :279-439 and this card does not edit Spec 135
src/tests/mcbylaws-gate.logic.test.ts: not changed, reads Spec 135 at :566 and this card does not edit Spec 135
src/tests/non-null-assertion-comment.logic.test.ts: not changed, its count for useParcelLookup.ts (:40) stays 1; the swap adds no assertion
src/tests/spec-notes-1b.logic.test.ts: not changed, reads Specs 126 and 135 at :21-22 and this card edits neither
src/tests/spec134-resolve-bylaws.logic.test.ts: not changed, names the system map at :39; no by-law spec moves here
src/tests/surfaces/contract-binding.logic.test.ts: not changed, its pin row reads Spec 135 and scripts/surfaces/_schema/, neither edited here
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, reads Spec 136 at :494 and this card does not regenerate Spec 136
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, reads the standard's marker lines (:18-20), which the dated note leaves intact
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, reads Spec 126 at :13 and this card does not edit Spec 126
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, reads Spec 135 at :18; no register row or lock moves here
src/tests/surfaces/render-smoke.logic.test.ts: not changed, its pin row reads Spec 135 and the schema folder, neither edited here
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, the EXEMPT path at :84, :274 and :289 is still sampleScene.ts under the in-place edit (wording at :82 is task-16's, section 13)
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, reads Specs 126 and 135 at :17-19 and this card edits neither
src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts: not changed, the lock reads the port record; the new portedTo path is tracked, under mobile/src and marker-free
src/tests/surfaces/screen-fixture.ts: not changed, reads Spec 126 at :48 and builds fixtures with no engine value
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, hookLine (:138-141) and :167 hold because useParcelLookup keeps its lines
src/tests/surfaces/spec-paths.infra.test.ts: not changed, reads Specs 135 and 136 paths at :13-14; neither path moves
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, :953-969 and :1178 read BuildAnimation.tsx svg imports, which the one-line import swap keeps
src/tests/system-map.infra.test.ts: not changed, it checks the map is current; C5 runs the writer and commits any move with the card
Generated outputs:
docs/specs/02-web-admin/136_mcfrontend_handbook.md: not changed, its writer reads Spec 135, which this card no longer edits (task-560 is running on it)
(docs/specs/00-architecture/00_system_map.md is on the Files line with its writer node scripts/generate-system-map.mjs.)
Specs that left the ruled line:
docs/specs/02-web-admin/126_maxbld_surface_standard.md: not changed, task-560 is running on it (trap 4); the note goes on mcadopt-standard.md instead
docs/specs/02-web-admin/135_mcfrontend_decisions_register.md: not changed, the FE-05 exempt citation of sampleScene.ts stays true and task-560 is running on it
Readers outside one hop:
docs/specs/00-architecture/117_maxbld_brand.md: not changed, :315 names BUILD_LI_MARK, a kept row
src/components/report/ReportView.tsx: not changed, it draws the sponsor slots (:34) from the sample json and the scene draws none
Deleted rows' importers (git grep, mobile, src, scripts and docs/specs, at this head):
- buildScene.ts (old region);
- buildScene.logic.test.ts (:23-27, :77-115, :191-192);
- buildFrame.property.test.ts (:35-67).
- No other importer exists. (folded plan-compliance-ms-1#1 under F-37)
fe.53 is prose-only. Spec 126 is not changed (trap 4), so the landing page's row (11b.3 at 126:987) and the 11b.7 words (126:1070) are not changed by this card; the landing's look is kept by the wrapper (F-5). Waived by the plan grounder. (folded plan-compliance-surface-136#3 under F-22)

==================================================================
10. CHECKLIST A TO F (RR-1242), each with its result line
==================================================================
A1 Size at registration. Result:
- sized at 333k/448k on the rewrite basis (A1-SIZE-AND-DRAFT-FILES.txt);
- re-based by the scope ruling to 222k/312k (one card, RR-1305);
- re-priced after the grounder folds and RR-1306 at about 204k / about 322k (section 8). Stop 340,000. No split.
A2 Readers gathered first. Result: plan-readers exit 0, A2-READERS-tool-2.out (2,108 lines) at 2d43a3305, and READERS-PLAN.md at the review; all in section 9.
A3 Ids. Result: MF-151 and round-292 are owned in ~/Buildo-scratch/ids ("adoption card 5, ADOPT.ENGINE-2"), and no prereg-MF-151-* exists at head. No FE id is claimed: no register row is added (B4), so no FE id is due at plan time; the FE ids in the prereg rules are existing rows. (folded plan-compliance-inc-1#3 under F-16)
A4 Scope ruled. Result: A4-SCOPE-RULING.txt (RR-1305), re-verified in section 3, and the round-1 grounder ruling folded (F-1 to F-38).
A5 Spec 137 7.6. Result: "Known traps: Spec 137 §7.6 sha256:a3e9643dc17f" carried; confirm no new 7.6 text at D3.
B1 Not-changed readers traced. Result: section 9.
B2 Generators. Result:
- node scripts/generate-system-map.mjs (C5);
- gen-motion.mjs (scratch, C1);
- Spec 136's writer not run;
- the pre-commit --check list on every commit.
B3 Files line. Result: plain paths, system map included, no queue or card file.
B4 Id row. Result: no register row added; messages name no id.
B5 Size by group. Result: section 8, stop 340,000.
B6 Database. Result: none.
B7 Traps and failure paths. Result: sections 14 and 15.
B8 Queue or card file cite. Result: none.
B9 Prereg rule ids RULED. Result: FE-05 135:27, FE-06 :28, FE-15 :37 and FE-54 :76 begin RULED. FE-48 (:70) and FE-47 (:69) read OWED, named in words.
B10 Migration refresh. Result: not applicable.
Frontend Boundary Check. Result: the prereg file under scripts/analysis/bylaw-validation/coa-expected/ is the CoA record the card's Files line names (task-562's f03f55e00 did the same); no pipeline script, migration or scripts/lib file changes (Spec 00 section 10.2, 00_engineering_standards.md:223). (folded plan-engineering-eng-all#2 under F-21)
C1 Lens prompt measured. Result: done at round 1 (orchestrator).
C2 plan-readers then plan-prep dry run. Result: done at round 1; ruling quotes sit under ## RR-NNNN ( headings.
C3 Seats asked as in standard section 3 (integration, reality-check, regression). The lens set is the one scripts/analysis/rule-lists.mjs lensSet returns for this task (rule-lists.mjs:546; the review at hand ran it), with the separate plan grounder. Result: round 1 done (seat-integration-1.md, seat-reality-check-1.md, seat-regression-1.md). (folded plan-compliance-plan-protocol#1 under F-20)
C4 Grounder rules every finding before any fold. Result: GROUNDER-PLAN.md, 63 confirmed and 8 rejected.
C5 One planner fold. Result: this text, PLAN-563-v2 (v1 73,531 characters).
C6 A plan edit wipes the review block. Result: owed; re-post after any edit.
D1 Queue row before the final re-issue. Result: owed.
D2 Card notes before the fold check. Result: owed. The notes for task-564, task-568, task-537, task-16 and task-562 are written by the orchestrator (F-38, NOTES OWED).
D3 Fold check, re-issue, save, plan-prep commit. Result: owed.
D4 Name scan of the brief. Result: owed.
D5 Launch dry run, launch, one Agent call, one Task trailer per card. Result: owed.
E1 The lane copies this checklist into NEXT.md and ticks it in order. Result: owed (lane). Steps:
- First edit: the web-import probe (4.8), with the port-region error count apart from the old region's. (folded integration#9 under F-19)
- Phone coverage: npm --prefix mobile run test:ci, without coverage=false, at the first edit and at close. The percentage is recorded against the Spec 90 section 10 threshold (80 percent, 90_mobile_engineering_protocol.md:96) in e1-coverage.txt and close-coverage.txt. (folded plan-compliance-mobile-90#4 under F-19)
- Before any Green Light: a 5 to 10 item self-skeptical checklist from the governing spec section, walked against the actual files, plus 3 to 5 sibling bugs that could share a root cause (Spec 00 Pre-Review Self-Checklist, 00_engineering_standards.md:287). (folded plan-engineering-eng-all#3 under F-19)
- Phone wide set with --coverage=false for the commit runs.
- Root: the C2 related run plus the station.
- npm run typecheck and node scripts/analysis/report-schema.mjs --check green before C1.
E2 Off-list path, size over the decision point, root-typecheck fixes over 60 lines, a wall-time rise over 25 percent, an unmappable palette pin, a fold angle gap over 0.5 degree, or a contradiction: a grounder rules and the lane goes on. Result: owed.
E3 Station before the output review; the reviewer file committed before any fix. Result: owed.
E4 Reviewer brief with the close rules in full; a re-issued record takes the next number. Result: owed.
E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line. Result: owed.
E6 After the push line, no board write until he has pushed. Result: owed.
F1 Counts are taken from files; nothing is called done without its result line; UNVERIFIED items are in section 17. Result: owed at close.

==================================================================
11. FIXED ACCEPTANCE LINES M1 TO M7
==================================================================
M1: met by trap 15 and the result lines of sections 10 and 12.
M2: decided by evidence.
- The compare tool brings the report to rest with no loader (scripts/analysis/report-compare.mjs:36), but "slow" pairs with the "checking" page (:79), which may draw the loader.
- The lane runs node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out docs/reports/lanes/<date>/mcadoptmotion/compare --set subset --states slow --card task-563 at the current page-table sha.
- The compare run before C2 and the run at close decide M2. Each failed pair the card causes is fixed or ruled, and the loader frame diff is recorded. A third run is made after C2 lands and before C2 closes, on the slow state, and its result is recorded.
- The outputs are exempt. The summary lines go to m2-compare-before.txt, m2-compare-c2.txt and m2-compare-close.txt under docs/reports/red-evidence/MF-151/.
- (folded plan-compliance-ms-1#6 under F-18; folded plan-ux#5 under F-18)
M3: report-schema.mjs --check green at E1 and at close. Strict RS-13 is not applicable: task-560 has not landed, and the card touches no report option.
M4: the motion shows no report field. Its numbers are engine constants (ENGINE_MOTION, ENGINE_SIZES), and BuildAnimation.tsx gains only an import line. Inline literals occur only inside the buildFrame.ts maths region (the report-no-maths scope); none sit in a component or a prop binding. (folded plan-compliance-mobile-99#3 under F-17)
M5: at close the lane reports git diff --numstat <C0 parent>..HEAD -- mobile/src src/lib src/components (the standard's three trees; src/lib reports zero), and a second command, git diff --numstat <C0 parent>..HEAD -- mobile/__tests__ src/tests, labelled tests. (folded plan-compliance-ms-1#4 under F-17)
- Deleted: the old engine region of buildScene.ts, the old buildAnimation.ts rows, and sampleScene.ts's engine copy.
- Kept: buildFrame.ts, and sampleScene.ts as the landing's glue and player. M5 is read with AC10 and item 3 as the scope ruling's point 3 amends them: sampleScene.ts is named kept (its engine copy deleted); recorded at close. (folded plan-compliance-mobile-90#2 under F-17; folded plan-compliance-ms-1#5 under F-17)
- Reused: makeEngine, the thin layer and the glue.
M6: both seat answers are on record (section 12) and ruled by the plan grounder.
M7: the diff holds engine code, engine numbers and synthetic motion frames; no mock page file, label or trial data; no field keys. The scratch-mock lock runs at the station.

==================================================================
12. SEAT ANSWERS
==================================================================
Integration. Instruments:
- the mock (section 2);
- FIELD-TABLE-v34.md, sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f;
- the adoption plan revision 9 (card 5 :207-210);
- cards task-564, task-568, task-537 and task-16;
- plan-readers output.
Integration-1 Backward: every reader is on the line or named in section 9.
Integration-2 task-564: it needs MOTION.govern (locked, anchor 'end'), finish, at, rawT, SIZE.of, loaderEngine and E.marks(). It replaces the hold inputs kept here; only the hold arithmetic in marks() changes.
Integration-3 task-568: it needs makeEngine(cfg) (engineParity.logic.test.ts:57-65), MOTION.govern unlocked and finish. It owns 13 options against 8 rows and the height gap. This card passes Hn = 440 only.
Integration-4 task-537: it needs EngineReno (buildScene.ts:546-557) and MOTION.govern with accShare and knots. loaderEngine() must become a keyed getter (F-38).
Integration-5 task-16: the landing runs at the engine's pace (RR-1306); engineTimeOf maps a built subset only. The sponsor boxes stay in the sample json and ReportView.tsx.
Integration-6 Process: phone red is taken with the phone package script, as task-562 did (the hook never runs phone tests).
Ruled lines from the plan grounder (F-34):
- the time map is reduced to the subset seam; the pace is the engine's (F-12 as amended by RR-1306, undo given);
- the computed width pass is kept (F-1);
- rollerAt, sampleOf, titleAt, lotFillAt, sceneAt, marks and glowOf are thin functions (F-4, F-14);
- the web wrapper changes only the root tag and, if needed, filter ids; the engine's palette stands (F-5 as amended by RR-1306).
- (folded plan-compliance-mobile-90#3 under F-14, F-1 and F-12)
Reality check. Instruments: report-schema.mjs --check; the page table (read only, task-560 running); the before-and-after records c2-before-after.txt and c4-before-after.txt.
Reality-1: no mock field is shown; no schema field or stored value is added.
Reality-2: the values on screen are engine geometry and timing.
- The camera at rest is identical: fy = 0.672 x 424 / 440, and the stops and scales equal the old BUILD_STOPS and restScales.
- The pieces' rows move: BUILD_PACE 2 (buildScene.ts:751) changes the label times (firstInAt, titleAt), the landing times and the counter's illustrative sample numbers.
- The cover pictures come from the engine's thumb string at the same angles. The block outline is drawn by the thin layer (F-4).
- Each moved value is judged against the mock engine's row in c2-before-after.txt, never accepted by reflection.
- The landing runs at the engine's own pace (F-12 as amended by RR-1306); the fold moves from 26,200 ms to 34,600 ms.
- (folded reality-check#1 under F-9)
Reality-3: the counter's no-number form still rolls to the drawing's sample (sampleOf over the engine rows). Its values move (S14) and are illustrative only (buildScene.ts:396-398 text, carried to buildFrame). o9 to o13 draw the existing house on the loader and the landing (cover thumbSVG(0), no build step), which differs from mock v34's renovation loader (v34 :3672 and :4005 play RENO rows in place of the eight options) until task-537. (folded reality-check#3 under F-9 and F-38)

==================================================================
13. NOT BUILT HERE (owning card)
==================================================================
- The mock loader's timings, governed camera track and loader page: task-564.
- 13 options against 8 rows, and the stage-height gap: task-568.
- Build it on the report, the concept heart and the pressed-heart brand colour (RR-1303, RR-1304): task-568.
- Fit basis narrowing (task-562 review#3) and the fit adapters' square root (review#6): task-568.
- Renovation models, the renovation loader and the keyed engine getter: task-537.
- The landing from one real lot, a time map retune, and the subset approximation: task-16.
- report-no-maths.logic.test.ts:82 and the FE-05 note call sampleScene.ts the one web scene engine module; after this card it holds the glue and the player. The correction is owned by task-16 (note F-38); no edit here. (folded integration#8 under F-36)
- More trial material and concepts for the engine (RR-1303, "later"): no card yet; raised to the orchestrator.
- The Expo web target's react-native-web gap in the linked mobile/node_modules (source: the mcadoptengine lane REPORT.md): plan-protocol 5.6 does not apply, because it blocks neither this plan nor this card; named in 4.8; raised to the orchestrator. (folded plan-compliance-plan-protocol#4 under F-20)
- Spec 126, 135 and 136 notes: left to the grounder after task-560 folds.
- Retiring the width pass by vector-effect: a later card after the device pass.
From task-562's fold: review#2 is done in C1, review#4 at E1 and C4; review#1, #5 and #7 need no action.

==================================================================
14. FAILURE-PATH BLOCK
==================================================================
null: applies, sections 1.2, 4.5 and 6. rollerAt with a null target rolls to sampleOf (unchanged body). A null coverH keeps fit 1. A sample option with no size or no model is not built (sampleScene.ts:26-31). engineTimeOf with an empty ns returns min(t, E.turnStart(1)).
link expired: not applicable, (including a cached link that lapses later) the engine, the loader frame and the landing player use no link, signed URL or cache entry
request fails: not applicable, the engine makes no request; the loader's request failure path (useParcelLookup stageFailed, useParcelLookup.ts:287) is unchanged
row absent: applies, sections 1.4 and 4.5. An option with no engine row (o9 to o13) draws nothing (hasModel on MODEL_ROWS), and its cover cell draws thumbSVG(0), the existing house. A page row absent leaves the cover cell Loading (coverCellsOf, buildFrame.ts:111-118, unchanged). The web window index is clamped (j = min(i, n - 1)).
user not entitled: not applicable, entitlement gates the report before the loader; nothing in the engine or landing reads entitlement
Reduce Motion: applies, sections 6 and 7. The phone still frame is stillFrameOf over the engine camAt (buildFrame.ts:331-337). The web calm view (sampleScene.ts:833-866) is unchanged and tested by the existing calm cases.
read error: applies, sections 4.3 and 4.5. A throw at frame time is caught by the frame loop's try/catch, which calls onFailed (BuildAnimation.tsx:168-178). A throw while the engine is built happens at the import of buildFrame.ts on the phone (every phone test fails, deterministic, so it cannot ship) and inside startSample on the web, where the effect fails as before and the landing keeps its server markup (fe.54: the static sample stays, no blank). (folded plan-compliance-surface-136#5 under F-8)

==================================================================
15. KNOWN TRAPS BLOCK
==================================================================
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 6. Each pin moves in one commit only:
- F10 in C1 (cut) and C2 (re-measured, P1);
- the S-values, the F27 and F28 cases and the hook case in C2;
- S9 in C3;
- web pins in C4.
- No test count is pinned for these files.
2: applies, sections 5 and 10 B2. The system map and its writer are on the Files line. Spec 136 does not move. The motion frames' scratch generator is named in 4.7.
3: applies, section 5. No M-n, LC-n, R-XX, INV-n, BOOT-1 or FE token in any commit message.
4: applies, sections 3 and 9. Cites re-read at 2d43a3305 and held at 168073afc. The running task-560's files are not cited by line and left the Files line.
5: not applicable, no page-table key is added or removed; the card changes engine code, frames and the landing player only
6: not applicable, the only added file is motion.parity.json under mobile/__tests__/, which chk3 counts as a test (policy-checks/lib.mjs:18)
7: applies, section 6. Every pin found by grep is on the Files line and re-pinned with prior-pin comments. :737 is kept; the look and pace pins (:583, :630-:680, :826-841) are re-pinned under RR-1306.
8: applies, sections 4.3 and 4.5:
- hasModel reads MODEL_ROWS, a number fixed at import;
- loaderEngine memoises its first build (at buildFrame import on the phone, at startSample on the web);
- the engine's pin mode is 'options' from construction (buildScene.ts:1400);
- reduceMotion is read from matchMedia at start (sampleScene.ts:833).
9: applies, section 9. The scene, sections and fit frames are unchanged, with their writers named. motion.parity.json's writer is gen-motion.mjs.
10: applies, the Files line is written once, in the Description, and is not repeated in this plan.
11: applies, section 5 C0. Each record is written once; a second write takes the next number.
12: applies, section 3. No layout changes. STAGE_ASPECT 358/440 (buildFrame.ts:399) holds. The landing keeps .lsa --stage-h and the 360 px rule (web-landing.ui.test.tsx:539). Phone lines keep screen width through the computed pass; web stage lines through landing-sample.css:16. The landing plate sits at 0.6475 of any stage height (Hn 440).
13: not applicable, no placeholder or no-value copy is added; Not yet evaluated and Loading stay the existing content keys
14: applies, section 13. task-562's review#2 and review#4 are done here; review#3 and review#6 go to task-568. The other cards' notes are in NOTES OWED (F-38).
15: applies, sections 10, 11 and 12. The standard is applied whole.

==================================================================
16. DATABASE, IDS, RULINGS
==================================================================
Database: adds no table, the card changes engine code, its numbers, test frames and the landing player only; no migration and no SQL
Ids claimed: MF-151
Ruling: RR-1248 "The policy is one engine as we have done with Mock"
Ruling: RR-1305 "I'll take your recommendation on split ruling for task-563"
Ruling: RR-1281 "1 and 2 yes but i'm not sure about an entire tooling card"
Ruling: RR-1278 "Its engine files enter the repo once, as the one shared engine"
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree"
Ruling: RR-0750 "(2) List ends at 35s"
Ruling: RR-1303 "Let's sign off on the mock"
Ruling: RR-1303 "add more trial material and concepts for the engine - can we also add this later"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1221 "we need to work all this work"
Ruling: RR-1220 "My preference is preplanned checklists and gathering all the files in advance"
Ruling: RR-1242 "are A thru F in the plan"
Ruling: RR-1251 "no user will ever see these"
Ruling: RR-1267 "reduce the code - reduce the errors"

==================================================================
17. OPERATOR-ONLY AND UNVERIFIED
==================================================================
Operator-only items (device pass; none is a close gate):
1. The phone device pass on Hermes. It checks the lines at screen width drawn by the computed pass, the motion code running, and whether react-native-svg's SvgXml honours vector-effect (to retire the pass). Pass mark: 30 frames a second with no stall over 100 ms on a Release build (Spec 90 section 12, dated 2026-12-04, 90_mobile_engineering_protocol.md:112). The figure is recorded in docs/reports/red-evidence/MF-151/device-pass.txt. (folded plan-compliance-mobile-90#5 under F-35)
2. A browser look at the landing at 360 and 1280 pixels wide. It checks that the sample reads like the mock (RR-1306): the fold landing in its cell, the plate's vertical place, and the engine's pace, with the turntable scale-in, lane slide and neighbour sink dropped.
- The default is built and pending these items. If either pass finds a fault, the lane's fix is a follow-up under the same card ruling.
UNVERIFIED (each measured at the step named):
- the root tsc on the port region, and next build resolving the import (E1);
- S11, S12, S14 and F3 :219 on the engine rows; S1 length 9, S7 :147 0, and S13 delta 0 (C2);
- camAt at Hn 440 reproducing old camAt at all eight times (C2 record);
- the engine iso palette against the re-pinned :826-838 (C4 red run, RR-1306);
- thetaAt at the fold equalling the thumb angle to 0.05 degree (C4);
- the jsdom seeks at 5 s, 10.4 s, 14.1 s, 24.8 s and 26.1 s under the time map (C4);
- whether report-compare's checking page draws the loader (M2 runs);
- whether SvgXml honours vector-effect (device pass; the pass does not depend on it);
- the order of the pinned lines inside the v34 page;
- the position of Spec 126 11b.3's landing row and the 11b.7 words (read as headings only);
- the meaning of the 440 against 424 gap (task-568);
- the phone wide-set wall time after C2 (C2 message).

Plan review round 1: 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-563/GROUNDER-PLAN.md; triage docs/reports/reviews/task-563/TRIAGE-PLAN.md
plan-compliance-mobile-98#1 MED folded folded plan-complian
plan-compliance-mobile-98#2 MED folded folded plan-complian
plan-compliance-surface-136#1 MED folded folded plan-complian
plan-engineering-eng-all#1 HIGH folded folded plan-engineer
plan-engineering-eng-all#3 MED folded folded plan-engineer
plan-ux#1 HIGH folded folded plan-ux#1 und
plan-ux#2 MED folded folded plan-ux#2 und
integration#1 HIGH folded folded integration#1
integration#2 HIGH folded folded integration#2
integration#3 HIGH folded folded integration#3
integration#4 MED folded folded integration#4
integration#5 MED folded folded integration#5
reality-check#1 MED folded folded reality-check
reality-check#3 MED folded folded reality-check
reality-check#6 MED folded folded reality-check
regression#1 HIGH folded folded regression#1
regression#2 HIGH folded folded regression#2
regression#3 MED folded folded regression#3
regression#4 MED folded folded regression#4
regression#5 MED folded folded regression#5
regression#6 MED folded folded regression#6
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-562 plan PLAN-562-v2; scope follow-up ruling 4a): growU, restsOn and PV enter with rowFix in task-562 (rowFix calls growU and restsOn, v29-motion.js:109, :118, :122; growU reads PV and R.grow). They are exported once from mobile/src/lib/buildScene.ts and mobile/src/constants/buildAnimation.ts, and this card imports them rather than copying them. PA stays with this card: it is read only by needT and allow (v29-motion.js:24-25), which this card ports. The old engine region in buildScene.ts is delimited by ENGINE CORE PORT markers. buildScene.logic.test.ts S9 reads the old region and S9b reads the port; the two merge when this card deletes the old code. The web line of AC14 is re-answered here.

Dated note 2026-12-22 (from task-562's plan): PV enters task-562 with growU, restsOn and xy; PA stays here. The engine files import buildAnimation by relative path, so the web landing reads them by relative path; the root tests' vi.mock aliases still apply to buildFrame.ts's own imports. EngineConfig.lot is metres; the schema has no lot depth and no lane field; the phone page holds display text, not numbers, so do not parse it. Settle with task-568 the report's 13 options against the engine's 8 rows and the height gap. Motion frames add roles to the mocks list of scene.parity.json and append to the motion entry's scope and portedTo (an array of repo paths) in engine-port-record.json. The web landing re-answers the web line of AC14.

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the landing sample draws one sponsor box per shown option after the ad_position_1 rename; this card inherits that when it moves the landing onto the shared engine.

Dated note 2026-12-22 (scope grounder for task-563, RR-1238, RR-1292, RR-1305; not an operator ruling, each point has its undo): (1) Size re-based with tests (the review diff counts tests): expected about 222,000, high about 312,000, stop 340,000; one card, no split. (2) The loader keeps its hold, list end and STORY_MS 39,790 as inputs over the engine's marks; the mock loader's timings are task-564's. (3) sampleScene.ts is edited in place; AC10 and item 3 read: the engine copy in it is deleted; the file stays as the landing's glue and player (a renamed file counts twice in the review diff and would pass the stop). Undo: rename later as its own card. (4) The web imports buildScene.ts by relative path; buildFrame.ts's two @/ lines are not changed. The whole ruling is at lanes-20261222/adopt563/A4-SCOPE-RULING.txt.

2026-12-22 taken on the board at lane launch (lane mcadoptmotion, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptmotion, branch wf2/mcadoptmotion), RR-0240

2026-12-22 commit 0 (lane mcadoptmotion): prereg-MF-151-1.json (round 292) and docs/reports/panels/MF-151.json land alone with this card file; the CoA totals are copied by script from prereg-MF-157-1.json (round 298), the newest prereg on this tip. E1 web-import probe done before any edit: the relative import of buildScene.ts resolves and bundles in next build (webpack stage green); the root type stage shows 170 errors on 50 lines, all in the port region (old region 0, buildAnimation.ts 0), to be fixed in C4 as planned (under the 60-line bound). Deviation: the probe imported makeEngine, because loaderEngine does not exist before C2. Phone coverage at base 85.55/81.19/85.07/85.84, at or above 80.

2026-12-22 C1 (lane mcadoptmotion): the motion rules and size table ported into buildFrame.ts between the MOTION PORT lines (makeMotion, MOTION, makeSize, SIZE), ENGINE_MOTION gains the ceilings and ENGINE_SIZES the size table, motion.parity.json 93 records (14,769 bytes) from the scratch generator gen-motion.mjs; red taken with the phone script (MOTION undefined, motion markers BEGIN x0, END x0), green 51 of 51; a planted KEEP 41 in windows() fails M5.govern. Deviation: makeSize(Z) is exported beside SIZE so the planted narrow 0.93 case (p5) can build a changed table; the buildScene import list in buildFrame.ts gains ease, growU, liftH, restsOn and rowFix in C1 (the plan lists the import edit under C2).

2026-12-22 size ruling after C1 (Size-Grounder-M3, under RR-1292; adopt563/SIZE-RULING-C1.txt): continue on a re-priced path, after C2 about 119,900, C3 180,000, C4 251,200, C5 256,300, stop 340,000; new caps: previous reading plus 1.15 x the commit's re-priced delta (C2 50,200; C3 60,100; C4 71,200; C5 5,100), any reading over 322,000, or a re-projected high over 340,000, stops and reports. M2 compare before C2 not run to a result: the linked mobile/node_modules has no react-native-web, the first pair timed out at 2.0 min (m2-compare-before.txt).

2026-12-22 C2: phone loader on loaderEngine(); thin marks/sceneAt/titleAt/sampleOf/lotFillAt/rollerAt and atScreenWidth in buildFrame.ts; glowOf, MODEL_ROWS below END; port returns thumbSVG, ISO_VB. Plan differences: S12 the engine rows measure 0 m3 in Options 1, 2 and 8 (plan assumed overlap kept; re-pinned to 0 with a planted case); S14 samples unchanged (plan expected moves); titles move only for Options 1, 4 and 8; F17 re-scaled to 7240. Evidence c2-phone-red, c2-property-red, c2-before-after. M2 after C2 blocked as before.

2026-12-22 C3: old engine (buildScene.ts 4-535) and old rows (buildAnimation.ts, 10,303 B as measured in the plan) deleted; PHONE_VIEW, ISO_VB, thumbSVG below END from the one engine; S9/S9b merged (outside the port: none of either timing table; inside: PORT_TYPED against ENGINE_NUMBERS.BUILD_TIMING, the S9b set kept so the port's two 0.22 stay out of the count). Red c3-s9-red.txt; phone wide set 236 pass, 10 s.

2026-12-22 RR-1310 (operator delegation): one card on the re-priced path; the re-projected-high test dropped; per-commit caps and the 322,000 stop kept.

2026-12-22 C4: sampleScene.ts plays loaderEngine() through engineTimeOf and webCameraOf at the engine's pace (RR-1306); its engine copy deleted; hasModel on MODEL_ROWS; thumbSVG wraps the engine picture; OPTION_EACH below END (the web reads only buildScene.ts). Differences from the plan: red a and b both stop at the root typecheck (missing exports); the engine's shadow filters mapped to lsa-soft/lsa-softer, so the defs svg and css rule stay; only the crown pin re-pinned; 42 port lines of fallbacks.

2026-12-22 RR-1310 ruling on the C4 size stop (orchestrator, operator delegation): continue to C5 and close-out; from here stop only if a reading passes 322,000. C5: dated note on mcadopt-standard.md section 1; system map not moved (generator run, no change).

2026-12-22 close: M2 compare at C5 head ran (120 pairs pass; open rows are report-page groups this card does not draw; owners task-566, task-567; before-C2 not run, not proven); coverage 85.01/78.94/84.84/85.25 (E1 85.55/81.19/85.07/85.84); M5 numstat in close-coverage.txt; report-schema --check green.

2026-12-22 STATION PASS 5a08d8956; review inputs: in-out-single.txt (295566 bytes, 33 files), TASK, REPORT.md (the eight differences from the plan) in docs/reports/lanes/2026-12-22/mcadoptmotion/; waiting for the output review.

2026-12-22 output review (Output-Reviewer-N2): 6 findings, review#1-#4 MED, review#5-#6 NIT, all to be fixed in one commit; GROUNDER.md saved by save-report, byte-identical. Coverage floor 80 under RR-1311 (coordinator).

2026-12-22 review fix (one commit, review#1-#6): frameOf draws the mock's soft/softer filter defs; S12 planted case through overlapOf; the C4 fallbacks replaced by non-null assertions (branches 81.61, at or above 80; reversible: the fallback form is kept in the lane folder, buildScene.withfallbacks.ts); ISO_VB top-level export dropped, engineBuilt added, an import builds no engine; two comments reworded.

2026-12-22 review fix-2 (RR-1311 decision): the first fix (2ffd96455) replaced the C4 fallbacks with non-null assertions; the station refused on the Spec 00 section 2.3 non-null comment rule (buildScene.ts: not in the pin, 108); fix-2 documents each assertion with a why comment on its line (no code change) and lists every review fix path together, so one sha stands on every Fixed line.

2026-12-22 round 1 records: FIX-CHECK.md (Output-Reviewer-N2, 14 Fixed lines at b5cbcfb12) and FIX-CHECK-2.md (re-issued: each finding at the commit that fixed it, 19 Fixed lines) saved by save-report byte-identical; TRIAGE.md review#1, #2, #4, #5, #6 fixed:2ffd96455 and review#3 fixed:b5cbcfb12 (the first triage put all six at b5cbcfb12, refused by --outcomes for review#2 and review#5: b5cbcfb12 does not touch the test file); STATION.pass is the station's pass of b5cbcfb12 with the home folder written as ~.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
M5: mobile/src +303 -710, src/lib 0, src/components +70 -461 (git diff --numstat 8d37411d6..b5cbcfb12 -- mobile/src src/lib src/components); deleted: the old engine and old exports in buildScene.ts and the engine copy in sampleScene.ts (sampleScene.ts kept as the landing's glue and player); kept in place: buildFrame.ts. M2: the compare at the C5 head reads 120 pairs pass, open rows are report-page groups this card does not draw (owners task-566, task-567); M2 before C2 not run, not proven. Coverage after fix-2 85.02 / 81.61 / 84.85 / 85.26 against 80 (close-coverage.txt). Fix checks: docs/reports/lanes/2026-12-22/mcadoptmotion/FIX-CHECK.md and docs/reports/lanes/2026-12-22/mcadoptmotion/FIX-CHECK-2.md. Not proven: the landing in a real browser and the device pass on the phone.

Review round 1: 6 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-22/mcadoptmotion/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptmotion/TRIAGE.md
review#1 MED fixed 2ffd964
review#2 MED fixed 2ffd964
review#3 MED fixed b5cbcfb
review#4 MED fixed 2ffd964
review#5 NIT fixed 2ffd964
review#6 NIT fixed 2ffd964
<!-- SECTION:FINAL_SUMMARY:END -->
