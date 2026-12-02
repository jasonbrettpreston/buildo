---
id: TASK-491
title: >-
  McReport card 3b: Options 1 and 2 on the page, every value read from its
  stored field (the report half of task-486)
status: LATER
assignee: []
created_date: '2026-12-02T19:04:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-486
priority: high
ordinal: 184210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Options 1 and 2 on the report page. Every value the page draws for the detached house, pitched and flat (sizes, From above, From the side, the size sheet, See details), is read from the stored field its field table names. This is the report half of task-486, split off so each card stays inside one review (operator, RR-0691, verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."; RR-0693: a new card only when it replaces part of a running card).

Starts from: PLAN-486-v1 on task-486, the report half (commits R1 to R3 and the field tables "From above", "From the side", "Size sheet"), as folded there. Carried from task-486: acceptance lines 1 and 3; the row labels in row-labels.json for rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m (the declaration lists them as labels owed); the size sheet Storeys row reading the fitted storeys; fold 19 of that plan (the See-details sheets and the lot-view fallback line); queue row MF-108.

Needs first: task-486 BUILT and folded (the three fitted rows on the board); the dev re-run of the compute job on its own DB card (rehearsal on the test stack, then the operator's typed GO), because the three rows show Not yet available until it runs.

Design: the approved report (Daylight B mock, pub/B.html); existing components and bindings only; the report face shows label and number only.

Files: set at plan stage (page schema, row labels, projection, the two capture scripts' goldens, tests).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every value in Options 1 and 2 is read from the stored field in the field table
- [ ] #2 The storeys label, the drawing and the stored fitted storeys agree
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
