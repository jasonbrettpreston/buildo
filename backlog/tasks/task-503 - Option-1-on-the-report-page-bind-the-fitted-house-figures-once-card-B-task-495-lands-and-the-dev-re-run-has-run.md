---
id: TASK-503
title: >-
  Option 1 on the report page: bind the fitted house figures once card B
  (task-495) lands and the dev re-run has run
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T18:44:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - R02
milestone: m-3
dependencies:
  - TASK-495
  - TASK-496
priority: high
type: build
ordinal: 1005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Option 1's From above and From the side views show real figures in place of "Not yet available".

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0730, operator, verbatim: "yes to all" (question 2: Option 1's two views read Not yet available in full until the next engine card); RR-0708 (card A then card B). RR-0732, operator, verbatim: "yes yes (RR-0693)" to creating this card; RR-0731, operator, verbatim: "all tasks should have lane labels" (both in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Replaces (RR-0693, a new card only when it replaces part of a card that ran): the Option 1 part of task-497 (MF-113), which built the two views and left Option 1 unbound by ruling.

Scope, from yesterday's analysis (not yet plan reviewed): bind the rows task-495 stores to the two views task-497 built, with the existing components and bindings; the landing sample and goldens that follow. If task-495's plan can carry this binding inside its own Files line, this card joins task-495 instead (RR-0544, larger cards).

Open at the plan stage: whether it joins task-495; the row names (set by task-495's plan).

Not in scope: any engine change; Options 3 and 4 (tasks 132, 133).

Depends on: task-495 (LATER, no plan yet) and a dev re-run that stores its rows.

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
Dated note 2026-12-04 (M-246, prior text kept; RR-0772 · task-503 · Backlog; operator, verbatim: "yes Question: shall Option 6 become")
<!-- SECTION:NOTES:END -->
