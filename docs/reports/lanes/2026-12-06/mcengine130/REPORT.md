# REPORT: lane mcengine130, task-130 (MB-117, MF-117)

## Work commits (wf2/mcengine130)
- c37d0a266 A: prereg-MF-117-1.json (round 242) and the MF-117 panel record.
- 23a56326a B: prereg-MB-117-1.json (round 243), alone with the task file.
- C: red attempt refused by the related run, 45 failures (red.out).
- a76f2aa7c: prereg-MB-117-2.json (round 250, rules [M-199] only), the remedy of the grounder Knot-Rule-S130 after the gate refused D with FAIL:C:not-ruled (refused-D2.out).
- 7441fe00f D: the four suite rows on house_with_secondary_suite (suite_interior_sqm, host_interior_sqm, suite_interior_pitched_sqm, host_interior_pitched_sqm; increment 6; own formula switches, state on), fitted_family.headline_pairing, four switches, four labels, Spec 78 and 69a notes, the tests (increment6-suite-size; increment5-fitted-family P1, R5 from the key, the ridge rule), the named re-pins, the generators (each --check green), the MB-117 panel and loop record round-91. Related run 136/136 green (green.out); one earlier refusal at D was my S5 golden assertion written from plan section 4 (refused-D1.out).
- a8d2dcaff: named re-pin of the flat-tag list at increment2-revisions.logic.test.ts:172 (21 to 23 ids), a plan correction ruled by Knot-Rule-S130 after the station found it; related run green (green-repin.out).

## Station and review
- Station PASS on a8d2dcaff (~/Buildo-scratch/push-station/pass/a8d2dcaff12bb665771bee146dd9fd3af00289a5.pass); the earlier run on af14cb2b0 failed only at increment2-revisions R1-1.
- Output review round 1: the code-review lens in three parts (170,280 characters; RR-0825 size, RR-0835 three parts, once for this card), 15 findings; grounder Stint-Rule-O130: 8 CONFIRMED (LOW or NIT, pile), 7 REJECTED; TRIAGE.md; outcomes check: checked 8 ids.

## Deviations (all on the card)
- Plan section 4's golden-run sentence is wrong (the share cell is materialized at 45 from docs/reference/bylaw-layer2-input.json); S5 asserts the measured cell; prereg-MF-117-1.json:25 left unedited.
- prereg 2 replaces the plan section 7 B rules sentence; the invariant stays in the rows, the tests and Spec 78:1490.
- increment2-revisions:172 re-pin missed by plan section 5.
- The four switches ship on; no page binds the new fields (task-132).

## Left to the orchestrator
- The queue rows MB-117 and MF-117 (DoD #6), the fold, the dev pass (task-143).

STATUS: ready
