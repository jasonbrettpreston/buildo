---
id: TASK-502
title: >-
  Pictures migration and selector (split from task-485): the stored picture rows
  the report page reads
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-06T19:05:00Z'
labels:
  - LANE-RECORDS
  - McFrontend
  - R03
milestone: m-3
dependencies:
  - TASK-484
priority: high
type: build
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the records the pictures on the report page need, as a rehearsed database job, so task-485 becomes page work only.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0709 (database steps stay in the queue as their own high-priority cards in the records lane). RR-0732, operator, verbatim: "yes yes (RR-0693)" to creating this card; RR-0731, operator, verbatim: "all tasks should have lane labels" (both in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Replaces (RR-0693, a new card only when it replaces part of a card that ran): the migration inside task-485, whose description still says a migration is needed inside the card.

Scope, from yesterday's analysis (not yet plan reviewed): ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 3, from line 564, and ~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md, CARD 4, from line 279. The migration number is claimed at the plan stage (339 is the next free by the ids folder, unclaimed). Test-stack rehearsal with the job and the real hooks, then dev only on the operator's own typed GO.

Open at the plan stage: question R5 (the split and the style field) and questions Q-G, Q-H, Q-I of the report file.

Not in scope: the page (task-485); production.

Depends on: task-484 (BUILT and pushed). task-485 waits on this card.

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
2026-12-06 TKT-1 audit: 339 is taken (ids/mig-339, task-508); 340 is planned by task-507; this card's number is claimed at plan stage (341 or later).
<!-- SECTION:NOTES:END -->
