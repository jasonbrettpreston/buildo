# Fold check: task-468 plan (PLAN-468-v1 as folded, round 1)

Checked by: Cairn-Ground-P468

Basis: ~/Buildo-wt-board, branch wf2/board, head 1efbdd0fe, the uncommitted working copy: the task file modified, the evidence folder docs/reports/reviews/task-468 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, seatLines, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries, filesText, findingsIn, ruledLine, milestoneLetter (scripts/analysis/rule-lists.mjs), parseFM (backlog-lib.mjs). The gate was fed the working-copy files in place of the board-head reads that backlog-lane.mjs uses.

(1) PASS. The card as it stands on disk now. The 75 pairs of FOLD-468.json (read from the orchestrator's copy in the pg folder) were checked against the raw file. Every `new` text occurs exactly once. After all 75 `new` texts are removed from the file, no `old` text remains. 0 problems. There is exactly one plan end marker and one `Files:` line.

(2) PASS. The Implementation Plan field holds one round line, "Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/reviews/task-468/GROUNDER-PLAN.md; triage docs/reports/reviews/task-468/TRIAGE-PLAN.md", followed by the 45 outcome lines (14 HIGH, 31 MED). All 46 lines are on the card, equal ROUND-BLOCK.txt (46 lines, none missing, none extra), and equal the block outcomeErrors requires of the card.

(3) PASS. All 64 outcome quotes (58 folded, 6 pile) are accepted: outcomeErrors in mode plan on the card as it is now returns 64 ids and 0 errors. Every folded quote is present word for word in the card; the six piles carry a reason of 30+ characters.

(4) PASS. Shasum of the evidence files on disk against the orchestrator's saved copies in the pg folder: GROUNDER-PLAN.md 82193fc37e5b, TRIAGE-PLAN.md c92dd588ca61, QUESTIONS-RULED.md 57f10bdba74d (each equal). The saved GROUNDER-PLAN.md holds no asterisk. The 9 Ruled lines match the lens files (49 findings). The 3 Seat lines match the seat files (integration d7397c3f0b60, reality-check b423e461a8b3, regression 38f0ae25432e). The folder holds context-r1.md, FINDINGS-PLAN.md, the three seat files and the 9 lens outputs with their inputs. All 71 ids are ruled, none missing and none extra. The task's references carry GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat reports.

(5) PASS. The folded Files line has 49 entries (6 are new paths with nothing tracked yet: prereg-MF-52-2.json, maxbld-account.ts, the (static)/account folder, web-account.logic.test.ts, maxbld-account-actions.infra.test.ts, maxbld-account.security.test.ts; the other 43 are tracked). It resolves to 6 lists (surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2) with unmatched [] and no error.

(6) PASS. planGateErrors was run in memory for lane BL-MCWEB468 on the current task file and this folder. As on disk it returned two refusals, as expected before this file is written: GROUNDER-PLAN.md lacks its last Plan line, and FOLD-CHECK.md is missing. With the Plan line below appended to GROUNDER-PLAN.md and this file added, it returned zero errors: 6 lists, 71 findings. The Plan hash is the planHash of the card as it now stands, with the round block and references already on it.

Verdict: PASS

Plan: task-468 sha256:407778c039d4
