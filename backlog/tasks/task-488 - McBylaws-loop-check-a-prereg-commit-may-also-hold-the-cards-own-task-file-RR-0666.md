---
id: TASK-488
title: >-
  McBylaws loop check: a prereg commit may also hold the card's own task file
  (RR-0666)
status: LATER
assignee: []
created_date: '2026-12-01T17:35:00Z'
labels: []
dependencies: []
ordinal: 182210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The loop check's prereg-alone test (scripts/analysis/mcbylaws-loop/loop-prereg.mjs:96-97 and loop-door-authority.mjs:190-191) refuses every prereg commit made since the task-trailer hook (check-backlog-task.mjs, 3002ef51c) required the task file beside any scripts/ path. Operator ruling RR-0666 (backlog/decisions/decision-341): the loop check accepts a prereg commit that also holds the card's own task file, and nothing else; the trailer hook stays strict. Tests first. Blocks task-486's engine commit E1 at push.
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
