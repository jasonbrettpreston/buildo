Grounder: Plan-Grounder-W4
Lane: mcold588
Checked by: Plan-Grounder-W4
Read: this is check 2. I re-read the card whole (backlog task view task-588 --plain, 602 lines, plan hash 3b15dd5838bf) and docs/reports/reviews/task-588/TRIAGE-PLAN.md (59 lines). I changed nothing and ran no writing command.

1. Triage lines and quotes
- 59 TRIAGE lines, one per CONFIRMED or CONFLICT verdict (plan-compliance-inc-1#4 is REJECTED and has none).
- I tested every folded quote with grep -F against the card text. All 59 sit whole on one line, and in every case that line is the Grounder fold map line starting with the same id. None fits another id.
- Result: pass.

2. Fold texts and design rulings A1 to M2
- Unchanged from check 1, which passed everything except the three defects. The three defects are now fixed as written (my Replace text appears whole, once each):
  - Defect 1 is in the failure block line merge conflict: applies (card line 156). It now reads git merge --abort for a board merge, then git cherry-pick --abort and, if refused, restore the card file and the new review file from HEAD.
  - Defect 2 is in the task-496 section (card line 256). It now reads If the cherry-pick conflicts, or the commit hooks refuse the commit: abort or restore as the merge conflict line says.
  - Defect 3 is in the Description (card line 38). The Status, Labels and the 14-cards Grounded: and Recommendation: sentence is added after (RR-0672).
- One seam to note, not a defect: line 156 still begins on any conflict during a board merge or the cherry-pick the lane runs git merge --abort for a board merge; the sentence reads clearly and every branch is covered.
- Result: pass.

3. New claims not ruled
- None. The two planner notes are ruled in File 2 as N1 and N2. N1 (task-428 note names 385, 400, 403 and 413) is accepted. N2 (cherry-pick with --no-commit, then git commit -C 8594b9d84) is accepted on the condition that the abort wording covers a refused abort, which defects 1 and 2 now do.
- UNVERIFIED by run (write ban): that git commit -C 8594b9d84 passes every hook on the lane branch.

4. Files line
- Unchanged: 22 card paths (the 15 old cards, task-496, task-545, task-385, 403, 413, 405, 428) plus docs/reports/reviews/task-588/. Matches A1, A5, C1 and K1. Result: pass.

5. Acceptance lines
- AC 1 to AC 11 are word for word my J1 to J4. Result: pass.

6. Checklist, traps, operator points
- Traps 1 to 15, the failure block, the checklist and operator points 1 to 5 (Recommended and Default lines) are as ruled. Result: pass.

Defects found: none
Verdict: PASS
Plan: task-588 sha256:3b15dd5838bf
