---
id: TASK-527
title: >-
  TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and
  its four failures of 2026-12-08 are fixed
status: LATER
assignee:
  - '@lane'
created_date: '2026-12-08T17:22:00Z'
updated_date: '2026-12-08T17:35:00Z'
labels:
  - LANE-TOOLS
dependencies: []
type: fix
ordinal: 205210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Drafted by grounder Sonnet-Rule-S1208 (~/Buildo-scratch/queues-20261113/grounder-strategy-1208.txt.last), placed as written. Approved by the operator, RR-0936 (2026-12-08), verbatim: "yes to all  - if this will solve the proble" to: lift the tooling freeze for the automatic landing mode; a scheduled job may run the fold while he is away (it never pushes and never writes queue rows); accept the narrowed close check. The card is not done until each of the four failures of 2026-12-08 is shown fixed (his condition: "if this will solve the problem").

What it brings: Closing a lane no longer needs the operator's hands. Four defects that broke today's folds are fixed (the tool's own abort, generated files read while conflicted, a leading board merge, lane-added sample fills dropped). A `--next` mode folds closed lanes one after another, each on the then-current board, saves the full output, and on any failure backs itself out and reports. Lanes keep building meanwhile.
Type: fix
Rulings quoted: RR-0762 D3 (a) "the fold command may undo its own unfinished merge"; RR-0842 "Q2 yes" (R5 stays as is); RR-0928 "two days in a row a fold left the board needing him"; RR-0933 "1 yes"; RR-0544 "larger cards work better with the process"; RR-0820 "lane merges yes". Operator, 2026-12-08: "this would defeat the purpose of the lanes".
What is built: backlog-fold.mjs R1 to R9, a prereg-first two-step merge, --dry-run, the abort path, --push-check; the board-commit job waits on MERGE_HEAD.
Not in scope: push (B4); queue rows (orchestrator); any change to R4, R5 or the review range; hand folds; the lane's own proving merge (already practice 1).
Acceptance:
1. D1: with the landing sample written and unstaged, a failed step ends with the board at its old head and a clean status, no operator command.
2. D2: a fold whose merge conflicts in the decl json and the page goldens takes the board's copy, regenerates, and the writers exit 0 (task-188 case: 107 conflicts).
3. D3: a lane whose first commit merges the board folds with its pre-registration step planned; the commit gate accepts (task-188 at 0a045bb4d, 13fcaa2b3, be89b3751).
4. D4: fills the lane added to the landing sample survive; no "cloned value left unfilled" (task-522, 9cb835a0d).
5. `--next` folds two closed lanes in order, skips an R5-refused lane, never starts when MERGE_HEAD exists, and writes its full output to a dated file.
6. Close check: refuses a lane whose merge-tree against the board head has conflicts outside the generated set.
Spec lines to amend (SPEC 7.4):
 Old: "A leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge."
 New: "Leading merges of the board are walked past; a leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge. `--next` folds each closed lane in turn, backs out its own failed merge, saves its full output, and never pushes."
 Old (practice 1): "...of a board commit the orchestrator names"
 New: "... and its proving merge comes before its last station run; a later merge needs a new close."
Files: scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/surfaces/report-page-capture.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, docs/specs/00-architecture/137_mcqueue.md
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
Dated note 2026-12-08 (orchestrator; a proposal for the planner and the plan grounder to rule, not part of the approved draft): on 2026-12-08 a re-pointed plan review file for task-519 could not be placed: save-report refuses an existing name (trap 11) and the session may not copy it by hand; the operator placed it (RR-0941, commit 649103546), and a re-made single lens then needed a whole new round. Consider whether this card, or a later one, gives the review tool a step that re-points moved cites and re-makes one lens after a fold. Operator on closing, verbatim: 'the lane is responsible for folding' (RR-0931).

Dated note 2026-12-08 (operator feedback, verbatim: 'how do you stay on track and follow your own rules above - most likely you will forget about this in 10 minutes and then make the same mistake - does the tooling card runnning help with this.' and, on a saved note as the answer: 'the memory wouldn't help at all - please !!'). The orchestrator's reading, for the planner and the plan grounder to rule, not yet approved scope: the practices that failed today must be enforced by the tools, not remembered. Proposed as acceptance items: (E1) after each landing the fold itself runs the launch dry run on every waiting card that has a review folder and writes the result (card, refusal count, first refusal) into the board status file, so the true state is printed, never recalled; (E2) the refresh of a waiting plan's records is a tool step (plan-prep refresh, route grounder Sonnet-Route-P519), run by the fold, with moved cites done mechanically and only a changed rule list's new findings sent to a grounder; (E3) the launch output prints the push state and the waiting cards' state so a launch is never reported ready without them; (E4) no step of a fold, a refresh or a placement needs a file copied by hand. Measured today: four folds made the gate refuse tasks 519 (43 lines), 521 (48), 485 (32), 132 (21).
<!-- SECTION:NOTES:END -->
