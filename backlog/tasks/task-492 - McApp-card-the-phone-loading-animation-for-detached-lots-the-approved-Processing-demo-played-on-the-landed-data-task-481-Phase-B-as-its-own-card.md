---
id: TASK-492
title: >-
  McApp card: the phone loading animation for detached lots, the approved
  Processing demo played on the landed data (task-481 Phase B as its own card)
status: LATER
assignee: []
created_date: '2026-12-03T14:17:00Z'
updated_date: '2026-12-03T14:22:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-481
priority: high
type: build
ordinal: 185210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: on a detached lot not opened before, the phone plays the approved loading animation for about 39 seconds: the city, the lot lifts, eight options build on a turntable that never reverses, option 6 zooms out, the counters roll and land only on this lot's real numbers, the cover is the report top with real values or "Not yet evaluated", the branded ready line, then View report. This is Phase B of task-481, as its own card (operator, RR-0691, verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."; RR-0693: a new card only when it replaces part of a running card).

type: build

Files: (set at the plan stage; the planner block names them: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, PHONE 3)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0704 "1 y 2. y 3. y 4,. y 5. y 6. y" (1: the animation shows the report's own option names, read from the report; 2: the counter reads this lot's real number only to know where to roll and rests on the report's own text; 3: one look at the playing mock today). RR-0696 "11. y" (one look at the playing mock before the phone wiring, a look and not a GO). RR-0667 item 4 (the turntable never reverses), RR-0668 Q7 (reduced motion shows the still cover), RR-0669 (a number that has not arrived does not land), RR-0578 (the full length even when the report is early), RR-0579 (the by-law wheel), RR-0580 (the roller).

Scope: from PLAN-481 Phase B (~/Buildo-scratch/lanes-20261201/mcapp481/PLAN-481-v3.md) and the planner block PHONE 3: the animation component built from existing kinds, registered and wrapped in the error boundary; the option, by-law and ready-line content; the loading goldens; the host page wiring. The data rows it plays are already on the board (task-481: mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildScene.ts).

Not in scope: the web loading mode (a line on task-287); the compute worker and the compute phases (their own card, RR-0668); any database step.

Before the phone wiring: the operator's one look at the playing mock (~/Buildo-scratch/lanes-20261203/mock-animation/loading-animation-mock.html), a look and not a GO.

Queue row: MF-111 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the planner's estimate is 110,000 to 140,000 characters, two review parts; the plan states the measured size and where to cut if it is over.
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
