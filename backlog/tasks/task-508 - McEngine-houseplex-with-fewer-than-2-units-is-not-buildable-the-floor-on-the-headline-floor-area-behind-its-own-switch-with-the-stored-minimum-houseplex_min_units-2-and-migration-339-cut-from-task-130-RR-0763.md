---
id: TASK-508
title: >-
  McEngine: houseplex with fewer than 2 units is not buildable, the floor on the
  headline floor area behind its own switch, with the stored minimum
  houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763)
status: BUILT
assignee:
  - '@lane-mcengine508'
created_date: '2026-12-04T16:25:00Z'
updated_date: '2026-12-05T19:07:00Z'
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
references:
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
  - >-
    compliance:ms-3 backlog/milestones/m-4 -
    increment-3-detached-houseplex-(2-4-units)-[3].md
  - docs/reports/lanes/2026-12-04/mcengine508/REPORT.md
  - docs/reports/lanes/2026-12-04/mcengine508/GROUNDER.md
  - docs/reports/lanes/2026-12-04/mcengine508/TRIAGE.md
priority: high
type: build
ordinal: 2006
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-508-v4. task-508: the houseplex unit floor on the headline floor area, and the stored minimum houseplex_min_units = 2 with migration 339 (cut from task-130, RR-0763; plan review round 1 folded)
Lane mcengine508, engine lane. Type build.
- What changes: the catalogue, the switchboard, the settings seed, the step descriptor, the step vocabulary grandfather list, and one migration with its text test. The migration is WRITTEN, NOT APPLIED. No engine code.
- Execution provider: claude. CLAUDE.md:11 downgrades any step that touches migrations.
- This plan stands alone for its round 2 review. Round 1 is GROUNDER-PLAN.md (Board-Rule-B3): 43 confirmed, all folded here; 8 conflicts, which wait on RR-0765.

## 0. Head and order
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

## 1. Rules quoted first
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

## 2. What is built
### 2.1 The floor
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

### 2.2 The stored setting houseplex_min_units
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

### 2.3 Switchboard
- One formula row: formula:unit_count:increment_3, state on. Its reason says it is the floor's rollback switch, and that while it is on, formula:gfa_max_m2:increment_2 off does not revert. No reading row.

### 2.4 Spec notes (prior text kept)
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

### 2.5 If the operator answers no (RR-0765)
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

## 3. Work guard
- No catalogue row is added, so W3b (369 × 5 = 1,845 against 1,870) does not move.

## 4. Data source (trap 8)
- The floor reads stored Layer 2 cells, unit_count's rows and houseplex_min_units.
- The setting holds a value on a database only after migration 339 is applied: not on dev yet; on the test stack at the rehearsal. The seed row gives it a value in the in-memory tests.

## 5. Tests first (red, then green)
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

## 6. Generated outputs (all run inside D, each then its --check)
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

## 7. Commits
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

## 8. Report lines
- gfa_max_m2 and unit_area_m2 not_buildable on the houseplex: o3 hidden (states.hidden). The scenario-level hide is task-132's.
- The houseplex garden-suite type is shown by no option. No new binding.

## 9. Size (Spec 137:209), GUESS, not measured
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

## 10. Findings carried from task-130 plan review round 1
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

## 11. UNVERIFIED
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-05 (lane mcengine508, session 11): output review round 2 inputs over the whole merged range: context-r11.md (backlog-brief.mjs --stage 1), the whole-change diff from check-lane-close.mjs --review-diff task-508 on 477e529c9 (278,799 chars, 75 files; no narrowed round, the tool offers none) split by lens-input into 4 chunks, in-out-code-review-p1..p4.txt under the round 1 names; lens-code-review once per part; no compliance lens (every list is output_off). Station PASS on 80ef23f5a before the inputs (re-run; first run STATION-1.fail).

2026-12-05 (lane mcengine508, session 11): output review round 2 lens outputs out-code-review-p1..p4.txt and FINDINGS.md committed (13 findings: 0 CRITICAL, 0 HIGH, 1 MED, 7 LOW, 5 NIT). The lane rules on none of them; grounder owed, including the first station failure on 80ef23f5a and its re-run PASS. Task stays RUNNING.

