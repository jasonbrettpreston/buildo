---
id: TASK-542
title: >-
  TOOLS.LANE - mechanical files join the Files line with a logged note, a card
  close starts the fold at once, and evidence records leave the output review
  (moved from task-540 by its size decision; RR-1084)
status: LATER
assignee: []
created_date: '2026-12-11T16:09:00Z'
updated_date: '2026-12-12T18:42:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-541
  - TASK-540
priority: high
type: fix
project: McIncrement
ordinal: 213210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: these are RR-1084 items C, F and the evidence half of D, moved from task-540 so that card fits two review parts (Spec 137 7.1, 137_mcqueue.md:209: "a larger piece is its own card"; RR-0968 words; the size decision is logged once). Yardstick: RR-1083.

What (today-state, then the change):

C. Today:
- scripts/hooks/check-task-files.mjs:69-73 refuses any staged path outside the Files line. The task file, docs/reports/reviews/<task>/ and docs/reports/lanes/ are always allowed (:70).
- Writers are registered in two places: the fold's `generatedSet` (scripts/analysis/backlog-fold.mjs:104-139) and gate J's `GENERATED_DOCS` (scripts/analysis/gates/generated-docs.mjs:38).
- The close reads the launch and current Files together (check-lane-close.mjs:1133-1135). The fold reads Files at launch, tip, disk and head (backlog-fold.mjs:470-475).

C. Change: a lane command joins a mechanical file to its own card's Files line with one dated note. A mechanical file is either of:
- a registered writer's output that the writer's --check reproduces from the staged tree and that differs from HEAD;
- a test under the test roots that names or imports a Files-line path and is listed by no other RUNNING, LATER or WAITS card.

The commit hook's refusal names that command for such a path. Source, CSS, schema, contract and spec paths still stop.

F. Today:
- launchd com.maxbld.board-fold runs `backlog-fold.mjs --next` every 1200 s.
- .husky holds no post-commit hook. The hook lists are install-hooks.mjs:17 and hooks-composition H6 :453.

F. Change:
- A non-merge lane commit that moves its own task to a finished status starts the board's `backlog-fold.mjs --next` at once, detached, with the same refusals.
- It never fires on the board branch, and sits behind one exported switch.
- The launchd job stays the fallback.

D (exempt half). Today the exempt list (scripts/analysis/rule-lists.json:264) does not hold docs/reports/red-evidence/**. The red-green Validation label of the grounder is the existing check.

D (exempt half). Change:
- One exempt glob, with a $comment line naming its proving check (presence kind, never "byte for byte").
- The rule-lists-table count goes 18 to 19 (src/tests/backlog/rule-lists-table.logic.test.ts:206).
- The task-516 board-copy step (the orchestrator copies the two hunks to the board while no lane is between review inputs and close; every live lane merges that commit before its close).

Ruling: RR-1084 (:5882) "1-4 yes"; RR-1085 (:5887). The move is task-540's size decision, PLAN-540-v2 section 1 and section 9.

Order: after task-541 in the tooling lane. It changes the exempt key, so it folds only when no lane is in the review-to-close window.

Files: scripts/hooks/check-task-files.mjs, scripts/analysis/backlog-join.mjs, scripts/analysis/backlog-fold.mjs, .husky/post-commit, scripts/hooks/install-hooks.mjs, scripts/analysis/rule-lists.json, docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/backlog-join.logic.test.ts, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/hooks-composition.infra.test.ts

Text: planner Opus-Plan-540 (read-only), from its PLAN-540-v2 hand-back (~/Buildo-scratch/lanes-20261211/plan540/PLAN-540-v2-handback.txt); its text, not a ruling. The plan is made and reviewed before any lane.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (C) A staged generated output that its registered writer's --check reproduces, or a test naming a Files-line file that no other open card lists, joins the card's Files line through the lane command with one dated note. A staged source, CSS, schema, contract or spec path is still refused by check-task-files.mjs, whose refusal names the command for a joinable path. A test covers both.
- [ ] #2 (F) A lane's closing commit starts one board fold run (--next) without waiting for the launchd timer, with the same refusals. It does not fire on the board branch or on a merge commit. With the switch off, the 1200 s job still works. The new hook is in both hook lists.
- [ ] #3 (D exempt) docs/reports/red-evidence/** is out of the --review-diff output. Its $comment line names its proving check. The exempt count pin moves 18 to 19. The board copy lands before this card's close.
- [ ] #4 Nothing is added that the card does not name.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12, item to join this card (RR-1133, operator, verbatim: "allow"): a light card may change the landing page words. Take scripts/surfaces/**/web_landing.content.json off light.not in scripts/analysis/rule-lists.json and move it in test T1b of rule-lists-table.logic.test.ts from the refused list back to the admitted list. The file also holds the sign-in label (nav.sign_in) and the plan price text (plans.price): the plan grounder rules whether the words guard needs those keys or whether the final reviewer carries them. Other items for this card from the task-541 and task-547 runs: tests leave temp folders in the system temp folder (the disk filled, RR-1124); the save tool refuses a review file once a fix removes the quoted line; the single reviewer cannot read plan records; the readers list prints one line per fixture file; the outcomes option of the close check reads every quote at HEAD in the single form while the close reads a fixed id at the Reviewed commit; the reviewer prompt does not tell the reviewer that its name must not contain the lane name or that the Dropped section holds only path:line lines.
<!-- SECTION:NOTES:END -->
