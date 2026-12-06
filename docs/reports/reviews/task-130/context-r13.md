# Review context for task-130 (3.1) written 2026-12-06 by backlog-brief.mjs (round 13)

## Task
task-130 3.1 Houseplex with fewer than 2 units: catalogue row change behind its own switch sets...
status: RUNNING · milestone: m-4 · assignee: @lane-mcengine130 · labels: 3, plan:3.1, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, comp:DN, R05, LANE-ENGINE

## Description
What it brings, in plain words:
- For the house with a secondary suite, two rows: the size of a basement suite (Suite Size, up to) and the whole house's interior floor area.
- They are computed as by-law catalogue rows from the fitted house.
- The suite is the fitted basement, capped at 45% of the whole house's interior, times the ruled interior share 0.85.
- Each is built twice, once from the flat-roof fitted house and once from the pitched one (task-495), so Option 4's suite always matches the roof of its headline.
- Joined into this card on 2026-12-04: task-77 (RR-0744).
- Line added on 2026-12-04 (RR-0694; RR-0799 ladder step 3; RR-0746): the roof pairing for Options 3 and 4 becomes by-law catalogue data, key fitted_family.headline_pairing, read by task-132 and by the R5 check. It rides this card's fold before GO-2, so the one dev pass stamps the final catalogue hash (RR-0786 c).
- Cut from this card on 2026-12-04: the houseplex floor, with its stored minimum and migration 339, is task-508 (RR-0763). The count of hidden scenarios is task-507 (RR-0758 B). task-508 builds first, then this card, then task-507, one directly after the other on the engine lane.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- 2026-11-18 (:685, :687, :689, :706-707):
- "It's the basement calculation and we disclose the maximum possible in the disclosure?"
- "we esnure it's not more than 45% of the build"
- "you use the fitted house footprint.."
- disclosure "1y 2y": "Basement suite, inside the walls. Toronto limits a secondary suite to 45% of the house's interior floor area: {X} m² on this lot." (the text goes to the page card).
- RR-0763 (:3975) "... 2. task-130: cut the houseplex floor and its migration into its own card? ... yess to all" (decision-346).
- RR-0708 (:3648) "... a double check on which report line is reading it.  As per the error." Hence one copy per roof form.
- RR-0746 (:3869) "1 yes 2. reco approved": the pairing "is stored later, when the houseplex pages are built" (MD:3871). task-132 is that card, and the rule lands here as catalogue data.
- RR-0799 (:4201) "yes add now": ladder step 3, "The rule behind such a choice is data in the by-law catalogue, not a test and not page code".
- RR-0804 (:4230-4233), operator: "yes" (to the orchestrator's question "pairing yes" or "pairing no"); ruled text at :4233: the roof pairing table is stored now as by-law catalogue data on this card, before the dev pass.
- RR-0744 (:3857) "Proceed with the big board optimization recommendation ..." (the join).
- RR-0544 (:2808), larger cards.

Not in scope:
- The houseplex floor and its setting (task-508).
- The count (task-507).
- The page: the Suite Size tile, the See details disclosure, the Estimate pill and the bindings (task-132, which task-133 joined).
- A stored roof selector row per lot (RR-0746). The per-lot winner is already the headline word on gfa_max_m2 (evaluate-l3.mjs:188). The pairing table itself is in scope (line of 2026-12-04).
- Storeys per roof form (done by task-495).
- The other-roof-form cost lines (task-79).
- The B9.9/B9.10 unit-count rows (task-132).
- vocab.json; any migration; any engine code.
- The dev re-run (its own database card).

Depends on: task-495 (folded) and task-508, which folds first.
- The two cards share layer3-catalogue.json, switchboard.json, Spec 78, Spec 133 and the version-only files, so this card's counts are re-pinned from task-508's folded values.
- Fold order with task-506 (it shares the report decl, the schema files, the landing sample and the goldens): whichever folds second re-runs the four report generators on the board's side (plan section 0).

Queue rows: MB-117 and MF-117. MF-116 belongs to task-501. The orchestrator claims them with round-242 (MF prereg), round-243 (MB prereg) and the loop record round-91 (task-508 takes round-90).

Acceptance (this card):
- Four suite rows on house_with_secondary_suite at increment 6, one pair per roof form.
- The hand-derived lines hold within 0.001 m², the identities hold, and each copy reads its own roof.
- Refused or missing inputs give a named field status, never a number or 0 m².
- Every count change is a named re-pin, and every generator --check is green.
- Work guard: 373 × 5 = 1,865, under the 1,870 limit.

Size: GUESS about 107,000 to 118,000 characters (+~3,000 for the pairing line), two review parts.

Changed triage lines (in full): The lane stops at the build commit if it measures over 160,000 (Spec 137:209).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-117-1.json, docs/reports/panels/MF-117.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-117-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-117-2.json, docs/reports/panels/MB-117.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, docs/specs/01-pipeline/122_split_manifest.json, src/tests/steps/compute_maxbld_scenarios/increment6-suite-size.logic.test.ts, src/tests/fixtures/layer3/increment-6/suite-size.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-91.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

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
#### PLAN-130-v4. task-130 (joined: task-77): the basement suite size on the house with a secondary suite, one pair of rows per roof form
- Change note v4 (2026-12-05): a cite and status refresh at board head 4bd964020, after the folds of task-506 (e7d876921), task-498 (51177d4d9), task-513 (712777a37), task-509 (e5e0dd1fb), task-508 (7ee9b9c24) and task-499 (ec383fa77). Moved line cites are corrected and task-508 and task-506 are marked folded. It also makes four named plan corrections: (1) P1 reads the live gfa_max_m2 revision the way the engine does (§5 P1); (2) the count words in two test titles become named re-pins (§5 table); (3) the four rows are appended at catalogue rows 150 to 153, with a new index band re-pin (§2.1, §5 table); (4) the four switch rows are appended at switchboard rows 196 to 199, so P7 stays green (§2.2, §5 green by grep). The Files line and the commit order are unchanged.
Lane mcengine130, engine lane. Type build.
- Changes: the catalogue, the switchboard and the labels. No migration and no engine code.
- Execution provider: claude.
- The houseplex floor of v2 (sections 2.1-2.2) is task-508 (RR-0763), and the count is task-507. This plan stands alone for its round 2 review.

#### 0. Head and order
- Board head: 4bd964020 (task-508 folded at 7ee9b9c24; task-500 folded at ad3a173bd; the two commits after e256c0d85, 8c1ca5bef and 4bd964020, touch only task-512's card and triage). It replaces the v3 head ed895ea2e, the v1 heads 8ecc1c71a and 818fb013c, and the grounder's read head d81329b28.
- Every repo cite was re-read at 4bd964020. The cites that moved since ed895ea2e are corrected in v4.
- Build order: task-508 (folded at 7ee9b9c24), then this card, then task-507, with nothing between them on the engine lane (RR-0763 reading).
- task-508 went first (folded at 7ee9b9c24) because task-507 depends on it and its migration 339 goes earliest to the database card task-143.
- This card's count re-pins start from task-508's folded values: switchboard 196, the others unmoved by task-508.
- Depends on task-495 (folded) and task-508 (folded at 7ee9b9c24).
- GO-2 order: this card folds before GO-2 (task-143 card:96, step 5 before step 8). If this card cannot fold before GO-2: STOP and ask the operator; no second arm (line of 2026-12-04, card notes).
- Fold order with the report lanes: task-489 (folded at af56aba22) and task-500 (folded at ad3a173bd) are on the board; task-506 (folded at e7d876921, directly after task-500) and task-508 (folded at 7ee9b9c24; it built first and moved the same declaration and fixture hashes) share report-v2.decl.json, catalogue-fields.json, the schema md/json/types, web_landing.sample.json and the 104 goldens. This card folds after both, so it re-runs four generators, in this order, each followed by its --check:
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write
2. node scripts/analysis/report-schema.mjs --write
3. npx tsx scripts/surfaces/report-capture.ts
4. npx tsx scripts/surfaces/report-page-capture.ts
- The landing sample starts from the board's copy, never the lane's (the task-495 fold).
- Each of the four generators above is followed by its --check. Any non-zero exit discards that run and restarts at step 1. All four --checks run once more as one end gate before commit D.
- The later fold of task-506, task-508 and task-130 (this card's; task-506 and task-508 are folded) re-computes the catalogue and switchboard sha pins (layer3-catalogue.logic.test.ts:47, :61; a sha cannot be merged by arithmetic) and re-runs the declaration and fixture generators. The 104 fixtures are exempt from the review diff (scripts/analysis/rule-lists.json:261).
- Line drift only: rows are named by id, and cites are re-read at the launch head.
- The source of the join, ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md §3 (:170-237):
- Its item 4 is done by task-495 (storeys_fit_pitched, layer3-catalogue.json:376).
- RR-0696 item 9 (MD:3590), "9 yes = Options 3 and 4 store which roof form leads, per type, now", is the orchestrator's reading, not a ruling (the line opens "Reading (mine, not a ruling)").
- The ruling is RR-0746 (MD:3869): "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built." So no roof selector ROW is stored. The pairing TABLE is stored now as catalogue data (ruled by RR-0804, MORNING-DECISIONS.md:4233, the operator's "yes" to the question pairing yes or pairing no; line of 2026-12-04; RR-0799 ladder step 3; task-132's plan; section 2.4 here), so the one dev pass (RR-0786 c, task-143 card:96 step 8) stamps the final catalogue hash.

#### 1. Rules quoted first
- Suite size. Operator, 2026-11-18, verbatim (MD:684-707):
- "It's the basement calculation and we disclose the maximum possible in the disclosure?"
- "we esnure it's not more than 45% of the build"
- "you use the fitted house footprint.."
- Disclosure, ruled "1y 2y": "Basement suite, inside the walls. Toronto limits a secondary suite to 45% of the house's interior floor area: {X} m² on this lot."
- The 45% denominator is the whole house, suite included: Spec 69a M-199 (:338).
- The 45% is the Layer 2 target suite_interior_share_pct: migration 329 (:4); layer2-scope.json:46.
- The share 0.85 is a stored setting: 69a :340, "RULED 2026-11-13 (operator)". It is the catalogue setting at layer3-catalogue.json:226, from migration 330.
- host_interior_sqm and suite_interior_sqm: Spec 78:1148-1149. INV-13 at Spec 78:1488.
- Precedent: reno_suite_max_interior_m2, increment "6" (layer3-catalogue.json:355).
- The D-3 scope guard (layer3-catalogue.logic.test.ts:197): "no catalogue row of the suite house cites 150.10.40.40 or reads suite_interior_sqm before increment 6" (M-379; :196 "owed to increment 6"). Editing it would be a ruling (MCBYLAWS-QUEUE.md:107).
- Status words: vocab.json:465 holds the scenario words; :466 the field words (no not_permitted); :468 the written form. Not edited.
- Same roof: RR-0708 (MD:3648).
- Changing an oracle case or a worked example is a ruling: .cursor/MCBYLAWS-QUEUE.md:107.
- Size: Spec 137:209.
- Join: RR-0744 (MD:3857, :3859). Split: RR-0763 (MD:3975).

#### 2. What is built
#### 2.1 Suite size (task-77): increment 6
- Four rows on house_with_secondary_suite only. Each has:
- form expr, unit m2, envelope false;
- its own formula switch, on;
- clauses ["150.10.40.40(1)"], rules ["M-199", "INV-13"], and example_ids from the key. The ruling of the 0.85 share (item 7 of the MB-27 increment-6 decision list) is carried by the setting's own citation (layer3-catalogue.json:226), not as a rules[] token.
- The four suite rows are increment 6, as the D-3 guard requires (layer3-catalogue.logic.test.ts:197). validateCatalogue accepts '6' (:192), and the precedent row is at increment 6.
- M-451 is dropped from rules[]: it tags LV-7 and LV-8 to the garden suite (69a:598). The share setting keeps its own M-451 (:226).
- Position: the four rows are appended after the last row, at catalogue rows 150 to 153 (suite_interior_sqm, host_interior_sqm, suite_interior_pitched_sqm, host_interior_pitched_sqm). This follows task-495, which appended its pitched rows at 140 to 149 (layer3-catalogue.logic.test.ts:126). Every row they read is an existing row (footprint_fit_pitched_m2 is row 143), so the row order stays topological. The end is the position that moves the fewest pins: it shifts none of the index bands of layer3-catalogue.logic.test.ts:125-148, so it needs one new band (section 5), and it leaves catalogue rows 0 to 139, which P7 hashes (increment5-fitted-pitched.logic.test.ts:317-320), unchanged. Any earlier position shifts the bands at 107, 128, 131 or 140, and below 140 it also moves P7.

| id | design_option | expression |
|---|---|---|
| suite_interior_sqm | flat_or_shallow_roof | `lv(compute_maxbld_scenarios_suite_interior_gfa_share) × min(footprint_fit_m2; l2(suite_interior_share_pct) × (gfa_flat_m2 + footprint_fit_m2))` |
| host_interior_sqm | flat_or_shallow_roof | `lv(compute_maxbld_scenarios_suite_interior_gfa_share) × (gfa_flat_m2 + footprint_fit_m2)` |
| suite_interior_pitched_sqm | pitched | the same, with footprint_fit_pitched_m2 (:374) and gfa_pitched_m2 (:277) |
| host_interior_pitched_sqm | pitched | the same, with footprint_fit_pitched_m2 and gfa_pitched_m2 |

- What the rows mean: the house's interior is its above-ground floor area plus a basement under the fitted footprint, times the share. The suite is the basement, capped at 45% of that interior.
- Two copies, so Option 4's suite comes from the headline's roof. No stored selector row (RR-0746 item 2); the pairing table is the catalogue key of section 2.4.
- No value means no number: refused or unset inputs carry a named field status (vocab.json:466), as section 5 S4 shows.
- Labels, in row-labels.json:
- suite_interior_sqm: "Suite size (up to), basement"
- host_interior_sqm: "House interior floor area (whole house)"
- the pitched copies: the same with ", pitched".

#### 2.2 Switchboard
- Four formula rows (formula:suite_interior_sqm, formula:host_interior_sqm, formula:suite_interior_pitched_sqm, formula:host_interior_pitched_sqm), state on, with the ruling field as at switchboard.json:74-76.
- Position: the four formula rows are appended after the last row, at switchboard rows 196 to 199 (after reading:pitched_fit_attic_recount, row 195). This follows task-495, which appended its pitched switches and readings at rows 184 to 195. P7 hashes switchboard rows 0 to 182 only (increment5-fitted-pitched.logic.test.ts:320), so it stays green. By contrast, task-508 put its switch in at row 78 and had to re-pin P7 (8bc532fef).
- No reading row: the suite rows rest on their fitted inputs' readings (pathSwitches, rows.js:414).

#### 2.3 Spec notes (prior text kept)
- Spec 78: one dated note at the end of P5.10, after task-508's note (:1236, itself after the task-495 note at :1234), before P5.10a (:1238). It names:
- the four rows and the formula as data;
- the basement reading;
- the 2026-11-18 lines, verbatim;
- the roof pairing key fitted_family.headline_pairing (RR-0746, RR-0799).
- Spec 69a: one placement for the 69a note: a `| | *Dated note 2026-12-04 ...*` row after :340, under M-199 and before M-200 (:341), in the form at :702.
- Spec 133 is regenerated: node scripts/generate-bylaw-handbook.mjs --write, then --check. It was 139,896 bytes against the 140,000 cap at 60f9ac64d (docs/specs/01-pipeline/122_split_manifest.json:69-70), and task-508 regenerated it at its fold (7ee9b9c24): 139,949 bytes at 4bd964020. If this card's --write measures above 140,000, D writes a new why in 122_split_manifest.json in the same edit, sized from the measured bytes and recorded in the output review. The cap's why at 122_split_manifest.json:70 says "the cap is raised to 2400 lines / 140,000 bytes", a REVIEWED RAISE of 2026-10-30 that had an operator ruling; this one is a reviewed hand-edit. A measure over 150,000 is a STOP. Pending item if the operator wants to rule it instead: a no changes nothing in the build.

#### 2.4 The roof pairing table (line of 2026-12-04, for task-132)
- Ruled by RR-0804 (MORNING-DECISIONS.md:4233): "pairing yes: the roof pairing table for Options 3 and 4 is stored now as by-law catalogue data (fitted_family.headline_pairing) on task-130, before the dev pass" (the operator's own word at :4231 is "yes", answering the orchestrator's question). The table is stored now on this card, before the dev pass. This settles the round 2 conflict of RR-0746 against RR-0799 (plan-compliance-step-132#2).
- Had the answer been no, this section, P1, the R5 ridge rule and re-point, the $comment edit and the prereg pairing line (about 3,000 characters) would have dropped, and task-132 would have stored the key, moving the GO-2 catalogue hash again.
- Add layer3-catalogue.json fitted_family.headline_pairing exactly as written in the line (row gfa_max_m2; building_type detached_houseplex and house_with_secondary_suite; candidates gfa_flat_m2 → roof_form flat_or_shallow_roof, fitted base; gfa_pitched_a_m2 → pitched, pitched; gfa_pitched_b_m2 → pitched, fitted null, reason fitted_ridge_runs_other_way).
- No row, switch or engine code. It is not a fingerprinted file and not a report FP file. The catalogue sha re-pin of D covers it.
- Read by task-132 roofFlags (project.ts) and by R5 of increment5-fitted-family.logic.test.ts.
- The key is copied verbatim from the line in this card's Implementation Notes, its $comment included. Nothing is reworded or re-ordered.
- In the same edit, the lane updates the stale sentence in fitted_family.pitched.$comment (layer3-catalogue.json:229):
- from "The roof pairing for Options 3 and 4 is a test check on this card (RR-0746)";
- to "The roof pairing for Options 3 and 4 is data in fitted_family.headline_pairing (task-130; RR-0746, RR-0799)".
- Both bytes changes are covered by the one catalogue sha re-pin of D.

#### 3. Work guard
- +4 rows per lot, on one type. A0175's six types go from 369 to 373. W3b: 373 × 5 = 1,865, under 1,870.
- The work guard test, on the board since the task-495 fold: increment5-work-guard.logic.test.ts:10 and :18. Its measured text 1,845 becomes 1,865 (369 becomes 373), as a named re-pin.

#### 4. Data source and when it holds a value (trap 8)
- The rows read the fitted rows of the same run (dev values after the dev re-run) and l2(suite_interior_share_pct).
- The cell is on a database only after migration 329's Layer 2 night. UNVERIFIED on dev.
- No golden fixture carries the cell, so in the in-memory golden run the rows read not_evaluated, missing_input:absent_target. The captures show that.
- Nothing is derived at read (MD:702).

#### 5. Tests first (red, then green)
The failing tests are written here, case by case.

Hand-derived oracle lines are worked by hand from the approved keys, never from an engine run: suite = s × min(F; p × (G + F)) and host = s × (G + F), with s = 0.85 and p = 45 %.

Record search for Q3: `grep -n -i 'in-memory\|oracle line'` over MORNING-DECISIONS.md finds one unrelated line (:110). Q3 of v1 is dropped: no engine-run oracle line remains, and every S1 line is hand-derived from the approved keys:
- fitted-alone.json, McProof key v2.1;
- fitted-pitched.json, task-495's hand key.

New test: src/tests/steps/compute_maxbld_scenarios/increment6-suite-size.logic.test.ts (SPEC LINK: Spec 78 P5.10 and the note; 69a M-199). Fixture: src/tests/fixtures/layer3/increment-6/suite-size.json.
- The share cell is planted at 45 (clause 150.10.40.40(1)) and labelled planted.
- The fitted rows are injected from the keys. Tolerance 0.001 m2.

- S1, flat: all 24 computed suite-house lines of fitted-alone.json. Examples written into commit B:
- A0175: G 378.812, F 98.77. suite 83.9545, host 405.9447 (the basement binds: 214.912 > 98.77).
- A0067: suite 118.575, host 355.725.
- A0553: suite 51.658155, host 231.944175.
- S1, pitched:
- A0561 (fitted-pitched.json:166-181): G 235.469, F 60.69. suite 51.5865, host 251.73515.
- A0097 (:182-197): suite 159.239, host 636.956.
- v1's "A0175 pitched 83.955" used the houseplex line (:135-148). The suite house has no A0175 pitched line.
- The 45 % arm (planted, both copies): G = F = 100. suite 0.85 × 90 = 76.5; host 170.
- No golden lot reaches it: every computed suite-house line has G ≥ 2F.
- This makes one basement-bound and one cap-bound vector per roof form.
- S2, identities:
- suite at most l2(suite_interior_share_pct) times host (INV-13, Spec 78:1488);
- suite ≤ s × F;
- host − suite > 0.
- An engine fed a planted 55 % cell and checked against 45 % turns S2 red.
- S3, same roof: the copy matching the headline word on gfa_max_m2 (headline:<label>, evaluate-l3.mjs:188) reads the matching fitted set. A planted flat copy on A0561 (232.764 ≠ 235.469) turns S3 red.
- S4. S4 asserts a field word of vocab.json:466: a field cannot carry not_permitted (vocab.json:466). The tile word is not_evaluated or not_buildable.
- (i) A0553 on the suite house, flat computed with pitched refused: the flat copies are computed; the pitched copies are not_evaluated fitted_ridge_runs_other_way (fitted-pitched.json:215-219), value null.
- (ii) A0166: all four not_evaluated, with the reason footprint_max_m2 carries (:239-243).
- (iii) A refused share cell: the cell is planted not_evaluated with a Layer 2 reason. The suite copies carry it (vocab.json:464), value null, not 0 m2. The host copies are computed.
- (iv) An absent share cell: not_evaluated, missing_input:absent_target (evaluate-l3.mjs:71-74).
- (v) An unset share setting: all four not_evaluated, with reason missing_input:lv(compute_maxbld_scenarios_suite_interior_gfa_share). readLv (evaluate-l3.mjs:400-404) returns neAt with the missing_input: prefix, never the declared default; the prefixes are at layer3-catalogue.json:105 and :107. On a real run the step refuses before compute (compute library :600-601).
- (vi) gfa_flat_m2 planted not_buildable: the flat copies are not_buildable (evaluate-l3.mjs:61-68), so hidden. A 0 m2 suite is never shown: F = G ÷ storeys > 0 when G > 0, and G ≤ 0 is not_buildable (layer3-catalogue.json:245).
- S5:
- type house_with_secondary_suite only, increment "6";
- the switches are present;
- validateCatalogue = [];
- the D-3 scope guard (layer3-catalogue.logic.test.ts:197) stays green, unedited;
- increment6-renovation-seeds.logic.test.ts:95-107 stays green.
- Verified by named lock, no partial green: each lock proven both ways: red at C, green at D.

Re-pins (named), from task-508's folded values. The bases (rows 150, switchboard 195 to 196 by task-508, determinism 369, customer compute 415, work guard 1,845) are re-read at the launch head (task-508 folded at 7ee9b9c24; all five read so at 4bd964020). If any base differs, the lane STOPs and re-derives this table from the measured value:

| file | what | value |
|---|---|---|
| layer3-catalogue.logic.test.ts:123 (row count) | rows | 150 → 154 |
| layer3-catalogue.logic.test.ts:125-148 (row index bands) | new band | a first branch i >= 150: increment '6', building_type ['house_with_secondary_suite'] (named re-pin, MB-117); the bands at 140, 131, 128 and 107 are unchanged (section 2.1) |
| layer3-catalogue.logic.test.ts:47, :61 | catalogue and switchboard sha pins | re-computed from this card's bytes, hash-only, after task-508's values |
| switchboard.logic.test.ts:41 | count | 196 → 200 |
| switchboard.logic.test.ts:39 (test title) | count words | "one hundred and ninety-six rows" → "two hundred rows", in the same edit as :41, as task-508 did in 7cdc9f5e9 |
| determinism.logic.test.ts:76-77 | count | 369 → 373 |
| determinism.logic.test.ts:73 (test title) | count words | "three hundred and sixty-nine equal rows" → "three hundred and seventy-three equal rows", in the same edit as :76-77 (the title task-495 set in 2230db3cb) |
| customer-report-compute.logic.test.ts:315 | count | 415 → 419 |
| runner-plan.logic.test.ts:116, :143, :144 | count | 2 × 415 → 2 × 419 |
| runtime-loader.logic.test.ts:122 | count | 25 × 415 → 25 × 419 |
| increment5-work-guard.logic.test.ts:10, :18 | measured | 1,845 → 1,865 |

- Pairing line (section 2.4), in increment5-fitted-family.logic.test.ts:
- The R5 comment (:288-290) gets a dated note. The header lines :13-14 are reworded, and so are the R5 describe title (:323) and its it() titles, from held as test constants to read from fitted_family.headline_pairing.
- Cites at the board head: the constant is :291-295, the area line :314-315 with its null branch :316, and the comment :288-290.
- the ROOF_PAIRING constant (:291-295) is replaced by pairingOf(CAT()). pairingOf prefixes headline: to each bare candidate id before feeding R5 (headline:gfa_flat_m2 and so on, the word evaluate-l3.mjs:188 stores) and maps base → flat, pitched → pitched, null → refuse. R5 verdicts, R5_TYPES and R5_REFUSED are unchanged;
- R5 gains one rule in roofViolations, before the area check: when the pairing says pitched and the case's footprint_fit_pitched_m2 is refused with reason fitted_ridge_runs_other_way, push "R5: <case> pitched set refused fitted_ridge_runs_other_way under <word>".
- This rule tests the key against the engine's computed rows, which do not come from the key. That makes it a real lock, unlike a P1 rule that would compare the key with the same seed file.
- With the true pairing no lot trips it: the four R5_REFUSED cases are head-null or take the refuse branch;
- The ridge rule covers only a pitched pairing meeting a ridge-refused set; it is not a general guard. Every other refusal is caught by the exact R5_REFUSED set on the golden lots;
- new lock P1:
- candidates equal the best_of candidates of the gfa_max_m2 row's live revision. P1 picks that revision the way the engine does: the latest revision whose switch is on (scripts/lib/compute/maxbld/rows.js:384-388). P1 finds the row by id, sorts its revisions by increment with the newest first, and takes the first one whose switch row in switchboard.json is on. At the head that is revisions[1] (increment 3, switch formula:unit_count:increment_3, task-508; layer3-catalogue.json:239, switchboard.json:83). That expression holds two best_of calls. P1 reads the gfa candidates' best_of in the else branch, which is the one with a ceiling: argument; the floor's best_of inside the condition has none. The candidates are its arguments before ceiling:, the same three as in revisions[0]: gfa_flat_m2, gfa_pitched_a_m2 and gfa_pitched_b_m2. The base expression has no best_of (layer3-catalogue.json:239). P1 never scans the file. The else branch equals revisions[0]'s expression verbatim, and increment3-units-branches.logic.test.ts:267-273 already locks that (ELSE_OF, :96), so P1 adds no second check of it;
- building_type equals R5_TYPES;
- fitted is base, pitched, or null with a reason in refuse_reasons;
- each candidate's roof_form equals the design_option.roof_form of its own row (gfa_flat_m2 flat_or_shallow_roof; gfa_pitched_a_m2 and gfa_pitched_b_m2 pitched; layer3-catalogue.json:245, :257, :272);
- fitted base goes only with flat_or_shallow_roof, and pitched or null only with pitched.
- task-132's R0 reads the same live revision;
- The three existing plants (:340, :341, :345) spread pairingOf(CAT()) in place of ROOF_PAIRING and stay red by their own paths. R5_REFUSED stays the only hard-coded oracle, and the key is checked against engine rows, not a constant.
- pairingOf throws a named error on an absent key or absent candidates and never returns the old defaults. The exact R5_REFUSED comparison closes the empty-key hole.
- planted both ways:
- dropping gfa_pitched_b_m2 from candidates is red at P1;
- an absent headline_pairing key, and candidates {}, each make pairingOf throw its named error (red);
- gfa_flat_m2 with roof_form pitched is red at P1;
- fitted pitched on gfa_pitched_b_m2 is red at the new R5 rule on A0553|detached_houseplex. That lot has a pitched_b headline (the existing pitched_b → flat plant at :340-341), and its footprint_fit_pitched_m2 carries fitted_ridge_runs_other_way, which the refuse branch at :310 already requires.
- Without the new rule this plant stays green: area is null at :314-316, the case goes to refused, and A0553 is already in R5_REFUSED. So the rule is proven red first.
- Green by grep:
- increment3-building-type (:71, :75 count detached_house only); option-runs; golden-25 (key not edited);
- increment6-no-law-number; increment6-renovation-seeds;
- report-record.logic, report-record.infra, admin-report-preview-live.
- increment5-fitted-pitched P7 (:317-320, :328): catalogue rows 0 to 139 and switchboard rows 0 to 182 are unchanged, because the new rows are appended (sections 2.1 and 2.2); increment3-units-branches (j) (:267-273): gfa_max_m2 is not edited.
- Any other red: STOP.

#### 6. Generated outputs
| output | generator |
|---|---|
| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write, then --check |
| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write, then --check |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | table_version edit / re-bind |
| catalogue-fields.json, report-v2.decl.json | node scripts/surfaces/_schema/seed-report-v2.mjs --write (four files: the decl, report-presentation.json and report-v2.rulings.json beside it, and catalogue-fields.json; +4 fields; presentation and rulings expected byte-equal, STOP if they move) |
| schema md / json / types | node scripts/analysis/report-schema.mjs --write |
| web_landing.sample.json and the 104 goldens | npx tsx scripts/surfaces/report-capture.ts and npx tsx scripts/surfaces/report-page-capture.ts, then --check |
| maxbld-report-field-inventory.md / .json | node scripts/analysis/report-fields.mjs --write, then --check |
| 133_bylaw_handbook.md | node scripts/generate-bylaw-handbook.mjs --write |
| maxbld-field-lineage.json | node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check |
| loop record round-91 | node scripts/analysis/mcbylaws-loop/loop-gate.mjs, written once, last |

- Not moving: the rule map, the golden-25 key, the addon key, the settings seed. Any drift outside this table: STOP.
- Every --write row is followed by its --check. Any non-zero exit is a STOP: that run is discarded and the sequence restarts at step 1. Before commit D all generator --checks run once more as one end gate. Acceptance: every generator --check is green.

#### 7. Commits
- O1, orchestrator:
- the Description;
- the rows MB-117 (MCBYLAWS-QUEUE.md:1063) and MF-117 (MF-116 belongs to task-501; MCFRONTEND-QUEUE.md:480), both placed at 3ff15d7d4;
- claims for round-242 (MF), round-243 (MB) and round-loop1-91;
- plan review round 2, then OPT (RR-0695).
- A: the MF prereg and panel record, with the task file. Message: `docs(135_mcfrontend_decisions_register): MF-117 prereg and panel record (task-130 commit A)`
- B: the MB prereg alone, with the task file. prereg-MB-117-1.json records rules M-199 and INV-13 beside the expected moves (MCBYLAWS-QUEUE.md:109-110; Spec 133 CITE-4 stage-6 rules checklist). M-199 and INV-13 are the prereg rules.
- The 0.85 share ruling is carried by the setting's own citation (layer3-catalogue.json:226), not as a rules token. Item 7 of the MB-27 increment-6 decision list is not a register row id (the round 1 LOW point's answer).
- These tokens stay in the prereg: no commit subject carries an M-n or INV-n token (Spec 137 §7.6 trap 3; cite-parse.mjs:11-13).
- B carries the hand-derived expected moves (S1, S4 and the vectors above). So commit B holds the expected moves before any code.
- B also carries the pairing line's expected move:
- increment5-fitted-family R5 reads fitted_family.headline_pairing through pairingOf, which prefixes headline:;
- the ROOF_PAIRING constant is gone; R5 verdicts and R5_REFUSED are unchanged;
- the new R5 ridge rule turns the plant fitted pitched on gfa_pitched_b_m2 red on A0553|detached_houseplex;
- P1 is red at C (no key) and green at D;
- the catalogue sha re-pin of D includes the key and the updated fitted_family.pitched.$comment sentence.
- Message: `docs(69a_mcbylaw_register): MB-117 prereg 1, committed alone with the task file (task-130)`
- C is the red attempt, written before any seed edit. It holds:
- the new test and its fixture;
- in increment5-fitted-family.logic.test.ts: the P1 lock, the R5 re-point, its ridge rule with the planted case, the dated note on the R5 comment (:288-290), the header lines :13-14 and the reworded describe (:323) and it() titles;
- the task file.
- Refused at S1 and P1. Save red.out.
- D:
- Order: catalogue → switchboard → labels → spec notes → tests and re-pins → generators → panel → loop record, last.
- Subject: `feat(78_optimal_lot_configuration): MB-117 the basement suite size per roof form (task-130)`
- Trailers: Spec-diff, Operator-Ruling, McBylaws-Task, McFrontend-Task, Task.
- Write no M-n, LC-n, R-XX, INV-n, BOOT-1 or "Spec 133 section m.N" token in the messages of commits A, B, C and D or in any of their trailers (Spec-diff, Operator-Ruling, McBylaws-Task, McFrontend-Task, Task) (cite-parse.mjs:11-13).
- After D:
- the full station suite (RR-0751);
- the output review;
- a separate grounder with the reality check and the report-line check;
- close at BUILT; fold as a merge.
- If this card cannot fold before GO-2 (task-143 card:96 step 8): STOP and ask the operator; no second arm. The fallback is the card's own line (the line of 2026-12-04 in the Implementation Notes); RR-0804's reading at MD:4234 agrees.

#### 8. Report-line table (RR-0708)
| new id | who reads it | binding card |
|---|---|---|
| suite_interior_sqm / suite_interior_pitched_sqm | the o4 "Suite Size (up to)" tile and See details, taking the copy the headline word picks | task-132 |
| host_interior_sqm / host_interior_pitched_sqm | o4 See details (the {X} denominator) | task-132 |
| fitted_family.headline_pairing (catalogue key, not a row) | task-132 roofFlags: the fitted set and title roof word of o3 and o4 | task-132 |

- Option 4 must not bind the flat copies before task-132 binds the roof-matched copy.

#### 9. Size (Spec 137:209), GUESS, not measured
GUESS labelled with its source: task-495 measured 209,316 against 181,600 estimated (+15.3%); card A ran +5 to +11%.

| part | chars |
|---|---|
| catalogue (four rows) | ~8,000 |
| switchboard | ~2,500 |
| labels | ~500 |
| Spec 78 | ~4,500 |
| Spec 69a | ~10,000 |
| Spec 133 | ~1,000 |
| new test + fixture | ~22,000 |
| count re-pins and the two sha pins | ~22,500 |
| declaration group | ~10,000 |
| version-only | ~5,400 |
| preregs + panels | ~13,000 |
| roof pairing key, P1 lock, R5 re-point, prereg line (line of 2026-12-04) | ~3,000 |
| total | ~102,400 |

- The grounder's restatement was 135,000 to 150,000 before the setting, for the whole card. Without the floor (task-508), the estimate is about 107,000 to 118,000 with the pairing line (the 104 fixtures are exempt from the review diff). Two parts.
- Stop at D over 160,000: a size ruling first. There is no other cut left.

#### 10. Carried from task-77, and what is dropped
Carried:
- The rows, the formula as data, the 0.85 setting, the 45 target, the fitted basement inside the walls;
- increment "6";
- no number when inputs are missing;
- red first with a new key file (mcproof-e25 not edited);
- the Spec 78 note;
- Acceptance #1 to #8 and DoD #1 to #10.

Dropped, each to a named home:
- The disclosure text, the Estimate pill, the page section and the binding: task-132.
- "derived at read": section 4.
- The M-199 stricter figure and the 150.10.40.40(2) allowance: task-132, with host_interior_sqm as the denominator. The basement-or-limit-binds disclosure goes to task-132 as well.
- Other-roof-form costs: task-79.
- B9.9/B9.10: task-132.
- units_fit floor: task-132 as a question.
- The houseplex floor and its setting: task-508 (RR-0763).
- The count: task-507.

#### 11. UNVERIFIED
- Whether the unit check accepts min() over m2 and l2(pct) × m2 (the validateCatalogue case at C; STOP if it is refused).
- Whether dev holds the share cell.
- (settled) The lv reader's reason text: section 5 S4 (v).
- Fold before GO-2 or STOP (sections 0 and 7): whether task-143's order holds is read at the fold.
- task-508's folded counts (folded at 7ee9b9c24 and read at 4bd964020; re-read at launch; a differing base is a STOP, section 5).
- The ids.
- Whether validateCatalogue and the lexicon and name-space checks accept the new fitted_family.headline_pairing key (proven at D; STOP if refused).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: task-508 moved the switchboard 195→196 (folded at 7ee9b9c24); this card moves 196→200, 150→154, 369→373, 415→419, 1,845→1,865.
2: applies, §6 and the Files line.
3: applies, §7: ids only MB-117/MF-117; the token classes stated.
4: applies, §0: head 4bd964020; order 508 (folded at 7ee9b9c24) → 130 → 507; fold order with task-489, task-500, task-506 and task-508 (all four folded), and the sha pins re-computed by this card's fold, the later one.
5: not applicable, the card adds engine rows only and no page-table key.
6: not applicable, the card edits no client component file.
7: applies, §5: the count pins (the two title count words and the index band included) and the green-by-grep list (P7 included).
8: applies, §4: fitted rows after the dev re-run; the share cell after migration 329's night.
9: applies, §6: goldens and landing sample from the board's copy.
10: applies, the Files line is only in the Description.
11: applies, §7: loop record written once, last.
12: not applicable, the card changes no page, screen or other user interface.
13: applies, no new copy; the disclosure is task-132's.
14: applies, §10: every task-77 item carried or dropped; the floor to task-508, the count to task-507.

Superseded plan review round 1: 39 folded, 8 task, 26 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-130/GROUNDER-PLAN.md; triage docs/reports/reviews/task-130/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-agents-s5-1to3#1 HIGH ruling RR-0758
Superseded round 1 plan-compliance-agents-s5-1to3#2 HIGH ruling RR-0763
Superseded round 1 plan-compliance-agents-s5-1to3#3 MED folded Hand-derived oracle
Superseded round 1 plan-compliance-agents-s7-s11#2 MED folded every S1 line is han
Superseded round 1 plan-compliance-agents-s7-s11#4 HIGH ruling RR-0763
Superseded round 1 plan-compliance-bylaw-133-p1#1 HIGH ruling RR-0763
Superseded round 1 plan-compliance-bylaw-133-p1#5 MED folded Q3 of v1 is dropped:
Superseded round 1 plan-compliance-bylaw-133-p2#3 HIGH ruling RR-0763
Superseded round 1 plan-compliance-bylaw-133-p2#4 MED folded The 45 % arm (plante
Superseded round 1 plan-compliance-bylaw-133-p2#5 MED ruling RR-0758
Superseded round 1 plan-compliance-bylaw-133-p2#6 MED folded C is the red attempt
Superseded round 1 plan-compliance-bylaw-133-p3#2 HIGH ruling RR-0763
Superseded round 1 plan-compliance-bylaw-133-p3#3 MED folded each lock proven bot
Superseded round 1 plan-compliance-bylaw-133-p3#5 MED folded S4 asserts a field w
Superseded round 1 plan-compliance-bylaw-133-p3#8 MED folded B carries the hand-d
Superseded round 1 plan-compliance-inc-3#1 HIGH ruling RR-0758
Superseded round 1 plan-compliance-inc-3#3 HIGH ruling RR-0763
Superseded round 1 plan-compliance-inc-3#6 MED folded Verified by named lo
Superseded round 1 plan-compliance-ms-3#1 HIGH ruling RR-0758
Superseded round 1 plan-compliance-ms-3#2 HIGH ruling RR-0763
Superseded round 1 plan-compliance-ms-3#3 MED folded The failing tests ar
Superseded round 1 plan-compliance-plan-protocol#1 HIGH ruling RR-0763
Superseded round 1 plan-compliance-step-132#1 HIGH ruling RR-0763
Superseded round 1 plan-compliance-step-132#3 MED folded So commit B holds th
Superseded round 1 plan-compliance-step-132#4 HIGH ruling RR-0758
Superseded round 1 plan-compliance-step-132#7 MED ruling RR-0763
Superseded round 1 plan-compliance-surface-136#1 HIGH ruling RR-0763
Superseded round 1 plan-compliance-surface-136#5 MED ruling RR-0758
Superseded round 1 plan-error-paths#1 HIGH ruling RR-0763
Superseded round 1 plan-error-paths#2 MED ruling RR-0763
Superseded round 1 plan-error-paths#3 MED folded (iii) A refused shar
Superseded round 1 plan-error-paths#4 MED ruling RR-0758
Superseded round 1 plan-ux#1 MED folded This makes one basem
Superseded round 1 plan-ux#2 MED ruling RR-0763
Superseded round 1 integration#1 CRITICAL ruling RR-0758
Superseded round 1 integration#2 HIGH folded The four suite rows
Superseded round 1 integration#3 HIGH folded MF-117 (MF-116 belon
Superseded round 1 integration#5 MED ruling RR-0763
Superseded round 1 integration#6 MED folded Whichever card folds
Superseded round 1 reality-check#1 HIGH folded the D-3 scope guard
Superseded round 1 reality-check#3 MED folded The grounder's resta
Superseded round 1 reality-check#4 MED folded vocab.json:465 holds
Superseded round 1 regression#1 CRITICAL ruling RR-0758
Superseded round 1 regression#2 HIGH ruling RR-0763
Superseded round 1 regression#3 HIGH ruling RR-0763
Superseded round 1 regression#6 MED folded A0553 on the suite h

Superseded plan review round 1: 31 folded, 0 task, 1 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-130/GROUNDER-PLAN.md; triage docs/reports/reviews/task-130/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-agents-s5-1to3#1 MED folded the R5 describe titl
Superseded round 1 plan-compliance-agents-s5-1to3#4 MED folded prereg-MB-117-1.json
Superseded round 1 plan-compliance-agents-s5-1to3#5 MED folded If any base differs,
Superseded round 1 plan-compliance-agents-s5-1to3#7 MED folded STOP and ask the ope
Superseded round 1 plan-compliance-agents-s7-s11#3 MED folded The bases (rows 150,
Superseded round 1 plan-compliance-agents-s7-s11#4 MED folded with reason missing_
Superseded round 1 plan-compliance-bylaw-133-p2#1 MED folded If this card cannot
Superseded round 1 plan-compliance-inc-3#1 MED folded no commit subject ca
Superseded round 1 plan-compliance-inc-3#3 MED folded Fold before GO-2 or
Superseded round 1 plan-compliance-ms-3#2 MED folded from held as test co
Superseded round 1 plan-compliance-ms-3#3 MED folded GO-2 order: this car
Superseded round 1 plan-compliance-plan-protocol#2 MED folded A measure over 150,0
Superseded round 1 plan-compliance-plan-protocol#3 MED folded the dated note on th
Superseded round 1 plan-compliance-plan-protocol#4 MED folded The fallback is the
Superseded round 1 plan-compliance-plan-protocol#5 MED folded Acceptance: every ge
Superseded round 1 plan-compliance-plan-protocol#6 MED folded are re-read at the l
Superseded round 1 plan-compliance-step-132#2 MED ruling RR-0804
Superseded round 1 plan-error-paths#5 MED folded Any non-zero exit di
Superseded round 1 integration#2 MED folded the gfa_max_m2 row's
Superseded round 1 regression#1 MED folded each candidate's roo
Superseded round 1 regression#2 MED folded The three existing p
Superseded round 1 regression#3 MED folded pairingOf throws a n

Plan review round 1: 9 folded, 0 task, 4 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-130/GROUNDER-PLAN.md; triage docs/reports/reviews/task-130/TRIAGE-PLAN.md
plan-compliance-agents-s7-s11#1 MED ruling RR-0385
plan-compliance-inc-3#3 MED ruling RR-0385
plan-compliance-step-132#3 MED ruling RR-0385
plan-error-paths#1 MED ruling RR-0385
integration#2 MED folded P1 picks that revisi
regression#1 MED folded each candidate's roo
regression#2 MED folded The three existing p
regression#3 MED folded pairingOf throws a n

## Implementation Notes
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Options 3 and 4 engine rows. Joined into it: task-77 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md section 3, from line 170 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-130 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

Dated note 2026-12-04 (M-246, prior text kept; RR-0763 · task-130 · Backlog; operator, verbatim: "yess to all")

Dated note 2026-12-04 (M-246, prior text kept; RR-0758 · task-130 · Backlog; operator, verbatim: "we do need it - A. If we need it the answer is yes B. Yes")

Dated note 2026-12-04 (M-246; task-130 plan review round 1, the grounder's re-read at bd0f3c0f5 after the split, Hazel-Rule-M2): 15 cites re-issued after today's folds, verdicts unchanged; all 25 findings moved to task-508 are about the floor, its setting or its migration and task-508 names each; plan v3 carries every confirmed verdict that stays. One LOW point for the lane: the suite rows' rules list names item 7, which is a DECISIONS-v2 item and not a register row id; carry the register row id only (or the 69a note's own id) unless the pre-registration check accepts it, and say which at the pre-registration commit.

Line added 2026-12-04 (orchestrator; RR-0694: a gap is a line on an existing card; task-132 PLAN-132-v3). Sources:
- RR-0799 (MORNING-DECISIONS.md:4200-4201), "yes add now", ladder step 3: "The rule behind such a choice is data in the by-law catalogue, not a test and not page code".
- RR-0746 (:3869-3871): the pairing "is stored later, when the houseplex pages are built". task-132 is that card.

The roof pairing for Options 3 and 4 becomes by-law catalogue data on this card. This card folds before GO-2 (task-143 card:96, step 5 before step 8), so the one dev pass (RR-0786 c) stamps every row under the final catalogue hash. If this card cannot fold before GO-2: STOP and ask the operator; no second arm.

1. Key. In scripts/seeds/bylaw/layer3-catalogue.json, add fitted_family.headline_pairing, a sibling of fitted_family.base and fitted_family.pitched, exactly:
"headline_pairing": {"$comment": "RR-0746, RR-0799 ladder step 3 (task-132): which fitted set and which roof form go with the roof the gfa_max_m2 headline names on Options 3 and 4. Keyed by the bare best_of candidate id (evaluate-l3.mjs:188 writes headline:<id>). fitted names a fitted_family block (base = the flat set, pitched = the pitched set), or null with the refuse reason (RR-0741 (a)). Read by task-132 roofFlags and by the R5 check of increment5-fitted-family.logic.test.ts.", "row": "gfa_max_m2", "building_type": ["detached_houseplex", "house_with_secondary_suite"], "candidates": {"gfa_flat_m2": {"roof_form": "flat_or_shallow_roof", "fitted": "base"}, "gfa_pitched_a_m2": {"roof_form": "pitched", "fitted": "pitched"}, "gfa_pitched_b_m2": {"roof_form": "pitched", "fitted": null, "reason": "fitted_ridge_runs_other_way"}}}
- No row, no switch, no engine code, no migration.
- The catalogue is a seed, not a fingerprinted file (LOOKAHEAD-20261204.md:25-26), so there is no capture.
- It is not in the report golden FP_FILES (scripts/surfaces/report-checks.mjs:22-28), so no report golden moves for it.
- It moves catalogue_sha, which this card already re-pins once from its final bytes (layer3-catalogue.logic.test.ts:46).

2. Test, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:
- The ROOF_PAIRING constant (:291-294) is replaced by pairingOf(CAT()). It maps each candidates entry to headline:<id> and to 'flat' (base), 'pitched' (pitched) or 'refuse' (null).
- R5's verdicts, R5_TYPES and R5_REFUSED are unchanged.
- New lock P1, proven both ways:
- the candidates keys equal the best_of candidates of the gfa_max_m2 row's expression;
- building_type equals R5_TYPES;
- each fitted is base, pitched, or null with a reason in refuse_reasons;
- each roof_form is a design_option roof_form value.
- Planted: dropping gfa_pitched_b_m2 is red. Planted: fitted pitched on gfa_pitched_b_m2 turns R5 red on A0166 and A0553.
- The comment at :289-290 gets a dated note: the pairing is now stored as data (RR-0746 "when the houseplex pages are built", RR-0799).

3. Prereg MB-117-1, expected-move line: "increment5-fitted-family R5 reads fitted_family.headline_pairing; the ROOF_PAIRING constant is gone; R5 verdicts and R5_REFUSED unchanged; new lock P1 red at C (no key), green at D; the catalogue sha re-pin of D includes the key."

4. Files: add src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts. Already on the Files line: scripts/seeds/bylaw/layer3-catalogue.json, layer3-catalogue.logic.test.ts, prereg-MB-117-1.json, Spec 78, Spec 69a, Spec 133.

5. Size: about +3,000 characters (key 1.5k, P1 and the R5 re-point 1.2k, prereg line 0.3k). Still two parts.

Dated note 2026-12-04 (M-246, prior text kept; RR-0799 · task-130 · Backlog; operator, verbatim: "yes add now")

Correction 2026-12-04 to item 2 of the line above (grounder re-read by Flint-Rule-M7: the earlier planted case would have stayed green; prior text kept; this item 2 replaces it):
2. Test, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:
- The ROOF_PAIRING constant (:291-294) is replaced by pairingOf(CAT()).
- pairingOf prefixes headline: to each bare candidate id, giving the word evaluate-l3.mjs:188 stores, e.g. headline:gfa_pitched_b_m2.
- It maps fitted to 'flat' (base), 'pitched' (pitched) or 'refuse' (null).
- R5's verdicts, R5_TYPES and R5_REFUSED are unchanged.
- New rule in roofViolations, before the area check: when the pairing says pitched and the case's footprint_fit_pitched_m2 is refused with reason fitted_ridge_runs_other_way, push a violation.
- Why: today a pitched pairing on a ridge-refused set falls to area === null (:313-314) and is silently counted as refused.
- The rule tests the key against the engine's computed rows, which do not come from the key.
- New lock P1, proven both ways:
- the candidates keys equal the best_of candidates of the gfa_max_m2 row's expression;
- building_type equals R5_TYPES;
- each fitted is base, pitched, or null with a reason in refuse_reasons;
- each roof_form is a design_option roof_form value.
- Planted:
- dropping gfa_pitched_b_m2 is red at P1;
- fitted pitched on gfa_pitched_b_m2 is red at the new R5 rule on A0553|detached_houseplex (pitched_b headline; its pitched set refused fitted_ridge_runs_other_way). Without the rule this plant would stay green, because A0553 is already in R5_REFUSED.
- The comment at :289-290 gets a dated note: the pairing is now stored as data (RR-0746 "when the houseplex pages are built", RR-0799).
- The key in item 1 is copied verbatim, $comment included.
- In the same catalogue edit, the stale sentence in fitted_family.pitched.$comment (layer3-catalogue.json:228) is updated:
- from "The roof pairing for Options 3 and 4 is a test check on this card (RR-0746)";
- to "The roof pairing for Options 3 and 4 is data in fitted_family.headline_pairing (task-130; RR-0746, RR-0799)".
- Both changes are covered by the one catalogue sha re-pin (layer3-catalogue.logic.test.ts:46).

Dated note 2026-12-04 (M-246, prior text kept; RR-0804 · task-130 · Backlog; operator, verbatim: "pairing yes")

- Dated note 2026-12-04 (owed from task-132 round 2, regression#5; Spec 137 §7.1; RR-0694; a notes line, no plan text changes).
- INV-4 (gain_vs_detached_* ≥ 0 when both rows are permitted, Spec 78:1477) and INV-6 (gain_reasons = none ⇒ gain_vs_detached_gfa = 0, :1479) are pinned not_assessed in scripts/lib/maxbld-lineage.js:31 and lineage-assembly.logic.test.ts:184-186.
- They are owed as engine checks on the suite house rows. This card holds the INV-13 vectors on the same type.
- Not built by this card's current plan. Carried here so they have a home until the operator places the build.
- Dated note 2026-12-04 (grounder round 2, reality-check#2; prior text kept). Corrected cites for the Correction of item 2 above, re-read at the board head:
- the ROOF_PAIRING constant is :291-295;
- the area line is :314-315 with its null branch :316 (was :313-314);
- the R5 comment is :288-290 (was :289-290).

Correction 2026-12-04 (grounder re-read, Slate-Rule-K3): in the RR-0804 decision note above, the operator's own word is "yes" (MORNING-DECISIONS.md:4231); "pairing yes" is the orchestrator's question text that his message carried. The ruled text is at :4233.

Binding notes from the plan grounder's round 2 re-read (Slate-Rule-K3, RE-READ: PASS at board 4f7ac6337, 2026-12-04):
1. Re-read the re-pin bases after task-508 folds. If any base differs from 150, 195→196, 369, 415 or 1,845, STOP and re-derive from the measured value (card section 5).
2. Re-read `increment5-fitted-family.logic.test.ts:288-345` after task-508 folds. At the board head the constant is :291-295, the area line :314-315 with its null branch :316, and the comment :288-290.
3. P1 reads the `best_of` in the live revision of `gfa_max_m2` (`layer3-catalogue.json:238`, revisions[0]), never the one at :276.
4. P1 checks each candidate's roof_form against the design_option of its own row (`layer3-catalogue.json:244`, :256, :271).
5. Spec 133 was 139,896 bytes against the 140,000 cap (`122_split_manifest.json:70`). A raise needs a new why in the same edit, recorded in the output review, and a measure over 150,000 is a STOP.
6. The unset-setting reason is `missing_input:lv(compute_maxbld_scenarios_suite_interior_gfa_share)` (`evaluate-l3.mjs:400-404`).
7. Fold before GO-2 or STOP and ask the operator, with no second arm. RR-0804 rules only that the table is stored now (`MORNING-DECISIONS.md:4233`); the fallback is the card's own line.
8. No commit subject or trailer carries an M-n or INV-n token (`137_mcqueue.md:227`).
9. Do not build INV-4 or INV-6 here. They stay not_assessed (`scripts/lib/maxbld-lineage.js:31`).
10. Every generator `--write` is followed by its `--check`. Any non-zero exit discards the run and restarts at step 1, and all checks run once more before commit D.

2026-12-06 taken on the board at lane launch (lane mcengine130, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine130, branch wf2/mcengine130), RR-0240

2026-12-06 lane mcengine130, session 1: launch bases re-read at the launch head bb923a237 and equal to the plan (catalogue rows 150, switchboard 196, determinism 369, customer compute 415, work guard 1,845), so the section 5 re-pin table stands. Commit A: prereg-MF-117-1.json (round 242) and docs/reports/panels/MF-117.json. The loop record id round-loop1-91 is not yet in ~/Buildo-scratch/ids (plan section 7 O1 names it for the orchestrator).

2026-12-06 commit B: prereg-MB-117-1.json (round 243), alone with the task file, holding the hand-derived expected moves (S1 to S5) and the pairing line before any code; rules hold the two register ids the plan names (section 7 commit B); the 0.85 share ruling rides the setting's own citation (layer3-catalogue.json:226), answering the plan grounder's round 1 LOW point.

2026-12-06 commit C (the red attempt, before any seed edit): the new test increment6-suite-size.logic.test.ts with its hand-derived fixture increment-6/suite-size.json (24 flat and 2 pitched lines, the 45 % arm), and in increment5-fitted-family.logic.test.ts the P1 lock, the R5 re-point through pairingOf, the ridge rule with its planted case, the dated note on the R5 comment and the reworded header and titles.

2026-12-06 commit D: the red attempt C was refused by the pre-commit related run with 45 failures (40 of 41 in increment6-suite-size, 5 of 14 in increment5-fitted-family: runRow unknown row suite_interior_sqm, pairingOf: fitted_family.headline_pairing is absent), docs/reports/lanes/2026-12-06/mcengine130/red.out. D: catalogue (four rows appended at 150 to 153, the key, the pitched comment sentence), switchboard (four formula rows at 196 to 199), labels, Spec 78 and 69a dated notes, the re-pins of plan section 5, the generators of section 6 each with its --check (Layer 2 input table_version 4b17bd0a04f4; Spec 133 regenerated at 139,949 bytes, under the 140,000 cap, so no manifest why is written; report-presentation.json and report-v2.rulings.json byte-equal; the report field inventory regenerated byte-equal; the lineage check clean), the MB-117 panel record and loop record round-91 last. The ledger claim round-loop1-91 is owed by the orchestrator (outside the lane's write scope).

2026-12-06 deviation at commit D (recorded for the output grounder; prior plan text kept): D was refused once by the related run, 1 failed of 136 (lane folder refused-D1.out): my S5 golden-run assertion, written from plan section 4 ("No golden fixture carries the cell, so in the in-memory golden run the rows read not_evaluated, missing_input:absent_target"), received computed. The in-memory golden run materializes suite_interior_share_pct from the repo Layer 2 input (migration 329's target), so the golden suite rows compute; section 4 holds only for a database before migration 329's night. The assertion now checks the measured cell (applies, 45) and the flat pair against the hand formula on the engine's own fitted rows. The same parenthetical in prereg-MF-117-1.json expected_other_moves ("the share cell is not in the golden fixtures ...") is wrong in the same way; the prereg is not edited (no total or move depends on it). No other test went red; the golden-25 key, P7 and the D-3 guard stayed green. Loop record round-91 re-written from the staged index after the fix.

2026-12-06 STOP at commit D (lane mcengine130): the related run was green (9 files, 136 tests), then the commit gate refused D with exactly: FAIL:C:not-ruled:INV-13 / GATE FAIL (lane folder refused-D2.out). Source: scripts/analysis/mcbylaws/cite-arms.mjs:201, arm C checks every id of the newest MB-117 prereg's rules[] (prereg-MB-117-1.json: M-199, INV-13) against the registers; INV-13 is a Spec 78 invariant, not a register row, and no lock lands it. The refusal names no remedy, so the lane stops and reports (brief rule: a refusal is final). D stays staged in the worktree, not committed. Precedent remedy for the orchestrator to rule on: a prereg 2 (prereg-MF-10-2.json, prereg-MF-13-2.json, prereg-MB-118-2.json form) with rules [M-199] only, committed alone with the task file directly below D, then loop record round-91 re-written; this changes the plan's section 7 commit B sentence "M-199 and INV-13 are the prereg rules".

2026-12-06 deviation (session 2; ruling of the separate grounder Knot-Rule-S130, 2026-12-05; the Plan field is not edited): prereg-MB-117-2.json, round 250 (claimed by the orchestrator), committed alone with the task file at a76f2aa7c directly below D, supersedes prereg-MB-117-1.json (round 243, unedited). The Spec 78 invariant 13 token is dropped from rules[], which is now [M-199] only: the commit gate's arm C accepts in rules[] only register rows with status RULED (scripts/analysis/mcbylaws/cite-arms.mjs:199-202, cite-parse.mjs:113-119), and a Spec 78 invariant is never a register row, so plan section 7 B's sentence naming both as the prereg rules was wrong. The invariant is still carried by the card, by the catalogue rows' rules lists, by the tests (increment6-suite-size.logic.test.ts S2, suite at most 45 % of host on every hand line, red on a planted 55 % cell) and by Spec 78:1490. The plan grounder's verdict clause on plan-compliance-surface-136#4 (rules[] holding both) is superseded by this ruling. Loop record round-91 (claimed by the orchestrator) re-written from the staged index after prereg 2, never edited in place.
2026-12-06 for the output review (completing the S5 deviation note above): plan section 4's sentence ("No golden fixture carries the cell, so in the in-memory golden run the rows read not_evaluated, missing_input:absent_target") is wrong for the in-memory golden run: the cell suite_interior_share_pct is materialized at 45 from docs/reference/bylaw-layer2-input.json (migration 329's Layer 2 target), so the golden suite rows compute; it holds only for a database before migration 329's night. The same sentence in prereg-MF-117-1.json expected_other_moves is left unedited by design and moves no total. S5's golden-run case now asserts the measured cell (applies, number, 45) and the flat pair against the hand formula on the engine's own fitted rows. The absent-cell refusal is covered by S4 (iv), not (iii): increment6-suite-size.logic.test.ts:174-177 removes the cell from the base cells and every option overlay and asserts both suite copies not_evaluated missing_input:absent_target, value null; S4 (iii) covers a refused cell (a not_evaluated cell with a Layer 2 reason) and asserts that reason on the suite copies and computed host copies.

Dated note 2026-12-06 (RR-0825 · task-130 · Backlog; operator, verbatim: "2y", to the orchestrator's question "Task-130: raise the size limit for this card? It is 4,268 characters over 160,000. I recommend yes (RR-0722 precedent)."): the 160,000 size stop (Spec 137:209; plan section 9) is raised once for this card (RR-0688 item 1). Measured: the non-exempt review diff bb923a237..7441fe00f is 164,268 characters (card file excluded), 166,014 as check-lane-close --review-diff prints it; prereg-MB-117-2.json (11,682, added by the Knot-Rule-S130 remedy) is what crossed the line. The 120,000 per-part lens bound is not raised.

2026-12-06 deviation (plan correction ruled by the grounder Knot-Rule-S130; not an operator ruling; the Plan field is not edited): plan section 5 missed the exact flat-tag pin at increment2-revisions.logic.test.ts:172 (R1-1). The station found it on af14cb2b0 (suite: 1 failed; fail file ~/Buildo-scratch/push-station/fail/af14cb2b0598485f2f13ad0d07247f778386764e.fail): the two flat suite rows carry design_option flat_or_shallow_roof (card :210-215), so the pinned list went from 21 to 23 ids (+ suite_interior_sqm, host_interior_sqm), a named re-pin with a dated comment, as every earlier flat addition on the same line; the test title, the pitched membership loop, the catalogue and the tags are unchanged. The test file joins the Files line through the backlog CLI.

2026-12-06 notes for the output review (round 1, station PASS on a8d2dcaff): (1) plan section 4's golden sentence is wrong for the in-memory golden run: the share cell is materialized at 45 from docs/reference/bylaw-layer2-input.json, so the golden suite rows compute; (2) the same sentence in prereg-MF-117-1.json:25 (expected_other_moves) was left unedited by design and moves no total; (3) S5's golden-run case changed to assert the measured cell and the flat pair against the hand formula; (4) the absent-cell refusal is tested at increment6-suite-size.logic.test.ts:174-177 (S4 iv, missing_input:absent_target); (5) the plan correction at increment2-revisions.logic.test.ts:172 (flat-tag list 21 to 23 ids, Knot-Rule-S130); (6) the prereg 2 remedy: prereg-MB-117-2.json (round 250) supersedes prereg 1 with rules [M-199] only (Knot-Rule-S130); (7) the 160,000 size stop is raised once for this card (RR-0825).

2026-12-06 output review round 1: the code-review lens ran once per part on in-out-code-review-p1..p3 (verdict PASS on code correctness in all three); 15 findings (3 MED, 11 LOW, 1 NIT) listed in docs/reports/lanes/2026-12-06/mcengine130/FINDINGS.md, untriaged. Grounder owed (RR-0359): nothing folded or fixed.

Dated note 2026-12-06 (for the close; the output grounder Stint-Rule-O130, answer (d)): the four new formula switches ship state on (scripts/seeds/bylaw/switchboard.json:201-204), so "behind its own switch" means a switch exists, not off by default; no page binds the four new fields (task-132 does); no test switches one of the four new rows off; the switched-off engine path is proven on another row by switchboard.logic.test.ts:71-75.

Dated note 2026-12-06 (for the close; the review range growth since RR-0825, measured from the lane's own records): the RR-0825 question named 164,268 (git diff bb923a237..7441fe00f, non-exempt, card excluded); the close check's review diff at 7441fe00f was 166,252 bytes / 166,014 characters (lane folder review-diff.txt), and at the round 1 review (HEAD c79eacf62) 170,518 bytes / 170,280 characters (review-diff-r1.txt): +4,266, which is the one code change since, the increment2-revisions re-pin a8d2dcaff (its test diff alone is 4,204 bytes, the rest its diff header and path stamp); af14cb2b0 and c79eacf62 are records only (card and exempt paths). The 166,014 figure on the card was a character count, the 170,518 of the brief a byte count; in one unit the growth is 4,266.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#3/3.1
- ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L24 sha256=a8382bc988ef
- ~/Buildo-scratch/lanes-20261117/inc-plan/3/BUILD-PASS.md#L1 sha256=d44a3f76da33
- docs/reports/reviews/task-130/GROUNDER-PLAN.md
- docs/reports/reviews/task-130/TRIAGE-PLAN.md
- docs/reports/reviews/task-130/seat-integration-1.md
- docs/reports/reviews/task-130/seat-reality-check-1.md
- docs/reports/reviews/task-130/seat-regression-1.md
- docs/reports/reviews/task-130/seat-integration-2.md
- docs/reports/reviews/task-130/seat-reality-check-2.md
- docs/reports/reviews/task-130/seat-regression-2.md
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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card — "we do need it - A. If we need it the answer is yes B. Yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3945)
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0803 task-132 size
- RR-0741 ridge the other way — "a now and c later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3841)
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130 — "pairing yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4231)
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests (names RR-0746) — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names task-130, RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names task-130, RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card (names task-130, RR-0758) — "we do need it - A. If we need it the answer is yes B. Yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3945)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0799 the report value ladder (names task-130, RR-0799) — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0741 ridge the other way (names RR-0741) — "a now and c later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3841)
- RR-0804 roof pairing table stored now on task-130 (names task-130, RR-0804) — "pairing yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4231)

## Prior reviews and lane reports
### task-130 (this task)
- docs/reports/reviews/task-130/FINDINGS-PLAN.md
- docs/reports/reviews/task-130/FOLD-CHECK.md
- docs/reports/reviews/task-130/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-130/GROUNDER-PLAN.md
- docs/reports/reviews/task-130/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-130/TRIAGE-PLAN.md
- docs/reports/reviews/task-130/seat-integration-1.md
- docs/reports/reviews/task-130/seat-integration-2.md
- docs/reports/reviews/task-130/seat-reality-check-1.md
- docs/reports/reviews/task-130/seat-reality-check-2.md
- docs/reports/reviews/task-130/seat-regression-1.md
- docs/reports/reviews/task-130/seat-regression-2.md
### task-122 (dependency)
- docs/reports/lanes/2026-11-19/BL-MB94C/REPORT.md (lane report naming task-122)
- docs/reports/lanes/2026-11-19/BL-T122/REPORT.md (lane report naming task-122)
### task-508 (dependency)
- docs/reports/reviews/task-508/FINDINGS-PLAN.md
- docs/reports/reviews/task-508/FOLD-CHECK.md
- docs/reports/reviews/task-508/GROUNDER-PLAN.md
- docs/reports/reviews/task-508/TRIAGE-PLAN.md
- docs/reports/reviews/task-508/seat-integration-1.md
- docs/reports/reviews/task-508/seat-reality-check-1.md
- docs/reports/reviews/task-508/seat-regression-1.md
- docs/reports/lanes/2026-12-04/mcengine508/REPORT.md (lane report naming task-508)

## Dependencies
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
- task-508 McEngine: houseplex with fewer than 2 units is not buildable, the floor on the headline floor area behind its own switch, with the stored minimum houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763) · status: BUILT
  final summary: task-508 (MB-118, MF-118), lane mcengine508, sessions 1 to 12. Build commit D 7cdc9f5e9 on prereg 1 ed18c3ea3 and prereg 2 78bd0b30c (MB-118), after the capture records row 9617ed84d (RR-0791): the houseplex unit floor on gfa_max_m2 (800.50(181)) behind formula:unit_count:increment_3, the stored minimum houseplex_min_units = 2 with migration 339 (written; applied only on the test stack for the capture and undone; dev waits for the operator typed GO, task-143), seed row, descriptor and grandfather entries, catalogue setting, Spec 78 and Spec 131 LC-65 notes, the named re-pins, the regenerated report files and the four capture files (golden 25 = key, 150 of 150 cells). Then the P7 named re-pin 8bc532fef and the 29 scorecard refresh 354274f68 (D-91); station PASS on 354274f68. Output review round 1 inputs ba61298cf, outputs and FINDINGS 74d1c0e6f; round 1 fix 4dc3ee369 (card note, docs only). Board merge 80ef23f5a of the named board commit b0338f0d2 (RR-0806, RR-0807; Spec 137 section 7.4). Station on 80ef23f5a: the first run failed one suite test this card does not touch (STATION-1.fail, the fixture-copy ENOENT of src/tests/backlog/backlog-lane.logic.test.ts) and one re-run with nothing changed PASSED (STATION.pass, 477e529c9), ruled acceptable by the round 2 grounder Wren-Rule-O508b on the mcfix513 precedent. Output review round 2 over the whole merged range: inputs b0be2b2a6, outputs and FINDINGS da32f1782. All commits through the real hooks, none bypassed; no push by the lane.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/GROUNDER.md (round 1 as ruled by Marten-Rule-O508, outputs at 74d1c0e6f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-04/mcengine508/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine508/TRIAGE.md
