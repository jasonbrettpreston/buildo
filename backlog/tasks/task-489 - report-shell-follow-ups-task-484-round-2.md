---
id: TASK-489
title: report shell follow-ups (task-484 round 2)
status: LATER
assignee: []
created_date: '2026-12-02T14:38:00Z'
updated_date: '2026-12-03T21:19:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-484
type: fix
ordinal: 183210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Follow-up of task-484 review round 2 (grounder ~/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/FOLLOW-UP.md, second item only; the first item, out-code-review-p3#2, was fixed in task-484).

- out-code-review-p6#1 (LOW): the MB-44 web mount of the report must pass a heart action that maps the form's empty favourite to null before calling PATCH /api/parcels/tracked (route body is favourite min(1) nullable, strict), with a test of that mapping; update the ReportHeart comment in src/components/report/ReportPage.tsx to say so.

Pairs with task-128's ruled extra rows (queue analysis gap G8).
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
2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.
<!-- SECTION:NOTES:END -->
