---
id: TASK-501
title: >-
  Compute worker: measure the slow part of the report request, then move it to a
  child process on the existing pattern
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
labels:
  - LANE-PHONE
  - McApp
milestone: m-3
dependencies:
  - TASK-481
priority: high
type: build
ordinal: 194210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the report arrives without holding the request open, so the loading animation of task-499 has a real wait to cover and the phone does not time out.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0696 item 12, operator, verbatim: "12 y" (my reading there: measure first, then move the slow part to a child process on the existing pattern); RR-0686. RR-0732, operator, verbatim: "yes yes (RR-0693)" to creating this card; RR-0731, operator, verbatim: "all tasks should have lane labels" (both in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Replaces (RR-0693, a new card only when it replaces part of a card that ran): the part of task-481 its Final Summary names as owed; tasks 492 and 499 exclude it.

Scope, from yesterday's analysis (not yet plan reviewed): ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, PHONE 4, from line 279. Measure first: task-82 (BUILT) sped up the garden-suite split pass after that analysis was written, so its timing figures are re-read before any design.

Open at the plan stage: whether the measured time still needs the worker after task-82; the queue row id (claimed at the plan stage).

Not in scope: the animation itself (task-499); any change to what the engine computes.

Depends on: task-481 (BUILT and pushed).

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
