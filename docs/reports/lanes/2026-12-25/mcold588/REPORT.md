# REPORT, lane mcold588, task-588 (OLDCARDS.RECORD, records only), 2026-12-25

Commits on the lane branch (all through the real hooks, GATE OK and POLICY CHECKS OK; review-diff size after each commit that edits cards):
- e75926366 C0, the pre-registration, the three checker texts and the reader check unchanged: 0
- 95ee4852c C1, the safe list recomputed at the lane head with the saved scan scripts and frozen (RECOMPUTE.md): 0
- 2917ffb90 C2, cherry-pick of 8594b9d84 (task-496 build note and review context; patch-ids equal): 3,322
- d6aeb2caa C3, task-385, task-403, task-413 read DROPPED with RR-0998 and RR-1405 quoted: 13,644
- 99e044fd1c97d1ab280e5871da64deb989b90d39 C4, 22 cards archived with the card tool, 22 R100 moves, nothing deleted: 13,644
- fb0039071 C5, ARCHIVE-PROOF.md: 15,668
- b0f213156 C6a, nine old-card verdict notes and two pointer notes (task-405, task-428): 60,072
- 4b37d1b37 C6b, five more verdict notes, task-377 DROPPED, task-496 OPERATOR, task-545 acceptance line 15: 94,504
- bf3027ecd C7, OLDCARDS.md (record, figures after, operator list) and the card's own dated note: 94,504
- 57665c6a2 review input (in-out-single.txt, TASK); 771c5938b GROUNDER.md and TRIAGE.md; then the closing commit.

Station: PASS on bf3027ecd, run 1 of 1 (2026-12-25T04:11:11Z; pass file push-station/pass/bf3027ecd1e319cf500107282204ba0616821b97.pass). Every step rc=0, including mobile-tests and the full suite, which hold the tests that read live cards.

Source texts (sha256 first 12): CHECKER-A b5077c9bf0ba, CHECKER-B b210856a4b75, CHECKER-C ca01d31c9051, SEAT-ARCHIVE 271370f2df94; all equal to the plan's hashes.

Archive (22): task-10, 13, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261, 385, 398, 400, 403, 408, 413, 416. Recompute: 29 pass conditions 1 to 3, the same 29 as the reader check; condition 4 keeps task-379, 405, 409, 415, 417, 426, 428. The 22 are a subset of the 29: none added, those seven left out. Undo per card: node_modules/.bin/backlog task restore task-N (the file moves back unchanged); for task-385, 403, 413 also set the status back to the one recorded in the 2026-12-25 note.
Proof re-run at 771c5938b: 22 of 22 blob pairs equal (before, C4, HEAD); 22 R100 and 0 other lines; 22 files in backlog/archive/tasks, none of the old paths at HEAD, git status clean. ARCHIVE-PROOF.md sha256 5016a831bcb7.

Figures, before at 75455b5c5 and after at 4b37d1b37: cards 588 to 566 on the board, archive 0 to 22; READY 85 to 83; OVERDUE 195 to 195; DUE 0 to 0; OPERATOR 30 to 30 (task-377 left, task-496 joined). Status check 8 FAIL b and 123 warnings before and after, exit 1 both times. check-tasks exit 0 both times. page --check current both times. doctor clean both times.

Review: single form, one round. Output-Reviewer-588-R1 (read-only Explore, sonnet, separate from the lane) read both parts and re-ran the three proof commands and the cherry-pick patch-id check. 4 findings (LOW task-395 pin cite :1331-1333 should be :1332-1333; LOW status-check trailer deviation confirmed; NIT task-377 basis confirmed; NIT task-545 line 15 claim confirmed), all piled, no fold, no card change after the review; 3 dropped. The first hand-back failed save-report on form only (headers on one line; one Dropped line had no path:line); the same reviewer reissued with no content change. --outcomes check passed (4 ids).

Decision records on the board before launch (entered by the orchestrator at board 34a749bd4): decision-373, decision-374.

Operator points, defaults applied: 1 archive 22 not RR-1405's 29 (the list is in OLDCARDS.md section 7); 2 by-class clause on every note, less than RR-1403 read finding by finding; 3 task-377 DROPPED on the 2026-11-20 approval; 4 task-496 OPERATOR (RR-1404 '2. done.'); 5 the two task-90 points are on the operator list as policy wording with no code owner.

Settled for less than the plan, or deviations: the status check after shows 8 FAIL b, not about 22 more (Task lines sit before a separate Co-Authored-By paragraph, so git's trailer parser does not read them; the reviewer confirmed this); 15 dead cards are still READY, not the plan's 9 (the reviewer could not rule this under its blindness rule); the task-377 Recommendation line names the 2026-12-25 note, which keeps the old text (the plan said 2026-12-24); the C3 trailer for RR-0447 carries no date (no amend); the 22 archived files total 95,694 bytes, not the plan's 92,984 (measured before C3 added text); review#1, the task-395 note's pin cite is one line early, corrected here and not on the card.

UNVERIFIED: the N counts for task-354 (no FINDINGS file) and task-90 (only F-1 to F-12); the checkers' own UNVERIFIED points as carried in the notes; the 69a A-ST5b wording (reviewer dropped it).
