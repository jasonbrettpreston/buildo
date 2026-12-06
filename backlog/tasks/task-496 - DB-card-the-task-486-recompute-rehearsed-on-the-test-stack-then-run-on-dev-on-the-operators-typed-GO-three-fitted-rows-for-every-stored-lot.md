---
id: TASK-496
title: >-
  DB card: the task-486 recompute, rehearsed on the test stack then run on dev
  on the operator's typed GO (three fitted rows for every stored lot)
status: LATER
assignee: []
created_date: '2026-12-03T14:58:00Z'
updated_date: '2026-12-06T19:05:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - R02
milestone: m-3
dependencies:
  - TASK-486
  - TASK-507
priority: high
type: build
ordinal: 3980
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: every stored lot gets the three fitted rows task-486 added (rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m), so the report's Option 2 lines show real figures in place of the dash, and the operator can walk task-491 on lot 173273.

type: build

Files: (set at the plan stage; a database job folder, no product code expected)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0696 item 4 (the recompute is a separate database card, split from task-486). RR-0709 "1 yes 2 yes - I guess we need a card or we will forget or can it can ride on another - ensure the right lane label and high prioirty in the queue - settings (I believe)" (1: rehearse on the test stack now; 2: this card).

Scope: task-486's own Job 1, the scenarios compute job, as a rehearsed database job.
1. A job folder in the compute-run form (the planner block names the form: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 4, lines 595-610).
2. A test-stack rehearsal with the job and the real hooks (Spec 137 rule 9), by the orchestrator, on the operator's go-ahead of RR-0709.
3. The checks the job must make: no existing value moved; the new rows per lot as counted at the plan stage; audit counts 0; lot 173273 reads rear_yard_fit_m 16.01136, wall_storeys_fit 2, main_wall_height_fit_m 5.236.
4. The dev run only on the operator's own typed GO, while he is present, holding the database lock.

Open at the plan stage: the G-STOR re-bind question the task-486 card names; the command and its run time (about 98 minutes by an earlier note, unverified).

Not in scope: production; migration 338 (tasks 142 and 143); the re-runs that cards A and B (tasks 494 and 495) will need when they land; any code change to the compute step.

Depends on: task-486 (BUILT and pushed).

Size: a job folder and records; no review-range diff expected.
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
2026-12-03 order label R02 added (the Options 1 and 2 step it belongs to); records pass, RR-0731, RR-0732.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the dev recompute that stores the fitted rows of tasks 486 and 494 in one run (the plan measured 60 new rows per lot at the pushed tip). Joined into it: task-504 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261203/plans/PLAN-496-v1.md (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): scope widened by the operator. The ONE dev recompute pass runs after task-507 folds and stores the rows of tasks 486, 494 and 495 (including task-495's pitched rows, which no card owned: docs/reports/reviews/task-503/GROUNDER-PLAN.md reality-check#1) and the changes of tasks 508, 130 and 507. This overrides the Not in scope line about cards A and B's re-runs and answers task-504's ASKED, NOT RULED line. Expected rows per lot become 419 (415 after tonight's capture plus task-130's 4). The job gets its own rehearsal on the test stack (RR-0786 c); GO-2 is the operator's typed GO (RR-0786 d). Dependencies to add at plan time: tasks 508, 130, 507 folded and migration 339 on dev.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-496 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 TKT-1 audit: RR-0845 (MORNING-DECISIONS.md:4472-4476) 'yes and yes': GO-2 applies migration 340 first, then the recompute, both rehearsed together on the test stack.
<!-- SECTION:NOTES:END -->
