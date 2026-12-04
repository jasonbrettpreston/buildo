# Review context for task-130 (3.1) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-130 3.1 Houseplex with fewer than 2 units: catalogue row change behind its own switch sets...
status: LATER · milestone: m-4 · assignee: @lane · labels: 3, plan:3.1, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, comp:DN, R05, LANE-ENGINE

## Description
What it brings, in plain words:
- (1) A houseplex that would fit fewer than 2 units is marked not buildable under the houseplex definition (800.50(181)), behind its own on/off switch. It is no longer shown with 0 or 1 units and a broken per-unit area. The page already hides not-buildable rows, and they are counted.
- (2) For the house with a secondary suite: the size of a basement suite (Suite Size, up to) and the whole house's interior floor area. They are computed as by-law catalogue rows from the fitted house: the suite is the fitted basement, capped at 45% of the whole house's interior, times the ruled interior share 0.85.
- Each is built twice, once from the flat-roof fitted house and once from the pitched one (task-495), so Option 4's suite always matches the roof of its headline.
- Joined into this card on 2026-12-04: task-77 (RR-0744). This is the one card for the Options 3 and 4 engine rows.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- 2026-11-18 (:685, :687, :689, :706-707): "It's the basement calculation and we disclose the maximum possible in the disclosure?"; "we esnure it's not more than 45% of the build"; "you use the fitted house footprint.."; disclosure "1y 2y": "Basement suite, inside the walls. Toronto limits a secondary suite to 45% of the house's interior floor area: {X} m² on this lot." (the text goes to the page card).
- The floor of 2 units is already ruled: Spec 78:852; migration 286 (EVE.P3-Q8).
- RR-0708 (:3648) "... a double check on which report line is reading it.  As per the error." Hence one copy per roof form.
- RR-0746 (:3869) "1 yes 2. reco approved": the roof pairing is not stored now.
- RR-0744 (:3857) "Proceed with the big board optimization recommendation ..." (the join).
- RR-0544 (:2809), larger cards.

Not in scope:
- The page: the Suite Size tile, the See details disclosure, the Estimate pill and the bindings (task-132, which task-133 joined).
- Storing which roof leads (RR-0746).
- Storeys per roof form (done by task-495).
- The other-roof-form cost lines (task-79).
- The B9.9/B9.10 unit-count rows (task-132).
- A floor on the flat fitted unit count units_fit.
- vocab.json; any migration; any engine code.
- The dev re-run (its own database card: rehearsal, then the operator's typed GO).

Depends on: task-495 folded on the board, and task-489 folded if it is running.

Queue rows: MB-117 and MF-116 (next free at writing, claimed by the orchestrator at launch).

Size: estimated 135,000 to 143,000 characters, two review parts. The lane stops at the build commit if it measures over 160,000. The cut, in order: a size ruling; otherwise the houseplex floor becomes its own card.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-116-1.json, docs/reports/panels/MF-116.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-117-1.json, docs/reports/panels/MB-117.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/logic_variables.json, scripts/compute-maxbld-scenarios.descriptor.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, src/tests/steps/compute_maxbld_scenarios/increment5-suite-size.logic.test.ts, src/tests/fixtures/layer3/increment-5/suite-size.json, src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-90.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)

## Implementation Plan
#### task-130 (joined: task-77): Options 3 and 4 engine rows. Houseplex unit floor, and the basement suite size on the house with a secondary suite
Lane mcengine130, engine lane card 2. Type build. Data only: catalogue, switchboard, settings seed. No engine code and no migration.

#### 0. Head and order
- Board head: 8ecc1c71a. Cites were read at 818fb013c. The three commits between them change only task-489 review records.
- This card launches only after task-495 (card B, lane mcengine495) has folded onto the board. If task-489 runs at the same time, it also waits for task-489's fold, because the two share report-v2.decl.json, the schema md, web_landing.sample.json and the golden folders.
- At launch, re-read every cite below at the folded head. In files task-495 changes, line numbers move:
  - layer3-catalogue.json: task-495 adds its refuse word at :136, six audit entries after :147, the pitched block in fitted_family (:221) and ten rows at the end. unit_count (today :275) and every row after :147 move.
  - switchboard.json moves.
  - Spec 78: the note goes after :1232. Lines :852 and :1148-1149 sit above it and should not move. Re-read them.
  - Spec 69a: the note goes after :701. M-199 at :338 sits above it and should not move.
  - Spec 133, row-labels.json, and every test task-495 re-pins (§6) move as well.
  - In those files, rows are named by id, never by line.
