# Fold check: task-477 plan (PLAN-477-v1, round 1 with FOLD.json)

Checked by: Cairn-Ground-P477

Basis: ~/Buildo-wt-board, branch wf2/board, head b1c4e4494, the uncommitted working copy: GROUNDER-PLAN.md, TRIAGE-PLAN.md and QUESTIONS-RULED.md of docs/reports/reviews/task-477 on disk and not yet committed. Read-only. Everything ran in memory with node and the board's own functions: planHash, planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, milestoneLetter (scripts/analysis/rule-lists.mjs).

(1) PASS. The card as it stands.
- All 12 new texts of the fold are present exactly once on the card, and none of the 12 replaced old texts remains.
- There are exactly two Files: lines (Description and the plan), and neither was touched.
- There is exactly one plan end marker.

(2) PASS. The round block on the card: the round line "Plan review round 1: 11 folded, 0 task, 0 ruling, 0 wontfix, 1 pile" and the two MED outcome lines (plan-error-paths#1, regression#1) are each on the card once and equal ROUND-BLOCK.txt.

(3) PASS. The evidence folder.
- GROUNDER-PLAN.md on disk differs from the grounder's file only by the appended last line Plan: task-477 sha256:7a5a776504f1; TRIAGE-PLAN.md (a86857d630d5) and QUESTIONS-RULED.md (bfcd440381c0) are byte-equal.
- Ruled: plan-error-paths.txt sha256:ef98f4d42c12 findings:6 matches the file; the three Seat lines match the seat files on disk.
- The task's references hold GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files.

(4) PASS. planHash of the task file is 7a5a776504f1, equal to the Plan line of GROUNDER-PLAN.md.

(5) PASS. planGateErrors was run in memory for lane BL-MCFIX477 on the card as it is, the folder as it is on disk, and a FOLD-CHECK.md of this form. Result: 0 errors, 6 lists, 17 findings, Plan: task-477 sha256:7a5a776504f1.

Verdict: PASS

Plan: task-477 sha256:7a5a776504f1
