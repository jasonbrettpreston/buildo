# Fold check: task-265 plan (PLAN-265-v2 as folded, round 1)

Checked by: Cairn-Ground-P265

Basis: ~/Buildo-wt-board, branch wf2/board, head a28f5d34d (the board has moved since the ruling; everything below was re-run on this head), the working copy: the task file as `plan-prep post` left it, and docs/reports/reviews/task-265 on disk. Read-only. Everything ran in memory with node and the board's own functions: planHash, parseVerdicts, outcomeErrors and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask, filesEntries and milestoneLetter (scripts/analysis/rule-lists.mjs).

(1) PASS. The 63 pairs of FOLD-265.json (sha256 7b3dcdcec9f9) were checked against the raw file as it is on disk now. Every `new` text occurs exactly once. After all `new` texts are removed from the file, no `old` text remains. 0 problems. There is exactly one plan end marker. The decision-336 note (RR-0555) disturbed no folded text.

(2) PASS. Both `Files:` lines equal FILES-LINE.txt (sha256 812a5b4f67d4), character for character (2 lines, 88 entries).

(3) PASS. The Implementation Plan field holds the round line, "Plan review round 1: 120 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-265/GROUNDER-PLAN.md; triage docs/reports/reviews/task-265/TRIAGE-PLAN.md". The 93 outcome lines (18 HIGH, 75 MED) follow it. All 94 lines of ROUND-BLOCK.txt are on the card, in order, from card line 295.

(4) PASS. All 120 folded quotes of TRIAGE-PLAN.md are present in the card word for word. outcomeErrors in mode plan on the card (run inside planGateErrors) returns 147 ids and 0 errors.

(5) PASS. Shasum of the evidence files on disk against what I produced: GROUNDER-PLAN.md e31576dc57e8 (before the Lane-line correction and the Plan line), TRIAGE-PLAN.md 74aeee3ec90b, QUESTIONS-RULED.md 93c402d5fc6f. The 18 Ruled lines match the lens files (122 findings). The 3 Seat lines match the seat files on disk. All 147 ids are ruled, none missing and none extra.

(6) PASS. The Files line has 88 entries. The resolver, run on the board as it is now, gives the 12 lists bylaw-133, agents-s5-1to3, agents-s7-s11, eng-all, step-132, surface-136, mobile-90, mobile-98, mobile-99, plan-protocol, inc-L and ms-L, with exempt [] and unmatched [].

(7) PASS, with one correction. The gate compares the Lane header of GROUNDER-PLAN.md with the lane being launched. The copy on disk reads BL-MCSTORAGE265, the launch lane is BL-MCSTOR265, and planGateErrors refuses that mismatch ("Lane ... is not the lane being launched"). With line 3 changed to `Lane: BL-MCSTOR265`, the Plan line below appended to GROUNDER-PLAN.md and this file in place, planGateErrors for lane BL-MCSTOR265 gave: 12 lists, 147 findings, 0 errors. That covers the references, the seats, the round block and the outcomes.

Verdict: PASS


## Fold check, refresh 2026-11-29 (Cairn-Ground-P265b)

Run read-only in memory with planGateErrors (scripts/hooks/check-lane-close.mjs), fed the way scripts/analysis/backlog-lane.mjs feeds it: lane BL-MCSTOR265, the folder and the card from disk (the real gate reads the folder at HEAD, so the folder must be committed before the launch), the rule-list table and facts from the board.

(1) PASS. FOLD.json (10 pairs): each new text is on the card exactly once; after all new texts are removed no old text remains.
(2) PASS. Both Files lines of the card are identical, 97 entries, and equal FILES-LINE.txt.
(3) PASS. Our 19 verdict lines are in GROUNDER-PLAN.md word for word (one line, mobile-99-p1#3, with its quote moved from TRIAGE-PLAN.md:69 to :59 because the triage file lost lines); the re-issued rg#3 (Spec 100 :143) is present word for word.
(4) PASS. The three Ruled lines (surface-136 4cb486f74297 findings:7, mobile-99-p1 4559e270eb0a findings:6, mobile-99-p2 4442d10a3bf1 findings:6) equal the files on disk.
(5) PASS. After FOLD2.json no old line of the three files remains: GROUNDER-PLAN.md holds only our 19 lines for them, TRIAGE-PLAN.md only surface-136#1 and #4, the card only the two new outcome lines and the round line "Plan review round 1: 109 folded, 0 task, 0 ruling, 0 wontfix, 1 pile".
(6) PASS. planGateErrors in simulation (quote of mobile-99-p1#3 corrected, FOLD2.json applied, both last Plan lines set to the new hash) returns 0 errors: 12 lists, 147 findings. Before the corrections it returned 4: the quote of mobile-99-p1#3 not on TRIAGE-PLAN.md:69; the card lacking 3 required lines (round line and the 2 new outcome lines); the stale last Plan line of GROUNDER-PLAN.md; the stale last Plan line of FOLD-CHECK.md.

Verdict: PASS

Plan: task-265 sha256:5522143fd4c5
