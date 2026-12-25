Size grounder question, task-583 (lane mctrue583), 2026-12-24. Readings past the plan's stops (design ruling J1 in docs/reports/reviews/task-583/GROUNDER-PLAN-2.md:112; card plan "Size" section, task-583): stop 190,000 total and 110,000 per part; "A reading over either goes to a grounder, not to the operator".

Measured (bytes):
- Part 1, the 26 card files (commits 0a0aecb96 C1, 4f3b5225b C2, d2c729f1c C3): node scripts/hooks/check-lane-close.mjs --review-diff task-583 | wc -c = 118,228 after C3 (C1 10,015; C2 64,045). The same range at -U0 is 55,644: about 64,000 is the context lines git diff prints around each change (the card notes sections hold very long lines). Plan figure: about 73,000 expected, 90,000 high.
- Part 2, the two patches (written, not yet committed): QUEUE-ROWS.patch 109,770 and QUEUE-ROWS-MB496.patch 8,593 = 118,363. Added lines only: 36,256 + 2,415. The rest is the -U1 context, one line before and after each of 56 + 4 hunks; queue lines are very long (one-paragraph dated notes). Plan figure: about 90,000 expected, 110,000 high. -U1 context and no --unidiff-zero are required by design ruling C3/C5.
- Still to add: TRUEUP.md (about 20,000-30,000, the replacement table with exact old and new lines per row, required by C4), and the lane report copies.
- Projected review diff total: about 118,000 + 118,000 + 25,000 = about 260,000, over the 190,000 stop.

What the lane did already to keep size down: C3 used short Grounded lines (pointer to the note); the notes do not quote the prior status line (TRUEUP.md keeps it).

Review form of this card: single (one separate read-only reviewer reads docs/reports/lanes/2026-12-24/mctrue583/in-out-single.txt, made once by check-lane-close.mjs --review-diff). The plan says the review is in two parts (part 1 cards, part 2 patches).

Options the lane sees (each with its cost):
(a) Grounded raise for this card only (the J1 route under RR-1238): part 1 stop 125,000, part 2 stop 160,000 (the two patches plus TRUEUP.md), total stop 290,000; the review stays two parts. Nothing is re-edited.
(b) Shorten: re-edit the 22 card notes to a one-line form (the J1 undo). Saves about 25,000-35,000 on part 1 only (context lines stay), costs 22 more card edits; part 2 cannot shrink without dropping -U1 context or the dated notes.
(c) Split the patch part into 2a (QUEUE-ROWS.patch) and 2b (QUEUE-ROWS-MB496.patch plus TRUEUP.md), three parts, with (a)'s total stop.

Please rule which option (or another), with the stop figures, citing file:line. Read before ruling: docs/reports/reviews/task-583/GROUNDER-PLAN-2.md (J1 at :112, C3 to C5 at :84-:86); the card plan (cd /Users/brettpreston_macmini/Buildo-wt-mctrue583 && node_modules/.bin/backlog task view task-583 --plain, section "Size"); RR-1238 and RR-1270 in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (grep "## RR-1238", "## RR-1270"); Spec 137 section 7.1 (docs/specs/00-architecture/137_mcqueue.md, grep "two parts"). Also verify the measured numbers yourself: the patch files are in /Users/brettpreston_macmini/Buildo-wt-mctrue583/docs/reports/reviews/task-583/ (uncommitted), the review diff command above. Do not edit anything.
