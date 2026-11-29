# Fold check: task-478 plan (PLAN-478-v1, round 1 with FOLD.json)

Checked by: Cairn-Ground-P478

Basis: ~/Buildo-wt-board, branch wf2/board, the uncommitted working copy: the task file with the fold applied and the round block added, and GROUNDER-PLAN.md, TRIAGE-PLAN.md and QUESTIONS-RULED.md of docs/reports/reviews/task-478 on disk and not yet committed. Read-only. Everything ran in memory with node and the board's own functions: planHash, planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, milestoneLetter (scripts/analysis/rule-lists.mjs).

(1) PASS. The card as it stands.
- All 29 new texts of the fold are present exactly once on the card, and none of the 29 replaced old texts remains.
- There are exactly two Files: lines (Description and plan), equal to HEAD's; the Files line was not touched.
- There is exactly one plan end marker.

(2) PASS. The round block on the card: the round line "Plan review round 1: 14 folded, 0 task, 0 ruling, 0 wontfix, 4 pile" and the seven CRITICAL, HIGH and MED outcome lines are each on the card once and equal ROUND-BLOCK.txt (8 lines).

(3) PASS. The evidence folder.
- GROUNDER-PLAN.md on disk differs from the launch copy only by the appended last line Plan: task-478 sha256:d18072fb6e07; TRIAGE-PLAN.md and QUESTIONS-RULED.md are byte-equal.
- Ruled: plan-error-paths.txt sha256:f8e3e148f14f findings:6 and the three Seat lines match the files on disk (read by planGateErrors from the working copy).
- The task's references hold GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files (5).

(4) PASS. planHash of the task file is d18072fb6e07, equal to the Plan line of GROUNDER-PLAN.md.

(5) PASS. planGateErrors was run in memory for lane BL-MCFIX478 on the card as it is, the folder as it is on disk, and a FOLD-CHECK.md of this form. Result: 0 errors, 6 lists, 19 findings, Plan: task-478 sha256:d18072fb6e07.

Verdict: PASS

Plan: task-478 sha256:d18072fb6e07
