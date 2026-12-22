---
id: TASK-559
title: >-
  McAdopt card: the comparison tool that measures the app's report against the
  approved phone report mock on its seven switches, with the McAdopt card test
  (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T15:26:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 230210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the comparison tool that measures the app's report against the approved phone report mock on its seven switches, with the McAdopt card test (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)

This card is ADOPT.COMPARE, the card the McAdopt standard calls card 1. The approved phone report mock is the mock page named by path and sha256 in the latest mock lane report and accepted by his latest review ruling; each card pins it by sha at its plan. The whole McAdopt plan is every backlog card labelled McAdopt; no scratch file is the plan. A switch subset is the set of the seven switches the comparison tool measures for an option, with the switch values a card's change reaches. A card's switch subset's evidence is the evidence table this card's tool writes for that subset, one table per option.

What it builds:
1. First work commit, a correction this card owes (RR-0839: an operator ruling governs over drifted spec text). One dated note on A1 of the standard (docs/specs/02-web-admin/mcadopt-standard.md:33), prior text kept. The note quotes RR-1270 item 1 and RR-1238 verbatim. It says that McAdopt cards are sized at registration by the adoption plan's method, with a stop of at most about 350,000 bytes, and that reviews of that size are divided into parts. It says that the plan-length bound is raised by the grounded route (--max-chars N with --ruling, Spec 137 section 7.1), not asked. Until it lands, the size line of each McAdopt card rests on RR-1270 item 1 and RR-1238.
2. The trial, first: can the app's report be drawn in a browser from a test page. Its result is recorded.
3. A dev-only harness route in mobile/app, named at plan. It reuses the view prop of ReportPageHost and the existing test pages.
4. scripts/analysis/report-compare.mjs, tests/e2e/report-compare.spec.ts and its own config tests/e2e/report-compare.config.ts. Together they draw the app's report and measure it against the mock on the seven switches. Elements are paired by the mock's data-key, data-opt and data-el attributes: 319 elements, 266 keyed, 53 bypasses, 0 boxes moved. The output is an evidence table per option.
5. A baseline table for today's app.
6. The McAdopt card test, src/tests/surfaces/mcadopt-cards.logic.test.ts. Every backlog card labelled McAdopt has the Standard line alone on a line, carries M1 to M7, and holds its forward-name sentences. The standard file exists at one path with no second copy (RR-1281). src/tests/surfaces/report-compare.logic.test.ts tests the tool.
7. Files changed: mobile/package.json (react-native-web and react-dom as dev dependencies; mobile/package-lock.json is exempt, scripts/analysis/rule-lists.json:264), mobile/metro.config.js, and a dated note in section 4 of docs/specs/03-mobile/98_mobile_testing_protocol.md.
Evidence goes under docs/reports/loop-records/mcadopt/, which is exempt (rule-lists.json:264). It is written once per round (trap 11).

If the trial fails: the lane stops at that step. A grounder rules the simulator route (E2). RS-15 and every M2 line then read the comparison by the route this card settled. If neither route works, this card asks the operator (A4).

Not on this card: any change to what the report draws; the standard element set and RS-15 (ADOPT.GEN-1, task-560); the engine (ADOPT.ENGINE-1, task-562); a tooling card, which RR-1281 left unmade. No mock page file is copied.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by path and sha256 at this card's plan.

Size: expected about 153,000 bytes of review diff, stop 185,000. R 84k, D 0, G 0, F 44k (expected = 1.3 R + D + G + F; high = 1.67 R + D + G + F, rounded up for the stop). Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: card zero (task-558) is built and folded, so this card lists no dependency. It can run beside ADOPT.ENGINE-1 (task-562) and ADOPT.STORED (task-569). ADOPT.ENGINE-1 also adds a dated note to the standard file, so whichever of the two folds second re-reads that file at its plan. ADOPT.GEN-1 (task-560) waits on this card's evidence format.

Ids claimed in the ledger: MF-147, round-288. FE ids are claimed at plan time. No migration.

Known failure points: the renderer may not draw the maps or the bottom sheet. The 53 bypassed elements need pairing by text. Two new files sit under src/tests/surfaces/, so the card needs a prereg file, a panel record and the McFrontend-Task trailer (the task-558 lesson, 069872285). Unverified at registration: whether the test pages are a real PageView; whether the McAdopt card test counts as tooling under the infra freeze. Shared failure points: readers are written in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295). Triage quotes hold no asterisk, backtick or double quote (scripts/analysis/check-lane-close.mjs:85). Posting the plan review moves the plan hash, so the grounder re-issues after the post. The output review is one separate reviewer (check-lane-close.mjs:581-583).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard, with A1 read together with this card's own dated note.
- [ ] #2 M2: not applicable; this card changes nothing the report draws. It builds the tool and the baseline table that later cards answer M2 with.
- [ ] #3 M3: the schema check is run green at the first step and at close; strict RS-13 is not applicable because ADOPT.GEN-1 comes after this card.
- [ ] #4 M4: not applicable; the harness route shows no new field and binds nothing new.
- [ ] #5 M5: the lines added and removed in the three named source trees are reported, with the harness route as new and the ReportPageHost view prop and the test pages as reused.
- [ ] #6 M6: the integration seat and the reality-check seat answers are on record as finding lines, each ruled by the grounder.
- [ ] #7 M7: the diff holds evidence tables of keys and measures only; the tool reads the mock from its scratch path by sha and commits no page file, mock-only text or trial data.
- [ ] #8 The dated note on A1 quoting RR-1270 item 1 and RR-1238 is the card's first work commit, prior text kept.
- [ ] #9 The trial result is recorded; if it fails, the route the grounder ruled is recorded.
- [ ] #10 The harness route is dev-only and absent from a production build.
- [ ] #11 A baseline table for today's app is committed, one per option.
- [ ] #12 The McAdopt card test passes on the board and fails on a planted card that lacks the Standard line, an M id or a forward-name sentence, and on a planted second copy of the standard.
- [ ] #13 A prereg file, a panel record and the McFrontend-Task trailer cover the two src/tests/surfaces paths.
- [ ] #14 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->
