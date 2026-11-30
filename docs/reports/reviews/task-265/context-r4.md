# Review context for task-265 (ST.P1) written 2026-11-29 by backlog-brief.mjs (round 4)

## Task
task-265 ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run the...
status: RUNNING · milestone: m-13 · assignee: @lane-BL-MCSTOR265 · labels: L, plan:ST.P1, unverified, missing-ref

## Description
Full title: ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run the pure core for every option in scope (main page values and See details values, metric numbers and codes; the price is ST.C1), write ONE record per (parcel, option) (unique key (parcel, option); the stamp is a column and a recompute replaces the row; metric numbers and codes only, no price) with its stamp (Layer 2 table_version, evaluator_version, settings sha) to the record table; called at the search pick (LOAD.1), on track (LS.4) and on owner input (6c.6 stores the owner rows in the 309 form for that lot until this task lands, then is rewired here); red first: first open writes a record, second open reads it with no compute; the migration id is claimed in the ID ledger (~/Buildo-scratch/ids) at the build pass, not named here

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days (no source figure; L.6 loses the fill script, about 0.5 day, to pay for part of it); proven on the test stack, run on dev only after L.5b, ships at push 12

Plan text at the snapshot: PLANNED
landingPush: push 12 with MB-38 (L.11)
slicePart: producer
who (plan text): lane (MB-38 build, McBylaws lane R / McFrontend producer MB-93)
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-48-4.json, docs/reports/panels/MF-48.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-38-1.json, docs/reports/panels/MB-38.json, migrations/, src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/tracked.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/settings-sha.ts, src/app/api/parcels/lookup/route.ts, src/app/api/parcels/tracked/route.ts, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, supabase/tests/rls_class_b.test.sql, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/reports/policy/policy-config.json, scripts/analysis/proof-slices.json, src/tests/report-record.logic.test.ts, src/tests/db/parcel-report-records.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/policy-checks-chk5.logic.test.ts, src/tests/proof-slice.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md, src/tests/report-record.infra.test.ts, src/tests/factories.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/app/api/parcels/lot-size/route.ts, src/tests/parcels-lot-size-route.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lot_size_entry.descriptor.json, docs/reports/panels/task-265.json, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md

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

#### 1. Rules quoted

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

#### 2. Facts found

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

#### 3. Dependencies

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

#### 4. The change, in build order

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

#### 5. Tests first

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

#### 6. Security, meter, failure, concurrency

- Where: in the same request as the first open, before the response. Cloud Run gives no CPU promise after the response.
- Meter: unchanged, in the route. A store is not a use. A page sent counts, stored or computed. The store runs after the meter and only for counted, already_counted and unmetered (section 4 step 6); the record outcome is a field of LookupFlowResult logged by the route.
- Compute fails: 500, Try again, nothing stored, nothing counted (MD:1400).
- Write fails after a good compute (decided, not left to the panel): logError with tag and stage record_write, the parcel id and the outcome only (never the ref, the address or the error text); serve the page; count it (a report was produced); log field record: written | unchanged | failed. The next open recomputes. It is not a 500.
- Two users, same lot: both compute outside any transaction, both write the same bytes; the lock orders them; the second changes nothing. A double submit of the pick runs two computes on 1 CPU: accepted, bounded by the route's rate limit (detail_per_min) and by the allowance; no in-flight marker is built (RR-0392: no other infrastructure). The request deadline is whatever the platform gives (cloudbuild.yaml sets none; the compute is 3.9 to 15.9 s a lot, 33.6 s at worst, BL-LOAD1B REPORT.md:8): a killed request stores nothing and Try again recomputes; no deadline is added here.
- Class B: only the server reads or writes. RLS on, no policy, client grants revoked in the migration (D-86). No user id in the record. No price in the record.
- Track: computes and stores only for a lot already counted in the caller's current report window (readCountedParcelRefs); any other lot is inserted and nothing is computed or stored. It reveals no size, runs inside the route's rate limit (parcels-tracked bucket), and does nothing while the switch is off. A double tap: the user_tracked_lots insert is ON CONFLICT DO NOTHING (tracked.ts:72), the second POST finds the record current, or waits on the lot lock and then finds it current. How the heart button behaves while a counted lot with a moved stamp recomputes (up to 34 s) is walked in section 8.

