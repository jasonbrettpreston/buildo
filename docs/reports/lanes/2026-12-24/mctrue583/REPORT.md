# REPORT, lane mctrue583, task-583 (QUEUE.TRUEUP, records only), 2026-12-24

Commits on wf2/mctrue583 (all through the real hooks, GATE OK and POLICY CHECKS OK; review-diff size after each):
- a22a76a97 C0, context and pre-registration: 0
- 0a0aecb96 C1, task-517, task-533, task-91 DONE; task-278 dependency TASK-124 to TASK-276: 10,015
- 4f3b5225b C2, Form A to OPERATOR (task-99, 354, 366, 376, 381, 383, 389, 396, 406, 411): 64,045
- d2c729f1c C3, Form B to OPERATOR (task-90, 368, 373, 375, 377, 378, 387, 395, 407), Form C (task-372, 374, 384): 118,228
- fc12b4e51 C4, QUEUE-ROWS.patch, QUEUE-ROWS-MB496.patch, TRUEUP.md, size question and rulings: 118,228 (review records are not in the covered diff)
- 99a514d1c review input (in-out-single.txt, TASK); 0470e911a GROUNDER.md and TRIAGE.md; then the closing commit.

Station: PASS on fc12b4e51 (2026-12-24T23:06:40Z; pass file push-station/pass/fc12b4e5101a8...pass).

Patches (orchestrator applies after the fold): docs/reports/reviews/task-583/QUEUE-ROWS.patch (110,746 bytes) and QUEUE-ROWS-MB496.patch (8,663). Board head 70018f73391842681e01c06a1378fccfa5dc0807. MCFRONTEND-QUEUE.md base cb63fcd656850bed5e4139fc32162491be962fa7, expected 2ed64580ac78460d4e79e9f1fb2ce273ce45c042. MCBYLAWS-QUEUE.md base 44d697ece26664c6487088f903ab7f20817eec40, expected b4fd836469dca1c7a2864136a1862d08a9097003; after the held patch d30f2593eab7e1b4b170c1ab3214b40877319b48.

Review: single form, one round. Output-Grounder-583 (read-only Explore, sonnet), both parts (part 2 by path with blob ids, C4 third route: the single form has no pasted-context slot). A first hand-back skipped part 1; the same reviewer was asked to read part 1 and reissued. 2 findings (LOW MB-96 expiry; NIT MF-92 heading stamp), both piled, no patch change; 3 dropped. --outcomes check passed.

Size: J1 stops passed; Size-Grounder-583 raised them under J1 and RR-1238 to part 1 125,000, part 2 215,000, total 345,000, two parts (SIZE-RULING-2.md).

Not verified: MB-117 stored rows on dev (no DB read); AV3-F-SPEC08-28 match (no target text, unchanged); MB-26a LATER rests on an orchestrator decision; the job PASS files were read by the lane, not by the reviewer.

Settled for less than an acceptance line: AC 1, 2, 4, 5, 7, 8 left unchecked until the orchestrator applies the patch; DoD 2 (red-green), 6 (same-commit queue row: the queue route is the patch), 7, 10 unchecked. The plan's count "nine lane folders lack GROUNDER.md" is corrected to 15.
