---
id: TASK-562
title: >-
  McAdopt card: the engine core, its numbers and the pre-built sections ported
  into the phone engine, concept fitting by declared rules, and the FE-48 lock
  (ADOPT.ENGINE-1; RR-1249, RR-1274, RR-1281, RR-1289)
status: BUILT
assignee:
  - '@lane-mcadoptengine'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T20:18:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-562/GROUNDER-PLAN.md
  - docs/reports/reviews/task-562/TRIAGE-PLAN.md
  - docs/reports/reviews/task-562/seat-integration-1.md
  - docs/reports/reviews/task-562/seat-reality-check-1.md
  - docs/reports/reviews/task-562/seat-regression-1.md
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
  - docs/reports/lanes/2026-12-22/mcadoptengine/REPORT.md
  - docs/reports/lanes/2026-12-22/mcadoptengine/GROUNDER.md
  - docs/reports/lanes/2026-12-22/mcadoptengine/TRIAGE.md
priority: high
type: build
ordinal: 233210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the engine core, its numbers and the pre-built sections ported into the phone engine, concept fitting by declared rules, and the FE-48 lock (ADOPT.ENGINE-1; RR-1249, RR-1274, RR-1281, RR-1289)

This card is ADOPT.ENGINE-1. The one shared engine is the engine core (engine, motion, the engine's numbers and the pre-built sections code) in mobile/src/lib/, which the phone report, the loader and the web landing all run; this card ports its core and ADOPT.ENGINE-2 (task-563) completes it. The pre-built sections are the hybrid engine design of RR-1249 and RR-1253, which the engine builds a concept from; they are not a separate library. Engine parity frames are the outputs the repo engine produces for a fixed list of inputs, committed as engine data with the name and sha256 of the mock engine file that gave the same outputs; a test holds the repo engine equal to them. This card writes the scene, sections and fitting frames; ADOPT.ENGINE-2 adds the motion frames.

What it builds:
1. A TypeScript port of the mock's engine core into mobile/src/lib/buildScene.ts (531 lines, 38,392 bytes today), typed. The engine's numbers go into mobile/src/constants/buildAnimation.ts.
2. The pre-built sections code, ported typed alongside the engine (RR-1289: the operator answered yes to the pre-built sections entering with the engine in this card, with the City trial concept staying out). The source is the mock's sections module as first built in the v29 lane (src/v29-parts.js, 16,487 bytes), plus the extension the v33 mock round is adding (RR-1286 item 4). The latest mock lane's sections files are the source, pinned by sha at plan time. Their home is mobile/src/lib/buildSections.ts.
3. The port record names every mock file it ported from, its version and its sha256. This is the second of the two places a mock version is named. The v32 mock lane carries only v32-bm.js, v32-nb.js and v32.css, so the engine files still come from the v29 lane.
4. Fitting as declared rules (RR-1274): a pure fit function plus mobile/src/constants/concept-fit-rules.json. The rule values are the operator's to give. Until he rules them, the bubble's middle line shows Not yet evaluated.
5. Dated notes quoting RR-1289 verbatim, prior text kept, on the mock rule where it says engine core only: Spec 126 section 0b item 8 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:79), the FE-48 row (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:70) and section 1 of the standard file (docs/specs/02-web-admin/mcadopt-standard.md:11). Each says the engine core now also holds the pre-built sections code. Each says the City laneway trial data file and the mock's scene, page files, texts and other trial data stay out. The handbook and the system map are regenerated.
6. The FE-48 lock: src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts. FE-48 stays OWED for that path at Spec 135:70, and the lock note goes on that row. The lock must not pin the pre-built sections out.
7. Engine parity frames for the scene, the sections and the fit.

Not on this card: motion, the loader and the web landing on the engine, and the deletion of old exports and sampleScene.ts (ADOPT.ENGINE-2, task-563). Still out: the City laneway trial data file and any City plan figure (RR-1251); the mock's scene, page files, mock-only texts and other trial data.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock; its engine and sections files are pinned by name, version and sha256 in the port record.

Size: expected about 283,000 bytes of review diff, stop 350,000, at registration (R 180k, D 0, G 3k, F 46k; 1.3 x 180 + 49 = 283; 1.67 x 180 + 49 = 349.6). Dated 2026-12-22 (scope grounder S1, RR-1238): file by file with tests, expected about 225,300, high about 326,700, the stop unchanged; no split. The orchestrator set it at registration. The sections share of R is an estimate made from the v29 file and the v33 files so far; a grounder rules any new figure at the stop. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: card zero (task-558) is built and folded, with its dated notes at Spec 126:79 and on FE-48 at Spec 135:70, so this card lists no dependency. It can run beside ADOPT.COMPARE (task-559) and ADOPT.STORED (task-569). ADOPT.COMPARE also changes the standard file, so whichever of the two folds second re-reads that file at its plan. If ADOPT.COMPARE has not folded when this card is planned, the plan says so. ADOPT.ENGINE-2 (task-563) waits on this card.

Ids claimed in the ledger: MF-150, round-291. FE ids are claimed at plan time. No migration.

Named readers: src/tests/surfaces/handbook-rule-map.logic.test.ts and docs/specs/00-architecture/00_system_map.md. Both read what this card changes, because it puts dated notes on a register row and on Spec 126. The handbook-rule-map test reads the handbook Status lines, and task-558 missed it. Also named: every importer of buildScene.ts and buildAnimation.ts, traced at A2.

Known failure points: the FE-48 lock sits under src/tests/surfaces/, so the card needs a prereg file, a panel record and the McFrontend-Task trailer. The v33 sections files may still be changing when this card is planned. The sections code may come out larger than the estimate. Unverified at registration: that the engine runs on Hermes and in the web build; how the mock settings split into engine numbers and page settings; whether flipping FE-48 needs a fresh ruling. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-150-1.json, docs/reports/panels/MF-150.json, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildSections.ts, mobile/src/lib/conceptFit.ts, mobile/src/constants/concept-fit-rules.json, mobile/src/constants/engine-port-record.json, mobile/__tests__/fixtures/engine/, mobile/__tests__/engineParity.logic.test.ts, mobile/__tests__/buildScene.logic.test.ts, src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts, src/tests/surfaces/register-locks-resolve.infra.test.ts, src/tests/surfaces/handbook-rule-map.logic.test.ts, docs/reports/red-evidence/MF-150/, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/00-architecture/00_system_map.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard, with section 1 read together with this card's own dated note.
- [x] #2 M2: applies to any Build it frame the port changes; if ADOPT.COMPARE has folded, that switch subset's evidence is regenerated and green; if not, the plan says so and the engine parity frames stand as the proof.
- [x] #3 M3: the schema check is green at the first step and at close; strict RS-13 is stated as applying or not, by whether ADOPT.GEN-1 has landed.
- [x] #4 M4: the engine shows no report field; its numbers are typed constants and the fit rules are data in concept-fit-rules.json, with no literal in a binding.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the ported engine added beside the old engine code (ADOPT.ENGINE-2, task-563, deletes the old code) and the constants file reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the diff holds the engine core, the pre-built sections code, the engine's numbers and the engine parity frames only; the City laneway trial data file, the mock's scene, page files, mock-only texts and other trial data are absent.
- [x] #8 The port record names every mock engine and sections file, its version and its sha256.
- [x] #9 The pre-built sections code is ported typed alongside the engine and covered by engine parity frames.
- [x] #10 The fit function is pure and its rules live in concept-fit-rules.json; a value not yet ruled shows Not yet evaluated.
- [x] #11 The engine parity frames are committed and a test holds the repo engine equal to them, proven red on a planted change.
- [x] #12 The dated notes quoting RR-1289 are on Spec 126:79, the FE-48 row at Spec 135:70 and section 1 of the standard, prior text kept; the handbook and the system map are regenerated and handbook-rule-map passes.
- [x] #13 The FE-48 lock exists, fails on a planted mock page file in the repo, and passes with the pre-built sections code in place; a prereg file, a panel record and the McFrontend-Task trailer cover it.
- [x] #14 The Hermes and web-build result of the engine is recorded.
- [x] #15 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-562-v4 · task-562 · ADOPT.ENGINE-1, McAdopt card 4 · McFrontend id MF-150 · lane mcadoptengine · board wf2/board: cites read at b09102b4ae70f18115dc68eb25bed4eb108cc3c1; the board is now b66e96112069e944b94eef80014d1f4868dc736b with task-559 (d27d3b365) and task-569 (3b51e2d1c) folded; every cited Files path is byte-identical to b09102b4a except docs/specs/02-web-admin/mcadopt-standard.md (559's dated note after A1, re-read); the task-569 fold touched none of this card's Files paths (Specs 126, 135 and 136 unchanged; it changed Spec 99, surface-conformance.logic.test.ts at :345 and fixture goldens) · Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole (section 13) · scope rulings S1 to S11 of A4-SCOPE-RULING.txt and the follow-up A4-FOLLOWUP-RULING.txt are written into the sections they concern; v4 folds the plan grounder's F-1 to F-12 (docs/reports/reviews/task-562/GROUNDER-PLAN.md), each with its undo

