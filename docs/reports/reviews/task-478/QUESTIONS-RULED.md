# task-478 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P478)

Operator question: one, carried to the operator and not yet answered (integration#2, below). Everything else is ruled here.

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its line.
- RR-0565, MD:2920-2923, operator verbatim: "Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted". The card is (a) a pure status move of an already finished card is not re-closed and (b) a refused board commit names the refusing task. Nothing else, no new tool, no new file on the Files line unless the operator says so.
- RR-0558, MD:2887, operator verbatim: "let's try to limit scope creep in the future - we just want to get this working first".
- RR-0392, MD:1975, operator verbatim: no other infrastructure beyond this. No new tool, hook, field or rule.
- RR-0367 item 2 (MD:1759-1760) as kept by RR-0514 (MD:2668) and RR-0511 (MD:2654): CRITICAL, HIGH and verified MED are folded; LOW and NIT are folded in a few words or piled.
- RR-0359, MD:1687: nothing is folded before a separate grounder has ruled.
- Spec 08 section 11 (08_agents.md): no unexecuted executable claim; the grounder re-executes every claim in the fold.
- The standing test for this card: it LOOSENS a gate, so a fold that keeps the loosening exactly as narrow as the card needs (a condition on the one new line, a stricter comparison inside the one new function, tests that lock them) is the minimum, not scope creep.

## Point 1: plan-error-paths#1 and regression#1, a fix after the review hidden behind a pure DONE (ruled alike, HIGH)
- True and run. A lane closes BUILT in full, commits code while the card stays BUILT (the equal-status skip at check-lane-close.mjs:814 checks nothing, and check-backlog-task.mjs takes the trailer of any task), then sets a pure DONE: before this card that DONE re-ran the full close and :613-617 refused the fix after review; after the plan as written it was skipped. That makes the card's own clause "a fix after a review still voids the round" false on a lane branch.
- The smallest closing is one condition on the one new line: boardRef set and git merge-base --is-ancestor HEAD boardRef exits 0. Run: the board worktree HEAD is refs/heads/wf2/board (exit 0); the tip of wf2/board-move, 2 ahead, exits 1. In a lane worktree with unfolded commits it keeps the full close; in the board job HEAD is the board ref; in a fold merge on the board HEAD is the board ref and the merge stages non-backlog paths anyway; with no board ref it fails closed. The lens remedy (gate on the board job message) is not used: a lane can write that message and the header comment says the message does not avoid the check (ATTACK 2b).
- The path-history alternative the plan rejected is half wrong (124 code paths since the folding commit of task-466, 75 for task-468, 0 for task-269, run at d98c76fe5), so ancestry is used and the plan sentence is corrected. The :814 hole on the board itself is not touched (RR-0565). Folded in the line, the comment clause, a section 3 bullet, section 5 and T12(a).

## Point 2: regression#2, where the notes block sits
- True and run: the plain rule removes a notes block wherever it is, so a pure DONE could put a block carrying Review round lines inside the Final Summary markers (the close reads those markers, check-lane-close.mjs:289-290) and the bodies still compare equal (true at 5 of 5 positions). Needed so the skip cannot hide a Final Summary change.
- Smallest form: inside the same function, the BEGIN and END comment markers of sections before the block must be equal in number, so the block lies between two sections. Run: false inside the Final Summary, the Description and the plan; true after the Final Summary and before it (harmless, no section text changes); true on the real task-269, task-466 and task-468 with a simulated DONE edit. A placeholder with position matching is not needed. Folded in condition 6 and T4.

## Point 3: reality-check#3, a prefix check for the notes text
- Not needed. The full close reads no notes text, only whether a notes block exists (check-lane-close.mjs:525 and :689), and the card says the Implementation Notes section may differ. One sentence says the notes content is free. No prefix check, no extra test.

## Point 4: plan-error-paths#3, a refusal counter
- Rejected. The 600 s retry with the edits left in the tree is the stated design of the job (board-commit.zsh:4). A counter and per-file isolation are a new rule beyond RR-0565 and RR-0558. The pure DONE edits this card lets through no longer stay refused.

## Point 5: findings piled
- plan-error-paths#2 (LOW, lowered from MED: the rc is on the line above in the log), #5 (a stderr line on every skip is a new output), #6 (DONE to BUILT is allowed on purpose, T3), regression#3 (covered by the ancestry condition). Each has a reason in TRIAGE-PLAN.md.

## Point 6: one defect found beyond the 19 ids (folded under regression#5 and regression#1)
- The planned T1 to T4 and T7 would fail at their green run: scenario() writes GROUNDER.md into the lane directory, lens-input writes the in- files there and the scenario ends with git add -A, so the staged set is not backlog only; and afterFold puts HEAD ahead of the board ref. The plan now sets the HEAD copy by laneWork with folded true and un-stages docs/reports/lanes with afterStage. True by reading src/tests/backlog/check-lane-close.logic.test.ts:164-171 and scripts/analysis/rule-lists.mjs:851; not run (no test runner).

## Operator question (integration#2)
The card says a refused board commit is named "where the board status is read". After this card the refusing task and reason are written to the WARN line of .board/board-commit.log. BOARD-STATUS-6421.txt, which is what you and the orchestrator read, is written by scripts/board/board-ff.zsh (line 12) and would still say only "WARN uncommitted backlog/ changes; merge skipped". Do you want scripts/board/board-ff.zsh (a one-line change, so the status file also carries the last refusal) and one board-jobs test added to this card, or do you accept the log as the place the reason is read?
- Recommendation: add it. The card's own words name the status file, and the two hours of silence were silence on that file.
- Answer yes costs: board-ff.zsh joins the Files line (the Description and the plan), one changed line in board-ff.zsh and one test in board-jobs.logic.test.ts; it resolves to the same rule lists (run: unmatched []).
- Answer no costs: nothing more is built (RR-0558); the next refusal is still silent on the status file and must be found by reading the log.
- Launch: the lane launches on the log-only plan; the plan text states part (b) is met for the log only. No decision record is needed or claimed: the question is carried, not ruled. His answer, when it comes, is recorded as a decision and applied as a card change on the board.
Grounded: the rulings above; every claim re-executed on 2026-11-29 (board d98c76fe5).
Recommendation: land the card with the folds of FOLD.json; put the one question to the operator now.