- The source of the join, ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md §3 (:170-237), is not plan reviewed. I checked it as follows:
  - Its "BLOCKED BY task-486's fold" no longer applies: task-486 closed. The blocker now is task-495.
  - Its item 4 (storeys per roof form) is now done by task-495: storeys_fit_pitched on all three principal types (PLAN-495-v1 §3.2).
  - Its "Ruling Q4 (which roof form leads)" was answered and then superseded:
    - RR-0696 item 9 (MD:3590): "9 yes = Options 3 and 4 store which roof form leads, per type, now".
    - Then RR-0746 (MD:3869), operator verbatim "1 yes 2. reco approved". Ruled: "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built."
    - So this card stores no roof selector.

#### 1. Rules quoted first
- Houseplex floor. Spec 78:852: "A houseplex needs at least 2 units, one *"entirely or partially above another"* (800.50(181)(D)). Fewer makes the row `not_buildable:800.50(181)`."
- The minimum is already a setting. migrations/286_compute_maxbld_scenarios_houseplex_min_units.sql:15-16 sets compute_maxbld_scenarios_houseplex_min_units = 2, pinned min = max = 2 (EVE.P3-Q8).
- Not shown, and counted. Spec 78:556: a permitted scenario whose principal envelope field is `not_buildable:<clauses>` "is **not shown as a scenario**. It is counted (`scenarios_not_buildable`)". The counter is listed at Spec 78:1293.
- The status word already exists: scripts/seeds/bylaw/vocab.json:465-466. vocab.json is not edited (MB-31 hold; task-130 planNote).
- Suite size. Operator, 2026-11-18, all verbatim from MD:684-707:
  - "It's the basement calculation and we disclose the maximum possible in the disclosure?"
  - "we esnure it's not more than 45% of the build"
  - "you use the fitted house footprint.."
  - Disclosure, ruled "1y 2y": "Basement suite, inside the walls. Toronto limits a secondary suite to 45% of the house's interior floor area: {X} m² on this lot."
- The 45% denominator is the whole house, suite included: Spec 69a M-199 (:338). The 45% is a Layer 2 target and the interior share is a stored setting: Spec 69a :340 (operator ".85").
- host_interior_sqm is "the whole house's interior area (the 150.10.40.40(1) denominator, M-199); the main unit is this − `suite_interior_sqm`" (Spec 78:1148). Its suite twin is at :1149, and the step check is INV-13 at :1484.
- Precedent for the same product in the catalogue: reno_suite_max_interior_m2 = `l2(suite_interior_share_pct) × lv(compute_maxbld_scenarios_suite_interior_gfa_share) × reno_existing_gfa_m2` (layer3-catalogue.json:347; moves).
- Same roof. RR-0708 (MD:3648) asks for "a double check on which report line is reading it.  As per the error." The orchestrator's reading: a pitched headline over flat fitted rows.
- Changing an oracle case or a worked example is a ruling: .cursor/MCBYLAWS-QUEUE.md:107.
- Size: "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases" (Spec 137:209).
- Join: RR-0744 (MD:3857), operator verbatim "Proceed with the big board optimization recommendation ...", with the merges included (MD:3859). Larger cards: RR-0544 (MD:2809).

#### 2. What is built
#### 2.1 Houseplex floor (task-130)
- Add one revision on unit_count (detached_houseplex), behind a new switch formula:unit_count:increment_3. The increment label is the card's own ("3", plan:3.1).
  - Expression: `if(min(units_max; best_of(units_flat; units_pitched_a; units_pitched_b)) < lv(compute_maxbld_scenarios_houseplex_min_units); 0 units; min(units_max; best_of(units_flat; units_pitched_a; units_pitched_b)))`
  - Clauses: ["800.50(181)"]. Rules: the floor rule and the revision rule, named in the prereg.
