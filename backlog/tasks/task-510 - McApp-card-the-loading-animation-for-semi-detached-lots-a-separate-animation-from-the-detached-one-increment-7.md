---
id: TASK-510
title: >-
  McApp card: the loading animation for semi-detached lots, a separate animation
  from the detached one (increment 7)
status: LATER
assignee: []
created_date: '2026-12-04T18:24:00Z'
updated_date: '2026-12-09T15:45:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-9
dependencies:
  - TASK-499
  - TASK-512
priority: medium
type: build
ordinal: 3005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings, in plain words: the phone's loading animation for a semi-detached lot. Semi lots play their own, separate animation; today a semi lot keeps the plain loading screen, and the detached animation (task-492, task-499) does not play for it.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0579 (2026-11-30): "The animation is seperate from the report - all options will play on the animation. The only caveat is the animation for semi's which will play a seperate animation."
- RR-0575 (2026-11-30), item 1 as put to him and answered "1. yes": the semi animation (draft B-2 of the 26 Nov walk-fix cards) joins increment 7.
- RR-0769 (2026-12-04), section 1 "yes" to: create the semi-detached animation card on the phone lane now, in increment 7.
- RR-0770 (2026-12-04): "The checklist on the animation no longer pulls any live infromation or search specific" (the check list is fixed content, the same for every lot).

Gate before any plan: the operator approves a mock of the semi animation, drawn from the approved detached artifact (Mock 10, RR-0757) as the starting design, in Daylight. No mock exists yet. The plan is written from the approved mock, never a cut-down version (RR-0533).

Source the plan must use: ~/Buildo-scratch/lanes-20261126/WALK-FIX-CARDS-DRAFT-20261126.txt (draft B-2) and WALK-FIX-CARDS-v2-20261128.txt; the landed frame library and stage of task-492 and the wiring of task-499; the semi page and its remembered answer (task-480).

Not in scope: the detached animation (task-499); any report change; the semi report options (increment 7 engine and report cards).

Depends on: task-499 (the stage, the wiring and the cover it reuses).
Lane: phone lane (LANE-PHONE), McFrontend queue; the queue row id is claimed by the orchestrator at the plan stage.
Files: (set at the plan stage)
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
Dated note 2026-12-04 (M-246, prior text kept; RR-0785 · task-510 · Backlog; operator, verbatim: "All of these are approved")

Dated note 2026-12-09 (operator, RR-1018; RR-1017, verbatim: "yes they shouldbe the same"; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also makes the loading screen's last frame the same cover as the page opens with, as the approved Small Pages v8 mock draws both (RR-0533); the "Not in scope: the detached animation" line is amended for the cover only. Paths: mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts (BUILD_STAGE_LAYOUT cover keys), mobile/src/lib/buildFrame.ts only if timing moves, mobile/__tests__/buildAnimation.behaviour.test.tsx, buildFrame.logic.test.ts. Starts after task-532 folds.
<!-- SECTION:NOTES:END -->
