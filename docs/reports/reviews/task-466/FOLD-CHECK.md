# Fold check: task-466 plan (PLAN-466-v1 as folded, round 1)

Checked by: Cairn-Ground-P466

Basis: ~/Buildo-wt-board, branch wf2/board, head 5e52638d8, the uncommitted working copy: the task file modified, the evidence folder docs/reports/reviews/task-466 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, seatLines, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries, findingsIn (scripts/analysis/rule-lists.mjs).

(1) PASS. The card as it stands on disk now. The 46 pairs of FOLD-466.json (read from the orchestrator's copy in the pg folder) were checked against the raw file. Every `new` text occurs exactly once. After all 46 `new` texts are removed from the file, no `old` text remains. Some old texts (for example "Red: no check." and "One read; no Stripe call on any page.") are still present inside their own new text, as designed. 0 problems. There is exactly one plan end marker and one `Files:` line.

(2) PASS. The Implementation Plan field holds one round line, "Plan review round 1: 64 folded, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/reviews/task-466/GROUNDER-PLAN.md; triage docs/reports/reviews/task-466/TRIAGE-PLAN.md", followed by the 49 outcome lines (7 HIGH, 42 MED). All 50 lines are on the card, equal ROUND-BLOCK.txt, and equal the block outcomeErrors produces from TRIAGE-PLAN.md.

(3) PASS. All 68 outcome quotes (64 folded, 4 pile; the one CONFLICT, rc#1, included) are present in the card word for word: outcomeErrors in mode plan on the card as it is now returns 68 ids and 0 errors.

(4) PASS. Shasum of the evidence files on disk against the orchestrator's saved copies: GROUNDER-PLAN.md 6f3149d6ed51, TRIAGE-PLAN.md 5f9becbb33ec, QUESTIONS-RULED.md 28b59b746009 (each equal). The saved GROUNDER-PLAN.md holds no asterisk. The 9 Ruled lines match the lens files (60 findings). The 3 Seat lines match the seat files (integration 14197fcc7a1a, reality-check e7f17128c4cc, regression 3f7df62996db). The folder holds context-r1.md, FINDINGS-PLAN.md, the three seat files and the 9 lens outputs with their inputs. All 80 ids are ruled, none missing and none extra.

(5) PASS. The folded Files line has 61 entries. It resolves to 6 lists (surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2) with unmatched [] and no error. The new entries (the registry doc, contract-binding, consumer-registry, subscribe.security test) resolve.

(6) PASS. planGateErrors was run in memory for lane BL-MCWEB466 on the current task file, this folder, GROUNDER-PLAN.md with the Plan line below appended as its last line, and a FOLD-CHECK of this form. It returned zero errors: 6 lists, 80 findings. The Plan hash is the planHash of the card as it now stands, with the round block and references already on it.

Verdict: PASS

Plan: task-466 sha256:bfd594cc6e9a