0. HEAD, IDS, PATH, ORDER
- Type build, milestone m-3, labels LANE-PHONE, McApp, McAdopt. Full plan stage (src/tests/surfaces/** and docs/specs/** are not on the light allow list).
- Ids (A3): MF-150 and round-291 are held in ~/Buildo-scratch/ids (owner: adoption card 4, ADOPT.ENGINE-1). FE ids: none. No migration. Round 291 goes only into the prereg file.
- The orchestrator writes the queue row MF-150 before the fold check (D1). This plan cites no queue line.
- Lane chain (RR-1291 reading): phone lane, after task-559. task-563 waits on this card's fold.
- task-559 (ADOPT.COMPARE) folded at d27d3b365. Its one standard edit is the dated note directly after A1, now line 34; lines 1 to 33 did not move, and section 1 at line 11 is unchanged. This card appends its note to the end of the section 1 paragraph, a separate hunk. The fold also brought mobile/app/(auth)/report-compare.tsx, mobile/metro.config.js (REPORT_COMPARE_WEB stand-ins), react-native-web ~0.21.4 and src/tests/surfaces/mcadopt-cards.logic.test.ts (reader line in section 9).
- The one re-read step: at the lane's first step the lane re-reads mcadopt-standard.md at its base. It confirms that section 1 still holds the words "Only the engine core (engine, motion, the engine's numbers) enters the repo" (line 11 at b66e96112), appends the note at the end of that paragraph, and records in NEXT.md the line it used. If the text has changed by launch, a grounder rules the note's place (E2).

1. RULINGS AND MOCK QUOTED (each sits under its ## RR-NNNN ( heading in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)
Ruling: RR-1289 "yes"
Ruling: RR-1249 "I like 2"
Ruling: RR-1253 "proceed with the new mock including the hybrid engine design for more details"
Ruling: RR-1274 "we just make the plans fit the max build or close to it.. with rules for decks etc."
Ruling: RR-1251 "let's do 2 - no user will ever see these - it's fine."
Ruling: RR-1278 "I agree if the grounder agrees"
Ruling: RR-1281 "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1242 "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"
Ruling: RR-1270 "1-4 yes and you can check these"
Ruling: RR-1270 "1 card size up to about 350,000 for about 9 new cards rather than 250,000 for 13"
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree"
Mock: ~/Buildo-scratch/lanes-20261221/mock-phone-report-v29/src/v29-engine.js "The one engine factory (MKENG) every loader and the report use."
Mock: ~/Buildo-scratch/lanes-20261221/mock-phone-report-v29/src/v29-motion.js "const liftH = (h, u) => Math.min(h, R.grow * 0.93 * (u / 1000) / PV);"
Mock: ~/Buildo-scratch/lanes-20261221/mock-phone-report-v29/src/v29-parts.js "ADOPT INTO: (trial only, not for the app yet) the one engine's parts library beside mobile/src/lib/buildScene.ts."
The approved mock is v32: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html, sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2 (re-hashed at plan: matches). v32 carries no engine file, so the engine files come from the v29 lane it is built from (card item 3).
v32 is the accepted page. The v33 round is the sections extension asked for by RR-1286 review item 4 (orchestrator's Ruled line: "the hybrid parts library is upgraded with more pre-built sections") and brought into the engine core by RR-1289 "yes"; its page is not reviewed. Its sections file ~/Buildo-scratch/lanes-20261222/mock-phone-report-v33/src/v33-parts.js and its build script build-v33.mjs are pinned by sha in plain words here and are never quoted as a mock (F-12; undo: revert the sentence).
Readings used:
- RR-1289 changes RR-1281's wording: the engine core now also holds the pre-built sections code. The City trial concept stays out.
- RR-1274 gives the principle of fitting by declared rules. The rule values are the operator's (S7).
- RR-1292: each open choice is grounded, logged with its undo, and not waited on.

2. THE FILES LINE
The card tool writes the Files line once, in the Description. This plan refers to it and does not repeat it (trap 10). It holds no queue file. The card's own task file is edited by the backlog CLI, is counted by no rule (isOwnTaskFile in check-lane-close.mjs) and is carried by C0 as in commit 069872285 (F-12).
- S11: A4 ruled "add nothing, drop nothing". Departure found by reading (trap 7): landing the lock while the FE-48 row stays OWED turns two existing tests red.
- src/tests/surfaces/register-locks-resolve.infra.test.ts:77 says an OWED row whose lock is tracked is a problem unless its id is on FLIP_PENDING (:33).
- src/tests/surfaces/handbook-rule-map.logic.test.ts:284-291 (C-T2) expects every one of the thirteen lock rows not on BUILT_BY_367 (:263) to be OWED with no lock file on disk.
- Both paths join by description correction D-1 (the FE-39 precedent at register-locks-resolve.infra.test.ts:26-29). Undo: none that keeps the lock, short of the operator flipping the row to RULED.
- D-4 (F-10): docs/specs/00-architecture/00_system_map.md joins the line. Ruled now (E2): if npm run system-map moves the map, the lane stages that one file in C5, because acceptance line 12 requires the regeneration, and the close tool refuses a changed path outside the Files line. Any other off-list write still stops for a grounder. Size: the contingent 12,000. Undo: restore the file and drop the path.
- Rule-list rows (rule-lists.json): mobile/** is mobile; src/tests/** is tests, and src/tests/surfaces/** is also surfaces (frontend); docs/specs/02-web-admin/** is specs; docs/specs/00-architecture/** is queue-records (no list attached); prereg-MF-* and panels are panel-records; red-evidence is loop-and-red-evidence-records. Nothing on the line is exempt (rule-lists.json:264), so everything is counted (S1).
- Generated output on the line, with its writer: 136_mcfrontend_handbook.md by node scripts/surfaces/generate-surface-handbook.mjs --write; 00_system_map.md by npm run system-map (scripts/generate-system-map.mjs).
- The scene and sections parity frames are engine data written by the scratch-only generator (3.6), and fit.parity.json is written by hand. None of them is a repo generator's output.
- Not on the line: mobile/src/lib/buildFrame.ts and src/components/surfaces/web/sampleScene.ts (task-563's).

3. WHAT IS BUILT
3.1 The engine core port into mobile/src/lib/buildScene.ts (card item 1; S2, S3, S4).
- S3 (add beside, ruled): the port sits beside the old code. No old export changes name, signature or behaviour. The old code stays until task-563 deletes it (its AC9 ends the doubling). The callers of the old API stay as they are: BuildAnimation.tsx:48, useParcelLookup.ts:22, buildFrame.ts:31, and the tests in section 9. Undo: task-563 renames or collapses the old code.
- Why one closure: the old file already declares ix, cl, lerp, prog, eOut, eInOut, eSine, eIn, eBack, dropOff, mixC, lerpB, smooth, setTheta, R, S, MAT, boxS, gableS, solidOf, faces, specOf, EMPTY, SPECS, specAt, camPre and others at module level, and the mock declares the same names. So the whole port sits in one module-level closure between the comment lines // ENGINE CORE PORT BEGIN (task-562) and // ENGINE CORE PORT END. Only these names leave it:
- makeEngine(cfg?: EngineConfig): Engine, the mock's MKENG;
- setEngineTilt and engineTiltNow (the mock's page-wide setTilt and tiltNow);
- ease, liftH, rowFix, growU, restsOn;
- the types EngineConfig, Engine, EnginePiece, EngineRow.
None of these names is an old export (checked against the 25 export lines at head).
- The closure defines functions and constants only and does no per-instance work at import; the tilt state starts at the mock's default; T1 walks ENGINE_NUMBERS and asserts no undefined, NaN or Infinity before the typed copy (F-12; undo: revert the sentence).
- Scope (S2, ruled): all of v29-engine.js (1,131 lines, the PRIMS, TILT and the MKENG factory), typed. From v29-motion.js only ease (:18), rowFix (:106-135) and liftH (:137).
- Grounder ruling (A4 follow-up 4a, grounder not operator): rowFix calls growU (:109, :118) and restsOn (:122), and restsOn calls xy (:103-104). All three must come with rowFix; PV enters; PA stays with task-563.
- They are exported once from buildScene.ts, so task-563's motion imports them and never makes a second copy. Undo: a grounder may make growU and restsOn private, and task-563 then exports them.
- The only table values the three read are R.grow and PV. The inline literals the mock writes in the function text (0.93, 1.25, the default u of 600, the side threshold 6, 0.05, 0.06, 1e-3, the default out motion { d: 0, u: 360 }) port as written, in the mock's order, and are not in ENGINE_MOTION.
- PA is read only by needT and allow (:24-25), which are task-563's (follow-up ruling 4a). Undo: task-563 adds PA.
- Every other MOTION function stays with task-563 (S2): lims, knots, govern, windows, isRest, finish, rawT, at, needT, allow, wrap; so do the SIZE table and the loader constants of v29-settings.js. Out of both cards: v29-scene.js and the v29-app, -gal, -bp and -states files. v29-look.js (MKLA, Build it per concept) is task-568's. The reno wiring is task-537's.
- S4 (instance options, ruled): the whole factory is typed, with nothing cut (RR-1221). garden 'back' (default) or 'front' is live and framed. reno is a typed hook interface only (ostart, plan, flat, N, extra, spin, cammod); no renovation data enters. corner, setCorner, setLane, setNeighbours, setCityX, discX, setOverlays (under, over and group callbacks), setHold and scope are typed optional members, off or null by default. Undo: delete hooks the operator calls mock-only at task-563, a size decrease.
- Units (F-6): EngineConfig.lot { w, d } is in metres (mock default 7.6 by 37); corner and lane are booleans; garden is back or front. The schema has lot_size_sqm (parcel.areas.lot_size_sqm), is_corner_lot (parcel.lot.is_corner_lot) and frontage_m; it has no field for lot depth and none for lane. The house geometry is fixed model coordinates (x 0.9 to 6.7 m); lot width and depth drive only the city, plate, tint and camera scale, so no card may derive a drawn house width from a lot figure. The phone page carries display strings only (for example "19.1 ft (5.81 m)"), so task-563 and task-568 must not parse that text; a number reaches the phone as a typed server value (standard rule 5).
- Per-instance state: the mock mutates its tables inside each instance (BUILD_SEQUENCES[2], retimeDrop, the reno splice, CFG.rows). The port takes a deep copy of the frozen constants per instance, by a typed JSON round-trip (Hermes-safe; no structuredClone). The order of arithmetic is kept as the mock writes it, so node gives bit-equal numbers (3.6).
- Imports (F-2): buildScene.ts, buildSections.ts and conceptFit.ts import the numbers by relative path ('../constants/buildAnimation'), not the alias. Reason: the at-slash alias means mobile/src in the phone tree and src in the Next tree (the two tsconfig files), and task-563's web landing reads mobile files only by relative path (the import-free parcelSearchCore precedent). buildScene.ts's single existing import specifier (:40) changes; its names and every old export do not. The root tests' two vi.mock lines resolve to the same file (reading; settled by the wide run at C1). Undo: back to the alias, and task-563 edits three lines.
- The port imports no DOM or React Native module, uses no window or document, and has no bare !. A needed ! carries an inline why-comment (non-null-assertion-comment.logic.test.ts).
- S3 and S10 header (F-5): lines 11 to 13 (the Mock 10 clause, RR-0757, fe.48) stay byte-identical. The dated paragraph is appended after the existing header and says: the file now also holds the engine core ported from the approved mock's engine files under RR-1278, RR-1281 and RR-1289; the files are named with their sha256 in mobile/src/constants/engine-port-record.json; the old exports above the port are kept until task-563. This corrects the scope ruling's S3 line "Rewrite the stale buildScene.ts header (lines 1-26)": that clause concerns Mock 10, which stays barred under Spec 126. Undo: a dated prior-text-kept line if the lane edits it anyway.

3.2 The engine's numbers into mobile/src/constants/buildAnimation.ts (card item 1; M4, M5).
- The mock's tables move here under names that do not collide with the old tables: those of v29-engine.js :57-140 and :210-409, plus BUILD_CAMERA_V4, PHONE_VIEW, FRAMES and the corner and tuner constants, as one exported, deeply readonly object ENGINE_NUMBERS, keyed by the mock's table names, typed.
- BUILD_CITY and BUILD_MATERIALS already equal the mock's (A1); ENGINE_NUMBERS reuses them by reference (M5 reuse). BUILD_TIMING, BUILD_CAMERA, BUILD_STAGE and BUILD_STOPS differ, so they enter as new copies inside ENGINE_NUMBERS. The old tables stay byte-identical.
- ENGINE_MOTION = { grow: 14, PV: 1.875 } (V18S.motion.grow, v29-settings.js:15; PV, motion :19). PA stays with task-563.
- SECTION_MATERIALS and SECTION_SKINS hold the numbers the sections read: MAT, SEAM line and width, and BRICK (v29-parts.js :20-21); the v33 MAT additions (v33-parts.js :7-8); the V33SK skin numbers (v33-parts.js :12-14); V23S.look26.stone and .shingle (v29-settings.js).
- The numbers are typed constants, never page settings. The text of a number is never a word.

3.3 The pre-built sections into mobile/src/lib/buildSections.ts (new; card item 2; RR-1289; S8).
- Home: beside buildScene.ts and buildFrame.ts, with the same build* naming.
- Ported from v29-parts.js (16,487 B): :14-68 (MM, num, MAT, SEAM, BRICK, C, onFace, the parts P: wall, floor, roof, window, door, garage, band, stair, openings, and compile) and the parts, MAT, num and compile members of the return at :80.
- Not ported from v29-parts.js: :11-13 (the LANE placeholder, replaced by a typed parameter); :69 (the page's material switch); :70-79 (CP, inst calling MKLA and bp calling MKBP, both task-568's); :82-120 (page glue with document and window).
- Ported from v33-parts.js (10,554 B), :7-63: the MAT additions, V33SK, skinOf, ring, and the parts parapet, cornice, roofdeck, gable, gutter, wgroup, steps, porch and deck. V33BX (:64-71) is a sheets helper returning page-text keys; it is task-568's and stays out.
- The v33 splice, read in build-v33.mjs (planner correction of S8's ":63-71"): the edits at :66 (onFace east and west faces), :67-68 (wall skin by skinOf and o.mat), :69-70 (band o.mat) and :71 (the v33 parts inserted before compile) are ported. :63-65 are trial data (V33T and its pick, trial-a-parapet.json, trial-b-gable.json) and stay out (S10). :72 is the page's material switch. :73-78 are sheets (task-568's).
- API: makeSections(concept: ConceptData) returns { parts, compile, MAT, num }. ConceptData is typed { name, material, nums, defaults, parts, rooms: { g, gOpen, u, uOpen }, style? } and replaces the closure's LANE. A missing number throws Error('sections: no number <name>') (the mock's :17 refusal). An unknown part name throws Error('sections: no part <name>').
- Header: ported under RR-1289 (the pre-built sections enter with the engine; the City trial concept stays out). The mock's own header stays in the mock, which is not edited (S10).
- S8 (ruled): pinned by sha at plan time. If the v33 files change before the lane's last commit, the record keeps the old sha and the frames stay equal to it; a changed sha becomes a follow-up, with a dated line in the record, on the card that adopts the newer mock, not a split or a reopen (RR-1238). If v33 is rejected outright, its part of buildSections.ts is deleted as a grounder-logged change. Undo: re-pin the record and regenerate the frames.

3.4 The port record, mobile/src/constants/engine-port-record.json (new; card item 3, AC #8; S6).
- Written once, in C1, as one JSON file. It holds names, sizes and hashes only, no mock text. It is the second of the two places a mock version is named.
- Fields: schema "engine-port-record-v1"; standard (the v32 page path and sha256 above); mockLane; files[]; spliceRule; generator; dated[]. The record names no mock file for the fit and the fit frames carry no rules-file sha: the mock has no fit function (F5; F-4).
- Each files[] entry is { role, name, version, bytes, sha256, portedTo, scope }. portedTo is an array of repo-relative paths, each tracked and under mobile/src (F-3). The six entries, hashed at plan with shasum -a 256:
- engine: ~/Buildo-scratch/lanes-20261221/mock-phone-report-v29/src/v29-engine.js, v29, 92,639 B, sha256 28f5dab513a05daa1abb86a69414a06b9774813394da37476b27b3f8700eec39, scope whole, portedTo [mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts].
- motion: .../v29-motion.js, v29, 17,884 B, sha256 e098715e98995bd5d15ddcca1348f3df21a559c9db525992987458b34f603670, scope ease, rowFix, liftH, growU, restsOn, xy, PV (PA stays with task-563), portedTo [mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts].
- settings: .../v29-settings.js, v29, 18,427 B, sha256 c48b8751c98f9e88bb5ed045a8deef6473fc155bff3888c151a725a08d62c69e, scope V18S.motion.grow and V23S.look26.stone and .shingle, portedTo [mobile/src/constants/buildAnimation.ts].
- sections: .../v29-parts.js, v29, 16,487 B, sha256 cc29e56610ad49589cd562f673a7c9464ef73594aed39dddca82a1cf3d5500ad, scope lines 14-68 and the return members at :80, portedTo [mobile/src/lib/buildSections.ts].
- sections-ext: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v33/src/v33-parts.js, v33 (sections extension, RR-1289), 10,554 B, sha256 37789bbc4685e3cbec8e5010cf258a24204dbceedb97889faed5c8d88481f2cb, scope lines 7-63, portedTo [mobile/src/lib/buildSections.ts].
- splice: .../mock-phone-report-v33/build-v33.mjs, v33, 18,605 B, sha256 e0bd992d80a78c16665bd8edb9b8e3cdee7cc53c57a6bd7788ff8fd2d1ba9607, scope edits :66, :67, :69 and :71, portedTo [mobile/src/lib/buildSections.ts].
- The record (scope and spliceRule text) and the prereg avoid the marker words of 3.7: names, hashes, line numbers and role words only (F-3).
- Readers: the parity test checks every role in a frames file's mocks list against the record entry of that role (3.6); the FE-48 lock reads the six sizes and shas and the portedTo arrays (3.7). Undo: move it to docs if the handbook generator prefers.

3.5 Concept fit (card item 4; RR-1274; S7). The mock has no fit function (F5), so this is written fresh (F-4).
- mobile/src/lib/conceptFit.ts (new, beside lotForm.ts and semiQuestion.ts): conceptFit(concept, maxBuild, rules): FitResult. Pure: no I/O, no clock, no module state.
- Exported types: ElementKey = deck, porch, steps, gutter, parapet, cornice. MaxBuild = nullable numbers named as the report schema names them: gfa_max_m2, footprint_max_m2, footprint_fit_m2, footprint_fit_pitched_m2, buildable_width_m, depth_fit_m, height_max_m, height_fit_m, height_fit_pitched_m, wall_storeys; units metres and square metres as the schema's x-unit says. FitConcept = { base_m2: number; elements: Partial<Record<ElementKey, number>> } (base_m2 and counts come from the caller). FitRules = { schema, status: 'unruled' | 'ruled', source, body: { basis: one numeric MaxBuild key or null, targetShare: number or null }, elements: Record<ElementKey, { counts, maxShare, unit_m2 }> (each null while unruled), partElement: part name to ElementKey or null }. FitResult = { evaluated: false } or { evaluated: true, fitted_m2, scale, elements: Record<ElementKey, number> }.
- Meaning: fitted_m2 = targetShare x maxBuild[basis], never above it. scale = fitted_m2 / base_m2, a unitless area ratio (a caller's linear factor is its square root; where that is computed is task-568's). elements[k] = how many of that element are kept (0 drops it) = min(concept count, rule counts, floor(maxShare x fitted_m2 / unit_m2)).
- partElement shipped as: parapet to parapet; cornice to cornice; roofdeck to deck; deck to deck; gutter to gutter; steps to steps; porch to porch; gable, wgroup and every v29 part (wall, floor, roof, window, door, garage, band, stair, openings) to null (body, not fit-governed). My reading; it is data, so the operator changes it with no code change.
- mobile/src/constants/concept-fit-rules.json (new; the first .json in constants; JSON import already used at SearchBinding.tsx:18) ships { schema: concept-fit-rules-v1, status: unruled, source: RR-1274, body: { basis: null, targetShare: null }, elements: each of the six keys { counts: null, maxShare: null, unit_m2: null }, partElement: the map above }.
- Refusals: status not ruled, or any needed value null, or the basis figure null, NaN, not finite or at most zero: { evaluated: false } with no number, never a fitted size of 0 or NaN. base_m2 not a positive finite number: Error('fit: no base size'). A concept element with no rules entry: Error('fit: no rule for element <key>'). A ruled value out of range (targetShare at most 0 or above 1, negative counts): Error('fit: bad rule <key>').
- Who builds the fitted ConceptData: task-568, the first caller, writes the two adapters (ConceptData to FitConcept; FitResult to a fitted ConceptData). This card ships the types, the map and the pure function and no adapter, because it has no caller and shows nothing.
- Rule 5 record: the fit is the declared-rules step of standard rule 9, RR-1274 and card item 4. This card adds no caller and shows nothing, so no deviations row is owed here. Whether the shown fitted size is computed on the phone or sent by the server is task-568's plan answer under rule 5 (the function is pure and imported by relative path, so a server can run it), or task-568 adds the deviations row with adjudicator and date. My reading; undo: add the row now.
- AC10 (F-7): the literal "Not yet evaluated" is not in the function. The existing content key build.not_evaluated (mobile/src/generated/surfaces/mobile_parcel_detail.json:37) is what task-568's bubble binds evaluated false to (standard rule 6, M4). The showing half of AC10 (card item 4, the bubble's middle line) lands with the bubble on task-568, because no bubble component exists in the repo and the binding is a surface edit off this card's Files line. This card's evidence: conceptFit returns exactly { evaluated: false } while unruled, and T3 reads mobile_parcel_detail.json and asserts build.not_evaluated holds Not yet evaluated (a read of an existing file). This card shows nothing; the visible line is task-568's. A dated card note says so (notes owed, section 8). Undo: bind in a surface file here (adds a Files path).
- Operator-only: every rule value, the basis choice, the unit_m2 values. Meanwhile the file ships unruled. Undo: fill the JSON and add frames.

3.6 Engine parity frames, the generator and the first lane step (card item 7; AC #9, #11; S5; F-1).
- Place: mobile/__tests__/fixtures/engine/scene.parity.json, sections.parity.json and fit.parity.json. They count toward the size; no exempt row (S5).
- scene.parity.json and sections.parity.json each hold { schema, mocks: [{ role, sha256 }], inputs, consts, frames }. Scene roles: engine, motion, settings. Sections roles: sections, sections-ext, splice, settings. name and version stay in the record only. The test checks every listed role's sha against the record entry of that role and fails on an unknown role. task-563 appends motion frames by adding roles.
- fit.parity.json holds { schema, mock: null, spec: "PLAN-562 3.5 conceptFit, RR-1274", claim: "internal consistency", rules: [inline synthetic rule sets], maxBuild: [inline sets], frames } with no mock and no rules-file sha (F-4).
- Frame design (grounder ruling A; counts read from mock source, UNVERIFIED until C1 and C2 measure them): one compact JSON line per frame. Scalars are stored whole: t, thetaAt, the five camAt numbers (s, fy, ts0, ts1, py), optionAt, landAt(k), marks(), piece counts, the typed fit values. Lists and strings are stored by sha256 of canonical JSON only: piece lists, skins, rooms, SVG strings (plus byte length for SVG), cityLayer().
- Canonical JSON: JSON.stringify in the mock's key order with a replacer that writes NaN, Infinity, -Infinity and undefined as strings, so none is silently turned into null. On a sha mismatch the test recomputes and prints the first differing piece id.
- The 75 scene frames: {c, k, t, n:[theta, s, fy, ts0, ts1, py], o, p:[count, sha], g:[svg sha, bytes]}, about 320 bytes. Instances back and front x options 1..8 x 3 times (turnStart(k), turnStart(k) + each / 2, turnStart(k) + each - 16) = 48 frames; narrow lot 4.5 x 30, wide lot 15 x 45, corner (setCorner true), no lane (setLane false) x options 1 and 8 x 3 times = 24 frames of {c, k, t, h} (h = sha over the canonical cam numbers and the svg sha and bytes; pieces are lot-independent and already framed); the join config 3 frames. cityLayer sha, landAt and marks are held once per configuration in consts.
- The sections frames: {p, m, n, h} (part, material, piece count, sha of the whole canonical return), about 120 bytes; 90 expected (6 material-free parts, wall, band and openings x 7 materials, nine v33 parts x 7), 126 at most; materials metal, brick, stucco, lap, batten, stonev, panel, on one small synthetic ConceptData in the file. compile() is framed for metal and brick: scalars (lot, plinth, setbacks, key) whole; pieces, rooms, rooms2 and skins by sha; used whole. The two named refusals are stored whole.
- The 57 fit frames: whole values, about 160 bytes each, from the inline rule sets: each rule key at its value, one step above and one below; each refusal; flat and pitched basis; unruled. Written by hand from 3.5 and reviewed. Their claim is internal consistency (the function equals its own written spec), not equality with the mock. AC11's "name and sha256 of the mock engine file" does not apply to the fit (card note owed). This replaces the follow-up ruling 4e detail "the fit frames carry the rules file sha": a sha would make the day the operator fills the file a red repo test.
- The join (F-1): a test-local fixture in engineParity.logic.test.ts takes compile() of the synthetic concept (metal) and builds an EngineConfig the way the mock's Build it glue does (lot from K.lot, plinth from K.plinth and the lot, piv from the footprint's middle, garden back, no trees, the sections MAT as materials, K.skins as skins, a rows callback that sets row 0 empty and row 1 to K.pieces). It is typed, so the phone typecheck fails if compile output stops fitting EngineConfig. Its three scene frames (option 1 start, middle, end) are in scene.parity.json as config join; the generator applies the same glue, written in the generator. No Build it code is ported (rows is one line; the rest is task-568's). The lane reads v29-look.js :73-80 for the glue and keeps it in the test and the generator only. If compile's shape must change later, task-568 changes the typed return and the fixture together.
- Out of this card by written choice: renovation storeys and rows frames (task-537), neighbours and overlays frames (task-568).
- Undo: whole piece lists later, about +100,000 for the scene file and +35,000 for the sections file, only with a raised stop.
- Input principle (S5): a fixed list of synthetic, repo-authored inputs only. The lane writes inputs in the repo files first; frames are filled after. Never an input from the City laneway data, V33T, trial-a-parapet.json, trial-b-gable.json or V29LANE (S10).
- The generator lives in scratch only, never in the repo (S5): ~/Buildo-scratch/lanes-<launch date>/mcadoptengine/gen-parity.mjs. It:
1. reads engine-port-record.json and the six pinned files by path, and refuses with nothing written on a missing file or any sha256 mismatch;
2. builds one script in a node:vm context, in the mock's order: v29-settings.js, v29-motion.js, v29-engine.js, then the v29-parts.js closure text (:11-81) with the four build-v33.mjs edits applied in memory;
3. replaces /*V29LANE*/null by each synthetic ConceptData input, and stubs SW = { tmt: 'm' } and window = {};
4. hands the engine a MOTION object that exposes only ease, liftH and rowFix;
5. takes one frames file name per run: scene in C1, sections in C2. It computes in memory and renames over the repo file only after the whole run succeeds; a failed run writes nothing (F-12).
The command line goes into the record's generator field, so the generator is named without mock text in the repo.
- FIRST LANE STEP (L1, before C1, no commit): the generator in a dry mode that writes nothing proves (a) the pinned engine, settings and motion files load in node with only the three motion functions exposed, and every scene input runs; (b) the spliced sections closure loads with a synthetic ConceptData and compiles; (c) if the built v33 page is on disk, its V29P closure text equals the in-memory splice. The lane records each result in NEXT.md.
- Stop condition for L1: if (a) or (b) fails (for example "MOTION.x is not a function", a missing global, or a DOM access), the lane stops before C1 and commits nothing but NEXT.md in the lane folder. It reports the error text, the missing name, the mock file and line that reads it, and whether stubbing or moving one function would clear it. A grounder rules (E2): either the named function moves into this card by card text (S2's undo), or the generator's stub list changes. The lane never edits a mock file.
- Test: mobile/__tests__/engineParity.logic.test.ts, @jest-environment node. It reads each frames file and the record. For scene and sections it checks the mocks list by role against the record. For fit it checks the spec id and the inline rule sets, with no mock check, and refuses a frames file with no spec id or no inline rule sets. It runs the repo engine on each input and compares: scalars by exact equality, lists and strings by the sha of canonical JSON, SVG also by byte length. It refuses with a named message when a file or record is unreadable or lacks a field. Planted cases: section 5.

3.7 The FE-48 lock, src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts (new; card item 6, AC #13; S10; F-3).
- A pure function mockProblems(files, read, record) over the git ls-files list, with data held at the top of the file and never inline in the checks (S10: "allowed paths as data"):
- BARRED_PATHS, patterns for: mock page and engine files (v<n>-app, -scene, -gal, -bp, -states, -look, -template, -engine, -motion, -parts, -settings, -nh, -ab, -ad, -rb as .js, .html or .css); v<n>.css; report-phone-v<n>.html; trial-a-*.json and trial-b-*.json; lane-l2h0.json.
- BARRED_MARKERS, mock-only strings: ADOPT INTO:, /*V29LANE*/, V33T, V29P, V23LA, MKLA, MKBP, Concept data file, parts trial, window.V2.
- MARKER_EXCLUDED, by data list: the lock file itself and scripts/analysis/bylaw-validation/coa-expected/ (records that quote rulings).
- One rule: barred patterns, markers and hashes always win. ALLOWED (portedTo) never exempts anything.
- Check 1, paths: every path in git ls-files (whole tree, no folder excluded) is matched against BARRED_PATHS.
- Check 2, hashes: every tracked file whose byte size equals one of the six recorded sizes is hashed (SHA-256 of its content) and fails if it equals a recorded mock sha256. The record is read for the numbers; no text is searched for hashes, so the record and the parity files need no exclusion. At b66e96112 two tracked files have a recorded size (one backlog card at 92,639 B, one surface descriptor at 18,605 B); neither hash matches.
- Check 3, markers: tracked text files under mobile/, src/ and scripts/ are searched for BARRED_MARKERS, less MARKER_EXCLUDED. docs/ and backlog/ are not marker-scanned: at head the only tracked files holding the marker words there are plans and review reports that must quote them (git grep: 2 under backlog/tasks, 1 under docs/reports; none under mobile, src or scripts).
- portedTo: the lock fails if a listed path is not tracked, is not under mobile/src, matches BARRED_PATHS or holds a marker. A missing record fails closed. task-563 and task-568 only append.
- Green at landing: no tracked path matches the patterns (whole tree, checked at b66e96112) and no marker is in mobile, src or scripts. It passes with buildSections.ts present: the lock does not pin the pre-built sections out. The lane runs the marker git grep over mobile, src and scripts after C0 and after C1.
- Planted cases, all red in the committed test: (a) a temporary git repo (the repo's own tests make them, mcbylaws-gate.logic.test.ts:506) holding a planted mock page file under mobile/src/lib, listed by the lock's real ls-files code; (b) the same file also listed in portedTo (still red); (c) a marker in a copy of buildSections.ts text; (d) a trial data file name; (e) a file whose bytes hash to a recorded sha; (f) a missing record. Green: the real tree with buildSections.ts tracked, and a marker inside the excluded records folder. c4-lock-red.txt records (a) to (f).
- The lock's own marker list is the one place a barred marker is written in the repo; it is excluded from its own scan by name as data, and the lock proves no other file holds one (M7).
- Row status: FE-48 stays OWED (card item 6). Its id joins FLIP_PENDING (register-locks-resolve.infra.test.ts:33) with a dated comment in the form of the FE-39 lines at :27-29: "// Dated 2026-12-22 (task-562, MF-150, lane mcadoptengine): FE-48 joins it. Its lock src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts landed in the MF-150 lock commit while the row stays OWED until the operator approves the flip (the MF-37 pattern above); the flip commit removes the id and the list shrinks back to FE-39 alone."
- 'scratch-mocks-not-in-repo' joins BUILT_BY_367 in handbook-rule-map.logic.test.ts (:263). The C4 dated comment above BUILT_BY_367 says: the wording "the three locks it builds" and "none today" at lines 260 and 261 is superseded; the list also holds task-562's scratch-mock lock (OWED, on FLIP_PENDING); the name is not a task-367 claim. The C-T2 title (:274) gains "; the scratch-mock lock (task-562) is tracked and OWED on FLIP_PENDING". Each moves once, in C4.
- Undo: FE-48 leaves FLIP_PENDING at the flip commit, as FE-51 did (FE-39 is still on the list awaiting the operator's flip). Undo of the scan rule: edit the lock's data lists; my reading: the folder exclusion and the size filter. The flip to RULED is the operator's.

3.8 The dated notes (card item 5, AC #12). Appended to the end of each named line, so no line moves. No backtick (locksOf reads backticked .test paths as locks, cite-parse.mjs:68-73; the system map reads backticked paths). The lane writes the landing date.
- The text common to all three:
Dated note 2026-12-22 (M-246, prior text kept; MF-150 · McFrontend queue · lane mcadoptengine, task-562; RR-1289, operator, verbatim: "yes", answering the orchestrator's question "Do the pre-built sections enter the app with the engine in card 4, with the City trial concept staying out?"): the engine core now also holds the pre-built sections code (the hybrid engine design of RR-1249 and RR-1253, ported typed into mobile/src/lib/buildSections.ts beside mobile/src/lib/buildScene.ts; the mock files are named with their sha256 in mobile/src/constants/engine-port-record.json). The City laneway trial data file and every City plan figure (RR-1251), and the mock's scene, page files, texts (every mock label and sample value) and other trial data, stay out.
- Spec 126 section 0b item 8 (126:79) adds: As of this note, the earlier note's mock build reading the repo copy is not built yet; until it is, the scene and sections parity frames hold the repo copy equal to the pinned mock files, and the fit frames hold the function equal to its own written spec (the mock has no fit function).
- The FE-48 row, last cell (135:70), adds: As of this note, the lock src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts exists: it fails on a mock page file anywhere in the tree, a mock-only marker in the code trees, a trial data file or a file equal to a pinned mock, and passes with the engine core and the pre-built sections code named in the port record. The row stays OWED until the operator flips it; meanwhile its id is on FLIP_PENDING of register-locks-resolve.infra.test.ts.
- Standard section 1 (one paragraph): the common text only. Undo: delete the notes.

3.9 Hermes and the web build (AC #14; S9).
- Hermes: in mobile/, npx expo export --platform android --output-dir <lane scratch folder outside the repo>, recorded in NEXT.md. buildScene.ts is reachable from the app, so the port is in the Hermes bundle. buildSections.ts and conceptFit.ts have no app importer yet; their record is the phone typecheck plus a grep showing no DOM or react-native import. A real on-device run is UNVERIFIED until the operator's device pass (basis: plain JS with spread, Math.hypot and Object.assign, no DOM in the engine or motion).
- Web: /report-compare reaches buildScene.ts through mobile/app/(auth)/report-compare.tsx :21, ReportPageHost.tsx :42 and BuildAnimation.tsx :48. The lane starts 559's web target with the lane flag (in mobile: CI=1 BROWSER=none REPORT_COMPARE_WEB=1 npx expo start --web --port 8099 --localhost, plus the two placeholder public supabase values, as in docs/reports/lanes/2026-12-22/mcadoptcompare/NEXT.md:47), loads /report-compare, and records "bundles" or the bundler's first error line. task-563's web landing move still answers the landing.
- A bundling error that names buildScene.ts is a stop and a grounder ruling (E2), not a widening of scope. Purity and the node parity run remain the engine's evidence either way. No hard dependency. Undo: change the definition in a card note.

4. GENERATORS AND CHECKS (B2), in order
1. L1: the generator dry run (3.6). gen-parity.mjs takes one name per run: scene in C1, sections in C2. It computes in memory and renames over the repo file only after the whole run succeeds; a failed run writes nothing. fit.parity.json is written by hand in C3 and reviewed. git status then shows only mobile/__tests__/fixtures/engine/ moved; any other move is restored and named (E2).
2. node scripts/analysis/report-schema.mjs --check at the first step and at close (M3). No schema file moves.
3. In C5: node scripts/surfaces/generate-surface-handbook.mjs --write, then --check. Only the FE-48 Status line may move (+1 dated note becomes +2 dated notes at 136:176). scripts/surfaces/_schema/surface-rule-map.json must not move (git diff --quiet). A move is restored and named.
4. npm run system-map in C5. Expected no diff: generate-system-map.mjs:61 reads Target Files, and the notes add none and carry no backticks. Ruled now (E2, F-10): if it moves docs/specs/00-architecture/00_system_map.md, the lane stages that one file in C5, because acceptance line 12 requires the regeneration; the path is on the Files line (D-4). Any other off-list write still stops for a grounder. My reading; undo: restore the file.
5. Both typechecks (npm --prefix mobile run typecheck; npm run typecheck) after each commit. After C1 the wide run also holds with the relative import (F-2).
6. Size after every commit: node scripts/hooks/check-lane-close.mjs --review-diff task-562 | wc -c, recorded in NEXT.md with the running total and the projected high (section 11). Stop rule: the lane stops and reports the moment a measured review diff passes 350,000, unless the card carries a dated note raising the stop.
7. Coverage (F-11): at C5 the lane runs the phone test:ci once with coverage on over engineParity and buildScene.logic and records the line coverage of the port region, buildSections.ts and conceptFit.ts in NEXT.md. The mobile config sets no coverage threshold, so the 80 percent of spec 90 is a figure; below it a grounder rules (E2). My reading; undo: drop the step.

5. TESTS FIRST, RED EVIDENCE, AND THE PIN TABLE
The pre-commit related run refuses a red test. So red is proven by a saved run against the unchanged source, and each test lands with its code (the task-556 form). Trimmed failing lines (test name and assertion) go to docs/reports/red-evidence/MF-150/, with the green run of the same files beside them. Total under 16,000 bytes.
New tests, each red before its code:
T1 engineParity.logic.test.ts, scene block (C1).
- Red: makeEngine is absent (c1-parity-red.txt).
- Planted (c1-parity-planted.txt): one piece coordinate moved by 1e-9 in a copy of the computed frame (the sha differs and the first differing piece id is printed); one character changed in a copied SVG string; a frames file whose mocks list holds a sha differing from the record; a mocks list with an unknown role; a join config whose compile output lacks a field (a typecheck error, recorded). Each gives its named mismatch.
- Also asserted: ENGINE_NUMBERS holds no undefined, NaN or Infinity (walked before the typed copy).
T2 engineParity, sections block (C2). Red: makeSections absent. Planted: a skin course changed; a missing number gives its named refusal (c2-sections-red.txt).
T3 engineParity, fit block (C3), titled "fit frames: internal consistency with the written fit spec (no mock fit function, F5); inline rule sets, spec id checked".
- Red: conceptFit absent.
- Planted (c3-fit-red.txt): an unruled file returning a number; a value at the boundary plus one step; a basis figure of null, NaN, 0 and a negative (each must give evaluated false, never 0 or NaN); a concept element with no rules entry (Error('fit: no rule for element <key>')); a frames file with no spec id.
- The shipped file, checked by invariant: status unruled exactly when some value is null, every element key present, and conceptFit on the shipped file returns exactly { evaluated: false } while unruled.
- The key: T3 reads mobile/src/generated/surfaces/mobile_parcel_detail.json and asserts build.not_evaluated holds Not yet evaluated.
T4 scratch-mocks-not-in-repo.logic.test.ts (C4).
- Red: the planted cases (a) to (f) of 3.7, run before the code is complete.
- Green: the real tree with buildSections.ts tracked (C2 lands first), and a marker inside the excluded records folder (c4-lock-red.txt and c4-lock-green.txt).
Re-pins, each moved once, each with a dated comment carrying the prior value:
- P1 mobile/__tests__/buildScene.logic.test.ts S9 (:146-158), in C1. S9 now cuts the port region (the BEGIN and END markers, exactly one match asserted) before typedIn. TYPED stays [0.5, 0.5, 0.5, 0.55, 0.22, 0.5] for the old code. New S9b applies the same guard to the port region against ENGINE_NUMBERS.BUILD_TIMING. Its list PORT_TYPED is measured at C1 and pinned; the dated comment says PORT_TYPED is a measured pin, not a derived one. Planted cases (F-12): a typed table decimal inside the port region is caught by S9b; S9 and S9b fail if either marker is missing or duplicated; the planted line is appended after the END marker. The comment-strip blind spot (a // inside a string) is pre-existing and recorded, not changed. Red: S9 fails on the tree with the port before the cut (c1-s9-red.txt). Undo: task-563 deletes the old region and the two cases merge.
- P2 register-locks-resolve.infra.test.ts:33: FLIP_PENDING ['FE-39'] becomes ['FE-39', 'FE-48'], in C4, with the dated comment of 3.7 in the :27-29 form. Red: on the list but its lock not landed (:65), run before the lock file is added.
- P3 handbook-rule-map.logic.test.ts:263: BUILT_BY_367 gains 'scratch-mocks-not-in-repo', in C4, with the dated comment of 3.7, and the C-T2 title (:274) is extended. Red: C-T2 with the lock tracked and the list unchanged. Its floor in C-T3 (:299) counts RULED rows only, so it holds.
Not moved, by reading (section 9): S1 to S8 and S10 to S16 of buildScene.logic; buildFrame.logic; buildAnimation.behaviour; buildFrame.property; build-animation-content; spec-notes-1b; rules-acc-notes; mcfrontend-status; contract-binding; render-smoke; spec-paths; system-map.infra.
Wide related run (E1), at the first edit and before each commit:
- phone: buildScene.logic, buildFrame.logic, buildAnimation.behaviour, reportChecked.behaviour, useParcelLookup, trackedScreens.golden;
- root: build-animation-content, buildFrame.property, register-locks-resolve, handbook-rule-map, spec-notes-1b, rules-acc-notes, mcfrontend-status, contract-binding, render-smoke, spec-paths, system-map.infra, non-null-assertion-comment, surface-conformance, customer-report-read, rule-lists-table, mcbylaws-frontend, mcbylaws-gate, gate-spec-diff, deepseek-exec-policy-parity.
- A red outside this table is a STOP with a grounder route ruling, never a re-pin.
Commands:
- phone: npm --prefix mobile run test:ci -- --coverage=false <files> (coverage on once at C5, section 4 step 7);
- root: the repo's unit runner in run mode on the named files (CLAUDE.md, Run specific tests).

6. COMMITS AND TRAILERS
No message carries an M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n or RS-n token. Rows are named in words. A refused hook is a stop and a report, never a bypass. The protected panels path takes the operator's own y at push (gate.mjs:609-641).
C0, records alone (the 069872285 form):
- Contents: the card file; prereg-MF-150-1.json; docs/reports/panels/MF-150.json (MF-146 form).
- The prereg: schema coa-round-prereg-v1, round 291, task MF-150; rules [FE-05, FE-06, FE-15, FE-54], each read RULED at the C0 parent (B9); rulings RR-1289, RR-1249, RR-1253, RR-1274, RR-1281, RR-1238, RR-1270, RR-1292, each with its verbatim words; expected_tests T1 to T4; expected_repin P1 to P3; expected_moves []; totals copied by a node one-liner from prereg-MF-146-1.json. The scratch-mock rule and the tunables rule are OWED, so they are named in words, not in rules[]. It avoids the marker words (3.4).
- Message: "docs(137_mcqueue): task-562 commit 0, prereg-MF-150-1 (round 291) alone with the card file and the panel record".
- Trailers: Operator-Ruling: RR-1289 (2026-12-22, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7045, "yes"), RR-1249 (:6802), RR-1274 (:6948); Spec-diff: prereg, panel record and card file only; Task: task-562; McFrontend-Task: MF-150; Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
- Why first: cite-arms reads the newest prereg in the PARENT tree of a commit touching src/tests/surfaces/**, and panel.mjs reads the record in the commit's own tree.
L1 (no commit): 3.6's first step, results in NEXT.md.
C1 (engine): buildAnimation.ts (ENGINE_NUMBERS, ENGINE_MOTION); the buildScene.ts port, relative import and appended header paragraph; engine-port-record.json; scene.parity.json (with the join frames); T1 with the join fixture; P1; c1 evidence. Trailers: Operator-Ruling RR-1278, RR-1281; Spec-diff: N-A engine code, numbers and tests only; Task; McFrontend-Task; Co-Authored-By.
C2 (sections): buildSections.ts; SECTION_MATERIALS and SECTION_SKINS in buildAnimation.ts; sections.parity.json; T2; c2 evidence. Trailers: Operator-Ruling RR-1289, RR-1249, RR-1253; Spec-diff N-A; Task; McFrontend-Task; Co-Authored-By.
C3 (fit): conceptFit.ts; concept-fit-rules.json; fit.parity.json (by hand); T3; c3 evidence. Trailers: Operator-Ruling RR-1274; Spec-diff N-A; Task; McFrontend-Task; Co-Authored-By.
C4 (lock; a frontend commit): the lock; P2; P3; c4 evidence. Message: "test(surfaces): task-562 C4, the scratch-mock lock, its row on the flip-pending list and the handbook lock list". Trailers: Task; McFrontend-Task: MF-150; Spec-diff N-A; Co-Authored-By.
C5 (notes): the three dated notes; Spec 136 regenerated; the system map only if npm run system-map moved it (F-10); the coverage figure in NEXT.md. Trailers: Operator-Ruling RR-1289; Spec-diff: dated notes on Spec 126 section 0b item 8, the scratch-mock register row and the standard's section 1, Spec 136 regenerated; Task; Co-Authored-By.
Then the station on the review tip, the output review (one separate reviewer), close and fold by the tools (E3 to E5).

7. DATABASE: none. No migration, no table, no DB job (B6, B10 not applicable).

8. LEFT TO OTHER CARDS, NOT BUILT, AND NEVER IN THE REPO
- task-563 (ENGINE-2) must add: the motion frames (by adding roles to the mocks list of scene.parity.json, and appending to the motion entry's scope and portedTo); ports of lims, knots, govern, windows, isRest, finish, rawT, at, needT, allow and wrap, with PA, into buildFrame.ts, importing growU, restsOn and PV from this card's files by relative path rather than copying them; the SIZE table and loader constants of v29-settings.js; the deletion of the old buildScene.ts exports and sampleScene.ts, with S9 and S9b merged; the web landing re-answer of AC14.
- task-568 (BUILDIT) must add: v29-look.js (MKLA) per concept; the sheets (MKBP, V33BX, texLap, texPanel); the bubble's binding of evaluated false to build.not_evaluated and the fitted-size line (AC10's showing half); the two fit adapters; its plan's answer under standard rule 5 on where the shown fitted size is computed (from the server, or a deviations row with adjudicator and date); the Build it frames, the join fixture extended with rows, neighbours and overlays, and corner frames where its plan needs them.
- task-537 must add: the reno hook wiring (ostart, plan, flat, N, extra, spin, cammod), its renovation data, the reno storeys and rows frames and the reno hook frames, and corner frames for the reno loader.
- Options and heights (F-6): the report's 13 options against the engine's 8 rows, and the height gap (engine option 1 is about 10.8 m; fixture option 1 reads 5.98 m), are settled by task-563 and task-568, with no code on this card.
- Card notes owed (the grounder's exact text, added by the orchestrator before the fold check): on task-562 (AC10's showing half, AC11 for the fit, AC13's temporary repo, add beside, the size line), task-563, task-568 and task-537.
- Not built: any caller of the new engine, a drawn change, the mock's build reading the repo copy, the FE-48 flip, the rule values.
- NEVER IN THE REPO (S10, RR-1251, RR-1289, standard rule 8, M7). The lane ticks this line in NEXT.md before C5: no V33T or its pick; no LANE = /*V29LANE*/ data; no City two-bedroom laneway data or City plan figure; no trial-a-parapet.json or trial-b-gable.json; no v29-app, -gal, -bp, -states or -scene; no mock label or sample value; no copy of a mock file; no generator; section frames from synthetic input only.

9. READERS (B1; every reader of plan-readers at b66e96112 for the 20-path line, traced by reading. The paths the work changes are on the Files line, P2, P3 and the system map included after D-1 and D-4.)
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it imports BUILD_STAGE at :42 and sceneAt at :48; both keep their names and values because the port is added beside the old code and the new numbers take new names
mobile/src/hooks/useParcelLookup.ts: not changed, it imports marks at :22, whose signature and body do not move; the new engine factory has no caller on this card
mobile/src/lib/buildFrame.ts: not changed, its imports at :28 and :31 name only old tables and old engine exports, all kept byte-identical; the motion port into this file is task-563's
scripts/analysis/gates/rule-map.mjs: not changed, it names the Spec 136 path at :25 as the 136 handbook entry; the handbook is rewritten by its own writer and the path does not move
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads Spec 135 at :25 for the FE rows a DONE heading owns; the scratch-mock row keeps its id and OWED status
scripts/surfaces/generate-surface-handbook.mjs: not changed, it is the writer run in section 4 step 3; it reads Spec 135 at :35 and prints the note count at :184, and its code does not move
scripts/violations/generate-surface-registry.mjs: not changed, it holds the Spec 126 path at :92 only as text printed in SPEC LINK lines (:939, :1308); the 126 content is never read, so no 127 page moves
mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, it imports BUILD_LIST, BUILD_OPTION_KEYS and BUILD_STAGE at :34 and landAt, marks and turnStart at :38; none of them moves
mobile/__tests__/buildFrame.logic.test.ts: not changed, its imports at :27-28 name old tables and old engine exports only, and BUILD_TIMING and the old engine stay byte-identical
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, it imports marks at :42 and reads props pages at :52-80 and :508; marks is unchanged and no props page is rewritten
mobile/__tests__/trackedScreens.golden.test.ts: not changed, it imports BUILD_LI_MARK at :25 and reads tracked.situations.json and the tracked goldens at :31-32; none of these moves
mobile/__tests__/useParcelLookup.test.ts: not changed, it imports marks at :44 and parses props/page_v21.mobile.json at :177; neither moves on this card
src/tests/backlog/check-lane-close.logic.test.ts: not changed, :2640 names buildScene.ts, buildAnimation.ts and buildScene.logic.test.ts inside a synthetic Files line and :2641-2652 name props pages; it needs the paths tracked, which they stay
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :598 lists buildAnimation.ts as admitted to the light path and its fixture cases read paths against the exempt list; no path, row or exempt glob moves
src/tests/mcbylaws-frontend.logic.test.ts: not changed, :279, :347, :432 and :439 write or name the Spec 135 path inside temporary repos the test builds; the real register text is not compared
src/tests/mcbylaws-gate.logic.test.ts: not changed, :566 writes its own register text into a temporary repo, so the real scratch-mock row is never read there
src/tests/property/buildFrame.property.test.ts: not changed, :18-19 load buildAnimation.ts and buildScene.ts at run time for old exports only (landAt, turnStart, rollerAt, sampleOf, thetaAt, camAt, marks), which keep their behaviour
src/tests/spec-notes-1b.logic.test.ts: not changed, :21-22 read Specs 126 and 135 for the task-376 note marker only; the new notes go at the ends of 126:79 and 135:70, which hold no such marker
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, :15-16 map the two phone aliases to the real phone modules for the alias imports of buildFrame.ts; buildScene.ts now imports buildAnimation by relative path (3.1), which resolves to the same file the :15 map names, so every import still resolves (settled by the wide run)
src/tests/surfaces/contract-binding.logic.test.ts: not changed, it parses Spec 135 at :151 for ruled rows and reads admin_media/hit.web.json at :64; the scratch-mock row stays OWED and no golden moves; its pin row (pin-tests.mjs:53) runs it at C5
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, :13 reads the Spec 126 status block only; the note is appended at section 0b item 8 (:79), outside that block
src/tests/surfaces/render-smoke.logic.test.ts: not changed, it parses Spec 135 at :161 for the rows the renderer cites; the scratch-mock row's status and lock path stay; its pin row (pin-tests.mjs:58) runs it at C5
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, :17-19 find the task-387 notes by their marker and window; lines 79 and 70 hold no task-387 note, so no window changes
src/tests/surfaces/screen-fixture.ts: not changed, :48 writes the Spec 126 path as the /identity/spec string of temporary STATIC goldens; the path does not move
src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13-14 pin the Spec 135 and 136 paths, and neither path moves
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, it pins the standard only as a path (:18) that must exist and the card text (Standard line alone on its line, the #n M1 to M7 lines, stems of task-559 to 561 only); this card's section 1 note adds no copy marker, and Files lines and plan text are not pinned
src/tests/system-map.infra.test.ts: not changed, :17 names the map path and its drift lock compares the map with the generator's output; the map is either unmoved or restaged from npm run system-map in C5 (F-10), so the lock stays green
src/tests/gate-spec-diff.infra.test.ts: not changed, :99 (T8) passes the map path in a synthetic file list to specDiffDecision and never reads the real map, so a staged map changes nothing there
src/tests/deepseek-exec-policy-parity.infra.test.ts: not changed, :74 asserts exec-policy.json registry_reserved holds the map path; the policy file is not edited, and the execution provider is claude, so the reserved-registry rule does not engage
src/tests/spec134-resolve-bylaws.logic.test.ts: not changed, :39 reads the real map and matches the Spec 134 row; a regenerated map keeps every spec row and the notes add no spec file, so the row stays
mobile/__tests__/fixtures/account.situations.json: not changed, rule-lists-table :590 reads it as a tracked path judged by the exempt list; neither the file nor the list moves
mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, rule-lists-table :165 uses it as a not-exempt path; the file and the patterns are not edited
mobile/__tests__/fixtures/tracked.situations.json: not changed, trackedScreens.golden :31 reads its inputs and rule-lists-table :265 its path; nothing writes it on this card
mobile/__tests__/fixtures/wall.situations.json: not changed, rule-lists-table :595 names it in a refused path list; the file and the list are not edited
mobile/__tests__/fixtures/surfaces/: not changed, these mobile goldens are read as paths by rule-lists-table (:158, :261, :265, :590, :595) and by trackedScreens.golden :32; no surface emitter or capture runs on this card
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs: not changed, mcbylaws-frontend :327 and mcbylaws-gate :22 run it against temporary repos holding their own register text; the real Spec 135 is not read by it
src/tests/fixtures/report-page/: not changed, its page and props fixtures are read as paths by rule-lists-table and check-lane-close (:2641, :2652) and as page views by reportChecked and useParcelLookup; no page capture runs, so nothing moves
src/tests/fixtures/surfaces/: not changed, these goldens hold the Spec 126 path only as an /identity/spec string (screen-fixture :48) and are read as paths or golden refs (rule-lists-table, mcbylaws-frontend :462, contract-binding :64); no descriptor, content or generator they depend on moves
Further readers named by reading, beyond the tool's one-hop list:
docs/specs/00-architecture/137_mcqueue.md: not changed, trap 15 at :241 names the standard's path, which does not move; no 7.6 text changes (A5)
docs/reports/panels/MF-146.json: not changed, task-558's closed record names the standard's path in its item text; records are never edited
scripts/generate-system-map.mjs: not changed, it is run in section 4 step 4 and its code does not move
scripts/surfaces/_schema/surface-rule-map.json: not changed, it holds the scratch-mock rule as owed and its status stays; step 3 checks it byte-identical
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, it scans only src/lib/surfaces/report, src/components/report, src/app/admin/report-preview, src/lib/surfaces/report-images (:28) and the bindings.json modules; no mobile/src/lib file is scanned
src/tests/non-null-assertion-comment.logic.test.ts: not changed, its per-file table at :34-42 holds no new file and the new files add no undocumented non-null assertion (3.1)
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, its import walk (:166) sees literal specifiers only in the new files, and no new file is a hand-built component under mobile/src/components (:154); the task-569 fold moved only its :345 pin
src/tests/customer-report-read.logic.test.ts: not changed, its walk of mobile/src at :767-771 looks for report-page imports, which no new file makes
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, arm C reads prereg-MF-150-1 in the parent tree of C4, landed at C0; the R-KG exception (:117-128) is not used because no OWED id is in rules[]
scripts/analysis/mcbylaws/panel.mjs: not changed, arm P reads docs/reports/panels/MF-150.json in each frontend commit's tree; C0 lands it
scripts/analysis/mcbylaws/cite-parse.mjs: not changed, parseRegisterRows and locksOf (:68-73, :98-110) read the row; the note carries no backticked test path, so the scratch-mock row's locks stay one path
mcbylaws/protected-paths.json: not changed, its frontend list at :20-31 holds src/tests/surfaces/**, so C4 carries the prereg and the McFrontend-Task trailer; mobile/src/lib is not frontend
scripts/hooks/pin-tests.mjs: not changed, rows :53 and :58 run contract-binding and render-smoke on a Spec 135 change, which C5 makes; both stay green
docs/reports/policy/policy-config.json: not changed, chk3_component_globs (src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*) match no new file
mobile/src/generated/surfaces/mobile_parcel_detail.json: not changed, :37 holds build.not_evaluated (Not yet evaluated), which T3 reads and task-568 binds evaluated false to; no emitter runs here
src/components/surfaces/web/sampleScene.ts: not changed, the web landing's engine is task-563's to delete; nothing here imports it

10. SEAT QUESTIONS (section 3 of the standard, pasted unchanged into the seat prompts, with the v32 mock path and sha256, the unsigned field table ~/Buildo-scratch/lanes-20261221/mock-phone-report-v32/FIELD-TABLE-v32.md (task-561 signs it), the whole McAdopt plan (task-559 to task-569) and this card)
Integration seat: as the standard writes it. It is asked for every file and test that reads buildScene.ts, buildAnimation.ts, Specs 126, 135 and 136, the standard, the system map, and the FLIP_PENDING and C-T2 lists. Forward: does the factory, sections and fit API fit task-563, task-568 and task-537 with no rework?
Reality-check seat: as the standard writes it. The card shows no field. Its instruments may read, read only, whether the option max build fields exist for the fit's later input.

11. SIZE BY GROUP (B5; bytes of review diff, expected / high; registered expected about 283,000, stop 350,000; RR-1238, RR-1270 item 1; S1; grounder ruling A, re-stated by F-1)
| Group | Expected | High |
|---|---|---|
| Commit 0 (prereg, panel) | 7,800 | 12,000 |
| buildScene.ts (mock engine text excluding tables about 64,500, plus types and header) | 74,000 | 86,000 |
| buildAnimation.ts (tables :57-140 5,234 + :210-409 22,143 + camera and frames about 1,500, less the reused BUILD_CITY and BUILD_MATERIALS, plus types) | 31,000 | 38,000 |
| buildSections.ts | 24,000 | 32,000 |
| conceptFit.ts | 4,500 | 8,500 |
| concept-fit-rules.json | 1,800 | 3,200 |
| engine-port-record.json | 2,500 | 4,500 |
| Frames (scene 21,400/25,700; sections 17,200/23,300; fit 11,000/15,000) | 49,600 | 64,000 |
| Code total | 187,400 | 236,200 |
| Tests (parity 11,000/18,000 with join fixture, mocks check and finite-table walk; S9 and S9b re-pin 4,000/10,000; lock 11,000/18,000; red evidence 9,000/16,000; P2 and P3 4,000/7,000) | 39,000 | 69,000 |
| Specs and handbook | 33,800 | 38,700 |
| All, with tests | 268,000 | 355,900 |
| Without tests | 229,000 | 286,900 |
- Stop 350,000. Margin at expected +82,000. Margin at the high minus 5,900. A system map move (about 12,000, contingent) takes the high to 367,900.
- buildAnimation counts the mock tables as new text except BUILD_CITY and BUILD_MATERIALS; C1 measures it. Against v3's 225,300 / 326,700: expected +42,700, high +29,200; the frames row moved from 18,000/35,000 to 49,600/64,000 because v3's row did not count the pieces, the extra lots, the join or the sections materials.
- Plain statement: no frame design that keeps every proof brings the high under 350,000. A shorter hash (base64) saves about 5,500 and leaves no margin, so it is not used. The high stacks every row at its high; the figures measured after C1 and C2 say how near it runs. Nothing is cut or deferred to lower size (RR-1221).
- PENDING OPERATOR ANSWER (OPERATOR-ONLY item 3): accept a high of 355,900 against the registered 350,000 (RR-1270 item 1 says "about"), or split at the A/B seam (RR-0693). Default built pending the answer (rule 11): one card, no split, sizes measured at every commit. If he orders a split, the plan is re-cut at the A/B seam before launch and the orchestrator registers the new id: Card A = engine core (commit 0, buildScene port, buildAnimation numbers ENGINE_NUMBERS and ENGINE_MOTION, the port record, scene frames, S9 re-pin, their share of parity test and red evidence), about 145,700 expected / 186,700 high; Card B = sections, fit, lock, P2 and P3, the three notes, Spec 136 regeneration, about 122,300 / 169,200. It cuts between C1 and C2. The grounder recommends accept.
- Stop rule for the lane: the lane stops and reports the moment a measured review diff passes 350,000, unless the card carries a dated note raising the stop.
- Undo of the frame design: store whole values (about +100,000 scene, +35,000 sections), only with a raised stop.

12. FIXED ACCEPTANCE LINES M1 TO M7
M1: met; trap 15 is answered in the Known traps block, and every part of the standard has a result line (section 13), with section 1 read together with this card's own dated note (3.8).
M2: not applicable. The standard's M2 applies where the card changes what the report draws; this card draws nothing (no caller, old exports byte-identical, no Build it frame). ADOPT.COMPARE folded at 88775af50, so the regeneration branch exists and does not fire. The engine parity frames are the engine's own evidence, not the M2 proof.
M3: report-schema.mjs --check is green at the first step and at close. Strict RS-13 does not apply: ADOPT.GEN-1 (task-560) has not landed.
M4: the engine shows no report field. Its numbers are typed constants (3.2). The fit rules are data in concept-fit-rules.json. No literal is in a binding.
M5: the lane reports lines added and removed in mobile/src, src/lib (none) and src/components (none) from git numstat. The added port is separated from the kept old code by the markers. Reused: buildAnimation.ts, BUILD_CITY, BUILD_MATERIALS and the build.not_evaluated key. Deleted: nothing (task-563 deletes the old code).
M6: both seat answers are recorded as finding lines and ruled by the grounder before the fold.
M7: the diff holds what card items 1 to 7 name (the engine core and numbers, the pre-built sections, the fit and its rules, the notes, the lock, the parity frames) plus tests, records and the three notes; the lock file's own marker list is the one place a barred marker is written, excluded by name; the section 8 never-list is ticked; the lock proves it on the tree.

13. THE STANDARD, PART BY PART (result lines)
- Banner and Standard line: present on the card.
- Section 1: applied. The engine and sections are read from the accepted mock's engine files and the v33 sections extension (RR-1289), pinned by sha. Section 1 is read with RR-1289 and this card's note.
- Rules 1, 2, 7, 8: not applicable; nothing is drawn.
- Rule 3: not applicable; no report element is added.
- Rule 4: applied (M5).
- Rule 5: applied; no report value is computed or shown. The fit is the declared-rules step with no caller, so no deviations row is owed here; where the shown fitted size is computed is task-568's plan answer (3.5).
- Rule 6: applied in part; unruled returns evaluated false and the key's copy is asserted; the shown binding is task-568's (section 8). My reading of the A4 S7 line "the planner binds it by key" as naming the key; undo: bind in a surface file here (adds a Files path).
- Rule 9: applied in part; the fit is declared rules with the values the operator's. The bubble is task-568's.
- Rule 10: applied; numbers and rules are data, and every failure has a named refusal (failure-path block).
- Rule 11: applied (section 11; the size answer is pending with the default built).
- Rule 12: applied; RR-1289 is quoted verbatim in three dated notes (3.8).
- Sections 3, 4, 5: applied (sections 10, 14, 12).

14. CHECKLIST A TO F (item: met by; result)
A1: A1-SIZE-AND-DRAFT-FILES.txt, S1 and grounder ruling A, section 11; result: registered expected 283,000, stop 350,000. Re-stated at the plan review: 268,000 / 355,900, the high 5,900 over the stop, pending the operator's answer; default one card, measured at every commit.
A2: A2-READERS-tool.out and plan-readers at b66e96112 for the 20-path line, section 9; result: every reader answered; two breaking tests found (section 2).
A3: section 0; result: MF-150 and round-291 held (the MF-148 slip corrected at A1).
A4: A4-SCOPE-RULING.txt S1 to S11 and the follow-up, in sections 2, 3, 5, 8, 11; result: done, no operator choice but the fit values and the size answer. Ruled by the follow-up grounder: growU, restsOn and xy with rowFix (3.1); the splice lines (3.3); fit frames with no mock (3.6); two Files paths (section 2); the system map path (D-4, F-10).
A5: none pending; result: not engaged.
B1: section 9; result ticked by the orchestrator.
B2: section 4; ticked by the lane in NEXT.md.
B3: section 2; ticked by the orchestrator after D-1 and D-4.
B4: not applicable; no id row is added.
B5: section 11.
B6: not applicable; no database.
B7: the tail; ticked by the orchestrator.
B8: whole plan; no queue file and no card-file line cite.
B9: section 6 C0. The four rules read RULED at b09102b4a (Spec 135 unchanged at b66e96112): FE-05 (135:27), FE-06 (:28), FE-15 (:37), FE-54 (:76). The OWED rows are named in words.
B10: not applicable.
C1 to C6: orchestrator; results recorded at each step.
D1: queue row MF-150. D2: description corrections D-1 to D-4 and the card notes owed (section 8) before the fold check. D3 to D5: orchestrator.
E1: the lane copies this checklist into NEXT.md; L1 and the wide run first.
E2: an L1 failure, an off-list write other than the ruled system map, a bundling error, coverage under 80 percent, or a red outside the pin table: a grounder rules, and the lane goes on. A measured review diff past 350,000 is a stop and a report (section 11), unless a dated card note raised the stop.
E3 to E6: as the standard writes them.
F1: counts from files (sizes by the tool, PORT_TYPED measured, frame counts measured at C1 to C3); unverified items in section 15.

15. UNVERIFIED (each with the first step that settles it, and who runs it)
- That the pinned engine, settings and motion files load in node with only ease, liftH and rowFix exposed, and that top-level declarations share one vm script. Settled by L1 (lane).
- That the in-memory v33 splice equals the built v33 closure. Settled by L1 (c), if the built page is on disk (lane).
- That the TS port gives bit-equal numbers in node. Settled by the C1 parity run (lane).
- The frame counts and byte sizes (read from mock source), the buildAnimation high and the A/B split numbers. Measured at C1 to C3 by the section 4 step 6 tool (lane).
- The join glue read from v29-look.js :73-80. Confirmed by the lane at C1.
- That the relative import and the root tests' vi.mock aliases give one module. Settled by the wide run at C1 (lane).
- The Hermes bundle compile (expo export at C1, lane) and a real device run (the operator's device pass).
- The web build: not run at planning (read-only). The lane runs the check in section 3.9 and records "bundles" or the first error line.
- That the handbook moves only the FE-48 count, and whether the system map moves. Settled by section 4 steps 3 and 4 (lane).
- The coverage figure of the port region, buildSections.ts and conceptFit.ts. Settled by section 4 step 7 (lane).
- Whether the fit's rule shape and partElement default match the operator's rules (operator), and where the shown fitted size is computed (task-568's planner).
- Whether flipping FE-48 needs a fresh ruling. The row stays OWED; the flip is the operator's.

Failure-path block:
null: applies, section 3.5 (an unruled file, any null rule value, or a basis figure that is null, NaN, not finite or at most zero returns exactly evaluated false with no number) and 3.1 (a null or absent instance option takes its off default; null overlay callbacks draw nothing)
link expired: not applicable, the engine, sections and fit read no link, signed or cached; they are pure functions of their arguments with no network
request fails: not applicable, nothing on this card makes a request; the engine, the sections, the fit and the generator read local data only
row absent: applies, section 3.3 (an unknown part name or a missing number throws a named refusal), 3.5 (a concept element with no rules entry throws a named Error) and 3.1 (an option index past the table reads the empty spec, as the mock's EMPTY row)
user not entitled: not applicable, no route, account or entitlement path is touched; the engine has no caller on this card
Reduce Motion: not applicable, the engine is pure functions of time with no player; Reduce Motion is honoured by the drawing hosts of task-563, task-564 and task-568
read error: applies, section 3.6 (the generator refuses with nothing written on an unreadable mock file or a sha mismatch, and a failed run renames nothing; the parity test refuses by name on an unreadable frames file or record) and 3.7 (the lock fails closed without the record)

Database: adds no table, the card ports engine code, numbers, data files and tests into the phone app; nothing reads or writes the database

Ids claimed: MF-150

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no count pin moves in two commits; S9 moves once in C1, and FLIP_PENDING and the C-T2 list once each in C4
2: applies, sections 2 and 4 (Spec 136 by generate-surface-handbook.mjs --write then --check; the system map by npm run system-map, staged in C5 only if it moves, as ruled under F-10; the scene and sections frames by the named scratch generator, one file per run)
3: applies, section 6 (messages name the rows in words, no M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n or RS-n token)
4: applies, the heading and section 0 (cites read at b09102b4a, board b66e96112 with task-559 and task-569 folded; every cited Files path is unchanged except the standard, which task-559 changed by one dated note after A1 and which is cited by section and re-read, with the re-read step)
5: not applicable, no page-table key is added or removed; report-page.json and its fixtures are not touched
6: not applicable, no new file matches a chk3 component glob (policy-config.json: src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*)
7: applies, sections 2 and 5 (S9, FLIP_PENDING and C-T2 found by reading; the two test paths join the Files line by D-1 and the system map by D-4) and section 9
8: applies, section 3.5 (conceptFit reads status from its rules argument, which is concept-fit-rules.json holding unruled from C3 until the operator's values) and 3.7 (FLIP_PENDING is read from the test file's text at run time)
9: applies, section 3.6 (the scene and sections frames are written by the scratch generator from the pinned files, one file per run, renamed only after success; the fit frames are hand-written and reviewed) and section 4 step 3 (Spec 136 by its generator)
10: applies, section 2 (the Files list is written once, in the Description)
11: applies, section 6 (the loop round record is written once, last, by the tool; each generated frames file is written in one run)
12: not applicable, no UI changes; nothing drawn moves at 375 px or tablet because the port has no caller
13: applies, section 3.5 (no number while unruled; the copy is the existing key build.not_evaluated, Not yet evaluated, asserted by T3 and bound by task-568, sourced to standard rule 6 and card item 4)
14: applies, sections 3.7 and 9 (task-558's carried items: the lock built by the first engine card, and handbook-rule-map named and re-pinned)
15: applies, sections 12, 13 and 14 (the mock as the standard, both seat questions with their instruments, checklist A to F with result lines, M1 to M7)

Plan review round 1: 59 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-562/GROUNDER-PLAN.md; triage docs/reports/reviews/task-562/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded The showing half of
plan-compliance-inc-1#2 MED folded holding a planted mo
plan-compliance-mobile-90#4 MED folded because no bubble co
plan-compliance-mobile-98#2 MED folded The lock's own marke
plan-compliance-mobile-98#3 MED folded T3 reads mobile/src/
plan-compliance-mobile-98#5 MED folded each hold { schema,
plan-compliance-ms-1#1 MED folded This card shows noth
plan-compliance-ms-1#2 MED folded (a) a temporary git
plan-compliance-plan-protocol#3 MED folded Rule 6: applied in p
plan-compliance-surface-136#1 MED folded so no deviations row
plan-compliance-surface-136#2 MED folded Check 1, paths: ever
plan-error-paths#1 HIGH folded or the basis figure
plan-error-paths#2 MED folded A concept element wi
plan-error-paths#3 MED folded The shipped file, ch
plan-error-paths#4 MED folded Check 2, hashes: eve
plan-ux#1 MED folded lands with the bubbl
integration#1 MED folded Imports (F-2): build
integration#2 MED folded MARKER_EXCLUDED, by
integration#3 MED folded MaxBuild = nullable
integration#4 MED folded The join (F-1): a te
integration#5 MED folded The test checks ever
reality-check#1 HIGH folded Stop 350,000. Margin
reality-check#2 MED folded Units (F-6): EngineC
reality-check#3 MED folded narrow lot 4.5 x 30,
reality-check#4 MED folded FitRules = { schema,
reality-check#5 MED folded | buildScene.ts (moc
regression#1 MED folded S3 and S10 header (F
regression#2 MED folded One rule: barred pat
plan-compliance-mobile-99-p1#1 MED folded This card adds no ca
plan-compliance-mobile-99-p1#2 MED folded is not in the functi
plan-compliance-mobile-99-p4#2 MED folded the shown binding is
plan-compliance-mobile-99-p4#6 MED folded (b) the same file al
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (scope grounder for task-562, before the plan; RR-1238, RR-1292; not an operator ruling, each point has its undo): (1) item 1 and AC 5 'replaced' is read as: the ported engine is ADDED BESIDE the old exports in mobile/src/lib/buildScene.ts under names that do not collide; no old export changes; task-563 (ENGINE-2) deletes the old code. (2) Engine parity frames store sha256 plus byte length per drawn frame, numbers and piece lists whole, in mobile/__tests__/fixtures/engine/; they count toward the review size. (3) Size, file by file with tests: expected about 221,800 bytes, high about 320,700, stop 350,000; the card is not split. (4) From the mock's motion file only ease, liftH and rowFix enter this card; every other motion function is task-563's. (5) Concept fit ships unruled: the rules file has status unruled and empty values, and the function returns evaluated false with no number until the operator gives the values. (6) The id is MF-150, round-291.

Dated note 2026-12-22 (scope follow-up ruling 4e): the mock has no fit function (F5), so the fit parity frames name no mock file; they carry the concept-fit-rules.json sha256 and the fit function's own spec id, their claim is internal consistency (said in the test title), and AC11's words 'the name and sha256 of the mock engine file' do not apply to the fit.

Dated note 2026-12-22 (MF-150 grounder): AC10's showing half (the bubble's middle line) lands with task-568; this card returns evaluated false while unruled and asserts that build.not_evaluated holds Not yet evaluated. AC11's name and sha256 of the mock engine file do not apply to the fit frames (the mock has no fit function); they carry inline rule sets and the spec id. AC13's planted mock page file is planted in a temporary git repo. Items 1 and AC5: replaced becomes added beside; ENGINE-2 deletes the old code. Size line: expected 268,000, high 355,900 against the stop 350,000, pending the operator's answer. Dated note 2026-12-22 (RR-1297, operator, in reply to the question whether to accept one card with a worst case of 355,900 against the 350,000 stop or split in two: "yes"): one card, no split; the stop for this card is 356,000; the lane measures after every commit and stops and reports if a measured review diff passes 356,000.

2026-12-22 taken on the board at lane launch (lane mcadoptengine, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptengine, branch wf2/mcadoptengine), RR-0240

2026-12-22 commit 0 (lane mcadoptengine): prereg-MF-150-1.json (round 291) and docs/reports/panels/MF-150.json land alone with this card file; the CoA totals are copied by script from prereg-MF-157-1.json, the newest prereg on this tip, whose totals equal those of prereg-MF-146-1.json named in plan section 6 (deviation recorded: the precedent form copies from the newest prereg).

2026-12-22 C1 (lane mcadoptengine): the engine core port lands beside the old code with ENGINE_NUMBERS, ENGINE_MOTION, the port record, the scene frames and T1 with P1. Recorded deviations, each with its undo: (1) L1 (a) first failed on the settings file's page-text call L at v29-settings.js:43; a separate grounder ruled the stub-list route (GROUNDER-L1.txt in the lane folder; the generator stubs L = (k) => k; undo: drop the stub). (2) The join frames are in scene.parity.json at C1, but the join check needs makeSections, so it runs in the sections block of T1 at C2 (the C1 scene block checks the 72 non-join frames). (3) The join's materials are the sections MAT over a six-entry synthetic table for the body materials the mock's Build it glue takes from its look file (found, roof, trim, glass, door, gdoor), because MAT alone lacks them (the generator failed on the missing roof pair); the six pairs are repo-authored inputs in sections.parity.json, never the look file's values. (4) The tables enter as the mock's rows after its own re-timings (v29-engine.js :226-399 evaluated once by the scratch builder), with the garden-front y applied to g1, g2 and groof of option 5 by the port (the only difference between the two gardens, measured). (5) Inside the closure the mock's dynamic piece, face and skin shapes are typed by one documented alias Dyn; the public API (EngineConfig, Engine, EnginePiece, EngineRow, EngineReno, ENGINE_NUMBERS) is typed.

2026-12-22 C2 (lane mcadoptengine): buildSections.ts (makeSections, typed ConceptData), SECTION_MATERIALS and SECTION_SKINS, sections.parity.json (94 frames: 90 parts, 2 compiles, 2 refusals) and the sections block of T2 with the join check (the three join scene frames equal). The refusal frames store the port's messages with the mock's own error text beside them (the mock throws on both, with other words).

2026-12-22 C3 (lane mcadoptengine): conceptFit.ts (pure), concept-fit-rules.json shipped unruled, fit.parity.json (77 frames: the 19 rule keys at, below and above their values = 57, basis flat and pitched, unruled and nulls, the basis figure null, NaN, 0, negative and Infinity, and the error refusals) and T3. Deviation: the fit frames were written by a separate scratch reading of plan 3.5 (fit-gen.mjs in the lane folder, never the repo function), not typed one by one; their claim stays internal consistency with the written spec.

2026-12-22 C4 (lane mcadoptengine): the FE-48 lock scratch-mocks-not-in-repo.logic.test.ts (mockProblems over ls-files, data lists at the top, planted cases a-f in temporary git repos, plus a portedTo case), P2 FE-48 on FLIP_PENDING, P3 BUILT_BY_367 and the C-T2 title. Deviation: the direct red run of the lock before its code was complete was refused by the session permission classifier; the lock runs first in the commit hook's related run and in the station suite (c4-lock-red.txt says so; P2 red was captured).

2026-12-22 C4 found in the first commit try: the hook's related run inherited GIT_INDEX_FILE, so the lock's temporary repos wrote the lane index (the commit was refused; the index was rebuilt from HEAD with read-tree, the work tree untouched). The lock now runs every git call with no GIT_ variables.

2026-12-22 C5 (lane mcadoptengine): the three dated notes (126:79, 135:70 last cell, mcadopt-standard.md:11), Spec 136 regenerated; the system map did not move. Coverage (statements/branches/functions/lines): buildScene.ts 84.31/74.28/80.75/89.45 (old and port together), buildSections.ts 99.25/78.04/100/98.9, conceptFit.ts 100/100/100/100. Commit messages name no register id: arm C refuses an id the prereg rules do not list (C4 first try, FAIL:C:cite-not-in-rules).

2026-12-22 output review round 1 (single form, grounder Output-Reviewer-K4, reviewed dd5057946): 7 findings, all CONFIRMED, all LOW or NIT, 4 dropped after verifying, 0 CONFLICT; saved as issued by save-report as GROUNDER.md (8,097 bytes, byte-identical) and committed before any outcome.

2026-12-22 round 1 outcomes (TRIAGE.md): review#1 to review#7 piled (four LOW, three NIT; no HIGH or MED; no code fix after the last round). Carried: review#2 a dated line on the port record naming the fit frames' script origin, by the next card that edits the record; review#3 narrow basis to the area keys with the first ruling of the rule values (task-568); review#4 the web-import proof is task-563's first step. check-lane-close.mjs --outcomes: checked 7 ids (single form).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-22/mcadoptengine/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptengine/TRIAGE.md

M5: mobile/src +1426 -1 (buildScene.ts +956 -1 with the port beside the old engine between markers, buildAnimation.ts +161 reused, buildSections.ts +145 new, conceptFit.ts +61 new, engine-port-record.json +84 new, concept-fit-rules.json +19 new), src/lib 0, src/components 0 (git diff --numstat ea280099c..HEAD); reused BUILD_CITY, BUILD_MATERIALS and the build.not_evaluated key; deleted nothing (task-563 deletes the old code). M6: the integration and reality-check seat answers are finding lines review#6 and review#7, each ruled by the grounder. M2 not applicable (this card draws nothing); M3 report-schema --check green at the first step and at close, strict RS-13 not applicable (ADOPT.GEN-1 has not landed). AC14: Hermes export passed with the port in the bundle; the web bundle failed on react-native-web missing from the linked node_modules, not on the engine (REPORT.md). Rule 18 breach and the missing separate red run of the lock are stated in REPORT.md (review#1).
<!-- SECTION:FINAL_SUMMARY:END -->
