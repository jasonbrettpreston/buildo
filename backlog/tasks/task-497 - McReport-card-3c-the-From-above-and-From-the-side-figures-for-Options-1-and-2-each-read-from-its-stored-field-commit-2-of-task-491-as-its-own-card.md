---
id: TASK-497
title: >-
  McReport card 3c: the From above and From the side figures for Options 1 and
  2, each read from its stored field (commit 2 of task-491 as its own card)
status: LATER
assignee: []
created_date: '2026-12-03T15:35:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-491
priority: high
type: build
ordinal: 190210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the From above and From the side figures for Options 1 and 2 on the report page, each read from its stored field. This is commit 2 of task-491, cut off at that card's size stop (118,106 characters after commit 1) and built as its own card on top of task-491's fold.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0713 "successor card as you recommend" (task-491 closes on commits 0 and 1; commit 2 becomes this card). The rulings task-491's plan rests on still govern: RR-0652 (f) "From above and From the side viws are for the fitted house and not bylaw maximums"; RR-0663 (the Option 2 size sheet reads the fitted house); RR-0632 "just state the total nbr of stories and it should match the main image"; RR-0705 and RR-0706 (one length rule, both units, for every length); RR-0703 and RR-0661 A2 (Not yet available where no stored field exists; Option 1 has no pitched fitted row until card B, task-495).

Source the plan must use: the reviewed plan of task-491 (PLAN-491-v3 on that card: the commit 2 parts of sections 3 to 7 and folds F4, F5, F7 to F14, F19, F20 of section 12), the task-491 lane's note of what commit 2 held, and the plan review evidence under docs/reports/reviews/task-491/. The plan is re-cut to stand alone at the head task-491 leaves; it is not re-designed.

Scope:
1. The From above face for Options 1 and 2: Width, Depth, Footprint, Front, Rear, Sides, each from its stored fitted field or Not yet available, in the one length rule.
2. The From the side face for Options 1 and 2: Storeys, Height, Walls, storeys below the main walls, each from its stored field; the face Storeys equals the size-sheet Storeys and the stored value.
3. The record gains front_rear_wall_width_m (the bound field count moves from 18 to 19, named re-pin).
4. The tests task-491's plan names for commit 2 (T6, T6b and the second cases of T2), fixtures, goldens and generated files, all on the Files line.
5. The phone-width layout of the two faces stated and tested (fold F20).

Not in scope: Option 1's fitted figures (card B, then a page card); Options 3 to 8; a side elevation drawing (a new part kind, not ruled); the dev re-run; any change to the length rule or to task-491's commit 1.

Depends on: task-491 (folded).

Queue row: MF-113 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the plan measures it; one review part of about 80,000 characters expected; the plan names a hard measured stop.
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
