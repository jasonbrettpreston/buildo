---
id: TASK-563
title: >-
  McAdopt card: the engine's motion on the one shared engine, the loader and web
  landing moved onto it, the old exports and sample scene deleted
  (ADOPT.ENGINE-2; RR-1267, RR-1278, RR-1281)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T20:52:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-562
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

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-151-1.json, docs/reports/panels/MF-151.json, docs/reports/red-evidence/MF-151/, mobile/src/lib/buildFrame.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/hooks/useParcelLookup.ts, src/components/surfaces/web/sampleScene.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, mobile/__tests__/fixtures/engine/, mobile/__tests__/engineParity.logic.test.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/useParcelLookup.test.ts, src/tests/property/buildFrame.property.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/00-architecture/00_system_map.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies to any report frame the motion change alters; that switch subset's evidence from ADOPT.COMPARE is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close; strict RS-13 is stated for every option touched, by whether ADOPT.GEN-1 has landed.
- [ ] #4 M4: the motion shows no report field; its numbers are engine constants, with no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with sampleScene.ts and the old exports named as deleted and buildFrame.ts as kept in place.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the diff holds engine code and motion parity frames only; no mock page file, mock-only text or trial data.
- [ ] #8 The motion parity frames pass and a test holds buildFrame.ts equal to them, proven red on a planted change.
- [ ] #9 The loader and the web landing import the one engine; no second engine copy remains.
- [ ] #10 sampleScene.ts and the old exports are deleted and every importer is traced and changed or named not changed.
- [ ] #11 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-563-v1 · task-563 · McAdopt card 5, ADOPT.ENGINE-2 · lane mcadoptmotion · MF-151 · board head 2d43a330514dfe2428773f7da3859f9dcc5ab95b (wf2/board, task-562 folded at 251388b1b). Every file:line below was re-read at this head.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Standard: docs/specs/02-web-admin/mcadopt-standard.md (applied whole; checklist A to F in section 10, M1 to M7 in section 11, seats in section 12).

Domain: Admin (mobile/ and src/components). Execution provider: claude.