- Set the base row to "envelope": true.
  - Why: rows.js:415 turns an envelope row whose value is ≤ 0 into not_buildable. The clauses are the row's clauses plus the l2 clauses the expression reads. This expression reads no l2, so the status is exactly not_buildable:800.50(181).
  - The revision cannot carry its own envelope: activeFormula copies only expression, optional_targets, input_flags and clauses (rows.js:392).
  - Side effect: with the switch off, a houseplex computed at exactly 0 units also reads not_buildable:10.20.40.40(1). That is the register R21 defect, lot 12389. This needs the operator's yes (Q2).
- Rows that read unit_count carry the status on through the evaluator's not_buildable propagation (evaluate-l3.mjs:498, :512): houseplex_bedrooms and unit_area_m2. This removes the division_by_zero on lot 12389.
- Declare the setting in the catalogue "settings" list, citing migration 286. Add the same key to scripts/seeds/logic_variables.json (today it is absent there; settings-drift.logic.test.ts Part 1 needs every catalogue setting to be a live logic variable there). Copy the value, bounds and description from migration 286. No new migration.
- Not shown: the page already hides not_buildable rows (report-presentation.json:18, :81 "hidden" list; seed-report-v2.mjs:629). The existing text "Allowed, but nothing fits on this lot as of right." is the source. No new copy.

#### 2.2 Suite size (task-77)
Four rows on house_with_secondary_suite only. Each is form expr, increment "5" (they read increment-5 fitted rows), envelope false, with its own formula switch on, clauses ["150.10.40.40(1)"], rules M-199 and M-451, and example_ids from the key (§5).

| id | design_option | expression |
|---|---|---|
| suite_interior_sqm | flat_or_shallow_roof | `lv(compute_maxbld_scenarios_suite_interior_gfa_share) × min(footprint_fit_m2; l2(suite_interior_share_pct) × (gfa_flat_m2 + footprint_fit_m2))` |
| host_interior_sqm | flat_or_shallow_roof | `lv(compute_maxbld_scenarios_suite_interior_gfa_share) × (gfa_flat_m2 + footprint_fit_m2)` |
| suite_interior_pitched_sqm | pitched | the same, with footprint_fit_pitched_m2 and gfa_pitched_m2 (task-495 rows) |
| host_interior_pitched_sqm | pitched | the same, with footprint_fit_pitched_m2 and gfa_pitched_m2 |

- The house's interior is its above-ground floor area plus a basement under the fitted footprint, times the interior share. The suite is the basement, capped at 45% of that interior.
- Two copies so that Option 4's suite comes from the same roof as its headline (Q1; PLAN-495-v1 Q8 recommended this line for task-77).
- No stored selector: RR-0746 item 2. The page card picks the copy that matches the headline word.
- No value means no number. A refused or unset fitted row, or a lot where the type is not permitted, carries its own status through the evaluator, and the test asserts the exact status per case.
  - The card asks for "not_evaluated with a named reason". The engine's closed words (vocab.json:466) may give not_permitted:<clause> on a lot where the type is not permitted. If so, the plan reads that as the card's line, and §11 records it.
- Labels go in row-labels.json:
  - suite_interior_sqm: "Suite size (up to), basement"
  - host_interior_sqm: "House interior floor area (whole house)"
  - The two pitched copies: the same labels with ", pitched".

#### 2.3 Switchboard
- Five formula rows: four rows plus the revision switch. Ruling field as in the existing rows.
- No new reading row. The suite rows rest on the readings their fitted inputs already carry (pathSwitches, rows.js:414).

#### 2.4 Spec notes (prior text kept)
- Spec 78: one dated note in P5.10 after the host_interior_sqm and suite_interior_sqm rows (:1148-1149).
  - It names the four rows, the formula as catalogue data, and the basement reading.
  - It quotes the 2026-11-18 lines (MD:686-707) verbatim and the floor rule at :852.
- Spec 69a: one `| | *Dated note ...*` row under M-199 (:338-340), in the form task-495 uses.
- Spec 133 is regenerated.

