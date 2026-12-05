integration#1 MED | backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md:514 | The dated-note copy of the P1 plant says the ridge rule goes red on A0166 and A0553. The plan body (:305) says A0553|detached_houseplex only. A0166 cannot trip the rule.
:514 "Planted: fitted pitched on gfa_pitched_b_m2 turns R5 red on A0166 and A0553."
:271 "A0166: all four not_evaluated". Its gfa_max_m2 head is null, so roofViolations skips it at the `head === null` continue (increment5-fitted-family.logic.test.ts:~308) before the new rule.
The lane reads the dated note (:497-546) as the order, so it could assert a red that never happens. Align :514 to A0553|detached_houseplex.

integration#2 MED | scripts/seeds/bylaw/layer3-catalogue.json:238 | P1 says "candidates keys equal the best_of candidates of the gfa_max_m2 row's expression". The row's base expression has no best_of. The best_of sits only in revisions[0].expression (increment 2), and the row has a second best_of at :276 (gfa_pitched_m2), so a naive scan finds the wrong one.
Base: "expression":"min(footprint_max_m2 × storeys_max; ..."
Revision: "expression":"best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: min(..."
Say in the plan that P1 (and task-132 R0, task-132 card :521) read the live revision's best_of. Also say how the live revision is picked (the last revision, or the one whose switch is on).

integration#3 LOW | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:289 | Stale text beyond the constant. The :289-290 comment is covered by a dated note. The describe title near :317 is not mentioned in the plan.
:317 "R5: Options 3 and 4 read their fitted set from the roof that won (RR-0746 item 2: the pairing held as test constants)"
The it() titles in the R5 block repeat "the pairing held as test constants". After the change these are false. Add them to the edit list.

integration#4 LOW | scripts/seeds/bylaw/layer3-catalogue.json:228 | The fitted_family.pitched $comment ends with "The roof pairing for Options 3 and 4 is a test check on this card (RR-0746)". It lives on the same physical line (:228) as the whole fitted_family object.
Plan section 2.4 already covers the rewrite and the new key's position. Confirm that the sentence swap and the new sibling key are one edit on one line. A diff-based review will show one huge line.
The header of increment5-fitted-family.logic.test.ts also says "RR-0746 item 2" in its MB-116 block (:10).

integration#5 LOW | src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts:46 | The only pinned catalogue hash in code or tests is PINNED_SHA.catalogue (a22ca41e65a1fbb2...), and it is on the Files line. The plan's re-pin covers it.
Other readers recompute the hash and are provably unaffected: seed-shas.ts:26 hashes the whole catalogue with canonicalJson. Every test using CURRENT_SEED_SHAS stays green: admin-report-preview-live :275 (twin check against catalogue.js), customer-report-read, report-record, report-most-space, report-lot-size-rule, report-honest-k2b, report-page, report-footer-date, parcels-tracked.
The other literal copies of the old hash are historical records, not pins: docs/reports/lanes/2026-12-04/mcengine495/in-out-code-review-p4.txt and docs/reports/reviews/task-508/GROUNDER-PLAN.md.
scripts/lib/compute/maxbld/catalogue.js:145-151 hashes the whole catalogue, and project.ts:333 marks stored lots out_of_date on a mismatch. Both are read-only here and need no edit.
The old MB-31/MB-27 prereg files carry old hash strings in "change" text. They are history and need no edit.

integration#6 LOW | scripts/lib/compute/maxbld/catalogue.js:207 | No engine reader walks fitted_family children, so the new sibling key is safe.
No git-tracked non-JSON file under scripts or src/lib matches fitted_family. validateCatalogue (catalogue.js:207) reads refuse_reasons, not fitted_family.
Only the fitted-family test touches the block. F1 (:190) reads named keys (rows, copies, outside, totals). :244 reads pitched.members and fitted_family.rows. No Object.keys walk over fitted_family exists.
So the plan's D-step STOP ("whether validateCatalogue and the lexicon and name-space checks accept the key") is expected to pass. I could not run it (UNVERIFIED below).

