---
id: TASK-486
title: >-
  McReport card 3: Options 1 and 2, the detached house (pitched and flat), end
  to end with three new fitted rows
status: BUILT
assignee:
  - '@lane-mcreport486'
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-03T04:31:00Z'
labels:
  - McFrontend
milestone: m-3
dependencies: []
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - docs/reports/reviews/task-486/GROUNDER-PLAN.md
  - docs/reports/reviews/task-486/TRIAGE-PLAN.md
  - docs/reports/reviews/task-486/seat-integration-1.md
  - docs/reports/reviews/task-486/seat-reality-check-1.md
  - docs/reports/reviews/task-486/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-01/mcreport486/REPORT.md
  - docs/reports/lanes/2026-12-01/mcreport486/GROUNDER.md
  - docs/reports/lanes/2026-12-01/mcreport486/TRIAGE.md
type: build
ordinal: 180210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Options 1 and 2 on one card (RR-0656 item 1): sizes, From above, From the side, the size sheet and See details read stored rows. From above and From the side describe the FITTED house, not by-law maximums (Spec 78 fitted-house definition; RR-0619, RR-0652 f). Three new catalogue rows built here (RR-0654 item 1): the rear distance of the fitted house (lot depth minus front setback used minus fitted depth), the fitted main wall height (the parapet is NOT counted; the row follows and is validated against the by-law's own main wall height definition, RR-0654 item 2), and the fitted storeys below the main walls. The size sheet's Storeys row reads the fitted storeys. (RR-0663: the Option 2 size sheet shows the fitted house; the by-law limits stay in See details.) No migration (long-format table); the compute job re-run on dev is the operator's typed GO after a rehearsal. Costs show not yet available until task-214 runs.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
Files: backlog/tasks/task-486 - McReport-card-3-Options-1-and-2-the-detached-house-pitched-and-flat-end-to-end-with-three-new-fitted-rows.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-1.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, src/lib/report-projection/format.ts, src/lib/report-projection/project.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/property/report-sqft-rounding.property.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-fields.infra.test.ts, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/report-lot-size-rule.logic.test.ts, src/tests/factories.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, docs/reports/panels/MB-113.json, docs/reports/panels/MF-108.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-108-1.json, scripts/analysis/rule-lists.json, docs/reports/generated/rule-lists-by-kind.md, scripts/analysis/bylaw/_schema/bylaw-rule-map.json, docs/specs/01-pipeline/133_bylaw_handbook.md, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/decisions/2026-12-01-task-486.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-2.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-3.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-4.json, docs/reports/loop-records/1/round-86.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every value in Options 1 and 2 is read from the stored field in the field table
- [x] #2 The three new rows are stored, with worked examples, and validated against the by-law text
- [ ] #3 The storeys label, the drawing and the stored fitted storeys agree
<!-- AC:END -->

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
### READ FIRST: what is void in the text below (fold check, 2026-12-01; rulings RR-0662 and RR-0663)

The original plan text is kept below for its facts and cites. Where it differs from this list, the RR-0662 block or the Round 1 folds, this list and they win. Void, do not build:
1. R2 and the layer2 source kind: commit R2, every "decision Q4" source-kind mention in the field table, and "this card adds it as commit R2" are void (fold 3). The by-law rows show Not yet available; this card does not touch read-stored.ts or binding-sources.json.
2. The rear refuse: fitted_rear_below_min, its audit count, its test case and the "round9 identity" claim are void (fold 6). refuse_reasons +1 and audit_counts +1 only.
3. The parapet question: the original "operator question Q1" on the parapet and its switchable-parapet alternative are void (fold 4; M-459 and RR-0654 decision 2). No parapet, every zone.
4. Queue ids: every "claim MF-105" is void. This card: MB-113 (engine) and MF-108 (surface), claimed by mkdir, the MF claim after tasks 476 and 484.
5. E1 waiting: every "E1 waits", "the lane is blocked on the ruling" and "STATUS: blocked" for the storage-gate record is void, including in folds 1, 20 and 24, the OPEN ITEM, the orchestrator note and round-1 Q1. RR-0662 ruled route A (order below).
6. The size sheet: the "relabelled as a by-law capacity" alternative is void. RR-0663 (operator, verbatim: "Absolutely  - approved Recommendation: the fitted house"): the Option 2 size sheet's Storeys, Footprint, Depth and Height rows read the fitted rows; the by-law limits stay in See details.
7. Question numbers: the ORIGINAL plan's Q1 to Q5 (parapet, Option 1, size sheet, by-law rows, oracle) are all closed by the folds and rulings. "Q1 to Q5" in the RR-0662 block means the round-1 list (storage-gate record, Option 1 views, side elevation, size sheet, worked examples). All five are now answered; nothing waits on the operator.

Commit 0, in this order (RR-0662 route A): claim the ids; the queue rows; the rule-list row for docs/reports/storage-gates/ and docs/reports/decisions/ in scripts/analysis/rule-lists.json with its generated page docs/reports/generated/rule-lists-by-kind.md (rule-lists.json is a protected path: follow its sign-off rule and report a refusal, never work around it); the Spec 69a register row; the Spec 78 dated note that the fitted house goes from four rows to seven. Then STOP at that commit boundary and hand back: the orchestrator puts docs/reports/storage-gates/MB-27L2-G-STOR.json and docs/reports/decisions/2026-12-01-task-486.json on the Files line. Only then E1, which re-binds table_version of the storage-gate record in the same commit.

PLAN: task-486 (McReport card 3: Options 1 and 2, the detached house, with three new fitted rows). Engine half first, report half second. I only read files. I wrote nothing, ran no tests, generators or hooks, touched no database and used no Python.

Two findings decide the rest of the plan:
- **Parapet.** The by-law text the repo holds settles the parapet only in RD. Clause 10.20.40.10(5) lets a parapet "exceed the permitted maximum main wall height ... by a maximum of 0.3 metres". The repo holds no such clause for R, RS or RM. Lot 173273 is in R. This is operator question Q1.
- **Pitched.** The fitted rows are flat-roof only by ruled condition (Spec 78:1226, FD-2 and C7: "pitched keeps its shape"), and the table key is (parcel, building_type, field_id). Option 1 (pitched) therefore has no fitted field of its own. This is operator question Q2.

=====================================================================
## RULES QUOTED
=====================================================================

### Operator rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)
- **RR-0619 (:3179):** "The other issue is the main image shows 3 stories and the from the side shows 4 - this should be the fitted house." Also: "Option 2 ... (b) check the main wall hieght on the From the side - its doesnt go to the top".
- **RR-0628 (:3218):** "the main images should reflect the typ of lot but also the size of the main building for the fitted structure - 2 stories vs 3 stories etc."
- **RR-0632 (:3235):** "Option 2 says 3 storeys + top story = 4 stories - just state the total nbr of stories and it should match the main image".
- **RR-0634 (:3243):** "After these changes to the reprot - and we confirm the exact renovation scenario - that increment is complete - then we can build and leave any chages until the after its built".
- **RR-0646 (:3300):** "the report should be a schema and match to the existing database fields ... I want a match with the existing database tables".
- **RR-0652 (:3336):**
  - "(c) From above view - we need the rear field - how do we do this? do we want the database to house this field as well? Schema approach"
  - "(d) From the side - the main image has 3 stories but the from the side view shows 3 stories but the label above says 2 Storeys"
  - "(e) Main Wall Height this is for the fitted house - how to we get this field add to the database - schema's ?"
  - "(f) Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums."
- **RR-0653 (:3340):** "Build the shell of the report and then move along option to option to make it operational."
- **RR-0654 (:3344):** "Decisions 1. yes 2. No - as per the bylaw we need to follow the bylaws validate". The "Reading (mine)" line under it is not a ruling: item 1 = the three rows; item 2 = the parapet is not counted.
- **RR-0656 (:3352):** "1. yes 2. yes ... I like this approach - take on the shell and then we move through by option". Reading: 1 = Options 1 and 2 on one card; 2 = costs show not yet available until the cost job runs.

### Repo rules
- **Pre-registration (.cursor/MCBYLAWS-QUEUE.md:109):** "Plan with the tests in it (08:453). Pre-register the task's `rules[]` and expected moves (M-321, 69a:455), committed alone."
- **Quote the rule first (.cursor/MCBYLAWS-QUEUE.md:107):** "Changing a test assertion, a floor, an oracle case or a worked example is a ruling."
- **Rule 9 (docs/specs/00-architecture/137_mcqueue.md:122):** "The DB writer is ONE lane, runs on an operator go, and holds the DB lock. Every DB job is rehearsed on the local test stack first (MCINC-7: the real commit hooks run on the rehearsal), then runs under the operator's go."
- **Spec 78:1226 (fitted house, FIT-a, FD-1..FD-6, C1-C21):**
  - "`÷ 1 storeys` unit form (C1); `regulated(main_wall_height_m)` else not evaluated (C2); ... tagged `roof_form: flat_or_shallow_roof` reading `gfa_flat_m2`, pitched keeps its shape (FD-2, C7); ... the fitted house never changes main, suite or total GFA (C12); height from `lv(s1_*)` / `lv(s2_*)` with the `storeys_from_minimum_ceiling` flag (C14), an asserted bound with no silent clip at `height_max_m` (C15), confidence on a switchboard `reading:` row (C16), 9-place rounding (C17); label and presentation entries only (C21)."
  - It also says the fields "stay off the ST-6 headline list (C20)".
- **Spec 124 R-HM, as quoted in scripts/surfaces/_schema/seed-report-v2.mjs:1-3:** "A product report surface has one field declaration; every field names exactly one source; a generator --check gates names, types, presentation and pending states; its outputs are generated, never hand-edited".
- **Long format, no migration (migrations/309_parcel_maxbld_scenarios.sql:7):** "Long format: a new catalogue row needs no migration (M-377)". The primary key is (parcel_id, building_type, field_id) (:28).
- **Literals (scripts/lib/compute/maxbld/catalogue.js:10):** LITERALS = [0, 1, 2].

### By-law text the repo holds on main wall height (docs/reference/bylaw-provisions.md)
- **:1550, 800.50(455):** "Main Wall means any exterior wall of a building or structure, including all structural members essential to the support of a roof over a fully or partly enclosed area."
- **:558, 10.20.40.10(2) RD:** "the permitted maximum height of the exterior portion of main walls for a permitted residential building is the higher of 7.0 metres above established grade or 2.5 metres less than the permitted maximum height ..."
- **:560, 10.20.40.10(4)(A)-(B) RD, flat or shallow roof:** "the permitted maximum height of all main walls is the higher of 7.2 metres above established grade or 2.5 metres less than the permitted maximum height ...; (B) additional main walls are permitted ... set back a minimum of 1.4 metres".
- **:561, 10.20.40.10(5) RD:** "Exemption for Parapet on a Residential Building with a Flat or Shallow Roof A parapet on a residential building in the RD zone may exceed the permitted maximum main wall height in regulation 10.20.40.10(4) by a maximum of 0.3 metres."
- **Other zones:** R is :468 10.10.40.10(2) and :477-478 (11)/(12); RS is :643 10.40.40.10(6); RM is :785 10.80.40.10(6). Each has the same "exterior portion of main walls ... above established grade" measure. The repo's text has no parapet exemption for any of them. A grep for "Exemption for Parapet" finds only :561.
- **Vocab:** scripts/seeds/bylaw/vocab.json:94 main_wall_height_m concept: "maximum height of the exterior portion of main walls". vocab.json:240 parapet_projection_m: "(RD 10.20.40.10(5) over 10.20.40.10(4); Spec 69a M-255)".
- **Engine settings:** scripts/seeds/logic_variables.json:10177-10184 s1_parapet_m 0.3: "CITE: 10.20.40.10(5); that regulation governs RD main wall height only, so its use for building height is a disclosed extension."

**What this settles:**
- The by-law measures a main wall from established grade to the top of the exterior wall portion.
- In RD the text expressly lets a parapet (up to 0.3 m) stand above the main wall limit. So in RD the fitted main wall height without the parapet is the by-law measure.
- For R, RS and RM the repo's text does not settle whether a parapet is part of "the exterior portion of main walls". That is operator question Q1, with the clause numbers.

=====================================================================
## FACTS FOUND (file:line; UNVERIFIED where not opened)
=====================================================================

### Engine rows
- **scripts/seeds/bylaw/layer3-catalogue.json:**
  - :148 lot_depth_m (parcels.depth_m).
  - :218 front_setback_used_m.
  - :219 depth_room_m = lot_depth_m − front_setback_used_m − l2(rear_setback_m) (the model row for the rear distance).
  - :221 buildable_depth_m.
  - :224 storeys_max.
  - :228 wall_storeys = floor((l2(main_wall_height_m) − lv(s1_floor_assembly_m)) ÷ (lv(s1_ceiling_min_m)+lv(s1_floor_assembly_m))). It has no parapet and no s2. Its increment-3 houseplex revision falls back to storeys_max when main walls are unregulated.
  - :229 storeys_above_wall. :230 setback_plate_m2.
  - :272-276 storeys_fit, footprint_fit_m2, depth_fit_m, upper_storey_depth_fit_m, height_fit_m. All are increment "5", design_option {"roof_form":"flat_or_shallow_roof"} and on all three principal types.
  - height_fit_m (:276) adds lv(s1_parapet_m) and has a refuse(fitted_height_above_max) bound. It is the model for the new main-wall row.
- **Catalogue top-level keys:** refuse_reasons, audit_counts (3 entries: fitted_storeys_above_max, fitted_height_above_max, fitted_storeys_above_three), flag_words and others (read with node).
- **Validator (scripts/lib/compute/maxbld/catalogue.js:169-203):** checks building_type list, switch present, reading row, audit counts, name spaces, design_option, literals, refs and the topological order (:109). Rows may be appended at the end of the list; order comes from the dependency sort.
- **Switchboard (scripts/seeds/bylaw/switchboard.json):**
  - :85 reading:fitted_house_storey_rule (confidence medium).
  - :86-91 formula switches of the fitted rows (the model rows).
  - 170 rows in all.
- **Pins:**
  - src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts:40 toHaveLength(170).
  - The same file pins "one formula switch per catalogue row" and "the only off row is reading:shape_calibration". New switches must be on.
  - src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts:32-59 PINNED_SHA (catalogue, switchboard, buildingTypes); :88 the hash check; :114 rows toHaveLength(128) and a position-indexed branch (:117 `i >= 107` renovation).
  - determinism.logic.test.ts:76-77 toHaveLength(303).
  - increment3-building-type.logic.test.ts:71 and :75 toHaveLength(52) detached_house rows.
- **Oracle and worked examples:**
  - src/tests/fixtures/layer3/increment-5/fitted-alone.json is the McProof key v2.1 oracle for the fitted rows.
  - src/tests/steps/compute_maxbld_scenarios/increment5-fitted.logic.test.ts holds the worked examples A0175 and A0561 and the C15 refusal test (the injected height_max_m seam).
- **Golden inputs (read with node):** src/tests/fixtures/layer3/golden-25/expected.jsonl gives depth and front:
  - A0175 (parcels.id 173273, R): 33.57 / 4.37, rear 7.5.
  - A0561 (R): 37.15 / 2.34, rear 7.5.
  - A0097 (RD): 38.05 / 9.94, rear 9.5125.
  - A0179 (RM): 27.41 / 6.38, rear 7.5.
- **Stored dev values for lot 173273** (~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/lot-173273.json, read 2026-12-01, rows computed 2026-11-16):
  - depth_fit_m 13.188640275387263; depth_room_m 21.7; front_setback_used_m 4.37; footprint_fit_m2 76.626; front_rear_wall_width_m 5.81.
  - storeys_fit 2; storeys_max 4; wall_storeys 3; storeys_above_wall 1; setback_plate_m2 82.502; height_max_m 11; gfa_flat_m2 153.252.
  - parcels depth_m 33.57.
  - Stored rows carry no roof-form column, which matches the 309 primary key.

### Population, DB and freshness
- **Population:** golden-25 plus the parcel_maxbld_population cohort (scripts/lib/compute/compute-maxbld-sc…js:506-519). The migration-309 comment says about 1,921 lots (count today UNVERIFIED). The manifest entry is scripts/manifest.json:42 (supports_full false, supports_dry_run false).
- **Layer 2 version stamp:** the compute stamps layer2_table_version from the lot stamp in the database (compute-maxbld-sc…js:394), not from the repo file. But the repo's docs/reference/bylaw-layer2-input.json table_version is a filesHash over every file under scripts/seeds/bylaw (scripts/generate-bylaw-layer2-input.mjs:12, :40). So a catalogue edit moves it. Prereg MB-27-52's expected_repin lists the chain:
  - bylaw-layer2-input.json;
  - maxbld-amendment-index.json;
  - expected-172.json and expected-4d.json;
  - MB-27L2-G-STOR.json;
  - the catalogue PINNED_SHA;
  - the decl provenance;
  - the report golden fingerprints.
- **Freshness (src/lib/report-projection/project.ts):**
  - :226-228: every stored row whose catalogue_sha or switchboard_sha differs from the tree is "out_of_date". So once the engine commit is live, every lot's report is out of date until the dev re-run.
  - :180 RECORD_SHAPE_SHA covers the bound catalogue fields, and :214 marks a record whose shape differs as moved. So binding new fields moves every customer record.

### Report side
- **Generated declaration:** report-v2.decl.json and report-v2-seed/catalogue-fields.json are GENERATED by scripts/surfaces/_schema/seed-report-v2.mjs from every effective-ON catalogue row. Labels come from report-v2-seed/row-labels.json (4 entries today; the fitted rows are "labels owed").
  - So the engine commit itself changes catalogue-fields.json, report-v2.decl.json and the generated docs/reference/maxbld-report-v2-*.
  - Every report golden's fingerprint line pins the decl. Counted with ls: 72 under src/tests/fixtures/surfaces/report/ and 32 under src/tests/fixtures/report-page/.
- **Today's page (scripts/surfaces/_schema/report-page.json, read with node):**
  - o1 is detached_house/pitched and o2 is detached_house/flat_or_shallow_roof.
  - They bind gfa_*, permitted, storeys_max (row.storeys), footprint_max_m2 and units_max.
  - Height, front setback and depth are pending with "len1 owed server rule" (no length format rule: format.ts:14 PAGE_RULES has area and int rules only).
  - Rear setback and main wall are pending with "no field".
  - Side setbacks are pending with "no field".
  - lotview.above is the MF-83 lot-shape drawing, not the house dimensions.
  - There is no From the side part.
- **Source kinds:** the projection accepts only catalogue:, parcels: and user_input: (project.ts:8-12). Declared sources counted: 128 catalogue, 30 parcels, 35 content, 4 ad_slot, 2 user_input. No layer2 or bylaw_resolution_results source kind exists, so Sides, the step-back and the 29 by-law rows have no declarable source today.
- **Readers of the fitted rows:** no src, mobile or scripts/surfaces file reads storeys_fit, depth_fit_m or height_fit_m today (grep). Only the engine tests and the generated decl name them.
- **Renderers:** web src/components/report/ReportPage.tsx (:120 size rows, :144 LotView). Phone mobile/src/components/surfaces/ReportBinding.tsx (:125 lotView, :178 size rows).
- **Shared files:**
  - task-480's Files line (backlog task file :46/:111) includes mobile/src/components/surfaces/ReportBinding.tsx, ReportPageHost.tsx, PageTableBinding.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/reportScreens.golden.test.ts, reportChecked.behaviour.test.tsx, reportScreen.mount.behaviour.test.tsx and src/tests/fixtures/report-page/props/*.mobile.json.
  - task-484, 485 and 487 have no Files line yet (grep found none).
- **Queue registration:** no queue row names task-486. Commit 97635adab added only the four backlog task files. The next free ids read are MB-112 (but ~/Buildo-scratch/ids/MB-112 already exists, so MB-113 is likely) and MF-105. The highest prereg round in the repo is 219. The ID ledger claim itself is UNVERIFIED.

### UNVERIFIED (not opened or not run)
- Whether the step rounds comparisons at 9 places today. comparison-rounding.logic.test.ts says the runner passes `round9: (x) => x`, "held for an operator ruling".
- The exact pin counts after the change (determinism +9? increment3 52 to 55?). The red run names them.
- Whether golden-25.logic.test.ts or step-closure tests pin a row census that moves.
- The wall_storeys of A0097 and A0179 (inferred 2 from upper_storey_depth_fit_m < depth_fit_m).
- The front_setback_used_m of A0097, A0179 and A0561 (taken from expected.jsonl `front.v`; it matches the stored value for A0175 only).
- Whether gate.mjs accepts RR-ids in rules[].
- Whether example_ids are checked against a registry.
- The exact command line for the compute job and the report-record refresh.
- Whether parapet_projection_m resolves on R, RS or RM lots.
- Spec 132, Spec 122 and 00_engineering_standards §11: skimmed by grep, not read whole.

=====================================================================
## THE FIELD TABLE (Options 1 and 2, the option card inside)
=====================================================================
Columns: value drawn -> source -> schema path today or the declaration change -> stored or missing. **Bold** = new in this card.

### Card tiles
| Value drawn | Source | Schema path today / change | Stored? |
|---|---|---|---|
| Max build size, Option 1 | detached_house/gfa_pitched_m2 | decl scenarios.cards[].gfa_pitched_m2; page o1 size.value | stored |
| Max build size, Option 2 | detached_house/gfa_flat_m2 | decl scenarios.cards[].gfa_flat_m2; page o2 size.value | stored |
| Cost to build, cost per sq ft | parcel_cost_menu scenario keys | page cost.value pending | missing: run waiting (task-214). Shows not yet available (RR-0656 item 2) |

### From above
| Value drawn | Source | Schema path today / change | Stored? |
|---|---|---|---|
| Depth | detached_house/depth_fit_m | decl exists; page part to add | stored (13.19 m) |
| Width | detached_house/front_rear_wall_width_m | decl exists; page part to add | stored (5.81 m) |
| Front | detached_house/front_setback_used_m, flag front_yard_needs_survey | decl exists; page part to add | stored (4.37 m) |
| Sides | bylaw_resolution_results (detached_house, principal, side_setback_m) | no source kind (decision Q4) | stored in that table; not declarable today |
| **Rear** | **detached_house/rear_yard_fit_m** | catalogue row E1; decl generated; page part to add | missing today, stored after E1 plus the dev re-run (16.01 m) |
| Footprint | detached_house/footprint_fit_m2 | decl exists; page part to add | stored (76.63 m²) |
| Set-back storey depth | detached_house/upper_storey_depth_fit_m | decl exists; page part to add | stored |

### From the side
| Value drawn | Source | Schema path today / change | Stored? |
|---|---|---|---|
| Storeys | detached_house/storeys_fit | decl exists; page part to add | stored (2) |
| Height | detached_house/height_fit_m | decl exists; page part to add | stored (5.536 m) |
| **Main wall height** | **detached_house/main_wall_height_fit_m** | catalogue row E1 | missing today, stored after the re-run (5.236 m) |
| **Storeys below the main walls** | **detached_house/wall_storeys_fit** | catalogue row E1 | missing today, stored after the re-run (2) |
| Upper-storey step-back (Option 2) | bylaw_resolution_option_results (flat_or_shallow_roof, upper_storey_setback_m) | no source kind (Q4) | stored in that table; not declarable today |

### Size sheet
| Value drawn | Source | Schema path today / change | Stored? |
|---|---|---|---|
| Max build | gfa_pitched_m2 / gfa_flat_m2 | page row.max_build_size | stored |
| Storeys | today storeys_max (4); this card storeys_fit (Q3) | page o1/o2 B9.2 field change | stored |
| **Storeys below the main walls** | **wall_storeys_fit** | new row part | after the re-run |
| Height | height_fit_m | page B9.3 (pending today) plus the length rule | stored |
| Main wall height | **main_wall_height_fit_m** | page B9.18 (pending "no field") | after the re-run |
| Footprint | footprint_fit_m2 (today footprint_max_m2) (Q3) | page B9.11 field change | stored |
| Depth | depth_fit_m | page B9.17 (pending) | stored |
| Front setback | front_setback_used_m | page B9.14 (pending) | stored |
| Rear setback | **rear_yard_fit_m** | page B9.15 (pending "no field") | after the re-run |
| Side setbacks | bylaw_resolution_results side_setback_m | B9.16 | not declarable (Q4) |
| Homes | units_max | page B9.19 | stored |
| Heritage, ravine, corner | parcels.is_heritage_designated, is_in_ravine_protection_area, is_corner_lot | declared parcels sources | stored |
| Lot coverage, FSI | none per option | B9.12, B9.13 | missing (open item 5). Stays not yet available |

### See details
| Value drawn | Source | Schema path today / change | Stored? |
|---|---|---|---|
| By-law rows (29) | bylaw_resolution_results, bylaw_resolution_option_results | no source kind (Q4) | stored in those tables; not declarable today |
| Calculated date | parcel_maxbld_scenarios.computed_at | no source kind | stored, not declared |
| By-law data version | layer2 table version | no source kind | stored, not declared |
| Confidence | none | — | missing (task-455) |
| Cost details (5) | parcel_cost_menu | — | missing, run waiting (task-214) |
| Cost date | none | — | missing (B10) |

### Option 1 (pitched) under the default for Q2
The fitted values have no pitched field: the rows are tagged flat and the primary key has no roof-form column. Default: From above, From the side and the fitted size rows on Option 1 show not yet available. Max build, Homes, parcels facts and costs behave as above.

=====================================================================
## ENGINE HALF: the three rows
=====================================================================
All three are form "expr", increment "5", design_option {"roof_form":"flat_or_shallow_roof"} and building_type ["detached_house","detached_houseplex","house_with_secondary_suite"]. Each has its own switch, state on. They are appended after the last catalogue row; the topological order allows it.

**1. rear_yard_fit_m** (unit m, envelope false)
```
if(regulated(rear_setback_m) and lot_depth_m − front_setback_used_m − depth_fit_m < l2(rear_setback_m); refuse(fitted_rear_below_min); lot_depth_m − front_setback_used_m − depth_fit_m)
```
- clauses: 800.50(440), 800.50(820), 10.20.40.70(1), 10.20.40.70(2).
- rules: FIT-a, FD-1 (a), C3, M-72, M-413.
- switch: formula:rear_yard_fit_m.

**2. wall_storeys_fit** (unit storeys, envelope false)
```
min(storeys_fit; wall_storeys)
```
- clauses: 800.50(820), 10.20.40.10(2), 10.20.40.10(4)(B), 10.10.40.10(11).
- rules: FIT-a, FD-1 (a), M-459, M-176(2).
- switch: formula:wall_storeys_fit.

**3. main_wall_height_fit_m** (unit m, envelope false). Parapet NOT counted (RR-0654 item 2).
```
if(regulated(main_wall_height_m) and lv(s2_first_floor_above_grade_m) + (wall_storeys_fit ÷ 1 storeys) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); lv(s2_first_floor_above_grade_m) + (wall_storeys_fit ÷ 1 storeys) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m))
```
- input_flags: the storeys_from_minimum_ceiling flag on the three lv() inputs, as height_fit_m.
- clauses: 800.50(455), 10.20.40.10(2), 10.20.40.10(4)(A), 10.20.40.10(5), 10.10.40.10(2).
- rules: FIT-a, FD-4 (a), C2, C14, C15, M-404, M-405, M-425, M-459.
- switch: formula:main_wall_height_fit_m.
- It matches wall_storeys' own arithmetic (no parapet). It adds s2 = 0 as height_fit_m does, measured "above established grade". So it can never exceed the limit wall_storeys was cut from. The bound validates that and is never a clip (the C15 form).
- Use the C1 `÷ 1 storeys` form unless the validator accepts height_fit_m's bare `storeys ×` form.

**Data additions:**
- refuse_reasons +2: fitted_rear_below_min, fitted_main_wall_above_max.
- audit_counts +2, kind "asserted", why "holds by construction; refused and counted, never shown".
- switchboard +3 formula rows: ruling "M-378; FIT-a; RR-0654 (1)(2)", reason "increment 5 row <id>".
- The three rows carry the medium confidence of reading:fitted_house_storey_rule through storeys_fit (rows.js readingSwitches). No new reading row.

**Flat roof only:** yes. The rows read storeys_fit and depth_fit_m, which are flat-tagged (C7). In the database they are one value per type.

**What Option 1 (pitched) shows for each new row:** default not yet available (Q2).

**A pitched fitted form, if wanted, needs a Spec 78 ruling first** (FD-2 says "pitched keeps its shape"). It would take:
- new field ids, because the primary key has no roof-form column. For example storeys_fit_pitched, eaves_height_fit_m, rear_yard_fit_pitched_m and ridge_height_fit_m;
- tags of roof_form pitched;
- reading gfa_pitched_m2 (which includes the counted attic);
- an attic storey rule;
- a ridge height from roof_slope_max and the rafter settings;
- an oracle extension of the McProof key.

That is about 5-7 rows and a new card. It is not built silently.

**Size sheet Storeys row:** recommend storeys_fit (the fitted storeys), with the whole size sheet describing the fitted house. Sources: RR-0632 ("just state the total nbr of stories and it should match the main image"), RR-0619 ("this should be the fitted house"), RR-0652 (d) and AC #3. The alternative (relabel storeys_max as a by-law capacity) keeps two storey counts on one card. See Q3.

### Worked examples
Computed by hand from the stored or fixture inputs; the red test asserts them.

| Lot | Case | Inputs | rear_yard_fit_m | wall_storeys_fit | main_wall_height_fit_m |
|---|---|---|---|---|---|
| A0175, parcels.id 173273, R, detached_house | the operator's lot | storeys_fit 2, wall_storeys 3 | 33.57 − 4.37 − 13.188640 = **16.011360 m** (52.5 ft). The mock drew 13.0 | **2** | 0 + 2 × 2.512 + 0.212 = **5.236 m** (17.2 ft) |
| A0175, detached_houseplex and house_with_secondary_suite | set-back | storeys_fit 4, depth 17 (fixture) | 33.57 − 4.37 − 17 = **12.20 m** | **3** | 3 × 2.512 + 0.212 = **7.748 m** |
| A0561, R, detached_house | set-back storey exists | storeys_fit 4, depth 14.6587, upper 11.8587, height_fit 10.56 | 37.15 − 2.34 − 14.6587 = **20.1513 m** | **3** | **7.748 m**. The 4th storey sits above the main walls; height_fit_m 10.56 = 4 × 2.512 + 0.212 + 0.3 checks the arithmetic |
| A0097, RD, detached_house | pitched headline; the value sits on the flat card | storeys_fit 3, depth 17, upper 14.2, wall_storeys 2 UNVERIFIED | 38.05 − 9.94 − 17 = **11.11 m** (≥ 9.5125) | **2** | **5.236 m** |
| A0179, RM, detached_house | pitched headline, edge case | depth 13.53 = depth_room_m | 27.41 − 6.38 − 13.53 = **7.50 m**, exactly the 7.5 m rear setback | **2** | **5.236 m** |
| A0179, detached_houseplex | RM houseplex, main walls unregulated (wall_storeys revision = storeys_max) | 4 storeys, no set-back | — | **4** | 4 × 2.512 + 0.212 = **10.26 m**. No bound (unregulated) |

=====================================================================
## THE CHANGE IN BUILD ORDER (commits)
=====================================================================
Every code commit proves its new or changed tests red on its parent, then green, through the real hooks. The lane runs `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>` at stage 1 (MCBYLAWS-QUEUE.md:108).

**Commit 0 (records only):**
- The task file: Files line, plan, references.
- A McBylaws queue row in .cursor/MCBYLAWS-QUEUE.md (claim the next MB id in ~/Buildo-scratch/ids; MB-113 at reading, UNVERIFIED) for the engine half.
- A McFrontend queue row in .cursor/MCFRONTEND-QUEUE.md (claim MF-105, UNVERIFIED) for the report half.
- The rulings RR-0619, 0628, 0632, 0652, 0654 and 0656 recorded verbatim as a dated note in docs/specs/01-pipeline/78_optimal_lot_configuration.md beside :1226 (DoD #5).

**Commit 1 (pre-registration, alone):** scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-1.json, round claimed in the ledger (220+).
- **rules[]:** only RULED, not OWED ids: FIT-a, FD-1 (a), FD-4 (a), C2, C14, C15, M-404, M-405, M-425, M-459, M-72, M-413, M-321, R-MA, M-481. Plus the RR-0654 note if gate.mjs accepts it.
- **expected_moves:** []. Totals equal before and after on the 172, 4d and cumulative sets (no Layer 1 or Layer 2 input moves).
- **expected_unchanged:** every existing golden-25 line and every existing row value.
- **expected_repin** (the MB-27-52 list, plus the new-field items):
  - bylaw-layer2-input.json table_version;
  - maxbld-amendment-index.json layer2_table_version;
  - expected-172.json and expected-4d.json inputs.table_version;
  - MB-27L2-G-STOR.json table_version;
  - layer3-catalogue PINNED_SHA (catalogue and switchboard);
  - switchboard length 170 to 173;
  - catalogue length 128 to 131 and a new index branch;
  - determinism 303 to 312 (UNVERIFIED);
  - increment3-building-type 52 to 55;
  - catalogue-fields.json and report-v2.decl.json (+3 fields, generated);
  - docs/reference/maxbld-report-v2-* (generated);
  - the 104 golden fingerprint lines.
- **expected_value_changes for the dev re-run:**
  - +9 rows per population lot (3 rows × 3 types);
  - every existing row's catalogue_sha, switchboard_sha and content_sha move;
  - 0 existing (parcel, type, field) values move;
  - audit counts fitted_rear_below_min = 0 and fitted_main_wall_above_max = 0.

**Commit E1 (engine, the main commit):**
- New fixture src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json: the six worked examples above. fitted-alone.json stays unchanged.
- New test src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, written first and run red on the parent (no rows).
- The three catalogue rows, the refuse words, audit_counts and the switches.
- The named re-pins in layer3-catalogue, switchboard, determinism and increment3-building-type.
- The regenerated chain:
  - generate-bylaw-layer2-input --write;
  - generate-amendment-index --write;
  - coa-scorecard --pin for the expected-172 and expected-4d table_version;
  - the G-STOR re-bind;
  - seed-report-v2.mjs --write;
  - report-schema.mjs --write;
  - report-capture.ts and report-page-capture.ts for the fingerprint lines.
- docs/reports/panels/task-486.json, the OUTPUT panel record (R-KM).

**Rehearsal:** the compute job on the local test stack (MCINC-7), not a commit. See DB IMPACT.

**Commit E2 (only if the rehearsal shows a defect):** fold, then a re-rehearsal.

**Report half:** waits for task-484's fold (the frame) and, for the phone files, task-480's fold.
- **R1, labels and length format:**
  - row-labels.json entries for rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m, storeys_fit, height_fit_m, depth_fit_m and footprint_fit_m2 ("Rear", "Storeys below the main walls", "Main wall height" and so on, from the round 4 mock wording);
  - seed-report-v2.mjs --write;
  - an FE-05 length rule in src/lib/report-projection/format.ts (ft first, then m to 1 place, as "43.3 ft / 13.2 m"), only if task-484 has not built one;
  - a property test.
- **R2, source kind (only if Q4 = build here):** a declared `layer2:` source kind in project.ts and read-stored.ts, base and option tables, for Sides, the step-back and the By-law rows.
- **R3, bindings:** in report-page.json o1/o2:
  - From above parts (depth, width, front, sides, rear, footprint, set-back depth);
  - From the side parts (storeys, height, main wall height, storeys below walls), with the drawing geometry built by the projection on the server (the lotview `drawing` pattern; no client maths, FE-05);
  - size rows B9.2, B9.3, B9.11, B9.14, B9.15, B9.17, B9.18 bound per the field table;
  - Option 1 parts per Q2;
  - costs pending "not yet available".
- **R4, renderers and goldens:**
  - web ReportPage.tsx and phone ReportBinding.tsx draw the two views;
  - goldens re-captured (102 web/pdf/admin/mobile files plus mobile/__tests__ goldens);
  - RECORD_SHAPE_SHA moves (named);
  - customer-record tests re-pinned.

=====================================================================
## TESTS FIRST (red on the parent, then green)
=====================================================================
**increment5-fitted-walls.logic.test.ts:**
- (a) The six worked examples above. Tolerance 0.001 m and 0 storeys.
- (b) Identities on all golden 25 × 3 rows: rear_yard_fit_m = lot_depth_m − front_setback_used_m − depth_fit_m from the engine's own rows; wall_storeys_fit = min(storeys_fit, wall_storeys); main_wall_height_fit_m = height_fit_m − lv(s1_parapet_m) − (storeys_fit − wall_storeys_fit) × 2.512 where computed.
- (c) By-law validation on all 25 × 3:
  - main_wall_height_fit_m ≤ l2(main_wall_height_m) when regulated;
  - rear_yard_fit_m ≥ l2(rear_setback_m);
  - wall_storeys_fit ≤ storeys_fit;
  - storeys_fit > wall_storeys_fit exactly when upper_storey_depth_fit_m < depth_fit_m.
- (d) C15-style refusals through the rows.js seam (as increment5-fitted.logic.test.ts:111-118):
  - injected l2 main wall 5 m gives not_evaluated / fitted_main_wall_above_max;
  - injected depth_fit_m 30 m gives not_evaluated / fitted_rear_below_min.
- (e) Tags: design_option flat, three types, no read of gfa_max_m2, flag storeys_from_minimum_ceiling and the medium reading carried.
- (f) The expression contains no s1_parapet_m (the parapet lock, RR-0654 item 2), proven both directions: put the parapet in and the test goes red.
- (g) validateCatalogue returns [] and refuses each new audit entry with a dead row.

**Other suites:**
- The pin tests above go red then green with named re-pin comments.
- seed-report-v2 --check and report-schema --check go green after --write.

**Report half (red first):**
- report-page.logic.test.ts: a lot-173273-shaped StoredRow set projects o2 rear "52.5 ft / 16.0 m", main wall "17.2 ft / 5.2 m", storeys 2, Storeys row 2 (not 4); a not_evaluated fitted row projects as the dash; o1 per Q2.
- format property test: the length rule.
- report-page.ui.test.tsx and mobile reportScreens golden: the views render.
- customer-report-read and report-record: shape moved means out of date, never served.

=====================================================================
## FAILURE PATHS
=====================================================================
- **Upstream not evaluated:** wall_storeys not_evaluated (C2), or depth_fit_m / storeys_fit refused, makes every new row not_evaluated with the upstream reason. The page shows the dash or not yet available and the lineage names the reason.
- **Bound breached:** refused (not_evaluated with the reason), counted in audit_counts, never clipped.
- **Edge case A0179 (rear exactly 7.5 m):** if the step compares unrounded (comparison-rounding "held"), binary noise could refuse it. The red test shows it. STOP and raise to the operator. The default is to drop the rear bound, because it holds by construction (depth_fit ≤ buildable_depth ≤ depth_room). Never add a literal other than 0, 1 or 2.
- **Unregulated main walls (houseplex RM):** no bound; the value is the full stack (A0179 houseplex 10.26 m).
- **Generated-file drift:** if seed-report-v2 or report-schema is not re-run, --check fails pre-commit. That is intended.
- **Freshness window:** between E1 landing on the board and the dev re-run, every lot's report reads out_of_date "catalogue" (project.ts:227). The re-run follows the landing in the same window.
- **Cost:** stays not yet available. No sample numbers.

=====================================================================
## DB IMPACT (jobs, rehearsal, GO)
=====================================================================
- **No migration.** The table is long format (309:7).
- **Job 1, the scenarios compute job:**
  - What runs: the step in scripts/manifest.json:42 over golden-25 plus the cohort.
  - Rehearsal on the local test stack first, with the real hooks on the rehearsal (Rule 9, MCINC-7). It checks the pre-registered value diff: 0 existing values moved, +9 rows per lot, audit counts 0. It also checks lot 173273 rows: rear_yard_fit_m 16.01136, wall_storeys_fit 2, main_wall_height_fit_m 5.236.
  - Then dev under the operator's typed GO, holding ~/Buildo-scratch/dblock/HELD.
  - The exact command and runtime: UNVERIFIED. The 309 comment gives about 98 min without the index; measure on the rehearsal.
- **Job 2:** customer records (parcel_report_records) go out of date when R3 widens the bound field set (shape). Whether they are recomputed on read or need a refresh job is UNVERIFIED. Settle it at plan review before R3 lands. It is a DB job only if a refresh is needed.
- **Not run here:** resolve_bylaws. Rows stamp the lot stamp's version (compute :394). The repo table_version move is a pin only. The staleness of resolve_bylaws itself is UNVERIFIED.
- **Not run here:** the cost run (task-214).

=====================================================================
## OPERATOR STEPS AND THE WALK
=====================================================================
1. Answer Q1-Q5 (defaults below).
2. Approve the six worked examples as oracle lines. Adding an oracle case is a ruling (MCBYLAWS-QUEUE.md:107).
3. Approve the push of the engine commits (F-34 one-screen summary).
4. Type GO for the dev re-run after the rehearsal report.
5. The walk on dev, lot 173273 (306 Cranbrooke Ave):
   - Option 2, From above: Rear 52.5 ft / 16.0 m; Depth 13.2 m; Front 4.4 m; Footprint 825 sq ft.
   - Option 2, From the side: 2 storeys; height 18.2 ft / 5.5 m; main wall height 17.2 ft / 5.2 m, drawn to the top of the walls with the parapet above it; storeys below the main walls 2.
   - Option 2, size sheet: Storeys 2, matching the drawing (AC #3).
   - Option 1 per the Q2 answer.
   - Costs read not yet available.
   - Then the same on one set-back lot in the cohort if A0561 (parcel 461807) is on dev: walls 3 of 4 storeys, main wall 7.7 m.

=====================================================================
## NOT BUILT HERE
=====================================================================
- The shell (frame, summary, header, footer, the heart, the not yet available rule): task-484.
- Pictures and concept images: task-485.
- CoA and neighbours: task-487.
- Costs and the cost date: task-214 and B10.
- Confidence: task-455.
- A pitched fitted form (Q2 follow-on card).
- Garden-suite house main wall and rear rows (Option 5, task-289).
- Laneway (MB-107).
- Lot coverage and FSI per option (open item 5).
- Any change to wall_storeys.

=====================================================================
## RISKS
=====================================================================
- **Generated-file collision with task-484:** report-v2.decl.json, catalogue-fields.json, docs/reference/maxbld-report-v2-*, report-page.json, report-presentation.json and all 104 goldens. Mitigation: E1 lands first; whichever lands second re-runs the generators (never a hand merge).
- **Phone files shared with task-480:** ReportBinding.tsx, reportPage.ts and the mobile goldens. R3 and R4 wait for the 480 fold.
- **R-zone parapet:** if the by-law counts the parapet in R, RS and RM, both the new row and the existing wall_storeys understate the main wall by 0.3 m. Q1.
- **Spec 78 C20:** "fields stay off the ST-6 headline list". Binding the fitted fields into the customer record set may conflict with that. The ST-6 scope is UNVERIFIED; settle it at plan review.
- **The B-filled mock read Option 1's From the side from the flat rows.** The Q2 default changes what the operator saw.

=====================================================================
Files: backlog/tasks/task-486 - McReport-card-3-Options-1-and-2-the-detached-house-pitched-and-flat-end-to-end-with-three-new-fitted-rows.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-1.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, src/lib/report-projection/format.ts, src/lib/report-projection/project.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/property/report-sqft-rounding.property.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-fields.infra.test.ts, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/report-lot-size-rule.logic.test.ts, src/tests/factories.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, docs/reports/panels/MB-113.json, docs/reports/panels/MF-108.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-108-1.json, scripts/analysis/rule-lists.json, docs/reports/generated/rule-lists-by-kind.md, scripts/analysis/bylaw/_schema/bylaw-rule-map.json, docs/specs/01-pipeline/133_bylaw_handbook.md, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/decisions/2026-12-01-task-486.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-2.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-3.json

**Shared with task-480 (from its Files line):** mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/reportScreens.golden.test.ts. Commits R3 and R4 wait for the task-480 fold.

**Shared with task-484 (expected; it has no Files line yet):** report-page.json, report-page.schema.json, report-presentation.json, page-text.json, report-v2.decl.json, catalogue-fields.json, docs/reference/maxbld-report-v2-*, project.ts, format.ts, ReportPage.tsx, ReportBinding.tsx and the 104 goldens. Commits R1-R4 wait for the task-484 fold. Commit E1 touches only the generated subset (decl, catalogue-fields, docs/reference outputs, golden fingerprints), and those are regenerated on whichever side lands second.

The prereg file name and the MB/MF ids are pending ledger claims (UNVERIFIED).

=====================================================================
## OPERATOR QUESTIONS (each with a recommended default)
=====================================================================
**Q1. Parapet outside RD.**
- The repo holds a parapet exemption only for RD: 10.20.40.10(5) at bylaw-provisions.md:561.
- For R (10.10.40.10(2), (11), (12)), RS (10.40.40.10(6)) and RM (10.80.40.10(6)), the text measures "the exterior portion of main walls ... above established grade". With 800.50(455), it does not say whether a parapet counts.
- Default: the fitted main wall height leaves the parapet out in every zone, as RR-0654 item 2 reads.
- Alternative: follow the by-law as data, through a switchable revision `if(regulated(parapet_projection_m); no parapet; add lv(s1_parapet_m))`. That counts the parapet in R, RS and RM. It also implies a follow-on check of the existing wall_storeys.

**Q2. Option 1 (pitched) From above / From the side.** The fitted rows are flat-only by ruling (FD-2, C7).
- Default: Option 1 shows not yet available for every fitted value (the three new rows, storeys_fit, height, footprint, depth, rear). Option 1 keeps Max build, Homes and the parcels facts. A pitched fitted form becomes its own card after a Spec 78 ruling (about 5-7 rows, see above).
- Alternative: Option 1 reads the flat fitted rows. The B-filled mock did this, but the shape is not the pitched house.

**Q3. Size sheet Storeys.**
- Default: storeys_fit, with the whole size sheet describing the fitted house: footprint_fit_m2, depth_fit_m, height_fit_m, the new rows, and front_setback_used_m. This cites RR-0632, RR-0619 and RR-0652 (d) and AC #3.
- Alternative: keep storeys_max relabelled "Storeys the by-law allows".

**Q4. Sides, Option 2's step-back and the 29 By-law rows.** These are stored in bylaw_resolution_results and bylaw_resolution_option_results, but the report has no source kind for those tables.
- Default: task-484's plan owns a declared `layer2:` source kind if it already has one. Otherwise this card adds it as commit R2.
- Alternative: these show not yet available on this card and a separate card adds the source kind.

**Q5. Oracle.** Approve the six worked examples (A0175 ×2 types, A0561, A0097, A0179 ×2 types) as the new oracle lines in fitted-walls-rear.json. Default: approve.
- If the A0179 rear edge (7.50 against 7.5) refuses on float noise, drop the rear bound rather than add a tolerance literal. The bound holds by construction.

OPEN ITEM (orchestrator, 2026-12-01): docs/reports/storage-gates/MB-27L2-G-STOR.json is taken OFF the Files line for the plan review, because no row of scripts/analysis/rule-lists.json covers docs/reports/storage-gates/ and plan-prep refuses a path with no row. The table_version re-pin of that file (expected_repin above) is still owed by the engine half; it needs a rule-list row first (a tooling change that needs the operator ruling on which lists govern storage-gate records) or the operator ruling that the file is re-pinned outside this card. The lane does not touch the file until that is settled.

### Operator ruling RR-0662 (2026-12-01; wins over every default and fold below where they differ)

Operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved". Item 3 answers Q1 with route (A): a rule-list row is added for docs/reports/storage-gates/ and docs/reports/decisions/. Order: Commit 0 adds the row in scripts/analysis/rule-lists.json (with its generated page) and stops at that boundary; the orchestrator then puts docs/reports/storage-gates/MB-27L2-G-STOR.json and docs/reports/decisions/2026-12-01-task-486.json on the Files line; E1 re-binds only table_version of the record in the same commit. Q2: Option 1 views show Not yet available per view (he said: that is fine, it is temporary). Q3: values only, nothing drawn. Q4 is NOT answered (he found the question unclear); the default is built and the question is put again. Q5: the seven worked examples are approved as oracle lines; the lane pastes the engine output beside them and stops on any difference.

### Round 1 folds (grounder docs/reports/reviews/task-486/GROUNDER-PLAN.md; these change PLAN-486-v1 above and win where they differ)

Shape verdict first. The seats point to a smaller, safer card, and the rules support it. RR-0558 limits scope creep. RR-0544 asks for larger cards, but a larger card here means Options 1 and 2 as one card (RR-0656 item 1), not the by-law source kind, a new drawing kind or a by-law rows panel. Each cut below leaves a value showing Not yet available, which RR-0646 and the Description already rule for a value with no stored field. No cut breaks a ruling. The card stays one card with ordered commits. It is not cut in two (see 20 and 22).

1. (a) The G-STOR file. E1 does not start before the operator rules on this. migration-295.logic.test.ts:152 reads docs/reports/storage-gates/MB-27L2-G-STOR.json and requires its table_version to equal docs/reference/bylaw-layer2-input.json. E1 regenerates that input file, because the table_version is a hash over every file under scripts/seeds/bylaw. So E1 cannot be green unless the G-STOR file is re-bound in the same commit. No row of scripts/analysis/rule-lists.json covers docs/reports/storage-gates/ (the only "storage" row covers src/lib/parcels, src/lib/report-projection and src/app/api/parcels, with no lists), and plan-prep refuses an uncovered path. The operator must rule one of two things. (A) Add a rule-list row that names the lists governing storage-gate records. Then the file goes on the Files line, and E1 re-binds only table_version. evaluator_version, the 780 MiB stop and P_up are not re-measured; this is the mechanical re-bind of prereg-MB-27-22 and -29, as the Integration seat reports it. (B) The file is re-bound in a separate prior commit by a named lane outside this card. Built meanwhile: Commit 0 and Commit 1 may land; E1, the rehearsal and the report half wait. No hook bypass is used.
2. E1 re-pins the row-count tests and the landing sample. Row counts move from 325 to 334 per lot, so runner-plan.logic.test.ts (:116, :143, :144: 2 * 325 becomes 2 * 334), runtime-loader.logic.test.ts (:122: 25 * 325 becomes 25 * 334) and customer-report-compute.logic.test.ts (:293: 325 becomes 334) are re-pinned with named comments. This follows from +9 rows per lot. src/tests/report-record.logic.test.ts:114 (RECORD_FIELDS length 11) is re-pinned to the new length at R3, and src/tests/report-lot-size-rule.logic.test.ts follows RECORD_FIELDS. scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json and src/tests/surfaces/web-landing.logic.test.ts move in E1, because the sample carries a fingerprint of report-v2.decl.json.
3. (b) the by-law rows and the layer2 source kind leave this card. R2 is deleted. Sides, Option 2's upper-storey step-back, the 29 By-law rows, the Calculated date and the By-law data version show Not yet available, each with its reason ("no source kind"). scripts/surfaces/_schema/binding-sources.json is protected: a new source needs a Spec 135 row and a panel. RR-0661 Q2 approved only one new source, for the footer date from bylaw_resolution_lots.resolved_at, and task-484 owns it. The seats are right that the plan's default would have built an unruled binding. A follow-on card, after the operator rules the source name, reads bylaw_resolution_results and bylaw_resolution_option_results. This card does not touch binding-sources.json, project.ts source kinds, read-stored.ts, Spec 135, report-schema.mjs or schema-v2-proposal.json for a new source.
4. (c) the parapet question is closed by M-459 and RR-0654 item 2. I read Spec 69a M-459 (69a:607) and Spec 133 m.459 (133:162): storeys under the main-wall limit use floor-to-floor "with no parapet deducted", it is "scalable (any lot with a numeric wall limit)", and the register row applies it in every zone including R. RR-0654 decision 2, in the operator's verbatim words, is "No - as per the bylaw we need to follow the bylaws validate". The by-law text in the repo holds a parapet exemption only for RD (bylaw-provisions.md:561). So the fitted main wall follows wall_storeys: no parapet and no s1_parapet_m. Q1 is closed and its switchable-parapet alternative is deleted. The lock test (f) stays. The plan's Q1 wording that "RR-0654 item 2 reads" is replaced by these two citations. Not verified: the R, RS and RM clause text for a parapet. The repo has none, so there is nothing to apply.
5. (d) Option 1 fitted views. Facts: Spec 78 FD-2 and C7 say pitched keeps its shape, so there is no pitched fitted row. RR-0619 says Option 1's From the side should be the fitted house, and RR-0652 (f) says From above and From the side are the fitted house. The frozen B-filled mock (RR-0634) read Option 1 from the flat rows. The default that breaks no ruling: Option 1 shows one Not yet available block per view. That means one block for From above and one for From the side, with no box, no drawing and no partial numbers. Width 5.8, Front 4.4 and Sides 0.9 are not drawn alone. The Option 1 size sheet rows for Storeys, Height, Main wall height, Storeys below the main walls, Footprint, Depth and Rear read Not yet available with the reason "no pitched fitted row". Max build, Homes and the parcels facts stay. This is RR-0646 ("a value with no stored field shows not yet available"). The field table lists each of these Option 1 values as "missing: no pitched fitted row". The plan states plainly that the operator sees this change from the frozen mock (38). Question Q2 below.
6. (e) the rear refuse is dropped and the rear bound is asserted at nine places in the test. Reality-check#1: ten of the 72 computed rows sit at zero slack (A0179 x3 types, A0289, A0399, A0457, A0461, A0562 houseplex, A0553 houseplex and suite). rows.js:12 and :329 do pass a real 9-place round9 with eps 0, so the plan's "round9 identity" claim is stale, and only the test comment in comparison-rounding.logic.test.ts is old. But nobody has proved that the rear compare takes that path. The bound is unreachable by construction (depth_fit_m <= buildable_depth_m <= depth_room_m = lot_depth_m - front_setback_used_m - l2(rear_setback_m)). An unreachable refuse with a counted audit entry is an exception path. So the row is lot_depth_m - front_setback_used_m - depth_fit_m with no refuse. fitted_rear_below_min and its audit_counts entry are deleted (refuse_reasons +1, audit_counts +1 instead of +2 each), and test (d)'s second case goes. Test (c) asserts rear >= l2(rear_setback_m) rounded at 9 places, over all 25 x 3 rows and the ten zero-slack rows by name. The prereg states this as the branch. It is not decided at the red run, and no tolerance literal is added. The main-wall bound keeps the C15 form, and test (c) also asserts its slack on all 25 x 3. If any row sits at zero slack, that bound is dropped the same way.
7. (f) the Spec 78 note amends FD-6 (a) from four rows to seven. The dated note beside :1226 (M-246 form, prior text kept) says plainly that RR-0654 item 1 amends "four catalogue rows" to seven: rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m join storeys_fit, footprint_fit_m2, depth_fit_m and height_fit_m. It states that C1 to C21 are re-applied row by row (C2 regulated else not evaluated, C6 WARN above three storeys, C7 flat tag, C12 never changes GFA, C14 flags, C15 no silent clip, C16 medium confidence, C17 nine-place rounding, C20 off the ST-6 columns, C21 label and presentation entries only). It says why height_fit_m includes the 0.3 m parapet (M-404 roof allowance, a disclosed extension at logic_variables.json:10182) and the wall row does not (M-459). A new Spec 69a register row (next free M id read at the commit, claimed in ~/Buildo-scratch/ids first) records the amendment, and the prereg cites it in rules[].
8. the McIncrement recipe steps for an amendment of increment 5's key: the new rows are an amendment to the operator-approved increment 5 key (v2.1), not a new increment. The steps that apply are the decision list (RR-0654 items 1 and 2, already ruled), the impact map (3 rows x 3 types, +9 rows per lot, 0 existing values moved), the Spec 69a row (7), the oracle fixture (fitted-walls-rear.json is new and fitted-alone.json is untouched, with the worked examples approved as a ruling at Q5), the prereg committed alone, tests first, and the panel record. The lane quotes the recipe lines from .cursor/MCBYLAWS-QUEUE.md near :91 to :110 in Commit 0. I read :107 and :109 only, not every step.
9. the Files line additions and removals. Adds that exist: src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/report-lot-size-rule.logic.test.ts, src/tests/factories.ts (use makeStoredScenarioRow at :825), docs/specs/01-pipeline/69a_mcbylaw_register.md, and the five props files src/tests/fixtures/report-page/props/page_v21.mobile.json, page_no_ad.mobile.json, page_not_evaluated.mobile.json, page_option_hidden.mobile.json and page_all_null.mobile.json (the synthetic fixtures' response_fixture values are edited by hand, because capture never changes fixtures). On the operator's ruling in 1 only: docs/reports/storage-gates/MB-27L2-G-STOR.json and scripts/analysis/rule-lists.json. Adds that are new: docs/reports/panels/MB-113.json, docs/reports/panels/MF-108.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-108-1.json (E1 is a mixed commit; only if the gate asks for a surface prereg), docs/reports/decisions/2026-12-01-task-486.json. Removals: docs/reports/panels/task-486.json (replaced by the two records) and src/lib/report-projection/read-stored.ts (R2 is gone). src/lib/report-projection/pinned-settings.ts is read, not edited. The phone files (ReportBinding.tsx, reportPage.ts, reportScreens.golden.test.ts) stay on the line but are touched only after task-480's fold, and only if value parts need new test ids. mobile/src/lib/schemas.ts is not added (its parse is generic).
10. queue ids MF-108 and MB-113 are claimed by mkdir. task-476 keeps MF-105. task-484's folded plan takes MF-106 and registers MF-107 for the Option 5 total. The ids dir today ends at MF-104 and MB-112. So this card claims ~/Buildo-scratch/ids/MB-113 (the engine row) and ~/Buildo-scratch/ids/MF-108 (the surface row), the MF claim only after 484 and 476 have claimed theirs. The prereg round (above 219) is claimed in the ledger. Only then is prereg-MB-113-1.json named. The plan text "claim MF-105" is replaced by this.
11. both panel records, panels/MB-113.json and panels/MF-108.json. The gate reads docs/reports/panels/<MB-n or MF-n>.json named by the trailer. E1 touches layer 2/3 seeds and frontend paths (the decl and src/tests/fixtures/surfaces), so E1 is mixed. 21. E1 carries both trailers, McBylaws-Task MB-113 and the MF-108 trailer, and both records.
12. brief ids reuse B17, B18, B9.2, B9.3, B9.15 and B9.18. The closed BRIEF_IDS list (report-page.logic.test.ts:30) must equal the placed ids. Mapping: From above numbers reuse B17 (lotview.above) and B9.14 to B9.17; the From the side value parts use B9.2 (Storeys), B9.3 (Height), B9.18 (Main wall height); the Storeys below the main walls row reuses B9.2 as a second row part; the caption stays B18. If the operator wants a new brief id, BRIEF_IDS and the frozen round 4 brief are amended by ruling (RR-0634).
13. From the side is value parts only until the elevation part kind is ruled. FE-42's drawing part is a fixed frame (state, outline, edges, envelope and footprints). An elevation is a new part kind, and fe.46 says a new component kind is an operator ruling before it is built. Fail closed (fe.42): a part with no valid state is left out, nothing is drawn, nothing faked. PAGE_RESPONSE_KEYS, the zod ReportPageViewSchema, lot-view.ts and core.ts are not touched. The lot-view drawing on From above stays as it is. Question Q3.
14. the storeys agreement test across label, size row and stored storeys_fit. report-page.logic.test.ts asserts, for lot 173273, that the From the side Storeys part, the size-sheet Storeys row and the stored storeys_fit are all 2, and that the main wall part is the stored main_wall_height_fit_m. A second case (A0561): walls 3 of 4 storeys. If the elevation is later ruled, a test that the drawn storey count equals storeys_fit joins it.
15. the length rule reads the pinned logic variable parcels_m_to_ft and uses one format. The factor already exists (logic_variables.json:8212), and the area rule reads parcels_sqm_to_sqft the same way (project.ts:94, passed into format.ts). The rule is added to PAGE_RULES with a property test. Every length on From above uses the one format "ft first, then m to 1 place". The units toggle is not built here (RR-0661 item 6; fe.44 has the producer send both units).
16. the customer record is recomputed on read by the storage ruling. The 2026-11-18 ruling (verbatim: "a record whose stamp differs from the current one is never served and is recomputed") settles it, so there is no refresh job and no DB job 2. A test shows that a shape-moved record is recomputed and then served. The page shows the existing loading state, not a new text.
17. the worked examples are run through the engine and the output is pasted. Before Q5 the lane runs the three golden fixtures through the rows (read-only, in the rehearsal) and pastes the engine output beside the hand arithmetic. The wall_storeys of A0097 and A0179 are marked verified: footprint_fit arithmetic gives 160.928 and 79.1505 only for wall_storeys = 2 (reality-check#2), and the other four examples check. Add a seventh example, A0166 (corner, RD, not_evaluated on all three types in fitted-alone.json). Add through lot A0464 and corner lots A0375 and A0578 as not_evaluated or computed cases as the engine gives them. Delete the "use the C1 ÷ 1 storeys form unless..." hedge: height_fit_m (catalogue :276) already uses the bare form.
18. the size sheet Storeys row reads storeys_fit and the by-law capacity alternative is dropped. RR-0632 ("just state the total nbr of stories and it should match the main image") and AC #3 allow only storeys_fit. The Q3 alternative would show 4 against a 2-storey fitted house. Moving Footprint, Depth and Height on the Option 2 size sheet to the fitted rows extends RR-0632 and RR-0619, since no ruling names the size sheet (regression#4). The plan says so, keeps the "max" wording off the Option 2 sheet, and asks Q4 below. Option 1's sheet rows read Not yet available (5).
19. the seven row-labels entries move into E1. They touch no report-page file, and without them the generated decl carries three fields with no label between E1 and R1. If seed-report-v2 --check can be made to refuse that state, it does so; else the entries ride in E1.
20. the commit order is records, prereg, E1, rehearsal, then the report half after the 484 and 480 folds. Commit 0 (records, queue rows, Spec 78 note, register row, decision log) and Commit 1 (prereg alone) wait for nothing but the id claims. E1 waits for the operator ruling in 1 and carries the re-pins in 2, the labels in 19, the panel records and trailers in 11, the typecheck in 37. Then comes the rehearsal and, under the operator's typed GO, the dev re-run. R1 to R4 wait for task-484's fold (frame, seed-report-v2.mjs, report-page-capture.ts, the landing sample, the props) and, for the phone files, for task-480's fold. The values for the walk exist only after the dev re-run. Name the illustrative fills (46).
22. Cutting in two: not recommended. Two cards would split a pair the operator ruled as one (RR-0656 item 1), and the report half cannot be walked before E1 anyway. One card, two queue rows (MB-113 engine, MF-108 surface), ordered commits as in 20.
23. the lane records, the plan fold and FOLD-CHECK.md come before Commit 0. The plan grounder writes FOLD-CHECK.md once after the last fold. Commit 0 names the Spec 08 section 7 lens set, this grounder and the two seats. The lane directory holds one compliance output per list and GROUNDER.md.
24. the reply ends with STATUS: blocked and one question. The lane is blocked on the ruling in 1. The reply carries that one question. Q2 to Q4 are built with their defaults.
25. C20 is settled: the fitted fields enter the record shape and stay off the ST-6 queryable columns. Doc-16 A-ST6 says the headline set now names the queryable columns of the stored record. RECORD_FIELDS is the permitted field plus every bound catalogue field (project.ts:178), so binding the fitted rows moves RECORD_SHAPE_SHA (project.ts:180) and nothing is added to the queryable list. The plan records this check and the new RECORD_FIELDS length.
26. the clause lists add 10.40.40.10(6) and 10.80.40.10(6). The rows add the RS and RM clause ids, beside 10.10.40.10(2) for R. Test (c) names the clause governing each worked example's zone.
27. the field table gains a permission word row: detached_house/permitted, stored, existing binding unchanged by this card.
28. input_flags carry front_yard_needs_survey and storeys_from_minimum_ceiling. rear_yard_fit_m shows the flag its input front_setback_used_m carries. main_wall_height_fit_m carries storeys_from_minimum_ceiling from its lv() inputs, as height_fit_m does (the parapet input is absent). Test (e) asserts both.
29. each joining task text that contradicts a later ruling is listed and corrected. Commit 0 lists tasks 127, 480, 484, 485 and 487 text against RR-0619, RR-0632 and RR-0652 (f), each with its later ruling. The task-127 "Calculated line is dropped" sentence rests on a cost-panel answer, so the scenario computed_at line must not quietly reverse it.
30. an unevaluated lot routes to the existing lot-view fallback line (fe.42, R+18). The new From above value parts show Not yet available for a lot whose setbacks are not evaluated.
31. R3 names the md: layout, the 44px targets and a 375px case. The two views are one column on a phone and a grid from md:. A 375px case is added to report-page.ui.test.tsx and the phone golden.
32. the main image storeys test is named on task-485. RR-0628 and RR-0619 tie the main image to storeys_fit; the owner is task-485's Files line, not this card.
33. the rulings are committed with decision-log.mjs and rules[] cite register rows. The six rulings go to docs/reports/decisions/2026-12-01-task-486.json, and register rows cite them. FIT-a and FD-1 have no row in 69a (0 hits), so the prereg cites M-ids and R-ids, plus the new 69a row from 7. It does not cite RR-ids.
34. clause 10.20.40.10(4)(B) is dropped from wall_storeys_fit. Nothing reads or validates its 1.4 m set-back.
35. test (b) reads the two settings and not the literal 2.512 (s1_ceiling_min_m plus s1_floor_assembly_m).
36. the exact pin counts are read from the four pin files before Commit 1: switchboard 170 to 173, catalogue 128 to 131, row count 325 to 334, increment3 52 to 55, and determinism read, not guessed.
37. E1 runs npm run typecheck after the generators and names the related-test run for format.ts, project.ts and the other shared lib files at R1 and R3 (pre-commit related run).
38. the plan cites RR-0627 and lists each change the operator will see. RR-0627 ("go with what the engine does today") makes the headline form the main card, so Options 1 and 2 as pitched and flat is the card's split. The list: Option 1 views dark (5), From the side without a drawing (13), rear drawn from the stored 16.0 m (43), size sheet on fitted values (18).
39. R4 names the three error-path cases in report-fields.infra.test.ts: a catalogue_sha-moved row is out of date, a missing row is Not yet available, a corrupt record gives the safe error with no raw message.
40. the rehearsal asserts the end state per lot and the job is safe to re-run. Per lot: the row is present, the sha equal, the value equal. The plan says what a mid-run failure leaves and that a re-run finishes it.
41. the refusal count is recomputed from the stored rows each run (keyed by parcel, type and field), so a re-run cannot double count.
42. a fixture with depth_m absent asserts not_evaluated with the upstream reason, never a negative rear.
43. the mock 13.0 rear was an illustrative sample and the page prints the stored 16.0. The mock's Depth and Rear were swapped (stored depth 13.19 m, rear 16.01 m).
44. refused lots and unbuilt values carry two different customer wordings: the shell's existing not-evaluated wording and its Not yet available wording.
45. a page note says Height includes the parapet, as a content entry with no number in the text (no literal 0.3).
46. the illustrative fills for the new parts are named. applyIllustrative throws on an unfilled cloned value (o4 to o7 from o1, o8 from o3), so the plan lists a fill per role and brief for the new o1 and o2 parts, including the Option 1 Not yet available blocks.
47. a new index branch for rows 128 to 130. layer3-catalogue.logic.test.ts:114 to :123: rows 128 to 130 expect increment '5' and the three fitted types.
48. Building depth and Buildable width stay out of the size sheet. They are not in the page table today. The size sheet shows Depth (depth_fit_m, B9.17) and one Storeys-below-walls row.

Orchestrator note: docs/reports/decisions/2026-12-01-task-486.json (fold 9) is NOT on the Files line: no row of scripts/analysis/rule-lists.json covers docs/reports/decisions/, and the launcher refuses an uncovered path. It joins the same operator question as the storage-gate record (Q1).

### Operator questions after round 1 (each default is built meanwhile)

Q1 (blocks E1 only). Which lists govern docs/reports/storage-gates/? Rule (A) a scripts/analysis/rule-lists.json row, so E1 re-binds only table_version of MB-27L2-G-STOR.json, or (B) a separate prior re-pin commit by a named lane. Default: none. E1 waits; Commit 0, Commit 1 and the report half's design proceed; the lane replies STATUS: blocked.
Q2. Option 1 (pitched) From above and From the side: FD-2 and C7 against RR-0619 and RR-0652 (f). Default built: one Not yet available block per view and Not yet available size rows, no half-drawn picture (5). Alternative: Option 1 reads the flat fitted rows, as the frozen mock did; that amends FD-2 and C7, and the shape is not the pitched house. A pitched fitted form is its own card of 5 to 7 rows after a Spec 78 ruling.
Q3. From the side elevation: a new drawing part kind (fe.46). Default built: value parts only, nothing drawn. If the operator rules the elevation, a follow-on card adds it with the storey count test.
Q4. Size sheet extension (regression#4, ms-1#6): Footprint, Depth, Height and Main wall rows on the Option 2 sheet read the fitted rows, which no ruling names beyond Storeys. Default built: fitted rows on Option 2, Option 1 Not yet available.
Q5. Oracle: approve the seven worked examples (the six plus A0166) as the new oracle lines (an oracle case is a ruling, MCBYLAWS-QUEUE.md:107). Default: approve, after the engine output is pasted (17).

Plan review round 1: 106 folded, 0 task, 2 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-486/GROUNDER-PLAN.md; triage docs/reports/reviews/task-486/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded the storeys agreemen
plan-compliance-agents-s5-1to3#2 HIGH folded C20 is settled: the
plan-compliance-agents-s5-1to3#4 HIGH folded Option 1 shows one N
plan-compliance-agents-s5-1to3#5 HIGH folded the by-law rows and
plan-compliance-agents-s5-1to3#6 MED folded the clause lists add
plan-compliance-agents-s5-1to3#7 MED folded the lane records, th
plan-compliance-agents-s7-s11#1 HIGH folded Option 1 shows one N
plan-compliance-agents-s7-s11#2 HIGH folded the worked examples
plan-compliance-agents-s7-s11#3 HIGH folded the lane records, th
plan-compliance-agents-s7-s11#5 MED folded queue ids MF-108 and
plan-compliance-agents-s7-s11#6 MED folded the reply ends with
plan-compliance-bylaw-133#1 HIGH folded Option 1 shows one N
plan-compliance-bylaw-133#2 HIGH folded the by-law rows and
plan-compliance-bylaw-133#3 HIGH folded the field table gain
plan-compliance-bylaw-133#6 MED folded input_flags carry fr
plan-compliance-bylaw-133#7 MED folded each joining task te
plan-compliance-inc-1#1 HIGH folded the by-law rows and
plan-compliance-inc-1#2 HIGH folded Option 1 shows one N
plan-compliance-inc-1#4 HIGH folded From the side is val
plan-compliance-inc-1#5 MED folded Option 1 shows one N
plan-compliance-inc-1#6 MED folded the size sheet Store
plan-compliance-inc-1#7 MED folded an unevaluated lot r
plan-compliance-mobile-90#1 HIGH folded the by-law rows and
plan-compliance-mobile-90#5 MED folded R3 names the md: lay
plan-compliance-mobile-90#6 MED folded Option 1 shows one N
plan-compliance-mobile-98#2 HIGH folded Option 1 shows one N
plan-compliance-mobile-98#3 MED folded the by-law rows and
plan-compliance-mobile-98#4 MED folded the parapet question
plan-compliance-mobile-98#5 MED folded the size sheet Store
plan-compliance-mobile-98#6 MED folded C20 is settled: the
plan-compliance-mobile-99#1 HIGH folded the by-law rows and
plan-compliance-mobile-99#2 HIGH folded Option 1 shows one N
plan-compliance-mobile-99#4 HIGH folded C20 is settled: the
plan-compliance-mobile-99#5 MED folded the storeys agreemen
plan-compliance-mobile-99#6 MED folded the rear refuse is d
plan-compliance-mobile-99#7 MED folded the main image store
plan-compliance-ms-1#1 HIGH folded Option 1 shows one N
plan-compliance-ms-1#3 HIGH folded the by-law rows and
plan-compliance-ms-1#4 MED folded the by-law rows and
plan-compliance-ms-1#5 MED folded the size sheet Store
plan-compliance-ms-1#6 MED folded the size sheet Store
plan-compliance-ms-1#7 MED folded E1 does not start be
plan-compliance-ms-1#8 MED folded the worked examples
plan-compliance-plan-protocol#1 HIGH folded Option 1 shows one N
plan-compliance-plan-protocol#3 MED folded the size sheet Store
plan-compliance-plan-protocol#4 MED folded the by-law rows and
plan-compliance-plan-protocol#5 MED folded the lane records, th
plan-compliance-step-132#1 HIGH folded the rulings are comm
plan-compliance-step-132#2 HIGH folded the rulings are comm
plan-compliance-step-132#3 HIGH folded the by-law rows and
plan-compliance-step-132#4 MED folded clause 10.20.40.10(4
plan-compliance-step-132#5 MED folded C20 is settled: the
plan-compliance-step-132#6 MED folded test (b) reads the t
plan-compliance-step-132#7 MED folded the exact pin counts
plan-compliance-surface-136#1 HIGH folded the length rule read
plan-compliance-surface-136#2 HIGH folded the by-law rows and
plan-compliance-surface-136#3 HIGH folded From the side is val
plan-compliance-surface-136#4 MED folded From the side is val
plan-engineering-eng-all#1 HIGH folded the Files line addit
plan-engineering-eng-all#2 HIGH folded E1 runs npm run type
plan-engineering-eng-all#3 HIGH folded R3 names the md: lay
plan-engineering-eng-all#4 HIGH folded E1 runs npm run type
plan-engineering-eng-all#5 MED folded R4 names the three e
plan-error-paths#1 HIGH folded the seven row-labels
plan-error-paths#2 HIGH folded the customer record
plan-error-paths#3 HIGH folded the rehearsal assert
plan-error-paths#5 MED folded the refusal count is
plan-error-paths#6 MED folded the rear refuse is d
plan-ux#1 HIGH folded Option 1 shows one N
plan-ux#2 HIGH folded the mock 13.0 rear w
plan-ux#3 HIGH folded the customer record
plan-ux#4 MED folded the length rule read
plan-ux#5 MED folded refused lots and unb
plan-ux#6 MED folded the by-law rows and
integration#1 CRITICAL ruling RR-0662
integration#2 HIGH folded E1 re-pins the row-c
integration#3 HIGH folded E1 re-pins the row-c
integration#4 HIGH folded E1 re-pins the row-c
integration#5 HIGH folded the illustrative fil
integration#6 HIGH folded the Files line addit
integration#7 HIGH folded brief ids reuse B17,
integration#8 HIGH folded both panel records,
integration#9 HIGH folded queue ids MF-108 and
integration#10 HIGH folded the by-law rows and
integration#11 MED folded From the side is val
integration#12 MED folded a new index branch f
integration#13 MED folded E1 re-pins the row-c
reality-check#1 HIGH folded the rear refuse is d
reality-check#2 MED folded the worked examples
reality-check#4 MED folded Option 1 shows one N
reality-check#5 MED folded Building depth and B
reality-check#6 MED folded a page note says Hei
reality-check#7 MED folded the worked examples
regression#1 HIGH folded the Spec 78 note ame
regression#2 HIGH folded the parapet question
regression#3 HIGH folded Option 1 shows one N
regression#4 MED folded the size sheet Store
regression#5 HIGH folded the by-law rows and
regression#6 HIGH ruling RR-0662
regression#7 MED folded the McIncrement reci
regression#8 MED folded the plan cites RR-06
regression#9 MED folded each joining task te
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-01 (M-246, prior text kept; RR-0662 · task-486 · Backlog; operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved")

2026-12-01 taken on the board at lane launch (lane mcreport486, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport486, branch wf2/mcreport486), RR-0240

2026-12-01 Files line gains four paths. (1) docs/reports/storage-gates/MB-27L2-G-STOR.json and docs/reports/decisions/2026-12-01-task-486.json: operator ruling RR-0662 (verbatim "3. approved add rule list"), route A; the rule-list row that covers them is in this lane's Commit 0. (2) scripts/analysis/bylaw/_schema/bylaw-rule-map.json and docs/specs/01-pipeline/133_bylaw_handbook.md: orchestrator decision on basis RR-0570; both are generated from every Spec 69a register row, and the M-520 row makes the pre-commit handbook check stale without them. RR-0663 (operator, verbatim "Absolutely  - approved Recommendation: the fitted house"): the Option 2 size sheet reads the fitted rows.

2026-12-01 commit order corrected after a read-only trace of the McBylaws gates (~/Buildo-scratch/lanes-20261201/mcreport486/GATE-TRACE.md; cite-arms.mjs:56-57 reads the task's newest prereg at the parent; :199-202 refuses an id with no RULED row at the parent; precedents 8f7ef6ba9 and a39f91ae5). Orchestrator decision on basis RR-0570: the Files line gains prereg-MB-113-2.json and prereg-MB-113-3.json (prereg-MB-113-1.json is not edited: M-321). Order: (A) prereg 2 added alone, its rules without the new register row; (0) Commit 0 as staged, its message citing no new register id, trailer McBylaws-Task: MB-113; (B) prereg 3 added alone with increment 1 and the new row in rules; (E1) rows, tests, pins and the loop record in one commit. E1's surface files take this card's own row MF-108. Owed from the operator before E1: a rule-list row for docs/reports/loop-records/ (and docs/reports/red-evidence/ if used), since E1's loop record path has none.

2026-12-01 session 2, Commit 0 (records only; RR-0662 route A): the McBylaws queue row MB-113 (next free MB-114), the rule-list row gate-and-decision-records (scripts/analysis/rule-lists.json; lists none; RR-0662 item 3, operator verbatim "3. approved add rule list"), the Spec 69a register row M-520 (amends Spec 78 FD-6 (a) from four rows to seven; RR-0654 item 1), the Spec 78 dated note, and the regenerated by-law handbook pair (scripts/generate-bylaw-handbook.mjs --write). The lane branch took the board's Files line commit 135e7768b by a plain fast-forward merge (the dirty tree touched no file of that commit).

2026-12-01 session 2, Commit 0 deviation (named): the M-520 row moves the generated rule map scripts/analysis/bylaw/_schema/bylaw-rule-map.json, which is a Layer 1 input (scripts/generate-bylaw-layer2-input.mjs INPUT_DIRS), so the pre-commit check refused Commit 0 with docs/reference/bylaw-layer2-input.json stale. Commit 0 therefore carries one named Layer 2 re-pin, version fields only, as the register batches a39f91ae5 and 8f7ef6ba9 did: bylaw-layer2-input.json table_version 70bcf4259d2d -> 0f21ce2a9d37 (body_sha256 and evaluator_version unchanged); maxbld-amendment-index.json layer2_table_version (generate-amendment-index --write); expected-172.json and expected-4d.json commit and inputs.table_version through coa-scorecard.mjs --pin (totals equal); the G-STOR re-bind of MB-27L2-G-STOR.json table_version only (RR-0662 route A; evaluator_version, P_up and the stop not re-measured). E1 re-pins the same chain again for the catalogue move.

2026-12-01 session 2, correction to the note above: expected-172.json and expected-4d.json are NOT in Commit 0. They are GENERATED outputs to the McBylaws loop gate (scripts/analysis/mcbylaws-loop/loop-oracle.mjs GEN_GLOBS), so staging them requires a loop record (FAIL:X:arm-failed:loop, record_missing); the rule map and the amendment index are METADATA (METADATA_GLOBS) and need none. Their --pin re-pin rides in E1 with the catalogue move. Between Commit 0 and E1 the CoA scorecard lock reads re-pin (the suite runs only on the tip).

2026-12-01 session 2, commit order (named deviation): the prereg prereg-MB-113-1.json (round 223, claimed in ~/Buildo-scratch/ids/round-223) lands alone FIRST, before the records commit. The records commit touches a layer23 path (the generated rule map under scripts/analysis/bylaw/), and arm C of the McBylaws gate reads the task's prereg at the PARENT of such a commit (scripts/analysis/mcbylaws/cite-arms.mjs runBylaws: findPrereg(cwd, parentRev, task), else FAIL:C:no-rules); its first try without the McBylaws-Task trailer was refused FAIL:C:no-task and FAIL:P:no-record. The records commit then carries McBylaws-Task: MB-113 and the panel record docs/reports/panels/MB-113.json.

2026-12-01 session 2: the records commit carries McBylaws-Task: MB-113 and the panel record docs/reports/panels/MB-113.json (arm P, R-KM).

2026-12-01 session 3: commit A (prereg-MB-113-2.json, round 224, rules without the new register row, increment 1) landed at 8b8b20305 with the board's Files-line change and commit-order note (applied from board commit 128ccb44d by git apply). This commit is Commit 0 as staged in session 2; its message cites no new register id (the operator rulings RR-0654 and RR-0662 instead), trailer McBylaws-Task: MB-113, panel record docs/reports/panels/MB-113.json.

2026-12-01 session 3: Commit 0 landed at ece133ee8 (on commit A 8b8b20305). This commit is commit B: prereg-MB-113-3.json (round 224 + 1 = 225, claimed in ~/Buildo-scratch/ids/round-225), prereg 1's content with increment 1 and rules including the new register row, now RULED at this commit's parent; the prereg E1's loop record joins. It carries the task file because the G3 hook (scripts/hooks/check-backlog-task.mjs) requires it for any scripts/ path.

2026-12-01 session 5, commit C (the MF-108 records, before the board merge; orchestrator order of session 5: the board merge was refused FAIL:C:no-mf-task and FAIL:P:no-record and backed out, so the MF-108 records land first). Files line gains two paths, by orchestrator decision on basis RR-0570: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-113-4.json (the MB prereg committed alone directly under E1, round to be claimed) and docs/reports/loop-records/1/round-86.json (the E1 loop record; covered by the new rule-list row loop-and-red-evidence-records, RR-0666 item 2, operator, verbatim: "2. The rule-list row for the loop records folder (docs/reports/loop-records/, and docs/reports/red-evidence/ if used). Still open; recommendation (UNVERIFIED): approve.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414). prereg-MF-108-1.json and docs/reports/panels/MF-108.json were already on the line. Commit C: the MCFRONTEND-QUEUE row MF-108 (next free MF-109 by dated note; MF-105 to MF-107 held by tasks 476 and 484), prereg-MF-108-1.json (round 226; rules FE-05, FE-06, FE-18, FE-24, FE-30; totals copied from prereg-MB-113-3), the panel record MF-108.json, and the rule-list row (validate ok; the generated page rule-lists-by-kind.md is current and does not change). MF-108 and round-226 claimed in ~/Buildo-scratch/ids.
Dated note 2026-12-01 (M-246, prior text kept; RR-0663 · task-486 · Backlog; operator, verbatim: "Absolutely  - approved Recommendation: the fitted house")

Dated note 2026-12-01 (M-246, prior text kept; RR-0666 · task-486 · Backlog; operator, verbatim: "the loop check accepts a pre-registration commit that also holds the card")

2026-12-01 session 6, commit D (after the board merge d3180f35f, RR-0670): prereg-MB-113-4.json, round 227 (claimed in ~/Buildo-scratch/ids/round-227), committed with this task file directly below E1. It is prereg 3's content with a new lead and the new round; prereg 1, 2 and 3 are not edited. Loop round 86 is claimed in ~/Buildo-scratch/ids/round-loop1-86 for E1.

2026-12-01 session 6, E1 (MB-113 rows, red first): new test src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts and fixture src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json (the seven oracle lines of prereg-MB-113-4.json, RR-0662); named re-pins in switchboard (170 -> 173), layer3-catalogue (128 -> 131, rows 128 to 130 increment 5 on the three principal types), increment3-building-type (52 -> 55), determinism (303 -> 312), runner-plan (2 x 325 -> 2 x 334), runtime-loader (25 x 325 -> 25 x 334) and customer-report-compute (325 -> 334). Red proven by a refused commit attempt on the parent 66661f35f (lane dir s6/red.out).

2026-12-01 session 6, E1 green half: the three rows appended to scripts/seeds/bylaw/layer3-catalogue.json at indices 128 to 130 (the wall storeys and main wall rows cite 10.40.40.10(2) and 10.80.40.10(2) beside (6)), the refuse word fitted_main_wall_above_max with its asserted audit count, and the three formula switches after formula:units_fit. Regenerated: docs/reference/bylaw-layer2-input.json and maxbld-amendment-index.json (table_version 0f21ce2a9d37 -> f47300f81559), expected-172.json and expected-4d.json by coa-scorecard --pin (table_version only, totals equal), docs/reports/storage-gates/MB-27L2-G-STOR.json table_version only (RR-0662 route A), seed-report-v2 --write (catalogue-fields.json, report-v2.decl.json), report-schema --write (the three maxbld-report-v2 reference files), the decl fingerprint e94420473d0b7861 -> c9ffa4966c548ff1 in the 104 report fixtures and web_landing.sample.json. report-fields --write moved nothing (field inventory unchanged). seed-report-v2 prints labels owed for the three rows (row-labels.json, the report half). Hash pins re-pinned in layer3-catalogue.logic.test.ts. Every file is on the Files line.

2026-12-01 session 6, E1 first commit attempt refused by the pre-commit related run (1 failed of 101: the main wall refusal test injected the 5 m limit only into the base cells, but the row runs in the flat option run whose cells overlay the base, rows.js cellsOfRun). The test now injects the limit in both; the uncommitted loop record was removed and written again for the same round 86 after re-staging.

Session 7 (2026-12-01): the station on 1b9a52436 failed one test of 30,217: increment2-revisions.logic.test.ts:170 (MB-27 R1-1), whose list of flat_or_shallow_roof rows did not hold the three fitted rows E1 (9d25bbe05) added. The task plan (this file, "All three are form expr, increment 5, design_option {roof_form: flat_or_shallow_roof} and building_type [detached_house, detached_houseplex, house_with_secondary_suite]") and prereg-MB-113-4 ("flat card, three principal types") set that tag, so the rows are right and the pin moves (no catalogue change). The test path joins the Files line (check-task-files names this remedy: "Declare it on the task"). Red evidence: the station suite log lines (lane folder s7/red.out).

Dated note 2026-12-02 (card scope; RR-0691 right-size cards, no phases; RR-0693 a new card only when it replaces part of a running card): the report half of this card moved to the new board card task-491 (McReport card 3b: Options 1 and 2 on the page, LATER, depends on task-486). task-486 now closes on its engine half: the three fitted rows in the catalogue and switchboard, their prereg, worked examples and by-law validation, the generated declaration and reference docs, MB-113. The report half (plan commits R1 to R3, the row labels for rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m, the size sheet Storeys row, fold 19, queue row MF-108) is carried by task-491; acceptance lines 1 and 3 are carried by task-491 and are not claimed by this card's close. The dev re-run of the compute job is the operator's typed GO after a test-stack rehearsal on its own DB card and is not part of this close (RR-0696 item 4).

Session 10 (2026-12-02): round 1 ruled by grounder Linden-Rule-H8 (20 verdicts: 8 confirmed, all LOW or NIT; 12 rejected). Two LOW findings fixed test-only in src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts: out-code-review-p3#2 (a new it at the end of the parapet-lock describe pins the two copies of S in the main_wall_height_fit_m expression equal, both ways) and out-code-review-p5#1 (a new describe at the end of the file asserts upper_storey_depth_fit_m computed on every golden row whose fitted depth is computed, so the setback identity cannot pass on a null). The p5#1 check is its own it at the end of the file, not a line after line 88, so no line the grounder cites (88, 147) moves. Red first through a refused commit attempt on a throwaway copy, then green on the landed commit. No round 2 (test-only fix, RR-0511).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Engine half of McReport card 3 (MB-113) landed: the three fitted rows rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m in the catalogue and switchboard (RR-0654 items 1 and 2), prereg MB-113-4 with the seven worked examples (RR-0662), the generated declaration and reference docs, red then green through the real hooks; station PASS e80a92c76. The report half, AC 1 and AC 3 are carried by task-491 (dated note 2026-12-02; RR-0691, RR-0693); the dev re-run of the compute job is its own DB card (RR-0696 item 4).

Review round 1: 2 fixed, 0 task, 0 ruling, 6 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcreport486/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcreport486/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