#### 7. DB impact and the DB job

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

#### 8. Operator steps and walk

- Typed GO for the record-table migration on dev (the table only, empty): task-274 (L.5b), typed by the operator after this card's rehearsal leaves REHEARSAL.pass (RR-0555); no record is written on dev before it. Then the dev introspect for the generated schema files.
- Walk, phone-test switch on, on the database the lane names before the walk (host and current_database() printed; never the live production database, Spec 98 section 2.2 step 3): open a new lot (animation runs); open it again (opens at once, no animation); track it; Tracked Lots shows its size and Largest option; a lot never opened is not on the list with a size; a forced compute failure shows the error screen with Try again and nothing is counted (MD:1400); a lot whose stamp was moved on purpose reopens with the animation and recomputes; a counted lot with a moved stamp is tracked and the heart button is watched for the length of the compute. The unpriced page seen here is the known open point RR-0485 item 4, closed by ST.C1 before any customer sees a report. Then one read of the database the walk used, showing the records and their stamps.

#### 9. Not built here

- Price at open: ST.C1 (task-277). MD:2534 item 4 "a report is not sent without pricing" stays open there. No customer is sent a report before it is closed: the committed switch is off (maxbld-web.ts:19), and the flip, LS.12 (task-287), waits on task-285, which waits on tasks 274 and 277 (their dependency lists). The walk above is a dev walk of the stored page, not a customer send.
- Updating state for a stale tracked row: ST.P3 (task-140). Background refresh: TRK-1 a.
- Purge and its last-opened mark: ST.P4 (task-291). computed_at is the time of the compute, not of the last open (an unchanged re-open writes nothing), so a purge cannot key off it; ST.P4 adds the last-opened column in its own migration and GO, and no purge runs before then.
- Owner input: the call from the existing lot-size entry route is built here (section 4 step 6); 6c.6 (task-97, nothing built) adds its own calls to the same function.
- Shadow, gates, the 500-record ST-3 measure, the 1 s read budget proof: L.6, L.5a (tasks 259, 273).
- Queryable columns for size, units and flags (P7's ST-6 list), CoA size, See details bindings beyond today's: L.5 (task-258). Until then those values sit in `fields`.
- Said plainly, an addition: this plan builds the full stamp check on read, which is the core of ST.P2 (task-272) and task-380 (D1). Reason: MD:704, MD:1404 and CHK.5 force the stale test the moment the table is named. Task-272 and task-380 are in the Dependencies table with a dated note each; left for ST.P2: the CO.6 rows, the Layer 2 night case, the latency proof. The size rises to about 3 days against the card's guess of 2 (section 10).

#### 10. Risks and size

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

## Implementation Notes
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

## References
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
- compliance:inc-L backlog/docs/increments/doc-14 - Increment-L-requirements.md
- compliance:ms-L backlog/milestones/m-13 - launch-gate-[l].md
- docs/reports/lanes/2026-11-29/BL-MCSTOR265/REPORT.md

## Documents
- backlog/docs/increments/doc-14 - Increment-L-requirements.md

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
- RR-0331 Report meter stays in the lookup route — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1432)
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
- RR-0392 one push for all four; no other infrastructure beyond this — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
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
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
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
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now — "Why wouldnt we go with C.  Isn't that the plan?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2802)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2855)
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2870)
- RR-0164 Answer ONE-4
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
- RR-0271 LOAD.1 drives the report now, ST.P1 split — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only — "I should only be charged a report if I find the address and lot I'm looking for and a report is produced" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1082)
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
m-13 Launch gate [L]

### Description