==================================================================
1. WHAT THIS CARD BUILDS (one paragraph each)
==================================================================
1.1 Motion port. The mock motion rules (MOTION) and the size table (SIZE) are ported, typed, into mobile/src/lib/buildFrame.ts. They sit between new marker lines "// MOTION PORT BEGIN (task-563)" and "// MOTION PORT END". The source is the pinned v29-motion.js (record mobile/src/constants/engine-port-record.json:26-36). What comes over: wrap (:20), lims (:22), needT and allow (:24-25), knots (:28-43), govern (:47-80), windows (:81-86), isRest (:87), finish (:90-92), rawT (:94), at (:96-98), PA (:19) and SIZE (:142-147). It is shaped as export function makeMotion(R = ENGINE_MOTION), with export const MOTION = makeMotion() and export const SIZE. The return members liftH, rowFix, restsOn, growU, ease and PV are imported from '@/lib/buildScene' (buildScene.ts:1481-1485) and never copied. That follows the task-562 note on the card: growU, restsOn and PV are exported once and this card imports them. The mock numbers MOTION reads go into mobile/src/constants/buildAnimation.ts:
- ENGINE_MOTION (buildAnimation.ts:428, today { grow: 14, PV: 1.875 }) gains turn 55, turnAcc 110, place 220, placeAcc 520, scale 40, scaleAcc 100, restTurn 0.5, restScale 0.3, restPlace 2, knotTurn 2, knotScale 3 and knotPlace 8. These come from v29-settings.js:9-18. minMove 300 (v29-settings.js:18) also goes into ENGINE_MOTION.
- New ENGINE_SIZES holds { Shorter, Standard, Large, narrow }, from v29-settings.js:27-30.
- noSpin and guardWindow are not ported, because MOTION does not read them (page code reads them).
- The mock's line 1 comment (the "ADOPT INTO" header) is not copied. The FE-48 lock bars that marker (src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts:34).
- First app callers of MOTION and SIZE: task-564 (it governs the loader camera track, locked, anchor 'end', mock page :7838) and task-568 (report moves). See the seats in section 12.
1.2 Loader on the one engine. buildFrame.ts stops importing the old region of buildScene.ts. It now reads one shared engine instance, loaderEngine(), added below the ENGINE CORE PORT END line of buildScene.ts. The instance gives optionAt, turnStart, landAt, thetaAt, camAt (the port's camAt4), piecesAt, modelSVG, cityLayer, specAt, holdNow and marks (buildScene.ts:1466-1468).
- Thin functions stay in buildFrame.ts and are exported there, because the engine lacks them or its version breaks an operator ruling: marks (adds HOLD_AT, HOLD_MS and STORY_MS on top of E.marks()), sceneAt, titleAt, sampleOf, lotFillAt and rollerAt.
- Why rollerAt stays: the engine's rollerAt (buildScene.ts:1251-1262) rises with no target and can roll back down. That breaks RR-0769 (6) "no roll-back" and R2 (roll to the sample), which the repo's rollerAt honours (buildScene.ts:425-430). This is a finding against the scope ruling's list (A4 section 2b names four thin functions, not rollerAt).
- The loader keeps its own hold (HOLD_MS 1020), list end (35,000 ms, RR-0750 (2)) and STORY_MS 39,790 as inputs on top of the engine's marks (T_FOLD 34600, T_READY 35850, STORY_MS 38770, read from mobile/__tests__/fixtures/engine/scene.parity.json consts). This is scope ruling 2a, default built.
1.3 Old engine deleted. In mobile/src/lib/buildScene.ts, lines 4-535 are deleted: the old engine and its history comments. Lines 1-3 (SPEC LINK) stay, and a short task-563 dated comment is added. The ENGINE CORE PORT BEGIN and END markers stay.
- Inside the port, one line is inserted in the instance's return object (after buildScene.ts:1466): "thumbSVG, ISO_VB," with a trailing comment. The members already exist inside the closure (buildScene.ts:1352-1358) but are not returned. No ported text changes.
- Below the END line: loaderEngine(), export const ISO_VB and export const thumbSVG = (n) => loaderEngine().thumbSVG(n).
- The old rows in mobile/src/constants/buildAnimation.ts are deleted (section 4.4).
1.4 Web landing on the one engine. src/components/surfaces/web/sampleScene.ts is edited in place (scope ruling W2).
- Deleted: its engine copy (lines 108-465: projection, faces, city, rows specsAll, modelSVG, thumbSVG) and the player's own piecesAt, camAt, thetaAt, optFrame and SPECS (lines 509-607).
- Kept: the glue (lines 1-107: sceneOptionsOf, sceneCoverOf, TIMING with options.each 2400, timesOf, LOT_STEPS), fillThumbs (466-478) and the DOM player.
- The player now calls loaderEngine() from '../../../../mobile/src/lib/buildScene' by relative path. The precedent is src/components/surfaces/web/SearchBinding.tsx:36-39.
- The web keeps its own timing as the player's input through a new pure exported function, engineTimeOf(t, ns), described in section 4.5.
- Eight model rows are kept. o9 to o13 draw nothing (hasModel, sampleScene.ts:26), as today.
1.5 Motion parity frames: mobile/__tests__/fixtures/engine/motion.parity.json (new), checked by a motion block in mobile/__tests__/engineParity.logic.test.ts.

==================================================================
2. THE MOCK AND ITS ENGINE FILES (brief item 7)
==================================================================
- The signed mock is phone report mock v34 (RR-1303), ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076. I hashed it read-only, and it equals ~/Buildo-scratch/mcfrontend/small-pages-v9/review-v34/checks/bytes.sha.txt.
- There are no separate v34 engine or motion files to compare. The v34 lane's src/ holds only v34-hb.js and v34.css (~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/src/). The v34 page is built from the v33 page by exact text edits (build-v34.mjs:1-12), and none of those edits touch MOTION, SIZE or the engine (grep of build-v34.mjs for motion and engine finds no such edit).
- Read-only check I ran: every line of the three pinned files appears as a whole line of the v34 page (grep -F -x per line). v29-engine.js 1131 lines, 0 missing; v29-motion.js 147, 0 missing; v29-settings.js 167, 0 missing. This proves the lines are present, not their order (UNVERIFIED: byte order inside the page).
- The six pinned files re-hashed at this head all equal engine-port-record.json: engine 28f5dab5..., motion e098715e..., settings c48b8751..., sections cc29e566..., sections-ext 37789bbc..., splice e0bd992d....
- So no motion file differs. The plan ports from the pinned v29-motion.js, which the signed v34 carries.
- Record edits (C1):
- "standard" moves from v32 to v34 (path, version, sha above); the prior value is kept in the new dated line.
- The motion entry's portedTo gains "mobile/src/lib/buildFrame.ts", and its scope is extended with the line list in 1.1.
- The settings entry's scope gains ":9-18 the motion ceilings MOTION reads, :27-30 the size table".
- "generator" gains the motion script (section 4.7).
- Two dated lines are added: the task-563 line, and review#2 of task-562. The review#2 line says the fit frames (fit.parity.json) came from a scratch script reading the written fit spec (plan 3.5), ~/Buildo-scratch/lanes-20261222/mcadoptengine/fit-gen.mjs, never in the repo, and that their claim is internal consistency with that spec.
- FE-48 lock stays green:
- portedTo entries are tracked and under mobile/src (lock :62-66).
- No marker string goes into buildFrame.ts, the record or motion.parity.json (BARRED_MARKERS at lock :34).
- No tracked file equals a pinned mock file.
- The generator stays outside the repo.
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "const PV = 1.875, PA = 10 / Math.sqrt(3);"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "return { liftH, rawT, finish, R, ease, lims, needT, allow, knots, govern, at, rowFix, restsOn, growU, wrap, PV, PA };"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function finish(G, end, w) { const L = lims(w), M = G.moves"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "const cls = (h) => (h >= 900 ? 'Large' : h < 770 ? 'Shorter' : 'Standard');"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "turn: 55,          /* rule 1: the camera's turn (and tilt), degrees a second, at most */"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "knots closer than this are one knot (no move shorter than this)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "<path vector-effect=\"non-scaling-stroke\" d=\"M"
(The last quote is the form the operator's copy of the tool printed at :2870. If the plan check refuses the backslashes, the quote is dropped and the fact stands on the cite ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html:2870.)

==================================================================
3. SCOPE RULING RE-VERIFIED AGAINST THE FOLDED TREE
==================================================================
Measured with wc -c and sed -n (read-only):
- buildScene.ts lines 1-535: 38,794 B. Equal to the ruling. Lines 4-535: 38,488 B. Port 536-1486: 80,056 B, equal. The whole file is 118,850 B / 1486 lines; the sizer's 38,392 was the pre-port file.
- buildAnimation.ts lines 1-194: 16,667 B and 195-287: 9,599 B, both equal. The whole file is now 40,636 B / 448 lines; the sizer's 26,266 was pre-port. ENGINE_NUMBERS is 288-448.
- sampleScene.ts lines 1-107: 9,945; 108-478: 32,823; 479-884: 32,146. All equal. The deletable engine is 108-465 (fillThumbs at 466-478 is glue and stays); 108-468 is 32,072 B.
- buildFrame.ts: 403 lines, 34,353 B, equal.
Where the tree differs from the ruling and the sizer:
- buildScene.logic.test.ts line numbers moved with task-562. The ruling's :60/:67/:80/:146/:161/:162 are now :74, :81, :94, :160 (S9), :191 and :192. S9b is at :174.
- web-landing.ui.test.tsx at head:
- the split test is :602-611 (ruling: 603-610);
- the Option 2 piece strings are :656-662, with the strings at :659-661 (ruling: :657);
- lis toHaveLength(10) is :619 (ruling: 543);
- '4,137' is :650 and '5,420' is :679 (ruling: 605);
- task-138 T13 is :902 (ruling: 900).
- scene.parity.json "mocks" already holds the roles engine, motion and settings (scene.parity.json:3). Nothing is added there. The motion frames go into a new motion.parity.json (ruling 2e allowed both).
- build-animation-content.logic.test.ts does not change. It reads only kept rows (BUILD_LIST, BUILD_ROLLER, BUILD_CARD_PAIRS and BUILD_LI_MARK at :17-21) and the planOf text pin (:99-100). planOf is kept, so the file leaves the ruling's Files line and is named not changed.
- Spec 126, Spec 135 and Spec 136 leave the ruling's Files line. task-560 (ADOPT.GEN-1) is RUNNING, and its Files line holds all three (backlog task-560). Trap 4 forbids citing a file a running lane is changing, and parallel edits would conflict at the fold. The dated note goes on docs/specs/02-web-admin/mcadopt-standard.md section 1, which task-560 does not touch. The FE-05 citation of sampleScene.ts stays true under W2 (the file is still the one exempt file, report-no-maths.logic.test.ts:84). Undo: if task-560 folds before this lane launches, the grounder may restore the Spec 126/135 notes and Spec 136.
- rollerAt is added to the thin functions (finding in 1.2).
- One port-internal line is added (the return member) for thumbSVG and ISO_VB. It is needed because the closure's thumbSVG is not returned (buildScene.ts:1354, :1466-1468).
- The old loader's line widths (task-499 lines) depend on the old modelSVG's ppu argument. The engine's modelSVG(theta, st, pieces, iso) has none (buildScene.ts:1293). The mock keeps lines at screen width with vector-effect="non-scaling-stroke" on drawn paths (v34 page :2870). buildFrame adds that attribute to the engine strings' path, polygon, ellipse and circle elements as one string pass. Its widths then read as screen points equal to BUILD_STAGE.lines (buildAnimation.ts:244: edge 0.7, lot 1.5, trunk 1.2, equal to the engine's literals). MINE; undo: accept scaling lines and re-pin F26 to F28.

==================================================================
4. DESIGN DETAIL
==================================================================
4.1 buildFrame.ts motion region. MOTION PORT BEGIN/END markers, typed with the port's Dyn convention for track objects.
- Exports: makeMotion, MOTION, SIZE, and the types MotionTrack and Governed.
- No DOM, no React.
- Order of arithmetic and inline literals are kept as written, so outputs equal the mock bit for bit.
4.2 buildFrame.ts thin layer and rewire.
- Import lines: line 28 keeps '@/constants/buildAnimation' and gains ENGINE_MOTION, ENGINE_SIZES, ENGINE_NUMBERS and BUILD_ROLLER. Line 29-31 keeps '@/lib/buildScene', and its names become loaderEngine, ISO_VB, thumbSVG, liftH, rowFix, restsOn, growU and ease. The '@/' specifiers are unchanged (scope ruling 4); only the name lists change. The root tests' vi.mock aliases at buildFrame.property.test.ts:18-19 and build-animation-content.logic.test.ts:15-16 still resolve.
- const E = loaderEngine() is used by the thin functions.
- PHONE_VIEW is read from ENGINE_NUMBERS.PHONE_VIEW (buildAnimation.ts:418; same 358 x 440).
- camAt becomes E.camAt(s, { W: PV.W, H: PV.H, K: 1, Hn: PV.H }). The stage-height gap (engine pin base 424 against 440) is passed as the live Hn, which gives fy = 0.672 x 424 / 440, the old S4b pin. The gap's wider meaning is task-568's (UNVERIFIED).
- modelSVG becomes E.modelSVG(th, st, E.piecesAt(s)) followed by the non-scaling pass. The ppu argument goes; buildFrame's own ppu stays for the city stroke prop.
- rollerAt, sampleOf, titleAt, lotFillAt and sceneAt are moved from buildScene.ts:399-430 and :70-74 unchanged in body, reading E.landAt, E.turnStart, E.firstInAt and E.specAt.
- marks() returns { T_FOLD, T_READY } from E.marks(), HOLD_AT = T_FOLD - BUILD_TIMING.fold.clear, HOLD_MS = max(0, list.end + list.beat - HOLD_AT), and STORY_MS = E.marks().STORY_MS + HOLD_MS.
- planOf and listAt are unchanged (content pin :99-100).
4.3 buildScene.ts below END. loaderEngine is lazy: let L: Engine | null = null; export const loaderEngine = (): Engine => (L ??= makeEngine()). There is one instance for the phone, the cover pictures and the web, and the phone and web never share a runtime.
4.4 buildAnimation.ts rows. Deleted (no reader left after C2):
- lines 43-50 (BUILD_PIECE_MOTION);
- lines 73-93 (BUILD_STOPS, BUILD_THETA_CITY, BUILD_THUMB_ANGLES, BUILD_CAMERA);
- lines 115-191 (BuildMaterial, BUILD_ISO_MATERIALS, the B6/In/Out types, BuildPieceRow, BuildSequenceRow, box, gab, EXIST, HOUSE, BUILD_PLINTH, BUILD_NEIGHBOURS, BUILD_TREES, BUILD_SEQUENCES).
That is 10,303 B over 106 lines. The git grep reader trace is in A2.
Kept: BUILD_TIMING, BUILD_ROLLER, BUILD_OPTION_KEYS, BUILD_CITY and BUILD_MATERIALS (ENGINE_RAW reads both by reference, buildAnimation.ts:288-300), BUILD_LI_MARK, BUILD_CARD_*, BUILD_LIST, BUILD_STAGE, ENGINE_* and SECTION_*.
4.5 Web player adapter (sampleScene.ts).
- E = loaderEngine().
- engineTimeOf(t, ns), with ns the built options' engine numbers (o.n):
- before TIMING.options.start (7000, equal in both tables, buildAnimation.ts:32 and sampleScene.ts:79) it returns t;
- in web option i (0-based) it returns E.turnStart(ns[i]) + (t - (7000 + i x 2400)) x (3450 / 2400). The two "each" values are read from TIMING.options.each and ENGINE_NUMBERS.BUILD_TIMING.options.each, never typed;
- after the web fold it returns E.marks().T_FOLD + (t - webT_FOLD).
- So the landing animates with its own timing (each 2400) and the engine builds each option fully inside its window (engine landings 2160 to 3000 ms, scene.parity.json consts "land", map to at most 2087 ms of web time).
- The player calls E.thetaAt(te), E.camAt(te, { W, H, K, Hn: H }), E.piecesAt(te) and E.modelSVG(th, st, pcs, iso). The engine's filter ids are mapped to the landing's namespace with replace(/url\(#(soft|softer)\)/g, 'url(#lsa-$1)'); the engine emits url(#soft) and url(#softer), while the landing defines lsa-soft and lsa-softer (LandingSampleAnimation.tsx defs).
- builtShare reads E.specAt(n).pieces at the mapped tl, and city is E.cityLayer().
- thumbSVG is re-exported from buildScene.ts (web-landing.ui.test.tsx:26 imports it from sampleScene).
- hasModel reads ENGINE_NUMBERS.BUILD_SEQUENCES.length at its first call.
- MINE: the time map, with undo: adopt the engine's 3450 (task-16's call). Known approximation: for a built subset (T13: o6, o7, o8), the engine draws each option from its own previous row n-1, not from the previous built option.
- LandingSampleAnimation.tsx is expected unchanged. It is on the Files line only so that a defs id change is not off-list.
4.6 What the deletion leaves unread. BUILD_STAGE.lines edge, lot, trunk and glow stay as screen widths, read by the non-scaling assertions (F26 to F28).
4.7 Motion parity frames and generator.
- File: mobile/__tests__/fixtures/engine/motion.parity.json, schema "engine-parity-motion-v1".
- mocks: [{ role "motion", sha e098715e... }, { role "settings", sha c48b8751... }], checked by mocksProblems (engineParity.logic.test.ts:38-46).
- Inputs: track keyframes plus one sampler rule written as text, "S[i].t = i x 1000/60 from 0 to the last keyframe; each channel linear between keyframes; tl 0 when absent". The test and the generator share that rule, so no sampled arrays are stored.
- Output form as in the scene frames: scalars exact; lists and objects by the sha256 of canonical JSON (canon at engineParity.logic.test.ts:31).
- Synthetic tracks only (RR-1251, M7). Exact list:
- M1, turn only, unlocked, w 390: rest 0-300 at th 0; th 0 to 90 over 300-2300; rest to 2600.
- M2, scale only, unlocked, w 390: lz 0 to 0.4055 over 300-1300; rest to 1600.
- M3, place only, unlocked, w 360: X 0 to 160 and Y 0 to -60 over 300-900, too fast, so f > 1; rest to 1200.
- M4, swing back, unlocked, w 390: th 0 to 40 (300-1300), 40 to 37.8 (1300-1500, a 2.2 degree swing), 37.8 to 60 (1500-2500); tl 0 to 10 over 300-2500.
- M5, locked loader track, anchor 'end', w 390: th 128 to 116 (0-1000), rest 1000-1600, th 116 to 130 in 300 ms (1600-1900, too fast, so small cuts), rest to 2500, lz 0 to 0.3 with the first move.
- M6, locked, roll false, w 430: three moves (th 0 to 30, lz 0 to 0.2, X 0 to 40) with 400 ms rests between.
- M7, unlocked, w 360, accShare 0.8, knots ['th','tl'], tol { th: 1 }: a six-knot zigzag on th and lz over 4000 ms.
- M8, locked, w 390, then finish(G, { th: 95, tl: 0, lz: 0.1, X: 5, Y: -3 }, 390).
- Records:
- per track: knots (1), govern (1: sha of moves, plus f, small.length and end), and at() at 12 evenly spaced times (1: sha plus th at the middle and at the end). That is 24.
- rawT at 6 times for the unlocked tracks M1, M2, M3, M4 and M7: 5.
- finish ms for M5 and M8: 2.
- lims(w) for w undefined, 360, 390 and 430: 4.
- needT for d in [0, 1, 10, 90, 400] times L in { th, lz, P at 390 }: 15.
- allow for T in [0.1, 0.5, 1, 3] times the same three L: 12.
- wrap of [-540, -190, -180, 0, 179, 180, 190, 540]: 8.
- ease of [-0.5, 0, 0.25, 0.5, 1.2]: 5.
- SIZE.of at (740,360), (740,390), (769,375), (770,374), (844,390), (899,430), (900,360), (932,390), (932,430): 9. SIZE.cls at 769, 770 and 900: 3.
- Total 87 records. Bytes expected about 13,000, high 24,000 (high if any list must be stored whole for a readable failure).
- Generator: ~/Buildo-scratch/lanes-20261222/mcadoptmotion/gen-motion.mjs. It lives in the scratch folder, is never committed, and never sits in the repo.
- It reads engine-port-record.json and refuses on a missing pinned file or a sha or size mismatch, for motion and settings (the form of ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs:18-27).
- It runs v29-settings.js plus v29-motion.js in node:vm and takes MOTION and SIZE from the context.
- It computes every record in memory, writes a temp file beside the frames file and renames it over motion.parity.json only after the whole run succeeds.
- "--dry" prints counts and writes nothing.
- The lane runs it with node, which is not a test runner.
- Planted cases, asserted in the committed motion block (each is red-detecting):
- (p1) a copy of M1's governed moves with moves[1].b + 1e-9: the sha differs, and a firstDiff-style helper names move 1;
- (p2) makeMotion({ ...ENGINE_MOTION, turn: 56 }): M1's govern sha differs (the turn ceiling bites);
- (p3) makeMotion({ ...ENGINE_MOTION, knotTurn: 2.5 }): M4's knots list differs (the 2.2 degree swing is no longer a knot);
- (p4) a mocks list with the motion sha changed: refused "role motion sha ... differs from the record";
- (p5) an ENGINE_SIZES copy with narrow 0.93: SIZE.of(740,360) differs;
- (p6) a frames object without "mocks": need() throws "parity: the motion frames lacks mocks".
4.8 Web-import proof (task-562 review#4, the lane's first step, E1). The probe is not committed.
- Steps:
- Add one line to sampleScene.ts: import { loaderEngine } from '../../../../mobile/src/lib/buildScene', plus a use of it.
- Run npm run typecheck (root tsc: noUncheckedIndexedAccess and exactOptionalPropertyTypes, tsconfig.json:8-9) and record the error count in buildScene.ts and buildAnimation.ts.
- Run npm run build (next build) and record whether it resolves the import.
- Restore the file with git checkout -- src/components/surfaces/web/sampleScene.ts.
- Save the result as docs/reports/red-evidence/MF-151/e1-web-import.txt, committed in C1.
- The phone tsconfig extends expo/tsconfig.base without those two flags (mobile/tsconfig.json), so root errors are likely (for example stopsNow()[k - 1] in thOf, buildScene.ts:1410). They are fixed in C4, where the import lands. The fixes are typed fallbacks that never trigger, ix(a, i, d) as 562 used. The parity frames prove the outputs are unchanged, and each fix line is listed in the port record's dated line. Decision point: more than 60 fix lines, or any fix that changes a parity frame, goes to a grounder (E2).
- react-native-web, named: the Next build does not pass through expo-router. buildScene.ts imports only '../constants/buildAnimation' (buildScene.ts:542), and buildAnimation.ts has no import line. So the module the Expo web target lacked (docs/reports/lanes/2026-12-22/mcadoptengine/REPORT.md, Hermes and web build) is not in this import graph. The Expo web target's failure is an environment gap of the linked mobile/node_modules. It is named, not fixed here, and is not this card's surface.

==================================================================
5. COMMIT SEQUENCE (each green on its own)
==================================================================
Hook facts that shape the sequence:
- The pre-commit list runs the root typecheck, lint and "vitest related" only on staged src/ and scripts/ sources (.husky/pre-commit-checks.sh:44-47, :70-83), plus the pin route (scripts/hooks/pin-tests.mjs).
- It never runs the phone tests or the phone typecheck. Those run at pre-push (.husky/pre-push-checks.sh:12-13).
- So before every commit the lane runs:
- npm --prefix mobile run typecheck;
- npm --prefix mobile run test:ci -- --coverage=false --silent with the phone wide set: engineParity.logic, buildScene.logic, buildFrame.logic, buildAnimation.behaviour, reportChecked.behaviour, useParcelLookup.test, trackedScreens.golden, reportScreen.mount.behaviour and reportScreen.gateStability.behaviour.
- It records the counts in the commit message.
- Staging useParcelLookup.ts selects fix-tune.logic.test.ts and search-reports-left.logic.test.ts by the pin route (pin-tests.mjs:43-52). The import swap is one line in place, so the hookLine pin (search-reports-left.logic.test.ts:138-140) and fix-tune's cite stay green.
Red evidence procedure (task-562 broke this; written here per commit):
- Root tests (src/tests): a commit attempt with only the test file and the task file staged, and the source not yet written.
(1) Write the test change only.
(2) git add <test> <task file>.
(3) git commit -F <message file in the lane scratch folder> 2>&1 | tee <lane scratch>/<name>.out. The hook refuses at its related run.
(4) Copy the failing lines into docs/reports/red-evidence/MF-151/<name>.txt.
(5) git restore --staged <test> <task file>.
(6) Write the source, then make the real commit.
The root runner is never typed by hand. A test file whose import would fail typecheck first is staged in two steps (section C4) so the red comes from the related run.
- Phone tests (mobile/__tests__): the pre-commit hook cannot run them. Red is taken with the phone package script, npm --prefix mobile run test:ci -- --coverage=false __tests__/<file>. That is the form .husky/pre-push-checks.sh:13 calls and the form task-562 used (docs/reports/red-evidence/MF-150/c1-s9-red.txt). It is run with the test written and the source absent. This reading is for the grounder to confirm (Integration-6).
- Measured values: where a pin's new value cannot be derived, the red run's "Received" value is copied into the pin with a prior-pin comment.
Commit subjects take a numbered spec scope (task-562's form: feat(126_maxbld_surface_standard): MF-151 Cn, ...). Messages name no register id, no M-n token and no R-XX token; rows are named in words. Every message carries these trailers:
- Operator-Ruling: RR-1248 (2026-12-21, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6797), RR-1281 (:6990), RR-1305 (:7126), RR-1292 (:7061)
- Spec-diff: <form as 562>
- Task: task-563
- McFrontend-Task: MF-151
- Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Size reading after every commit: node scripts/hooks/check-lane-close.mjs --review-diff task-563 | wc -c (deleted lines count with their "-" prefix; the diff uses DIFF_ARGS with --no-renames, scripts/analysis/rule-lists.mjs:40).

C0 records only. Subject: docs(137_mcqueue): task-563 commit 0, prereg-MF-151-1 (round 292) alone with the card file and the panel record. The form is task-562's f03f55e00 (git show f03f55e00).
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-151-1.json: "schema" coa-round-prereg-v1, "round" 292, "task" MF-151.
- rules [FE-05, FE-06, FE-15, FE-54], each read RULED in the last cell of its Spec 135 row at the C0 parent (today: 135:27, :28, :37 and :76 begin "RULED"). The scratch-mock rule and the tunables rule read OWED (135:70, :69) and are named in words only.
- rulings: RR-1248, RR-1278, RR-1281, RR-1305, RR-1292, RR-1238, RR-1221, RR-0750, RR-1303, each with its verbatim words.
- expected_tests T1-T4 and expected_repin P1-P9 (section 6).
- Every CoA total is copied by script from prereg-MF-157-1.json (round 298, the newest on this tip) and never typed.
- expected_moves [] ; expected_other_moves: "no engine value moves; the system map only if its writer moves it".
- docs/reports/panels/MF-151.json, in the MF-150 form: class E, stage 1, verdict "PLAN RULED; OUTPUT owed", and cards with the verbatim words of RR-1305, RR-1248, RR-1281 and RR-1292.
- The card note, added by the backlog CLI.
- Tests: none (records only). Reading expected about 8,400.
- Message names no register id. Since rules[] holds only FE ids, no message may name any id at all.

C1 motion port. Subject: feat(126_maxbld_surface_standard): MF-151 C1, the engine's motion rules and size table ported typed into buildFrame.ts, their numbers and the motion parity frames.
- Files: buildFrame.ts (motion region only; no rewire), buildAnimation.ts (ENGINE_MOTION extended, ENGINE_SIZES added), engine-port-record.json (section 2 edits), fixtures/engine/motion.parity.json (new), engineParity.logic.test.ts (motion block), buildFrame.logic.test.ts (F10 cuts the motion region; new F10b), red evidence (c1-motion-red.txt, c1-motion-planted.txt, e1-web-import.txt).
- Red (phone):
- With the motion block and the frames file written and buildFrame.ts unchanged, npm --prefix mobile run test:ci -- --coverage=false __tests__/engineParity.logic.test.ts fails with "makeMotion is not a function" (or undefined).
- F10b written before the region exists fails its marker refusal "motion markers: BEGIN x0, END x0".
- Re-pinned in this commit:
- P1 buildFrame.logic.test.ts:150 F10 now reads the source with the motion region cut, so its list [0.5, 0.7, 0.3, 0.35, 0.7, 0.3] survives unchanged. This uses the splitPort pattern of buildScene.logic.test.ts:63-70.
- New F10b pins the motion region's typed timing-equal numbers. It is a measured pin of mock text ported as written; the value is measured at the red run (for example 900 from SIZE's cls equals BUILD_TIMING reframe.dur and lift.dur by chance).
- Green: the motion block, all 87 frames and the planted p1-p6. Root hook: no src/ staged, so the related run is skipped; typecheck is green.
- Reading expected about 50,000.

C2 loader on the one engine (old code still present; its last app readers move here).
- Subject: feat(126_maxbld_surface_standard): MF-151 C2, the phone loader drawn by the one engine, the counter, hold and list kept as its inputs.
- Files:
- buildScene.ts: loaderEngine below END only.
- buildFrame.ts: thin layer, rewire, non-scaling pass.
- BuildAnimation.tsx:48: import { sceneAt } from '@/lib/buildFrame', in place, one line.
- useParcelLookup.ts:22: import { marks } from '@/lib/buildFrame', in place, one line.
- Tests: buildScene.logic, buildFrame.logic, buildAnimation.behaviour, reportChecked.behaviour, useParcelLookup.test and buildFrame.property, re-pointed as in section 6. Red evidence.
- Red, phone:
- buildScene.logic and buildFrame.logic re-pointed to the buildFrame exports (marks, sceneAt, titleAt, sampleOf, rollerAt, lotFillAt) and loaderEngine, run before the source changes, fail with "is not a function" or "undefined". Saved as c2-phone-red.txt.
- The measured re-pins (S11, S12, S14, F3 at :219) take their Received values from a second phone run after the source lands, with the old values as the failing expectation. Saved in the same file.
- Red, root (commit attempt): buildFrame.property.test.ts re-pointed (frame.marks, scene.loaderEngine, ENGINE_NUMBERS.BUILD_CAMERA_V4) and staged alone with the task file. The hook's related run fails ("frame.marks is not a function"). Saved as c2-property-red.txt.
- Re-pinned in this commit: P2 to P6 (section 6).
- The pin route runs fix-tune and search-reports-left (green, the line count is unchanged).
- Reading expected about 72,000.

C3 old engine deleted.
- Subject: refactor(126_maxbld_surface_standard): MF-151 C3, the old phone engine and its rows deleted, the cover pictures from the one engine.
- Files:
- buildScene.ts: lines 4-535 deleted, the header comment, the return-member line, and the thumbSVG and ISO_VB wrappers below END.
- buildAnimation.ts: section 4.4 rows deleted.
- buildScene.logic.test.ts: S9 and S9b merged.
- engine-port-record.json: one dated line for the return-member addition.
- Red evidence.
- buildFrame.ts needs no edit: its thumbSVG and ISO_VB names now resolve to the wrappers.
- Red, phone: the merged S9 written first and run on the tree before the deletion fails. typedIn of the text outside the port holds the old region's numbers [0.5, 0.5, 0.5, 0.55, 0.22, 0.5] where [] is expected. Saved as c3-s9-red.txt.
- Re-pinned: P7. TYPED (buildScene.logic.test.ts:57) is deleted with its prior-pin comment. S9 now reads "outside the port, buildScene.ts types no number of ENGINE_NUMBERS.BUILD_TIMING; inside, exactly PORT_TYPED" (PORT_TYPED :62 unchanged; the inserted line types no number).
- The root property test (vi.mock of buildScene) runs at the next root-staged commit and at the station. The lane also runs it through a commit attempt? No: through the C4 related run, which imports sampleScene and buildScene.
- Reading expected about 126,000.

C4 web landing on the one engine.
- Subject: feat(126_maxbld_surface_standard): MF-151 C4, the web landing sample played by the one engine at its own timing, its engine copy deleted.
- Files: sampleScene.ts, web-landing.ui.test.tsx, buildScene.ts (only if E1 found root-typecheck fixes), engine-port-record.json (dated fix list, if any), LandingSampleAnimation.tsx (only if the defs id route is taken), red evidence.
- Red, root (commit attempt), in two steps:
- Step a: the inverted split test (:602-611) and the re-pointed Option 2 test (:656-662) only, staged with the task file. The hook's related run fails: sampleScene.ts still declares cityLayer and specsAll, and the ENGINE_NUMBERS row check reads values the old file does not hold. Saved as c4-web-red-a.txt.
- Step b: the engineTimeOf test added. Typecheck refuses the missing export "engineTimeOf". Saved as c4-web-red-b.txt; this is the red of the new export.
- Re-pinned: P8 and P9.
- Green: the whole web-landing.ui file; root typecheck now covers buildScene.ts. This is the committed web-import proof together with e1.
- Reading expected about 176,000 (about 196,000 if the root-typecheck fixes run high).

C5 records and notes.
- Subject: docs(126_maxbld_surface_standard): MF-151 C5, the dated note on the standard: the motion entered and the loader and the landing run the one engine.
- Files:
- mcadopt-standard.md: one dated note on section 1, quoting RR-1248 and RR-1305, prior text kept.
- The system map, only if node scripts/generate-system-map.mjs moves it. The lane runs it and keeps the output only if it differs, recording "moved" or "not moved".
- No test change. mcadopt-cards.logic.test.ts:18-20 reads the marker lines, which stay.
- Reading expected about 178,000.

Then station, output review, close, all per E3 to E5.

==================================================================
6. EVERY PIN AND COUNT THE WORK MOVES (file:line, quoted, new value)
==================================================================
P1 (C1) mobile/__tests__/buildFrame.logic.test.ts:150 `expect(typedIn(src)).toEqual([0.5, 0.7, 0.3, 0.35, 0.7, 0.3]);`. Survives: src becomes the text outside the motion region. New F10b: measured value with a comment "measured pin of the mock text ported as written". :151 survives the same way.
P2 (C2) mobile/__tests__/buildScene.logic.test.ts:
- :22-48 imports. Old-region names come from loaderEngine() (camAt, dzAt, firstInAt, landAt, modelSVG, piecesAt, thetaAt, turnStart, cityLayer), from '@/lib/buildFrame' (marks, sampleOf, rollerAt, lotFillAt) and from ENGINE_NUMBERS.PHONE_VIEW and BUILD_CAMERA_V4. BUILD_CAMERA, BUILD_SEQUENCES and BUILD_STOPS leave the import list.
- :74 `toEqual([... 'houseplex_6'])` survives.
- :77 `expect(BUILD_SEQUENCES).toHaveLength(BUILD_OPTION_KEYS.length + 1)` is re-pointed to ENGINE_NUMBERS.BUILD_SEQUENCES, same value 9 (UNVERIFIED until run).
- :81 `expect(marks()).toEqual({ T_FOLD: 34600, T_READY: 35850, HOLD_AT: 34280, HOLD_MS: 1020, STORY_MS: 39790 })` survives, now from buildFrame (derived in 1.2).
- :84 `const MOVE = EACH - BUILD_CAMERA.holdMs` becomes `EACH - E.holdNow()`, same 3050 (buildScene.ts:1400, :1413).
- :93 3050 survives. :94 restsAt(BUILD_STOPS) becomes restsAt(ENGINE_NUMBERS.BUILD_CAMERA_V4.stops), the same values (buildAnimation.ts:422).
- :98 survives.
- :108 restScales becomes BUILD_CAMERA_V4.scales (same).
- :115 `const pin = (BUILD_CAMERA.pinY * BUILD_CAMERA.stageH) / PHONE_VIEW.H` becomes (BUILD_CAMERA_V4.pinY x 424) / PHONE_VIEW.H, the same number. The 424 is read as the engine's pin base; if the engine exposes no constant, the test derives it from E.camAt default view H. MINE.
- :124-147 S5-S7 survive, re-pointed (rollerAt thin).
- :147 `toBe(0)` survives (UNVERIFIED).
- :153-157 S8: thumbSVG(8) from the wrapper (C3) or the old export (C2).
- :191-192 S10 re-pointed to BUILD_CAMERA_V4.stops and scales; values unchanged.
- :197 `[240, 600, 400, 500, 560, 520, 0, 240]`, :198 `[7240, 11050, 14300, 17850, 21360, 24770, 27880, 31390]` and :200: measured. The engine's rows carry BUILD_PACE 2 (buildAnimation.ts:414, buildScene.ts:751), so the values are expected to move. Prior pins are kept in a comment.
- :221 S12 (options 3-7 max 0) and :224 `{ 1: { max: 109.5, ... }, 8: { max: 156.8, ... } }`: measured. If all eight options measure 0, the second case is deleted with the reason "the engine's rowFix grows every piece from the face it stands on (v29-motion.js:99-102 rule 7)", the first widens to options 1-8, and the prior pins stay in a comment.
- :233-235 S13 `sortCycleCount()` becomes E.cyc() (buildScene.ts:1468); the expected delta stays 0 (UNVERIFIED).
- :239 `[3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484]`: measured on the engine rows.
- :244 and :250-252 survive.
P3 (C2) mobile/__tests__/buildFrame.logic.test.ts:
- :28 import re-pointed (camAt, landAt, optionAt and turnStart from loaderEngine(); sceneAt, titleAt, sampleOf and marks from buildFrame; ISO_VB from buildScene).
- :36 and :40 survive.
- :194 `expect(STORY_MS).toBe(39790)` survives.
- :205 survives.
- :219 `expect(turnStart(1) + titleAt(1)).toBe(7240)`: measured (prior 7240).
- F26 to F28 (:324-383): they assert widths x ppu equal LN. They are re-pointed to "every drawn path carries vector-effect non-scaling-stroke and its width equals BUILD_STAGE.lines.<key>" (edge 0.7, lot 1.5, trunk 1.2, glow 1.5; rim 1.6, buildAnimation.ts:239). :334 `toEqual([0.6, 0.5])` (disc and crown in model units) survives if the engine draws them unchanged; otherwise it is measured. Prior pins are kept in comments.
- :351-356 and :378-382 read ISO_VB from the wrapper (same values -32.91, -20.86, 74.36, 45.36).
- :259 `toHaveLength(19)` survives (19 plan rows).
P4 (C2) mobile/__tests__/buildAnimation.behaviour.test.tsx:38 `import { landAt, marks, turnStart } from '@/lib/buildScene'` is split: marks from buildFrame; landAt and turnStart from loaderEngine(). :51, :140-162 survive. :111, :114 (19), :172 (5 xml props), :184-185, :197, :343-360 and :388-389 survive (BuildAnimation.tsx changes only its import line).
P5 (C2) mobile/__tests__/reportChecked.behaviour.test.tsx:42 and mobile/__tests__/useParcelLookup.test.ts:44 `import { marks } from '@/lib/buildScene'` become '@/lib/buildFrame'. :413 and :364 survive (39790).
P6 (C2) src/tests/property/buildFrame.property.test.ts:
- :30-36 type casts re-pointed: scene gives loaderEngine; frame gives sampleOf, rollerAt and marks; rows gives ENGINE_NUMBERS.
- :38 marks from frame.
- :54-56 survive.
- :64 `BUILD_CAMERA.holdMs` becomes E.holdNow().
- :65 `thetaAt(t) - (BUILD_STOPS[k - 1] ?? NaN)` becomes `(ENGINE_NUMBERS.BUILD_CAMERA_V4.stops[k - 1] ?? NaN)`, and restScales becomes BUILD_CAMERA_V4.scales.
- :67 `expect(BUILD_STOPS).toHaveLength(8)` becomes `expect(ENGINE_NUMBERS.BUILD_CAMERA_V4.stops).toHaveLength(8)`.
- :71 survives.
- :18-19 vi.mock lines unchanged.
P7 (C3) mobile/__tests__/buildScene.logic.test.ts:
- :57 `const TYPED = [0.5, 0.5, 0.5, 0.55, 0.22, 0.5]` is deleted (prior-pin comment: the old region is gone).
- :160-172 S9 and :174-188 S9b merge into one case: outside the port, typedIn equals []; inside, it equals PORT_TYPED (:62, unchanged). The split and marker refusals of :184-187 are kept.
- :20-21 fs and path stay.
P8 (C4) src/tests/surfaces/web-landing.ui.test.tsx:602-611 is inverted. New title: "the split: sampleScene.ts holds the glue and the player and declares no engine; it imports the one engine by relative path".
- New assertions: sampleScene.ts declares none of cityLayer, specsAll, modelSVG, faces, boxS or gableS; it matches /from '\.\.\/\.\.\/\.\.\/\.\.\/mobile\/src\/lib\/buildScene'/; it still declares startSample, sceneOptionsOf and timesOf; it still has no @ts-nocheck, no React import and no 'use client'.
- :609 (wrapper imports '@/components/surfaces/web/sampleScene') and :610 survive.
P9 (C4) web-landing.ui.test.tsx:656-662: the text search of sampleScene.ts for Option 2's piece strings is re-pointed to ENGINE_NUMBERS.BUILD_SEQUENCES[2]. It asserts f1 to f3 [0.9, 6.7, 6, 23, 0/2.8/5.6, ...], f4 with grow [0.9, 6.7, 6, 23, 8.4, 8.5] d 680 u 600, and roofF2 drop 5 d 900 u 440 (buildAnimation.ts:350-351). The out map is { roofF2: { lift 6, d 0, u 340 }, f4: { lift 6, d 40, u 340 }, f3: { lift 6, d 80, u 340 } } (buildAnimation.ts:359). The prior strings are kept as a comment.
Survives in web-landing.ui.test.tsx:
- :26 import (thumbSVG re-exported).
- :583 `timesOf(options.length)` 26200, 27450, 29250 (web TIMING kept).
- :619 toHaveLength(10).
- :630 scaleX(0.182) at 5 s (UNVERIFIED: the progress line is player-driven).
- :640-650 Option 2 at 10.4 s, mid between 0 and 1650, and Option 3 '4,137' at 14.1 s.
- :663-664 no NaN.
- :671-680 Option 8, mid below 5420, '5,420' at 26.1 s.
- :902-913 T13.
These are UNVERIFIED until C4. A failing one is re-pinned with its Received value and a prior-pin comment.
Readers proven unaffected by grep (also listed in A2): report-no-maths.logic.test.ts:84, :274 and :289 (the EXEMPT path is unchanged under W2); trackedScreens.golden.test.ts:143 (BUILD_LI_MARK kept); build-animation-content.logic.test.ts:99-100 (planOf kept); surface-conformance.logic.test.ts:953-969 (the BuildAnimation.tsx svg imports are unchanged); search-reports-left.logic.test.ts:138-141 (line count kept).
No test-count pin exists for these files (git grep of docs/specs, scripts and src/tests for engineParity and buildScene.logic finds only old prereg records).

==================================================================
7. TEST PLAN FOR THE WEB LANDING
==================================================================
- Inverted split (P8), re-pointed Option 2 rows (P9).
- New case "the landing animates on its own timing as the player's input":
- controller.TIMING.options.each is 2400 while ENGINE_NUMBERS.BUILD_TIMING.options.each is 3450;
- engineTimeOf(8200, [1..8]) equals E.turnStart(1) + 1200 x 3450 / 2400 (expected 8725);
- engineTimeOf(webT_FOLD, ns) equals E.marks().T_FOLD (34600);
- engineTimeOf(5000, ns) is 5000;
- for ns [6, 7, 8] (T13), web option 1 maps into E.turnStart(6).
- Every seek case (:614-700) still runs with no NaN. The fold, Skip, Replay and calm cases (:700-899) run unchanged; the calm path is the Reduce Motion case.
- T13 (:902-913): hasModel still builds o6, o7 and o8 and not o9.
- report-no-maths.logic.test.ts runs at the station unchanged.
- Root vitest related at C4 covers web-landing.ui and every importer of sampleScene.

==================================================================
8. A1 SIZE TABLE (review-diff bytes, measured basis from the folded tree; tests apart and included in the total)
==================================================================
Measuring command after every commit: node scripts/hooks/check-lane-close.mjs --review-diff task-563 | wc -c. Exempt paths per rule-lists.json exempt (A4 section 0). Deleted lines count with prefixes. Estimates are mine unless marked measured.
Source:
- buildFrame.ts (motion about 10.8k of mock text x 1.28, thin layer moved in about 3.5k, rewire about 3k): 20,000 / 28,000
- buildAnimation.ts added (ENGINE_MOTION, ENGINE_SIZES): 3,000 / 5,000
- buildAnimation.ts deleted, measured 10,303 + 106 prefixes: 10,400 / 10,400
- buildScene.ts deleted lines 4-535, measured 38,488 + 532 prefixes: 39,000 / 39,000
- buildScene.ts added (header, return line, below END): 2,500 / 3,500
- buildScene.ts root-typecheck fixes (C4, if any; changed lines count twice): 0 / 20,000
- phone consumers (two one-line swaps): 600 / 1,500
- sampleScene.ts deleted engine (measured 108-465 about 31.6k + prefixes) plus player edits: 42,000 / 47,000
- LandingSampleAnimation.tsx: 0 / 1,000
- engine-port-record.json: 1,500 / 2,500
Source total: 119,000 / 157,900
Tests and frames:
- motion.parity.json: 13,000 / 24,000
- engineParity motion block: 6,000 / 10,000
- buildScene.logic: 9,000 / 16,000
- buildFrame.logic: 4,000 / 9,000
- buildAnimation.behaviour: 1,000 / 3,000
- reportChecked and useParcelLookup tests: 600 / 1,500
- property test: 2,000 / 4,000
- web-landing.ui: 6,000 / 12,000
Tests total: 41,600 / 79,500
Records and docs:
- prereg (562 actual 5,311), panel (2,310), red evidence: 14,000 / 18,000
- mcadopt-standard.md note: 1,500 / 2,500
- system map (contingent): 0 / 12,000
Total: about 176,000 expected / about 270,000 high, against the stop of 340,000 (scope ruling: 222,000 / 312,000; mine is lower because Spec 126, 135 and 136 leave the line and the tests are re-pointed, not rewritten).
Expected path of the readings: C0 8.4k, C1 50k, C2 72k, C3 126k, C4 176k, C5 178k. Decision point:
- a reading more than 15% over its expected path, or any reading over 270,000 (the high), stops new work until a grounder rules (E2). The grounder rules; the lane does not split (RR-1238);
- a reading over 340,000 is the stop.

==================================================================
9. A2 READERS (plan-readers output A2-READERS-tool-2.out, 2,108 lines, on the ruled line; each reader is on the Files line or named here)
==================================================================
Importers named one by one:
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
scripts/analysis/gates/rule-map.mjs: not changed, it reads Spec 136 as text and this card no longer edits Spec 136
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads Spec 135 as text and this card no longer edits Spec 135
scripts/surfaces/generate-surface-handbook.mjs: not changed, it reads Spec 135 as text and this card no longer edits Spec 135
scripts/violations/generate-surface-registry.mjs: not changed, it reads Spec 126 as text and this card no longer edits Spec 126
(The importers BuildAnimation.tsx, buildFrame.ts, buildScene.ts, useParcelLookup.ts and LandingSampleAnimation.tsx are on the Files line.)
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
Snapshot and golden readers (folder lines; one reason holds for each folder):
src/tests/fixtures/surfaces/: not changed, surface goldens hold no engine output; BuildAnimation.tsx changes one import line and buildFrame keeps its exports
mobile/__tests__/fixtures/surfaces/: not changed, phone surface goldens hold no engine output and the read files keep their exports and svg imports
src/tests/fixtures/report-page/: not changed, report page props and fixtures hold no loader frame values and no page-table key moves here
src/tests/fixtures/mcbylaws-gate/: not changed, the gate driver reads Spec 135, which this card does not edit
mobile/__tests__/fixtures/account.situations.json: not changed, the light table reads it as a fixture and buildFrame.ts stays admitted at :569
mobile/__tests__/fixtures/lotMap.situations.json: not changed, situation fixture read with useParcelLookup whose behaviour is unchanged
mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, situation fixture read with useParcelLookup and the light table, both unaffected
mobile/__tests__/fixtures/tracked.situations.json: not changed, situation fixture whose readers see no export or value change from this card
mobile/__tests__/fixtures/wall.situations.json: not changed, situation fixture whose readers see no export or value change from this card
(mobile/__tests__/fixtures/engine/ is on the Files line. fit.parity.json, scene.parity.json and sections.parity.json are carried over unchanged; their writer stays ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs and fit-gen.mjs, not re-run.)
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
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, the EXEMPT path at :84, :274 and :289 is still sampleScene.ts under the in-place edit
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
Readers outside the tool's one hop, named:
docs/specs/00-architecture/117_maxbld_brand.md: not changed, :315 names BUILD_LI_MARK, a kept row
src/components/report/ReportView.tsx: not changed, the sponsor boxes of task-560 live here and in the sample json, not in the scene (task-560 note on the card)
mobile/src/components/surfaces/BuildAnimation.tsx is on the Files line: one import line, :48.

==================================================================
10. CHECKLIST A TO F (RR-1242), each with its section and result line
==================================================================
A1 Size at registration. Result: sized (A1-SIZE-AND-DRAFT-FILES.txt, 333k/448k on the rewrite basis), re-based by the scope ruling to 222k/312k (one card, RR-1305), and re-measured here at 176k/270k (section 8). Stop 340,000. No split.
A2 Readers gathered first. Result: plan-readers --files, exit 0, A2-READERS-tool-2.out, 2,108 lines, at 2d43a3305. Every reader is handled in section 9.
A3 Ids. Result: MF-151 and round-292 are owned in ~/Buildo-scratch/ids ("adoption card 5, ADOPT.ENGINE-2"). No prereg-MF-151-* exists at head. No FE id is claimed.
A4 Scope ruled. Result: A4-SCOPE-RULING.txt (RR-1305 takes the recommendation). Re-verified in section 3 with five differences, each with its undo.
A5 Spec 137 7.6 texts. Result: the brief's line "Known traps: Spec 137 §7.6 sha256:a3e9643dc17f" is carried. No 7.6 text lands between now and launch (to be confirmed at D3).
B1 Not-changed readers traced by reading. Result: section 9. Folder lines only where one reason holds.
B2 Generators. Result:
- node scripts/generate-system-map.mjs (C5, no flags; header read at the lane).
- gen-motion.mjs (scratch, C1).
- Spec 136's writer is not run (Spec 135 is not edited).
- The pre-commit --check list runs on every commit. An off-list write is restored and named.
B3 Files line. Result: plain paths, generated output (system map) included, no queue file, no card file.
B4 Id row. Result: no register row is added. The FE ids are named only in the prereg rules. Messages name no id.
B5 Size by group. Result: section 8 against 222k/312k registration and the 340,000 stop. No split after this.
B6 Database. Result: none (no migration, no table).
B7 Traps and failure paths. Result: sections 14 and 15 in the tool's form.
B8 Queue or card file cite. Result: none in this plan.
B9 Prereg rule ids read RULED. Result: FE-05 135:27, FE-06 :28, FE-15 :37 and FE-54 :76 each begin RULED in the last cell. FE-48 (:70) and FE-47 (:69) read OWED and are named in words.
B10 Migration refresh. Result: not applicable, no migration.
C1 Lens prompt measured before the first run. Result: owed at the plan review (orchestrator).
C2 plan-readers then the plan-prep dry run. Result: owed (orchestrator). Ruling quotes sit under ## RR-NNNN ( headings (checked: 6797, 6990, 7061, 7116, 7126, 6973, 6910, 6812, 6741, 6620, 6615, 6761, 3892).
C3 Seats asked as in standard section 3. Result: owed. The integration seat is given the reader list of section 9.
C4 Grounder rules every finding before any fold. Result: owed.
C5 One planner fold. Result: owed. Length before 0 and after this text.
C6 A plan edit wipes the review block. Result: owed. Re-post after any edit.
D1 Queue row before the final re-issue. Result: owed.
D2 Card notes before the fold check. Result: owed. Notes due: the task-564 note on the hold inputs, and the task-568 note on 13 against 8 and the height gap, both in the A4 section 5 text.
D3 Fold check, re-issue, save by dry run then save, plan-prep commit dry run then real. Result: owed.
D4 Name scan of the brief text. Result: owed.
D5 Launch dry run, launch, one Agent call with the BRIEF-FILE line; one Task trailer per card. Result: owed.
E1 The lane copies this checklist into NEXT.md and ticks it in order.
- First edit: the web-import probe (4.8) and a wide related run.
- Phone wide set: npm --prefix mobile run test:ci -- --coverage=false --silent.
- Root: the C2 commit's related run plus the station.
- npm run typecheck and node scripts/analysis/report-schema.mjs --check, recorded green before C1.
- Result: owed (lane).
E2 Off-list path, size over the decision point, root-typecheck fixes over 60 lines, or a contradiction: a grounder rules and the lane goes on. Result: owed.
E3 Station before the output review; the reviewer file committed before any fix. Result: owed.
E4 Reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number. Result: owed.
E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line. Result: owed.
E6 After the push line, no board write until he has pushed. Result: owed.
F1 Counts are taken from files. Nothing is called done without its result line. UNVERIFIED items are listed in section 17. Result: owed at close.

==================================================================
11. FIXED ACCEPTANCE LINES M1 TO M7
==================================================================
M1: met by trap 15 (section 15) and the result lines of sections 10 and 12.
M2: applies conditionally.
- The compare tool brings the report to rest with no loader (scripts/analysis/report-compare.mjs:36). The card changes no report page file.
- But the state switch value "slow" pairs with the app page "checking" (report-compare.mjs:79), which may draw the loader (UNVERIFIED).
- The lane runs node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out docs/reports/lanes/<date>/mcadoptmotion/compare --set subset --states slow --card task-563 at the current page-table sha, before C2 and at close.
- Each failed pair the card causes is fixed or ruled. If "checking" draws no loader, M2 is recorded as not applicable with that evidence.
M3: node scripts/analysis/report-schema.mjs --check is green at E1 and at close. Strict RS-13 is not applicable: ADOPT.GEN-1 (task-560) is RUNNING, not landed, and the card touches no report option.
M4: the motion shows no report field. Its numbers are engine constants (ENGINE_MOTION, ENGINE_SIZES). No literal goes into a binding: BuildAnimation.tsx gains only an import line, and buildFrame is the maths module (no-maths scope at report-no-maths.logic.test.ts).
M5: at close, git diff --numstat <C0 parent>..HEAD -- mobile/src src/lib src/components is reported.
- Named as deleted: the old engine region of buildScene.ts, the old buildAnimation.ts rows, and sampleScene.ts's engine copy (the file is kept as the landing's glue and player, W2).
- Named as kept in place: buildFrame.ts.
- Named as reused: the one engine (makeEngine), the thin layer and the glue.
M6: both seat answers are on record as finding lines (section 12) and ruled by the plan grounder.
M7: the diff holds engine code, engine numbers and the motion parity frames, all synthetic. No mock page file, mock label or trial data. Field keys: none. The FE-48 lock runs at the station.

==================================================================
12. SEAT ANSWERS (finding lines; instruments named)
==================================================================
Integration. Instruments: the mock (v34 path and sha, section 2); the signed field table FIELD-TABLE-v34.md, sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (RR-1303 reading); the adoption plan revision 9 (card table :70, card 5 :207-210); cards task-564, task-568, task-537 and task-16; plan-readers output.
Integration-1 Backward: every importer, test, golden and pin reader of the Files paths is on the line or named not changed in section 9 (tool output, 2,108 lines).
Integration-2 Forward task-564 (the mock's loader). It needs MOTION.govern (locked, anchor 'end'), finish, at, rawT and SIZE.of from buildFrame.ts, the loaderEngine instance, and E.marks(). It replaces the hold inputs (HOLD_MS, list end, STORY_MS 39,790) kept here by ruling 2a. Nothing else here is redone: the thin layer's names stay, and only the hold arithmetic in marks() changes.
Integration-3 Forward task-568 (Build it). It needs makeEngine(cfg) through 562's join (engineParity.logic.test.ts:57-65), MOTION.govern unlocked (factor f) for report moves, and finish for slot replays. It owns the 13 options against 8 rows and the meaning of the height gap (camAt4 Hn). This card draws nothing for o9 to o13 and passes Hn = 440 only.
Integration-4 Forward task-537 (renovation loader). It needs the EngineReno hooks (562, buildScene.ts:546-557) and the governed renovation track (MOTION.govern with accShare and knots, ported here). Renovation rows and data are its own. Nothing here pre-shapes them.
Integration-5 Forward task-16 (landing sample from one real lot). The landing now runs the one engine. engineTimeOf is the one seam shaped for today's 2400 ms timing, and task-16 may retune it; this is named as a part shaped only for this card. The sponsor boxes stay in the sample json and ReportView.tsx.
Integration-6 Process: the phone tests are never run by the pre-commit hook (.husky/pre-commit-checks.sh:70-83). Phone red is taken with the phone package script, as task-562 did. The grounder is to confirm this reading of "never by running the runner directly".
Reality check. Instruments: scripts/analysis/report-schema.mjs --check and its outputs; the page table scripts/surfaces/_schema/report-page.json and its declaration (task-560 is running on it; read only, no line cited); real stored data read only.
Reality-1: the card shows no mock field (the motion and the loader drawing carry no report value). No schema field or stored value is needed, and none is added.
Reality-2: the values on screen are engine geometry and timing.
- Plausibility instruments: S2 marks 34,600, 35,850 and 39,790; S3 and S4 stops and scales equal the operator's; no NaN in any web seek frame; the counter never passes a server figure (F7).
- The on-device look is the operator's pass (section 17).
Reality-3: the counter's no-number form still rolls to the drawing's sample (sampleOf over the engine rows). The sample values move (S14 measured), and they are illustrative only, never a lot figure (buildScene.ts:396-398 text, carried to buildFrame).

==================================================================
13. NOT BUILT HERE (with the owning card)
==================================================================
- The mock loader's timings, its governed camera track and the loader page: task-564.
- The report's 13 options against the engine's 8 rows, and the stage-height gap: task-568.
- Build it on the report, the concept heart and the pressed-heart brand colour (RR-1303 item 4, RR-1304): task-568.
- Fit rule basis narrowing (task-562 review#3) and the fit adapters' square root (review#6): task-568.
- Renovation models and the renovation loader: task-537.
- The landing sample regenerated from one real lot, and any retune of the web time map: task-16.
- More trial material and concepts for the engine (RR-1303 item 5, "later"): no card yet. Raised to the orchestrator.
- The Expo web target's react-native-web gap in the linked mobile/node_modules: environment, named in 4.8, no card. Raised to the orchestrator.
- Spec 126, 135 and 136 notes: left to the grounder after task-560 folds (section 3).
Items task-562's fold carried: review#2 is done in C1 (port record dated line); review#4 is done at E1 and C4; review#1, #5 and #7 need no action here.

==================================================================
14. FAILURE-PATH BLOCK
==================================================================
null: applies, sections 1.2 and 6. rollerAt with a null target rolls to sampleOf (thin layer, unchanged body). A null coverH keeps fit 1. A sample option with no size or no model is not built (sampleScene.ts:26-31).
link expired: not applicable, (including a cached link that lapses later) the engine, the loader frame and the landing player use no link, signed URL or cache entry
request fails: not applicable, the engine makes no request; the loader's request failure path (useParcelLookup stageFailed, useParcelLookup.ts:287) is unchanged
row absent: applies, sections 1.4 and 4.5. An option with no engine row (o9 to o13) draws nothing (hasModel), and its cover cell draws thumbSVG(0), the existing house. A page row absent leaves the cover cell Loading (coverCellsOf, buildFrame.ts:111-118, unchanged).
user not entitled: not applicable, entitlement gates the report before the loader; nothing in the engine or landing reads entitlement
Reduce Motion: applies, sections 6 (F21, F30) and 7. The phone still frame is stillFrameOf over the engine camAt (buildFrame.ts:331-337). The web calm view (sampleScene.ts:833-866) is unchanged and tested by the existing calm cases.
read error: applies, section 1.2. A throw in the engine at frame time is caught by the frame loop's try/catch and calls onFailed (BuildAnimation.tsx:168-178). loaderEngine() is lazy, so its first construction happens inside a frame or inside startSample. A throw at the landing's start fails that effect as before. Engine numbers are proven by the parity frames before any commit.

==================================================================
15. KNOWN TRAPS BLOCK
==================================================================
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 6. Each pin moves in one commit only. F10 is kept by cutting the motion region (C1) with F10b new. The S-values re-pin in C2 and S9 in C3. No test count is pinned for these files.
2: applies, sections 5 (C5) and 10 B2. The system map with node scripts/generate-system-map.mjs is on the Files line. Spec 136 does not move because Spec 135 is not edited. motion.parity.json's scratch generator is named in 4.7.
3: applies, section 5. No M-n, LC-n, R-XX, INV-n, BOOT-1 or FE token in any commit message. Rows are named in words. The FE ids live only in the prereg rules.
4: applies, sections 3 and 9. Every cite was re-read at 2d43a3305. Files of the running task-560 (Specs 126, 135, 136, report-page.json, web_landing.sample.json, core.ts) are not cited by line and left the Files line.
5: not applicable, no page-table key is added or removed; the card changes engine code, frames and the landing player only
6: not applicable, the only added file is motion.parity.json under mobile/__tests__/, which chk3 counts as a test (policy-checks/lib.mjs:18)
7: applies, section 6. Every pin found by grep (buildScene.logic, buildFrame.logic, behaviour, reportChecked, useParcelLookup.test, property, web-landing.ui) is on the Files line and re-pinned, with prior-pin comments.
8: applies, sections 4.3 and 4.5. hasModel reads ENGINE_NUMBERS.BUILD_SEQUENCES.length at its first call. loaderEngine holds an instance from its first call. The engine's pin mode is 'options' from construction (buildScene.ts:1400). reduceMotion comes from matchMedia at start (sampleScene.ts:833) and from the host prop on the phone.
9: applies, section 9 note. scene, sections and fit parity frames are carried unchanged; their writers are named (~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs, fit-gen.mjs). motion.parity.json's writer is gen-motion.mjs.
10: applies, the Files line is written once, in the Description, and is not repeated in this plan.
11: applies, section 5 C0. prereg-MF-151-1 (round 292), the panel record and each red-evidence file are written once. A second write takes the next number (prereg-MF-151-2).
12: applies, section 3. No layout changes. The loader stage keeps STAGE_ASPECT 358/440 (buildFrame.ts:399) at 375 px and on tablet. The landing keeps .lsa --stage-h and the 360 px media rule (web-landing.ui.test.tsx:539). Lines keep screen width by non-scaling-stroke at every width.
13: not applicable, no placeholder or no-value copy is added; Not yet evaluated and Loading stay the existing content keys
14: applies, section 13. task-562's piled review#2 and review#4 are done here. review#3 and review#6 go to task-568. The task-560 sponsor-box note is named in section 9.
15: applies, sections 10, 11 and 12. The standard is applied whole: the mock as the standard, both seats with instruments, A to F with result lines, M1 to M7.

==================================================================
16. DATABASE, IDS, RULINGS
==================================================================
Database: adds no table, the card changes engine code, its numbers, test frames and the landing player only; no migration and no SQL
Ids claimed: MF-151, round-292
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
Operator-only, expect only: the on-device pass on Hermes. It covers the loader drawn by the engine, lines at screen width through react-native-svg's vector-effect support in SvgXml, and the motion code running. It is not a close gate.
UNVERIFIED (each is measured at the step named):
- root typecheck error count on buildScene.ts under noUncheckedIndexedAccess and exactOptionalPropertyTypes (E1);
- next build resolving the import, including any environment need of the build (E1);
- S11, S12, S14 and F3 :219 values on the engine rows (C2);
- S1 length 9, S7 :147 0, and S13 cycle delta 0 (C2);
- F26 to F28 disc and crown widths (C2);
- web seek values at 5 s (scaleX 0.182), 10.4 s, 14.1 s, 24.8 s and 26.1 s under the time map (C4);
- whether report-compare's "checking" page draws the loader (M2);
- the order of the pinned lines inside the v34 page (only their presence was checked);
- the meaning of the 440 against 424 height gap (task-568);
- the import-time cost of the shared engine instance in phone tests;
- react-native-svg honouring vector-effect (on device).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-562 plan PLAN-562-v2; scope follow-up ruling 4a): growU, restsOn and PV enter with rowFix in task-562 (rowFix calls growU and restsOn, v29-motion.js:109, :118, :122; growU reads PV and R.grow). They are exported once from mobile/src/lib/buildScene.ts and mobile/src/constants/buildAnimation.ts, and this card imports them rather than copying them. PA stays with this card: it is read only by needT and allow (v29-motion.js:24-25), which this card ports. The old engine region in buildScene.ts is delimited by ENGINE CORE PORT markers. buildScene.logic.test.ts S9 reads the old region and S9b reads the port; the two merge when this card deletes the old code. The web line of AC14 is re-answered here.

Dated note 2026-12-22 (from task-562's plan): PV enters task-562 with growU, restsOn and xy; PA stays here. The engine files import buildAnimation by relative path, so the web landing reads them by relative path; the root tests' vi.mock aliases still apply to buildFrame.ts's own imports. EngineConfig.lot is metres; the schema has no lot depth and no lane field; the phone page holds display text, not numbers, so do not parse it. Settle with task-568 the report's 13 options against the engine's 8 rows and the height gap. Motion frames add roles to the mocks list of scene.parity.json and append to the motion entry's scope and portedTo (an array of repo paths) in engine-port-record.json. The web landing re-answers the web line of AC14.

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the landing sample draws one sponsor box per shown option after the ad_position_1 rename; this card inherits that when it moves the landing onto the shared engine.

Dated note 2026-12-22 (scope grounder for task-563, RR-1238, RR-1292, RR-1305; not an operator ruling, each point has its undo): (1) Size re-based with tests (the review diff counts tests): expected about 222,000, high about 312,000, stop 340,000; one card, no split. (2) The loader keeps its hold, list end and STORY_MS 39,790 as inputs over the engine's marks; the mock loader's timings are task-564's. (3) sampleScene.ts is edited in place; AC10 and item 3 read: the engine copy in it is deleted; the file stays as the landing's glue and player (a renamed file counts twice in the review diff and would pass the stop). Undo: rename later as its own card. (4) The web imports buildScene.ts by relative path; buildFrame.ts's two @/ lines are not changed. The whole ruling is at lanes-20261222/adopt563/A4-SCOPE-RULING.txt.
<!-- SECTION:NOTES:END -->
