# REPORT: lane mcreport506, task-506 (MF-110 stage 2)

Status line (Spec 137 rule 3): mcreport506 lane · task-506 session 1 · BUILT: the stored neighbours read and the answer to "Did the neighbours build bigger?" on the report page.

## Commits
- 70306585e C0: prereg-MF-110-3 (round 241) alone with the card file.
- bc7e0ef35 C1: the stored neighbours read (read-stored.ts REACH_SQL, NEIGHBOURS_SQL, queryCoaNeighbours, readCoaNeighbours), T10, factories, ledger, consumer registry, the Spec 43 consumers block. Review size 44,192.
- 29dec6aa3 C2: the projection and the page (the coa_neighbours source and neighbours_answer rule, neighboursSentence, 12 flags, the lineage reason; the read wired into the customer read, the one-lot compute and the admin preview; page table, page texts, decl, reference docs, goldens, props, landing; T6 to T9, the T3 pairing case, the property case). Review size 150,448.
- 106ac01b2: the fitted-family R4 lock leaves the neighbours answer to its own lock (station FAIL on 29dec6aa3, three cases). Review size 152,537.
- 9c3a636f6 and 7491ead6a: review round 1 inputs (two parts) and outputs with FINDINGS.md (12 findings: 4 MED, 8 LOW).
- 954b09824: the two NIT fixes the grounder kept (test files only). Final review size 152,695.
- fc92a12b4: GROUNDER.md, TRIAGE.md, STATION.pass.

## Station
PASS on 954b09824 (STATION.pass; ~/Buildo-scratch/push-station/pass/954b0982406656f294d44c3989f69ab2ecd472d9.pass). Earlier: FAIL on 29dec6aa3, PASS on 106ac01b2 before the review (RR-0751 item 1).

## Review
Round 1, code-review lens in two parts (run by the orchestrator on RR-0769). Grounder Spruce-Rule-K4: 2 kept (NIT, fixed in 954b09824), 10 not kept, 0 for the operator; three verdict lines re-issued at 954b09824 after the fix moved their lines. No round 2 (test-only fix, station passed).

## Deviations (each in a dated card note; the grounder read the four code ones as built)
- report-record.ts unchanged (import cycle); read-stored.ts reads the same setting with the same bounds.
- The read takes its own pool client (ownClientTransaction), not withTransaction.
- The box divides by 110,000 m per degree so it never drops a row inside the reach.
- A pattern that does not compile is bad before the SQL runs.
- Spec 43 (not Spec 55) and three tests (report-record.infra, parcels-tracked.infra, increment5-fitted-family) joined the Files line; two extra pins (admin L3 count, report-page.logic P3a planted response), each once with the prior pin kept.

Red evidence: red-c1.out and red-c2.out in ~/Buildo-scratch/lanes-20261204/mcreport506/.
