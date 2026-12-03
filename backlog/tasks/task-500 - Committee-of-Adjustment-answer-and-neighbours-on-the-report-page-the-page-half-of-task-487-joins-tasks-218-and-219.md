---
id: TASK-500
title: >-
  Committee of Adjustment answer and neighbours on the report page (the page
  half of task-487; joins tasks 218 and 219)
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - R04
milestone: m-3
dependencies:
  - TASK-487
priority: high
type: build
ordinal: 193210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the report shows the Committee of Adjustment answer and the nearby decisions for the lot, on web and phone, from the settings and selection task-487 built.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0690 and RR-0691 (the widened secondary-suite family); RR-0696 item 6 (the migration 338 description is corrected before its rehearsal). RR-0732, operator, verbatim: "yes yes (RR-0693)" to creating this card; RR-0731, operator, verbatim: "all tasks should have lane labels" (both in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Replaces (RR-0693, a new card only when it replaces part of a card that ran): the page half of task-487, which closed BUILT on its settings half; its card says the page half moves to a new card after the fold.

Scope, from yesterday's analysis (not yet plan reviewed): ~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md, CARD 3, from line 193 (the server piece and the page piece, cut there as 3a and 3b; whether it stays one card or two parts is set at the plan stage). The Spec 126 item 12 note task-487 left owed. Tasks 218 and 219 (dead) join here; task-124 (the display words) is named beside it.

Open at the plan stage: questions Q-A, Q-D and Q-E of the same file; the queue row id (claimed at the plan stage).

Not in scope: the database steps of migration 338 (tasks 142 and 143); production.

Depends on: task-487 (BUILT and pushed). The nearby counts show real values only after migration 338 runs on dev (tasks 142, 143).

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
