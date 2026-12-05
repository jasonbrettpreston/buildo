# Review context for task-508 (3.1) written 2026-12-05 by backlog-brief.mjs (round 11)

## Task
task-508 McEngine: houseplex with fewer than 2 units is not buildable, the floor on the headline floor area behind its own switch, with the stored minimum houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763)
status: RUNNING · milestone: m-4 · assignee: @lane-mcengine508 · labels: 3, plan:3.1, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, comp:DN, R05, LANE-ENGINE

## Description
What it brings, in plain words:
- (1) A houseplex that would fit fewer than 2 units is not buildable under the houseplex definition (800.50(181)). This sits behind its own on/off switch, formula:unit_count:increment_3.
- The houseplex headline floor area (gfa_max_m2, the scenario's principal envelope field) reads not buildable, so it is hidden.
- The per-unit area reads not buildable too. It no longer breaks on 0 units.
- When the unit count itself cannot be evaluated, the floor is taken as not holding (Spec 133 m.169). The headline keeps today's value, and the unit count row shows its own not-evaluated reason.
- The unit count row is unchanged.
- (2) The minimum of 2 units is a stored setting, houseplex_min_units = 2 (pinned: min = max = 2, on_invalid fail). It comes with:
- migration 339, written by the lane and not applied;
- a seed row with its admin declaration;
- an entry in the step descriptor, and its entry in the step's vocabulary grandfather list;
- a catalogue setting;
- a dated note on the LC-65 row of Spec 131.
- The old key of migration 286 stays retired (migration 313).
- Cut from task-130 on 2026-12-04 (RR-0763). task-130 keeps the secondary-suite size rows. The order is this card, then task-130, then task-507, one directly after the other on the engine lane.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0763 (:3975), 2026-12-04: "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures ... 2. task-130: cut the houseplex floor and its migration into its own card? 3. Database run: one typed GO covering migration 338 and the new migration, if ready together? yess to all" (decision-346).
- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes". Ruled (:3947):
- A: a new stored setting (non-retired key), with its migration, seed row and admin declaration;
- B: the count is dropped, so this card only hides the row.
- The floor: Spec 78:852, "Fewer makes the row `not_buildable:800.50(181)`". Spec 131 LC-65 (:95): "houseplex_min_units = 2 is a pinned logic variable."
- Open, RR-0765: is the houseplex garden-suite engine type (detached_houseplex_garden_suite) also hidden when the houseplex fits fewer than 2 units?
- This card is written for the yes arm.
- The plan gives the no arm in one marked paragraph. The no arm needs a small engine-code change, which needs a ruling.

Not in scope:
- The count of hidden scenarios. task-507 builds it, and task-507 depends on task-508.
- The suite size rows (task-130).
- The page and the scenario-level hide (task-132).
- vocab.json, and any engine code.
- Applying migration 339 to any database.

Operator-visible dependency for the database card task-143. Once this card's code is in, three things refuse on any database that lacks migration 339:
- The step declares houseplex_min_units, so a step run refuses before compute (scripts/lib/step/config.js:38, "A DECLARED NAME WITH NO `logic_variables` ROW ALSO THROWS").
- The web report compute resolves the same descriptor on every request (src/lib/parcels/report-compute.ts:109), so live reports refuse too.
- The cloud pre-dispatch check (scripts/analysis/cloud-pre-dispatch.mjs:43) wants a row for every seed key, so every step's dispatch is refused.
- So migration 339 is applied before this code reaches any database that serves reports or runs steps:
1. rehearsed on the test stack;
2. then applied on dev before, or with, the deploy of this code.
- One typed GO may cover migrations 338 and 339 if both are ready together (RR-0763 (3)). The GO is still the operator's own typed words at the time.

Depends on: task-495 (folded, 508dbef03). This card builds before task-130 (the ordinal is directly before it), and task-507 builds after both.
- Report files move with this card: report-v2.decl.json, the 104 fixtures and web_landing.sample.json, all hash-only. Whichever of task-506, task-508 and task-130 folds later re-computes the catalogue and switchboard sha pins and re-runs the four report generators (plan section 0).

Queue rows:
- MB-118 is already written at .cursor/MCBYLAWS-QUEUE.md:1067; line 27 now leads with MB-119.
- MF-118 is the next free McFrontend id, for the regenerated report declaration and fixtures.
- The orchestrator claims mig-339 (present in the ledger), round-244 (MB prereg), round-245 (MF prereg) and the loop record round-90.

Size: GUESS about 78,000 to 86,000 characters of review diff, so two review parts expected. The 104 report fixtures are exempt from the review diff (scripts/analysis/rule-lists.json:255).

Findings carried from task-130 plan review round 1 (the full list is in the plan, section 10): plan-compliance-agents-s5-1to3#2, plan-compliance-agents-s7-s11#4, plan-compliance-bylaw-133-p1#1, plan-compliance-bylaw-133-p2#3, plan-compliance-bylaw-133-p3#1, plan-compliance-bylaw-133-p3#2, plan-compliance-inc-3#3, plan-compliance-ms-3#2, plan-compliance-plan-protocol#1, plan-compliance-plan-protocol#6, plan-compliance-step-132#1, plan-compliance-step-132#5, plan-compliance-step-132#7, plan-compliance-surface-136#1, plan-engineering-eng-all#4, plan-error-paths#1, plan-error-paths#2, plan-ux#2, integration#5, reality-check#5, reality-check#6, regression#2, regression#3, regression#5, regression#7.

Acceptance (this card):
- Switch on, on a houseplex with 0 or 1 units: gfa_max_m2 is not_buildable, reason null, clauses exactly ['800.50(181)']. unit_area_m2 carries the same, and unit_count stays computed.
- Switch on, with a unit count that is not evaluated: gfa_max_m2 keeps today's value (m.169).
- Switch on, the other types:
- the house and suite types keep today's values;
- Option 5 (Garden Suite + Detached house, detached_house_garden_suite) does not move;
- the houseplex garden-suite engine type (detached_houseplex_garden_suite), which no report option shows, carries the floor (RR-0765, yes arm).
- Switch off: every row equals today's, except the stored settings hash and the one consulted switch entry.
- houseplex_min_units = 2 is stored: migration 339 written and not applied, with its text test; the seed row with its admin declaration; the descriptor entry; the grandfather entry; the catalogue setting.
- The settings tests are green, and the retired key stays retired.
- Every test change is a named re-pin, and every generator --check is green inside the build commit.
- The lane applies no migration.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-118-1.json, docs/reports/panels/MF-118.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-118-1.json, docs/reports/panels/MB-118.json, migrations/339_layer3_houseplex_min_units.sql, src/tests/migration-339-houseplex-min-units.infra.test.ts, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/logic_variables.json, scripts/compute-maxbld-scenarios.descriptor.json, scripts/analysis/gates/closed-bounds.mjs, src/tests/r-de-vocabulary.logic.test.ts, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/131_lot_configuration_policy.md, docs/specs/01-pipeline/133_bylaw_handbook.md, docs/specs/01-pipeline/122_split_manifest.json, src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/footprint-switch.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-reading-run.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment4-suite-gain.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, src/tests/bylaw-m72-forms.logic.test.ts, src/tests/bylaw-mb27l2-mech-attic.logic.test.ts, src/tests/control-panel.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-90.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, scripts/analysis/rule-lists.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-118-2.json, src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

## Acceptance criteria

## Implementation Plan
#### PLAN-508-v4. task-508: the houseplex unit floor on the headline floor area, and the stored minimum houseplex_min_units = 2 with migration 339 (cut from task-130, RR-0763; plan review round 1 folded)
Lane mcengine508, engine lane. Type build.
- What changes: the catalogue, the switchboard, the settings seed, the step descriptor, the step vocabulary grandfather list, and one migration with its text test. The migration is WRITTEN, NOT APPLIED. No engine code.
- Execution provider: claude. CLAUDE.md:11 downgrades any step that touches migrations.
- This plan stands alone for its round 2 review. Round 1 is GROUNDER-PLAN.md (Board-Rule-B3): 43 confirmed, all folded here; 8 conflicts, which wait on RR-0765.

#### 0. Head and order
- Board head: 60f9ac64d. Cites were read at 508dbef03, re-checked at ed895ea2e by file list, and re-read where this round's ruling cites them.
- Build order: this card, then task-130, then task-507. Nothing goes between them on the engine lane (RR-0763 reading). This card goes first for three reasons:
- task-507 counts what it hides;
- migration 339 reaches the database card task-143 earliest;
- task-130's count re-pins start from this card's folded values.
- Dependency: this card depends on task-495 (folded). task-130 and task-507 depend on this card.
- A report file here means a file that carries the fingerprint of a report schema file (scripts/surfaces/report-checks.mjs:21-28, FP_FILES): report-v2.decl.json itself, the 104 fixtures under src/tests/fixtures/report-page and src/tests/fixtures/surfaces/report, and web_landing.sample.json.
- MB-27L2-G-STOR.json is a storage gate, re-bound by table_version. It is not a report file.
- The report declaration, the 104 fixtures and web_landing.sample.json move with this card, hash-only:
- the declaration hashes the raw catalogue and switchboard text (scripts/surfaces/_schema/seed-report-v2.mjs:55, :60, :567);
- each fixture carries the declaration's hash.
- The fixtures are exempt from the review diff (scripts/analysis/rule-lists.json:255). The declaration and the landing sample are not.
- Fold-order rule with task-506 (LATER, directly after task-500) and task-130. The card that folds later:
- re-computes the catalogue and switchboard sha pins (layer3-catalogue.logic.test.ts:46, :59); a sha cannot be merged by arithmetic;
- re-runs, on the board's side of the merge, these four generators in this order, each followed by its --check:
  1. node scripts/surfaces/_schema/seed-report-v2.mjs --write
  2. node scripts/analysis/report-schema.mjs --write
  3. npx tsx scripts/surfaces/report-capture.ts
  4. npx tsx scripts/surfaces/report-page-capture.ts
- The landing sample starts from the board's copy.
- At launch, cites are re-read at the launch head. Rows are named by id, never by line.

#### 1. Rules quoted first
- Spec 78:852: "A houseplex needs at least 2 units, one *"entirely or partially above another"* (800.50(181)(D)). Fewer makes the row `not_buildable:800.50(181)`."
- Spec 133 m.169 (docs/specs/01-pipeline/133_bylaw_handbook.md:379): "A condition no data can decide is taken as not holding, and its impact is disclosed."
- RR-0758 (MD:3945, :3947):
- A: a new stored setting under a non-retired key, with its migration, seed row and admin declaration;
- B: counted is dropped; the card only hides.
- RR-0763 (MD:3975): the floor and its migration are their own card; one typed GO may cover 338 and the new migration.
- RR-0765 (open): whether the houseplex garden-suite engine type is also hidden below 2 units. This plan is the yes arm; the no arm is in section 2.5.
- Option 5 is the garden suite with a detached house: scripts/surfaces/_schema/report-v2-seed/page-text.json:113, "Garden Suite + Detached house" (RR-0764).
- Its engine type is detached_house_garden_suite, bt_units 1, and it does not move.
- The report options o1 to o8 (page-text.json:104-121) name no houseplex with a garden suite.
- The old key stays retired:
- migration 313:24 deletes it;
- the descriptor lists it in config.retired (:375);
- no-retired-import.logic.test.ts:44 and retired-rows.logic.test.ts:61-75 pin it.
- The new key houseplex_min_units is the name Spec 131 LC-65 (:95) and Spec 133 lc.65 use.
- No scenarios_not_buildable counter exists in scripts or src (compute library :321, :396; catalogue.js:15). The count is task-507's.
- Changing a test assertion or an oracle case is a ruling (.cursor/MCBYLAWS-QUEUE.md:107).
- This card adds switch and bt_units inputs as named re-pins, as B5B-4 did (increment2-revisions.logic.test.ts:90, :97).
- It adds new cases, and changes no existing assertion.
- Database jobs: Spec 137:122, Rule 9. Card type: Spec 137:209. Size: Spec 137:209.
- New migrations: docs/specs/00_engineering_standards.md:348-349 (sqlfluff lint and scripts/validate-migration.js).

#### 2. What is built
#### 2.1 The floor
- The unit_count base row is unchanged: envelope false, with its expression, clauses and switch (layer3-catalogue.json:282).
- The floor is a revision on the principal envelope field gfa_max_m2 (layer3-catalogue.json:238). It is the row's second revision, appended after increment 2, with increment "3", behind the new switch formula:unit_count:increment_3.
- Expression: `if(bt_units > lv(houseplex_min_units) and best_of(lv(houseplex_min_units) − unit_count; 0 units) > 0 units; 0 m2; best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: min(storeys_max × footprint_max_m2; l2(fsi) × lot_area_m2; l2(gfa_m2))))`.
- The else branch is the increment-2 expression, verbatim, as the narrow-lot revision copies its own (layer3-catalogue.json:233).
- clauses ["800.50(181)"], rules ["LC-65", "M-476"], example_ids of case (e).
- A unit count that is not evaluated: the floor is taken as not holding (m.169). This uses existing functions only.
- best_of drops a not_evaluated or not_buildable candidate (evaluate-l3.mjs:161-163, :170-178). When unit_count is not evaluated, the candidate lv(houseplex_min_units) − unit_count is dropped and the literal 0 units wins, so 0 > 0 is false.
- When unit_count is a number u, best_of gives max(2 − u, 0), which is above 0 exactly when u < 2.
- The grammar takes best_of in any expression position (dsl.mjs:12, :239-257), and a comparison evaluates expressions (evaluate-l3.mjs evalCondL3, cmp).
- The impact is disclosed by unit_count's own not_evaluated row and reason, which the page shows (states.shown, seed-report-v2.mjs:644). The headline keeps its increment-2 value.
- This is a reading of the code, not an execution. If validateCatalogue or the unit check refuses best_of inside a comparison at C, STOP and ask: no other existing form expresses m.169 here, and no function is invented.
- Why the status is exact:
- A revision carries its own clauses (rows.js:394).
- An envelope row with a value of 0 m2 returns not_buildable with [the Layer 2 clauses read, the formula clauses] (rows.js:415-417).
- The taken branch reads a fact, a setting and a row, and no Layer 2 cell (if is lazy, evaluate-l3.mjs:541-545).
- Result: status not_buildable, reason null, clauses exactly ['800.50(181)'].
- The clause move on other types. Computed rows carry no clauses (rows.js:185). But a house or suite headline that is not_buildable from a zero value now cites 800.50(181), from the revision, instead of 10.20.40.40(1). A house-type zero-value case comparing clauses pins it (case (h)), and the Spec 78 note states it.
- The type guard. A revision has no building_type: activeFormula (rows.js:388-398) takes the latest switched-on revision for every type that runs gfa_max_m2. bt_units is (building-types.json:5-10 and the renovation rows):
- 4 on detached_houseplex and detached_houseplex_garden_suite;
- 2 on the suite types;
- 1 on the house types and on the six renovation types (units 1, guard false).
- and3 is lazy, and a false ends it (evaluate-l3.mjs:224-232).
- Where bt_units comes from. The run supplies it as the building-types row's units (compute library :423-425). A hand-built input without neighbours reads no bt_units fact (rows.js:354), so its first operand is not evaluated. What follows from that:
- and3 then reads the second operand.
- units_max reads bt_units, so unit_count is not evaluated, the best_of test is false, and the floor does not hold (a later false is decisive).
- Only an input that injects units_max below 2 with no bt_units goes not_evaluated, reason missing_input:bt_units.
- The houseplex garden-suite engine type (RR-0765, yes arm):
- unit_count is read by id and evaluated in that type's run, because computeRowIn has no type filter (rows.js:439, :552). The run takes bt_units 4 (compute library :425) and the principal houseplex cells (:381).
- So below 2 units that type's gfa_max_m2, as read by addon_main_gfa_m2 (:294), is not_buildable ['800.50(181)'], and its split outputs are refused (split.js:250).
- No report option shows that type.
- Golden values (the golden-25 key, src/tests/fixtures/layer3/golden-25/expected.jsonl):
- the houseplex holds 4 units on 24 lots;
- A0166 has units and gfa not evaluated, and its headline is already not evaluated today.
- The header comment at increment3-units-branches.logic.test.ts:5 ("Lane T: every golden lot reaches units = 4") is stale: this header comment is stale for A0166. The new cases do not rely on it.
- STOP if any golden houseplex gfa_max_m2 changes status, value or reason with the switch on.
- The switch, formula:unit_count:increment_3, restores today's rows but does not remove the declared-setting dependency: the code still needs migration 339's row (section 2.2).
- activeFormula consults increment_3 (off), then runs increment 2. The in-memory rows equal today's except the one consulted switch entry (rows.js:391-392).
- The rollback switch for the floor is formula:unit_count:increment_3.
- increment_2 off no longer reverts while increment_3 is on.
- The latest switched-on revision is taken (rows.js:388-398), so with increment_3 on, turning formula:gfa_max_m2:increment_2 off still reads the copied increment-2 formula, not the increment-1 formula (switchboard.json:75 says "off reverts to the increment 1 formula").
- A red case pins this limit (case (k)), and the Spec 78 note states it.
- Tests that switch increment_2 off to read increment 1 also switch increment_3 off.
- Cycle check. topoOrder orders a row after its revisions' reads (catalogue.js:90-91). The readers of gfa_max_m2 are unit_area_m2 (:284) and addon_main_gfa_m2 (:294), and neither is in unit_count's chain. STOP if a cycle forms.
- What follows:
- unit_area_m2 reads gfa_max_m2, and nb dominates (evaluate-l3.mjs:61-69). So 0 units gives not_buildable, not division_by_zero.
- houseplex_bedrooms is unchanged.
- The not-shown source is already there: report-presentation.json:78 (hidden list), :18 (the not_buildable text) and seed-report-v2.mjs:643. No new copy.

#### 2.2 The stored setting houseplex_min_units
- unit units, value 2, min = max = 2. on_invalid fail is set in the seed and the descriptor, as the retired row's value and bounds were (migration 286:15 holds the description only).
- Migration: migrations/339_layer3_houseplex_min_units.sql. 339 is free (the highest is 338), and the orchestrator claims it. Its form is 338's, not 330's:
- `-- UP`, `BEGIN;`, one INSERT with the INSERT column list (variable_key, variable_value, variable_value_json, description), the row ('houseplex_min_units', 2, NULL, '<the seed description, quotes doubled>'), ON CONFLICT (variable_key) DO NOTHING; then `COMMIT;`;
- a comment-only `-- DOWN` (migrations/338_nearby_coa_reach_settings.sql:16-34).
- (330 has the same four columns with no transaction; 286 has three columns.)
- The header says WRITTEN, NOT APPLIED (286:7, 313:9) and never writes the retired key whole.
- It passes validate-migrations.sh and check-migration-down-comments.sh, and runs through sqlfluff lint --dialect postgres and node scripts/validate-migration.js in D.
- Migration text test: src/tests/migration-339-houseplex-min-units.infra.test.ts reads the migration as text, with no database, in the form of src/tests/migration-338-nearby-coa-reach.infra.test.ts. It checks:
- exactly one INSERT, with the four columns and the one key;
- the value equals the seed default;
- the description is byte-identical to the seed;
- ON CONFLICT DO NOTHING, no UPDATE, one BEGIN/COMMIT, and a comment-only DOWN.
- Each red plant is an in-memory copy of the text, never a file edit.
- Seed: a scripts/seeds/logic_variables.json entry beside its siblings (:10-17). It has:
- default 2, type number, min 2, max 2;
- a description citing 800.50(181), LC-65, RR-0758 and migration 339;
- admin `{"hidden": "internal"}`, as the siblings carry.
- Descriptor, config.logic_variables: `{ "name": "houseplex_min_units", "min": 2, "max": 2, "on_invalid": "fail" }`, after houseplex_unit_min_net_m2 (:339).
- Vocabulary gate. The key is not in the slug form, so step-validate reports it until it is listed (scripts/analysis/gates/closed-bounds.mjs:168-176).
- The key joins the compute_maxbld_scenarios grandfather list at closed-bounds.mjs:84, after houseplex_unit_min_net_m2, as its siblings did.
- The reason is written beside it: the name was given by Spec 131 LC-65 and ruled by RR-0758, and the slug-form name is the retired key.
- src/tests/r-de-vocabulary.logic.test.ts gains a case: the descriptor's houseplex_min_units raises no R-DE (v) violation, and a planted new name outside the form still does.
- Catalogue settings (:195-226): `{"id":"houseplex_min_units","unit":"units","citation":"800.50(181), (181)(D); Spec 78:852; LC-65; RR-0758; migration 339; pinned 2","rules":["LC-65"]}`.
- Spec 131: a dated note on the LC-65 status cell (:95). It names the landed pins, the settings-drift pinned list and the control-panel expected keys, so that LC-65 is no longer OWED under M-452 (69a:599). Spec 131 is on the Files line.
- How the engine and the web read it:
- every catalogue setting needs a validated ctx.config value (compute library :600-601);
- scripts/lib/step/config.js:38 and :260 throw on a declared name with no row;
- the web report compute resolves the same descriptor per request (src/lib/parcels/report-compute.ts:109);
- cloud pre-dispatch arm 5 wants a row for every seed key (scripts/analysis/cloud-pre-dispatch.mjs:43), so every step's dispatch is refused until 339 is applied on that database.
- So migration 339 is applied before this code reaches any database that serves reports or runs steps.
- With 339 applied and the switch off, values equal today's.
- The stored settings hash moves (descriptor :165), so stored rows are rewritten with equal values.
- After the lane (the orchestrator's and the operator's work; the hand-off to task-143):
1. Before the output review approves, the orchestrator runs migration 339's INSERT and the commented DOWN through a parse test on the test stack, in a rolled-back transaction (08_agents.md:488). The lane has no database.
2. The test-stack rehearsal with the real hooks (Spec 137:122; MCINC-7), recording the measured one-row write.
3. The operator's own typed GO for dev, in the RR-0743 form, which may cover 338 and 339 together (RR-0763 (3)).
4. 339 is applied on each database before this code is deployed to it, or with that deploy.
- Lanes run no database, so the type stays build.

#### 2.3 Switchboard
- One formula row: formula:unit_count:increment_3, state on. Its reason says it is the floor's rollback switch, and that while it is on, formula:gfa_max_m2:increment_2 off does not revert. No reading row.

#### 2.4 Spec notes (prior text kept)
- Spec 78: one dated note at the end of P5.10, after the task-495 note (:1234) and before P5.10a. It covers:
- the revision and its switch, and the m.169 reading;
- the guard, and that no report option shows the houseplex garden-suite type;
- the increment_2 limit and the rollback switch;
- the 800.50(181) clause on a house or suite headline that is not_buildable from zero;
- houseplex_min_units and migration 339, and the run and the web refusing without it;
- RR-0758, RR-0763 and RR-0765, verbatim;
- that the count is task-507's.
- Spec 131: the LC-65 note (section 2.2).
- Spec 133 is regenerated: node scripts/generate-bylaw-handbook.mjs --write, then --check.
- Spec 133 is 139,896 bytes against a cap of 140,000 (docs/specs/01-pipeline/122_split_manifest.json:69-70).
- Expected move: lc.65 leaves the OWED list and its status cell changes, a change of a few bytes.
- If --write measures above 140,000, D carries a reviewed cap raise in 122_split_manifest.json (max_bytes 140000 → 150000). Why: a generated spec grows with each built row, the R-GU form the cap's own why names. It is named in the output review.

#### 2.5 If the operator answers no (RR-0765)
- The no arm means the houseplex garden-suite engine type is not hidden; only detached_houseplex is.
- No existing fact or form tells detached_houseplex from detached_houseplex_garden_suite:
- both have bt_units 4 and units_floor 1 (building-types.json:6, :9);
- a revision has no building_type (rows.js:388-398).
- So the alternative is one engine-code change, which needs its own ruling because this card says no engine code:
- the revision gains `"building_type": ["detached_houseplex"]`;
- activeFormula (rows.js:388-389) skips a revision whose building_type list does not include inputs.buildingType;
- the bt_units test is then dropped from the expression.
- Cases that change under the no arm:
- case (h)'s garden-suite case flips to "unchanged";
- one new case pins that the revision is skipped on every other type;
- the Spec 78 note and the acceptance line on that type change.
- Everything else stands.

#### 3. Work guard
- No catalogue row is added, so W3b (369 × 5 = 1,845 against 1,870) does not move.

#### 4. Data source (trap 8)
- The floor reads stored Layer 2 cells, unit_count's rows and houseplex_min_units.
- The setting holds a value on a database only after migration 339 is applied: not on dev yet; on the test stack at the rehearsal. The seed row gives it a value in the in-memory tests.

#### 5. Tests first (red, then green)
The failing tests are written here, case by case.

Extended: increment3-units-branches.logic.test.ts, after the house-type case. It uses inputs() (:38-46, with neighbours bt_units 4) plus injected gfa_flat_m2, gfa_pitched_a_m2 and gfa_pitched_b_m2 and the l2 fsi cell, so gfa_max_m2 is computed. Every below-2 input is the planted 0-unit fixture or the planted 1-unit fixture, never a named lot.
- (e), the exact status, reason and clauses, hand-derived:
- The planted 0-unit fixture: F = 30, so floor(0.9 × 30 ÷ 30) = 0 on every floor and in the basement.
  - Switch on: gfa_max_m2 not_buildable, reason null, clauses ['800.50(181)'], value null; unit_area_m2 not_buildable, clauses ['800.50(181)']; unit_count computed 0.
  - Switch off: unit_area_m2 not_evaluated with reason division_by_zero (status with reason, not a throw; evaluate-l3.mjs:64, :84), today's behaviour, which no existing test pins.
- The planted 1-unit fixture (case A, units_max injected 1): the same switch-on result, with unit_count computed 1.
- 2 units (units_max 2): gfa_max_m2 equals the same case with the switch off.
- (f), all three unit rows not evaluated (units_flat, units_pitched_a, units_pitched_b injected not_evaluated, reason R):
- unit_count is not_evaluated R (evaluate-l3.mjs:166, :178).
- Switch on: the floor is taken as not holding (m.169), so gfa_max_m2 equals its switch-off value (status, value, flags, clauses) and is not not_evaluated.
- unit_count's own row shows reason R.
- (g), switch off equals today, over the golden houseplex lots (golden25-harness.ts goldenBatch) and the planted 0-unit fixture.
- The baseline of (g) is (a) the seeds with the revision removed (an in-memory catalogue copy without revisions[1]) and (b) the golden-25 key.
- Status, value, reason, flags, clauses and trace are equal. The switches lists differ by the one consulted entry.
- The value assertions are green-both. (g) reds at C on its switches assertion: the entry {id formula:unit_count:increment_3, state off} is absent before D adds the revision.
- (h), the guard:
- Switch on, detached_house and house_with_secondary_suite gfa_max_m2 equal their switch-off values on the golden lots, and no unit_count read appears in their trace.
- A house-type zero-value case comparing clauses: a planted detached_house input whose increment-2 value is 0 m2 gives not_buildable with clauses [the Layer 2 clauses read, '800.50(181)'] where the switch-off run gives 10.20.40.40(1). This is the stated move.
- The guard is true on exactly detached_houseplex and detached_houseplex_garden_suite.
- An input with no bt_units and no injected units_max keeps today's value. With units_max injected below 2 and no bt_units, the result is not_evaluated, missing_input:bt_units.
- Red-first, switch on, detached_houseplex_garden_suite with the planted 0-unit fixture: gfa_max_m2 in that run is not_buildable ['800.50(181)'], and addon_main_gfa_m2 is not_buildable with the same clauses (RR-0765, yes arm).
- detached_house_garden_suite (Option 5) is unchanged.
- (i): case (i) reads the golden-25 key (expected.jsonl), not the header comment.
- Every computed golden houseplex unit_count is 4. A0166 is not evaluated in units and gfa.
- admin-report-preview-live.logic.test.ts stays green beside case (i): it computes golden houseplex rows from the seeds (:377).
- (i) is green-both, and also in the prereg.
- (j): the else branch text equals the increment-2 expression. validateCatalogue accepting the new revision is red-first (catalogue.js:185).
- (k), the limit: switch on, increment_2 off, gfa_max_m2 is the increment-2 value, not the increment-1 value. Red at C.
- The detached_house case stays.
- Locks are proven both ways: red at C, green at D, except the green-both value assertions named above.

New text test: src/tests/migration-339-houseplex-min-units.infra.test.ts (section 2.2). Red at C: the file is absent.

Vocabulary: r-de-vocabulary.logic.test.ts, the houseplex_min_units case (section 2.2). Red at C.

Re-pins (named, B5B-4 form):

| file | what | value |
|---|---|---|
| increment2-revisions.logic.test.ts:53 | revised list | unchanged |
| increment2-revisions.logic.test.ts:65 | gfa_max_m2 revisions length | 1 → 2; revisions[1] is increment "3", switch formula:unit_count:increment_3 |
| increment2-revisions.logic.test.ts:124 | increment_2 off | + 'formula:unit_count:increment_3': 'off' |
| footprint-switch.logic.test.ts:115 | the same | the same |
| option-runs.logic.test.ts:351 | the same | the same |
| bylaw-switchboard-confidence.logic.test.ts:140 | the same | the same |
| layer3-catalogue.logic.test.ts:46, :59 | the catalogue sha (:46) and the switchboard sha (:59) | re-computed from the D bytes, hash-only; buildingTypes does not move; logic_variables.json is not pinned there |
| switchboard.logic.test.ts:41 | count | 195 → 196 |
| settings-drift.logic.test.ts:46-58 | pinned list | + ['houseplex_min_units', 2] |
| control-panel.logic.test.ts:72 list | keys | + houseplex_min_units after :205 |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | table_version | table_version re-pins on the task-495 precedent (commit 2230db3cb); only table_version moves and no accuracy floor changes |

The bt_units list, exact (11 files). These are the files that compute gfa_max_m2 from inputs that may lack bt_units. option-runs (:324) and increment2-worked-examples (:82) already supply bt_units and are not on the list.
- The 11 files:
- the eight engine tests: increment2-revisions, footprint-switch, increment3-reading-run, increment4-suite-gain, increment5-fitted, increment5-fitted-pitched, increment5-fitted-walls, increment5-fitted-family;
- three bylaw tests: bylaw-switchboard-confidence, bylaw-m72-forms, bylaw-mb27l2-mech-attic.
- Each file's edit: expected none. Without bt_units, units_max and so unit_count are not evaluated, the floor does not hold, and the value is today's (section 2.1).
- If one goes red at D, its edit is to add bt_units from the type's row to that input (neighbours { ..., bt_units: 1 } for a house input, 4 for a houseplex input), as a named re-pin.
- Any red outside these 11 files and the table: STOP.

Kept green, unedited:
- determinism (no row added), layer3-catalogue :121 (150), customer-report-compute, runner-plan, runtime-loader, increment5-work-guard, golden-25;
- src/tests/report-record.logic.test.ts and src/tests/report-record.infra.test.ts, and admin-report-preview-live.logic.test.ts;
- the settings registry test src/tests/logic-vars-registry.infra.test.ts (after npm run logic-vars-docs), logic-var-admin-declarations, retired-rows, no-retired-import, seed-p5-9-p5-12, phase3-code-link;
- bylaw-switchboard-confidence :109.

#### 6. Generated outputs (all run inside D, each then its --check)
| output | generator |
|---|---|
| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write (the table_version hashes every seed file, :12) |
| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | table_version re-pins (section 5) |
| logic-variables-registry.md | npm run logic-vars-docs |
| maxbld-report-field-inventory.md / .json | node scripts/analysis/report-fields.mjs --write |
| 133_bylaw_handbook.md | node scripts/generate-bylaw-handbook.mjs --write (size check, section 2.4) |
| report-v2.decl.json, catalogue-fields.json | node scripts/surfaces/_schema/seed-report-v2.mjs --write (the decl moves by hash; catalogue-fields and the presentation and rulings files are expected byte-equal) |
| schema md / json / types | node scripts/analysis/report-schema.mjs --write |
| the 104 fixtures and web_landing.sample.json | npx tsx scripts/surfaces/report-capture.ts and npx tsx scripts/surfaces/report-page-capture.ts |
| maxbld-field-lineage.json | node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check |
| loop record round-90 | node scripts/analysis/mcbylaws-loop/loop-gate.mjs, written once, last |

- Any drift outside this table: STOP.

#### 7. Commits
- O1, orchestrator:
- the Description;
- the MB-118 row is already at .cursor/MCBYLAWS-QUEUE.md:1067; line 27 now leads with MB-119, re-read at launch;
- the MF-118 row (MCFRONTEND-QUEUE.md:5 reads MF-118);
- claims: mig-339, round-244 (MB), round-245 (MF), round-loop1-90;
- plan review round 2, then OPT (RR-0695).
- A: the MF prereg and panel record, with the task file. They cover the hash-only moves of the decl, the fixtures and the landing sample. Message: `docs(135_mcfrontend_decisions_register): MF-118 prereg and panel record (task-508 commit A)`.
- B: the MB prereg alone, with the task file. It carries rules[] and the hand-derived lines of cases (e), (f) and (i). Message: `docs(69a_mcbylaw_register): MB-118 prereg 1, committed alone with the task file (task-508)`.
- C, red: units-branches cases (e) to (k), the migration 339 text test, the vocabulary case and the task file. Refused at (e), (f), (h), (j), (k), the text test and the vocabulary case. Save red.out.
- D, build. Order:
1. migration 339, then sqlfluff lint --dialect postgres and node scripts/validate-migration.js;
2. its text test;
3. seed → descriptor → closed-bounds → catalogue → switchboard;
4. the Spec 78 and Spec 131 notes;
5. tests and re-pins;
6. the generators of section 6, each with its --check;
7. panels;
8. the loop record, last.
- Subject: `feat(78_optimal_lot_configuration): MB-118 houseplex unit floor and its stored minimum (task-508)`. Trailers: Spec-diff, Operator-Ruling, McBylaws-Task, McFrontend-Task, Task.
- Write no M-n, LC-n, R-XX, INV-n, BOOT-1 or "Spec 133 section m.N" token in the messages or trailers of commits A, B, C and D (cite-parse.mjs:11-13).
- After D:
- the full station suite;
- the orchestrator's migration 339 parse test on the test stack in a rolled-back transaction, before the output review approves;
- the output review;
- a separate grounder with the reality check;
- close at BUILT; fold as a merge.

#### 8. Report lines
- gfa_max_m2 and unit_area_m2 not_buildable on the houseplex: o3 hidden (states.hidden). The scenario-level hide is task-132's.
- The houseplex garden-suite type is shown by no option. No new binding.

#### 9. Size (Spec 137:209), GUESS, not measured
Source: task-495 measured +15.3% and card A +5 to +11%. The 104 fixtures are exempt from the review diff (rule-lists.json:255).

| part | chars |
|---|---|
| catalogue (revision, setting) | ~4,500 |
| switchboard (row, count pin) | ~2,000 |
| migration 339 + its text test | ~7,000 |
| seed + registry + inventory + descriptor | ~6,500 |
| closed-bounds entry + vocabulary case | ~1,500 |
| Spec 78 note | ~6,000 |
| Spec 131 note + Spec 133 | ~2,500 |
| cases (e)-(k) | ~13,000 |
| re-pins (revisions, four switch-off, two sha pins, settings-drift, control panel) | ~9,000 |
| version-only | ~5,400 |
| report decl + landing sample | ~2,500 |
| preregs + panels (MF-118, MB-118) | ~14,000 |
| total | ~73,900 |

- Calibrated: about 78,000 to 86,000. Two parts are expected (one only if measured under 80,000). The 160,000 stop is far off.

#### 10. Findings carried from task-130 plan review round 1
Each finding below is ruled CONFIRMED in docs/reports/reviews/task-130/GROUNDER-PLAN.md, folded in task-130 plan v2 and moved here by the split (RR-0763).
- How they close: only a finding graded DEFER may close by task.
- In task-130's triage, the ones graded CRITICAL, HIGH or MED close as ruling:RR-0763.
- The LOW ones there close as task:task-508 and are named in this card.
- In this card's own close, each closes as fixed:<sha of commit D>.
- plan-compliance-agents-s5-1to3#2: the floor off the unit_count base row (section 2.1).
- plan-compliance-agents-s7-s11#4: the revision behind formula:unit_count:increment_3 (section 2.1).
- plan-compliance-bylaw-133-p1#1: the switch-off row keeps today's status (section 2.1).
- plan-compliance-bylaw-133-p2#3: the same (section 2.1).
- plan-compliance-bylaw-133-p3#1: the lineage --check (section 6).
- plan-compliance-bylaw-133-p3#2: the floor on gfa_max_m2 (section 2.1).
- plan-compliance-inc-3#3: the exact clauses (section 2.1).
- plan-compliance-ms-3#2: switch off equals today (case (g)).
- plan-compliance-plan-protocol#1: the one consulted entry (section 2.1).
- plan-compliance-plan-protocol#6: no scenarios_not_buildable counter exists (section 1).
- plan-compliance-step-132#1: the else branch verbatim (section 2.1).
- plan-compliance-step-132#5: on_invalid fail, min = max = 2 (section 2.2).
- plan-compliance-step-132#7: case (e) exact status, reason and clauses (section 5).
- plan-compliance-surface-136#1: the taken branch reads no Layer 2 cell (section 2.1).
- plan-engineering-eng-all#4: the settings-drift pinned list (section 5 re-pins), and logic-vars-registry.infra.test.ts and logic-var-admin-declarations kept green (section 5).
- plan-error-paths#1: the rollback switch and the declared-setting dependency (section 2.1).
- plan-error-paths#2: case (f) (section 5).
- plan-ux#2: only the switch-on row reads 800.50(181) (section 2.1).
- integration#5: the admin declaration and its tests (section 2.2).
- reality-check#5: the rows.js:394 cite (section 2.1).
- reality-check#6: the seed-report-v2.mjs:643 cite (section 2.1).
- regression#2: the floor as a revision, and the switch-off test over the golden lots and the planted fixture (case (g)).
- regression#3: the principal envelope field; the count is task-507's (sections 1, 2.1).
- regression#5: the golden units (case (i)), with report-record.logic, report-record.infra and admin-report-preview-live kept green (section 5).
- regression#7: the revisions re-pin and the red-first validateCatalogue case (section 5).
- task-130's CONFLICT ids stay ruling:RR-0758 there.

#### 11. UNVERIFIED
- That the parser and the unit check accept best_of inside a comparison. This is read from dsl.mjs:12 and :239-257, not executed. Case (f) at C shows it; STOP if refused.
- Spec 133's size after regeneration (section 2.4).
- The operator's RR-0765 answer.
- The dev state; migration 339 is applied nowhere.
- That none of the 11 bt_units files goes red. The suite at D confirms it.
- Answered this round, kept as confirmations at D:
- unit_count is computed in the houseplex garden-suite run (rows.js:439, :552);
- the golden houseplex units are 4 on 24 lots, and A0166 is not evaluated.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: switchboard 195→196 and the two sha pins here; task-130 then moves 196→200 and re-computes the shas.
2: applies, §6 table and the Files line (decl, 104 fixtures, landing sample, migration text test, closed-bounds, Spec 131, the split manifest).
3: applies, §7: rows named in words; ids only MB-118 and MF-118; token classes stated for A, B, C and D.
4: applies, §0: head 60f9ac64d; build order 508 → 130 → 507; fold order with task-506 and task-130.
5: not applicable, the card adds engine rows only and no page-table key.
6: not applicable, the card edits no client component file under the chk3 globs.
7: applies, §5: the revisions :53/:65 lines, the four switch-off pins, the two sha pins, the 11-file bt_units list, the kept-green list.
8: applies, §4: houseplex_min_units holds a value only after migration 339 is applied.
9: applies, §6: the fixtures and landing sample are regenerated inside D from the board's copy.
10: applies, the Files line is only in the Description.
11: applies, §7: loop record written once, last.
12: not applicable, the card changes no page, screen or other user interface.
13: applies, §2.1: no new copy; report-presentation.json:18, :78.
14: applies, §10: every moved finding listed with how it closes; the count is task-507's.

Plan review round 1: 44 folded, 0 task, 8 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-508/GROUNDER-PLAN.md; triage docs/reports/reviews/task-508/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH ruling RR-0769
plan-compliance-agents-s5-1to3#6 MED folded The bt_units list, e
plan-compliance-agents-s7-s11#1 MED folded through a parse test
plan-compliance-agents-s7-s11#2 MED folded only a finding grade
plan-compliance-agents-s7-s11#5 MED folded The value assertions
plan-compliance-bylaw-133-p1#2 HIGH folded A unit count that is
plan-compliance-bylaw-133-p1#4 MED ruling RR-0769
plan-compliance-bylaw-133-p2#1 MED folded The rollback switch
plan-compliance-bylaw-133-p2#4 MED folded The bt_units list, e
plan-compliance-bylaw-133-p3#2 HIGH ruling RR-0769
plan-compliance-bylaw-133-p3#3 MED folded Each file's edit: ex
plan-compliance-inc-3#1 MED folded A house-type zero-va
plan-compliance-inc-3#4 MED ruling RR-0769
plan-compliance-plan-protocol#2 HIGH ruling RR-0769
plan-compliance-plan-protocol#3 MED folded option-runs (:324) a
plan-compliance-step-132#1 HIGH folded The key joins the co
plan-error-paths#1 MED folded restores today's row
plan-error-paths#2 MED folded increment_2 off no l
plan-error-paths#4 MED ruling RR-0769
integration#1 CRITICAL folded The report declarati
integration#2 HIGH folded the catalogue sha (:
integration#3 HIGH folded The key joins the co
integration#4 HIGH folded before this code rea
integration#5 MED folded every step's dispatc
integration#6 MED folded src/tests/migration-
integration#7 MED folded Spec 133 is 139,896
integration#8 MED folded a sha cannot be merg
integration#9 MED folded the eight engine tes
integration#10 MED folded A hand-built input w
reality-check#1 HIGH ruling RR-0769
regression#1 HIGH folded logic_variables.json
regression#5 MED ruling RR-0769
regression#12 MED folded The baseline of (g)

## Implementation Notes
Dated note 2026-12-04 (M-246, prior text kept; RR-0758 · task-508 · Backlog; operator, verbatim: "we do need it - A. If we need it the answer is yes B. Yes")

Dated note 2026-12-04 (M-246, prior text kept; RR-0768 · task-508 · Backlog; operator, verbatim: "yes. I believe the animation card for semi")

Dated note 2026-12-04 (M-246, prior text kept; RR-0769 · task-508 · Backlog; operator, verbatim: "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it")

Dated note 2026-12-04 (orchestrator, from the grounder's re-read of plan v4 at 6ba91d2a1; Board-Rule-B3; binding on the lane): (1) The operator answered the houseplex garden-suite question: RR-0769 section 2, yes (decision-349). Every place in the Description and the plan that reads RR-0765 as open is settled by it: the yes arm is the plan; section 2.5 (the no arm) is history and is not built. (2) Case (h) gains one assertion for the houseplex garden-suite type: the gain row (lc.33) for that type is stated and asserted at the planted below-2 fixture, or the test states with its cite that the gain comparison reads the base type's rows and is unaffected. (3) At commit C, before the revision exists, add a red-first test that parses the exact floor expression text with the Layer 3 parser and runs the row unit check against the real seed-derived units, asserting zero errors, and validates an in-memory catalogue copy that carries the revision; so cases (f) and (k) are red at C on behaviour and green at D. The grounder read the parser and unit check and expects them to pass (best_of passes over a not-evaluated candidate, evaluate-l3.mjs:175-184); it did not run them. If the parser or the unit check refuses the expression, the lane stops and reports; no function is invented.

Dated note 2026-12-04 (orchestrator, from the grounder's ruling of the front-end handbook lens at 6b36eec46; Board-Rule-B3; binding on the lane): (4) A stored headline stamped under the old formula stops being served after this card: stored rows carry the catalogue, switchboard and settings hashes, all three move here, so a stored record's stamp differs and it is recomputed (handbook fe.39). The report-record tests already on the kept-green list are the lock for this; no new test is needed. Say so in the section 2.2 text of the lane report. (5) The MF-118 queue row already exists in the McFrontend queue and its id is claimed in the id ledger; the Description and section 7 wording that calls MF-118 the next free id is out of date and is read as: the row exists, the claims are made.

2026-12-04 taken on the board at lane launch (lane mcengine508, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine508, branch wf2/mcengine508), RR-0240

2026-12-04 (lane mcengine508, session 1) measured before commit A, in memory on the golden 25 with the draft revision, setting, switch and seed row (not a test run; the plan section 11 UNVERIFIED items): (1) the exact floor expression parses with the Layer 3 parser and validateCatalogue reports 0 violations on a seed copy that carries it (0 before, 0 after); topoOrder gives 150 rows, no cycle. (2) The planted 0-unit fixture (F = 30): switch on, gfa_max_m2 not_buildable, reason null, clauses ['800.50(181)']; unit_area_m2 not_buildable ['800.50(181)']; unit_count computed 0; switch off, gfa_max_m2 computed and unit_area_m2 not_evaluated division_by_zero. (3) Golden 25 x 12 building types, switch on against today: status, value, reason, flags and clauses equal on every row; gfa_max_m2 differs in trace and switches only (the consulted entry, and on the houseplex the two readings unit_count rests on); the houseplex garden-suite rows differ in switches only; Option 5 (detached_house_garden_suite) does not move at all; unit_count appears in the gfa_max_m2 trace only on detached_houseplex. Switch off against today: every row equal in status, value, reason, flags, clauses and trace; gfa_max_m2 differs in switches only (the one consulted entry). (4) Golden houseplex unit_count is computed 4 on 24 lots; A0166 is not evaluated in units and gfa. (5) No ledger directories for round-245 and round-loop1-90 existed when the lane checked ~/Buildo-scratch/ids (mig-339 and round-244 did); the lane uses the numbers its brief assigns and reports the missing claims. (6) The gain row of note (2): only house_with_secondary_suite names a base_type in building-types.json, so no gain row is taken for the houseplex garden-suite type; case (h) asserts that with its cite.

2026-12-04 (lane mcengine508, session 1; grounder Board-Rule-B3 build ruling at 91fcbc2ef, build#1 and build#2, both CONFIRMED MED): (build#1) the worked example REG-11 is re-pinned in the runner, not the fixture: 'formula:unit_count:increment_3': 'off' joins the HEADLINE_ON constant of increment2-worked-examples.logic.test.ts (the B5B-4 form of increment2-revisions.logic.test.ts:97); examples.json is not edited and no Files entry is added; the Spec 78 note names the one losing combination (increment_2 off, increment_3 on and the three candidate-row switches off). (build#2) plan sections 2.2, 2.4 and 10 are read this way, the plan text not rewritten: the Spec 131 LC-65 note records that the lock landed (lower case build owed, prior text kept, the Enforced-by cell appended); lc.65 stays OWED in the generated register and in Spec 133 until the MB-79 generator reads the clearing note (bylaw-register.mjs:140; M-452 scope, 69a:599); no tool changes; the Spec 133 size move is the note only. Commit B: prereg-MB-118-1.json, round 244, increment 1, with the two oracle-door entries for the confidence-test line (bylaw-switchboard-confidence.logic.test.ts:140, M-476 CHAT-225.MCPROOF-6) and the five hand-derived oracle lines of cases (e), (f) and (i).

2026-12-04 commit C (red attempt, refused by design): units-branches cases (e) to (k) with the binding notes (2) and (3) cases, the migration 339 text test (file absent) and the r-de-vocabulary houseplex_min_units case, staged with the task file only; the refusal output is red.out in the lane report folder, committed with D.

2026-12-04 commit D (build): migration 339 written, not applied (node scripts/validate-migration.js rc 0; validate-migrations.sh and check-migration-down-comments.sh run in the hook; sqlfluff is not installed on this host, so its lint is UNVERIFIED); seed row, descriptor entry, grandfather entry, catalogue revision and setting, switchboard row; the Spec 78 note (with the losing switch combination of build#1) and the Spec 131 LC-65 note (lc.65 stays OWED, build#2); the named re-pins of plan section 5 plus the worked-examples runner constant (build#1); generators: Layer 2 input and amendment index (table_version 158d360a602b), the three table_version re-pins, the registry, the report field inventory, Spec 133 (139,896 -> 139,949 bytes, under the 140,000 cap, no cap raise), the report declaration (inputs hash only; catalogue-fields.json byte-equal), the reference schema (no change), the 104 report fixtures and the web landing sample; lineage --check clean; MB-118 panel record; loop record round-90 written last. The note's lock-landed sha is the commit that carries it, named in the lane report. Section 2.2 text for the report (binding note 4): a stored headline stamped under the old formula stops being served, because the catalogue, switchboard and settings hashes all move here and the stored stamp then differs (fe.39); the report-record tests on the kept-green list are its lock.

2026-12-05 session 4 (lane mcengine508): commit D was refused by the related test run at increment2-revisions.logic.test.ts:225 (QD-2 expected formula:gfa_max_m2:increment_2 on; the seeded board now records formula:unit_count:increment_3 on); lane folder refused-D3.out is the red. Grounder ruling 2026-12-05: the test was stale, the build has no defect, re-pin (iii), no operator needed. Named re-pin (MB-118, task-508): QD-2 now expects {formula:unit_count:increment_3, on} and is retitled the increment-3 headline as seeded (line 227 kept); new case QD-2b with the floor switch off expects {formula:gfa_max_m2:increment_2, on} and equality with the run on the four switches on and the floor switch off. Loop record round-90 re-written from the staged index (cases unchanged, 1194).

2026-12-05 (lane mcengine508, session 7; grounder ruling of 2026-12-05: LANE FIX COMPLIANT): named re-pin of P7 in src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts (PARENT_SHA). Commit D edits the gfa_max_m2 catalogue row (its second revision) and inserts the switch row formula:unit_count:increment_3 inside switchboard rows 0 to 182, both inside the hashed ranges, so the parent hash moves 094b2d0918a1... -> 6fc25d7a4f5b... The new value was computed read-only with the test's own sha() over the same inputs on the commit D bytes, and its first 12 hex equal the value the station printed (6fc25d7a4f5b). The test file is not an input of loop record round-90, so the record is not re-written.

DATED NOTE 2026-12-05 (lane mcengine508, session 7; D-91, pre-approved, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md:509-512; precedents 3b60c8470 (task-269) and 5ff4923c5 (task-487); grounder ruling of 2026-12-05: LANE FIX COMPLIANT): the Files line in the Description gains the 29 step scorecard reports under docs/reports (the same 29 paths task-269 and task-487 refreshed), nothing else on it changed. Why: the station on 7cdc9f5e9 failed on 29 stale Rule 13 scorecard blocks (src/tests/step-conformance.infra.test.ts:2616); row 1 of every scorecard reads the migrations count (scripts/analysis/step-validate.mjs:1719), which migration 339 moves 320 -> 321. Each report was run alone with node scripts/analysis/step-validate.mjs --step=<slug> --fast --write (no --all, no database); numstat 1/1 in all 29, row 1 only. 17 runs exited 2 after writing, on the data-validator step that refuses with no explicit database target (no connection made).

2026-12-05 (lane mcengine508, session 7): station PASS on 354274f68 (~/Buildo-scratch/push-station/pass/354274f684b3fb7b44d5a66bab7e4ee522df8554.pass), after the P7 named re-pin (8bc532fef) and the 29 scorecard refresh (354274f68). Output review round 1 inputs: context-r6.md (backlog-brief.mjs --stage 1), the whole-change diff from check-lane-close.mjs --review-diff task-508 (265,845 chars, 71 files) split by lens-input into 4 chunks, in-out-code-review-p1..p4.txt; lens-code-review once per part; no compliance lens (every list is output_off).

2026-12-05 (lane mcengine508, session 7): output review round 1 lens outputs out-code-review-p1..p4.txt and FINDINGS.md committed (15 findings: 0 CRITICAL, 0 HIGH, 6 MED, 6 LOW, 3 NIT). The lane rules on none of them; grounder owed. Task stays RUNNING.

2026-12-05 round 1 fix (grounder Marten-Rule-O508, out-code-review-p2#2 LOW, CONFIRMED): the Spec 133 size in the commit D note above was 139,988 bytes and is corrected to 139,949 (git show of 7cdc9f5e9^ and 7cdc9f5e9 and wc -c at head: 139,896 -> 139,949; 51 bytes under the 140,000 cap, no cap raise). Docs only, card note only; the review context files (context-r3 to r7) keep the old figure as review inputs and are not edited; the four capture files and both pre-registrations are not touched.

Dated note 2026-12-04 (M-246, prior text kept; RR-0775 · task-508 · Backlog; operator, verbatim: "re-capture once on the test stack; no dev write now")

Dated note 2026-12-04 (M-246, prior text kept; RR-0779 · task-508 · Backlog; operator, verbatim: "all approved")

Dated note 2026-12-05 (M-246, prior text kept; RR-0805 · task-508 · Backlog; operator, verbatim: "This quick fix you mentioned doesnt seem like protocol")

2026-12-05 (lane mcengine508, session 11; orchestrator order, precedent task-513): the first station run on 80ef23f5a failed one suite test outside this card (src/tests/backlog/backlog-lane.logic.test.ts, the fixture copy at line 57, ENOENT on the temp board folder; the task-509 fixture-copy flake); kept as STATION-1.fail in the lane report folder. One re-run on 80ef23f5a with nothing changed PASSED (~/Buildo-scratch/push-station/pass/80ef23f5a726101c25189cfbda648668dd825b16.pass), copied as STATION.pass. The grounder rules the first failure and the re-run PASS.

## References
- docs/reports/reviews/task-508/GROUNDER-PLAN.md
- docs/reports/reviews/task-508/TRIAGE-PLAN.md
- docs/reports/reviews/task-508/seat-integration-1.md
- docs/reports/reviews/task-508/seat-reality-check-1.md
- docs/reports/reviews/task-508/seat-regression-1.md
- compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-3 backlog/docs/increments/doc-5 - Increment-3-requirements.md
- compliance:ms-3 backlog/milestones/m-4 - increment-3-detached-houseplex-(2-4-units)-[3].md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line — "yes task 142" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3851)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card — "we do need it - A. If we need it the answer is yes B. Yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3945)
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended — "yes. I believe the animation card for semi" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4014)
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points — "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4020)
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack — "re-capture once on the test stack; no dev write now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4056)
- RR-0779 overnight re-capture: ten items approved, tracking card — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit — "This quick fix you mentioned doesnt seem like protocol" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4237)
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-4 Increment 3: detached houseplex (2-4 units) [3]

### Description

Increment 3: detached houseplex (2-4 units)

### Problems
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:6402) "Report declaration generated from the catalogue, not designed (design-fit)"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 3 adds units, caps and bedrooms for the detached houseplex (origin:.cursor/MCBYLAWS-QUEUE.md:89) "Detached houseplex: units, caps (M-344 target), bedrooms"
- What the customer sees: Option 3, the houseplex card (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:852) "Detached houseplex (Option 3)"
- The card is the 4-unit houseplex; the six comes later (increment 8) (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1139) "this scenario is just the 4 unit houseplex - the six comes later"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 3.3: Measured check C-3 for the houseplex card (o3): bound, served, populated on the admin/tester route (~/Buildo-scratch/plan-gen/out/finalplan.json:6388) "Measured check C-3 for the houseplex card (o3): bound, served, populated on the admin/tester route"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:6402) "Report declaration generated from the catalogue, not designed (design-fit)"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- REPORT-SCENARIO-TABLE-v4.md: ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md (per-scenario report table)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/3 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/3/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc3 open-questions: ~/Buildo-scratch/mcbylaws/inc3/open-questions.md (increment 3 rulings)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- M-344 moves from increment 3 to the sixplex increment (2026-11-03, Q5 b) (origin:.cursor/MCBYLAWS-QUEUE.md:89) "M-344 moves to the sixplex increment, where it first changes an answer"
- Minimum units is 2 (gap Q4 closed) (origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md:848) "A houseplex needs at least 2 units"
- From the side: the houseplex is drawn with its units (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1150) "houseplex shows units (basement_units + above)"
- Houseplex Can you build bigger shows Not yet evaluated (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Open question 14 (ONE-SITTING.md): Gap Q5 (3.2): hold the houseplex roof rows B9.8, B9.9, B9.10 out of v1 (payload_only)? (a) yes; (b) show them. (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:24) "Gap Q5 (3.2): hold the houseplex roof rows B9.8, B9.9, B9.10 out of v1 (payload_only)? (a) yes; (b) show them."
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)

### Documents
- Requirements: backlog/docs/increments/doc-5 - Increment-3-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-5 - Increment-3-requirements.md#L21) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#3
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L110-L110 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#3

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-5 - Increment-3-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-5 - Increment-3-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-5 - Increment-3-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-5 - Increment-3-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line (names RR-0743) — "yes task 142" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3851)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card (names task-508, RR-0758) — "we do need it - A. If we need it the answer is yes B. Yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3945)
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended (names task-508, RR-0768) — "yes. I believe the animation card for semi" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4014)
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points (names task-508, RR-0769) — "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4020)
- RR-0775 task-508 witness re-capture on the test stack (names task-508, RR-0775) — "re-capture once on the test stack; no dev write now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4056)
- RR-0779 overnight re-capture: ten items approved, tracking card (names task-508, RR-0779) — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names task-508) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit (names task-508, RR-0805) — "This quick fix you mentioned doesnt seem like protocol" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4237)

