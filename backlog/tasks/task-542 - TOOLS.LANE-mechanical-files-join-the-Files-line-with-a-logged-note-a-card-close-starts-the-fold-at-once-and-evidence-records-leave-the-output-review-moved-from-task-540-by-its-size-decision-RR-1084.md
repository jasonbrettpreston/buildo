---
id: TASK-542
title: >-
  TOOLS.LANE - mechanical files join the Files line with a logged note, a card
  close starts the fold at once, and evidence records leave the output review
  (moved from task-540 by its size decision; RR-1084)
status: LATER
assignee: []
created_date: '2026-12-11T16:09:00Z'
updated_date: '2026-12-21T14:22:00Z'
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

Dated note 2026-12-21 (orchestrator; RR-1018; RR-1236, operator, verbatim: "1. good 2. we need to add to a future task - not a whole card - unless we can take the light path and just update it 3. Investigate - ground and resolve 4. Let's not make it stale - but like the spec update - add to future task to make these small changes"; audit Sonnet-Protocol-Audit of 2026-12-21, read-only, nothing run): added to this card's scope, a Spec 137 text catch-up of fifteen small texts, no new Files path (Spec 137 and Spec 08 are on the Files line). They write into the protocol the process rulings of 2026-12-17 to 2026-12-21 that Spec 137 does not hold (RR-1199, RR-1220, RR-1221, RR-1226, RR-1229, RR-1194 item 2, RR-1234, RR-1235, the Files-line route form of RR-0570) and the refusals task-138 and task-554 met with no text beforehand. Timing, so no waiting plan goes stale: texts 1, 2, 3, 14 and 15 edit section 7.6, whose hash the plans pin (Known traps line); they land only after task-555 plan review has run and before the plan of task-556 is written, or after task-556 launches; the other ten may land at any time. A reading of the orchestrator is marked as such in each text and is not a ruling. The planner of this card re-reads each cited line at its head and checks whether a test caps the dated notes of Spec 08 and Spec 137 (the audit found none). The texts, each with its place:
1. (137 §7.6 trap 3, replace its tail after the cite-parse pointer) An FE id has its own pattern (cite-parse.mjs:31): a commit that adds a Spec 135 row never names that row in its message, because the gate reads the parent register and refuses cite-not-in-rules for an id the parent lacks (cite-arms.mjs:160-169, gate.mjs:268-276); describe the row in words, leave the id out of the message only, and keep it in the row, its dated notes, the Next free id line and the handbook; dry-run the message with node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file> with the commit staged; the operator allowed the words form for task-554 (RR-1234) and task-555 (RR-1235); for later cards the form rests on RR-1236 item 3 as the orchestrator reads it (Investigate - ground and resolve), the grounded result being that rows first is not safe (task-484 card, the dry run of four shapes; register-locks-resolve.infra.test.ts:74-79).
2. (137 §7.6 trap 7, drop the (one card) marker and append) The plan also names every test that loops over a generated table (a loop that plants each record field on each type) and every lock keyed on a proxy (a scenario with no slash read as best-of, a position in an array read as an option), says what the new rows look like to it, and never writes not changed for a file of either kind without that reading; grep and plan-readers.mjs cannot see them (task-554 C1 and C3, task-138 C2 to C4, ROUTE-RULING files).
3. (137 §7.6 trap 11, replace) A record a tool writes (a loop round, GROUNDER-PLAN-2.md, GROUNDER-2.md, FOLD-CHECK-2.md, FIX-CHECK-2.md) is written once, last; a re-issue takes the next number and the checks read the highest; backlog task edit --plan replaces the whole plan field and the Plan review round block with it, so edit a posted plan with --append-plan or copy the round lines back, or plan-prep review --new-round refuses (rule-lists.mjs:1113).
4. (137 §7.1 after the --max-chars sentence) A plan lens call over 120000 characters is refused at call time, after the inputs are made, and --dry-run does not measure it; measure the context file before the first run and, when over, run plan-prep review --max-chars N --ruling RR-0710 at once (ceiling 200000, RR-0716); the orchestrator logs the raise (RR-0710 reading: of course - that is part of the protocol - no need to ask).
5. (137 §7.1 after the ids note) Check each claimed id before plan-prep commit: cat ~/Buildo-scratch/ids/<folder>/owner must name the lane as a whole token or give this card as its first task id (planIdErrors); the refusal otherwise arrives after the review round.
6. (137 §7.2 after FIX-CHECK) A FIX-CHECK.md has one Fixed line for every non-test path changed after the round-1 commit, with the sha of the newest commit that touches it, one for every non-test covered path a named Fixed sha changes, and one for every test file deleted after it; save-report --dry-run checks only the form and the quotes, the coverage is checked at the close (check-lane-close.mjs:755-790); list the fix commit paths with git show --stat first.
7. (137 §7.2 after FOLD-CHECK-2.md) Checked by may not contain, or be contained in, the lane name or an assignee name; the Verdict is PASS and nothing else; the last Plan line is the hash of the card as it stands when the file is saved, so any card edit after the check needs a new FOLD-CHECK-2.md (check-lane-close.mjs:1115-1123).
8. (137 §1 Rule 3 bullet, end) A commit that stages the card file of another task carries a Task: trailer for each such card, one line each, or stages it alone (check-backlog-task.mjs:30, task-493 D14).
9. (137 §7.5, end) The push station refuses a worktree that is not clean and a HEAD with no pass file (station.sh:23 and :108); the pass belongs to the HEAD sha, so any commit after the pass, a card edit, a queue row or a fold, voids it; commit every card and queue edit first and run the station last; station.sh status shows whether HEAD has a pass.
10. (137 §7.1, standing, RR-1229 words kept) Once a card plan review is done, no other card plan work starts before that card is built, closed and folded (operator, RR-1229: the practice is if the review is done then we dont want to move to another cards because then we need to re do the plan work).
11. (137 §7.1, stops) A stop on a reviewed plan (a size overrun, a test off the Files line, a lock the plan did not name) is ruled by a separate route grounder, logged by the orchestrator, and told to the operator, who is not asked (operator, RR-1229: stop asking - just move forward and if there is an issue let me know; RR-1199); marked as the orchestrator reading, not his words, until he confirms it; the Files-line form is that of commit 29b5ba5cb (RR-0570), and plan-prep review --dry-run is run on the plan before the first round.
12. (137 §7.1) A card whose planner estimate is over the review ceiling is split at once into cards of the same scope, nothing cut, built back to back, the second registered by the card tool with a dated note quoting RR-1226 (operator: great! splitting it is fine.. but you should just do it now).
13. (137 §7.1) A second lane may start once its plan is reviewed, only if it takes no planner, seat, grounder or board time the first card needs (operator, RR-1194: as long as it doesnt slow down TASK 132); the two lanes never run side by side (orchestrator reading).
14. (137 §7.6 intro) The traps and the failure-path block are the checklist of RR-1221; no task is dropped to lower risk (operator, RR-1221: all the tasks need to be done).
15. (137 §7.6, one new trap, number 15) A card that adds a Spec 135 row says in the plan whether the lock is a new or an existing file, that a RULED row needs a tracked lock (register-locks-resolve.infra.test.ts:74), that an OWED lock must sit under src/tests/surfaces and not exist yet (:78-79), and that the row, its Next free id and the regenerated handbook land in the work commit with red evidence; commit 0 stays the prereg, the card and the panel record.
<!-- SECTION:NOTES:END -->