integration#7 LOW | backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md:106 | Files line coverage for the pairing line is complete.
The Files line has: layer3-catalogue.json, layer3-catalogue.logic.test.ts, increment5-fitted-family.logic.test.ts, prereg-MB-117-1.json, Spec 78, Spec 69a, Spec 133, plus determinism, runner-plan, runtime-loader and increment5-work-guard tests.
Not on it, and correctly so: seed-shas.ts, project.ts (task-132's file only), catalogue.js (a task-507 file; hashing code unchanged), settings-sha.ts.
The generated pages for Spec 78, 69a and 133 are on the Files line. Spec 131 is not on task-130's line and does not name fitted_family, so it is untouched.

integration#8 MED | backlog/tasks/task-508 - McEngine-houseplex-with-fewer-than-2-units-is-not-buildable-the-floor-on-the-headline-floor-area-behind-its-own-switch-with-the-stored-minimum-houseplex_min_units-2-and-migration-339-cut-from-task-130-RR-0763.md:122 | Collision with task-508 (RUNNING). Its Files line shares seven files with task-130: layer3-catalogue.json, switchboard.json, Spec 78, Spec 133, layer3-catalogue.logic.test.ts, increment5-fitted-family.logic.test.ts, and the field-inventory md and json. Spec 131 and the fixture re-pin are 508's.
The collision on increment5-fitted-family.logic.test.ts and layer3-catalogue.logic.test.ts is real. 508 edits R5_REFUSED or the fitted-family expectations, and 130 now rewrites the R5 constant block plus roofViolations and adds P1.
The plan says (:90-91) that task-130's counts are re-pinned from task-508's folded values, and task-130 depends on TASK-508 (frontmatter). That covers it.
Add one sentence that the lane re-reads :289-345 of the fitted-family test after 508 folds. The line numbers in the plan (:291-294, :310, :313-314, :340-341) are from the pre-508 tree. They are the plan's own anchors for ROOF_PAIRING, the refuse branch, the area-null line and the pitched_b plant.

integration#9 NIT | backlog/tasks/task-132 - 3.4-Houseplex-detached_houseplex_2_4-ordered-headline-list-in-row-presentation.json-....md:198 | task-132 Files has project.ts, the generators and report-roof-pair.logic.test.ts. It has no catalogue file and does not edit increment5-fitted-family.logic.test.ts (:492 "This card does not edit..."). So there is no file collision with task-130, and task-132 depends on task-130 (:190-192, :283-284).
The consumer reads the key with the same bare-id + headline: strip (:336), and its R0 (:521) has the same revision issue as integration#2.
Wording agrees across both cards: fitted base, pitched and null map to flat, pitched and refuse. No contradiction found.
customer-report-compute.logic.test.ts:261 STATIC_OK concerns report-compute.ts imports only. A catalogue import in project.ts does not trip it. seed-shas.ts already imports the catalogue JSON.

integration#10 NIT | backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130-RR-0763.md:55 | task-507 edits catalogue.js, which hashes the catalogue, but touches no seed file. Its Files line has no layer3-catalogue.json and no fitted-family test, so no overlap with the pairing line.
The shared file is Spec 78 only, which is a doc merge point.
task-503 and task-143 have no overlap. task-503 has no seed or fitted-family test on its Files line. task-143 has no Files line. task-143 card:96 FINAL ORDER has task-130 folding at step 5 before GO-2 at step 8, consistent with the plan's "no second arm" STOP.

integration#11 NIT | docs/reports/loop-records/1/round-91.json | The plan's prereg and loop-record claim for round-loop1-91 and the MB-117 panel are on the Files line (panels/MB-117.json, prereg-MB-117-1.json). The pairing line's expected-move text is in the card at :517 and :338-342. I did not open the prereg JSON itself, only the card's statement that it carries the line.

UNVERIFIED
- That validateCatalogue, the lexicon check and the name-space check accept an unknown fitted_family child. I read only the code, since no test could run. The plan's STOP at D is the right guard.
- The contents of prereg-MB-117-1.json and the MB-117 panel, not opened.
- The live-revision selection for P1 (see #2). I did not check whether any helper already exposes it.
- Whether the four report-capture goldens and the 104 fixtures reference the catalogue key. The plan says the key is not in FP_FILES (scripts/surfaces/report-checks.mjs:22-28). I did not re-read that file.
- The exact post-508 line numbers of the fitted-family test.
- The full text of the Files line past the visible span.

STATUS: DONE
