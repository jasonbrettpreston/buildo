---
id: TASK-498
title: >-
  TOOLS.FOLD: the fold command, a lane's finished work merged onto the board the
  same way every time (moved off task-493)
status: LATER
assignee: []
created_date: '2026-12-03T16:13:00Z'
updated_date: '2026-12-04T14:37:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies:
  - TASK-493
priority: high
type: build
ordinal: 890
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: one fold command, so a lane's finished work is merged onto the board the same way every time and the refusals that were hand checks become tool checks. This is the fold command of task-493 (its D11 with D12 and review folds F11 to F16), moved to its own card because task-493 with it measured about 180,000 to 212,000 characters against a two-part review.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0716 "yes to all" (item 4 as put: "Move the fold command off the tooling card?"). RR-0711 "Where is the tooling card in the queue? this is critical to get teh system working properly" (the tooling work it came from). RR-0672 (no tool may get round the intention of a rule) governs every refusal here. RR-0690 decision 5 (ceiling two review parts). RR-0725 (the push check joins this card). RR-0688 item 2 (the push window rule the check enforces).

Source the plan must use: task-493's card plan as reviewed (section 3 item D11 and D12, section 4 tests F1 to F16 and FO1, section 5 text 7.4, and section 15 folds F3, F11, F12, F13, F14, F15, F16), its review evidence under docs/reports/reviews/task-493/, and the three hand folds already made in this form (for example a3e3eb653). The plan is re-cut to stand alone on the head task-493 leaves; it is not re-designed.

Scope:
1. scripts/analysis/backlog-fold.mjs: the usage check, the numbered refusals R1 to R9 and the steps, in the one order task-493's fold F11 states, using the dirty-board helper task-493 exports.
2. Its tests, each red first (the script does not exist on the parent).
3. The board auto-commit skip while a merge is in progress (D12), only on the operator's yes to question Q1.
4. Spec 137 section 7.4 text for the command, replacing the by-hand wording task-493 writes.
5. Added by RR-0725 (operator, verbatim: "Perhaps add it to another tool change task that already exists"): the push refuses while any live lane has a build commit not yet folded into the board, and names the lane. Why: on 2026-12-02 (task-484, orchestrator item 25) and again on 2026-12-03 (task-494) a push went out while a lane was about to make its review inputs; the station then required the lane to merge the pushed tip, which changed reviewed files and cost each card an extra review round. RR-0688 item 2 states the rule (no push while a lane is between its last review round and its close); nothing enforces it. The plan says where the check lives (the push station script is outside the repo today), reuses the window check of scope item 1 so there is one rule and not two, and gives no flag a session can pass to get past it (RR-0672).

Three questions travel with this card, not yet answered (task-493 plan section 16): Q1 may the 10-minute board auto-commit skip its run while a merge is in progress; Q2 may the command run git merge --abort on a merge it began when a hook refuses its commit; Q3 should it also fold a lane's work before its close. The plan states each with what a yes and a no change.

Not in scope: any other task-493 item; the station run, the status line and the queue row, which stay with the orchestrator; any override flag.

Depends on: task-493 (folded).

Size: the plan measures it; about 58,000 to 75,000 characters estimated on task-493, one review part.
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
2026-12-03 Two tooling items join this card (RR-0725: tool gaps join existing tooling cards; RR-0732 "yes yes (RR-0693)"): (1) the whole phone suite at commit, RR-0704 item 5, operator, verbatim: "5. y"; (2) the Spec 135 short notes form and its test, RR-0704 item 4, verbatim: "4,. y", with the CLAUDE.md sentence of item 6, verbatim: "6. y". They were items 3 and 4 of task-493, which closed on commits A1 to A5 without them (RR-0727). Source: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 5, from line 612. Their paths join the Files line at the plan stage; if the card passes its size stop with them, the plan says so before launch.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "add the new tooling task to the current tooling card"; RR-0733, verbatim: "today new tooling shouldnt be a priority of be in the queue but go on a lter day tooling card"; RR-0725): (1) one item joins this card: the review tool saves seat and grounder reports itself. Today read-only seat and grounder sessions cannot write files, so the orchestrator copies each report in from its transcript by hand (twelve reports on 2026-12-04 for the plan reviews of tasks 142, 489 and 495) and assembles the Ruled, Seat and Plan lines by hand; the item is a command that takes a seat or grounder session's final text, saves it unchanged under docs/reports/reviews/task-N/, prints its Seat line, and checks every verdict line in the form the close check uses before the file is kept. Its paths join the Files line at the plan stage. (2) This card is held out of today's lane order (sorted last); it is planned on a later day on the operator's word.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0752 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Agreed update this task with the current tooling card. Why isnt the 3rd lane running"; RR-0544 (larger cards); RR-0733): one more item joins this card: task-414, re-run only the review chunks that changed (the narrowed round 2 the close check names as not built, scripts/hooks/check-lane-close.mjs:525). Why now: on task-489 a one-line comment fix after round 1 forced a whole-range round 2. The planner reads task-414 whole and carries its scope. This card stays out of today's lane order.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0753, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498"): this card moves up: it is planned now and launches by the McLane protocol when its plan review passes (the hold of RR-0733 no longer applies to this card). Sort order set ahead of the other waiting cards. Two practices the operator approved today are part of what the plan makes standing in the tools (RR-0751, verbatim: "yes to both"): the station suite runs before the output review; every grounder brief carries the current file form from the close check.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0754, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "can we add something to Task 498 to help with this"; RR-0685): one more item joins this card: next card ready. When a lane's card enters its output review, the next card of that lane should already be in plan review, so the launch is ready when the fold lands. Why: on 2026-12-04 the report lane sat idle after task-489 folded because task-500 had not been plan reviewed. The item is a tool check or board line that shows, per lane, the running card, its stage and whether the next card has a reviewed plan, and says so plainly when it does not; its shape and paths are set at the plan stage.
<!-- SECTION:NOTES:END -->
