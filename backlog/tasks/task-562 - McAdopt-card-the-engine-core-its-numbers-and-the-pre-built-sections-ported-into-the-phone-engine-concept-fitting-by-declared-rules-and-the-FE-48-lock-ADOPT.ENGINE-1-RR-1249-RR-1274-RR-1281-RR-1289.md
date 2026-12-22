---
id: TASK-562
title: >-
  McAdopt card: the engine core, its numbers and the pre-built sections ported
  into the phone engine, concept fitting by declared rules, and the FE-48 lock
  (ADOPT.ENGINE-1; RR-1249, RR-1274, RR-1281, RR-1289)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T17:19:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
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
2. The pre-built sections code, ported typed alongside the engine (RR-1289: the operator answered yes to the pre-built sections entering with the engine in this card, with the City trial concept staying out). The source is the mock's sections module as first built in the v29 lane (src/v29-parts.js, 16,487 bytes), plus the extension the v33 mock round is adding (RR-1286 item 4). The latest mock lane's sections files are the source, pinned by sha at plan time. Their home in mobile/src/lib/ is named at plan.
3. The port record names every mock file it ported from, its version and its sha256. This is the second of the two places a mock version is named. The v32 mock lane carries only v32-bm.js, v32-nb.js and v32.css, so the engine files still come from the v29 lane.
4. Fitting as declared rules (RR-1274): a pure fit function plus mobile/src/constants/concept-fit-rules.json. The rule values are the operator's to give. Until he rules them, the bubble's middle line shows Not yet evaluated.
5. Dated notes quoting RR-1289 verbatim, prior text kept, on the mock rule where it says engine core only: Spec 126 section 0b item 8 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:79), the FE-48 row (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:70) and section 1 of the standard file (docs/specs/02-web-admin/mcadopt-standard.md:11). Each says the engine core now also holds the pre-built sections code. Each says the City laneway trial data file and the mock's scene, page files, texts and other trial data stay out. The handbook and the system map are regenerated.
6. The FE-48 lock: src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts. FE-48 stays OWED for that path at Spec 135:70, and the lock note goes on that row. The lock must not pin the pre-built sections out.
7. Engine parity frames for the scene, the sections and the fit.

Not on this card: motion, the loader and the web landing on the engine, and the deletion of old exports and sampleScene.ts (ADOPT.ENGINE-2, task-563). Still out: the City laneway trial data file and any City plan figure (RR-1251); the mock's scene, page files, mock-only texts and other trial data.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock; its engine and sections files are pinned by name, version and sha256 in the port record.

Size: expected about 283,000 bytes of review diff, stop 350,000. R 180k, D 0, G 3k, F 46k (1.3 x 180 + 49 = 283; 1.67 x 180 + 49 = 349.6). The orchestrator set it at registration. The sections share of R is an estimate made from the v29 file and the v33 files so far; a grounder rules any new figure at the stop. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: card zero (task-558) is built and folded, with its dated notes at Spec 126:79 and on FE-48 at Spec 135:70, so this card lists no dependency. It can run beside ADOPT.COMPARE (task-559) and ADOPT.STORED (task-569). ADOPT.COMPARE also changes the standard file, so whichever of the two folds second re-reads that file at its plan. If ADOPT.COMPARE has not folded when this card is planned, the plan says so. ADOPT.ENGINE-2 (task-563) waits on this card.

Ids claimed in the ledger: MF-150, round-291. FE ids are claimed at plan time. No migration.

Named readers: src/tests/surfaces/handbook-rule-map.logic.test.ts and docs/specs/00-architecture/00_system_map.md. Both read what this card changes, because it puts dated notes on a register row and on Spec 126. The handbook-rule-map test reads the handbook Status lines, and task-558 missed it. Also named: every importer of buildScene.ts and buildAnimation.ts, traced at A2.

Known failure points: the FE-48 lock sits under src/tests/surfaces/, so the card needs a prereg file, a panel record and the McFrontend-Task trailer. The v33 sections files may still be changing when this card is planned. The sections code may come out larger than the estimate. Unverified at registration: that the engine runs on Hermes and in the web build; how the mock settings split into engine numbers and page settings; whether flipping FE-48 needs a fresh ruling. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard, with section 1 read together with this card's own dated note.
- [ ] #2 M2: applies to any Build it frame the port changes; if ADOPT.COMPARE has folded, that switch subset's evidence is regenerated and green; if not, the plan says so and the engine parity frames stand as the proof.
- [ ] #3 M3: the schema check is green at the first step and at close; strict RS-13 is stated as applying or not, by whether ADOPT.GEN-1 has landed.
- [ ] #4 M4: the engine shows no report field; its numbers are typed constants and the fit rules are data in concept-fit-rules.json, with no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the old engine code replaced and the constants file reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the diff holds the engine core, the pre-built sections code, the engine's numbers and the engine parity frames only; the City laneway trial data file, the mock's scene, page files, mock-only texts and other trial data are absent.
- [ ] #8 The port record names every mock engine and sections file, its version and its sha256.
- [ ] #9 The pre-built sections code is ported typed alongside the engine and covered by engine parity frames.
- [ ] #10 The fit function is pure and its rules live in concept-fit-rules.json; a value not yet ruled shows Not yet evaluated.
- [ ] #11 The engine parity frames are committed and a test holds the repo engine equal to them, proven red on a planted change.
- [ ] #12 The dated notes quoting RR-1289 are on Spec 126:79, the FE-48 row at Spec 135:70 and section 1 of the standard, prior text kept; the handbook and the system map are regenerated and handbook-rule-map passes.
- [ ] #13 The FE-48 lock exists, fails on a planted mock page file in the repo, and passes with the pre-built sections code in place; a prereg file, a panel record and the McFrontend-Task trailer cover it.
- [ ] #14 The Hermes and web-build result of the engine is recorded.
- [ ] #15 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (scope grounder for task-562, before the plan; RR-1238, RR-1292; not an operator ruling, each point has its undo): (1) item 1 and AC 5 'replaced' is read as: the ported engine is ADDED BESIDE the old exports in mobile/src/lib/buildScene.ts under names that do not collide; no old export changes; task-563 (ENGINE-2) deletes the old code. (2) Engine parity frames store sha256 plus byte length per drawn frame, numbers and piece lists whole, in mobile/__tests__/fixtures/engine/; they count toward the review size. (3) Size, file by file with tests: expected about 221,800 bytes, high about 320,700, stop 350,000; the card is not split. (4) From the mock's motion file only ease, liftH and rowFix enter this card; every other motion function is task-563's. (5) Concept fit ships unruled: the rules file has status unruled and empty values, and the function returns evaluated false with no number until the operator gives the values. (6) The id is MF-150, round-291.
<!-- SECTION:NOTES:END -->
