# Fold check: task-475 plan (PLAN-475-v1 with ADDENDUM A as folded, round 1 with FOLD-475.json)

Checked by: Cairn-Ground-P475

Basis: ~/Buildo-wt-board, branch wf2/board, head 8d20c0ef5, the uncommitted working copy: the task file modified (the fold and the round block), the evidence folder docs/reports/reviews/task-475 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash, planGateErrors and outcomeErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, findingsIn (scripts/analysis/rule-lists.mjs).

(1) PASS. The card as it stands.
- All 19 new texts of the fold are present exactly once on disk, and none of the 19 replaced old texts remains outside its own new text.
- Every `folded:"..."` quote of TRIAGE-PLAN.md (12 of 12) is present in the card word for word (whitespace squashed).
- There are exactly two `Files:` lines, identical, and neither was touched.
- There is exactly one plan end marker.

(2) PASS. The round block on the card is the one round line "Plan review round 1: 12 folded, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/reviews/task-475/GROUNDER-PLAN.md; triage docs/reports/reviews/task-475/TRIAGE-PLAN.md" and the 5 MED outcome lines (plan-error-paths#1, plan-error-paths#2, in#1, rc#1, rg#1). All 6 lines are on the card. They equal the block outcomeErrors (mode plan) produces: 17 ids, no other error. There is one round line only.

(3) PASS. The evidence folder.
- GROUNDER-PLAN.md and TRIAGE-PLAN.md on disk are byte-equal to what the grounder returned (sha256 44752adb34ed and ec95179caefb). QUESTIONS-RULED.md is present.
- Ruled: plan-error-paths.txt sha256:d8933e54849f findings:6 matches the file.
- The Seat lines match the files on disk: integration 102c482cd136, reality-check b2d997a58069, regression e5de29068e33.
- The task's references hold GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files (5 added by post).

(4) PASS. The Files line resolves with `resolve --type fix --letter S` to six lists (agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-S, ms-S), with `exempt` [] and `unmatched` []. Type fix takes the lean branch, so no compliance outputs are owed; plan-error-paths.txt is the one plan lens output.

(5) PASS. planGateErrors was run in memory for lane BL-MCFIX475 on the current task file, this folder, GROUNDER-PLAN.md plus the Plan line appended as its last line, and a FOLD-CHECK of this form. It returned zero errors: 6 lists, 17 findings. The Plan hash is the planHash of the card as it now stands.

Verdict: PASS

Plan: task-475 sha256:5061e2066ecd
