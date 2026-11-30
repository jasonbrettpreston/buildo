# task-94 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P94)

Operator questions: one, carried to the operator and not yet answered (Q1 below). Everything else is ruled here. No ruling outcome (ruling:RR-NNNN) is used on any id, so no outcome waits for a decision record (the gate checks that a ruling outcome names an RR or decision that exists in backlog/decisions at the board head; none does for this question): the lane launches on the folded plan with the built default of the question stated in plan section 8, and his answer is applied afterwards as one more dated Record on the same row (and, for the naming question, one more in-line note on Spec 78 line 1234).

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its heading.
- RR-0607, MD:3118-3120, operator, verbatim: "yes to task 94 and 74". Task-94 comes forward before the refreshed report mock. The reading under it is mine (the orchestrator's): yes for these two cards only. Minimum only, no scope creep, no new tooling; a records card stays a records card.
- RR-0511 and RR-0514, as applied at the plan gate: CRITICAL, HIGH and MED are folded; LOW and NIT are folded in a few words or piled. RR-0359: nothing is folded before a separate grounder has ruled.
- M-246: prior text is kept, never silently restated. Spec 137 rule 1 (137_mcqueue.md:59): ONE status line, replaced when the status changes; the row prose stays as it was. Spec 137 rule 10 (:125): a ruling enters a row as a verbatim dated note.
- "My readings are not rulings" (backlog/docs/doc-17, the orchestrator readings): ONE-SITTING.md:35 (question 20) is a reading, not an answer; Q-COA and Q-COAN have no hit in MORNING-DECISIONS.md.

## Point 1: the card's acceptance lines that the plan marks not applicable (nine lens ids, all HIGH, REJECTED)
- write_scope (inc-1#1, ms-1#3, plan-protocol#3), the pre-registration (inc-1#2, ms-1#1, plan-protocol#1) and the OUTPUT panel record (inc-1#3, ms-1#2, plan-protocol#2) were each read as the plan's premise 11 reads them. write_scope is the key of the DeepSeek exec brief (scripts/lib/exec-brief.js), not of a lane card; a lane card's scope is its Files line, and the review folder is always allowed by the Files check (scripts/hooks/check-task-files.mjs:10). The commit gate asks a prereg file and a panel record only when a staged path is Layer 2/3, literal scope, DB or frontend (scripts/analysis/mcbylaws/gate.mjs fast path); none of the four Files paths is. The same plan shape, with the same three lines, landed as task-444 and its grounder ruled the same way. Nothing is folded: adding a prereg commit would add tooling and a file the card did not name (DoD 8).

## Point 2: the lane id placeholder (inc-1#6, ms-1#5, error-paths#1)
- The lane is BL-MB94. The Record line N1 now names it, the UNVERIFIED line is corrected, and the Q lock case refuses a Record line that holds a less-than sign, so an unreplaced placeholder fails red.

## Point 3: N1 is the first Record under a Not doing row (regression#1)
- Verified: no Record line sits under any Not doing row (Q lines 1381-1392); the one past edit of such a row went into its status line. Spec 137 does not bar a Record there. N1 now opens by saying it changes no status and re-opens nothing, that the Status line stays as written, and that the Q-MF7 order applies only if and when a later ruling un-drops the row. The Status line is not edited by this card.

## Point 4: MB-38 and MB-44 (reality-check#1)
- Verified on the cited lines: Q:737 reads WAITS MB-46 (status since 2026-11-17); the EI-D4 card (mcbylaws/sources/cards/CARD-COA-TIER-PLACEMENT.answered.md:4, :7, :12) names MB-38 / MB-44 for the u fit; Q-MF7 (CARD-Q-FE.answered.md:76) names MB-35/MB-38. N1 says the two rulings give two anchors and that the MB-38 heading reads WAITS MB-46 on 2026-11-30. Nothing about those rows is changed.

## Point 5: the name map is a reading (reality-check#2)
- coa_gfa_sqm is live in code (scripts/lib/maxbld-coa-tier.js:78); coa_gfa_max_m2 is only the catalogue name the EI-D4 card declares. Whether they are one quantity under two names is not ruled: Q-COAN is open. N3 now says "a reading, not a ruling", names Q-COAN as the open question, renames nothing and settles nothing; the lock checks the words not a ruling.

## Point 6: findings answered by a rule or already true (REJECTED)
- eng-all#1 (the 5-10 item self-skeptical checklist): a Green Light step of the build, run before the tests, not an item of a plan (the same ruling as the task-444 plan). eng-all#2 and #3: the host test file is the established place (its header line 7, its SPEC LINK lines 1-3). inc-1#4 and plan-protocol#4: the lens set is fixed by the rule-list resolver and checked by the launch gate. inc-1#7 and plan-protocol#6: this separate grounder is the fold grounder. ms-1#6: the token is copied from Spec 78 line 1249. reality-check#3: plan section 5 already names the fold5 compliance record as stale and not edited.

## Operator question (carried; the default is built now)

Q1. "Two questions about the CoA size are still open: Q-COA (is the CoA size fitted from past approvals, which would take the dropped u-fit row off the Not doing list) and Q-COAN (which name does the CoA size row take: coa_gfa_max_m2, as the answered card declares it, or coa_gfa_sqm, as Spec 78 names it). The CoA records card can land its three dated notes now, saying both are open and changing nothing else. Is that right, or should the card wait until you answer both?"
- Where it comes from: plan section 8 item 1; ONE-SITTING.md:35 (question 20, a reading, with (a) as its recommended answer); the card's own words "un-drop it only by a dated amendment if Q-COA rules the fit".
- Recommendation: land now (plan option A). It makes no ruling for him, changes no status and re-opens nothing, and RR-0607 brings the card forward by name.
- Answer "land now" costs: nothing more (built as the default). When he rules later, one more Record line on the same row (and, for Q-COAN, one more in-line note on Spec 78 line 1234), about 15 minutes plus another tty "y" at push. If he answers before commit 1 is made, the amendment joins commit 1 (same files, one more lock check), not a new card.
- Answer "wait" costs: the Q-MF7 note, owed since 2026-11-04, stays unlanded; CO.2 (task-188) waits on this card either way. The lane would be held, not changed: no plan text changes.

Launch: the lane launches on the folded plan; no decision record is needed or claimed: the question is carried, not ruled. His answer, when it comes, is recorded as a dated note and applied as a card change on the board.
Grounded: the rulings above; every claim re-executed or re-read on 2026-11-30 (board head 768bd881b).
Recommendation: land the card with FOLD.json; put the one question to the operator.