2026-12-05 close (session 12), acceptance lines with evidence (all in build commit D 7cdc9f5e9 unless named; none of the cited test, descriptor, gate or migration files changed between 4dc3ee369 and the close; station PASS on 80ef23f5a after one re-run, docs/reports/lanes/2026-12-04/mcengine508/STATION.pass with the first run's STATION-1.fail kept, ruled acceptable by the round 2 grounder Wren-Rule-O508b; the earlier PASS on 354274f68 stands for the build; green-D hook tail rc 0):
- Switch on, 0 or 1 units: gfa_max_m2 not_buildable, reason null, clauses exactly [800.50(181)]; unit_area_m2 the same; unit_count computed: increment3-units-branches.logic.test.ts:125 and :141 (case (e)).
- Switch on, unit count not evaluated: gfa_max_m2 keeps today's value (m.169): same file :153 (case (f)).
- Switch on, other types: the house and suite types keep today's values (:194); Option 5 detached_house_garden_suite does not move and detached_houseplex_garden_suite carries the floor (:235, RR-0765 yes arm, RR-0769 item 2).
- Switch off equals today except the settings hash and the one consulted switch entry: :165 (case (g)).
- houseplex_min_units = 2 stored: migrations/339_layer3_houseplex_min_units.sql with its text test src/tests/migration-339-houseplex-min-units.infra.test.ts:51 and :57; seed row in scripts/seeds/logic_variables.json; descriptor entry (descriptor :340); grandfather entry (scripts/analysis/gates/closed-bounds.mjs:83-85, r-de-vocabulary.logic.test.ts:97); catalogue setting (layer3-catalogue.json).
- Settings tests green and the retired key stays retired: settings-drift.logic.test.ts:53 (named re-pin), migration-339 test :71; descriptor :376 keeps the retired key.
- Every test change is a named re-pin and every generator --check green inside D: commit D message and green-D.out; the P7 re-pin 8bc532fef and the scorecard refresh 354274f68 are named re-pins.
- The lane applied no migration: migration 339 ran only on the test stack in DB job MB118-RECAP (orchestrator job, undone, teststack/UNDO339.txt); dev waits for the operator typed GO (task-143).
- Output review round 1: 15 findings, grounder Marten-Rule-O508: 9 REJECTED, 6 CONFIRMED LOW/NIT; p2#2 fixed by 4dc3ee369 (card note), 5 piled; its grounder and triage files are kept outside the lane folder (named in the Final Summary's Review round 1 line).
- Board merge 80ef23f5a (named board commit b0338f0d2, RR-0806, RR-0807) brought non-test paths into the range, so output review round 2 ran over the whole merged range (inputs b0be2b2a6, outputs da32f1782): 13 findings, grounder Wren-Rule-O508b: 6 REJECTED (the MED p1#1 among them: the field inventory is regenerated, pinned by src/tests/report-fields.infra.test.ts:52), 7 CONFIRMED LOW/NIT, all piled (TRIAGE.md); no code, seed, test or generated-file change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-508 (MB-118, MF-118), lane mcengine508, sessions 1 to 12. Build commit D 7cdc9f5e9 on prereg 1 ed18c3ea3 and prereg 2 78bd0b30c (MB-118), after the capture records row 9617ed84d (RR-0791): the houseplex unit floor on gfa_max_m2 (800.50(181)) behind formula:unit_count:increment_3, the stored minimum houseplex_min_units = 2 with migration 339 (written; applied only on the test stack for the capture and undone; dev waits for the operator typed GO, task-143), seed row, descriptor and grandfather entries, catalogue setting, Spec 78 and Spec 131 LC-65 notes, the named re-pins, the regenerated report files and the four capture files (golden 25 = key, 150 of 150 cells). Then the P7 named re-pin 8bc532fef and the 29 scorecard refresh 354274f68 (D-91); station PASS on 354274f68. Output review round 1 inputs ba61298cf, outputs and FINDINGS 74d1c0e6f; round 1 fix 4dc3ee369 (card note, docs only). Board merge 80ef23f5a of the named board commit b0338f0d2 (RR-0806, RR-0807; Spec 137 section 7.4). Station on 80ef23f5a: the first run failed one suite test this card does not touch (STATION-1.fail, the fixture-copy ENOENT of src/tests/backlog/backlog-lane.logic.test.ts) and one re-run with nothing changed PASSED (STATION.pass, 477e529c9), ruled acceptable by the round 2 grounder Wren-Rule-O508b on the mcfix513 precedent. Output review round 2 over the whole merged range: inputs b0be2b2a6, outputs and FINDINGS da32f1782. All commits through the real hooks, none bypassed; no push by the lane.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/GROUNDER.md (round 1 as ruled by Marten-Rule-O508, outputs at 74d1c0e6f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-04/mcengine508/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine508/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
