---
id: TASK-265
title: >-
  ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run
  the...
status: BUILT
assignee:
  - '@lane-BL-MCSTOR265'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-29T15:45:00Z'
due_date: '2026-11-26'
labels:
  - L
  - plan:ST.P1
  - unverified
  - missing-ref
milestone: m-13
dependencies:
  - TASK-82
  - TASK-259
  - TASK-266
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#L/ST.P1
  - docs/reports/reviews/task-265/GROUNDER-PLAN.md
  - docs/reports/reviews/task-265/TRIAGE-PLAN.md
  - docs/reports/reviews/task-265/seat-integration-1.md
  - docs/reports/reviews/task-265/seat-reality-check-1.md
  - docs/reports/reviews/task-265/seat-regression-1.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-L backlog/docs/increments/doc-14 -
    Increment-L-requirements.md
  - compliance:ms-L backlog/milestones/m-13 - launch-gate-[l].md
  - docs/reports/lanes/2026-11-29/BL-MCSTOR265/REPORT.md
  - docs/reports/lanes/2026-11-29/BL-MCSTOR265/GROUNDER.md
  - docs/reports/lanes/2026-11-29/BL-MCSTOR265/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-14 - Increment-L-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 14019
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run the pure core for every option in scope (main page values and See details values, metric numbers and codes; the price is ST.C1), write ONE record per (parcel, option) (unique key (parcel, option); the stamp is a column and a recompute replaces the row; metric numbers and codes only, no price) with its stamp (Layer 2 table_version, evaluator_version, settings sha) to the record table; called at the search pick (LOAD.1), on track (LS.4) and on owner input (6c.6 stores the owner rows in the 309 form for that lot until this task lands, then is rewired here); red first: first open writes a record, second open reads it with no compute; the migration id is claimed in the ID ledger (~/Buildo-scratch/ids) at the build pass, not named here

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days (no source figure; L.6 loses the fill script, about 0.5 day, to pay for part of it); proven on the test stack, run on dev only after L.5b, ships at push 12

Plan text at the snapshot: PLANNED
landingPush: push 12 with MB-38 (L.11)
slicePart: producer
who (plan text): lane (MB-38 build, McBylaws lane R / McFrontend producer MB-93)
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-48-4.json, docs/reports/panels/MF-48.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-38-1.json, docs/reports/panels/MB-38.json, migrations/, src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/tracked.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/settings-sha.ts, src/app/api/parcels/lookup/route.ts, src/app/api/parcels/tracked/route.ts, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, supabase/tests/rls_class_b.test.sql, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/reports/policy/policy-config.json, scripts/analysis/proof-slices.json, src/tests/report-record.logic.test.ts, src/tests/db/parcel-report-records.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/policy-checks-chk5.logic.test.ts, src/tests/proof-slice.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md, src/tests/report-record.infra.test.ts, src/tests/factories.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/app/api/parcels/lot-size/route.ts, src/tests/parcels-lot-size-route.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lot_size_entry.descriptor.json, docs/reports/panels/task-265.json, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [x] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [x] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
PLAN-265-v2 (planner Cairn-Plan-265b, 2026-11-28)

Card: task-265, ST.P1, store on first open (the MB-38 record writer). Read at /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, head 14015a6ba; tips read: origin/wf1/mb-rulings 67089ff4b, wf2/mcapp269 2c0d6d3c0, wf2/mcweb466 d51a29508. The plan grounder re-read at board head df10623a1, wf2/mcapp269 b8ee5c8d3, wf2/mcweb466 703ffaecc (each a merge of board that adds only the step-scorecards row of rule-lists.json) and wf2/mcweb468 43d1a4efd. Read only: no file written, no test, hook, generator, migration or model call run, no database connection. MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. DP = ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md.

