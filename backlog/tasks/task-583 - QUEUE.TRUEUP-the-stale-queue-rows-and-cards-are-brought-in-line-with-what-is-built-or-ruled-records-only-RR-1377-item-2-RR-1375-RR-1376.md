---
id: TASK-583
title: >-
  QUEUE.TRUEUP: the stale queue rows and cards are brought in line with what is
  built or ruled (records only; RR-1377 item 2, RR-1375, RR-1376)
status: LATER
assignee: []
created_date: '2026-12-24T13:40:00Z'
updated_date: '2026-12-24T18:01:00Z'
labels:
  - McQueue
  - records
  - McAdopt-SwitchOn
milestone: m-3
dependencies: []
priority: medium
type: build
ordinal: 254210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Records only: no code, test, spec rule or database change. The six-area review of 2026-12-24 (RR-1375, RR-1376; seven read-only checkers, findings not re-verified) found about 30 McFrontend rows, about 15 McBylaws rows and about 17 cards that read RUNNING, WAITS or LATER although their work is built, dropped or superseded, so waits that are met look unmet. This card verifies each against git and the rulings file and updates the row or card, by the queue rules of Spec 137 (status word, since, expiry or event, the ruling quoted on FROZEN and DROPPED rows).

New card by the operator's word (RR-1377, verbatim: "1 yes 2 yes 3 after", item 2 as asked: one new records card to true up the stale queue rows; RR-0693).

Size: expected about 90,000 bytes of review diff, high about 130,000, stop 150,000; sized before the plan (RR-1238). Two queue files and about 60 card front-matter or note edits through the card tool.

Not in this card: building any of the open work it finds; any change to a row whose true state is not proven by a commit id or a quoted ruling (those are listed for the operator instead).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every McFrontend row whose card is BUILT or DONE reads so, each with the fold or landing commit id (sweep list: MF-49, 51, 52, 86, 87, 91, 92, 93, 95 to 100, 102 to 106, 108 to 113, 115 to 118, 114, 101); a row deliberately held for the operator's walk says that in its next field
- [ ] #2 Every McBylaws row and increments-table row whose work landed reads so with its commit id: increment 6 and its sub-rows, increment 6c, MB-42, MB-113 to MB-119, MB-120, MB-121, the INC6 and INC8 recapture rows against job MB119-GO2 (PASS 2026-12-07); the table names the active increment; MB-27 is brought current
- [ ] #3 task-496 and MB-115 are closed against job MB119-GO2 (dbjobs/MB119-GO2/dev/job.log, PASS 2026-12-07) with task-571 named as the live successor; every other card that reads RUNNING with no lane worktree is checked against git and set to its true status (sweep list: task-307, 308, 354, 236, 517, 533, 372, 374, 384, 90 and the 2026-11-24 group)
- [ ] #4 The rulings of RR-1377 and RR-1376 are on their rows: MB-54, MB-55 and MB-56 (queue rows MB-26b to MB-26d) read DROPPED with the operator's quoted words; MB-53 reads parked, riding INC8-NIGHT; AV3-RUNNER-T4 keeps FROZEN with the saved copy named; MB-88, MB-90, MB-95 (loader part dropped by Q-H2 a) and MB-96 read as ruled; increments 7 and 8 read after the adoption cards
- [ ] #5 Rows and cards already ended by a ruling are closed with that ruling quoted: task-91 (Gemini tie-break, Spec 08 section 11.7 note 2026-11-13), MF-73 (waits on the dropped task-217), MB-86 cost capture (RR-0943), AV3-F-SPEC08-28, the dangling dependency on the dropped task-124 in task-278
- [ ] #6 Every open row past its expiry that this card cannot prove built or dropped is listed once for the operator in the card's final summary with what it waits on (no status invented), including: MF-65, 66, 69, 70, 50, 75, 77, 59, MB-109, MB-100, MB-101, MB-74, INC5-A0553, INC5-ADDON-LABELS, MB-104, MB-80, ST-7, the increment 9 walk, MF-08, MF-22, the permits state audit, the frame-rate walk for task-574 and MB-112 (id claimed, no row)
- [ ] #7 No queue row or card changes status without a commit id or a quoted ruling beside it; the queue's own checks and the card checks are green; the checklist stages A to F are in the plan (RR-1242)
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts.
<!-- SECTION:NOTES:END -->