Launch gate

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:24778) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:24784) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:24793) "Display-text registry empty, so the renderer throws"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:24800) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:24808) "Cost lines exist for only 5 scenarios"
- 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:24814) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Old row 10: all lots, shadow and switch-over by field group (MB-38) (origin:.cursor/MCBYLAWS-QUEUE.md:97) "All lots: shadow and switch-over by field group (MB-38)"
- Launch = users on the live report (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- The detail drill-down and the all-lot headline table are built at the Launch gate (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:27) "built with MB-38 at the Launch gate (L.5, L.6)"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: L.7: MB-44 F: the Phase 3 report with in-force basis and the P-1 test; stored data only, displayed only t (~/Buildo-scratch/plan-gen/out/finalplan.json:24673) "MB-44 F: the Phase 3 report with in-force basis and the P-1 test; stored data only, displayed only t"
- Measurable check: L.5b: Operator types GO on dev: the MB-38 all-lot headline fill and recapture; the fill run time is re-mea (~/Buildo-scratch/plan-gen/out/finalplan.json:24647) "Operator types GO on dev: the MB-38 all-lot headline fill and recapture; the fill run time is re-mea"
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:24778) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:24784) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:24793) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:24800) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:24808) "Cost lines exist for only 5 scenarios"
- Problem closed at the end of this group: 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:24814) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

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
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- MCFRONTEND-QUEUE.md (launch list at line 498): origin:.cursor/MCFRONTEND-QUEUE.md (front-end rows and launch list)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- inc-plan/L (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/L/SITTING.md (the increment plan reviewed under the protocol)
- inc-plan L CRITICAL-PATH.md: ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/CRITICAL-PATH.md (critical path to launch)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- MB-111 runs after increment 9 and before launch (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:430) "MB-111 → LATER, after increment 9 and before launch"
- All-lot store is one headline record per parcel and option (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130) "persists one headline record per (parcel, option)"
- MF-51 and MF-59 are on the launch list (origin:.cursor/MCFRONTEND-QUEUE.md:498) "MF-51 and MF-59 live"
- Open question 31 (ONE-SITTING.md): MB-109 lot views (L.1, L.2, L.3): are lot views in the live layout at launch? If yes: the dated M-465 (7) amendment nami (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:61) "MB-109 lot views (L.1, L.2, L.3): are lot views in the live layout at launch? If yes: the dated M-465 (7) amendment nami"
- Open question 32 (ONE-SITTING.md): MB-100 launch call (L.4): the 39,267 lots gated whole-lot as exception_not_authored: accept and disclose, or build first (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:62) "MB-100 launch call (L.4): the 39,267 lots gated whole-lot as exception_not_authored: accept and disclose, or build first"
- Open question 33 (ONE-SITTING.md): CoA fit and cost (Q-UNFREEZE, Q-UBOUND, Q-COACOST, Q-CORERUN): (a) unfreeze no AV3 rows; store u = 1.00 for multiplex (r (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:63) "CoA fit and cost (Q-UNFREEZE, Q-UBOUND, Q-COACOST, Q-CORERUN): (a) unfreeze no AV3 rows; store u = 1.00 for multiplex (r"
- Open question 34 (ONE-SITTING.md): Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:64) "Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only"
- Open question 3 (ONE-SITTING.md): Storage (ST-4, ST-5, ST-6): keep as ruled and record the three corrected-fact notes after push 6? y / change. (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:13) "Storage (ST-4, ST-5, ST-6): keep as ruled and record the three corrected-fact notes after push 6? y / change."
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- MB-38 builds the record table and the producer ST.P1 with no all-lot fill (the L.5b fill is dropped, the id stays for the table migration GO; 60 days gone); the stamp check is ST.P2; shadow on the 20,000-lot sample stays and writes no records (origin:.cursor/MCBYLAWS-QUEUE.md:731) "undefined"
- Cost for the opened lot = rate x escalation x adjustment x the record's size, by Spec 88 lineCost at each open, not stored in the record (M-67 kept; ST.C1) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704) "undefined"
- Tracked Lots values stored on track (LS.4) (~/Buildo-scratch/lanes-20261117/storage-ondemand/REPORT.md (table 1, C5)) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0163 2026-11-18: J4 (MB-90 cost-rate refresh with the 106.2 index rebase) runs now (ONE-2 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-2 a"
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
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)

### Documents
- Requirements: backlog/docs/increments/doc-14 - Increment-L-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-14 - Increment-L-requirements.md#L12) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json has no key L: none in the snapshot (2026-11-19)
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L118-L118 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#L

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-14 - Increment-L-requirements.md lines 1-13 of 13
~~~
---
id: doc-14
title: Increment L requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment L requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Elements
No report elements of its own in elements-by-inc.json for this group.
~~~
(read the rest at backlog/docs/increments/doc-14 - Increment-L-requirements.md)

### Requirements: backlog/docs/increments/doc-14 - Increment-L-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-14 - Increment-L-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-14 - Increment-L-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-14 - Increment-L-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0323 D1 freshness compare left until stored records exist (names ST.P1) — "5 c" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1399)
- RR-0331 Report meter stays in the lookup route (names RR-0331) — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1432)
- RR-0392 one push for all four; no other infrastructure beyond this (names RR-0392) — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot (names RR-0485) — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now (names task-265, RR-0543) — "Why wouldnt we go with C.  Isn't that the plan?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2802)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names task-265, RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0547 the form button on the web Account page approved; card 9 approved (names RR-0547) — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0552 task-475 also adds a review-table row for the step scorecard reports (names RR-0552) — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2855)
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now (names task-265, RR-0555) — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2870)
- RR-0271 LOAD.1 drives the report now, ST.P1 split (names task-265, ST.P1, RR-0271) — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)
- RR-0278 Report meter counts on report production only (names RR-0278) — "I should only be charged a report if I find the address and lot I'm looking for and a report is produced" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1082)