#### 3. Work guard and 40 seconds
- The revision adds no row. The suite rows add 4 rows per lot, on one type only.
- A0175's six types: task-495's 369 becomes 373.
- W3b: 373 × 5 = 1,865, under the limit of 1,870. That leaves room for 1 more row on any later card. No at_choice row, so W1 and W2 do not move.
- Timing is not measured (as task-495 §6).

#### 4. Data source and when it holds a value (trap 8)
- unit_count reads stored Layer 2 cells and the setting through the run. The setting holds a value once migration 286 is applied on the target database (UNVERIFIED on dev) and the seed row is in logic_variables.json.
- The suite rows read the fitted rows from the same run. On dev they hold values only after the dev re-run, which is a separate database card.
- Nothing is derived at read. The card's "derived at read (one headline field only if the storage-on-demand run keeps a headline store)" is dropped: the 2026-11-18 storage ruling (MD:702) computes and stores a lot's rows on first open. These are catalogue rows like every other.

#### 5. Tests first (red, then green)
New test: src/tests/steps/compute_maxbld_scenarios/increment5-suite-size.logic.test.ts. SPEC LINK: Spec 78 P5.10 and the new note; 69a M-199, M-451. Its key fixture is src/tests/fixtures/layer3/increment-5/suite-size.json.
- S1: the 25 golden lots × house_with_secondary_suite, both copies, tolerance 0.001 m².
  - The lane fills the expected values with an in-memory run at commit C, pastes them into the prereg, and stops for the operator's approval of the oracle lines (Q3).
  - Hand check: A0175 pitched, using PLAN-495-v1 §4 figures that are UNVERIFIED until task-495 folds. F = 98.77, G = 384.294, so 0.85 × min(98.77; 0.45 × 483.064 = 217.379) = 83.955. The basement binds.
- S2: identities on every computed case:
  - suite ≤ 0.45 × host ÷ share-free whole (INV-13 form: suite ≤ l2 pct × host)
  - suite ≤ share × footprint
  - host − suite > 0
  - A planted 0.55 share turns S2 red.
- S3: same roof. On each lot, the copy whose design_option matches the headline word on gfa_max_m2 (evaluate-l3.mjs headline flag) reads the fitted set with the headline's area. This uses task-495's R5 test constants, not stored data. A planted flat copy on A0175 (flat 378.812 ≠ 384.294) turns S3 red.
- S4: refused or not-permitted inputs give no number. The ridge-b lot A0553 shows the pitched copy refused, with its named reason.
- S5: tags, types (house_with_secondary_suite only), switches, validateCatalogue = [].

Extended: increment3-units-branches.logic.test.ts, new case (e), after case (d) at :70:
- unit_count 0 and 1 give not_buildable:800.50(181).
- unit_count 2 is computed.
- houseplex_bedrooms and unit_area_m2 are not_buildable on those cases.
- Switch off: 1 unit is computed as 1, and 0 units is not_buildable:10.20.40.40(1) (Q2).
- detached_house cells do not move (the :81 pattern).

Re-pins, each found by grep at the folded head. Each comment names this card and its prereg.

