---
id: TASK-499
title: >-
  McApp card: the loading animation playing in the app, the story, the wiring
  and the cover, changed to answer the mock review (second half of task-492)
status: LATER
assignee: []
created_date: '2026-12-03T16:13:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-492
priority: high
type: build
ordinal: 192210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the phone loading animation playing in the app: the story sequence, the wiring into the report screen and the cover, built on the frame library and stage component task-492 landed, and changed to answer the operator's review of the mock. This is the second half of task-492 (its plan parts S, W and N), cut at that card's size stop (Part 1 measured 90,300 characters; the whole was estimated at about 171,300).

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0716 "yes to all" (item 2 as put: "Split task-492 at its size stop?"). RR-0714, the operator's review of the playing mock, eight points, which begins "The animation (1) Overall Impression : Boring - lost its dynamic feel (2) Up to 10 seconds - its looks great - but then very slow and boring - doesn't look like the options are being built. (3) Rotation - we need more rotation of the plate both forward and backwards to make it more dynamic but it needs to be smooth." and ends "Review complete"; the plan quotes the whole entry. Two earlier rulings are changed by RR-0714 and the plan says where: RR-0667 item 4 (the turntable never reverses) by his point 3; RR-0669 (a number that has not arrived does not land) by his point 6 ("roll the number up and then if we dont have the final number ... a check mark - Max BUILD Determined - it should look like a success and be dynamic"). Still in force: RR-0668 Q7, RR-0575 item 3, RR-0578, RR-0579, RR-0704 items 1 and 2, RR-0601 to RR-0603, RR-0708 for the drawing component.

Gate before any plan review: the operator's second look at the revised mock (~/Buildo-scratch/lanes-20261203/mock-animation-v2/). The plan takes its motion numbers from that mock's table of proposed data changes only after he accepts it; nothing here is built from the first mock.

Source the plan must use: task-492's card plan as reviewed (parts S, W and N, with their folds), the task-492 lane's notes and handover (~/Buildo-scratch/lanes-20261203/mcapp492/REPORT.md and NEXT.md), and the revised mock's REPORT.md.

Scope:
1. The data changes his review asks for in mobile/src/constants/buildAnimation.ts and mobile/src/lib/buildScene.ts (pace after the first 10 seconds, plate rotation forward and back, each option building block by block, the Option 4 glitch, the pauses, the lighter plate shadow), each from the accepted mock's table, with the frame-library tests re-pinned by name.
2. The number states: the counter rolls up; with the final number it lands on the report's own text; without it the turn ends on a check mark and "Max BUILD Determined".
3. The story sequence, the wiring into the report screen, and the cover (task-492 parts S, W, N).
4. The frame-rate measure on a real phone with a Release build, before the wiring is called done.
5. The three simplifications task-492's lane made from the demo, each confirmed or reversed at his look: no block glow, the model fading instead of flipping into its cover cell, the fixed stage height.

Open and carried from task-492 (plan section 13): the screen-reader wording, the by-law card header, and the operator's confirmation that the SvgXml drawing component is covered by RR-0708.

Not in scope: the report page; the web landing animation; any new visual idea beyond the approved demo's shapes, colours and type (Daylight).

Depends on: task-492 (folded).

Queue row: MF-114 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the plan measures it and names a stop; two review parts at most (RR-0690 decision 5).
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
