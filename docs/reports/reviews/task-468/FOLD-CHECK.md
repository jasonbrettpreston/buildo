# Fold check: task-468 plan (PLAN-468-v1 as folded, round 1, re-checked after RR-0551)

Checked by: Cairn-Ground-P468

Basis: ~/Buildo-wt-board, branch wf2/board, head 1efbdd0fe, the uncommitted working copy: the task file modified, the evidence folder docs/reports/reviews/task-468 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, seatLines, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries, findingsIn, ruledLine, milestoneLetter (scripts/analysis/rule-lists.mjs), parseFM. This is the second check. The card differs from the first check by the dated note for RR-0551 (the Notes section and the updated_date line, nothing else) and by seven corrective pairs (FOLD-468B.json) that re-word the places which said the lane is cut only after card 7 folds, so that they read against RR-0551: the lane is cut on card 7's tip wf2/mcweb466 (d51a29508, which holds card 7's pages, `choosePlan` and the /subscribe host rows), and the card still folds after card 7 and re-runs its checks on the folded tip.

(1) PASS. The 75 pairs of FOLD-468.json and the 7 pairs of FOLD-468B.json were checked against the raw file. Every `new` text occurs exactly once. After all `new` texts are removed from the file, no `old` text remains. 0 problems. There is exactly one plan end marker and one `Files:` line.

(2) PASS. The Implementation Plan field holds one round line, "Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/reviews/task-468/GROUNDER-PLAN.md; triage docs/reports/reviews/task-468/TRIAGE-PLAN.md", followed by the 45 outcome lines (14 HIGH, 31 MED). All 46 lines are on the card and equal ROUND-BLOCK.txt. The seven new pairs touch none of them.

(3) PASS. All 64 outcome quotes (58 folded, 6 pile) are present in the card word for word: outcomeErrors in mode plan on the card returns 64 ids and 0 errors. No `folded:` quote lies in a text the seven pairs replace.

(4) PASS. Shasum of the evidence files on disk against the orchestrator's saved copies: GROUNDER-PLAN.md 82193fc37e5b (before the Plan line was appended), TRIAGE-PLAN.md c92dd588ca61, QUESTIONS-RULED.md 57f10bdba74d (each equal). The saved GROUNDER-PLAN.md holds no asterisk. The 9 Ruled lines match the lens files (49 findings). The 3 Seat lines match the seat files (integration d7397c3f0b60, reality-check b423e461a8b3, regression 38f0ae25432e). All 71 ids are ruled, none missing and none extra. The task's references carry GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat reports.

(5) PASS. The folded Files line has 49 entries (6 new paths, 43 tracked) and resolves to 6 lists (surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2) with unmatched [] and no error. RR-0551 changes no path on the line.

(6) PASS. planGateErrors was run in memory for lane BL-MCWEB468 on the card with the seven pairs applied and this folder. With the Plan line below appended to GROUNDER-PLAN.md and this file in place of the earlier FOLD-CHECK.md (whose Plan line, 407778c039d4, no longer matches because the card changed), the only refusal left is that stale Plan line; with this file it is zero: 6 lists, 71 findings.

Verdict: PASS

Plan: task-468 sha256:150a376daaff