Changed from v1
- The record-table question is ruled: RR-0555 (MD:2869-2872), operator verbatim "A": this card creates the empty record table now, by one migration rehearsed on the test stack, then his typed GO on dev; task-259 (L.6) keeps the shadow check and the gates. RR-0544 (MD:2812) had given no letter and was only read as A; RR-0555 closes that point. RR-0555 does not rule the record size, the growth ceiling or which fields are stored: the fields are settled below by the design-fit rule (section 7), the ceiling stays the operator's open point (doc-16 line 138, section 10).
- "Not built already" is now proven at all three tips, with what exists beside it (section 2).
- No migration, round, S- or ledger number is named anywhere. v1's "migration 336" is wrong today: 335 is task-269's and 336 is task-466's (both claimed in ~/Buildo-scratch/ids). This plan says "the next free migration, claimed at build".
- The scope line is rebuilt (below): migration as the `migrations/` prefix (the task-466 form), generated files per D-85, D-86, D-91, D-92, and four paths v1 missed (proof-slices.json, the two F17 descriptors that name the old source, census/mobile-product.json).
- Dropped from v1's line: the three other files under src/lib/db/generated (the precedent bd4cfbad8 moved schema.ts and relations.ts only), scripts/analysis/src-sql-ledger.mjs (the writer's statements are all static, by a build rule below), policy-ledger.json (no escape row is needed).
- v1 facts now wrong, corrected: the ledger state; "no table named user_tracked_lots exists" (it exists on wf2/mcapp269 and is applied on dev, RR-0547 "3. done"); "PLAN-269-v6 is not written" (it is built); the resolver letter (the card's milestone m-13 is "Launch gate [L]", so the launch resolves with L, not 1-2).
- Corrected by the grounder: the 29 scorecard report paths DO resolve at the board head. scripts/analysis/rule-lists.json:186 holds the row step-scorecards (glob docs/reports/*-assessment.md, list eng-all, added by task-475, RR-0552), and resolveTask run in memory on the new Files line gives unmatched []. They are on the Files line now (they are regenerated at build under D-91); no planned lane waits on a rule-lists change.
- The DB job's checks are listed (section 7). Two existing cards overlap it: task-273 (L.5a) and task-274 (L.5b).

Headline: nothing of this card is built. It can be built and proven on the test stack once tasks 269 and 466 have folded. It adds one new empty table, ruled by RR-0555. Its stored fields, its order against the meter and its three call sites are settled below by existing rules; the growth ceiling is the operator's open point (doc-16 line 138) and is named in section 10.

### 1. Rules quoted

- MD:704 (ruling 2026-11-18): "computed when the lot is first opened from the search page (behind the 35 s loading screen), tracked, or given an owner input, and are then stored with their stamp (Layer 2 table_version, evaluator_version, settings sha) for that user and others; a record whose stamp differs from the current one is never served and is recomputed; no record for lots nobody opened; no all-lot headline fill."
- MD:2801-2806 (RR-0543): operator "yes". "task-265 is planned now, to land close behind task-269. An order choice only; nothing new is approved by it."
- MD:2808-2813 (RR-0544): operator, verbatim: "2 a - sotre on first open - just ensure this hasnt bee n built already". RR-0544 gave no letter (MD:2812 "OPEN"). RR-0555 (MD:2869-2872), operator verbatim "A": the record table is created empty by this card now, one migration rehearsed on the test stack, then his typed GO on dev; task-259 keeps the shadow check and the gates; the record size, the ceiling and the stored fields are not ruled by that letter.
- MD:1063 (RR-0271): "ST.P1 at push 12 keeps the record write, read-before-compute and the stamp"; LOAD.1 carries the compute half.
- MD:1400 (C2 ruled a): "a failed compute shows the error screen with Try again and is not counted."
- MD:1404 (D1 ruled c): the freshness compare of settings sha and evaluator version "moves with the storage record write (ST.P1)". task-380 waits on it.
- MD:738: "PRG-1 a (purge after 90 days unopened) · TRK-1 a (background refresh of tracked lots when the stamp moves)".
- MD:720: owner rows "use the same store as everyone (one path, no exception path)".
- MD:2534 (RR-0485 item 5): "the loading animation always runs, except for a tracked or stored lot or one opened before."
- MD:641 (the design-fit rule): "every stored row/task maps to a designed report or search element or a supporting function; every designed number bound, served, populated".
- backlog/docs/doc-16 - McStorage-policy-v2.md: P2 (triggers first open, track, owner input, one path), P3, P4, P5, P6 ("ONE record per (parcel, option) ... a recompute replaces the row"), P7 ("METRIC numbers and codes only ... the trace and the per-field long form are NOT stored"), P8 (cohorts keep the long form), P9 (no price in the record); section 4 "Fields" ("The exact column list is the generated report-field inventory ... not this policy"), "Tracked Lots" ("the list route and row bind the stored record"), "Stale-stamp guard" (test it red first); ST-8 no lz4.
- .cursor/MCBYLAWS-QUEUE.md:753 (A-MB38): "MB-38 builds the record table and the producer, with no all-lot fill and no all-lot recapture job"; "no record is written to the record table for a sample lot".
- docs/reports/policy/policy-config.json: chk5_tables is empty; "Add the entry when that table's migration is claimed, with verified:true and a verified_source read from the schema"; chk5_replaced_tables holds `parcel_maxbld_scenarios`.
- scripts/analysis/policy-checks/chk5-mcstorage.mjs:5-8: once a table is named, a write outside its producers fails, a reader must name every stamp column and read-guard name, and a test titled "stale" must name the table.
- DP D-85 (generated "consumers:" lines), D-86 (the migration revokes anon and authenticated: "the Supabase image grants both roles rights on every new public table by default"), D-91 (scorecard reports refreshed after a new migration), D-92 (the dated "uncatalogued until the recapture" pin).
- docs/specs/00-architecture/08_agents.md:528 (red first, real hooks), :533 (rehearse every DB job on the test stack before the GO), :534 (ids claimed by mkdir). ~/Buildo-scratch/ids/README.md: "Claim = atomic mkdir, before you use the number anywhere".
- docs/specs/00-architecture/114_rls_policy_catalog.md:53: "everything else is Class B by default".
- src/app/api/parcels/lookup/route.ts:13-24 (RR-0278): the meter counts only a hit whose response carries `page`. src/lib/parcels/lookup-flow.ts:7-9 (RR-0331): the meter stays in the route.
- Spec 126 section 11b.3 (126:965; the rows mobile_parcel_detail, REPORT, and A5 and W7, Tracked Lots, 126:1061 and 126:1076) and section 11b.7 (126:1036): this card changes descriptor data stories and limitation text only, no page, route or rule, so no amendment of 11b.7 applies; the pointer rule fe.53 (HB:190) is met by this citation, repeated in the descriptor dated note.

### 2. Facts found

Not built already (the operator's check), at all three tips:
- `git grep` over src, scripts, migrations, mobile, supabase for parcel_report_records, report_records, ensureLotRecord, report-record, reportRecord, LotRecord, storeOnFirstOpen, store_on_first_open: 0 files at each tip. No branch of the 60 newest carries any of the names. `git log --all -S parcel_report_records`: nothing. `git log --all --grep task-265`: nothing.
- The code says so itself: src/lib/parcels/report-compute.ts:9 "Nothing is written (the record write is ST.P1, task-265)"; src/lib/parcels/lookup-flow.ts:9 "writes nothing"; scripts/analysis/proof-slices.json:19 lists "storage-probes" as not built, blocked by task-265.
- The newest migration files: 334 on origin, 335_user_tracked_lots.sql on wf2/mcapp269, 336_maxbld_plan_display_prices.sql on wf2/mcweb466. None creates a record table.
- CHK.5 still prints WAITS: chk5_tables is `[]` at all tips.

What exists beside it:
- `parcel_maxbld_scenarios` (migration 309): the cohort long form, key (parcel_id integer, building_type, field_id), with trace. Written by the pipeline step only. It is on the replaced list, so it cannot be the record table. It is what the customer read uses today (read-stored.ts ROWS_SQL).
- `parcel_user_inputs` (migrations 305, 324): the owner's lot-size entry. Not a report record.
- `user_tracked_lots` (migration 335, wf2/mcapp269, applied on dev): one row per (user, lot); parcel_id is VARCHAR referencing parcels(parcel_id); it stores no size. Saving a lot does not rely on a stored record: the POST inserts the row and nothing else. Its header says so: src/lib/parcels/tracked.ts:19 "The add function is the call point task-265 (ST.P1, trigger 2) fills with the record write; nothing is written there now."
- The Tracked Lots list does rely on a stored result for its size: listTrackedLots calls readStoredPage and pageForVerdict, and shows a size only when the live switch is on, the lot is counted in the caller's current report window, and the stored record is current. Task-269's plan (card, "When task-265 lands"): "If task-265 reads its records through a new function, the one call in `tracked.ts` is the line it rewires."
- Text that names this card and goes stale when it lands: scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json:327 ("Until task-265 stores records ...") and its copy in scripts/surfaces/_schema/census/mobile-product.json:9795; contract_parcels_tracked.descriptor.json names parcel_maxbld_scenarios as the size source (lines 6 and 70).

Other facts (v1's, re-read at the tips unless marked):
- The switch is off in committed code: src/lib/surfaces/maxbld-web.ts:19 `MAXBLD_WEB_LIVE: boolean = false`. Both producers return null first (report-page.ts:57, report-compute.ts:75). No store can happen in committed code until LS.12 (task-287) or a phone walk on the local switch-on copy.
- The flow reads first (lookup-flow.ts:123) and computes on a miss (:127).
- Freshness today compares Layer 2 table_version, catalogue sha and switchboard sha only (project.ts:185-187). It does not compare evaluator_version or settings sha.
- The core stamps each row with settings_sha, layer2_table_version, catalogue_sha, switchboard_sha, content_sha (core file lines 148-167). The settings sha is the sha of the catalogue settings' values from the database config (core file line 618), so the current value needs a config read. The lot's stamp row carries evaluator_version.
- Design fit, measured by the grounder at df10623a1: the catalogue has 128 field rows over 12 building types (rows per type: detached_house 52, detached_houseplex 61, house_with_secondary_suite 52, the three garden-suite types 46 each, renovation_addition 10, renovation_expand 3, renovation_interior 8, the three basement types 2 each); its one permitted row names 3 types only (detached_house, detached_houseplex, house_with_secondary_suite); the garden-suite types take their permission from the base type (split.js:216). report-v2.decl.json declares the same 128 fields as status planned (128 of 128), but it is generated from the catalogue (seed-report-v2.mjs:114) and PROTOCOL.md:25 says it "is not evidence of design", so the equal sets prove nothing about design fit. The page table (report-page.json) binds 11 catalogue fields (permitted, gfa_pitched_m2, gfa_flat_m2, gfa_max_m2, storeys_max, footprint_max_m2, units_max, unit_area_m2, unit_count, houseplex_bedrooms, units_flat) on 2 building types in 3 option sections (o1 and o2 on detached_house, o3 on detached_houseplex); the projection already keeps only permitted and those bound fields (project.ts:272). The page table's own comment names the v21 mock (report-page.json:2); the approved report is the Daylight B mock (req-rulings CHANGES.md:7), which supersedes v21 for colour, summary, gallery, lot views and See details sheets, and no surface schema carries the string Daylight. The record serves the committed page table (the one projection reads); the Daylight B additions not yet bound there (the FSI cap line, more lot rows) become stored fields when their binding lands.
- Order of the meter, re-read: src/app/api/parcels/lookup/route.ts runs runLookupFlow at :109 and openReport only at :124, after it; limit_reached and not_entitled are known only then. A write inside the flow would store a record for a refused open; section 4 step 6 puts the write after the meter.
- Gated lots: freshnessOf returns gated before any row check (project.ts:176-178) and pageForVerdict serves such a lot from its stamp; a gated lot needs no record.
- Migration rule: validate-migration.js:12-16 requires the DOWN block to be comments only (migrate.js runs the whole file as one batch); the drop of an applied table lives in the DB job's hash-pinned r-restore block, as card 3's DB job does.
- Stamp: seedShas returns three hashes (catalogue.js:145-151) while CURRENT_SEED_SHAS holds two (seed-shas.ts:26); the core hashes building_types_sha into every row's content_sha (the core file, line 166).
- Owner input today: POST /api/parcels/lot-size (MF-19) inserts one parcel_user_inputs row and recomputes nothing; lotSizePageFlags takes resultsInputStamp, null until the one-lot re-evaluation row (lot-size-entry.ts:253); the route is closed while its switch is off.
- Hosting: cloudbuild.yaml, Cloud Run, 1 CPU, 512 Mi, min 1 max 10 instances. No maxDuration on the parcels routes. The pool sets no statement_timeout.
- The phone's fast read (fast=1) returns the stored page and never computes (mobile/src/hooks/useParcelLookup.ts:149-163).
- Locks that will move (line numbers at wf2/mcapp269): customer-report-compute test :236 (no write verb), :250 (the flow is the only importer of the compute); customer-report-read test T3 :185, T7 :307, T9 :387, T10 :401; src-sql-ledger test :377 (the uncatalogued list); policy-checks-chk5 test :144-147 (the committed tree prints WAITS); proof-slice test :46 (a DONE blocker means the row must flip).
- Gate facts: a commit touching scripts/surfaces/** needs `McFrontend-Task: MF-n`, the row's newest prereg in the parent tree and docs/reports/panels/MF-n.json (cite-arms.mjs:8-12, panel.mjs:11-14). An added migration needs a queue line naming its number (mcbylaws-queue-check.mjs:285-323). src/lib/parcels, src/lib/report-projection and migrations are in neither gate list.
- Carried from v1, not re-run (no database was reached; non-binding; the rehearsal measures them): 730 MB on the test stack, 397,268 ungated stamped lots with no stored rows, the 10.9 s median, 38.7 KB a type. Confirmed by the grounder from committed files: 624,325 long-form rows on 1,921 lots, 325 a lot (docs/reports/golden/compute_maxbld_scenarios/recapture.json); compute 3.9 to 15.9 s a lot and 33.6 s at worst (docs/reports/lanes/2026-11-19/BL-LOAD1B/REPORT.md:8). The 218 MiB room is doc-16's ESTIMATE (217 to 218 MiB under the provisional 1,650 line, doc-16 line 97).

### 3. Dependencies

| Dependency | Delivers | Blocks build and test-stack proof? | Blocks dev run or push? |
|---|---|---|---|
| task-269 (RUNNING, wf2/mcapp269, not folded) | tracked.ts, the track route, migration 335 | Yes: the build branch is cut from a tip that holds it | No |
| task-466 (wf2/mcweb466, not folded) | migration 336 | Yes for order only: this card's migration must be numbered after both | No |
| task-82 (5.11 split speed-up), LATER | faster first open | No. The store works at 11-34 s as today | No. Only the wait length |
| task-259 (L.6), WAITS | shadow classifier, gates, and in its title "the record table (created empty, no fill)" | No. The table moves into this card (RR-0555, A). Task-259 needs a dated note saying so, and its dependency on this card's table is removed | The shadow still gates customers; the switch stays off |
| task-266 (LOAD.1), BUILT | the compute | No | No |
| task-258 (L.5 field classing), WAITS | which values become queryable columns | No, with the record shape below | A later column change is its own migration and GO |
| task-273 (L.5a), task-274 (L.5b) | the record-table rehearsal (500 records sized against ST-3) and the operator's typed dev GO of the record-table migration | They are this card's rehearsal and dev GO: this card builds the migration, the writer and the DB job; the card's own rehearsal on the test stack (REHEARSAL.pass) comes first; task-273 then measures the 500-record size; task-274 is the typed GO. RR-0555 ("now") supersedes the Nov 19 chain in which task-274 waits on 273, 258, 259 and 272; each of 273 and 274 gets a dated note naming this card | The dev GO is task-274 (L.5b), typed after this card's rehearsal passes. The card's "run on dev only after L.5b" is kept: no record is written on dev before that GO, and the live switch (LS.12) stays off until task-285 (which waits on tasks 274 and 277) |
| task-97 (6c.6), WAITS on 6.43, nothing of it built | owner inputs and the one-lot re-evaluation | No | Trigger 3 is called here from the existing lot-size entry route (section 4 step 6); 6c.6 adds its own calls to the same function later |
| task-272 (ST.P2) and task-380 (FIX.FRESH, D1), LATER | the stamp check on read; the settings sha and evaluator compare | No. This card builds the core of both (section 9, MD:1404 "moves with the storage record write (ST.P1)"); each gets a dated note that the compare lands here and keeps only its remaining scope (ST.P2: the CO.6 rows, the Layer 2 night case, the latency proof) | No |

### 4. The change, in build order

0. At build, claim by mkdir under ~/Buildo-scratch/ids: the next free migration, and the next free round for each pre-registration. Two first commits, each holding exactly one pre-registration file and its own panel record and nothing else (the form card 8 uses, task-468 plan: the prereg and the panel record in one commit): the MB-38 one (with docs/reports/panels/MB-38.json), then the MF-48 one (with docs/reports/panels/MF-48.json). rules[] of prereg-MB-38-1: MD:704, doc-16 P2, P3, P4, P6, P7, P9, A-MB38 (no sample-lot record, no fill), D-86. Expected moves: the tests R1 to R8 red then green, the CHK.5 line from WAITS to enforced, the proof-slices storage-probes row and the CHK.5 row flipped, the lookup and Tracked Lots pins moved. rules[] of prereg-MF-48-4: fe.38, fe.39, fe.53 and the Spec 135 rows the descriptor text edits cite, fixed at build; expected move: three contract descriptors' data stories and the Tracked Lots limitation text change; the eight mobile_tracked_lots props goldens and their mobile copy are re-captured, because each fingerprints that surface descriptor, and no other surface golden moves. Execution provider: claude (the card touches a migration, CLAUDE.md rule 11); no engine brief is written, so write_scope (Spec 08:144) does not apply; the Files line is the scope.
1. Red tests (section 5).
2. The next free migration, claimed at build: table parcel_report_records. 13 columns: parcel_pk INTEGER NOT NULL, FK parcels(id) ON DELETE CASCADE (the long form's key, migration 309, which calls it parcel_id; this table holds parcels.id, so it takes the name parcel_pk of Spec 128 R-04 and fe.52, never the overloaded parcel_id); option_key TEXT NOT NULL (the engine building type; only the two types the page draws today, detached_house and detached_houseplex; the page's pitched and flat options are two fields of one type); six stamp columns, TEXT NOT NULL, kept as hex text as migrations 309 and 335 keep theirs (the Layer 2 bytea move, migration 295, is for a table of 440,093 lot rows; here six hashes are about 400 B a lot): layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha, switchboard_sha, building_types_sha (the card names three; the other three are the freshness inputs the core already hashes into every row, so the stale rule MD:704 states is complete); shape_sha TEXT NOT NULL (the sha of the stored field set, taken from the page table, so a later widening of the stored set is never served from a narrower record); input_stamp TIMESTAMPTZ NULL (the entered_at of the owner lot-size entry the numbers used, NULL when none; the read compares it with the lot's active entry, lotSizePageFlags, lot-size-entry.ts:253, so an entry made before 6c.6 lands is never served stale and no second migration is needed for owner input); fields JSONB NOT NULL (one entry per stored field of the option: id, increment, status, value, unit, reason, flags, switches; no trace, no per-entry content_sha, because no projection reads it, project.ts:37); content_sha TEXT NOT NULL (the core's exported contentSha over the option's entries, the same canonical form); computed_at TIMESTAMPTZ NOT NULL DEFAULT now(). There is no status or reason column: the option's permitted entry inside fields is the one source (it exists for exactly the types stored, and the page hides a not-permitted option, HIDDEN_STATES, project.ts:140). PRIMARY KEY (parcel_pk, option_key); no other index (the key serves the read by lot and the cascade). ENABLE ROW LEVEL SECURITY, no policy. REVOKE ALL ON parcel_report_records FROM anon, authenticated; (D-86). No lz4. DOWN is comments only, as validate-migration.js:12-16 requires (the drop is the DB job's r-restore block). The migration passes npm run sql:lint (package.json:36) and scripts/validate-migration.js (run by the pre-commit, scripts/hooks/validate-migrations.sh). Written, not applied by the lane.
3. Writer, new src/lib/parcels/report-record.ts, three exports. readOrComputeLot(parcelRef): switch off: null before any read; read the current settings sha, then the record (static statements); a current record is served; otherwise the compute runs outside any transaction and its rows and stamp come back as a pending write, written nowhere. writeLotRecord(pending): ONE transaction per lot, opened after the compute: pg_advisory_xact_lock(k1, k2) in the two-key form the step uses (scripts/lib/step/index.js:5324; k1 a named constant for this table, k2 the parcel id, so no other locker shares the key), then one upsert per stored option in key order, ON CONFLICT (parcel_pk, option_key) DO UPDATE ... WHERE the stored computed_at is not newer than this compute's start AND content_sha or any stamp column IS DISTINCT FROM the new values: a recompute whose stamp differs replaces the row (the card's words), two equal writes change nothing (P6), and a compute begun before a Layer 2 night cannot overwrite a newer record. No row is deleted: a type the compute did not return keeps its row, which the stamp check refuses if it is stale (ST.P4 purges). The transaction sets transaction-local lock_timeout and statement_timeout from the one existing setting that bounds the meter transaction (parcel_tool_meter_statement_timeout_ms, entitlements/index.ts:509 and :595; no new setting). ensureLotRecord(parcelRef, trigger) is readOrComputeLot then writeLotRecord, for the two callers that are not the lookup route (track and owner input). Only the fields the page table binds, plus permitted, are stored, for the types the compute returned among the two the page draws; an entry is stored only when the core returned it (a switched-off row yields none, fe.30); each entry's status is the core's own word, and an entry whose status the presentation table does not know is not shown as a number (R1). A gated lot is served from its stamp: no compute, no write (as pageForVerdict does today); a lot with no stamp, a held lot, the q form and the fast read compute nothing and write nothing. A failed settings read is fail closed: the record is not current, the open answers 500 with Try again, nothing stored, nothing counted (MD:1400). Build rule: every statement is static text, so the SQL ledger's closed set of interpolated files does not grow.
4. Compute: report-compute.ts exposes its rows and stamp once; it keeps no write verb.
5. Read: read-stored.ts gains the record read (one static statement that names every stamp column) and hands the rows to the same projection. The customer producer (report-page.ts) and the Tracked Lots list (tracked.ts, the one call) read the record table only. The admin preview keeps the long form (P8). Freshness gains evaluator_version, settings sha, building_types_sha (seedShas returns it, catalogue.js:145-151; CURRENT_SEED_SHAS holds only two, seed-shas.ts:26), shape_sha and input_stamp; the admin preview and the cohort keep the long form through the same projection function (P8, doc-16:37: cohorts keep the 309 long form; one projection, two named reads, never one read function with a table switch); the current settings sha comes from a new `src/lib/report-projection/settings-sha.ts` (the step's config reader plus the catalogue's own settingVals and sha256; parity-locked against the core).
6. Wiring, in this order: lookup-flow.ts calls readOrComputeLot in place of its two calls (the held, q-form and fast guards stay in front of it; the fast read stays read-only and answers the checked view for a stale record, never a stale page) and returns the pending write and a record outcome field through LookupFlowResult; the flow still writes nothing and imports no logger (consumer-parcel-lookup.infra.test.ts:37-39 holds). The route (src/app/api/parcels/lookup/route.ts) calls writeLotRecord only AFTER the meter answers counted, already_counted or unmetered, and never on limit_reached, not_entitled, semi_pending, not_evaluated or not_produced: a refused open stores nothing, as today it persists nothing, and the stored lots stay bounded by the meter's allowance (RR-0278: only a produced report counts). Trigger 2 (track): tracked.ts addTrackedLot inserts the row, then calls ensureLotRecord only for a lot already counted in the caller's current report window (readCountedParcelRefs, the list's own test); any other lot is inserted and nothing is computed or stored, the record is made at the user's next counted open; so the track POST cannot be looped over lot ids to force records or compute. Trigger 3 (owner input): the existing owner lot-size entry (POST /api/parcels/lot-size, MF-19, closed while its switch is off) calls ensureLotRecord after its insert commits; a failed store is logged and the POST still answers; an entry is also never served stale, because input_stamp is compared on read; task-97 (6c.6) later calls the same function for its own owner rows. A failed store after a good compute is logged and the page is still served and counted (a report was produced); the next open recomputes; it is not a 500.
7. Name the table in policy-config.json: chk5_tables entry with producers `src/lib/parcels/report-record.ts`, the five stamp columns, a read guard name present in read-stored.ts, verified true, verified_source the claimed migration file (the schema source that exists before the dev GO; re-pointed to src/lib/db/generated/schema.ts at step 9). The config note says the producers must include the step, the TRK-1 a background refresh and the PRG-1 a purge: those writers do not exist yet and the step does not write this table; each of TRK-1 a and PRG-1 a joins the producers list in its own card, and a dated note in policy-config.json says so. No policy-ledger row is needed: chk5-producer fires only for a write outside the named producers (chk5-mcstorage.mjs:5-6) and the request-path writer is named by MD:704 and RR-0555. Flip the proof-slices.json rows this changes: the chk5-mcstorage row no longer waits, and storage-probes (blocked only by task-265) flips when the card is DONE; screenshots-25-lots and elements-number-or-word also list task-123 and stay notbuilt.
8. Generated and follow-on files, each by its own tool: SQL ledger; the dated "uncatalogued until the recapture" pin (D-92); consumer registry and the four pipeline specs' consumers lines if a new file's SQL reads a parcels column (D-85); rls_class_b lines; the three contract descriptors' data stories and the Tracked Lots limitation text (the lookup descriptor's writes list gains parcel_report_records, written by the route after the meter, archetype QUERY kept with the second write table named; a dated Spec 100 note replaces its lines :23 and :141, read-only and NO Layer-3 store; the client's lookup retries each recompute, accepted; the owner lot-size entry descriptor names the record call), then the census and the two 127 reports; then the eight mobile_tracked_lots props goldens (src/tests/fixtures/surfaces/mobile_tracked_lots/, each fingerprints the surface descriptor's sha, so the limitation text edit makes them stale) by scripts/surfaces/tracked-golden-capture.ts --write, then scripts/surfaces/emit-mobile-surfaces.mjs --write for the mobile copy, then both --check runs; the system map; the 29 scorecard reports, now on the Files line (D-91: the migrations count on the fold tip plus one; the integration seat read 317 on both branches, so the first to fold writes 317, the second refreshes to 318 and this card writes 319, re-read at build); Spec 114 dated note (Class B row), Spec 100 and Spec 126 notes; the MB-38 row's dated note naming the migration (the gate's id check) and the MF-48 note; both pre-registration panel records; and the OUTPUT panel record docs/reports/panels/task-265.json (R-KM, .cursor/MCBYLAWS-QUEUE.md:116), committed with the work after the tests are green, on the Files line. Dated notes owed through the backlog CLI at plan-prep, each saying that the record table, the writer and the stamp check move into task-265 (RR-0555): tasks 259, 272, 273, 274, 380 and the MB-38 queue row; task-259 leaves this card's dependencies with that note.
9. After the dev GO: schema.ts and relations.ts hand-followed from the dev introspect the operator runs (precedent bd4cfbad8), then npm run typecheck (the hand-followed generated files, Standard 8.2), then the surface registry regenerated from it.

### 5. Tests first

- R1 src/tests/report-record.infra.test.ts (the statement, transaction and error-path cases; scripted pool, switch mocked on) and src/tests/report-record.logic.test.ts (the pure stamp compare and the switch-off case); fixture rows come from a typed makeReportRecordRow in src/tests/factories.ts (Standard 5.1). Red for the right reason: each file is first run against a stub of the module (and R2 against a stub table of the wrong shape) that exists and does nothing, so the red lands on the designed assertion (first open: exactly one upsert per stored option and one compute; second open: zero compute), not on a missing file.
  - first open, no record: one compute, one transaction, one upsert per option.
  - second open: zero compute, the core never imported.
  - stale: each of the eight stamp parts (the six stamp columns, shape_sha and input_stamp) older, one at a time: never served, recomputed, row replaced. Titled "stale", names the table.
  - compute throws: no write statement issued.
  - compute miss (null): nothing written.
  - write throws after a good compute: the page is served and counted, one logError with stage record_write and the parcel id only (never the ref or the address), record outcome failed, the next open recomputes.
  - settings read throws: the record is not served, 500 with Try again, nothing stored, nothing counted.
  - gated lot: served from its stamp, no compute, no write; held lot, q form and fast=1: no compute, no write; a stale record on the fast read answers the checked view.
  - an entry whose status the presentation table does not know is not shown as a number.
  - older compute against a newer stored row: the row is kept; two simultaneous writes leave one row per option; a lock wait past lock_timeout stores nothing.
  - switch off: null, no query.
  - same rows twice: the second write changes nothing.
  - source pins: every statement is static; no meter, entitlement or auth import.
- R2 src/tests/db/parcel-report-records.db.test.ts (test stack, every write inside BEGIN ... ROLLBACK; the task-269 T1 form). Red on a stub table of the wrong shape, one defect planted per lock (a missing column, a policy that must not exist, a standing grant to authenticated), then on the designed assertions: the exact 13-column list with types, nullability and defaults; the key; the one foreign key and its cascade; RLS on, zero policies, no standing grant to anon or authenticated, and with a transient grant authenticated reads zero rows; two simultaneous writes leave one row per option; an older compute loses to a newer row; a type the compute did not return keeps its row.
- R3 customer-report-read: T3 gains the evaluator and settings cases; T7 "a stale lot computes and stores"; T9 parity reworded (same rows, same page, record against long form); T10 importers (report-record.ts joins; the flow file's import moves); src/tests/parcels-lookup-page.logic.test.ts (the import-line pin at :195 is rewritten for readOrComputeLot; its mock and call pins at :90, :100, :106, :112 move to the new read) and src/tests/parcel-lookup-gate.infra.test.ts (its mocks of report-page and report-compute at :59-64 and its 35 references move; its meter and held-lot cases keep proving what they prove).
- R4 customer-report-compute: the C6 importer pin moves to report-record.ts; C2 parity stays; "contains no write verb" stays true for the compute file.
- R5 parcel-tool-meter and the route tests (parcel-routes.security.test.ts and the two above): a stored page counts once per lot per month as today (the dedup is usage_events by user and parcel_ref in the report window, entitlements/index.ts:597-610, never the record row); a store alone calls no meter; the lookup route stays the only importer of openReport; an over-limit lookup stores nothing; not_entitled, semi_pending, not_evaluated and not_produced store nothing; counted, already_counted and unmetered store once; a forced compute failure answers 500 with a body that does not carry the thrown message and logError is called (Standard 2.1); the route's log carries the record outcome.
- R6 parcels-tracked: POST on a counted lot with a current record computes nothing; POST on a counted lot with none stores one; POST on a lot not counted in the caller's window inserts the row and computes and stores nothing; a failed store still answers the POST; the meter is untouched; the list's fixture seeds a record row through makeReportRecordRow, not long-form rows; a lot with only long-form rows reads Not yet evaluated (the approved empty size slot; card 3's own state, no new phone state). R8 parcels-lot-size-route (src/tests/parcels-lot-size-route.infra.test.ts): after the insert commits the route calls ensureLotRecord once with trigger owner_input; a failed store still answers the POST; the closed switch calls nothing.
- R7 pins that move: policy-checks-chk5 (the committed tree is enforced, not WAITS); proof-slice (the storage-probes row and the chk5-mcstorage row flip); src-sql-ledger (the uncatalogued list after card 3 reads mv_monthly_permit_stats, parcel_lot_view, user_tracked_lots, wf2/mcapp269 src-sql-ledger test :379; this card inserts parcel_report_records in sorted place, with its dated comment); admin-report-preview-live (the settings-sha twin equals the core's hex); surface-conformance and mobile/__tests__/trackedScreens.golden.test.ts green on the regenerated goldens (run, not edited); non-null-assertion-comment (the new files carry no undocumented non-null assertion; R1 source pin).
- Stack: logic tests anywhere; R2 and the rehearsal on the test stack only.

### 6. Security, meter, failure, concurrency

- Where: in the same request as the first open, before the response. Cloud Run gives no CPU promise after the response.
- Meter: unchanged, in the route. A store is not a use. A page sent counts, stored or computed. The store runs after the meter and only for counted, already_counted and unmetered (section 4 step 6); the record outcome is a field of LookupFlowResult logged by the route.
- Compute fails: 500, Try again, nothing stored, nothing counted (MD:1400).
- Write fails after a good compute (decided, not left to the panel): logError with tag and stage record_write, the parcel id and the outcome only (never the ref, the address or the error text); serve the page; count it (a report was produced); log field record: written | unchanged | failed. The next open recomputes. It is not a 500.
- Two users, same lot: both compute outside any transaction, both write the same bytes; the lock orders them; the second changes nothing. A double submit of the pick runs two computes on 1 CPU: accepted, bounded by the route's rate limit (detail_per_min) and by the allowance; no in-flight marker is built (RR-0392: no other infrastructure). The request deadline is whatever the platform gives (cloudbuild.yaml sets none; the compute is 3.9 to 15.9 s a lot, 33.6 s at worst, BL-LOAD1B REPORT.md:8): a killed request stores nothing and Try again recomputes; no deadline is added here.
- Class B: only the server reads or writes. RLS on, no policy, client grants revoked in the migration (D-86). No user id in the record. No price in the record.
- Track: computes and stores only for a lot already counted in the caller's current report window (readCountedParcelRefs); any other lot is inserted and nothing is computed or stored. It reveals no size, runs inside the route's rate limit (parcels-tracked bucket), and does nothing while the switch is off. A double tap: the user_tracked_lots insert is ON CONFLICT DO NOTHING (tracked.ts:72), the second POST finds the record current, or waits on the lot lock and then finds it current. How the heart button behaves while a counted lot with a moved stamp recomputes (up to 34 s) is walked in section 8.

### 7. DB impact and the DB job

- One new empty table, in the next free migration, claimed at build. No backfill. No all-lot fill. Rows in parcel_maxbld_scenarios are untouched and stay the cohort long form (P8); customers and the Tracked Lots list stop reading them.
- Design fit (MD:641; PROTOCOL.md:25, operator 2026-11-17), re-checked by the grounder: the first claim rested on the 128 to 128 match with report-v2.decl.json, which is generated from the catalogue and is not evidence of design. So the record stores only what a designed element binds or a named function needs: option rows for the two building types the page draws, and in each fields entry only permitted and the catalogue fields the page table binds (11 ids, the projection's own set, project.ts:272). Each stored value maps to a bound page part. Each column maps to a named supporting function: the six stamp columns and shape_sha (P3, P4; shape_sha makes a widened page set recompute), input_stamp (the owner entry the numbers used, lotSizePageFlags), content_sha (P6 sameness), computed_at (the stale-write guard of the upsert). No trace, no price, no user id, no status or reason column. A not-permitted option is stored with its status in the permitted entry, never shown (HIDDEN_STATES, project.ts:140) and never offered as the Tracked Lots Largest option (tracked.ts takes shown options only). The other 117 catalogue fields, the other ten types and the Daylight B additions are stored when their binding lands (L.5, task-258): one dated change to the page table widens the set and moves shape_sha, so a narrower record is recomputed, never served. P7 is kept: the entries are the page's values as metric numbers and codes, one record per (parcel, option), no per-field row. The Tracked Lots row uses the option's bound size field and unit_count from the same record.
- The DB job is built by a separate DB lane in the standard form (model: ~/Buildo-scratch/dbjobs/MF51-335/, RUN.md): pinned job tree, hash-pinned blocks c1 to c4 with r-release and r-restore, a rehearsal on the test stack that leaves REHEARSAL.pass, then the operator's typed GO token on dev. The lane never runs it on dev.
- What the job must verify. Before (c1): the pinned tree and migration blob, the DB target, the migrations before it applied and this one not applied, `parcel_report_records` absent, parcels(id) present as the key the FK needs. After (c3):
  - columns: the 13 columns of section 4 step 2, exact names, types, nullability and defaults;
  - keys: PRIMARY KEY (parcel_pk, option_key); one foreign key to parcels(id) ON DELETE CASCADE; no other constraint;
  - indexes: one, the primary key's;
  - RLS on and not forced; 0 policies;
  - client grants 0 (anon, authenticated);
  - rows 0;
  - the schema_migrations checksum equals the pinned sha; the state fingerprint after.
  - r-restore refuses if the table holds any row; otherwise it drops the table and the ledger row, and the fingerprint equals c1's.
- Rehearsal extras on the test stack: R2 under the DB test run, the gate and step-validate on the captures, npm run sql:lint and scripts/validate-migration.js on the migration, and one measured draw: open 500 lots drawn from lots as opened, seed recorded (A-ST3, doc-16 line 82), through the real path with the switch mocked on, report bytes per lot (the query: SELECT count(*), avg(pg_column_size(fields)), pg_total_relation_size of the table) and the stored-read time with the settings read, only on the test stack, inside a transaction that rolls back or by a restore, so the table ends empty (A-MB38: no sample-lot record on dev; the ban binds dev and the dev GO).

### 8. Operator steps and walk

- Typed GO for the record-table migration on dev (the table only, empty): task-274 (L.5b), typed by the operator after this card's rehearsal leaves REHEARSAL.pass (RR-0555); no record is written on dev before it. Then the dev introspect for the generated schema files.
- Walk, phone-test switch on, on the database the lane names before the walk (host and current_database() printed; never the live production database, Spec 98 section 2.2 step 3): open a new lot (animation runs); open it again (opens at once, no animation); track it; Tracked Lots shows its size and Largest option; a lot never opened is not on the list with a size; a forced compute failure shows the error screen with Try again and nothing is counted (MD:1400); a lot whose stamp was moved on purpose reopens with the animation and recomputes; a counted lot with a moved stamp is tracked and the heart button is watched for the length of the compute. The unpriced page seen here is the known open point RR-0485 item 4, closed by ST.C1 before any customer sees a report. Then one read of the database the walk used, showing the records and their stamps.

### 9. Not built here

- Price at open: ST.C1 (task-277). MD:2534 item 4 "a report is not sent without pricing" stays open there. No customer is sent a report before it is closed: the committed switch is off (maxbld-web.ts:19), and the flip, LS.12 (task-287), waits on task-285, which waits on tasks 274 and 277 (their dependency lists). The walk above is a dev walk of the stored page, not a customer send.
- Updating state for a stale tracked row: ST.P3 (task-140). Background refresh: TRK-1 a.
- Purge and its last-opened mark: ST.P4 (task-291). computed_at is the time of the compute, not of the last open (an unchanged re-open writes nothing), so a purge cannot key off it; ST.P4 adds the last-opened column in its own migration and GO, and no purge runs before then.
- Owner input: the call from the existing lot-size entry route is built here (section 4 step 6); 6c.6 (task-97, nothing built) adds its own calls to the same function.
- Shadow, gates, the 500-record ST-3 measure, the 1 s read budget proof: L.6, L.5a (tasks 259, 273).
- Queryable columns for size, units and flags (P7's ST-6 list), CoA size, See details bindings beyond today's: L.5 (task-258). Until then those values sit in `fields`.
- Said plainly, an addition: this plan builds the full stamp check on read, which is the core of ST.P2 (task-272) and task-380 (D1). Reason: MD:704, MD:1404 and CHK.5 force the stale test the moment the table is named. Task-272 and task-380 are in the Dependencies table with a dated note each; left for ST.P2: the CO.6 rows, the Layer 2 night case, the latency proof. The size rises to about 3 days against the card's guess of 2 (section 10).

### 10. Risks and size

- Record size, derived by the grounder from the plan's own figures (arithmetic, not a database read): an entry is about 220 B (its JSON with the real field ids, without the per-entry content_sha); a record that held every field of every type would be 325 entries a lot (recapture.json), about 70 KB, so the 218 MiB room (223,232 KiB, doc-16's ESTIMATE) would hold about 3,100 lots; doc-16's own read-payload figure (99 to 240 KB, line 97) gives 900 to 2,300. The v2 line "20-40 KB a lot" was not derived from either and is withdrawn. The record this plan now stores is at most 2 types x 11 ids = 22 entries, about 5 KB a lot, so the same room holds about 46,000 lots. All of it is arithmetic until the rehearsal draws 500 lots. The ceiling itself (lots or MiB, and whether the room line is raised) is the operator's open point 1 (doc-16 line 138), not ruled by RR-0555: it is put to him with the measured figure at L.5a, and the live switch is not turned on before he names it.
- Every stored read now also reads the settings config to get the current settings sha. Its cost against the 1 s budget (p95, doc-16 P12) is unmeasured; the rehearsal records the stored-read time with that read, and a failed read is fail closed (section 4 step 3).
- The cohort's 1,921 lots stop showing a stored size to customers until each is opened once, because the customer read leaves the long form (one path, MD:720; the cohort keeps the long form for the admin preview, P8). No customer has seen one: the committed switch is off (maxbld-web.ts:19, report-page.ts:57), so each such lot is a first open for customers, under the animation MD:2534 item 5 allows for a first open.
- First-open load: 1 CPU, 11 s median; ten at once queue.
- Inputs outside the stamp (neighbour pools, the parcels row) can change without a stamp move.
- The record holds the two types the page draws and their bound fields only (section 7); the six build and six renovation types, and the fields no page part binds, wait for their binding (L.5).
- Size: five build sessions, about 3 days, against the card's guess of 2. Plus the DB job window.

Order: cut after wf2/mcapp269 and wf2/mcweb466 have both folded. Re-read then (and the output reviews of tasks 269 and 466 once they are filed, and this card's merge base, because tracked.ts, tracked/route.ts and the tracked descriptors are the lines this card rewires): tracked.ts and its tests, the newest migration number, the scorecard count on that tip, the src-sql-ledger uncatalogued list, and the newest MF-48 pre-registration number.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-48-4.json, docs/reports/panels/MF-48.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-38-1.json, docs/reports/panels/MB-38.json, migrations/, src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/tracked.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/settings-sha.ts, src/app/api/parcels/lookup/route.ts, src/app/api/parcels/tracked/route.ts, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, supabase/tests/rls_class_b.test.sql, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/reports/policy/policy-config.json, scripts/analysis/proof-slices.json, src/tests/report-record.logic.test.ts, src/tests/db/parcel-report-records.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/policy-checks-chk5.logic.test.ts, src/tests/proof-slice.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md, src/tests/report-record.infra.test.ts, src/tests/factories.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/app/api/parcels/lot-size/route.ts, src/tests/parcels-lot-size-route.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lot_size_entry.descriptor.json, docs/reports/panels/task-265.json, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md

Checked against the logic of ~/Buildo-scratch/panel-tools/files-line-check.mjs (the card carried no such line when v2 was written, so the tool printed "no line"): the grounder's line has 88 entries, every entry a plain path, no stop; the MF pre-registration path, the MF panel record path and the SQL ledger are present. It adds to v2's 51: the two route tests the flow rewire turns red (parcels-lookup-page.logic.test.ts, parcel-lookup-gate.infra.test.ts), report-record.infra.test.ts, src/tests/factories.ts, the owner lot-size route with its test and its contract descriptor, the OUTPUT panel record docs/reports/panels/task-265.json, and the 29 scorecard reports. None resolves a new rule list.

The 29 scorecard reports (D-91, listed in ~/Buildo-scratch/lanes-20261128/BL-MCAPP269/g2-report-paths.txt) are on the line now: the step-scorecards row of rule-lists.json (line 186, eng-all) matches all 29 and the resolver run in memory gives unmatched [].

Queue rows and bases:
- MB-38 (.cursor/MCBYLAWS-QUEUE.md:737, status WAITS MB-46; the owning row by A-MB38, :753). No pre-registration and no panel record for MB-38 exists at any tip, so the base is prereg-MB-38-1.json and a new docs/reports/panels/MB-38.json. The gate does not force this one (no layer23 path is touched); the card's acceptance item 1 and the queue's process step 2 ask for it. The row gains the dated note naming the migration.
- MF-48 (.cursor/MCFRONTEND-QUEUE.md:363, status DONE; LOAD.1 used it for the same lookup contract, commit b5d77c14b). Pre-registrations 1 to 3 exist at all three tips, so the next is prereg-MF-48-4.json; docs/reports/panels/MF-48.json exists. The gate forces this one, because scripts/surfaces/** is touched.
- The round number inside each pre-registration is claimed at build. There is no McStorage queue: its home is ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (Spec 137:43), which has no rows that take a pre-registration.

Resolver at df10623a1 (run in memory by the grounder: resolveTask, type build, the card's milestone letter), on the line above:
- `--letter L` (the card's milestone m-13 is "Launch gate [L]", which is what plan-prep uses): the same 12 lists as v2 (bylaw-133, agents-s5-1to3, agents-s7-s11, eng-all, step-132, surface-136, mobile-90, mobile-98, mobile-99, plan-protocol, inc-L, ms-L). Unmatched: none. Exempt: none.
- `--letter 1-2` (v1's run) applies only if the card's milestone is changed first; it is not used.

OPERATOR QUESTIONS

None now. RR-0555 closes the record-table choice. One storage point is the operator's and is NOT asked yet, because he needs the measured figure to answer it: the growth ceiling (doc-16 line 138, open point 1: name the ceiling in lots or MiB, or raise the room line); it is put to him with the 500-record measure at L.5a, and the live switch is not turned on before he names it. Every other choice in this plan is answered by a quoted rule or is an engineering choice settled in the fold.

For the orchestrator, not the operator:
- Done in the fold: the 29 scorecard paths are on the line and resolve (rule-lists.json:186); no rule-lists change is owed.
- The milestone: the card sits in [L]; if it should be reviewed against an earlier increment, change it through the CLI before plan-prep.
- Dated notes owed through the CLI at plan-prep (text in section 8 of the build order): tasks 259, 272, 273, 274, 380 and the MB-38 queue row; task-259 leaves this card's dependencies. The DB job is built by a separate DB lane in the standard form; the typed GO is task-274; task-273 measures the 500 records.

UNVERIFIED

- Whether the gate accepts the MB-38 pre-registration and its panel record as one commit while the row is WAITS, and the MF-48 one the same way. Run gate.mjs --commit-msg on the draft messages at stage 1.
- MF-48 against MF-51 as the frontend row. MF-48 is the LOAD.1 precedent and its row exists (.cursor/MCFRONTEND-QUEUE.md:363, DONE); the gate checks only that the trailer, the pre-registration and the panel record agree; a dated note on the MF-48 row names this card's descriptor text edits.
- Whether the consumer registry and the four pipeline specs move at all. They move only if a new file's own SQL reads a parcels column; the plan's new statements read the record table. They are on the line so the commit is not stopped if they do.
- Settled in the fold (section 4 step 7): the producers list names report-record.ts only; TRK-1 a and PRG-1 a join in their own cards; no ledger row. Spec 69a's CHK.5 text was not read here; a dated note there is owed only if it names chk5_tables as the step alone.
- Settled by the grounder: the changed descriptor text moves the eight mobile_tracked_lots goldens and their mobile copy (each fingerprints the descriptor), and not the generated phone slice (no limitation text, no fingerprint); step 8 regenerates them and their paths are on the Files line.
- Record size per lot and the stored-read time with the settings read: arithmetic only (section 10) until the rehearsal draws 500 lots.
- Cloud Run's request time limit (not set in cloudbuild.yaml) and memory for the compute under load; how the phone's track button behaves if the POST takes as long as a compute.
- Which database a phone walk with the local switch-on copy reads: the lane names it before the walk (section 8).
- The dev database's state against the test stack.
- Withdrawn: the claim that report-v2.decl.json is the declared field set of the approved Daylight B report. It is generated from the catalogue and is not evidence of design (PROTOCOL.md:25); the record now stores the page table's bound set only (section 7).
- v1's test-stack counts, compute timings and long-form sizes: carried, non-binding, not re-measured (no database connection), except the figures section 2 marks as confirmed from committed files.

STATUS: ready

Plan review round 1: 109 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-265/GROUNDER-PLAN.md; triage docs/reports/reviews/task-265/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded The dev GO is task-2
plan-compliance-agents-s5-1to3#2 MED folded Corrected by the gro
plan-compliance-agents-s5-1to3#3 MED folded Only the fields the
plan-compliance-agents-s5-1to3#5 MED folded Trigger 3 (owner inp
plan-compliance-agents-s5-1to3#6 MED folded No customer is sent
plan-compliance-agents-s5-1to3#7 MED folded Carried from v1, not
plan-compliance-agents-s7-s11#1 HIGH folded Trigger 3 (owner inp
plan-compliance-agents-s7-s11#4 MED folded Red for the right re
plan-compliance-agents-s7-s11#5 MED folded Record size, derived
plan-compliance-agents-s7-s11#6 MED folded the entries are the
plan-compliance-bylaw-133-p1#1 HIGH folded Trigger 3 (owner inp
plan-compliance-bylaw-133-p1#2 MED folded The dev GO is task-2
plan-compliance-bylaw-133-p1#4 MED folded a dated note on the
plan-compliance-bylaw-133-p1#5 MED folded No customer is sent
plan-compliance-bylaw-133-p2#1 MED folded Write fails after a
plan-compliance-bylaw-133-p2#2 MED folded So the record stores
plan-compliance-bylaw-133-p2#3 MED folded A not-permitted opti
plan-compliance-bylaw-133-p2#4 MED folded an entry whose statu
plan-compliance-bylaw-133-p2#5 MED folded rules[] of prereg-MB
plan-compliance-bylaw-133-p3#1 HIGH folded Trigger 3 (owner inp
plan-compliance-bylaw-133-p3#2 MED folded The dev GO is task-2
plan-compliance-bylaw-133-p3#3 MED folded The unpriced page se
plan-compliance-bylaw-133-p3#6 MED folded So the record stores
plan-compliance-inc-L#1 HIGH folded Trigger 3 (owner inp
plan-compliance-inc-L#3 MED folded The dev GO is task-2
plan-compliance-inc-L#4 MED folded Write fails after a
plan-compliance-inc-L#5 MED folded Carried from v1, not
plan-compliance-inc-L#7 MED folded a dated note on the
plan-compliance-mobile-90#1 HIGH folded Trigger 3 (owner inp
plan-compliance-mobile-90#4 MED folded The dev GO is task-2
plan-compliance-mobile-90#6 MED folded Only the fields the
plan-compliance-mobile-98#1 HIGH folded Trigger 3 (owner inp
plan-compliance-mobile-98#2 MED folded The dev GO is task-2
plan-compliance-mobile-98#3 MED folded Only the fields the
plan-compliance-mobile-98#6 MED folded No customer is sent
plan-compliance-ms-L#1 HIGH folded Trigger 3 (owner inp
plan-compliance-ms-L#2 MED folded the OUTPUT panel rec
plan-compliance-ms-L#4 MED folded The dev GO is task-2
plan-compliance-ms-L#5 MED folded No customer is sent
plan-compliance-ms-L#6 MED folded So the record stores
plan-compliance-ms-L#7 MED folded Task-272 and task-38
plan-compliance-plan-protocol#1 HIGH folded Trigger 3 (owner inp
plan-compliance-plan-protocol#4 MED folded verified_source the
plan-compliance-plan-protocol#5 MED folded Dated notes owed thr
plan-compliance-plan-protocol#6 MED folded the entries are the
plan-compliance-plan-protocol#8 MED folded The dev GO is task-2
plan-compliance-step-132#1 HIGH folded Trigger 3 (owner inp
plan-compliance-step-132#2 MED folded The dev GO is task-2
plan-compliance-step-132#5 MED folded Only the fields the
plan-engineering-eng-all#2 MED folded typed makeReportReco
plan-engineering-eng-all#3 MED folded an over-limit lookup
plan-engineering-eng-all#5 MED folded npm run sql:lint (pa
plan-engineering-eng-all#6 MED folded then npm run typeche
plan-engineering-eng-all#7 MED folded src/tests/report-rec
plan-error-paths#1 HIGH folded A failed settings re
plan-error-paths#2 MED folded answers the checked
plan-error-paths#4 MED folded A double tap: the us
plan-error-paths#5 MED folded No row is deleted: a
plan-error-paths#6 MED folded a killed request sto
plan-security#1 HIGH folded only for a lot alrea
plan-ux#2 HIGH folded Trigger 3 (owner inp
plan-ux#3 MED folded a lot whose stamp wa
plan-ux#4 MED folded the heart button is
plan-ux#6 MED folded a forced compute fai
in#1 HIGH folded src/tests/parcels-lo
in#2 MED folded Corrected by the gro
in#3 MED folded Dated notes owed thr
in#4 MED folded The record-table que
in#5 MED folded So the record stores
in#6 MED folded A gated lot is serve
rc#1 HIGH folded There is no status o
rc#2 MED folded calls writeLotRecord
rc#3 MED folded building_types_sha (
rc#4 MED folded input_stamp TIMESTAM
rc#5 MED folded Record size, derived
rc#6 MED folded Corrected by the gro
rg#1 HIGH folded calls writeLotRecord
rg#2 MED folded A gated lot is serve
rg#3 MED folded the lookup descripto
rg#4 MED folded pg_advisory_xact_loc
rg#5 MED folded No policy-ledger row
plan-compliance-surface-136#1 MED folded parcel_pk INTEGER NO
plan-compliance-surface-136#4 MED folded the eight mobile_tra
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-19 (M-246, prior text kept; RR-0271 · task-265 · Backlog; operator, verbatim: "2. y")

2026-11-19 R12 (task-327, RR-0271, decision-79; operator, verbatim: "2. y", MORNING-DECISIONS.md:1061; prior text kept): after the split at the record write (task-325 Option A), ST.P1 keeps the record write, the read-before-compute at the same call site and the stamp, at push 12 with MB-38; the compute half moves to LOAD.1 (task-266). Dependencies now: task-82, task-259, task-266.

Dated note 2026-11-28 (M-246, prior text kept; RR-0543 · task-265 · Backlog; operator, verbatim: "Why wouldnt we go with C.  Isn't that the plan?")

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-265 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

Dated note 2026-11-28 (M-246, prior text kept; RR-0555 · task-265 · Backlog; operator, verbatim: "A")

2026-11-29 taken on the board at lane launch (lane BL-MCSTOR265, worktree /Users/brettpreston_macmini/Buildo-wt-mcstor265, branch wf2/mcstor265), RR-0240

2026-11-29 commit 0 (lane BL-MCSTOR265): prereg-MB-38-1.json (round 216, claimed in ~/Buildo-scratch/ids/round-216; rules M-384, M-71; no by-law move) and docs/reports/panels/MB-38.json, alone and first. Migration 337 claimed in ~/Buildo-scratch/ids/mig-337 (round 214 was taken by another lane between the look and the mkdir; 216 and 217 are this lane's).

2026-11-29 commit 0b (lane BL-MCSTOR265): prereg-MF-48-4.json (round 217, claimed in ~/Buildo-scratch/ids/round-217; rules FE-05, FE-18, FE-38, FE-54; no by-law move) and the MF-48 panel record's ST.P1 note, alone, before the work.

2026-11-29 red (lane BL-MCSTOR265): the tests R1 to R8 written first; red proven by a commit attempt with only the test files and this task file staged, against a stub src/lib/parcels/report-record.ts that exists and does nothing (plan section 5 R1); the refusal is the lane dir red.out. R2 (src/tests/db/parcel-report-records.db.test.ts) is skipped without a database (describe.skipIf(!dbAvailable())); it runs under npm run test:db at the DB lane's rehearsal.

2026-11-29 work commit (lane BL-MCSTOR265): the plan's steps 2 to 8 in one commit through the real hooks (migration 337 written, not applied; the writer, the record read and its stamp check, the three call sites, CHK.5 named, the generated and follow-on files, the 29 scorecards row 1 only, the descriptor text). Departures, each with its reason, in the lane report: the track trigger is a new tracked.ts function storeTrackedRecord called by the POST (a fourth parameter on addTrackedLot would change src/tests/db/user-tracked-lots.db.test.ts, which is not on the Files line); the record writer reads the existing meter time-limit setting with its own static statement (the plan's R1 pin forbids an entitlements import); contract_parcels_tracked_add's write list names the record write the POST now makes; the MB-38 queue-row note is the orchestrator's, so the migration's queue line is the MF-48 row's dated note. The DB job, schema.ts and relations.ts (plan step 9) wait for the dev GO.

2026-11-29 HELD (lane BL-MCSTOR265): the contract_parcels_tracked descriptor's data-story edit (plan step 8) is held out of the work commit: the generated report-field inventory (docs/reference/maxbld-report-field-inventory.json and .md, scripts/analysis/report-fields.mjs, a pre-commit check) fingerprints that descriptor's sha, and neither inventory path is on the Files line, so the commit would be refused by the CHK.1 scope check. The edited descriptor is kept in the lane dir (wip/contract_parcels_tracked.descriptor.edited.json); it lands in a follow-up commit once the two paths join the Files line.

2026-11-29 output review round 1 records (lane BL-MCSTOR265): context-r3.md, the code-review lens inputs and outputs (4 chunks) and FINDINGS.md (14 findings: MED 4, LOW 9, NIT 1; no CRITICAL or HIGH) in docs/reports/lanes/2026-11-29/BL-MCSTOR265/. Grounder owed; the task stays RUNNING.

2026-11-29 (lane BL-MCSTOR265; orchestrator pre-approved decision D-96, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md; output grounder Cairn-Ground-O265 finding g265#1 MED; precedents D-91, D-93, D-95): both Files lines (the Description and the end of the Implementation Plan) gain docs/reference/maxbld-report-field-inventory.json and docs/reference/maxbld-report-field-inventory.md, the generated report-field inventory that scripts/analysis/report-fields.mjs fingerprints from contract_parcels_tracked.descriptor.json, so the planned descriptor edit (plan step 8) lands. No other path is added; nothing else in the Description or the Plan changes.

2026-11-29 round 1 fix g265#1 (lane BL-MCSTOR265; D-96): the held contract_parcels_tracked descriptor edit lands with its census row, the regenerated report-field inventory and the 127 reports; evidence repointed to read-stored.ts:166-180 (readStoredRecord). Red fix-red.out (report-fields --check exit 1), green fix-green.out.

2026-11-29 round 1 grounder records (lane BL-MCSTOR265): GROUNDER.md (Cairn-Ground-O265, copied byte for byte, sha256 2e1906dcad0c) and TRIAGE.md (the token <FIX-SHA> of g265#1 replaced by the fix commit 4fa169ce0, nothing else changed) in docs/reports/lanes/2026-11-29/BL-MCSTOR265/; check-lane-close --outcomes: checked 15 ids, rc 0.

2026-11-29 output review round 2 records (lane BL-MCSTOR265): context-r4.md; the whole-range code-review lens re-made under the same names (4 chunks, base e78fc5d53, 79 paths with the two D-96 paths); 21 findings (MED 5, LOW 10, NIT 6; no CRITICAL or HIGH) in FINDINGS.md. Round-2 grounder owed; the task stays RUNNING.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 14 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCSTOR265/grounder-r1/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCSTOR265/grounder-r1/TRIAGE-r1-as-committed.md
g265#1 MED fixed 4fa169ce0

What landed (lane BL-MCSTOR265, branch wf2/mcstor265): commits 0 5f60f01eb (prereg-MB-38-1, round 216) and 0cfb9c533 (prereg-MF-48-4, round 217), each alone; the work commit 9c0afbaa1 (migration 337 parcel_report_records written, not applied; the one-lot writer src/lib/parcels/report-record.ts; the record read and its stamp check; the three call sites: the lookup route after its meter, the track POST, the owner lot-size entry; CHK.5 enforced; the generated files, descriptors, goldens, 29 scorecards and spec notes); the round 1 fix 4fa169ce0 (g265#1, the contract_parcels_tracked descriptor, D-96). Every commit through the real hooks, none bypassed. Red: red.out (38 failed) and red2.out (57 failed) in the lane dir; green: the work commit related run 1729 passed, 44 skipped. Acceptance evidence: #1 the two commits 0; #2 and #4 plan section 5 and plan review round 1 (docs/reports/reviews/task-265/GROUNDER-PLAN.md); #3 the brief write scope; #5 docs/reports/reviews/task-265/FOLD-CHECK.md; #6 red.out, red2.out, green 9c0afbaa1; #7 docs/reports/panels/task-265.json in 9c0afbaa1; #8 the MF-48 and MB-38 queue rows exist.
Still owed after BUILT: the DB rehearsal of migration 337 on the test stack by a separate DB lane (REHEARSAL.pass); the operator's typed GO for migration 337 on dev (task-274, L.5b); the live switch MAXBLD_WEB_LIVE stays false; the growth ceiling (doc-16 open point 1) is HELD for the operator; the db test src/tests/db/parcel-report-records.db.test.ts and the pgTAP file supabase/tests/rls_class_b.test.sql never ran; npm run sql:lint was not run (sqlfluff not installed); schema.ts and relations.ts follow the dev GO (plan step 9).
Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 11 pile; grounder docs/reports/lanes/2026-11-29/BL-MCSTOR265/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCSTOR265/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
