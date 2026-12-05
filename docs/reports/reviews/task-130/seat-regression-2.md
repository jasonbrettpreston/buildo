regression#1 MED | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:291 | After the swap nothing reads roof_form, so a wrong roof word in the key stays green.
The old constant held only the kind (flat, pitched, refuse). The key adds roof_form, which task-132 roofFlags will show as the title roof word. R5 never reads it.
P1 only checks it is "a design_option roof_form value". Setting gfa_flat_m2 to roof_form "pitched", or gfa_pitched_a_m2 to "flat_or_shallow_roof", passes P1, R5 and the new ridge rule.
Plan line 302: "roof_form is a design_option value". Fix: P1 should also require base to go with flat_or_shallow_roof, and pitched or null to go with pitched. Add a planted case for it.

regression#2 MED | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:291 | The old plants no longer run against an independent oracle, and the plan does not say how they are rewired.
The constants were a second source, kept apart from the seed (RR-0746 "the pairing stays a check in the tests"). The key is now the thing under test and also the oracle.
It is not circular. The engine's gfa_max_m2 flags, areas and refusals come from catalogue rows, not from the key. R5 still compares the key against computed rows. Plan line 300 is right on this point.
Lost: a key edited together with the engine rows cannot be caught by a constant any more. R5_REFUSED stays as the only hard-coded oracle.
The plants at :340-345 spread `...ROOF_PAIRING`. The plan never says they become `...pairingOf(CAT())`. Please state it. Otherwise the plants break at compile or silently lose their base.

regression#3 MED | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:305 | The "empty or missing key makes every check pass" risk is closed only by R5_REFUSED and P1. The plan must say so and plant it.
If pairingOf returns an empty map, `kind === undefined` sends all 50 cases to refused. The check `JSON.stringify(refused.sort()) !== JSON.stringify(R5_REFUSED)` then goes red. Good.
The check at :319 is that guard. Do not weaken it. The plan keeps R5_REFUSED unchanged, which is right.
pairingOf itself needs a defined behaviour for a missing key or a missing candidates object. It should return an empty map or throw with a clear message, and must not give the old defaults.
P1 must fail on an absent key. The plan says P1 is red at C because there is no key. Add a plant for `candidates: {}`. Dropping only gfa_pitched_b_m2 is planted today.

regression#4 LOW | backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md:~490-545 | The superseded item 2 is still on the card next to its correction, and the two disagree.
The line of 2026-12-04 still says "Planted: fitted pitched on gfa_pitched_b_m2 turns R5 red on A0166 and A0553."
The correction (:541) says A0553 only, and that the plant stays green without the new rule. The correction says "this item 2 replaces it".
The "prior text kept" convention is fine. But the lane may read the first copy. Mark the first one SUPERSEDED, or drop A0166 from it.

regression#5 LOW | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:13 | The plan updates only the comment at :289-290. Two more stale statements remain.
Header line 13: "R5 the same roof for Options 3 and 4 (the roof pairing held as test constants, RR-0746 item 2)".
The describe title at :323: "(RR-0746 item 2: the pairing held as test constants)".
The plan covers neither. Update both, or the test will say the opposite of what it does.

regression#6 LOW | scripts/seeds/bylaw/layer3-catalogue.json:228 | The fitted_family.pitched $comment sentence is replaced as planned, but the older pointers are not checked.
Quote: "The roof pairing for Options 3 and 4 is a test check on this card (RR-0746)".
The change is right. A grep for "test check on this card" and "test constants" finds no other copies in the seeds, the specs or src. It also finds no test pinning the comment text.
Spec 78 and 69a dated notes of MB-116 may describe the pairing as a test check. Those are history, so leave them.
No test iterates the keys of fitted_family. Reads are by name (rows, copies, totals, pitched), so adding the sibling headline_pairing does not trip F1 to F4.

regression#7 NIT | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:310 | The new ridge rule covers only the case where a pitched pairing meets a ridge-refused set.
Other refusals of footprint_fit_pitched_m2 under a pitched pairing still fall to `area === null` and are counted as refused. R5_REFUSED catches them only on the golden lots.
Acceptable, because the exact refused set backs it. Say so in the plan, so the rule is not read as a general guard.

Not lost (checked):
- The refuse branch at :310 is kept and still demands reason fitted_ridge_runs_other-way.
- The existing plants at :340-345 are not displaced. The pitched_a to flat plant, the pitched_b to flat plant, and the extra-refusal plant each go red by a different path. The new rule does not touch them, because it fires only on a pitched pairing.
- ROOF_PAIRING came from task-495 commit 2230db3cb. It was a test constant by RR-0746 item 2. The card now records the later part of that ruling, "stored later, when the houseplex pages are built", and RR-0799.
- Round 1 folds still present in the diff: the card's "No stored selector row" wording, and increment5-fitted-family dropped from the list of files expected not to move.

UNVERIFIED:
- That no golden lot trips the new ridge rule under the true pairing (plan line 301). I did not run tests and did not open the golden data. A0166 and A0553 being head-null or on the refuse branch is the card's claim only.
- That validateCatalogue and the lexicon and name-space checks accept the new key. The plan already lists this as a STOP at D.
- That evaluate-l3.mjs:188 writes `headline:<id>`. I did not read that file. The file path is cited by the card, and the :310 code relies on the same word.
- That the lane edits the plants to use pairingOf. The plan is silent on it (regression#2).
- Whether the earlier round 1 seat files still stand in full. I checked only the diff of the card.

STATUS: DONE
