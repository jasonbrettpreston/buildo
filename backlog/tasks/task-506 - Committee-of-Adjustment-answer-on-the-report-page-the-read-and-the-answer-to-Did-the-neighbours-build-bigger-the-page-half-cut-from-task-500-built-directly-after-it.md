---
id: TASK-506
title: >-
  Committee of Adjustment answer on the report page: the read and the answer to
  Did the neighbours build bigger (the page half cut from task-500, built
  directly after it)
status: LATER
assignee: []
created_date: '2026-12-04T14:42:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-500
priority: high
type: build
ordinal: 911
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the answer to "Did the neighbours build bigger?" on the report page, on web and on the phone, for Options 1 to 5 and 7; Not yet available for Options 6 and 8 and where the settings or the read are missing. This is commit 4 of task-500's first plan, cut from task-500 by the operator (RR-0748) and created as its successor on his word (RR-0755, verbatim: "yes. create the successor card ensure all the details from the task 500 are present - also specificy the lane - optimization etc. and priority to ensure we dont build one and forget the other - they need to be built together one after the other"). task-500 builds the rule note, the neighbours family and the data source and changes nothing on the page; this card puts the answer on the page. The two are built one after the other in the report lane: this card launches as soon as task-500 folds. The planner's description, Files line and plan replace this text; they carry every item of PLAN-500-v2 section 12 (Carried to the successor card) and of PLAN-500-v1's commit 4.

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
