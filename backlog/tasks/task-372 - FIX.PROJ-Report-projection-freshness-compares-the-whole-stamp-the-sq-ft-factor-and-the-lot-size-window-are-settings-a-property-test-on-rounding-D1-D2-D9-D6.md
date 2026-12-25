---
id: TASK-372
title: >-
  FIX.PROJ Report projection: freshness compares the whole stamp; the sq ft
  factor and the lot-size window are settings; a property test on rounding (D1,
  D2, D9, D6)
status: OPERATOR
assignee:
  - '@lane-BL-FIXPROJ'
created_date: '2026-11-20T13:33:00Z'
updated_date: '2026-12-25T03:54:00Z'
labels:
  - dead
milestone: m-1
dependencies: []
references:
  - docs/reports/lanes/2026-11-20/BL-FIXPROJ/REPORT.md
  - docs/reports/lanes/2026-11-20/BL-FIXPROJ/FINDINGS.md
  - docs/reports/lanes/2026-11-20/BL-FIXPROJ/D1-OPERATOR-DRAFT.md
type: build
ordinal: 72012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Source: grounder verdicts docs/reports/lanes/2026-11-20/BL-GROUND/VERDICTS-SUMMARY.md and GROUNDER.md (task-368), on the handbook pass of the pushed 1·B change. Operator 2026-11-20 (verbatim): "essential we have a non compliance build again - the entire reason for this approach". Scope now: D1 src/lib/report-projection/project.ts:180-182 compares table_version, catalogue_sha, switchboard_sha only; settings_sha is stored (:38) and never compared; the evaluator version is not compared (McStorage P3; ruling MORNING-DECISIONS.md:704): add both to the freshness compare with a red-first test that injects an older-stamp record; where the CURRENT settings sha and evaluator version come from is a design point: if no existing source is found, stop on D1 and bring it as an operator draft. D2 src/lib/report-projection/format.ts:14 SQFT_PER_M2 = 10.7639 typed in code against the operator ruling MORNING-DECISIONS.md:241 and Spec 136 fe.44: register the factor as a pinned setting and read it. D9 project.ts:76 the lot-size window 50 and 5000 typed (Spec 132 core.8): two registered variables. D6 format.ts:35 rounding has only example tests (engineering standards 12.12): one property test. Files: src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, scripts/seeds/logic_variables.json

Grounded: on origin at ba0892689, 83f7dc9e3; marked built rather than dropped by RR-1270 item 2 (operator, verbatim: "1-4 yes"); the bddcb8257 notes of 2026-12-22 stand; refusing leg: leg 3, no TASK file names the card; carries dead (RR-0488: dead only for absorbed cards), label unchanged.
Recommendation: the route bddcb8257 left for a grounder to rule is ruled here by a grounder as OPERATOR (Plan-Grounder-K7, design ruling A4, task-583); leave at OPERATOR until task-583 operator point 1 is ruled.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each defect is confirmed on the head before fixing, with file:line
- [ ] #2 Tests red first, then green through the real hooks
- [ ] #3 Compliance lens run once per governing rule list with the list whole; a separate grounder verdict on file
- [ ] #4 No stored value changes for any golden lot (the goldens do not move, or each move is explained)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. (AC1) Confirm D1, D2, D6, D9 on the head with file:line (done in the lane notes). 2. (AC2) Tests first, red through the pre-commit related run: D2 formatter reads the registered pinned variable parcels_sqm_to_sqft (no typed 10.7639); D9 window read from two registered pinned variables; D6 one fast-check property test on the sq ft rounding. D1 stopped: no stored-record evaluator_version column and no current-settings source readable in the pure compare; operator decision draft written. 3. Fixes green through the real hooks; the variables registry, estate literals, consumer registry and rule-map checks before and after. 4. (AC3) Lens set at plan and output with each rule list whole plus the pasted rulings; findings by id for a separate grounder. 5. (AC4) No golden or stored value moves: the factor and window values are unchanged.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-20 taken on the board at lane launch (lane BL-FIXPROJ, worktree /Users/brettpreston_macmini/Buildo-wt-fixproj, branch wf1/inc1b-fixproj), RR-0240

2026-11-20 fold round after the grounder ruling: lock restored, formatter imports nothing (factor passed in), geometry.ts SQM_TO_SQFT reads the same registered variable, pinnedWindow pair check tested. Owed: migration, number to be claimed by the orchestrator.

Operator 2026-11-20, verbatim: "Let the grounder resolve them all as long as the result is compliant" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1476). Resolved by the separate grounder's recommendation of 2026-11-20: no DB mirror migration is owed for maxbld_report_lot_size_implausible_min_sqm and _max_sqm: the seed loader inserts them at the next npm run migrate. The two seed descriptions that say a migration is owed are corrected under task-367's fix round or task-343.

