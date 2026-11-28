# task-475 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P475)

Operator question: none.

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its line.
- RR-0550, MD:2844, operator verbatim "a": the exempt list of scripts/analysis/rule-lists.json gains the two generated 127 reports; a small fix card through a lane.
- RR-0552, MD:2854, operator verbatim "A": the card also adds ONE row matching the step scorecard reports (docs/reports/*-assessment.md); nothing else.
- RR-0392, MD:1975, operator verbatim: "I don't think we need any other infastrcuture beyond this.." No new tool, hook, field or rule.
- RR-0367 item 2 (MD:1759-1760) as kept by RR-0514 (MD:2668) and RR-0511 (MD:2654): CRITICAL, HIGH and verified MED are folded; LOW and NIT are folded in a few words or piled.
- RR-0359, MD:1687: nothing is folded before a separate grounder has ruled.
- Spec 08 section 11 (08_agents.md): no unexecuted executable claim; the grounder re-executes every claim in the fold.

## Point 1: plan-error-paths#1 and in#1, the window after the fold
- True and wider than the plan (run 2026-11-28): the loop at check-lane-close.mjs:829 compares the exempt key of the branch table with the board's on any move to a finished status. git diff wf2/board wf2/<branch> -- scripts/analysis/rule-lists.json is empty for wf2/mcweb466, wf2/mcweb468, wf2/dbj335 and wf2/dbj336 today, and shows only the :128 row edit for wf2/mcapp269 (exempt equal). All five are refused at close after the fold until each merges wf2/board. wf2/mcweb468 merged wf2/mcweb466 (76af6776d, old table) and keeps moving; wf2/dbj335 and wf2/dbj336 are 0 commits ahead of the board.
- The refusal is loud (it names the key), so a stalled close is seen at once.
- Answered by step 6 of the plan as folded (git merge wf2/board in each of five worktrees, wf2/mcweb468 directly from the board). That is a plan step, not a new tool; RR-0392 is not touched. Not an operator decision.

## Point 2: plan-error-paths#2, the post-merge assertion
- True on the facts: :829 compares four keys only. The answer needs no new tool: node scripts/analysis/rule-lists.mjs validate (run: ok) and git diff wf2/board -- scripts/analysis/rule-lists.json (run: empty for four lanes, one line at :128 for wf2/mcapp269). Folded in step 6. A tool, hook or field that compares every key would be beyond RR-0550, RR-0552 and RR-0392 and is not added.

## Point 3: rc#1, a clean merge skips pre-commit
- True (ls .husky; git help githooks): pre-commit belongs to git commit and pre-merge-commit to git merge, and .husky has no pre-merge-commit hook. The honest wording (proved at commit by --check and at push by the surface-registry test; a clean merge commit is covered by the station suite on the merge tip) is folded into the two $comment lines and section 2. No hook is added (RR-0392).

## Point 4: rg#1, what the generator check proves
- Render equals census, not that the census is right; no census path is exempt (matcher run). One sentence folded in section 2; the census inputs stay in review.

## Point 5: Addendum A (RR-0552), re-executed because no lens reviewed it
- 49 tracked files match docs/reports/*-assessment.md, all 49 hold "Validation scorecard (generated)"; validateTable returns [] with the row and the two exempt paths; resolveTask on the patched table resolves the lane copies of task-269 and task-466 with unmatched [] and the lists their board copies resolve today; renderPage equals the committed page.
- One miscount corrected by text pairs: the two Files lines name 29 scorecard paths (the same 29 on both), and 20 other assessment reports exist (the plan said 42 and 7); the total 49 stands. The A4 test expectations hold: record, letter S gives eng-all, plan-protocol, inc-S, ms-S; docs/reports/2026-10-20-operator-queue-snapshot.md is refused today with exit 3.

## Point 6: findings an existing ruling answers or that are piled
- plan-error-paths#6 (retry bound and escalation for a failed station run): a new rule beyond RR-0550, RR-0552 and RR-0392; piled, nothing invented.
- plan-error-paths#5, rc#2, rc#3, rg#2: no plan sentence is false; piled with reasons.

## Operator question
None.
Grounded: the rulings above; every claim re-executed on 2026-11-28 (board f83ee61fa, then 8d20c0ef5).
Recommendation: land the card as planned, with the five lanes each merging wf2/board after the fold.
