---
id: TASK-538
title: >-
  TOOLS.EARLY - the real commit checks run on a lane's staged build before any
  long job; the launch dry run runs the launch's own brief step; a note on a
  reviewed card is refused (RR-1054, RR-1059)
status: LATER
assignee: []
created_date: '2026-12-10T02:08:00Z'
updated_date: '2026-12-10T17:49:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-528
priority: high
ordinal: 209210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: on 2026-12-09 the task-191 capture ran for 2 h 21 min before the lane's build first met the commit hooks; the hooks then refused three times and a second capture was needed (audit: ~/Buildo-scratch/lanes-20261209/AUDIT-MISTAKES-20261209.txt, groups A and C). Operator, verbatim, RR-1054: "Create a tooling plan that addresses these issues and the issues with the capture - most of the time your plan is wrong - also look back at other ideas that were rejected by earlier tooling plans and dont suggest those as answers. Bring back a grounded plan". RR-1059: "yes I am open to a new tooling card".

Source plan and its grounding (read both whole before planning; the grounder's file wins where they differ): ~/Buildo-scratch/lanes-20261209/tooling-plan/TOOLING-PLAN-20261209.md and ~/Buildo-scratch/lanes-20261209/tooling-plan/GROUNDER-TOOLING-PLAN.md.

Scope = the grounder's minimum set (its section 12), in build order: (1) T1 reshaped: a shared pre-commit check list, a named pre-capture form of the step check, a station mode that runs the repo's own commit checks on the staged build and writes a pass bound to the staged diff, and a capture job that refuses to start without that pass, before any database write; (2) T4: the launch dry run and the launch run the brief step before the take; (3) T6: a note on a card with a grounded plan is refused, using the repo's own plan predicate; (4) T3, migration form only: a database rehearsal before the output review; (5) T5, tool half only: the lanes listing prints plan state, live lanes, the push line and the lock holders. Struck by the grounder and not in scope: T2, T7, the gate --ci refusal, the Spec 08 note, the reply-check half of T5.

Open with the operator (not yet answered; grounder section 13): the station script gets the new mode; the lane guard is edited for item 3; the new rule of item 4. Not built until each has his word.

Added after the plan was grounded and NOT yet grounded: a disk check inside the capture job (the second capture stopped at 20:32:59 on 2026-12-09 when the disk filled and the container host stopped; ~/Buildo-scratch/dbjobs/MB121-RECAP/run2/teststack/HOLD.txt). A grounder rules it before it joins the plan.

Not before the push of tasks 191 and 510 (Spec 137 7.4: the tools it changes are shared by running lanes). The planner writes the plan; this description is the brief for it, not the plan.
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
2026-12-09 (RR-1060, operator, verbatim: "if the grounder agreed - these seem like good ideas ... Add these - add the right lane label and priority high"): the three items that were open with the operator are approved: the new mode in the push station script; the lane guard edit that refuses notes on reviewed cards; the new rule that a database rehearsal comes before the output review. Priority high. Runs after task-485 (same ruling). Only what the grounder ruled HOLDS is in scope; the disk check inside the capture job stays out until a grounder rules it.

2026-12-10 added after grounding, not yet grounded (output grounder Sonnet-Out-G191 on task-191, ~/Buildo-scratch/lanes-20261209/mcengine191/GROUNDER-out-r1.md and OUT-G191-merge-route.txt): finding out-code-review-p1#1 of task-191's output review is carried here. The stdout_lines entry of docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json (commit ae587ec1e, written by the orchestrator) gives a wrong cause for the measured move of the migration count from 315 to 324. The measured chain is: the committed POST stack held 315 with migration 340 applied by that job (dbjobs/MB42-RECAP/teststack/cap.out:8); that job's undo returned it to 314 (MB42-RECAP/teststack/UNDO.txt:2-3); lane mcphone531 then applied ten, 340 among them (lanes-20261209/mcphone531/O1-apply.out:3-4, :28), giving 324; the net move from 315 is nine, not ten. The numbers 315 and 324 in the record are right. Owed on this card: the sentence in explained-diffs.json is corrected at the next touch of that file, and a check that an explained-diffs count sentence agrees with the measured chain joins this card's capture-job checks if a grounder rules it in scope.
<!-- SECTION:NOTES:END -->
