# Fold check: task-269 plan (PLAN-269-v6 as folded, round 1 and round 1b)

Checked by: Cairn-Ground-P269

Basis: ~/Buildo-wt-board, branch wf2/board, head 5e052b473, the uncommitted working copy: the task file modified, the evidence folder docs/reports/reviews/task-269 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, milestoneLetter.

(1) PASS. The card as it stands. The Implementation Plan is PLAN-269-v6 (planner Cairn-Plan-269f), written on top of the 21 folds of FOLD-269.json. The one pair of FOLD-269-r1b.json is applied: the old text "is not a computed whole number of at least 2" occurs 0 times, the new text "a computed whole number greater than zero (a bare zero is" once. There is exactly one plan end marker and one `Files:` line.

(2) PASS. The round block on the card is one round line, "Plan review round 1: 88 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-269/GROUNDER-PLAN.md; triage docs/reports/reviews/task-269/TRIAGE-PLAN.md", followed by the 63 outcome lines (1 CRITICAL, 8 HIGH, 54 MED). All 64 lines equal ROUND-BLOCK.txt and what the gate computes from TRIAGE-PLAN.md.

(3) PASS. All 91 outcome quotes (88 folded, 3 pile; the 3 CONFLICT ids included) are present in the card word for word: outcomeErrors in mode plan returns 91 ids and 0 errors. The 14 quotes that waited for the six v6 sentences (V6-1 to V6-6) are all present in v6.

(4) PASS. The evidence folder: context-r1.md, FINDINGS-PLAN.md, GROUNDER-PLAN.md, TRIAGE-PLAN.md, QUESTIONS-RULED.md, the three seat files and the 15 lens outputs with their inputs. The 15 Ruled lines and the 3 Seat lines match the files on disk (seats f02d6fc3d4aa, 9e67544dc32c, e6506271bdf3). The task's references hold GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files (5 added by plan-prep post).

(5) PASS. The Files line resolves to 11 lists (step-132, eng-all, surface-136, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2) with no unmatched entry; files-line-check says "no stop".

(6) PASS. planGateErrors was run in memory for lane BL-MCAPP269 on the current task file, this folder, GROUNDER-PLAN.md with the Plan line below appended as its last line, and a FOLD-CHECK of this form. It returned zero errors: 11 lists, 130 findings. The gate does not read the header sentence of GROUNDER-PLAN.md that says the round does not close; it is stale after v6 and is superseded by QUESTIONS-RULED.md "Round 1b", which records Q1 and Q2 as ruled by RR-0542, the source C as confirmed by RR-0543, and the one correction R1b-1. The Plan hash is the planHash of the card as it now stands.

Verdict: PASS

Plan: task-269 sha256:2a751129c74a
