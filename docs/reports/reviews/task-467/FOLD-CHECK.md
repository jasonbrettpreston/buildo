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


## Fold check, refresh 2026-11-29 (Cairn-Ground-P467b)

Basis: ~/Buildo-wt-board, branch wf2/board, the working copy as the orchestrator left it (task file, docs/reports/reviews/task-467 on disk, nothing committed). Read-only; everything ran in memory with node and the board's own functions (planHash, parseVerdicts, planGateErrors of scripts/hooks/check-lane-close.mjs; readTable, resolveTask, milestoneLetter, filesText of scripts/analysis/rule-lists.mjs; readItems and parseFM of backlog-lib.mjs). planGateErrors was fed the folder from disk (not HEAD) and the card from disk, the same inputs backlog-lane.mjs builds.

(1) PASS. The 3 pairs of FOLD.json: every `new` text occurs exactly once in the live task file; after all `new` texts are removed from the file, no `old` text remains (the `old` texts do occur inside the `new` texts of pairs 0 and 1 and in pair 2, as the fold keeps them; a plain search of the raw file finds them for that reason).

(2) PASS. Both `Files:` lines (description line 26 and plan line 252) are equal to each other and equal to HEAD (22 entries); no FILES-LINE.txt was owed.

(3) PASS. planHash of the live task file is 1b876fa8c34a, equal to the Plan line now last in GROUNDER-PLAN.md. (It stops being right once the item 5 fix is made; see there.)

(4) PASS as asked. All 14 verdict lines, the three Ruled lines and the Added by ruling RR-0561 line of GROUNDER-ADD.md as first written are in GROUNDER-PLAN.md word for word. The three Ruled lines match the sha256 of the files on disk (surface-136 e7d977ededa9 findings:5, mobile-99-p1 681909d94750 findings:4, mobile-99-p2 5bafa2119ad3 findings:5). No round-1 line of those three files remains in GROUNDER-PLAN.md or TRIAGE-PLAN.md. 86 verdicts parse. But 6 of my 14 verdict lines were defective (item 5); that was my error, not the merge.

(5) FAIL. planGateErrors for lane BL-MCAPP467 on the working copy gives 8 errors (8 lists, 86 findings), word for word:
1. GROUNDER-PLAN.md: finding plan-compliance-mobile-99-p1#1: the quote is not on docs/reports/reviews/task-467/context-r1.md:165
2. GROUNDER-PLAN.md: finding plan-compliance-mobile-99-p1#2 has the same quote as plan-compliance-mobile-90#4; each finding needs its own quote from the line it concerns
3. GROUNDER-PLAN.md: finding plan-compliance-mobile-99-p1#3: the quote is not on docs/reports/reviews/task-467/context-r1.md:195
4. GROUNDER-PLAN.md: finding plan-compliance-mobile-99-p1#4: the quote must be 20+ characters taken from docs/reports/reviews/task-467/context-r1.md:40 (a double quote inside the quote ends it; quote a part without one)
5. GROUNDER-PLAN.md: finding plan-compliance-surface-136#2: the quote is not on docs/reports/reviews/task-467/context-r1.md:141
6. GROUNDER-PLAN.md: finding plan-compliance-surface-136#3: the quote is not on docs/reports/reviews/task-467/context-r1.md:196
7. the task's Implementation Plan field lacks 1 of 44 required line(s) ...: "Review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-467/GROUNDER-PLAN.md; triage docs/reports/reviews/task-467/TRIAGE-PLAN.md" (the card still says 69 folded)
8. FOLD-CHECK.md: the Plan line "Plan: task-467 sha256:330dcabacb26" is not the hash of the task as it is now (the fold was checked on another text, so it must be checked again)

Causes and the minimal change for each:
- Errors 1 to 6 are my verdict lines. The gate strips backticks before it reads a verdict, so a quote that has a backtick on the line never matches it (1, 3, 5, 6); a quote must not hold a double quote (4); and one quote repeated a quote of yesterday's mobile-90#4 line (2). Two replacement quotes also collided with plan-error-paths#1 and #7 on the first retry; the final set does not. Fix: in GROUNDER-PLAN.md replace the 6 lines with the 6 lines of the corrected /private/tmp/claude-501/-Users-brettpreston-macmini/68b37487-652b-424d-b080-9753f72b3c39/scratchpad/pg2/467/GROUNDER-ADD.md (same ids, only the quote changed: surface-136#2 "mobile/__tests__/nativeProjectConfig.test.ts: asserts app.json has no", #3 "Fallback inside the card: hold typescript at ~5.9.2 with", p1#1 "The root install is untouched.", p1#2 "searches one address, opens a report, opens Tracked Lots", p1#3 "the mocks hold if the function names do", p1#4 "(same file :2809, RR-0544). Read there as:"). By hand or by line-for-line copy of those 6 lines, by id.
- Error 7: the round line on the card still counts the 11 old CONFIRMED ids of the three re-made files (69 = 58 + 11). Fix: change `Plan review round 1: 69 folded` to `58 folded` in the Implementation Plan field. I also took out the 9 outcome lines on the card of the old ids now REJECTED (plan-compliance-mobile-99-p1#1 to #4, plan-compliance-mobile-99-p2#3 and #4, plan-compliance-surface-136#1, #2 and #5; lines 307-312 and 320-322); the gate did not ask for that (it only counts missing lines), but they name ids that are now rejected. Tool: `node ~/Buildo-scratch/panel-tools/pg-fold.mjs` with a FOLD.json of the 10 pairs (each line to empty, the round line 69 to 58), or `backlog task edit task-467 --plan "<the plan text>"` as pg-fold does.
- Error 8, and the Plan line of GROUNDER-PLAN.md: editing the card changes the hash. After the item 7 edit the new planHash is 91189030b9c3 (computed with both the round line change and the 9 lines removed; any other edit gives another hash). Then the last line of GROUNDER-PLAN.md and the last line of FOLD-CHECK.md must read `Plan: task-467 sha256:91189030b9c3`, and this section is to be appended to FOLD-CHECK.md before that last line is set (the gate reads Checked by, Verdict: PASS and the last Plan line only).

Simulation (in memory, nothing written): with the 6 corrected verdict lines, the round line 58, the 9 lines removed, and both Plan lines set to 91189030b9c3, planGateErrors returns 0 errors, 8 lists, 86 findings.

Verdict: FAIL as the working copy stands (8 errors, all cleared by the three changes above); PASS expected after them.

## Fold check, final 2026-11-29 (Cairn-Ground-P467b)

Re-run on the board as it is (evidence folder read at HEAD 6c6452f8d, the task file from disk), in memory with node and the board's own functions, read-only. planHash of the task file is 91189030b9c3. planGateErrors for lane BL-MCAPP467 returns 8 lists, 86 findings and 1 error, the FOLD-CHECK.md verdict line only ("the Verdict is not PASS", the earlier FAIL line of the section above). Apart from that line there are 0 errors: the six corrected verdict lines, the round line (58 folded), the outcome lines and the references all pass. With that verdict line read as the PASS below, the result is 0 errors.

Verdict: PASS

Plan: task-467 sha256:91189030b9c3