Retro review by a separate grounder 2026-11-20 (task-405; file ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXPROJ/RETRO-372-373.md), code as on the board: DEFECTS before a push: (1) D1 is NOT fixed: src/lib/report-projection/project.ts:185-187 compares table_version, catalogue_sha, switchboard_sha only; a record with an older settings or evaluator stamp reads current (owner: task-380 FIX.FRESH). (2) scripts/seeds/logic_variables.json:8197 and :8207 still say a migration is owed (none is: resolution on task-367); the same text in the generated registry doc and src/tests/control-panel.logic.test.ts:268. (3) the same seed lines and src/tests/report-projection-settings.logic.test.ts:3 cite MORNING-DECISIONS.md:738 for the 50 / 5,000 words; that line holds only 'ONE-13 a': cite backlog/decisions decision-37 (RR-0167). (4) twelve changed paths are outside the Files line. (5) src/components/admin/lead-inspector/CoaClassificationPanel.tsx:280 still types 10.764 (not listed anywhere). No lens output of this lane carries a REVIEW header: the whole lens set is owed through the review tool. D2, D9 hold; no golden moved.

Dated note 2026-11-25 (task-454 SEARCHFIX.6, work commit 42b4b7932; findings G2 D3 and K3, docs/reports/reviews/mcfixreborn-g2/GROUNDER-B.md D3 and GROUNDER-A.md K3; prior text kept): the two seed rows maxbld_report_lot_size_implausible_min_sqm and _max_sqm no longer say a DB mirror migration is owed (now: 'No DB mirror row is owed: the seed loader inserts the key at the next npm run migrate (task-372, MD:1476)'), and their cite reads 'ONE-13 a (MORNING-DECISIONS.md:738); the 50 and 5,000 words: backlog/decisions/decision-37 (RR-0167)'; the same cite fix is in src/tests/report-projection-settings.logic.test.ts and the 'owed' text is gone from src/tests/control-panel.logic.test.ts. The correction this card's notes said task-367 or task-343 would make is done here.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1270, operator, verbatim: "1-4 yes" (item 2: task-372, 374 and 384 marked built rather than dropped); RR-1267, operator, verbatim: "2. yes"): BUILT, closing note. No lane runs this card and branch wf1/inc1b-fixproj holds no commit that is not on the board (git rev-list --count wf2/board..wf1/inc1b-fixproj = 0 at b80c87129). Its work is on the board in ba0892689 and 83f7dc9e3; src/lib/report-projection/project.ts:163 carries its FIX.PROJ settings. Its D1, the freshness compare of settings sha and evaluator version, is done by task-265 ST.P1 (project.ts:19), into which task-380 is merged. Its other defects were fixed by task-454 (note of 2026-11-25).

Correction 2026-12-22 (board record by the orchestrator): the status was not changed. The close check refused BUILT for this card in the adoption batch, because a build or fix card closes only with its lane close evidence. The note above stands as the record of where the work landed. The status correction (RR-1270 item 2) is owed and its route is to be ruled by a grounder.

Dated note 2026-12-25 (M-246, prior text kept; task-372 · Backlog card · task-588 · lane mcold588; RR-1403, operator, verbatim: 'need to review the 15 of the 22 old cards with a seperate checker', first clause of his message): separate checker Old-Card-Checker-C (read-only, ran no test, 2026-12-24; text unchanged at docs/reports/reviews/task-588/CHECKER-C.txt, sha256 ca01d31c9051) rules SOUND WITH OPEN ITEMS, LOW. Open: src/components/admin/lead-inspector/CoaClassificationPanel.tsx:280 types 10.764, LOW, display-only in the admin panel, outside the card's D-scope. The other typed 10.7639 copies, mobile/src/constants/buildAnimation.ts:61, scripts/lib/units.js:32 and scripts/lib/step/write.js:312, were not ruled further. Fixed or met: D1 by task-265 (src/lib/report-projection/project.ts:618-621, :639); D2, the factor is an argument of format.ts; D9, the window read from pinned settings; D6, the rounding property test; the seed text by task-454; AC1 and AC2. The operator ruling RR-1270 item 2 says mark BUILT; the status was never changed because the close check refused. Not settled by the checker: whether the route always passes a record to the freshness compare; the goldens (AC4). Ruled by class, not one by one: the checker ruled the named, HIGH, MED and code-level findings against today's code; the other N lens findings of this card were ruled by class or not read (N = 82, the count line of docs/reports/lanes/2026-11-20/BL-FIXPROJ/FINDINGS.md: plan 44, output 38; the checker stated none). Earlier review outside the repo: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXPROJ/RETRO-372-373.md. Cites read at board head 75455b5c5 (lane head fb0039071; no code file changed between); drift marked where a line moved. Status unchanged; this note does not mark the card BUILT or DONE.
<!-- SECTION:NOTES:END -->
