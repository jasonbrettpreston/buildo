---
id: TASK-508
title: >-
  McEngine: houseplex with fewer than 2 units is not buildable, the floor on the
  headline floor area behind its own switch, with the stored minimum
  houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763)
status: LATER
assignee: []
created_date: '2026-12-04T16:25:00Z'
updated_date: '2026-12-04T16:28:00Z'
labels:
  - '3'
  - plan:3.1
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:DN
  - R05
  - LANE-ENGINE
milestone: m-4
dependencies:
  - TASK-495
priority: high
type: build
ordinal: 2006
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings, in plain words:
- (1) A houseplex that would fit fewer than 2 units is not buildable under the houseplex definition (800.50(181)), behind its own on/off switch, formula:unit_count:increment_3.
- The houseplex headline floor area (gfa_max_m2, the scenario's principal envelope field) reads not buildable, so it is hidden.
- The per-unit area reads not buildable too. It no longer breaks on 0 units.
- The unit count row is unchanged. With the switch off, every value is today's.
- (2) The minimum of 2 units is a stored setting, houseplex_min_units = 2 (pinned: min = max = 2, on_invalid fail). It comes with:
- migration 339, written by the lane and not applied;
- a seed row with its admin declaration;
- an entry in the step descriptor;
- a catalogue setting.
- The old key of migration 286 stays retired (migration 313).
- Cut from task-130 on 2026-12-04 (RR-0763). task-130 keeps the secondary-suite size rows. The two cards are planned, launched and folded one directly after the other on the engine lane: this card first, then task-130.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0763 (:3975), 2026-12-04: "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures ... 2. task-130: cut the houseplex floor and its migration into its own card? 3. Database run: one typed GO covering migration 338 and the new migration, if ready together? yess to all" (decision-346).
- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes". Ruled (:3947):
- A: a new stored setting (non-retired key), with its migration, seed row and admin declaration;
- B: the count is dropped, so this card only hides the row.
- The floor: Spec 78:852, "Fewer makes the row `not_buildable:800.50(181)`". Spec 131 LC-65 (:95): "houseplex_min_units = 2 is a pinned logic variable."

Not in scope:
- The count of hidden scenarios. task-507 builds it; task-507 now depends on task-508.
- The suite size rows (task-130).
- The page and the scenario-level hide (task-132).
- vocab.json, and any engine code.
- Applying migration 339 to any database.

Operator-visible dependency for the database card task-143. After this card folds, the step declares houseplex_min_units. A run on a database without migration 339 refuses before compute (scripts/lib/step/config.js:38: "A DECLARED NAME WITH NO `logic_variables` ROW ALSO THROWS").
- So migration 339 is rehearsed on the test stack and applied on dev before, or in the same job as, the next dev run of the step.
- One typed GO may cover migrations 338 and 339 if both are ready together (RR-0763 (3)). The GO is still the operator's own typed words at the time.

Depends on: task-495 (folded, 508dbef03). Builds before task-130 (the ordinal is directly before it), and task-507 builds after both.
- Fold order with the report lanes (task-506): this card expects no report file to move. If one does, the second-folding card re-runs the report generators (plan section 0).

Queue row: MB-118. The orchestrator claims it, with mig-339, round-244 for the MB prereg, and the loop record round-90.
- No McFrontend row: no field, label or page file changes. If a report generator moves a file, MF-118 is claimed before the build goes on.

Size: GUESS about 61,000 to 67,000 characters, one review part. The 160,000 stop of Spec 137:209 is far off.

Findings carried from task-130 plan review round 1 (the full list is in the plan): plan-compliance-agents-s5-1to3#2, plan-compliance-agents-s7-s11#4, plan-compliance-bylaw-133-p1#1, plan-compliance-bylaw-133-p2#3, plan-compliance-bylaw-133-p3#1, plan-compliance-bylaw-133-p3#2, plan-compliance-inc-3#3, plan-compliance-ms-3#2, plan-compliance-plan-protocol#1, plan-compliance-plan-protocol#6, plan-compliance-step-132#1, plan-compliance-step-132#5, plan-compliance-step-132#7, plan-compliance-surface-136#1, plan-engineering-eng-all#4, plan-error-paths#1, plan-error-paths#2, plan-ux#2, integration#5, reality-check#5, reality-check#6, regression#2, regression#3, regression#5, regression#7.

Acceptance (this card):
- Switch on: on a houseplex with 0 or 1 units, gfa_max_m2 is not_buildable, with reason null and clauses exactly ['800.50(181)'], and unit_area_m2 carries the same. unit_count stays computed.
- Switch on: the house and suite types do not move, and Option 5 does not move on the golden lots.
- Switch off: every row equals today's; the only difference is one consulted switch entry.
- houseplex_min_units = 2 is stored: migration 339 written (not applied), the seed row with its admin declaration, the descriptor entry and the catalogue setting.
- The settings tests are green, and the retired key stays retired.
- Every test change is a named re-pin, and every generator --check is green.
- The lane applies no migration.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-118-1.json, docs/reports/panels/MB-118.json, migrations/339_layer3_houseplex_min_units.sql, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/logic_variables.json, scripts/compute-maxbld-scenarios.descriptor.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/133_bylaw_handbook.md, src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/footprint-switch.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-reading-run.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment4-suite-gain.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, src/tests/bylaw-m72-forms.logic.test.ts, src/tests/bylaw-mb27l2-mech-attic.logic.test.ts, src/tests/control-panel.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/loop-records/1/round-90.json
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-508-v1. task-508: the houseplex unit floor on the headline floor area, and the stored minimum houseplex_min_units = 2 with migration 339 (cut from task-130 plan v2, RR-0763)
Lane mcengine508, engine lane. Type build.
- Changes: the catalogue, the switchboard, the settings seed, the step descriptor, and one migration, WRITTEN, NOT APPLIED. No engine code.
- Execution provider: claude. The card writes a migration file, and CLAUDE.md:11 downgrades any step that touches migrations.
- This plan stands alone for its own plan review round. Its design is task-130 PLAN v2 sections 2.1-2.2, moved, not re-decided.
- Two parts have not been reviewed by anyone: the bt_units guard and the forecast of test re-pins.

## 0. Head and order
- Board head: ed895ea2e. task-500 folded at ad3a173bd. Its fold touched none of the files cited here (the report decl, binding and contract files only). Cites were read at 508dbef03 and re-checked by file list at ed895ea2e.
- Build order: this card first, then task-130, then task-507. Nothing goes between them on the engine lane (RR-0763 reading).
- Why this card goes first:
- (a) task-507 counts what this card hides, and depends on it.
- (b) Migration 339 goes to the database card task-143 earliest, so one typed GO can cover 338 and 339 (RR-0763 (3)).
- (c) task-130's count re-pins become plain arithmetic on top of this card's folded values. Both cards edit layer3-catalogue.json, switchboard.json, Spec 78, Spec 133 and the version-only files.
- Dependency: this card depends on task-495 (folded). task-130 and task-507 depend on this card.
- Fold-order rule with the report lanes (task-506 is LATER, directly after task-500): this card expects no report file to move. If one does, the card that folds second re-runs four generators, in this order, each followed by its --check:
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write
2. node scripts/analysis/report-schema.mjs --write
3. npx tsx scripts/surfaces/report-capture.ts
4. npx tsx scripts/surfaces/report-page-capture.ts
- The landing sample starts from the board's copy.
- At launch, cites are re-read at the launch head. Rows are named by id, never by line.

## 1. Rules quoted first
- Spec 78:852: "A houseplex needs at least 2 units, one *"entirely or partially above another"* (800.50(181)(D)). Fewer makes the row `not_buildable:800.50(181)`."
- RR-0758 (MD:3945, :3947): A, a new stored setting under a non-retired key, with its migration, seed row and admin declaration; B, counted is dropped and the card only hides.
- RR-0763 (MD:3975): the floor and its migration are their own card; one typed GO may cover 338 and the new migration.
- The old key stays retired:
- migration 313:24 deletes compute_maxbld_scenarios_houseplex_min_units;
- the descriptor lists it in config.retired (:375);
- no-retired-import.logic.test.ts:44 and retired-rows.logic.test.ts:61-75 pin it.
- The new key houseplex_min_units is the name Spec 131 LC-65 (:95) and Spec 133 lc.65 (:1758) already use. It does not contain the retired key.
- Not shown. Spec 78:556 keys "not shown as a scenario" on the principal envelope field.
- No scenarios_not_buildable counter exists in scripts or src:
- the run's counts are status_outside_closed_set, numbers_without_trace, not_buildable_with_value, closure_violations, flags_missing and units_floor_refusals (compute library :321, :396);
- the core counts are at catalogue.js:15.
- The count is task-507's (RR-0758 B).
- Status words: vocab.json:465 (scenario) and :466 (field). Not edited.
- Changing a test assertion or an oracle case is a ruling (.cursor/MCBYLAWS-QUEUE.md:107). This card changes no assertion.
- It adds the switch-off and bt_units inputs, as the B5B-4 named re-pins did (increment2-revisions.logic.test.ts:90, :97).
- Database jobs: Spec 137:122, Rule 9 (one DB lane, rehearsed on the test stack, MCINC-7, then the operator's go).
- Card type: Spec 137:209 (a card naming migrations is type build).
- Size: Spec 137:209 (about 80,000 per part, two parts at most).

## 2. What is built
### 2.1 The floor
- The unit_count base row is unchanged: envelope false, with its expression, clauses and switch (layer3-catalogue.json:282). So the switch-off row keeps today's status.
- The floor is a revision on the principal envelope field gfa_max_m2 of the houseplex (layer3-catalogue.json:238): its second revision, increment "3", behind the new switch formula:unit_count:increment_3.
- Expression: `if(bt_units > lv(houseplex_min_units) and unit_count < lv(houseplex_min_units); 0 m2; best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: min(storeys_max × footprint_max_m2; l2(fsi) × lot_area_m2; l2(gfa_m2))))`.
- The else branch is the increment-2 expression, verbatim. The narrow-lot increment-5 revision copies its formula the same way (layer3-catalogue.json:233, switchboard.json:74).
- clauses ["800.50(181)"], rules ["LC-65", "M-476"], example_ids of case (e).
- Why the status is exact. A revision carries its own clauses: activeFormula copies expression, optional_targets, input_flags and clauses (rows.js:394; :392 is consulted.push).
- The row is envelope true and the value is 0 m2, so rows.js:415-417 returns not_buildable with clauses [the Layer 2 clauses read, the formula clauses].
- `if` is lazy (evaluate-l3.mjs:541-545). The taken branch reads a fact, a setting and a row, and no Layer 2 cell.
- Result: status not_buildable, reason null, clauses exactly ['800.50(181)'].
- With the switch off, only the switch-on row reads 800.50(181).
- The not-shown source is already there: report-presentation.json:78 (hidden list) and :18 ("Allowed, but nothing fits on this lot as of right."), and seed-report-v2.mjs:643. No new copy. The scenario-level hide on the page is task-132's.
- The type guard. A revision has no building_type of its own: activeFormula (rows.js:388-398) takes the latest switched-on revision for every type that runs gfa_max_m2.
- bt_units is 4 on detached_houseplex and detached_houseplex_garden_suite, 2 on the suite types and 1 on the house types (building-types.json:5-10).
- `and` is lazy and a false ends it (evaluate-l3.mjs:220-232), so the other types never read unit_count.
- Without the guard, a detached house (units_max 1) would lose its headline.
- The run always supplies bt_units as the building-types row's units (compute library :423-425).
- A test input without bt_units gets gfa_max_m2 not_evaluated, reason missing_input:bt_units (evaluate-l3.mjs:450-453). That fails closed, and is the source of the re-pin forecast in section 5.
- Switch on, with a houseplex unit count that is not evaluated: gfa_max_m2 carries unit_count's not_evaluated and its reason.
- The golden houseplex lots reach 4 units (increment3-units-branches.logic.test.ts:4).
- STOP if any golden houseplex gfa_max_m2 changes status, value or reason with the switch on. A0166 is the case to watch.
- The switch is a safe rollback: off, the row is today's row.
- activeFormula consults increment_3 (off), then runs increment 2.
- The switches lists differ only by the one consulted entry (rows.js:391-392). lv(houseplex_min_units) is not read.
- Limit, stated in the Spec 78 note: with increment_3 on and increment_2 off, the row reads the copied increment-2 formula. Tests that switch increment_2 off also switch increment_3 off.
- Cycle check. topoOrder orders after revision reads (catalogue.js:90-91).
- At 508dbef03, the rows that read gfa_max_m2 are env_gfa_m2 (:190), unit_area_m2 (:284) and addon_main_gfa_m2 (:294). None is in unit_count's chain.
- STOP if gfa_max_m2 reading unit_count forms a cycle.
- What follows:
- unit_area_m2 reads gfa_max_m2, and nb dominates (evaluate-l3.mjs:61-68). So 0 units gives not_buildable, never division_by_zero.
- houseplex_bedrooms is unchanged.
- Option 5 (detached_houseplex_garden_suite) carries the floor through addon_main_gfa_m2. UNVERIFIED whether unit_count computes in that run. STOP if Option 5 moves on the golden lots.

### 2.2 The stored setting houseplex_min_units
- unit units, value 2, min = max = 2, on_invalid fail, as the retired row had (migration 286:15).
- Migration: migrations/339_layer3_houseplex_min_units.sql.
- 339 is the next free number: the board's highest is 338, and ~/Buildo-scratch/ids holds no mig-339. The orchestrator claims it.
- It follows migration 330's form: one INSERT ... ON CONFLICT (variable_key) DO NOTHING under `-- UP`, and the DELETE commented under `-- DOWN`.
- It passes scripts/hooks/validate-migrations.sh and check-migration-down-comments.sh. Neither needs a database.
- The header says WRITTEN, NOT APPLIED, in the form of 286:7 and 313:9.
- It never writes the retired key whole.
- Seed: a scripts/seeds/logic_variables.json entry beside its siblings (:10-17):
- default 2, type number, min 2, max 2;
- a description citing 800.50(181), LC-65, RR-0758 and migration 339;
- admin `{"hidden": "internal"}`, as the siblings carry (:16).
- Descriptor, config.logic_variables: `{ "name": "houseplex_min_units", "min": 2, "max": 2, "on_invalid": "fail" }`, after houseplex_unit_min_net_m2 (:339). config.retired is untouched.
- Catalogue settings (:195-226): `{"id":"houseplex_min_units","unit":"units","citation":"800.50(181), (181)(D); Spec 78:852; LC-65; RR-0758; migration 339; pinned 2","rules":["LC-65"]}`, with no reading switch.
- Seeded-setting rules:
- settings-drift.logic.test.ts:41-43 green;
- settings-drift.logic.test.ts:46-58, the pinned list gains ['houseplex_min_units', 2];
- control-panel.logic.test.ts EXPECTED_LOGIC_VAR_KEYS (:72) gains the key after :205;
- logic-var-admin-declarations.logic.test.ts green (hidden internal; consumer: the catalogue);
- retired-rows, no-retired-import, seed-p5-9-p5-12 and phase3-code-link green, unedited;
- npm run logic-vars-docs; node scripts/analysis/report-fields.mjs --write (the settings seed hash);
- node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check green.
- How the engine reads it:
- every catalogue setting needs a validated ctx.config value (compute library :600-601);
- scripts/lib/step/config.js:34-45 throws on a declared name with no row;
- with 339 applied and the switch off, values equal today. The settings hash moves (descriptor :165), so a re-run rewrites rows whose values are equal.
- After the lane. These are the orchestrator's and operator's steps, not this card's commits:
1. a test-stack rehearsal with the real hooks (Spec 137:122; MCINC-7), recording the measured one-row write;
2. the operator's own typed GO for dev, in the RR-0743 form (MD:3851-3853), which may cover 338 and 339 together (RR-0763 (3));
3. 339 is applied before, or with, the next dev run of the step.
- This is the operator-visible dependency of task-143.
- Lanes run no database, so the type stays build and no lane rule changes.

### 2.3 Switchboard
- One formula row: formula:unit_count:increment_3, state on, with the ruling field in the form of switchboard.json:74-76. No reading row.

### 2.4 Spec notes (prior text kept)
- Spec 78: one dated note at the end of P5.10, after the task-495 note (:1234) and before P5.10a (:1236). It covers:
- the revision and its switch;
- the guard and the increment_2 limit;
- houseplex_min_units, migration 339 written and not applied, and the run refusing on a database without it;
- RR-0758 and RR-0763, verbatim;
- the floor rule at :852;
- that the count is task-507's.
- Spec 133 is regenerated: node scripts/generate-bylaw-handbook.mjs --write, then --check.
- No Spec 69a note.

## 3. Work guard
- The card adds no catalogue row, so W3b (369 × 5 = 1,845 against 1,870) does not move. increment5-work-guard is green, unedited.

## 4. Data source (trap 8)
- The floor reads stored Layer 2 cells, unit_count's rows and houseplex_min_units.
- The setting holds a value on a database only after migration 339 is applied: not on dev yet, and on the test stack at the rehearsal. The seed row gives it a value in the in-memory tests.

## 5. Tests first (red, then green)
The failing tests are written here.

Extended: increment3-units-branches.logic.test.ts, after the house-type case. It uses inputs() (:39-46) plus injected gfa_flat_m2, gfa_pitched_a_m2 and gfa_pitched_b_m2 and the l2 fsi cell, so gfa_max_m2 is computed.
- (e) asserts the exact status, reason and clauses. Values are hand-derived.
- 0 units, lot 12389's shape: F = 30, so floor(0.9 × 30 ÷ 30) = 0 on every floor and in the basement. This is planted: the lot's cells are not in the repo.
  - Switch on: gfa_max_m2 not_buildable, reason null, clauses ['800.50(181)'], value null.
  - unit_area_m2 not_buildable, clauses ['800.50(181)'].
  - unit_count computed 0.
- 1 unit (case A, units_max injected 1): the same, with unit_count computed 1.
- 2 units (units_max 2): gfa_max_m2 equals the same case with the switch off.
- (f) all three unit rows refused (units_flat, units_pitched_a and units_pitched_b not_evaluated, reason R).
- unit_count is not_evaluated R (evaluate-l3.mjs:166, :178).
- Switch on: gfa_max_m2 not_evaluated R.
- Switch off: today's value.
- (g) switch off equals today, over the golden houseplex lots (golden25-harness.ts goldenBatch) and lot 12389's case.
- Every row's status, value, reason, flags, clauses and trace equal the run without the revision.
- The switches lists differ by the one consulted entry.
- (h) the guard:
- Switch on, detached_house and house_with_secondary_suite gfa_max_m2 equal their switch-off values on the golden lots, with no unit_count in the trace.
- The guard is true on exactly the two houseplex types.
- An input with no bt_units gives not_evaluated, missing_input:bt_units.
- Option 5 houseplex rows are unchanged on the golden lots.
- (i) every golden houseplex unit_count is 2 or more on the computed lots; A0166 is named. This line is also in the prereg.
- (j) the else branch text equals the increment-2 expression. validateCatalogue accepting the new revision is a red-first assertion (catalogue.js:185 refuses it until the switch row exists).
- The detached_house case stays.
- Each lock is proven both ways: red at C, green at D.

Re-pins (named, B5B-4 form):

| file | what | value |
|---|---|---|
| increment2-revisions.logic.test.ts:53 | revised list | unchanged |
| increment2-revisions.logic.test.ts:65 | gfa_max_m2 revisions length | 1 → 2; revisions[1] is increment "3", switch formula:unit_count:increment_3 |
| increment2-revisions.logic.test.ts:124 | increment_2 off | + 'formula:unit_count:increment_3': 'off' |
| footprint-switch.logic.test.ts:115 | the same | the same |
| option-runs.logic.test.ts:351 | the same | the same |
| bylaw-switchboard-confidence.logic.test.ts:140 | the same | the same |
| switchboard.logic.test.ts:41 | count | 195 → 196 |
| settings-drift.logic.test.ts:46-58 | pinned list | + ['houseplex_min_units', 2] |
| control-panel.logic.test.ts:72 list | keys | + houseplex_min_units |

- The bt_units forecast. A test that computes gfa_max_m2 without bt_units gets the fact the run supplies (neighbours bt_units = the type's units). The guard then reads false and the value is today's.
- Candidates by grep at 508dbef03 (files that run gfa_max_m2 and name no bt_units): bylaw-switchboard-confidence, bylaw-m72-forms, bylaw-mb27l2-mech-attic, increment5-fitted-pitched, increment5-fitted, increment4-suite-gain, footprint-switch, increment5-fitted-family, increment5-fitted-walls, increment3-reading-run, option-runs, increment2-revisions, increment2-worked-examples. That is about 13 files.
- A file that injects gfa_max_m2 as a row stays unedited.
- This is a forecast. The suite at D confirms it, and any red outside this list is a STOP.
- Green by grep: determinism (no row added), layer3-catalogue (150), customer-report-compute, runner-plan, runtime-loader, increment5-work-guard, golden-25, logic-var-admin-declarations, retired-rows, no-retired-import, seed-p5-9-p5-12, phase3-code-link, bylaw-switchboard-confidence:109.

## 6. Generated outputs
| output | generator |
|---|---|
| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write |
| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | table_version edit / re-bind |
| logic-variables-registry.md | npm run logic-vars-docs |
| maxbld-report-field-inventory.md / .json | node scripts/analysis/report-fields.mjs --write |
| 133_bylaw_handbook.md | node scripts/generate-bylaw-handbook.mjs --write |
| maxbld-field-lineage.json | --check only |
| report decl, catalogue-fields, schema, goldens | --check only, expected green. If one moves: STOP, the orchestrator claims MF-118 and adds the files |
| loop record round-90 | node scripts/analysis/mcbylaws-loop/loop-gate.mjs, written once, last |

## 7. Commits
- O1, orchestrator:
- the Description;
- the MB-118 row (MCBYLAWS-QUEUE.md:27 reads MB-117, which task-130 takes);
- claims for mig-339, round-244 and round-loop1-90;
- task-507 and task-130 depend on this card;
- plan review round 1 for this card, then OPT (RR-0695).
- B: the MB prereg alone, with the task file. It carries rules[] and the hand-derived lines of cases (e), (f) and (i). Message: `docs(69a_mcbylaw_register): MB-118 prereg 1, committed alone with the task file (task-508)`.
- C, red: units-branches cases (e) to (j) and the task file. Refused at (e), (f), (h) and (j).
- D, build:
- Order: migration 339 → seed → descriptor → catalogue → switchboard → Spec 78 note → tests and re-pins → generators → panel → loop record, last.
- Subject: `feat(78_optimal_lot_configuration): MB-118 houseplex unit floor and its stored minimum (task-508)`.
- Trailers: Spec-diff, Operator-Ruling, McBylaws-Task, Task.
- Write no M-n, LC-n, R-XX, INV-n, BOOT-1 or "Spec 133 section m.N" token in any message or trailer (cite-parse.mjs:11-13).
- After D:
- the full station suite;
- the output review;
- a separate grounder with the reality check (S-cases above, golden lots unchanged);
- close at BUILT; fold as a merge.

## 8. Report lines
- gfa_max_m2 and unit_area_m2 not_buildable on the houseplex: o3 hidden (states.hidden). The scenario-level hide is task-132's. No new binding.

## 9. Size (Spec 137:209), GUESS, not measured
Source: task-495 measured +15.3% and card A +5 to +11%.

| part | chars |
|---|---|
| catalogue (revision, setting) | ~4,000 |
| switchboard (row, pin) | ~2,000 |
| migration 339 | ~2,000 |
| seed + registry + inventory + descriptor | ~6,500 |
| Spec 78 note | ~5,000 |
| Spec 133 | ~1,000 |
| cases (e)-(j) | ~9,000 |
| re-pins (revisions, four switch-off, about 13 bt_units, settings-drift, control panel) | ~13,000 |
| version-only | ~5,400 |
| prereg + panel | ~10,000 |
| total | ~57,900 |

- Calibrated: about 61,000 to 67,000. One part.

## 10. Findings carried from task-130 plan review round 1
Each finding below is ruled CONFIRMED in docs/reports/reviews/task-130/GROUNDER-PLAN.md, folded in task-130 plan v2, and moved here by the split (RR-0763). Each is written task:task-508 in task-130's triage.
- plan-compliance-agents-s5-1to3#2: the floor off the unit_count base row (section 2.1).
- plan-compliance-agents-s7-s11#4: the revision behind formula:unit_count:increment_3 (section 2.1).
- plan-compliance-bylaw-133-p1#1: the switch-off row keeps today's status (section 2.1).
- plan-compliance-bylaw-133-p2#3: the same (section 2.1).
- plan-compliance-bylaw-133-p3#1: the lineage --check (section 2.2).
- plan-compliance-bylaw-133-p3#2: the floor on gfa_max_m2 (section 2.1).
- plan-compliance-inc-3#3: the exact clauses (section 2.1).
- plan-compliance-ms-3#2: switch off equals today (section 2.1, case (g)).
- plan-compliance-plan-protocol#1: the one consulted entry (section 2.1).
- plan-compliance-plan-protocol#6: no scenarios_not_buildable counter exists (section 1).
- plan-compliance-step-132#1: the else branch verbatim (section 2.1).
- plan-compliance-step-132#5: on_invalid fail, min = max = 2 (section 2.2).
- plan-compliance-step-132#7: case (e) exact status, reason and clauses (section 5).
- plan-compliance-surface-136#1: the taken branch reads no Layer 2 cell (section 2.1).
- plan-engineering-eng-all#4: the settings-drift pinned list (section 2.2).
- plan-error-paths#1: the safe rollback (section 2.1).
- plan-error-paths#2: case (f) (section 5).
- plan-ux#2: only the switch-on row reads 800.50(181) (section 2.1).
- integration#5: the admin declaration and its tests (section 2.2).
- reality-check#5: the rows.js:394 cite (section 2.1).
- reality-check#6: the seed-report-v2.mjs:643 cite (section 2.1).
- regression#2: the floor as a revision, and the switch-off test over the golden lots and lot 12389 (section 2.1, case (g)).
- regression#3: the principal envelope field; the count is task-507's (sections 1, 2.1).
- regression#5: the golden units 2 or more (case (i)).
- regression#7: the revisions re-pin and the red-first validateCatalogue case (section 5).
- The CONFLICT ids are settled by RR-0758: plan-compliance-agents-s5-1to3#1, plan-compliance-bylaw-133-p2#5, plan-compliance-inc-3#1, plan-compliance-ms-3#1, plan-compliance-step-132#4, plan-compliance-surface-136#5, plan-error-paths#4, integration#1, regression#1. They stay in task-130's triage as ruling:RR-0758; their substance (the setting; no count) is built here.

## 11. UNVERIFIED
- Whether unit_count computes in the garden-suite houseplex run.
- The exact count of bt_units re-pins.
- Whether A0166's switch-on reason equals today's.
- Whether any report generated file moves.
- The dev state, and migration 339 applied nowhere.
- The ids, until claimed.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: switchboard 195→196 here, then task-130 moves 196→200.
2: applies, §6 table and the Files line.
3: applies, §7: rows named in words; id only MB-118; token classes stated.
4: applies, §0: head ed895ea2e; build order 508 → 130 → 507.
5: not applicable, the card adds engine rows only and no page-table key.
6: not applicable, the card edits no client component file.
7: applies, §5: the revisions :53/:65 lines, the four switch-off pins, the bt_units forecast, the green-by-grep list.
8: applies, §4: houseplex_min_units holds a value only after migration 339 is applied.
9: applies, §6: report captures --check only; a move is a STOP.
10: applies, the Files line is only in the Description.
11: applies, §7: loop record written once, last.
12: not applicable, the card changes no page, screen or other user interface.
13: applies, §2.1: no new copy; report-presentation.json:18, :78.
14: applies, §10: every moved finding listed; the count is task-507's.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0758 · task-508 · Backlog; operator, verbatim: "we do need it - A. If we need it the answer is yes B. Yes")
<!-- SECTION:NOTES:END -->