## Prior reviews and lane reports
### task-265 (this task)
- docs/reports/reviews/task-265/FINDINGS-PLAN.md
- docs/reports/reviews/task-265/FOLD-CHECK.md
- docs/reports/reviews/task-265/GROUNDER-PLAN.md
- docs/reports/reviews/task-265/QUESTIONS-RULED.md
- docs/reports/reviews/task-265/TRIAGE-PLAN.md
- docs/reports/reviews/task-265/seat-integration-1.md
- docs/reports/reviews/task-265/seat-reality-check-1.md
- docs/reports/reviews/task-265/seat-regression-1.md
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-20/BL-VERIFYC/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-29/BL-MCSTOR265/REPORT.md (lane report naming task-265)
### task-82 (dependency)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-82)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-82)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-82)
### task-259 (dependency)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-259)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-259)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-259)
### task-266 (dependency)
- docs/reports/lanes/2026-11-19/BL-LOAD1/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-LOAD1B/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-R16/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-TRIAGE/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-W/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-19/BL-W2/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-20/BL-COMPLY3/REPORT.md (lane report naming task-266)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-266)

## Dependencies
- task-82 5.11 Speed up the garden-suite split pass (scripts/lib/compute/maxbld/split.js): same... · status: LATER
  final summary: (none yet)
- task-259 L.6 MB-38 shadow and switch-over, groups 1-4 (field-group switch-over, NOT the... · status: WAITS
  final summary: (none yet)
- task-266 LOAD.1 Start the one-lot report calculation the moment the user picks an address on... · status: BUILT
  final summary: LOAD.1 built behind the existing web live switch only (dark code at landing, as W is; D-1 task-348 not ruled). Commits 7134366c2 (prereg-MB-44-2 alone, round 198) and b5d77c14b (code and tests; hook: 19 test files, 485 tests passed, GATE OK); report commit follows. Tests C1 to C9, T7 and T10 re-pinned, red first (red.out: typecheck refusal). Output review: lenses compliance, code-review, error-paths, security (TRIAGE.md). AC4 (plan lens set) and AC5 (separate grounder) NOT met and left unchecked: stage 1 ran one generic round; this lane grounded the output round itself. Deviations flagged: readLotFacts extraction, src SQL ledger closed set 29 to 30 (needs operator review), T10 two importers, no rebase onto wf2/board (denied). Launch preconditions on task-343.
