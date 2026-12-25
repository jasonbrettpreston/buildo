Grounder: Output-Grounder-583
Lane: mctrue583
Form: single
Reviewed: fc12b4e5101a82229ab63a2402bc594d26c41f80
Diff-sha256: f399ee57ca8f0082bda03db01203228babfed2b2c2f2033ece57e116c76bf9af
Findings: 2
Dropped after verifying: 3
Part 2 blobs: QUEUE-ROWS.patch 82dc638296e64f26c7d387e337b4339397c5600b | QUEUE-ROWS-MB496.patch a94cc869121bc192bbba2a2c55e8f6313267a319 | TRUEUP.md 009f5bd6d3e7c13dfba9d4c4ef856da63e2b8f8c

review#1 CONFIRMED .cursor/MCBYLAWS-QUEUE.md:895 "Build red-first; the wait (inc 5 C2b Layer 3 landing) is met" [LOW because the MB-96 line in QUEUE-ROWS.patch reads BUILT with expires when task-583 operator point 1 is ruled. Spec 137 rule 12 wants a named event, and every other BUILT row expires on its own card reaching DONE. The commit id ccc6d122d is on origin and catalogue.js:269 holds stateViolations, so the BUILT word is proven. Only the expiry is loosely tied to an operator point. Fold: the orchestrator may change that expiry to when task-99 is DONE at the apply; the status word stays. Undo: restore the prior line from git.]
review#2 CONFIRMED .cursor/MCFRONTEND-QUEUE.md:1061 "restyle the built search pages to the Daylight small-pages-v8 look" [NIT because the patch sets the MF-92 Status line to DONE with MF-92@fdb6cd266, but the heading stays RUNNING. TRUEUP.md records that Q3 fails on a flipped heading unless the heading carries the stamp. The patch is correct as written. The orchestrator's heading flip must carry MF-92@fdb6cd266 on the heading line itself. Fold: add that to the apply checklist; no change to the patch.]

## Dropped
docs/reports/reviews/task-583/TRUEUP.md:17 QUEUE-ROWS.patch measures 110,746 bytes against the 110,000 part stop in the card, but the line cites a raised stop that sits in a file I may not read under the blindness rule, so it cannot be verified.
docs/reports/reviews/task-583/TRUEUP.md:889 AV3-F-SPEC08-28 stays unchanged and listed; the reason given (the row has no target text) matches the card's rule that it reads DONE only on a confirmed match, so there is no defect.
scripts/hooks/check-lane-close.mjs:841 The task-533 note says no 2026-12-11 note exists and no owed step remains; that rests on the card text under backlog/tasks, which the cite rules bar and which I could only read in the diff, so I could not verify it against a citable line.

## Validation
- plan: read docs/reports/reviews/task-583/context-r2.md:1-912 (the acceptance criteria, the row and card tables, the patch route, the held-patch trigger); the remaining lines are the decision titles list and were not needed.
- findings: read docs/reports/reviews/task-583/QUEUE-ROWS.patch (342 lines, every Status line and the MB-26, INC, MB-86, MB-96 and MF-92 hunks), QUEUE-ROWS-MB496.patch in full, TRUEUP.md:1-40 and :889. I checked the base blob ids of both queue files and the commit ids against git (ancestry of 13 commits, subjects of 9). The three blob ids above match git hash-object; the diff sha256 was verified with shasum -a 256.
- descriptors: read part 1, the saved diff in-out-single.txt (857 lines, 26 card files), by grepping every added and removed line. Results against AC 3, 5 and 7: (a) the 22 OPERATOR cards are task-354, 366, 368, 372, 373, 374, 375, 376, 377, 378, 381, 383, 384, 387, 389, 395, 396, 406, 407, 411, 90 and 99. Each carries a Grounded: line naming its refusing leg (leg 1 for task-99 at check-lane-close.mjs:805-808; leg 3 at :841; leg 4 written as not traced) and a Recommendation: line. All but task-372, 374 and 384 carry a dated note, and those three carry none, as required. (b) task-517, 533 and 91 read DONE with evidence in the note (PASS files, commit ids, and Spec 08 note 2026-11-13 at docs/specs/00-architecture/08_agents.md:521 quoting Q4 b, which I read). (c) task-278 swaps TASK-124 for TASK-276 with the RR-1023 carry quoted, DRAFT-6 and DRAFT-15 kept, status stays LATER. (d) The only changed or added lines outside the status, Grounded, Recommendation and dated-note lines are updated_date, the task-278 dependency, and an Implementation Notes section on task-91; no label, title, type or assignee line changed. (e) No note claims the true status is BUILT (grep for that wording found none). Not verified: job PASS files under ~/Buildo-scratch and the card bodies outside the diff.
- milestone: none read; the INC-6c row names the 17 open m-8 cards, and the count of 17 matches the lists in the patch line (11 plus 3 plus 2 plus 1); I did not re-read the milestone file.
- exploit: none; records-only card with no code path, route or gated file; I only checked that the patch adds no heading, table row or Next free id line (grep of the patch for hunks and Status lines).
- red-green: none; records-only card with no code or test, and I read no red-n.out file.
