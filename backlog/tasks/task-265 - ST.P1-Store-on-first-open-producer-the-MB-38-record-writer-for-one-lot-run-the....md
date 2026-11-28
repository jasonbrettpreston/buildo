---
id: TASK-265
title: >-
  ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run
  the...
status: LATER
assignee:
  - '@lane-R'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-28T16:18:00Z'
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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

Card: task-265, ST.P1, store on first open (the MB-38 record writer). Read at /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, head 14015a6ba; tips read: origin/wf1/mb-rulings 67089ff4b, wf2/mcapp269 2c0d6d3c0, wf2/mcweb466 d51a29508. Read only: no file written, no test, hook, generator, migration or model call run, no database connection. MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. DP = ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md.

Changed from v1
- The record-table question is closed: option A (RR-0544, MD:2809-2813). This card creates its own empty record table, rehearsed on the test stack, then the operator's typed GO on dev. No open option remains for it.
- "Not built already" is now proven at all three tips, with what exists beside it (section 2).
- No migration, round, S- or ledger number is named anywhere. v1's "migration 336" is wrong today: 335 is task-269's and 336 is task-466's (both claimed in ~/Buildo-scratch/ids). This plan says "the next free migration, claimed at build".
- The scope line is rebuilt (below): migration as the `migrations/` prefix (the task-466 form), generated files per D-85, D-86, D-91, D-92, and four paths v1 missed (proof-slices.json, the two F17 descriptors that name the old source, census/mobile-product.json).
- Dropped from v1's line: the three other files under src/lib/db/generated (the precedent bd4cfbad8 moved schema.ts and relations.ts only), scripts/analysis/src-sql-ledger.mjs (the writer's statements are all static, by a build rule below), policy-ledger.json (no escape row is needed).
- v1 facts now wrong, corrected: the ledger state; "no table named user_tracked_lots exists" (it exists on wf2/mcapp269 and is applied on dev, RR-0547 "3. done"); "PLAN-269-v6 is not written" (it is built); the resolver letter (the card's milestone m-13 is "Launch gate [L]", so the launch resolves with L, not 1-2).
- New finding for the orchestrator: the 29 scorecard report paths cannot sit on the scope line at plan review. `rule-lists.mjs resolve` refuses them (no row of scripts/analysis/rule-lists.json matches them, at any of the three tips). They join at build under D-91, as task-269 did.
- The DB job's checks are listed (section 7). Two existing cards overlap it: task-273 (L.5a) and task-274 (L.5b).

Headline: nothing of this card is built. It can be built and proven on the test stack once tasks 269 and 466 have folded. It adds one new empty table. It needs no new ruling.

### 1. Rules quoted

- MD:704 (ruling 2026-11-18): "computed when the lot is first opened from the search page (behind the 35 s loading screen), tracked, or given an owner input, and are then stored with their stamp (Layer 2 table_version, evaluator_version, settings sha) for that user and others; a record whose stamp differs from the current one is never served and is recomputed; no record for lots nobody opened; no all-lot headline fill."
- MD:2801-2806 (RR-0543): operator "yes". "task-265 is planned now, to land close behind task-269. An order choice only; nothing new is approved by it."
- MD:2808-2813 (RR-0544): operator, verbatim: "2 a - sotre on first open - just ensure this hasnt bee n built already". Orchestrator's instruction to this planner: option A, this card creates its own empty record table, rehearsed on the test stack, then his typed GO on dev.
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
- Design fit, measured: the engine catalogue has 128 field rows; scripts/surfaces/_schema/report-v2.decl.json declares 128 fields with a catalogue source; the two sets are equal (none undeclared, none missing). The page table binds 17 fields today across 3 option sections (o1 and o2 on detached_house, o3 on detached_houseplex).
- Hosting: cloudbuild.yaml, Cloud Run, 1 CPU, 512 Mi, min 1 max 10 instances. No maxDuration on the parcels routes. The pool sets no statement_timeout.
- The phone's fast read (fast=1) returns the stored page and never computes (mobile/src/hooks/useParcelLookup.ts:149-163).
- Locks that will move (line numbers at wf2/mcapp269): customer-report-compute test :236 (no write verb), :250 (the flow is the only importer of the compute); customer-report-read test T3 :185, T7 :307, T9 :387, T10 :401; src-sql-ledger test :377 (the uncatalogued list); policy-checks-chk5 test :144-147 (the committed tree prints WAITS); proof-slice test :46 (a DONE blocker means the row must flip).
- Gate facts: a commit touching scripts/surfaces/** needs `McFrontend-Task: MF-n`, the row's newest prereg in the parent tree and docs/reports/panels/MF-n.json (cite-arms.mjs:8-12, panel.mjs:11-14). An added migration needs a queue line naming its number (mcbylaws-queue-check.mjs:285-323). src/lib/parcels, src/lib/report-projection and migrations are in neither gate list.
- Not re-read by v2 (v1's figures, kept as v1 measured them): test stack 624,325 long-form rows over 1,921 lots, 730 MB; 397,268 ungated stamped lots with no stored rows; compute median 10.9 s, max 33.6 s; long-form size 38.7 KB a type without trace.

### 3. Dependencies

| Dependency | Delivers | Blocks build and test-stack proof? | Blocks dev run or push? |
|---|---|---|---|
| task-269 (RUNNING, wf2/mcapp269, not folded) | tracked.ts, the track route, migration 335 | Yes: the build branch is cut from a tip that holds it | No |
| task-466 (wf2/mcweb466, not folded) | migration 336 | Yes for order only: this card's migration must be numbered after both | No |
| task-82 (5.11 split speed-up), LATER | faster first open | No. The store works at 11-34 s as today | No. Only the wait length |
| task-259 (L.6), WAITS | shadow classifier, gates, and in its title "the record table (created empty, no fill)" | No. The table moves into this card (RR-0544, option A). Task-259 needs a dated note saying so | The shadow still gates customers; the switch stays off |
| task-266 (LOAD.1), BUILT | the compute | No | No |
| task-258 (L.5 field classing), WAITS | which values become queryable columns | No, with the record shape below | A later column change is its own migration and GO |
| task-273 (L.5a), task-274 (L.5b) | the record-table rehearsal and its dev GO, as first planned | They overlap this card's DB job. Each needs a dated note, or one of them is the DB job card | task-274 is the dev GO if it is used |
| task-97 (6c.6), WAITS | owner inputs | No | Trigger 3 is wired there |

### 4. The change, in build order

0. At build, claim by mkdir under ~/Buildo-scratch/ids: the next free migration, and the next free round for each pre-registration. Two first commits, each alone and each holding exactly one pre-registration file: the MB-38 one (with docs/reports/panels/MB-38.json), then the MF-48 one (with docs/reports/panels/MF-48.json).
1. Red tests (section 5).
2. The next free migration, claimed at build: table `parcel_report_records`. Columns: parcel_id INTEGER NOT NULL, FK parcels(id) ON DELETE CASCADE (the long form's key, migration 309); option_key TEXT NOT NULL (the engine building type; the page's pitched and flat options are two fields of one type); layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha, switchboard_sha (TEXT NOT NULL); status TEXT NOT NULL and reason TEXT NULL (the option's `permitted` row); fields JSONB NOT NULL (one entry per engine field: id, increment, status, value, unit, reason, flags, switches, content_sha; no trace); content_sha TEXT NOT NULL; computed_at TIMESTAMPTZ NOT NULL DEFAULT now(). PRIMARY KEY (parcel_id, option_key); no other index (the key serves the read by lot and the cascade). `ENABLE ROW LEVEL SECURITY`, no policy. `REVOKE ALL ON parcel_report_records FROM anon, authenticated;` (D-86). No lz4. Comment-only DOWN. Written, not applied by the lane.
3. Writer, new `src/lib/parcels/report-record.ts`: `ensureLotRecord(parcelRef)`. Switch off: null before any read. Read the record; current, serve it; otherwise compute, write, project. One transaction per lot: advisory lock on the lot, upsert each option in key order with an IS DISTINCT FROM guard on content_sha and the five stamp columns, delete options the lot no longer has. Build rule: every statement is static text, so the SQL ledger's closed set of interpolated files does not grow.
4. Compute: report-compute.ts exposes its rows and stamp once; it keeps no write verb.
5. Read: read-stored.ts gains the record read (one static statement that names every stamp column) and hands the rows to the same projection. The customer producer (report-page.ts) and the Tracked Lots list (tracked.ts, the one call) read the record table only. The admin preview keeps the long form (P8). Freshness gains evaluator_version and settings sha; the current settings sha comes from a new `src/lib/report-projection/settings-sha.ts` (the step's config reader plus the catalogue's own settingVals and sha256; parity-locked against the core).
6. Wiring: lookup-flow.ts calls ensureLotRecord in place of its two calls; the fast read stays read-only. tracked.ts addTrackedLot calls ensureLotRecord after the row is inserted; a failed store is logged and the POST still answers as today (the record is made on the next open).
7. Name the table in policy-config.json: chk5_tables entry with producers `src/lib/parcels/report-record.ts`, the five stamp columns, a read guard name present in read-stored.ts, verified true with the schema source. Flip the two proof-slices.json rows that this changes (the CHK.5 row no longer waits; the rows blocked by task-265 flip when the card is DONE).
8. Generated and follow-on files, each by its own tool: SQL ledger; the dated "uncatalogued until the recapture" pin (D-92); consumer registry and the four pipeline specs' consumers lines if a new file's SQL reads a parcels column (D-85); rls_class_b lines; the three contract descriptors' data stories and the Tracked Lots limitation text, then the census and the two 127 reports; the system map; the 29 scorecard reports (D-91: the count on the fold tip plus one); Spec 114 dated note (Class B row), Spec 100 and Spec 126 notes; the MB-38 row's dated note naming the migration (the gate's id check) and the MF-48 note; both panel records.
9. After the dev GO: schema.ts and relations.ts hand-followed from the dev introspect the operator runs (precedent bd4cfbad8), and the surface registry regenerated from it.

### 5. Tests first

- R1 `src/tests/report-record.logic.test.ts` (scripted pool, switch mocked on). Red: no module.
  - first open, no record: one compute, one transaction, one upsert per option.
  - second open: zero compute, the core never imported.
  - stale: each of the five stamp parts older, one at a time: never served, recomputed, row replaced. Titled "stale", names the table.
  - compute throws: no write statement issued.
  - compute miss (null): nothing written.
  - write throws: see section 6.
  - switch off: null, no query.
  - same rows twice: the second write changes nothing.
  - source pins: every statement is static; no meter, entitlement or auth import.
- R2 `src/tests/db/parcel-report-records.db.test.ts` (test stack, every write inside BEGIN ... ROLLBACK; the task-269 T1 form). Red: no table. The exact column list with types, nullability and defaults; the key; the one foreign key and its cascade; RLS on, zero policies, no standing grant to anon or authenticated, and with a transient grant authenticated reads zero rows; two simultaneous writes leave one row per option; an option dropped on recompute is deleted.
- R3 customer-report-read: T3 gains the evaluator and settings cases; T7 "a stale lot computes and stores"; T9 parity reworded (same rows, same page, record against long form); T10 importers (report-record.ts joins; the flow file's import moves).
- R4 customer-report-compute: the C6 importer pin moves to report-record.ts; C2 parity stays; "contains no write verb" stays true for the compute file.
- R5 parcel-tool-meter and the route test: a stored page counts once per lot per month as today; a store alone calls no meter; the lookup route stays the only importer of openReport.
- R6 parcels-tracked: POST on a lot with a current record computes nothing; POST on a lot with none stores one; a failed store still answers the POST; the meter is untouched; the list's fixture seeds a record row, not long-form rows; a lot with only long-form rows reads "Not yet evaluated".
- R7 pins that move: policy-checks-chk5 (the committed tree is enforced, not WAITS); proof-slice (the two rows); src-sql-ledger (the uncatalogued list gains the table, with its dated comment); admin-report-preview-live (the settings-sha twin equals the core's hex).
- Stack: logic tests anywhere; R2 and the rehearsal on the test stack only.

### 6. Security, meter, failure, concurrency

- Where: in the same request as the first open, before the response. Cloud Run gives no CPU promise after the response.
- Meter: unchanged, in the route. A store is not a use. A page sent counts, stored or computed.
- Compute fails: 500, Try again, nothing stored, nothing counted (MD:1400).
- Write fails after a good compute: this plan's choice, for the panel to test: log with logError, serve the page, count it (a report was produced), log field `record: written | unchanged | failed`. The next open recomputes. The other choice is a 500.
- Two users, same lot: both compute, both write the same bytes; the lock orders them; the second changes nothing. No compute de-duplication is built.
- Class B: only the server reads or writes. RLS on, no policy, client grants revoked in the migration (D-86). No user id in the record. No price in the record.
- Track for a lot with no current record computes inside the POST. This is rare from the app (the button sits on a drawn report), but a POST by lot id reaches it. It is bounded by the route's rate limit, reveals no size (the list still shows a size only for a counted lot), and does nothing while the switch is off.

### 7. DB impact and the DB job

- One new empty table, in the next free migration, claimed at build. No backfill. No all-lot fill. Rows in parcel_maxbld_scenarios are untouched and stay the cohort long form (P8); customers and the Tracked Lots list stop reading them.
- Design fit (MD:641), re-checked. Each record row is one option of the approved report. Each entry of `fields` is one of the 128 fields the report declaration names with a catalogue source (measured equal sets, section 2), so each stored value maps to a declared report element; today's page binds 17 and the rest are declared See details and later-option elements. The Tracked Lots row (wf2/mcapp269) uses the option's bound size field and unit_count from the same record. The supporting functions are named: the five stamp columns (P3, P4), content_sha (P6 sameness), computed_at, and status and reason (option visibility). No trace, no price, no user id.
- The DB job is built by a separate DB lane in the standard form (model: ~/Buildo-scratch/dbjobs/MF51-335/, RUN.md): pinned job tree, hash-pinned blocks c1 to c4 with r-release and r-restore, a rehearsal on the test stack that leaves REHEARSAL.pass, then the operator's typed GO token on dev. The lane never runs it on dev.
- What the job must verify. Before (c1): the pinned tree and migration blob, the DB target, the migrations before it applied and this one not applied, `parcel_report_records` absent, parcels(id) present as the key the FK needs. After (c3):
  - columns: the 12 columns of section 4 step 2, exact names, types, nullability and defaults;
  - keys: PRIMARY KEY (parcel_id, option_key); one foreign key to parcels(id) ON DELETE CASCADE; no other constraint;
  - indexes: one, the primary key's;
  - RLS on and not forced; 0 policies;
  - client grants 0 (anon, authenticated);
  - rows 0;
  - the schema_migrations checksum equals the pinned sha; the state fingerprint after.
  - r-restore refuses if the table holds any row; otherwise it drops the table and the ledger row, and the fingerprint equals c1's.
- Rehearsal extras on the test stack: R2 under the DB test run, the gate and step-validate on the captures, and one measured draw: open N lots through the real path with the switch mocked on, report bytes per lot and the stored-read time, then roll back or restore so the table ends empty.

### 8. Operator steps and walk

- Typed GO for the record-table migration on dev (the table only, empty), after the rehearsal passes. Then the dev introspect for the generated schema files.
- Walk, phone-test switch on: open a new lot (animation runs); open it again (opens at once, no animation); track it; Tracked Lots shows its size and "Largest option: ..."; a lot never opened is not on the list with a size. Then one read of the database the walk used, showing the records and their stamps.

### 9. Not built here

- Price at open: ST.C1 (task-277). MD:2534 item 4 "a report is not sent without pricing" stays open there.
- Updating state for a stale tracked row: ST.P3 (task-140). Background refresh: TRK-1 a.
- Purge and its last-opened mark: ST.P4 (task-291). No last-opened column is created here; when ST.P4 needs one it is its own migration and GO.
- Owner inputs call: 6c.6 (task-97).
- Shadow, gates, the 500-record ST-3 measure, the 1 s read budget proof: L.6, L.5a (tasks 259, 273).
- Queryable columns for size, units and flags (P7's ST-6 list), CoA size, See details bindings beyond today's: L.5 (task-258). Until then those values sit in `fields`.
- Said plainly, an addition: this plan builds the full stamp check on read, which is the core of ST.P2 (task-272) and task-380. Reason: MD:704, MD:1404 and CHK.5 force the stale test the moment the table is named. Left for ST.P2: the CO.6 rows, the Layer 2 night case, the latency proof.

### 10. Risks and size

- Record size is UNMEASURED. All fields without trace may be near 20-40 KB a lot before compression; room under the 1,650 MiB line is about 218 MiB (v1's figures). The rehearsal draw measures it.
- Every stored read now also reads the settings config to get the current settings sha. Its cost against the 1 s budget is unmeasured.
- The cohort's 1,921 lots stop showing a stored size to customers until each is opened once, because the customer read leaves the long form.
- First-open load: 1 CPU, 11 s median; ten at once queue.
- Inputs outside the stamp (neighbour pools, the parcels row) can change without a stamp move.
- The record holds all six engine types with every field; P7 says "the values the main page and See details show". Section 7 gives the mapping; the panel should test it against a bound-fields-only record.
- Size: five build sessions, about 3 days, against the card's guess of 2. Plus the DB job window.

Order: cut after wf2/mcapp269 and wf2/mcweb466 have both folded. Re-read then: tracked.ts and its tests, the newest migration number, the scorecard count on that tip, the src-sql-ledger uncatalogued list, and the newest MF-48 pre-registration number.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-48-4.json, docs/reports/panels/MF-48.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-38-1.json, docs/reports/panels/MB-38.json, migrations/, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/tracked.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/settings-sha.ts, src/app/api/parcels/lookup/route.ts, src/app/api/parcels/tracked/route.ts, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, supabase/tests/rls_class_b.test.sql, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/reports/policy/policy-config.json, scripts/analysis/proof-slices.json, src/tests/report-record.logic.test.ts, src/tests/db/parcel-report-records.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/policy-checks-chk5.logic.test.ts, src/tests/proof-slice.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, .cursor/MCBYLAWS-QUEUE.md, .cursor/MCFRONTEND-QUEUE.md

Checked against the logic of ~/Buildo-scratch/panel-tools/files-line-check.mjs (the card carries no such line yet, so the tool itself prints "no line"): 51 entries, every entry a plain path, no stop; the MF pre-registration path and the MF panel record path are present; the SQL ledger is present. On wf2/board 11 entries are "new (not on disk yet)", four of them only because task-269 is not folded.

Joins at build, not at plan review (D-91): the 29 scorecard reports listed in ~/Buildo-scratch/lanes-20261128/BL-MCAPP269/g2-report-paths.txt. With them on the line, `rule-lists.mjs resolve` exits refused: "Files path(s) matched by no row of scripts/analysis/rule-lists.json". Task-269 added them through the backlog CLI during its build. Until rule-lists.json has a row for them, any later resolve of this card (and of task-269 on its branch) refuses.

Queue rows and bases:
- MB-38 (.cursor/MCBYLAWS-QUEUE.md:737, status WAITS MB-46; the owning row by A-MB38, :753). No pre-registration and no panel record for MB-38 exists at any tip, so the base is prereg-MB-38-1.json and a new docs/reports/panels/MB-38.json. The gate does not force this one (no layer23 path is touched); the card's acceptance item 1 and the queue's process step 2 ask for it. The row gains the dated note naming the migration.
- MF-48 (.cursor/MCFRONTEND-QUEUE.md:363, status DONE; LOAD.1 used it for the same lookup contract, commit b5d77c14b). Pre-registrations 1 to 3 exist at all three tips, so the next is prereg-MF-48-4.json; docs/reports/panels/MF-48.json exists. The gate forces this one, because scripts/surfaces/** is touched.
- The round number inside each pre-registration is claimed at build. There is no McStorage queue: its home is ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (Spec 137:43), which has no rows that take a pre-registration.

Resolver at 14015a6ba, on the line above, `--type build`:
- `--letter L` (the card's milestone m-13 is "Launch gate [L]", which is what plan-prep will use): bylaw-133, agents-s5-1to3, agents-s7-s11, eng-all, step-132, surface-136, mobile-90, mobile-98, mobile-99, plan-protocol, inc-L, ms-L. Unmatched: none. Exempt: none.
- `--letter 1-2` (v1's run): the same ten lists with inc-1-2 and ms-1-2 in place of inc-L and ms-L. This applies only if the card's milestone is changed first.

OPERATOR QUESTIONS

None. RR-0544 closes the record-table choice; every other choice in this plan is answered by a quoted rule or is an engineering choice for the panel.

For the orchestrator, not the operator:
- The 29 scorecard paths and the resolver (above): either they join at build as task-269 did, or rule-lists.json gains a row first.
- The milestone: the card sits in [L]; if it should be reviewed against an earlier increment, change it through the CLI before plan-prep.
- Tasks 259, 273 and 274 each need a dated note for the moved table, and the DB job needs its card (a new one as task-472 was, or task-273 and task-274 pulled forward).

UNVERIFIED

- Whether the gate accepts two first commits of one pre-registration file each, and a new MB-38 pre-registration while the row is WAITS. Run `gate.mjs --commit-msg` on the draft messages at stage 1.
- MF-48 against MF-51 as the frontend row. MF-48 is the LOAD.1 precedent and exists at every tip; two of the touched descriptors are MF-51's. The gate checks only that the trailer, the pre-registration and the panel record agree.
- Whether the consumer registry and the four pipeline specs move at all. They move only if a new file's own SQL reads a parcels column; the plan's new statements read the record table. They are on the line so the commit is not stopped if they do.
- Whether the policy-config producers list satisfies its own note ("the producers must include the step, the TRK-1 a background refresh and the PRG-1 a purge"): the step does not write this table and the other two are not built. Also whether Spec 69a's CHK.5 text needs a dated note (it names chk5_tables; not read here).
- Whether the changed descriptor text moves any surface golden or the generated phone slice (the slice carries no limitation text at wf2/mcapp269; goldens not checked).
- Record size per lot and the stored-read time with the settings read: unmeasured until the rehearsal.
- Cloud Run's request time limit (not set in cloudbuild.yaml) and memory for the compute under load; how the phone's track button behaves if the POST takes as long as a compute.
- Which database a phone walk with the local switch-on copy reads, so where the walk's records land.
- The dev database's state against the test stack.
- That report-v2.decl.json is the full declared field set of the approved Daylight B report: the 128-to-128 match is measured; the link from the declaration to the approved mock was not re-traced.
- v1's test-stack counts, compute timings and long-form sizes: carried from v1, not re-measured (no database connection).

STATUS: ready
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-19 (M-246, prior text kept; RR-0271 · task-265 · Backlog; operator, verbatim: "2. y")

2026-11-19 R12 (task-327, RR-0271, decision-79; operator, verbatim: "2. y", MORNING-DECISIONS.md:1061; prior text kept): after the split at the record write (task-325 Option A), ST.P1 keeps the record write, the read-before-compute at the same call site and the stamp, at push 12 with MB-38; the compute half moves to LOAD.1 (task-266). Dependencies now: task-82, task-259, task-266.

Dated note 2026-11-28 (M-246, prior text kept; RR-0543 · task-265 · Backlog; operator, verbatim: "Why wouldnt we go with C.  Isn't that the plan?")

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-265 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")
<!-- SECTION:NOTES:END -->