| file | what moves | value |
|---|---|---|
| increment2-revisions.logic.test.ts :53 | exact list of revised rows | + 'unit_count'; a new loop asserts its one revision, increment "3", switch formula:unit_count:increment_3 |
| layer3-catalogue.logic.test.ts (task-495's :119) | row count | task-495's folded 150 → 154; increment-5 branch on the secondary-suite type |
| switchboard.logic.test.ts (task-495's :41) | count | 195 → 200 |
| determinism.logic.test.ts (task-495's :76-77) | count | 369 → 373 |
| customer-report-compute.logic.test.ts (task-495's :293) | count | 415 → 419 |
| runner-plan.logic.test.ts (task-495's :116, :143, :144) | count | 2×415 → 2×419 |
| runtime-loader.logic.test.ts (task-495's :122) | count | 25×415 → 25×419 |
| increment3-building-type.logic.test.ts (task-495's :71, :75) | per-type count | +4 only where it counts house_with_secondary_suite; +0 for the houseplex (a revision adds no row) |
| settings-drift.logic.test.ts | catalogue-setting list or count, if it pins one | +1 |

- Values are re-pinned from the folded task-495 values. If task-495 folds with different numbers, the plan's targets are those plus the deltas above.
- bylaw-switchboard-confidence.logic.test.ts (task-495's :109) moves only if the formula rows count there. Grep at the head: re-pin with a door entry in the prereg, or list it green.
- Green by grep, no edit expected:
  - increment5-fitted-family.logic.test.ts: the new names do not end in _fit_pitched and are not family members
  - increment5-work-guard.logic.test.ts: W3b green
  - option-runs.logic.test.ts
  - golden-25.logic.test.ts: the mcproof-e25 key is not edited
- Any other red, or a count different from this table: the lane STOPS.

#### 6. Generated outputs (all on the Files line), as listed in PLAN-495-v1 §9

| output | generator |
|---|---|
| docs/reference/bylaw-layer2-input.json | generate-bylaw-layer2-input.mjs --write |
| docs/reference/maxbld-amendment-index.json | generate-amendment-index.mjs --write |
| expected-172.json, expected-4d.json | table_version edit |
| MB-27L2-G-STOR.json | table_version re-bind |
| catalogue-fields.json, report-v2.decl.json | seed-report-v2.mjs --write (+4 fields; row-labels.json is the hand edit beside them) |
| schema md / json / types | report-schema.mjs --write |
| web_landing.sample.json and the 104 goldens | report-capture.ts and report-page-capture.ts, then --check |
| 133_bylaw_handbook.md | generate-bylaw-handbook.mjs --write |
| logic-variables-registry.md | npm run logic-vars-docs (seed row added) |
| maxbld-report-field-inventory.md / .json | the field inventory generator --write (it records a hash of the settings seed; MD:3555 item 28) |
| the step descriptor (path on the Files line) | the step's own descriptor; the lane checks at the head whether the settings list sits there, and leaves it alone if not |
| loop record round-N | loop-gate.mjs, written once, last |

- Not moving: the rule map (dated-note form, no new M row), the golden-25 key, the addon key, scorecards (no migration).
- Any drift outside this table: STOP.

#### 7. Commits
- O1, orchestrator:
  - The Description below.
  - The MB row and MF row. Next free at writing, UNVERIFIED: MB-117 and MF-116, after task-495's MB-116 and MF-115. Read ~/Buildo-scratch/ids and correct the Files line if they differ.
  - Claim the rounds and the loop round after task-495's.
  - Plan review, then OPT (RR-0695).
- A: MF prereg and panel record, with the task file. Message: `docs(135_mcfrontend_decisions_register): MF-116 prereg and panel record (task-130 commit A)`
- B: MB prereg alone, with the task file.
  - rules[] for both scopes.
  - Oracle lines are S1 and case (e), pasted only after the operator's approval (Q3).
  - expected_repin is the §5 table.
  - Message: `docs(69a_mcbylaw_register): MB-117 prereg 1, committed alone with the task file (task-130)`
- C: red attempt. Only the new test, fixture, units-branches case and task file. It must be refused at S1 and case (e). Save red.out.
- D: the build.
  - Order: catalogue → switchboard → seed → labels → spec notes → tests and re-pins → generators → panel → loop record, last.
  - Subject: `feat(78_optimal_lot_configuration): MB-117 houseplex unit floor and the basement suite size per roof form (task-130)`
  - Trailers: Spec-diff, Operator-Ruling, McBylaws-Task, McFrontend-Task, Task.
  - No rule-id tokens in the message: rows are named in words (cite-arms.mjs).
  - If a second loop-record write is needed, it takes the next number.
- After D: station; output review (check-lane-close --review-diff task-130 | wc -c); a separate grounder.
  - Both review stages carry the reality check: S2 identities, and suite ≤ basement on real lots against Option 2's fitted figures.
  - Both also carry the report-line check (§8).
  - Close at BUILT; fold as a merge with the board as first parent.
- The dev re-run is not part of this card.

#### 8. Report-line table (RR-0708)
| new id | who reads it | binding card |
|---|---|---|
| suite_interior_sqm / suite_interior_pitched_sqm | o4 "Suite Size (up to)" tile and its See details line, the copy picked by the headline word | task-132 (task-133 joined into it, RR-0744) |
| host_interior_sqm / host_interior_pitched_sqm | o4 See details (the {X} line's denominator) | task-132 |
| unit_count not_buildable | o3 hidden (states.hidden) | none new |

#### 9. Size (Spec 137:209)
Estimate built from task-495's per-file figures and card A's actual result:

| part | chars |
|---|---|
| catalogue | ~11,000 |
| switchboard | ~2,500 |
| labels | ~500 |
| seed + registry + inventory + descriptor | ~6,200 |
| Spec 78 | ~9,000 |
| Spec 69a | ~10,000 |
| Spec 133 | ~2,000 |
| new test + fixture | ~20,000 |
| case (e) + V1 | ~4,500 |
| re-pins | ~27,000 |
| declaration group | ~10,000 |
| version-only | ~5,400 |
| preregs + panels | ~20,400 |
| total | ~128,500 |

- Card A's calibration (+5 to +11%) gives about 135,000 to 143,000: two parts.
- This is not a measured diff: the build does not exist.
- Stop at D if the measured range is over 160,000 with no ruling.
- Where the cut falls: first, one size ruling for this card. Otherwise the houseplex floor (§2.1, about 25,000) goes back out as its own card. Never inside a file, no phases (RR-0691).

#### 10. Carried from task-77, and what is dropped (each with its line)
Carried:
- The catalogue row(s), the formula as catalogue data, and the 0.85 setting.
- The 45 Layer 2 target.
- Basement of the fitted house, inside the walls, no stairs deduction.
- Catalogue increment "5". The card said "6" under the D-3 lock. Changed: the rows read increment-5 fitted rows; the lane checks the D-3 lock at the head and stops if it forbids "5".
- Not evaluated or no number when inputs are missing.
- Red first on the 25 golden lots, with a new key file. The McProof key golden-25/mcproof-e25.json is not edited, which keeps golden-25 green.
- The Spec 78 P5.10 dated note with the operator's disclosure text.
- Acceptance #1 to #8 and DoD #1 to #10. They are the same lines as task-130's and are kept once.

Dropped, each to a named home:
- See details disclosure text, Estimate pill, page section and binding: task-132 (the page card; slicePart (3)(4)).
- "derived at read": see §4.
- The M-199 stricter main-unit figure and the 150.10.40.40(2) whole-basement allowance: page disclosure text, on task-132. host_interior_sqm gives the denominator.
- Other-roof-form cost lines for Options 3 and 4: task-79 (Q4).
- B9.9/B9.10 unit-count rows: task-132 (RR-0693).
- units_fit (flat fitted) is not floored. The card names unit_count only; this goes to task-132 as a question.

#### 11. UNVERIFIED
- Whether a scenarios_not_buildable counter exists in the Layer 3 run. The read of the step library was refused by a hook (see report). If counting needs engine code, the lane STOPS and asks.
- Whether validateCatalogue accepts an increment "3" revision on an increment-3 row.
- Whether the descriptor lists settings.
- Whether migration 286 is applied on dev.
- The ids and round numbers.
- task-495's folded counts.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5 re-pin table: task-495's commit D moves the counts first and this card's D moves them again; both values stated (369→373, 415→419, 150→154, 195→200).
2: applies, §6 table and the Description Files line (the seed's registry and field inventory included).
3: applies, §7 commit messages name rows in words; ids only MB-117/MF-116 as in task-495.
4: applies, §0: head stated; every line in a task-495 file marked as moving; launch after task-495 (and task-489 if running) folds.
5: not applicable, no page-table key is added or removed; report-page.json is not edited on this card.
6: not applicable, new files are a test and a fixture under src/tests, outside the chk3 client component globs.
7: applies, §5: the increment2-revisions :53 exact list, the count pins and the green-by-grep list.
8: applies, §4: Layer 2 cells, migration 286 setting and seed, fitted rows after the dev re-run.
9: applies, §6: goldens and landing sample rewritten by report-capture.ts and report-page-capture.ts.
10: applies, the Files line is only in the Description; this plan refers to it.
11: applies, §7 D: loop record written once, last; a second write takes the next number.
12: not applicable, no UI change on this card; Option 4's 375px and tablet layout belongs to task-132.
13: applies, §2.1: no new copy; existing not_buildable text and hidden list (report-presentation.json:18, :81) named as source; disclosure text left for task-132.
14: applies, §10: every task-77 item carried or dropped with a line; task-495's carried findings stay with its own Option 5 card.

## Implementation Notes
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Options 3 and 4 engine rows. Joined into it: task-77 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md section 3, from line 170 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#3/3.1
- ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L24 sha256=a8382bc988ef
- ~/Buildo-scratch/lanes-20261117/inc-plan/3/BUILD-PASS.md#L1 sha256=d44a3f76da33

## Documents
- backlog/docs/increments/doc-5 - Increment-3-requirements.md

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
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

### backlog/docs/increments/doc-5 - Increment-3-requirements.md lines 1-67 of 67
~~~
---
id: doc-5
title: Increment 3 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 3 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The houseplex card o3 exists with the Max build tile, the Size per Unit tile and rows bound to gfa_max_m2, unit_area_m2, unit_count, houseplex_bedrooms and units_flat. Basement, roof, pitched roofs, height, cost and CoA parts are pending text. No Most space tag part and no neighbour block on o3.
counts: {"BUILT":13,"BUILT-NO-DATA":19,"NOT BUILT":5}

- F-HOUSEPLEX Houseplex option section o3 (detached_houseplex): Size per Unit tile, unit rows, basement/bedroom/roof rows, unit-size basis line: PARTLY: tiles and rows bound to declared fields; basement, roof, pitched-roof, height, cost and CoA parts pending

## Scenario
Detached houseplex (Option 3)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 3.4 GAP.11 | NOT BUILT |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 3.4 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b 3.4 GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B8 | Av. size per unit (incl. basement) tile (houseplex only) | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b 3.4 | BUILT |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a 3.4 GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.4 | Units (houseplex) | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 | BUILT |
| B9.5 | Size per unit (houseplex) | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 | BUILT |
| B9.6 | Basement (houseplex) | details | NOT-BOUND | 1.3 MB-44 3.4 | BUILT-NO-DATA |
| B9.7 | Bedrooms (houseplex) | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 | BUILT |
| B9.8 | Roof (houseplex) | details | NOT-BUILT | 1.3 MB-44 3.4 3.2 | BUILT-NO-DATA |
| B9.9 | Units with a flat roof (houseplex) | details | STORED-NOT-SERVED | 1.3 MB-44 3.4 3.2 | BUILT |
| B9.10 | Units with a pitched roof (houseplex) | details | NOT-BOUND | 1.3 MB-44 3.4 3.2 | BUILT-NO-DATA |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| R+19 | Houseplex See details line: size per unit includes the basement and the circulation share | details | ruled after the brief | MF-85 | BUILT |
| R+20 | Did the neighbours build bigger? for the houseplex (reach farther) with project cards | main | ruled after the brief | MF-71 7.2a GAP.7 | NOT BUILT |
| R+21 | Houseplex uncapped figure in Build bigger ("would need an FSI variance") | main | ruled after the brief | GAP.7 | NOT BUILT |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.22 | By-laws that apply (29): chips and clause rows | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.23 | Calculated date and by-law data version line (and Back to the report) | details | NOT-BUILT | GAP.4 |  |

## Scenarios (matrix-verified.json)
- Detached houseplex (2-4 units): cards o3; rows per category 0_lot=51 1_maxbuild=46 2_cost=30 3_images_side_above=30 4_coa_project=15 5_facts_header_image=22 6_details=93 7_search=38 suite_extra=0
~~~
(read the rest at backlog/docs/increments/doc-5 - Increment-3-requirements.md)

### Requirements: backlog/docs/increments/doc-5 - Increment-3-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-5 - Increment-3-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-5 - Increment-3-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-5 - Increment-3-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests (names RR-0746) — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)

## Prior reviews and lane reports
### task-130 (this task)
- (none)
### task-122 (dependency)
- docs/reports/lanes/2026-11-19/BL-MB94C/REPORT.md (lane report naming task-122)
- docs/reports/lanes/2026-11-19/BL-T122/REPORT.md (lane report naming task-122)

## Dependencies
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
