# Fold check: task-474 plan (PLAN-474-v1 as folded, round 1)

Checked by: Cairn-Ground-P474

Basis: ~/Buildo-wt-board, branch wf2/board, head e3c193391, the working copy: the task file as `plan-prep post` left it, and docs/reports/reviews/task-474 on disk. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, seatLines, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries, findingsIn, ruledLine and milestoneLetter (scripts/analysis/rule-lists.mjs). Card 7 was read on wf2/mcweb466 (d51a29508) and card 8 on wf2/mcweb468 (054f6dc85).

(1) PASS. The 91 pairs of FOLD-474.json were checked against the raw file as it is on disk now. Every `new` text occurs exactly once. After all `new` texts are removed from the file, no `old` text remains. 0 problems. There is exactly one plan end marker.

(2) PASS. Both `Files:` lines (description and plan) equal FILES-LINE.txt, character for character.

(3) PASS. The Implementation Plan field holds the round line, "Plan review round 1: 98 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-474/GROUNDER-PLAN.md; triage docs/reports/reviews/task-474/TRIAGE-PLAN.md". The 78 outcome lines (20 HIGH, 58 MED) follow it. All 79 lines of ROUND-BLOCK.txt are on the card.

(4) PASS. All 98 folded quotes of TRIAGE-PLAN.md are present in the card word for word. outcomeErrors in mode plan on the card returns 100 ids and 0 errors.

(5) PASS. Shasum of the evidence files on disk against what I produced: GROUNDER-PLAN.md 4633aebb7a72 (before the Plan line), TRIAGE-PLAN.md 47a516a82389, QUESTIONS-RULED.md a266a3b75d37. The 13 Ruled lines match the lens files (84 findings). The 3 Seat lines match the seat files on disk (integration 643264ccabae, reality-check f4271cc18906, regression a471e0924353). All 111 ids are ruled, none missing and none extra. The one asterisk in GROUNDER-PLAN.md is the `**` of "parcel-tool/**" in the reason of plan-compliance-inc-1-2#3. parseVerdicts strips asterisks from a verdict line before it reads it, so the gate is unaffected. It is not a defect.

(6) PASS. The Files line has 64 entries (5 folders). The resolver gives the 9 lists eng-all, surface-136, step-132, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2 and ms-1-2, with unmatched [].

(7) PASS. planGateErrors was run in memory for lane BL-MCWEB474 on the card as it is now. The Plan line below was appended to GROUNDER-PLAN.md and this file was in place. Result: 9 lists, 111 findings, 0 errors. That covers the references, the seats, the round block and the outcomes.

Verdict: PASS


## Fold check, refresh 2026-11-29 (Cairn-Ground-P474b)

Checked by: Cairn-Ground-P474b

Basis: ~/Buildo-wt-board, branch wf2/board, the working copy; read-only; everything ran in memory with node and the board's own functions (planGateErrors and planHash of scripts/hooks/check-lane-close.mjs, readItems, readTable, resolveTask, milestoneLetter), fed the way scripts/analysis/backlog-lane.mjs feeds them (lane BL-MCWEB474), the folder read from disk.

(1) PASS. The 21 verdict lines of GROUNDER-ADD.md (corrected quotes) are present word for word in GROUNDER-PLAN.md after the merge. Ten ids changed their quote and path:line only, because the gate refuses a quote equal to another id's quote, a quote with a backtick on its line, and a quote of under 20 characters: plan-compliance-surface-136#1, #4; plan-compliance-mobile-99-p1#1, #2, #5; plan-compliance-mobile-99-p2#2, #3, #4, #5, #6.
(2) PASS. The three Ruled lines (fd9200d6ad1d findings:8, d48965771826 findings:7, 6eca13a53fe3 findings:6) and the other ten match the lens files on disk; 114 findings ruled (111 in round 1, less the 18 old ids of the three re-made files, plus the 21 new ones).
(3) PASS. After FOLD2.json (17 pairs, each old exactly once in the Implementation Plan field, 0 bad in pg-fold.mjs) no old line of plan-compliance-surface-136, plan-compliance-mobile-99-p1 or plan-compliance-mobile-99-p2 remains in TRIAGE-PLAN.md or on the card, and the old verdict lines of GROUNDER-PLAN.md are replaced by the 21 new ones. The round line reads "Plan review round 1: 80 folded, 0 task, 0 ruling, 0 wontfix, 2 pile" (98 less the 18 old ids that were CONFIRMED and folded, now REJECTED) and 16 outcome lines left the card (62 remain, the gate's block is 63 with the round line).
(4) PASS. The Files lines (Description and Implementation Plan) are unchanged by FOLD2.json; no pair touches them.
(5) PASS. planGateErrors in simulation (corrected GROUNDER-PLAN.md, FOLD2.json applied to the task file, the Plan line of GROUNDER-PLAN.md and this file set to the new hash) returns 0 errors: 9 lists, 114 findings, line "Plan: task-474 sha256:5d344cf4d592".
Before the corrections and FOLD2 the same run gave 10 errors (9 quote errors and the round block "lacks 1 of 63 required line(s)").

Verdict: PASS

Plan: task-474 sha256:5d344cf4d592
