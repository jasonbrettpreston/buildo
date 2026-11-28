# Fold check: task-467 plan (PLAN-467-v2 as folded, round 1)

Checked by: Cairn-Ground-P467

Basis: ~/Buildo-wt-board, branch wf2/board, head 00ab2a065 (the board has moved since the ruling; everything below was re-run on this head), the working copy: the task file as `plan-prep post` left it, and docs/reports/reviews/task-467 on disk. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries and milestoneLetter (scripts/analysis/rule-lists.mjs).

(1) PASS. The 61 pairs of FOLD-467.json were checked against the raw file as it is on disk now. Every `new` text occurs exactly once. After all `new` texts are removed from the file, no `old` text remains. 0 problems. There is exactly one plan end marker.

(2) PASS. Both `Files:` lines (description and plan) equal FILES-LINE.txt, character for character (2 lines, 22 entries).

(3) PASS. The Implementation Plan field holds the round line, "Plan review round 1: 69 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-467/GROUNDER-PLAN.md; triage docs/reports/reviews/task-467/TRIAGE-PLAN.md". The 52 outcome lines (8 HIGH, 44 MED) follow it. All 53 lines of ROUND-BLOCK.txt are on the card, in order, from card line 297.

(4) PASS. All 69 folded quotes of TRIAGE-PLAN.md are present in the card word for word. outcomeErrors in mode plan on the card (run inside planGateErrors) returns 91 ids and 0 errors.

(5) PASS. Shasum of the evidence files on disk against what I produced: GROUNDER-PLAN.md f7a8a0dc73ab (before the Plan line), TRIAGE-PLAN.md 6298dfb9cf27, QUESTIONS-RULED.md 07bcf0350a53. The 11 Ruled lines match the lens files (65 findings). The 3 Seat lines match the seat files on disk (integration 68319ee8751f, reality-check d5deeb8f6024, regression 0b321d9655dc). All 91 ids are ruled, none missing and none extra.

(6) PASS. The Files line has 22 entries (5 folders). The resolver, run on the board as it is now (head 00ab2a065, table with the step-scorecards row and the new exempt paths), gives the 8 lists mobile-90, mobile-98, mobile-99, surface-136, eng-all, plan-protocol, inc-1-2 and ms-1-2, with exempt [] and unmatched [].

(7) PASS. planGateErrors was run in memory for lane BL-MCAPP467 on the card as it is now. The Plan line below was appended to GROUNDER-PLAN.md and this file was in place; the five references are on the card. Result: 8 lists, 91 findings, 0 errors. That covers the references, the seats, the round block and the outcomes.

Verdict: PASS

Plan: task-467 sha256:330dcabacb26
