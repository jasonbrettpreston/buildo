---
id: TASK-504
title: >-
  DB card: the dev re-run that stores card A's rows (task-494: the Option 5
  fitted house and the house plus suite total)
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-09T13:50:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - R07
  - dead
milestone: m-3
dependencies:
  - TASK-494
  - TASK-496
priority: high
type: build
ordinal: 197210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: every stored lot gets the rows task-494 added, so the Option 5 page (tasks 135, 212) has values to show.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0709 (database steps stay in the queue as their own cards, rehearsed on the test stack first); RR-0696 item 4 (a recompute is a separate database card). RR-0732, operator, verbatim: "yes yes (RR-0693)" to creating this card; RR-0731, operator, verbatim: "all tasks should have lane labels" (both in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Replaces (RR-0693, a new card only when it replaces part of a card that ran): the dev re-run task-494 names as its own database card (its pre-registration expects 51 new rows per population lot and no existing value moved); task-496 excludes it.

Scope, from yesterday's analysis (not yet plan reviewed): the same job form as task-496, pinned to a head that holds task-494, with its own expected counts; test-stack rehearsal with the real hooks, then dev only on the operator's own typed GO.

Open at the plan stage: ASKED, NOT RULED: whether one dev run covers tasks 486, 494 and 495 together (then this card joins task-496) or each runs alone; a planner note of 2026-12-03 measured about 6 hours per pass on the test stack (unverified by the orchestrator).

Not in scope: production; migration 338; card B's rows unless the operator rules one run.

Depends on: task-494 (BUILT and pushed); task-496 (the job form).

Size: not measured; set at the plan stage (yesterday's estimates ran low: tasks 491 and 497 together came to about 202,000 characters against 110,000 to 125,000).
<!-- SECTION:DESCRIPTION:END -->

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
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card joins task-496 (the dev recompute that stores the fitted rows of tasks 486 and 494 in one run (the plan measured 60 new rows per lot at the pushed tip)); it is labelled dead and is no longer its own work. Its scope, acceptance lines and rulings are carried into task-496's plan at the plan stage; nothing of it is dropped without a line in that plan saying so.

DATED NOTE 2026-12-07 (board record by the orchestrator; the O1 line of PLAN-188-v3 on task-188): the dev recompute that task-188's eight CoA answer rows need is owned by this card, as one more line of this dev re-run (RR-0709 item 2 form). Task-496's recompute is not re-run for task-188. Until that re-run, stored records read out of date and lots compute live at open. Dev waits for the operator's own typed GO.

Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; a plan finding from PLAN-97-v4, not a ruling; prior text kept): the task-97 plan names this card. PLAN-97-v4 section 6, O1: "names the dev recompute owner: a line on task-504 (the dev re-run card), or a new database card in its form (RR-0709 item 2), ordered after this card"; section 11: "the dev recompute after the seed change: task-504 or a new DB card (O1)". The owner of the dev recompute after task-97 is a new database card of the orchestrator's, in this card's form and ordered after task-97; this card is not that owner and stays as it is (it carries the dead label).
<!-- SECTION:NOTES:END -->