## Prior reviews and lane reports
### task-508 (this task)
- docs/reports/reviews/task-508/FINDINGS-PLAN.md
- docs/reports/reviews/task-508/FOLD-CHECK.md
- docs/reports/reviews/task-508/GROUNDER-PLAN.md
- docs/reports/reviews/task-508/TRIAGE-PLAN.md
- docs/reports/reviews/task-508/seat-integration-1.md
- docs/reports/reviews/task-508/seat-reality-check-1.md
- docs/reports/reviews/task-508/seat-regression-1.md
### task-495 (dependency)
- docs/reports/reviews/task-495/FINDINGS-PLAN.md
- docs/reports/reviews/task-495/FOLD-CHECK.md
- docs/reports/reviews/task-495/GROUNDER-PLAN.md
- docs/reports/reviews/task-495/TRIAGE-PLAN.md
- docs/reports/reviews/task-495/seat-integration-1.md
- docs/reports/reviews/task-495/seat-reality-check-1.md
- docs/reports/reviews/task-495/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcengine494/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-03/mcreport491/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-03/mcreport497/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-04/mcengine495/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-04/mcreport500/REPORT.md (lane report naming task-495)

## Dependencies
- task-495 McEngine card B: the pitched fitted house for Options 1, 3 and 4, built on the shared fitted family · status: BUILT
  final summary: BUILT 2026-12-04 (lane mcengine495, session 1). Build 2230db3cb on prereg 54b808eac (MB-116 prereg 1, round 238) and records 5e04ef02e (MF-115 prereg, round 237): ten pitched rows on the three principal types as fitted_family.pitched (two per-run inputs, five own closed forms under RR-0708 ruling 1, two copies, the floor above the main walls), two readings (medium, medium-low), two refuse words, seven audit entries; Spec 78 and 69a dated notes; the family lock F4 and the report-line lock R5 (the roof pairing as test constants, RR-0746). Red first (red.out), green through the real hooks (green.out); the answer key fitted-pitched.json 18 lines on 10 lots green; counts 69 computed, 6 refused, ridge 2. Station PASS before the review (6c5b1ca0f) and on the round 1 fix 25418bb60 (STATION.pass); the p4 lens output re-made in 1b460a820 (records only).

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-04/mcengine495/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine495/TRIAGE.md
