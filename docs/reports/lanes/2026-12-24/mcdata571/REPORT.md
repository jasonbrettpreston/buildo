Status line (Spec 137 rule 3): mcdata571 lane · McAdopt data card: the one recompute of the 1,921 stored lots at the board head (MB-123, task-571). Stage: dev run PASS (operator's typed GO), dev records committed, output review round 2 folded with FIX-CHECK, the named board merge 7d9f5b80b, STATION PASS 7d9f5b80b, close BUILT. Next: the orchestrator's fold.
Spec 08 lens substrate: no DeepSeek lens round at this stage (no plan lens and no compliance lens for this task; review form single). The grounders and both reviewers are Explore agents on sonnet.

## Commits on wf2/mcdata571
- 6417f7687 C0 pre-registration (predictions.md, data-check.sql); 935904146 C0b the undo digest
- 20d80acbf C1 rehearsal.md, notes, context-r2.md
- 6ce063939 review round 1 inputs; 4c80c268c GROUNDER.md (Output-Reviewer-K9: 8 findings, 4 CONFIRMED, 4 REJECTED)
- f3b14431a, ece886a5f round 1 folds in rehearsal.md; 77f2fd75a TRIAGE.md
- d417c4fb1 C2 dev-run.md, data-check-dev.md, dc-ids and m2-moved-lots.tsv in this folder
- 44d36da27 review round 2 input (in-out-single-2.txt, 62,155 bytes, 5 files)
- e9266acfc GROUNDER-2.md (Output-Reviewer-R2: 10 findings; review#1 to #4 confirmed fixed, #5 to #8 rejected, review#9 MEDIUM and review#10 LOW open; 1 dropped)
- 42a531e22 round 2 fold (review#9: the M2 drawing part declared open, owner task-559; review#10: the storage sum named as c3 adds it)
- then TRIAGE.md (review#9, review#10 fixed:42a531e22) and FIX-CHECK.md (Output-Reviewer-R2), the card records, the station, the close

## Dev run (operator, 2026-12-24 11:26:41 to 12:37:26)
c1, c2, c3, c4 PASS; d1 DATA-CHECK VERDICT PASS (F1 to F5 0). 851,003 rows, 443 a lot, 46,104 new, 4,116 moved on the three pitched fields only, computed values moved 0, END_FP eafde500, one run of 1,921 (run 4460), golden 25 150/150, census PASS. Storage: sum 1810.11 MiB, OVER-LINE (above 1650), STORAGE_OVER=report: reported and passed under RR-1327 item 3 (acceptance #4); nothing changed for it. Restore not used.

## Station
Round 1: PASS 20d80acbf. Refused once at b8c4ac28a (HEAD lacked the origin tip ac9cc36b1; nothing ran). The orchestrator named ac9cc36b1; merged in 7d9f5b80b (no conflict, no covered path). PASS 7d9f5b80b (2026-12-24T18:13:50Z), copied as STATION.pass.

## Open (for the orchestrator)
- M2 drawing part (acceptance #8): the compare tool (task-559) not run on this card; PENDING the operator per plan section 8 (default: the data part plus a fixture-page run; a no means a tool card drawing dev rows).
- The q8 lots decision (RR-1370 item 3): five houseplex lots, table in data-check-dev.md.
- The job folder RUN.md line 3 still says the GO waits for the task-570 push (outside the repo; the reviewer's dropped item).
- r-restore never ran on dev; r-release never ran live.

STATUS: ready
