---
id: TASK-539
title: >-
  TOOLS.BUDGET - the commit hook time limit is re-pinned to a measured number
  (RR-1073)
status: LATER
assignee: []
created_date: '2026-12-10T20:12:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
priority: high
type: fix
project: McIncrement
ordinal: 210210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: on 2026-12-10 lane mctools538 (task-538) stopped at its commit 1 under its plan's stop rule: the commit hook's registry time measures about 33.8 to 34.9 s on this host against the pinned 33.2 s (124a appendix :515, :517, row R-EC :840; migration 334), so a change to the hook text cannot land. The unchanged hook measured 34.09 and 33.14 (lane files in ~/Buildo-scratch/lanes-20261210/mctools538/: B0-measure*.out, measure-1.3e*.out). The evidence of 2026-11-20 read 33.19.

What: re-pin the registry budget (and the docs-only budget only if its measure asks for it) to a measured number, as a settings seed plus a database migration, the same form as the re-pin of 2026-11-20 (migration 334). The job is rehearsed on the test stack first, then run on dev on the operator's own typed GO (RR-0477: a database step on its own card).

Ruling: RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "1 yes" (yes to: raise the limit on its own small card; the new number is a measured one, brought to him). The number itself is not ruled: the plan proposes it from repeated measures on a quiet host with its method stated, and it goes to the operator before the build.

Order: task-538 waits on this card for its commit 1. No Files line and no plan yet: the planner writes both; the plan is reviewed before any lane.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The registry budget variable holds the operator-approved measured number in the seed and, after the dev run, in the database; the docs-only budget is unchanged unless its measure asked for a change he approved.
- [ ] #2 The migration is rehearsed on the test stack with the real commit hooks before the dev run; the dev run is on the operator's typed GO.
- [ ] #3 The budget check is green on the unchanged hook after the re-pin, and the dated note in the 124a appendix records the measure, its method and the ruling.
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
