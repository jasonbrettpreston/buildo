---
id: TASK-505
title: >-
  Compute worker part B: the engine core runs in a child process, built after
  the task-501 measure (split from task-501)
status: LATER
assignee: []
created_date: '2026-12-04T14:09:00Z'
labels:
  - LANE-ENGINE
  - McApp
milestone: m-3
dependencies:
  - TASK-501
priority: high
type: build
ordinal: 2005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the engine's core runs in a separate node process, so another person's search, sign-in or report read no longer waits behind someone else's report. Split from task-501 by the operator (RR-0749, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc."). task-501 builds the measure (Part A) first; this card builds Part B. It launches only after the operator has seen the measured number. The planner's description, Files line and plan replace this text.

type: build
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
