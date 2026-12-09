# Review context for task-97 (6c.6) written 2026-12-09 by backlog-brief.mjs (round 6)

## Task
task-97 6c.6 INC-6c owner inputs and one-lot re-evaluation
status: RUNNING · milestone: m-8 · assignee: @lane-mcengine97 · labels: 6c, plan:6c.6, plan:INC-6c, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:MCP, comp:DDV, comp:FIT, comp:BLD, comp:HS, R09, LANE-ENGINE, PLAN-IN-REVIEW

## Description
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS, about 143,000 characters in range in two review parts, plus a third of about 31,550 only if a lens takes the optional docs/reports paths (RR-0968); critical path: task-97, then task-138 (the entry sheet and Option 7 in the page table), then task-277 (pricing at open); PLAN-97-v4 section 9.

Plan text at the snapshot: WAITING on 6.43; the McProof key can start in scratch now
planNote: 6: dependsOn 6.43 (optimize-6c/decisions-6c-final.json 6c.6)
planNote: 6: status WAITING on 6.43; the McProof key can start in scratch now (optimize-6c/decisions-6c-final.json 6c.6)
note: D7-5 point: the 6c DB job (J6) is read as "after push 6", not "after the inc-6 recapture", unless its one-lot run needs current rows (then it waits for J9). Needs the INC-6c R1/R2/R4 ruling.
who (plan text): lane
element ids: H0, C2 (engine half only: the stamp and the lot's recompute; sheet and after-entry line are task-138)
plan source tags: ROW:INC-6c

Card setup 2026-12-08 (from PLAN-97-v4, in the Implementation Plan field; board head 0106f42c6; task-98 joined, RR-0744 and RR-0544).
Dependencies:
- TASK-62 (DONE). task-188 folded (be89b3751). task-522 folded (9cb835a0d). task-519 folded (05f11c52d), task-527 folded (fe4770e5e), task-79 folded (c9fbc07ea).
- No other engine lane may run beside this one when it changes scripts/seeds/bylaw/** or the step core.
- The lane writes BUILT only after task-100 records J6 with T3 run and zero skipped and task-163 records 342 applied on dev (the scheduled fold job folds any closed lane).
- Scorecard row 1 is re-pinned 324 to 325 here (task-79 folded first).
Ids: mig-342, round-260, round-261 (claimed); MF-129, round-loop1-94 (claimed at O1).
Rulings: RR-0744 and RR-0544 (one card, task-98 joined); RR-0477 (the DB job on its own card); RR-0709 (dev only on the typed GO); RR-0944, RR-0955, RR-0962; R4/D-71, R1/R2/A-ST4, MF-19 D-8, FE-20, Spec 126 §11a.9; MF-19 D-5/D-6 (Spec 126 :909), A-ST4 with A-ST5b pending, RR-0934, RR-0968, RR-0710.
Files: backlog/tasks/task-97 - 6c.6-INC-6c-owner-inputs-and-one-lot-re-evaluation.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-129-1.json, docs/reports/panels/MF-129.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-42-1.json, docs/reports/panels/MB-42.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/parcels/report-compute.ts, migrations/342_parcel_owner_inputs.sql, supabase/tests/rls_class_b.test.sql, docs/specs/00-architecture/114_rls_policy_catalog.md, scripts/surfaces/estate_other/F93/jobs/job_offboarding_sweep_30day.descriptor.json, scripts/surfaces/_schema/census/jobs.json, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/migration-342-parcel-owner-inputs.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/report-compute-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-compute-phases.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/factories.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/steps/_schema/src-sql-ledger.json, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/loop-records/1/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- #9 Migration 342 creates parcel_owner_inputs: five keys, one active row per lot and key, history and revert, Class B with anon and authenticated rights revoked, written and not applied.
- #10 A planted house entry or lot-size entry on one lot changes only that lot's rows and stamp; every other lot's rows are byte-equal to a run with no entry; a revert of any entry moves the lot's stamp.
- #11 On a lot with owner input, the renovation rows equal the approved McProof key, including the no-FSI-cap lots, with the six area rows task-79's renovation cost lines name.
- #12 Every other lot's rows are byte-equal to a run with no entry; the planted lot's non-renovation rows are byte-equal for a house entry, and for a lot-size entry they move only through the entered lot area (MF-19 D-5/D-6); byte-equal means the rows' own bytes, with the record stamp column excluded.
- #13 Each of the six inputs changes a named row in a test (task-98).
- #14 With no entry, no renovation row exists (ST-4).
- #15 Every --check is green (spec-split-check included), Spec 133 is unchanged, each golden moves by the decl fingerprint line only, and scorecard row 1 reads 325.

## Implementation Plan
#### PLAN-97-v4 (task-97; joined task-98; lane mcengine97; board head 0106f42c6)
Board head 0106f42c6 (0106f42c60ec9d6df2bad61f3f2bad6f737e1e7d): every cite below was read at it. No code file changed since c93a1e7a8, the head of v3. The commits since are cards and review records only. Planner, read-only, 2026-12-08. v4 folds the plan review of v3 (grounder Sonnet-Rule-PG97: 66 confirmed, folds F1 to F37). No fold changes a value of the approved McProof key; a mismatch found at C is a STOP and an oracle ruling for the operator. Nothing was run against any database. Lane: engine. Type: build. Execution provider: claude.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Facts this plan rests on
- Order. Launch only after all of these hold:
- task-188 is folded by hand (RR-0928). Done: be89b3751, with its pre-registration steps 0a045bb4d and 13fcaa2b3.
- task-522 is folded. Done: 9cb835a0d.
- task-519 is folded. Done: 90559fdb9 (step 1) and 05f11c52d (by hand, RR-0961).
- task-527 is folded. Done: fe4770e5e. The fold tool and the close check carry R6 and the fold proof (§6).
- task-79 is folded. Done: 104c3cd9a and c9fbc07ea. It added migration 343 and 16 SCENARIO_COST_LINES entries in scripts/lib/parcel-cost.js:398-425 (six renovation lines at :416-421). It also added the Spec 88 text, the inventory pair (the parcel-cost.js sha line), and the 29 scorecards with row 1 at 324.
- No running engine card changes scripts/seeds/bylaw/** or the step core at the same time.
- task-521 is RUNNING on lane mcreport521 (launched at 430df22e1; commit 0 c177536af). It changes report-v2.decl.json, web_landing.sample.json, both golden folders, the report schema md and sample, and src/lib/surfaces/report/core.ts. This plan therefore cites no line of those files (trap 4). It names them only as writer outputs, and the order rule is in §8.
- At launch, re-read every cite and base below. A moved base is a STOP and a re-derive.
- The one-lot writer exists. task-265 (ST.P1) built it:
- computeLot: src/lib/parcels/report-compute.ts:95-139. It drops the census counts materializeRows returns (:123);
- buildPendingRecord, writeLotRecord and ensureLotRecord: src/lib/parcels/report-record.ts:96, :171, :194;
- the owner-input trigger in the lot-size route: src/app/api/parcels/lot-size/route.ts:92;
- the record's input_stamp column (report-record.ts:46), and the stale check src/lib/report-projection/project.ts:426, an equality test of the record stamp against the current stamp.
- The stamp today reads only the active lot-size entry's entered_at. RECORD_INPUT_SQL is at src/lib/report-projection/read-stored.ts:87-90 and readRecordInputs at :158. RecordInputs is {read_at, input_stamp} (:153). It throws when the read returns no row (:160).
- The step never reads an owner entry:
- the batch source carries no owner_input. sourceOf in the core (scripts/lib/compute/compute-maxbld-scen*.js:703-720) sets no such key, and :483 passes source.owner_input on;
- so the ST-4 skip (renovation.js:17-20; core :197, :453, :475) drops all six renovation types on every lot;
- the geometry lot area is the City value (:713).
- The increment-6 renovation work is declared but the step never runs it:
- the 21 catalogue rows reno_* (scripts/seeds/bylaw/layer3-catalogue.json:340-360) read the facts ex_*, env_* and reno_relief (facts :183-193; the list runs to :195 with coa_factor_u and coa_unfitted_m2);
- a missing fact reads not_evaluated:missing_input (scripts/analysis/bylaw/evaluate-l3.mjs:450-453).
- renovation.js is the pure key engine (renovationResults :43). It is proven on the 26 McProof examples (src/tests/fixtures/layer3/increment-6/examples.json, approved 2026-11-13), but the step never calls it.
- Six examples have no FSI cap: H-A0097-1, H-A0097-2, COV-1, E2, S-A0179 and N-A0097.
- Nine examples carry half_lot: L-A0399, V-A0399-FIN, E9, E10, E11, S-A0179, N-A0399-NOBS, N-A0553 and N-A0561. Their key rows use the detached_house envelope (building-types.json envelope_by_half_lot), so their six area rows need no increment-7 input.
- The engine reads vacant_lot before anything else (renovation.js:56). Relief applies when the frontage is at or under the relief setting and the status is not no (:80). An unanswered status adds the disclosure relief_71_1_precondition_taken_as_holding (:84). The lawfully-existing caveat rides on the key rows (:118).
- A fact holds only a number or a {not_evaluated} object (evaluate-l3.mjs:447-458). So reno_fsi_room_m2 = max(0 m2; env_fsi_cap_m2 − reno_existing_gfa_m2) cannot reproduce the key's no-FSI-cap reading on those lots.
- An unregulated Layer 2 cell passes through arithmetic, and min prefers a number (evaluate-l3.mjs:95-122).
- task-188's fact injection (scripts/lib/compute/maxbld/rows.js:361-364) fills only facts whose declaration carries by_type. No renovation fact has by_type, so facts the caller passes reach rows.js:353 unchanged.
- Caller facts replace the neighbour facts wholesale (rows.js:354).
- A row whose switch is off returns switched_off:<id> (rows.js:452). The later-increment drop matches that reason (rows.js:563).
- Records store only the page's types (RECORD_TYPES, project.ts:387). The web live switch is false (src/lib/surfaces/maxbld-web.ts:22), so computeLot runs only in tests.
- Migration 305 holds the lot-size entry (parcel_user_inputs, migrations/305_parcel_user_inputs.sql:27-59): one active row per lot and key (the partial unique index :50), history, revert, Class B. Its key CHECK (:40) admits only 'lot_area'. It has no REVOKE.
- 335 (:43) and 337 (:45) revoke anon and authenticated rights on their new tables (D-86).
- The lot-size read: readLotSizeRead(pool, parcelRef) (src/lib/parcels/lot-size-entry.ts:213) is one statement that returns the LotSizeRead (city_sqm, city_source, entry). effectiveLotSize (:235) is the one FE-20 precedence. lotSizePageFlags (:253, flag :258) compares a results stamp to the lot-size entry's own entered_at and has no src caller today.
- The cost step reads its area rows from the batch table only: SCENARIO_TABLE = 'parcel_maxbld_scenarios' (scripts/lib/compute/compute-parcel-cost-estimates.js:50, :236, :539). A missing row is not_evaluated:no_area_row (parcel-cost.js:523).
- This card writes no row to that table: the batch has no owner input, and computeLot writes parcel_report_records only (report-record.ts:45).
- So the six renovation cost lines stay no_area_row in the cost step after this card. They are priced when task-138 stores Option 7 in the record and task-277 prices the record's size at open (task-79 card :221; RR-0934).
- Ids at 0106f42c6:
- Migrations: 341, then 343 (task-79). 342 is a gap held for this card. Scorecard row 1 reads 324 (c9fbc07ea).
- ~/Buildo-scratch/ids holds mig-342, round-260 and round-261 for task-97 (owner line: claimed by the orchestrator 2026-12-08).
- MF-129 and round-loop1-94 are not claimed yet. The highest MF claim is MF-128. .cursor/MCFRONTEND-QUEUE.md:5 says the next free id is MF-129, and the MF-128 row is at :526. The highest loop round is round-loop1-93.
- task-485 (LATER) names MF-129 without a claim. O1 claims MF-129 here, and task-485 is renumbered to MF-130 (§6 O1, §8).
- Migration 342 keeps its number, though it lands after 343:
  - no validator orders numbers (scripts/hooks/validate-migrations.sh, scripts/validate-migration.js, check-migration-down-comments.sh);
  - migrate.js applies every unapplied file in sorted order (:132-138);
  - --only refuses only a listed file that names an object of a held lower file (scripts/lib/migrate-select.js selectOnly);
  - precedents: 315 landed after 317, 316 after 322, 335 after 336.
- The first parse of 342 and of the new RECORD_INPUT_SQL is J6 on the test stack (§7), and the close waits for it (§6).
- Seed drag. A byte change under scripts/seeds/bylaw moves table_version, a files hash over scripts/seeds/bylaw and scripts/analysis/bylaw (scripts/generate-bylaw-layer2-input.mjs:12, :40).
- At this head table_version is edc07d995c8ab6a6e511522fea7d19f3592192842d35713acdd85d3c0ef69949 (set by task-188).
- The same value sits in docs/reference/bylaw-layer2-input.json, in inputs.table_version of scripts/analysis/bylaw-validation/coa-expected/expected-172.json:17 and expected-4d.json:17, and in the top-level table_version of docs/reports/storage-gates/MB-27L2-G-STOR.json:29.
- The seed change also moves catalogue_sha and building_types_sha, so every stored record reads out_of_date until recomputed (project.ts:424; §6).
- A catalogue byte change also moves the report declaration's inputs sha (scripts/surfaces/_schema/seed-report-v2.mjs:585; catText at :56 reads the catalogue). With it, the decl fingerprint line of every golden carrying it moves (104 files at this head). The task-188 precedent is at be89b3751.
- Review size. The rule-lists.json exempt globs (scripts/analysis/rule-lists.json:264) take the goldens, the 127 pair and the loop records out of the review diff. Paths under docs/reports are optional in the review range (scripts/hooks/check-lane-close.mjs:181, :191).

#### 1. Rules quoted first
- INC-6c row (.cursor/MCBYLAWS-QUEUE.md:94, :1301-1303):
- "the one-lot run after an entry, which writes that lot's rows with the stamp of the input used (ST-4)";
- "a planted owner input changes only that lot's rows, each carrying the stamp; every input changes the result in a test";
- "one DB job, no Layer 2 night";
- "No engine rework, no Layer 2 night, no estimates as input" (:1303).
- MB-42 (:765-774): "What: the user inputs the catalogue reads. The app reads the same catalogue rows." (:770); "Done when: each input changes the result in a test." The shadow-dependent part stays after MB-38 (:766).
- MB-42(b), formerly MB-89 (:773-774, :843-848):
- "a one-lot run on a planted user input changes only that lot's rows, each carrying the stamp";
- "re-evaluate one lot after a user input (MF-19)".
- MB-42 note (:768): "each input is an MB-42 item at its increment, no input built early".
- MF-19 D-5/D-6 (Spec 126 :909): the lot-size entry recalculates every option, and its line shows only when the stored results carry the entry's stamp. So a lot-size entry moves that lot's Options 1 and 2 rows by design.
- R4, the table shape (DECISIONS-6c.md:98, quoting DECISIONS-v2.md:361 D-71): "it needs a new table, not a wider check"; "one active row per lot and key, history and revert fields as 305".
- R1 and R2 are ruled (6c.3; MORNING-DECISIONS.md:627, :594).
- A-ST4 (backlog/docs/doc-16 - McStorage-policy-v2.md:79): the owner input is the third trigger of the same store path, and owner rows wait for the MB-38 record.
- A-ST5b (:80) is pending and not approved.
- doc-16 P2 (:31): "first open, track, owner input. Each runs the same compute-and-store path." Line :113: "owner-entered rows stored for that lot on entry (... then the record)".
- Spec 126 §11a.9 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:897-905): "form -> input contract -> McBylaws re-evaluates -> stored, shared results"; FE-20 "verified > user > City".
- R+25 (doc-9): an unanswered lawfully-existing status means relief applies, with disclosure.
- The approved McProof key (2026-11-13) governs every renovation number. Changing an oracle case is a ruling (.cursor/MCBYLAWS-QUEUE.md:107); this card changes none.
- RR-0944 (MORNING-DECISIONS.md:4930-4933): six costs to build. task-79 built them. This card computes the area rows they name for a lot with owner input (§2.4, T1 (f)).
- RR-0477: a database step stays on its own card (task-100, task-163). RR-0709: dev only on the operator's typed GO.
- RR-0744 and RR-0544: one larger card; task-98 is joined here.
- RR-0962: every fold goes through the new tool (backlog-fold.mjs).
- Size: docs/specs/00-architecture/137_mcqueue.md:209 (§7.1). RR-0968: expand the size first, and add a card only as a last resort.

#### 2. What is built
#### 2.1 The store: migrations/342_parcel_owner_inputs.sql (ids/mig-342, claimed)
- Form: the header in the 305 form (SPEC LINK 126 §11a.9, 114 §2), BEGIN ... COMMIT, then a comment-only DOWN.
- Header text: WRITTEN, NOT APPLIED here: J6 (task-100) rehearses it, the operator's typed GO (task-163) applies it. The header also says that a later key added by a migration ships its TypeScript key map in the same commit as that migration.
- Table parcel_owner_inputs:
- id bigserial PK;
- parcel_id integer NOT NULL REFERENCES parcels(id);
- input_key text NOT NULL;
- value_num numeric(12,2) NULL;
- value_word text NULL;
- source text NOT NULL DEFAULT 'user';
- entered_at timestamptz NOT NULL DEFAULT now();
- entered_by uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL;
- status text NOT NULL DEFAULT 'active';
- reverted_at timestamptz NULL;
- reverted_by uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL.
- CHECKs:
- key: input_key IN ('footprint_m2','storeys','basement','empty_lot','lawfully_existing_status');
- one named shape CHECK per key, in the 324 form (migrations/324_parcel_user_inputs_width_depth.sql:11). Each value side is written with IS NOT NULL or IS NULL, so a NULL side is refused:
  - footprint_m2: input_key <> 'footprint_m2' OR (value_num IS NOT NULL AND value_num > 0 AND value_word IS NULL);
  - storeys: input_key <> 'storeys' OR (value_num IS NOT NULL AND value_num > 0 AND value_num * 2 = trunc(value_num * 2) AND value_word IS NULL);
  - basement: input_key <> 'basement' OR (value_word IS NOT NULL AND value_word IN ('none','unfinished','finished') AND value_num IS NULL);
  - empty_lot: input_key <> 'empty_lot' OR (value_word IS NOT NULL AND value_word IN ('yes','no') AND value_num IS NULL);
  - lawfully_existing_status: input_key <> 'lawfully_existing_status' OR (value_word IS NOT NULL AND value_word IN ('yes','no') AND value_num IS NULL);
- source = 'user';
- status IN ('active','reverted');
- (status = 'reverted') = (reverted_at IS NOT NULL).
- Indexes:
- unique (parcel_id, input_key) WHERE status = 'active';
- history (parcel_id, input_key, entered_at DESC);
- entered_by WHERE NOT NULL.
- RLS and grants: ENABLE ROW LEVEL SECURITY with no policy (Class B), and REVOKE ALL ON parcel_owner_inputs FROM anon, authenticated (precedents 335:43, 337:45; D-86).
- No logic variables, no switch, no backfill. Nothing in 342 names an object of 343, and nothing in 343 names one of 342.
- The words equal the building-types.json renovation words (words.basement, words.lawful; scripts/seeds/bylaw/building-types.json:290, :306). The T2 test asserts this.
- The semi keys (wall distance, semi/detached answer) are not admitted. They are task-213's, at increment 7, with its own migration (§11).

#### 2.2 The read and the stamp (read-stored.ts, project.ts)
- RECORD_INPUT_SQL stays one static statement, still matched by AS read_at, and still returns exactly one row. It returns:
- read_at;
- input_stamp, the stamp over every row of the lot, active and reverted. Each table (parcel_user_inputs for lot_area, and parcel_owner_inputs) contributes the greater of its newest entered_at and its newest reverted_at, and the two results go into GREATEST, which skips NULL. A revert of any entry, including an older one, therefore moves the stamp;
- lot_area_sqm, the active lot_area value_sqm;
- owner_input: json_object_agg(input_key, value) over the lot's active rows, or NULL.
- RecordInputs (:153) gains lot_area_sqm: number | null and owner_input: OwnerInput | null. The mapping tolerates an absent key in the read row and reads it as null, so scripted read rows without the new keys still map.
- The mapping, in TypeScript beside readRecordInputs:
- footprint_m2 and storeys are parsed to numbers;
- basement and lawfully_existing_status stay words;
- empty_lot 'yes' becomes true and 'no' becomes false;
- an unknown key throws (fail closed). The message names the key and carries no row content, and the throw propagates to the caller (read-stored.ts:246).
- readStoredRecord (:248) and the stale check (project.ts:426) keep their logic. project.ts changes only its input text (:413): The owner entry changed after these numbers were computed: the newer entry is not in them. No test pins the old wording.
- A house entry or a revert now moves the lot's stamp, so a record built before it is never served as current and is recomputed (P4). content_sha does not move with the stamp: it covers row content only.

#### 2.3 The one-lot compute hands the entries to the core (report-compute.ts)
- computeLot also reads the LotSizeRead from readLotSizeRead(pool, parcelRef) (lot-size-entry.ts:213), one more statement.
- After the batch row is read, computeLot sets two request fields on that one row and on no other:
- owner_input, when inputs.owner_input is not null;
- entered_lot_area_m2 = effectiveLotSize(read).sqm (lot-size-entry.ts:235, the one FE-20 precedence), only when its provenance is user. A verified provenance returns the City value, so only user is forwarded.
- No second precedence is written. The batch runner never sets either field.
- When owner_input is set, computeLot fails closed on a nonzero census count. It reads the counts materializeRows returns (out.matched: numbers_without_trace, closure_violations, status_outside_closed_set, flags_missing, not_buildable_with_value; core :525, :535). A lot with no entry is unchanged.
- The C6 and C7 fences of src/tests/customer-report-compute.logic.test.ts:
- '@/lib/parcels/lot-size-entry' joins STATIC_OK (:263);
- no new comment in report-compute.ts uses the C7 words (building-types, gfa_, setback, FSI; :311).
- The pool mocks of customer-report-compute (:100) and report-compute-phases (:80) script the extra statement.

#### 2.4 The core (the core file, renovation.js)
- sourceOf (:703):
- carries owner_input: r.owner_input ?? null;
- geometry.lot_size_sqm takes r.entered_lot_area_m2 when that is a number, else p.lot_size_sqm.
- The core header comment names the two request fields (owner_input, entered_lot_area_m2) and says the batch never sets them.
- Nothing else reads the entry. The Layer 2 cells and the permission words stay on the City record (no Layer 2 night).
- renovation.js gains one export, renovationInputs(input, settings). It is pure, reads the same input shape as renovationResults, and adds no literal (arm L).
- Per renovation type, using renovation.ids[i] ↔ renovation.rows[i], it returns one of:
- { refusal: {status, reason, flags} }, when renovationResults' row for that type is not computed (needs_user_input, vacant_lot, the house-row reason, basement_exists, basement_not_unfinished, no_basement);
- { facts }, named by the new building-types.json renovation.facts map:
  - ex_footprint_m2 and ex_storeys;
  - ex_has_basement (1 unless none) and ex_basement_unfinished;
  - ex_zone_r;
  - reno_relief (0 or 1, from one shared reliefOf, which renovationResults also uses);
  - env_footprint_m2, env_gfa_m2, env_storeys and env_units_max.
- A not-computed units_max becomes the 188-proven form {not_evaluated: <words.reason.units_max_not_stored>} (the form evaluate-l3.mjs:455-458 reads).
- A lot with a null City area and an entry: every renovation row carries the status and reason of gfa_max_m2, with value null.
- oneParcel (:453-505), for a renovation type when source.owner_input is set:
- the envelope is the perType rows of envelopeTypeFor(false), detached_house (the M-415 seam), with field ids from the new renovation.envelope_rows map;
- envelope status and reason are those of gfa_max_m2;
- lot frontage comes from geometry; the zone class comes from the core's existing reader (proof P5);
- settings are the values rows.js reads (catalogueLib.settingVals, rows.js:305), never a literal.
- buildParcelRows (:178-191) passes parcelInput.facts, so rows.js:353 reads them with no rows.js edit.
- The refusal override: when parcelInput.refusal is set, each runAllRows result becomes {row, status, reason, value: null, flags}, with its own switches and clauses, before dbRow.
- It applies only to a result that is not already switched_off:*, so a switched-off reading and the later-increment drop (rows.js:452, :563) are kept.
- The refusal words come from building-types.json renovation.words.
- All six renovation types are computed as the key has them, renovation_basement_new (RB) included. RR-0944 disregards the new basement for cost only.
- Increment 7 is not pulled forward: half_lot stays false in the step, and no semi input is read.
- No rows.js edit.

#### 2.5 The one catalogue fix (layer3-catalogue.json)
- reno_fsi_room_m2 (:346) becomes max(0 m2; l2(fsi) × lot_area_m2 − reno_existing_gfa_m2).
- The renovation types decode the detached_house cells, so this is the same quantity the fact env_fsi_cap_m2 described.
- An unregulated FSI cell then stores status unregulated, which is the key's no-FSI-cap reading. reno_addition_gfa_m2 keeps the smaller room.
- The fact env_fsi_cap_m2 (:191) is removed, because nothing reads it any more (git grep finds no other reader).
- No other row, fact, switch or word changes; no oracle case changes.

#### 2.6 Seeds data (building-types.json)
- The renovation block (:254) gains:
- facts: the ten fact ids above;
- envelope_rows: { F_m2: footprint_max_m2, G_m2: gfa_max_m2, S_storeys: storeys_max, units_max: units_max }.
- No other key moves.

#### 2.7 The offboarding record (the 305 and 335 form)
- 342 adds two auth.users foreign keys (entered_by, reverted_by, ON DELETE SET NULL). So the table's row joins the offboarding sweep descriptor (scripts/surfaces/estate_other/F93/jobs/job_offboarding_sweep_30day.descriptor.json, beside the 305 row at :143).
- The matching census row goes into scripts/surfaces/_schema/census/jobs.json (beside :1053). The census rows equal the descriptor rows.
- Precedents: c2f4bc3fc (305) and 4b1482035 (335).

#### 3. Data source and when it holds a value (trap 8)
- owner_input: from the active rows of parcel_owner_inputs.
- Writer: the entry route, not built here (task-138, §11).
- So the table holds no row on dev after the GO; values come only from tests and the test-stack rehearsal.
- entered_lot_area_m2: from parcel_user_inputs through readLotSizeRead, written by the MF-19 route, which stays off (user_lot_size_entry_enabled = 0, 305 header).
- computeLot runs only while MAXBLD_WEB_LIVE is true; it is false (maxbld-web.ts:22).
- The one-lot compute computes renovation rows, and no table stores them yet:
- the batch has no owner input, so parcel_maxbld_scenarios never holds one. The cost step's six renovation lines stay not_evaluated:no_area_row on every lot (compute-parcel-cost-estimates.js:50; parcel-cost.js:523);
- the record stores only page types (project.ts:387).
- They reach the record automatically when Option 7 joins the page table (task-138), and are priced at open by task-277.
- The INC-6c done line (writes that lot's rows with the stamp) is met on the record path:
- the record stamp is written now;
- renovation rows are stored when task-138 binds Option 7;
- A-ST4's otherwise arm applies because A-ST5b is pending.
- A house entry keeps the content_sha of the planted lot's Options 1 and 2 record rows. A lot-size entry changes those rows through the lot area (gfa_max_m2, MF-19 D-5/D-6). Both take the new input_stamp.
- The lot-size flag lotSizePageFlags (lot-size-entry.ts:258) compares a results stamp to the lot-size entry's own entered_at. Its caller must therefore pass a lot_area-only stamp, not the combined record stamp. It has no src caller today, so there is no code change here (task-138 note, §11).

#### 4. Tests first (commit C red, then D green; npm run test -- <named files>, never the whole suite)
- T1 src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts:
- (a) The key through the step:
  - each real golden lot of the examples runs through materializeRows with owner_input planted. Every reno_* row equals the key at 4 dp, and every refused row carries the key's status, reason and flags. Where a catalogue row carries the key's caveat or disclosure field, the row's value is asserted too;
  - the nine half_lot examples (L-A0399, V-A0399-FIN, E9, E10, E11, S-A0179, N-A0399-NOBS, N-A0553, N-A0561) also run. Their six area-row pairs, and every row that does not read half_lot, equal the key. Only the semi-only disclosures stay with task-213;
  - the synthetic examples run through runAllRows with renovationInputs' facts. The harness gives an fsi cell of 1 and a lot area equal to the cap, or an unregulated fsi cell when the cap is null;
  - a real-lot key cap equals G; a real-lot envelope that differs from the key is a STOP (an oracle ruling), never a fold.
  - T1 asserts no relation between back and back and up. The key has back uncapped and back and up capped; L-A0175 back is 52.18 against 7.892.
  - Derived invariants, labelled derived (none changes a key value): reno_expand_gain_m2 >= reno_addition_gfa_m2, and reno_expand_gain_m2 = max(0, G − reno_existing_gfa_m2).
- (b) Each input changes the result, one case per input (task-98), on A0175:
  - footprint 72.68 → 80 moves reno_existing_gfa_m2;
  - storeys 2 → 1.5 moves it too;
  - basement unfinished → none turns renovation_basement_new computed and renovation_basement_finish not_applicable;
  - empty_lot yes, with a footprint also planted, gives not_applicable vacant_lot on all six types (the engine reads vacant first, renovation.js:56);
  - lawfully_existing_status no with footprint 110 (above F 98.77, frontage 7.61) moves reno_up_plate_m2 from 110 to 98.77. This case is labelled derived, not key;
  - the unanswered-status case: status absent, footprint above F, frontage within the relief setting. Relief applies (plate 110), and the disclosure word relief_71_1_precondition_taken_as_holding is carried where the row carries one;
  - a derived boundary pair: frontage equal to the relief setting gets relief, and one step over gets none. The value is read from the settings seed, and the case is labelled derived;
  - an entered lot area moves gfa_max_m2 on detached_house where FSI binds;
  - a lot with a null City area and an entry: every renovation row carries the status and reason of gfa_max_m2, value null.
- (c) Only that lot, with whole rows deep-compared (every column of each step row, not only content_sha):
  - (c1) a house entry only: two lots in one materializeRows run, one planted. Every row of the other lot, and every non-renovation row of the planted lot, deep-equals a run with no entry. Renovation rows appear only for the planted lot;
  - (c2) a lot-size entry only: gfa_max_m2 on detached_house of the planted lot moves, no renovation row exists (ST-4), and every row of the other lot deep-equals a run with no entry.
- (d) The no-cap proof: on H-A0097, reno_fsi_room_m2 stores unregulated with value null, and reno_addition_gfa_m2 equals the key.
- (e) Data locks:
  - every renovation.facts value is a declared catalogue fact; the facts map keys follow renovation.ids order;
  - every fact sourced from request.owner_input or the M-415 seam is in the map;
  - renovation types follow detached_house in building-types.json rows;
  - envelope_rows has exactly F_m2, G_m2, S_storeys and units_max, each a field id of the detached_house perType rows;
  - no catalogue row listing a renovation type reads a neighbour fact (user_n, nbr_*, own_n, ring facts, named from the catalogue, not retyped).
- (f) The cost-line area rows (task-79, RR-0944): for A0175 with owner_input planted, the rows include each (building_type, field_id) pair named by the six Part R lines of SCENARIO_COST_LINES (parcel-cost.js:416-421), read from the module, not copied. With no owner input, none of them is present.
- (g) One renovation switch off: its rows read switched_off:<id> with the planted entry, and the refusal override does not replace that reason.
- T2 src/tests/migration-342-parcel-owner-inputs.infra.test.ts (file text):
- BEGIN and COMMIT; the 11 columns; every CHECK in its IS NULL / IS NOT NULL form; the three indexes; RLS on; no CREATE POLICY; the REVOKE line; a comment-only DOWN; the words equal the seed; the header names J6 and the GO.
- Plants, each red: a key CHECK naming wall_distance_m; storeys without the half-step test; the basement list without finished; a shape CHECK with a bare value_num > 0 and no IS NOT NULL; no partial unique index; a CREATE POLICY; the REVOKE missing.
- T3 src/tests/db/parcel-owner-inputs.db.test.ts (live DB, skipIf; every write in BEGIN ... ROLLBACK):
- (a) exact columns, foreign keys and indexes;
- (b) Class B, zero policies, and no table grant to anon or authenticated;
- (c) each good value is accepted. Refused: footprint 0 and −1, storeys 1.3 and 0, a NULL value, basement 'maybe', empty_lot 'true', lawfully_existing_status 'unknown', the key wall_distance_m, source 'admin', and reverted without reverted_at;
- (d) a second active row for the same lot and key gives 23505. After a revert a new active row is accepted. The correction case: a revert, then an insert, in one BEGIN … COMMIT leaves one active row and one read;
- (e) readRecordInputs:
  - no entries reads input_stamp, owner_input and lot_area_sqm all null;
  - a house entry alone sets the stamp to its entered_at and the owner map;
  - a newer lot_area entry sets the stamp to the newer of the two, and lot_area_sqm is read;
  - a reverted entry is never read into owner_input, and its reverted_at moves the stamp;
  - the statement returns exactly one row with zero, one and five active keys;
- (f) records written for lots A and B (writeLotRecord), then a plant on A: A's current stamp differs from its record's, and B's equals its record's.
  - Revert-older case: plant footprint at t1 and storeys at t2, write the record, revert footprint. The current stamp differs from the record's stamp, and the record recomputes.
  - The recomputed record rows of A differ from the earlier ones only by the input_stamp column for a house entry that moves no row content.
- T4 src/tests/report-compute-owner-input.logic.test.ts (pool mocked as in customer-report-compute):
- no entry: the batch row reaches the core with no owner_input and the City area;
- a lot-size entry: entered_lot_area_m2 is set (user over City); a verified source forwards nothing;
- house entries: the typed owner_input object is set;
- with the switch off, nothing is read;
- a real-dispatch arm: the pool returns owner entries and computeLot runs the real core. Its rows hold the six area-row pairs of T1 (f). Without an entry it gives 443 rows. The batch arms (runner-plan, determinism) remain the lock that the batch never sets owner_input;
- the unknown-key case: the scripted owner row holds an unknown key. readRecordInputs throws a message naming the key and no row content, and the throw propagates (no miss, no page);
- the census case: when owner_input is set, a renovation number with no trace makes computeLot fail closed;
- the planted lot's record rows differ from the unplanted run only by the input_stamp column for a house entry.
- supabase/tests/rls_class_b.test.sql: parcel_owner_inputs reads zero rows and has no policy (the MF-19 and ST.P1 arms). select plan(10) at :9 becomes plan(12) for the two added arms.
- src/tests/factories.ts gains typed builders for an owner-entry row and for RecordInputs, used by T3, T4 and the updated tests (no inline literals).
- Proof first, at C (the 188 form, a throwaway probe reverted before C commits):
- P1: arm L shows zero excess on renovation.js and the core;
- P2: validateCatalogue returns [] on the edited catalogue;
- P3: (d) above on the evaluator;
- P4: the refusal override keeps row ids, units and switches;
- P5: name the core's existing zone-class reader (no new parser).
- Any refusal is a STOP; there is no other route without a ruling.
- Re-pins and edits of existing tests (each red at C or a typecheck stop, green at D):
- layer3-catalogue.logic.test.ts PINNED_SHA catalogue (now 8e9734ee...) and buildingTypes (now d25cb4d6..., :73). switchboard is asserted unchanged.
- src/tests/src-sql-ledger.logic.test.ts:381: 'parcel_owner_inputs' is inserted in sorted place in the uncatalogued list (after parcel_lot_view, before parcel_report_records), with a dated comment in the form of :379-380.
- src/tests/customer-report-compute.logic.test.ts: STATIC_OK (:263) gains '@/lib/parcels/lot-size-entry'; the pool script (:100) answers the lot-size read.
- src/tests/report-compute-phases.logic.test.ts: the pool script (:80) answers the lot-size read.
- The typed RecordInputs literals gain the two fields: report-record.logic.test.ts:150, report-record.infra.test.ts:103, customer-report-read.logic.test.ts:614, parcels-tracked.infra.test.ts:447.
- rls_class_b.test.sql plan(10) → plan(12).
- Row counts are unchanged, because the batch has no owner input: determinism 397, runner-plan 2 × 443, runtime-loader 25 × 443, customer-report-compute 443, increment5-work-guard W3.
- Green by grep (any other red is a STOP):
- golden-25, determinism, runtime-loader, runner-plan;
- increment5-work-guard; increment5-split-speed W6;
- every increment6-* test; coa-mechanism;
- customer-report-compute, report-compute-phases, customer-report-read, report-record (logic and infra), parcels-tracked.infra, parcels-lot-size-route.infra;
- task-79's tests, unchanged and green, because none reads a row this card produces:
  - src/tests/parcel-cost-scenario.logic.test.ts (the 400-line no_area_row count :98-107, COST-9 :181, Part R from :284);
  - src/tests/compute-parcel-cost-scenario.logic.test.ts (refused 19, :150-165);
- src-sql-ledger (the test and the ledger);
- system-map.infra (src/tests/system-map.infra.test.ts:30);
- report-schema, new-row-zero-code.golden, surface-registry.infra, and the stale-scorecard test.

#### 5. Generated outputs (each --write is followed by its --check; one end gate runs every --check again before the loop record)
- In order, after the seeds are final:
- node scripts/generate-bylaw-layer2-input.mjs;
- node scripts/analysis/phase3/generate-amendment-index.mjs.
- Then a hand re-bind of table_version only (every other byte equal, else STOP), from edc07d99... to the new value:
- inputs.table_version in expected-172.json:17 and expected-4d.json:17;
- the top-level table_version in MB-27L2-G-STOR.json:29.
- The task-188 precedent (da969d998, folded be89b3751).
- node scripts/surfaces/_schema/seed-report-v2.mjs:
- report-v2.decl.json moves one line, the inputs sha (inputs_sha256_16). No line number is cited here, because task-521 is changing that file;
- catalogue-fields.json is expected unchanged (reno_fsi_room_m2 at :1115-1122 carries no expression).
- node scripts/analysis/report-schema.mjs --check: the schema md, json and types and the sample are expected unchanged; on a move, --write.
- node scripts/analysis/report-fields.mjs --check: the inventory pair is expected unchanged.
- Its inputs (docs/reference/maxbld-report-field-inventory.md:91-110) name none of this card's files.
- scripts/lib/parcel-cost.js is not edited. A byte change would move its inventory sha line (:104) and pull the pair onto this card.
- On a move, --write, and the pair joins the Files line.
- node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check: expected unchanged; a move is a STOP.
- npx tsx scripts/surfaces/report-capture.ts, then npx tsx scripts/surfaces/report-page-capture.ts, each then --check. These are the named writers of the goldens and web_landing.sample.json (trap 9).
- Golden gate: exactly one changed line per file against the lane's merge base, the report-v2.decl.json fingerprint; anything else is a STOP. That line is a rebuilt member (backlog-fold.mjs REBUILT_MEMBERS :529).
- A failure of these writers on the launch head is a STOP. Precedents: RR-0930's failed 522 attempt; the 188 fold's step 1 crash; the task-519 step-2 writer failure (MORNING-DECISIONS.md:5039).
- node scripts/analysis/src-sql-ledger.mjs.
- node scripts/generate-bylaw-handbook.mjs --check: 0 bytes. This is the proof that Spec 133 is unchanged.
- node scripts/analysis/spec-split-check.mjs --check (the third arm, .husky/pre-commit:45), in D and in the end gate.
- The 29 scorecards: node scripts/analysis/step-validate.mjs --step=<slug> --fast --write, one per file.
- Row 1 moves the migration count by one, 324 → 325. This card is the second of task-79 and task-97 to fold, so it makes the re-pin. A value at launch other than 324 is a STOP and a re-read.
- Any other row moving is a STOP.
- schema.ts and relations.ts (src/lib/db/generated/):
- the parcel_owner_inputs block is hand-written in the introspect form of the 341 and 335 blocks (b8ccecc2a, bd4cfbad8), because the lane runs no database (RR-0477);
- J6 runs npm run db:generate (drizzle-kit introspect, package.json:18) and diffs the block (§7);
- then scripts/violations/generate-surface-registry.mjs writes the 127 pair.
- The loop record docs/reports/loop-records/1/round-94.json (scripts/analysis/mcbylaws-loop/loop-gate.mjs) is written once, last (trap 11).

#### 6. Commits and order
- O1, the orchestrator (before launch):
- claims MF-129 and round-loop1-94 (mig-342, round-260 and round-261 are already claimed);
- renumbers task-485 from MF-129 to MF-130 (its Files line and plan). The first mkdir claim holds;
- one queue commit:
  - the MB-42 dated note naming this card and migration 342;
  - the MF-129 row after the MF-128 row (:526), with MCFRONTEND-QUEUE.md:5 moved to Next free id MF-130;
  - the INC-6c status (:1302) and a dated note on the INC-6c row: the done line is met on the record path, and the split of the entry sheet to task-138 is recorded under RR-0744;
  - the MB-94 dated note (after :806): the cost step's six renovation lines stay no_area_row after task-97 too, and the parcel-cost.js :415 comment is stale (task-277 corrects it);
- dated notes on task-98, task-138, task-213, task-100, task-163, task-485, task-132, task-277 and task-504 (§7, §8, §11);
- names the dev recompute owner: a line on task-504 (the dev re-run card), or a new database card in its form (RR-0709 item 2), ordered after this card;
- writes the Description and the Files line; runs plan review; OPT (RR-0695).
- After launch only the lane writes its card (Spec 137 practice 1, :154). A board edit of the card after the branch point refuses the fold (R6, backlog-fold.mjs:505-509) until the lane merges the named board commit.
- A: prereg-MF-129-1.json and MF-129.json, with the task file.
- docs(135_mcfrontend_decisions_register): MF-129 prereg and panel record (task-97 commit A)
- B: prereg-MB-42-1.json alone, with the task file.
- rules[] holds ruled rows only.
- Expected moves: no by-law move; renovation rows exist only on a lot with a house entry; a lot-size entry moves that lot's rows through the lot area; the one catalogue expression; table_version re-bound; the cost step's lines unchanged.
- docs(69a_mcbylaw_register): MB-42 prereg 1, committed alone with the task file (task-97)
- The fold tool lands A and B as steps 1 and 2 (the pre-registration walk; precedent 5d95ed2b2). Trailers: one McBylaws-Task (MB-42) and one McFrontend-Task (MF-129) at most (R7).
- The lane writes no queue line; queue lines are the orchestrator's (O1).
- C: T1 to T4, the rls arms, the test re-pins and the proof P1-P5, red; red.out saved.
- The four new test files are checked against the chk3 component globs; tests take no row (scripts/analysis/policy-checks/chk3-nothing-new.mjs:23).
- D, in this order:
- building-types.json → catalogue → renovation.js → core → read-stored.ts → project.ts text → report-compute.ts;
- migration 342 → rls arms → offboarding descriptor and census rows → Spec 114 §2 dated note (Class B, the grants revoked, the ST.P1 form; it adds no Target Files path);
- re-pins and factories → §5 generators → schema.ts and relations.ts and the 127 pair;
- the gate:
  - npm run typecheck;
  - npm run sql:lint on 342 (package.json:36), its exit code recorded. A missing sqlfluff on the host is a note, and J6 is the first parse;
  - the test runner's related run on read-stored.ts and report-compute.ts (shared src/lib modules, docs/specs/00_engineering_standards.md:226), its result recorded. A red outside the green list is a STOP;
  - validate-migrations and check-migration-down-comments (scripts/hooks/);
- a PASS/FAIL list against the diff → the end gate → the panels: D carries docs/reports/panels/MB-42.json, as da969d998 carried MB-120.json → the loop record, last.
- feat(78_optimal_lot_configuration): MB-42 owner inputs: the house details store, the one-lot run reads the entries, renovation rows from the catalogue (task-97)
- E: the 29 scorecards, row 1 (324 → 325).
- Then: the station, the output review in parts (§9), a separate grounder.
- Stored reads and the hold:
- Every stored read (Tracked Lots tracked.ts:42, :195; the lookup; the lot-size trigger) runs RECORD_INPUT_SQL through readRecordInputs (read-stored.ts:252). On a database without 342 it throws.
- No to_regclass guard is added. A guard would need a second probe statement on the read path, because Postgres resolves the relation when the statement is analysed (derived, not run).
- The order is therefore a recorded precondition: the lane writes BUILT only after (a) task-100 records J6 with T3 run and zero skipped, and (b) task-163 records 342 applied on dev.
- The scheduled fold job (backlog-fold.mjs --next) folds any closed lane by itself, and its only hold is the operator's global STOP file. That is why the close itself is held.
- After the fold and until the dev recompute, stored records read out_of_date (the seed change moves catalogue_sha and building_types_sha, project.ts:424). That is a miss and is never served (src/lib/parcels/report-page.ts:40-50), as task-188 stated. J6 and the GO apply 342 only; the recompute owner is named at O1.
- Before the close: the lane merges the board commit the orchestrator names, before its last station run (Spec 137 practice 1, :154). The close proves the fold against the board (check-lane-close.mjs:1107-1108, foldProof).
- The fold: backlog-fold.mjs (RR-0962).
- No push meanwhile (Spec 137 §7.5).
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token appears in any subject or trailer (trap 3).

#### 7. The DB job hand-off (task-100 J6, task-163 GO)
- J6 is read as after push 6, which has landed, not as after the inc-6 recapture. It needs no current rows: T3 plants its own lots and rows, and the job is the migration, the introspect, the db test and one size measure. So it does not wait for J9.
- J6 on the test stack, with the real hooks:
- migration 342 alone (migrate.js --only=342). If the stack already holds 343 (task-529), 342 still applies alone. This is the first parse of 342 and of the new RECORD_INPUT_SQL;
- npm run db:generate, diffed against D's hand-written schema.ts block (a mismatch is a job stop and a fix commit on this lane before the close);
- npm run test:db -- src/tests/db/parcel-owner-inputs.db.test.ts, recorded with zero skipped;
- a measured relation size before and after planting five entries on one lot (ST-3; D-4 cap of 5 a day).
- Dev, on the operator's typed GO only: migration 342 (--only=342), in either order with task-530's 343. No row is planted on dev. The MF-19 switch and the web switch stay off (6c.10).
- scripts/analysis/cloud-pre-dispatch.mjs migrations_missing (:156) stays red until 342 and 343 are both applied. That is expected, and no test is affected.
- task-100's planner owns the job folder.

#### 8. Report fields this card feeds, and the cards that share its paths
- Gap rows (task-345 table, docs/reference/maxbld-report-v2-schema.md; no line cited because task-521 is changing that file):
- o7 Max Build Size (the renovation gain is stored only after house details, MB-42, INC-6c): this card builds the engine half, including the six sizes RR-0955 asks for. The rows reach the page when task-138 binds Option 7;
- o7 Cost to Build: not this card. The six lines exist (task-79); task-277 prices at open once the record holds Option 7;
- o7 Add house details: this card builds the store behind the input. The bubble and button stay with task-138, task-137 and task-78.
- No gap row names task-97. The table's text is not changed; report-schema --check stays green.
- Folded and settled: task-518, task-502, task-523 (no shared path); task-522, task-188, task-519 (every base read after them); task-79 (the scorecards, re-pinned here); task-527 (the fold tool, §6).
- task-521 (RUNNING, lane mcreport521):
- shared: report-v2.decl.json, web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/. The schema md and sample are shared only if this card moved them, which is not expected;
- this card edits none of them by hand (writers only);
- order rule: whichever of task-521 and task-97 folds second merges the board and reruns its writers on the merged tree (REBUILT_MEMBERS, backlog-fold.mjs:529). Its one-line golden gate then compares against the merge base, which holds the first card's goldens;
- each card's fold is refused while the other is in output review or grounded (windowRefusal, backlog-fold.mjs:429).
- task-485 (LATER, renumbered to MF-130 at O1): shared read-stored.ts, report-compute.ts, project.ts, src-sql-ledger.json, Spec 114, the schema md and the report-page fixtures. It launches after this card's fold or re-reads every shared cite at its launch.
- task-132 (LATER): shared report-v2.decl.json, web_landing.sample.json, both golden folders, project.ts, and the report-record.logic and customer-report-read tests. The field inventory pair is task-132's, not ours. It launches after this card's fold or re-reads every shared cite at its launch.
- task-528 (tooling, plan review round 2): no shared path. task-531 (Phone lane, Files at its plan): it reaches readStoredRecord (tracked.ts:195). If its Files line names read-stored.ts or tracked.ts, the second to launch re-reads these cites.
- task-529 and task-530 (migration 343 DB cards): no shared file; apply order with 342 is free (§0, §7).

#### 9. Size (MEASURED = git diff | wc -c of the precedent named; GUESS otherwise)
- Method: the review range is the lane diff minus the exempt globs (rule-lists.json:264). Paths under docs/reports and backlog are optional in the range (check-lane-close.mjs:191), so they are counted apart.
- Part 1, about 76,800 GUESS (the engine, the read, the step tests):

| Item | Characters |
|---|---|
| MB prereg | 10,400 MEASURED (188's prereg-MB-120-1.json: 10,449) |
| T1 | 24,500 GUESS (v3's 17,500 plus the F3, F19, F20, F24, F25, F31, F36 cases) |
| T4 | 7,000 GUESS (v3's 4,000 plus the real-dispatch, unknown-key and census arms) |
| migration | 7,500 GUESS (305's add 6,761, plus the REVOKE and the IS NULL shapes) |
| the core | 6,500 GUESS (plus the census check and the header) |
| renovation.js | 4,000 GUESS |
| building-types.json | 2,000 GUESS |
| read-stored.ts | 4,500 GUESS (plus the reverted stamp) |
| report-compute.ts | 3,000 GUESS (plus readLotSizeRead and the census close) |
| project.ts | 400 GUESS (one text line) |
| catalogue | 4,000 GUESS |
| re-pins (layer3-catalogue) | 3,000 GUESS |

- Part 2, about 66,350 GUESS (the store, its proof, the record files):

| Item | Characters |
|---|---|
| T2 | 11,000 GUESS (341's infra test file 10,466, plus the REVOKE plant) |
| T3 | 18,000 GUESS (305's db test file 15,111, plus the F1 and F30 cases) |
| MF prereg | 5,500 MEASURED (188's prereg-MF-123-1.json: 5,501) |
| rls arms | 3,000 (265's 9c0afbaa1: 2,666 MEASURED, plus the plan count) |
| Spec 114 note | 2,000 MEASURED (265's 9c0afbaa1: 2,020) |
| src-sql-ledger.json | 2,700 MEASURED (265's 9c0afbaa1: 2,685) |
| src-sql-ledger test | 1,350 MEASURED (9c0afbaa1: 1,352; 2c0d6d3c0: 1,343) |
| table_version files outside docs/reports | 3,500 MEASURED (188: 1,143 + 936 + 690 + 686) |
| decl and landing sample | 1,400 (landing 901 MEASURED at be89b3751; decl line 500 GUESS) |
| schema.ts and relations.ts | 7,400 MEASURED (341's b8ccecc2a: 4,140 + 3,209) |
| offboarding descriptor and census | 2,900 MEASURED (4b1482035: 1,517 + 1,395) |
| test edits and factories | 7,600 GUESS (two pool scripts and STATIC_OK 2,700; four literals 2,400; factories 2,500) |

- Total in range: about 143,150 GUESS, in two parts under 80,000 each. T2 and T3 sit in Part 2; with them in Part 1, Part 1 would pass 100,000.
- Optional docs/reports paths, about 31,550: the MB-42 panel 3,955 and the MF-129 panel 2,830 (188's MEASURED), MB-27L2-G-STOR.json 701 MEASURED, and the 29 scorecards, row 1, 24,064 MEASURED (c9fbc07ea).
- If a lens takes them, Part 2 passes 80,000. They then form a third part, about 31,550 (RR-0968: expand to a third part before any new card). That is the card's one size ruling (Spec 137:209), asked once.
- Not counted (exempt globs): the goldens (78,112 MEASURED at be89b3751), the 127 pair, the loop record.
- If any part measures over 80,000, stop and ask once (Spec 137:209).

#### 10. Storage
- One table: at most five active rows per lot plus history. No backfill.
- The record rows of an entered lot are rewritten in place (unique key, no growth).
- No renovation row is stored until task-138. parcel_maxbld_scenarios gains no row.
- Measured by J6 (§7).

#### 11. Carried and not built here
- Carried from task-98:
- one red-first test per input (§4 T1 (b));
- its acceptance and process lines;
- R+24 and R+25, the store half.
- Carried from the task-79 fold:
- the row 1 re-pin (§5);
- the six cost-line area rows (T1 (f));
- the MB-94 note correction, with the stale parcel-cost.js :415 comment named for task-277 (§6 O1).
- The INC-6c done line is met on the record path (§3). The MB-38 shadow-dependent part (.cursor/MCBYLAWS-QUEUE.md:766) waits for MB-38. MB-42's the app reads the same catalogue rows (:770) is met because the one-lot run reads the catalogue rows the batch reads.
- The split of the entry sheet, route, contract and switch to task-138 is the orchestrator record OPT-LANE-ENGINE.md §7 (from :339) under RR-0744, whose verbatim words are Proceed with the big board optimization recommendation. The orchestrator dated notes on the INC-6c row and on task-138 record it.
- Ordering rule for task-138: the entry sheet ships only with or after Option 7 joins the page table, since until then no Option 7 row is stored (report-page.ts:41).
- Disclosure homes:
- the caveat and disclosure words (m.158, the lc.32 basement limits, relief_71_1_precondition_taken_as_holding) stay as the key engine and building-types.json renovation.words carry them;
- the P5.12 templates (45 words or fewer) are task-138 and task-277 text;
- the consent copy to the accuracy oracle (lc.29, existing_house_reports, a table that does not exist) goes to task-138.
- Rulings since v2, each placed:
- RR-0944: covered; RB is kept per the key.
- RR-0950: task-277 (the Option 7 text rows).
- RR-0955: the engine half is covered; the size shown in the loading animation is the loading build's question.
- RR-0957: covered by the catalogue as approved (Gut job reads reno_existing_gfa_m2; the two basement rows are equal on an unfinished basement).
- RR-0963 and RR-0964: the mock and the report cards; no report text here.
- Not built, each to a named home:
- the entry sheet, its route (revert plus insert in one transaction; 23505 is already entered, the 409 class; an empty lot with a footprint refused or warned), the contract descriptor, the D-4 controls, its switch and the typed footprint unit: task-138 (R+24, R+25);
- the lot-size flag's caller passes a lot_area-only stamp (lotSizePageFlags, lot-size-entry.ts:258): task-138;
- the semi wall distance and the semi/detached answer (INC-7 B1 and B2): task-213 at increment 7, by its own migration, with its TypeScript key map in the same commit (MB-42 note :768);
- storing Option 7 rows: task-138; pricing the six renovation sizes: task-277 (RR-0934);
- the dev recompute after the seed change: task-504 or a new DB card (O1);
- J6 and the dev GO: task-100 and task-163;
- the inc-semi test-2 dated note (R2) and the A-ST4 text (task-43): orchestrator records;
- no reading row is added (M-481: the stamp is the record column).

#### Known traps
1: applies, §4 and §5: the re-pins are named once each. The layer3-catalogue PINNED_SHA moves in D. The src-sql-ledger uncatalogued list gains parcel_owner_inputs. STATIC_OK gains lot-size-entry. The four RecordInputs literals gain two fields. rls_class_b moves plan(10) to plan(12). Scorecard row 1 moves 324 → 325 in E; task-79 folded first, so this card makes the second re-pin.
2: applies, §5, §2.7 and the Files line: every generated output is named with its writer and exact command. The census row is hand-edited with its descriptor (the 4b1482035 form).
3: applies, §6: ids MB-42 and MF-129 only; the token classes are stated.
4: applies, §0 and §8: every cite is read at one head, 0106f42c6. task-521 is RUNNING and changing the decl, the landing sample, both golden folders and the schema md, so the plan cites no line of them (the gap rows are named by text). task-485, task-132 and task-531 carry the re-read rule.
5: not applicable, this card adds no key to scripts/surfaces/_schema/report-page.json; the goldens move only their decl fingerprint line.
6: applies, §6 C: the four new test files are checked against the chk3 component globs; tests take no ledger row (chk3-nothing-new.mjs:23).
7: applies, §4: every test the change turns red (ledger list, C6 allow-list and pool scripts, the four typed literals, the rls plan count, the catalogue pin) is on the Files line and re-pinned. The green-by-grep list names the rest, task-79's cost tests and system-map.infra included.
8: applies, §3: owner_input reads parcel_owner_inputs (no row on dev until task-138's route); entered_lot_area_m2 reads parcel_user_inputs through readLotSizeRead; the lot-size flag needs a lot_area-only stamp.
9: applies, §5: the goldens and the landing sample are written by report-capture.ts and report-page-capture.ts under the one-line gate against the merge base.
10: applies, the Files line is set once, in the Description.
11: applies, §5 and §6: round-94 is written once, last.
12: not applicable, no page, sheet or admin form changes in this card, so there is no 375px or tablet layout.
13: applies, §2.4 and §11: the stored reason and disclosure words are the approved key's words from building-types.json renovation.words; no page copy is written (P5.12 templates are task-138 and task-277 text).
14: applies, §11: task-98, the task-79 fold's carried items, the plan-review folds placed elsewhere (task-138, task-213, task-504, task-277 notes), the OPT-LANE-ENGINE §7 items, and the 6c.6 and 6c.7 decision rows.

Acceptance:
- Migration 342 creates parcel_owner_inputs: five keys, one active row per lot and key, history and revert, Class B, anon and authenticated rights revoked. It is written, not applied.
- A planted house entry or lot-size entry on one lot changes only that lot's rows and stamp, and every other lot's rows are byte-equal to a run with no entry.
- Renovation rows come from a house entry only, and equal the approved key (the no-cap and half_lot lots included), with the six area rows task-79's cost lines name. A lot-size entry alone gives no renovation row (ST-4).
- For a house entry the planted lot's non-renovation rows are byte-equal; for a lot-size entry they move only through the entered lot area (MF-19 D-5/D-6). Byte-equal means the rows' own bytes, with the record stamp column excluded.
- A revert of any entry moves the lot's stamp.
- Each of the six inputs changes a named row in a test.
- With no entry, no renovation row exists (ST-4).
- Every --check is green, spec-split-check included. Spec 133 is unchanged. Each golden moves by the decl fingerprint line only. Scorecard row 1 reads 325.

Questions: none for the operator. The plan grounder ruled the four planner points (hold the close; no storing here; RB kept; T1 (f) kept). Later: only the typed GO (task-163) and, if a part measures over 80,000, one size ruling (RR-0968: a third part first).

Plan review round 1: 66 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-97/GROUNDER-PLAN.md; triage docs/reports/reviews/task-97/TRIAGE-PLAN.md
plan-compliance-agents-s7-s11#1 MED folded Each value side is w
plan-compliance-bylaw-133-p1#1 MED folded the nine half_lot ex
plan-compliance-inc-6c#1 HIGH folded A lot-size entry cha
plan-compliance-ms-6c#1 MED folded Byte-equal means the
plan-compliance-step-132#2 MED folded a real-dispatch arm:
plan-compliance-step-132#4 MED folded the planted lot's re
plan-engineering-eng-all#4 MED folded J6 runs npm run db:g
plan-engineering-eng-all#5 MED folded npm run sql:lint on
plan-error-paths#1 HIGH folded input_stamp, the sta
integration#1 HIGH folded 'parcel_owner_inputs
integration#2 HIGH folded '@/lib/parcels/lot-s
integration#3 HIGH folded A planted house entr
integration#4 MED folded The typed RecordInpu
integration#6 HIGH folded A revert of any entr
integration#7 MED folded So the table's row j
integration#8 MED folded whichever of task-52
integration#9 MED folded renumbers task-485 f
regression#1 HIGH folded a reverted entry is
regression#2 HIGH folded REVOKE ALL ON parcel
regression#4 MED folded It applies only to a
regression#5 MED folded computeLot fails clo
regression#7 HIGH folded (c2) a lot-size entr
regression#8 MED folded After the fold and u
regression#9 MED folded The matching census
regression#10 MED folded The INC-6c done line

## Implementation Notes
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Option 7 owner inputs. Joined into it: task-98 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md section 7, from line 339 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

Dated note 2026-12-08 (orchestrator, not a ruling): PLAN-97-v2 is written and re-pointed to board head 4bf47d38c (~/Buildo-scratch/lanes-20261208/planners/PLAN-97-v2.md; card setup items and owed notes in planner-97-v2-tail.txt beside it). Not yet on the card and not yet reviewed. The planner's launch condition: task-519 is folded first, because task-519 (RUNNING, lane mcreport519) changes read-stored.ts and project.ts, which this plan cites and edits (Spec 137 section 7.6 trap 4). The plan review runs when task-519 has folded, and the launch follows in the same sitting. Operator questions: none.

Dated note 2026-12-08 (orchestrator, not a ruling): PLAN-97-v3 is on the card, re-pointed to board head c93a1e7a8 after the folds of task-519, task-527 and task-79 (planner hand-back ~/Buildo-scratch/lanes-20261208/planners/planner-97-v3.txt.last). This replaces the note above that says the plan is not yet on the card and that the launch waits for task-519. The planner's open questions (hold the close for task-163's dev run; no storing of the entered lot's renovation rows here; the basement-new row kept per the approved key; the six-area-row test kept) go to the plan grounder.

Dated note 2026-12-08 (orchestrator; plan grounder Sonnet-Rule-PG97, F3 and F4; MF-19 D-5/D-6, Spec 126 :909; INC-6c row .cursor/MCBYLAWS-QUEUE.md:94): a lot-size entry recalculates every option of that lot, so its Options 1 and 2 rows move through the lot area; a house entry leaves them byte-equal. Byte-equal reads as the rows' own bytes, with the record stamp column excluded. #10 and #12 are replaced to say so.

Dated note 2026-12-08 (orchestrator; Sonnet-Rule-PG97, F21; RR-0934): #11 is read as follows. The six area rows are computed and asserted in the one-lot compute (T1 (f)), stored when task-138 binds Option 7, and priced at open by task-277. The cost step's lines stay no_area_row until then.

2026-12-09 taken on the board at lane launch (lane mcengine97, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine97, branch wf2/mcengine97), RR-0240

2026-12-09 taken on the board at lane launch (lane mcengine97, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine97, branch wf2/mcengine97), RR-0240

2026-12-09 lane mcengine97 session 1, commit A (records only): launch bases re-read. Plan head 0106f42c6 to lane head 11c471836 changes no code, seed, test or generated path (git diff --name-only shows backlog/, docs/reports/reviews/ and one .cursor/MCFRONTEND-QUEUE.md line of task-531 only), so every plan cite stands as read at 0106f42c6. prereg-MF-129-1.json (round 260, ids/round-260) and docs/reports/panels/MF-129.json are written by a script that copies every CoA total from prereg-MF-122-1.json (round 263, the newest prereg on this tip). Rules: FE-05, FE-06, FE-18, FE-19, FE-20, FE-24, FE-30 (all RULED in Spec 135). Not found at launch: the O1 queue commit of plan section 6 (the MF-129 row after MF-128 with the Next free id line moved to MF-130, the MB-42 dated note, the INC-6c status and note, the MB-94 note) is not on the board at 11c471836; the lane writes no queue line (plan section 6), so it is owed to the orchestrator before the push-time id check.

2026-12-09 lane mcengine97 session 1, commit B: prereg-MB-42-1.json (round 261, ids/round-261), increment "1" as prereg-MB-120-1.json, committed alone with this task file. Rules: M-158, M-192, M-196, M-211, M-415 (RULED in Spec 69a, read with cite-parse.mjs isRuled). Recorded deviation from a first reading: the Spec 131 rows LC-24, LC-25 and LC-26 read OWED in the register parse, so they are not rules tokens; the plan and the tests carry them. Pre-registered by-law moves: none; every CoA total copied by script from prereg-MF-122-1.json (round 263).

Dated note 2026-12-09 (lane mcengine97 session 4; plan correction as a lane correction, per oracle ruling O97C, grounder Sonnet-Rule-O97C, not an operator ruling; no new operator words). The commit C STOP of session 3 (env_units_max) is resolved by existing text, not by an oracle change: the key's exporter reads the detached_houseplex row units_max (~/Buildo-scratch/mcbylaws/inc6/mcproof/landed/export-lots.mjs:37, re-read by the lane), ANSWER-KEY.md:57 "the RI cap stays 4 on every class" and DECISIONS-v2.md:256 (Q-3). The key, examples.json and every oracle case are untouched. Corrections to PLAN-97-v4 (prior text kept above): section 2.4 "envelope_rows: { F_m2: footprint_max_m2, G_m2: gfa_max_m2, S_storeys: storeys_max, units_max: units_max }" and section 2.6 read: envelope_rows holds F_m2, G_m2 and S_storeys on the detached_house rows, and a separate units_row {type: detached_houseplex, field: units_max} gives env_units_max. T1 (e) "envelope_rows has exactly F_m2, G_m2, S_storeys and units_max, each a field id of the detached_house perType rows" reads: exactly F_m2, G_m2 and S_storeys, each a field of the detached_house rows, and units_row names detached_houseplex units_max. The catalogue fact env_units_max source text (layer3-catalogue.json:193) is corrected to name the detached_houseplex row (a text change; no value moves). Section 2.5 "An unregulated FSI cell then stores status unregulated" and T1 (d) "reno_fsi_room_m2 stores unregulated" read unlimited: A0097's fsi cell is kind unlimited (10.20.40.40(1)(B)), evaluate-l3.mjs:332 and rows.js:186 store status unlimited, value null; reno_addition_gfa_m2 still equals the key. The committed prereg-MB-42-1.json names no units source row (its rules[] and moves are unchanged, so no new prereg is owed); its $comment and oracle line T1 (d) say unregulated for the FSI word, read as unlimited by this note (the prereg file is not edited).

Dated note 2026-12-09 (lane mcengine97 session 4; a STOP at commit C, not a ruling): with the units source ruled (O97C) and the engine code written in the worktree, T1 (a) is green on every key row except reno_suite_max_interior_m2 (key RI.suite_max_interior) on the 13 computed examples that are not half lots (L-A0175 55.6002, L-A0289, V-A0289-NONE, H-A0097-1, H-A0097-2, COV-1, E1 to E5, UB-SHARE, UB-A0175-FIN). The catalogue row reads l2(suite_interior_share_pct); the renovation types decode the detached_house cells (class detached_house, building-types.json), and on every golden lot that cell is not_evaluated no_candidate, so the stored row is not_evaluated no_candidate. The key engine reads 0.45, which is the house_with_secondary_suite cell (45 pct, 150.10.40.40(1)); with that cell the catalogue row equals the key (55.6002 on L-A0175). PLAN-97-v4 does not name this source. The plan names a mismatch at C a STOP and an oracle ruling (plan section 0, T1 (a)); the lane folds nothing and waits for the ruling. Evidence: lane folder probe-s4/suite.out and t1.out.

Dated note 2026-12-09 (lane mcengine97 session 5; plan corrections as lane corrections, per oracle ruling O97D, grounder Sonnet-Rule-O97D, lane folder oracle-o97d.txt.last; not an operator ruling; no new operator words). (1) The commit C STOP of session 4 (reno_suite_max_interior_m2) is resolved by existing text, not by an oracle change: the 45 pct cell of 150.10.40.40(1) is stored on the house_with_secondary_suite class, and the key's 0.45 is that cell (BUILD-PLAN.md:64 "reno_suite_max_interior_m2 = N1 cell x setting 0.85 x existing GFA"; ANSWER-KEY.md:170; DECISIONS-v2.md:414 and :417). The renovation block of building-types.json gains cell_reads {suite_interior_share_pct: {class: house_with_secondary_suite, structure: principal}}, read by one generic reader (renovation.js cellReadsOf and withCellReads, applied in the core's decode loop to renovation types only; no literal and no building-type id in code; a declared cell absent from the class is dropped, so the row reads a missing input, never a number; the declared class's malformed count is not added; the borrowed target carries the disclosure words of the class it is read from). The key, examples.json, every oracle case and the catalogue row reno_suite_max_interior_m2 are untouched. Data moves on top of PLAN-97-v4 section 2.6 ("No other key moves", replaced) and the prereg prose: units_row (O97C), cell_reads (O97D) and words.switch_state.off (the refusal override's off word, the condition rows.js writes switched_off:<id> on). The prereg is not edited. (2) Section 2.3 "computeLot fails closed on a nonzero census count ... numbers_without_trace, closure_violations, status_outside_closed_set, flags_missing, not_buildable_with_value" reads without flags_missing: the step descriptor rates flags_missing WARN, not blocking, and it is 0 to 3 on golden lots with no entry; T4 asserts that a planted flags_missing does not refuse. (3) Section 2.4 and T1 (b) "every renovation row carries the status and reason of gfa_max_m2": the step writes the key engine's refusal form, not_evaluated with reason house row <gfa reason> and the flag envelope; T1 (b) asserts that form. (4) T1 (e) "the facts map keys follow renovation.ids order" is dropped (the facts map is keyed by input name); replaced by the lock that every facts key is a name renovationInputs produces, plus the cell_reads locks. (5) T1 (a) "equals the key at 4 dp" is asserted with the key's own 4 dp rounding (building-types.json renovation.params.scale_4dp): the first form, a difference under 5e-5, refused H-A0097-2 suite 78.46605 against the key 78.4661, which is equal at 4 dp. (6) T1 adds: the stored cell the reader gives is 45 pct on every golden lot where the key holds a suite number (8 lots, the 15 examples), and a plant that removes cell_reads and reads the suite row not_evaluated no_candidate. The synthetic harness supplies suite_interior_share_pct 45 directly and does not exercise the reader. (7) The M-415 dated note in Spec 69a is the orchestrator's, after C lands (O97D point 3); this card does not write 69a.

Dated note 2026-12-09 (lane mcengine97 session 7; task-533 step 7, not an operator ruling): the four capture files of the test-stack job MB42-RECAP (PASS 2026-12-09 09:57, ~/Buildo-scratch/dbjobs/MB42-RECAP/teststack/PASS.txt; route ruling Sonnet-Rule-R533A) are declared on the Files line itself and land byte for byte in the build commit: golden post/standalone.json, explained-diffs.json, recapture.json and the witness post/standalone.trace.json of the step. The capture records this card's compute and seed patch and task-188's 46,104 never-captured rows (da969d998, MB-120). The witness catalogue file stays out (RR-0779 item 4).

Dated note 2026-12-09 (lane mcengine97 session 8; plan gap found at build, a lane correction per route ruling Sonnet-Rule-R97G, not an operator ruling; no new operator words): the commit C related run refused one test, P7 of src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, because the planned edit of the catalogue row reno_fsi_room_m2 (PLAN-97-v4 section 2.5, row 113 of the rows array) is inside the catalogue rows 0 to 139 that P7 hashes (test :317-320). The hash moves 6fc25d7a4f5b -> fcfc46416ca1; no other row, fact, switch or audit entry moves. The file is added to the Files line and PARENT_SHA is re-pinned as a named re-pin in the same commit C, in the form of 8bc532fef. The file is not an input of the loop record or of the MB42-RECAP capture. No code, seed or golden path changes.

2026-12-09 station (lane mcengine97): STATION PASS on the work commit 282a58d58 (commit E, on the board merge 05d5e8dfb and commit C 0397d6e7b; run 282a58d58-20261209-111949; mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); the pass file is copied into the lane folder as STATION.pass, with red.out (the refused commit C attempt of session 4, typecheck stop).

2026-12-09 output review round 1 inputs (lane mcengine97): after STATION PASS on 282a58d58, the whole-range diff (check-lane-close.mjs --review-diff task-97: 421,871 characters, 73 files) went through lens-input at --max 170000 (RR-1021, operator 2026-12-09: task-97, output review only, the file docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, 138,942 characters of diff) as four parts (in-out-code-review-p1..p4.txt); the code-review lens ran once per part with --max-chars 170000 --ruling RR-1021, --context docs/reports/reviews/task-97/context-r4.md and the five sections. 15 findings (HIGH 1, MED 3, LOW 11; two MED and four LOW written by the lens as <MED>/<LOW>) listed in FINDINGS.md; none triaged or folded: the separate grounder rules first (RR-0359). grounder owed.

2026-12-09 review round 1 fix (lane mcengine97; grounder Sonnet-Rule-O97, GROUNDER.md in the lane folder): fixed now p4#1 (report-compute.ts: throw when owner_input is set and the core output has no census counts), p4#2 (read-stored.ts: basement and lawfully_existing_status checked against their word sets) and p4#3 (read-stored.ts: a non-finite active lot area throws). Tests first in src/tests/report-compute-owner-input.logic.test.ts (O7 drift, O9), red by the refused commit attempt, then the fix. Piled: p2#1, p3#1, p3#4, p3#6, p4#4; rejected: seven. Round 2 of all four parts follows at the same bound (RR-1021).

2026-12-09 station (lane mcengine97): STATION PASS on 2f4c18cb3 (the round 1 fix G 15af5a2b7 and the grounder and triage records; run 2f4c18cb3; mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); STATION.pass in the lane folder now holds that pass file (it replaces the pass of 282a58d58). Round 2 of all four parts follows.

2026-12-09 output review round 2 inputs (lane mcengine97): after STATION PASS on 2f4c18cb3 (recorded de0a422dd), the whole-range diff (check-lane-close.mjs --review-diff task-97: 425,896 characters, 73 files) went through lens-input at --max 170000 (RR-1021) as four parts under the round 1 names; the code-review lens ran once per part with --max-chars 170000 --ruling RR-1021, --context docs/reports/reviews/task-97/context-r5.md and the five sections. 11 findings (MED 2, LOW 8, NIT 1) listed in FINDINGS.md; none triaged or folded: a new separate grounder rules first (RR-0359). grounder owed.

2026-12-09 station (lane mcengine97): STATION PASS on d7f35db0f (the round 2 records: the Final Summary round 1 line 46b70f48f and the round 2 grounder and triage d7f35db0f; mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); STATION.pass in the lane folder now holds that pass file (it replaces the pass of 2f4c18cb3). RR-1024 (operator, 2026-12-09): task-97 closes and folds once the migration 342 rehearsal (task-100 J6) passes; the dev run follows on his typed line; branch wf2/mcengine97 is kept and not rebased.

Dated note 2026-12-09 (M-246, prior text kept; task-97 · RR-1021, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5426). Operator, verbatim: "yes - The engine is still stopped on your answer: may task-97's review run at a 170,000-character limit, this card only? Recommended yes, the same remedy as task-507 (RR-0858, RR-0859). TASK 124 - Hold on - why do we need this? Not yet evalauted is for which situatons? Is this is only if the COA is not connected please explain." Ruled (orchestrator record): task-97, output review only, the file docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, bound 170000 for that round (lens-input --max 170000; the review tool --max-chars 170000 --ruling RR-1021). Used in rounds 1 and 2 (ec75a5e54, 756117e75).

Dated note 2026-12-09 (M-246, prior text kept; task-97 · RR-1024, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5444). Operator, verbatim: "yes Still open with you: may task-97 fold once the 342 rehearsal passes, with your dev line afterwards and no push before then? Recommended yes (GROUNDER-PLAN-100-handback.txt, part 3)." Ruled (orchestrator record): task-97 closes and folds once the 342 rehearsal (task-100, J6) passes; migration 342 is applied on dev afterwards on the operator's typed line (task-163); no push before the dev run is recorded. This changes the Description line kept above: "The lane writes BUILT only after task-100 records J6 with T3 run and zero skipped and task-163 records 342 applied on dev" now reads, for the close, after task-100 records J6 only; task-163 follows the fold. Branch wf2/mcengine97 is kept and not rebased.

Dated note 2026-12-09 (lane mcengine97, acceptance evidence before the close; boxes ticked only where met): AC#1 prereg-MB-42-1 committed alone with the task file 6dd806cd0 (and prereg-MF-129-1 b23849dd4). AC#2 the failing tests are in PLAN-97-v4 section 4 (T1-T4) and were reviewed at plan altitude (docs/reports/reviews/task-97/GROUNDER-PLAN.md, TRIAGE-PLAN.md). AC#3 write scope declared in the brief (~/Buildo-scratch/lanes-20261209/mcengine97/BRIEF.md "Write scope"). AC#4 the plan lens set, one per list plus engineering, error-paths and ux, and the seats (docs/reports/reviews/task-97/plan-*.txt, seat-*-1.md). AC#5 FOLD-CHECK.md and GROUNDER-PLAN.md in docs/reports/reviews/task-97/. AC#6 red: the commit C attempt refused (docs/reports/lanes/2026-12-09/mcengine97/red.out), green: commit C 0397d6e7b through the real hooks; round 1 fix red attempt refused (4 failed of 18) then G 15af5a2b7. AC#8 queue row MF-129 written on the board f9228b21b before the build commit C, merged into the lane 05d5e8dfb. AC#11 src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts T1 (a) and T1 (d) (the key on every computed example; the no-FSI-cap H-A0097) and T1 (f) (the six Part R area rows). AC#12 the same file T1 (c) c1 and c2 (whole rows deep-compared). AC#13 T1 (b), one case per input. AC#14 T1 (c) c2 and src/tests/report-compute-owner-input.logic.test.ts O5 (without an entry, 443 rows and no renovation row). AC#15 end gate s7 (every --check rc=0, spec-split-check, Spec 133 unchanged, 104 goldens by the decl fingerprint line only) and commit E 282a58d58 (row 1 reads 325). DoD#1 the card quotes its rules with file:line (Description and PLAN-97-v4). DoD#2 as AC#6. DoD#3 every commit through the real hooks, none bypassed (commit outputs in the lane folder). DoD#5 RR-1021 and RR-1024 verbatim in the dated notes above; the earlier rulings are verbatim in the Description. DoD#8 the Files line was widened only by named route rulings (Sonnet-Rule-R533A for the four captures, Sonnet-Rule-R97G for the P7 re-pin), each with a dated note. Still open: AC#7 (docs/reports/panels/MB-42.json still reads "PLAN RULED; OUTPUT owed"), AC#9 and AC#10 (the live parse of 342 and the revert-moves-stamp proof are T3, src/tests/db/parcel-owner-inputs.db.test.ts, run in J6), DoD#4 (T3 green in J6), DoD#6 (the queue status line is the board's at the close), DoD#7 and DoD#10 (the close itself), DoD#9 (the card names no principle).

Dated note 2026-12-09 (lane mcengine97; route ruling Sonnet-Rule-C97, a reading, not an operator ruling). DoD#9, the principles (.cursor/MCBYLAWS-QUEUE.md:104 "Each task names the ones it serves"; R-BA, 124a:238): task-97 serves ACCURATE (renovation rows read the entered house and the entered lot area and exist only on a lot with a house entry; the batch run reads no owner entry, so the loop record round 94 shows no scorer move over 1194 cases) and OBSERVABLE (each one-lot record row carries the input stamp of the entry it used, report-compute-owner-input.logic.test.ts O8; table_version re-bound after the one catalogue expression change). AC#7: the panel record docs/reports/panels/MB-42.json is committed with the work (commit C 0397d6e7b; .cursor/MCBYLAWS-QUEUE.md:116 "committed with the work (R-KM)"), and the output review it names is in docs/reports/lanes/2026-12-09/mcengine97/ (GROUNDER.md, TRIAGE.md, rounds 1 and 2); the record is not edited at the close (check-lane-close.mjs:1146-1149, the precedents MB-119.json and MB-118.json). DoD#6: the task file moved with every work commit; the queue rows MB-42 and MF-129 are written by the orchestrator on the board after the fold (Spec 137 7.1, RR-0690 decision 4; precedent 94664cc3e), never staged by the lane.

2026-12-09 J6 follow-up (lane mcengine97; route ruling Sonnet-Rule-J342B, ~/Buildo-scratch/lanes-20261209/plan100/route-j342b-schemacmp.txt): the 342 rehearsal (job MB42-342, task-100) passed every leg but the schema compare, DIFFERENT on the foreign-key order (schema.ts) and the relation order (relations.ts) of the hand-written parcelOwnerInputs blocks (evidence ~/Buildo-scratch/dbjobs/MB42-342/teststack/schema-block.cmp). Fix: the two blocks copied verbatim from the J6 introspect (~/Buildo-scratch/dbjobs/MB42-342/teststack/introspect/); schemacmp schema_block=equal relations_block=equal; typecheck clean. What follows: the re-pin at this commit, the third rehearsal, and the output review round re-made at HEAD (the fix touches non-test code).

2026-12-09 station (lane mcengine97): STATION PASS on dfea56381 (the J6 schema fix; mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); STATION.pass in the lane folder now holds that pass file (it replaces the pass of d7f35db0f). The output review round is re-made at HEAD next (the fix touches non-test code; route ruling Sonnet-Rule-J342B).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/INC-6c
- ~/Buildo-scratch/lanes-20261117/ground-audit/REPORT.md#L58 sha256=4128f2dc319d
- ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L8 sha256=335cecf3b966
- ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L9 sha256=7e9c3d23cf65
- ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L10 sha256=a2ea3a9f6e8e
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-6c backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md

## Documents
- backlog/docs/increments/doc-9 - Increment-6c-requirements.md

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
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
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
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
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
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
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
m-8 Increment 6c: owner inputs [6c]

### Description

Increment 6c: owner inputs

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Owner-input one-lot re-evaluation is the 6c work (MB-89, MB-42, MB-96) (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:27) "Owner-input one-lot re-evaluation (renovation, semi): MB-89 / INC-6c"
- ST-4: rows computed on demand when the owner enters the house; none stored for a lot without that input (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "When the owner enters the house, the rows are computed on demand by the same pure core"
- The owner enters the existing house on the renovation cards, not on new-build cards (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:726) "the existing-house input belo"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: R6-CHECK: One measured page check for renovation: card bound, served, populated when an owner entry exists (ex (~/Buildo-scratch/plan-gen/out/finalplan.json:20709) "One measured page check for renovation: card bound, served, populated when an owner entry exists (ex"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"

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
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- optimize-6c DECISIONS-6c.md: ~/Buildo-scratch/lanes-20261117/optimize-6c/DECISIONS-6c.md (6c sitting)
- owner-inputs REPORT.md: ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md (owner input design)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 6 list approved, 6c items included (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:623) "APPROVED: all 59 increment 6 recommendations as resolved"
- MB-90 cost-rate sub-points R-1..R-4 are not in the plan now (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:637) "LATER, no sitting now"
- Open question 9 (ONE-SITTING.md): Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:19) "Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm"
- Open question 10 (ONE-SITTING.md): O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:20) "O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l"
- Open question 11 (ONE-SITTING.md): Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:21) "Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w"
- Open question 1 (ONE-SITTING.md): AL.9 (new, integration pass): fix the one rehearsal-script defect (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:11) "AL.9 (new, integration pass): fix the one rehearsal-script defect"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Renovation rows exist only where the owner has entered the house (ST-4); on entry they are computed and stored with the stamp for that lot; no screen covers it, the card shows "updating" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0162 2026-11-18: AL.9 (rehearsal-script fix) moves from After-launch into 6c, right after push 6 and before the first rehearsal (6c.9) (ONE-1 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-1 "y""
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
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)

### Documents
- Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md#L15) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#6c
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L113-L113 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#6c

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-9 - Increment-6c-requirements.md lines 1-21 of 21
~~~
---
id: doc-9
title: Increment 6c requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 6c requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Scenario
Owner inputs (cross-references: each element is shown in full under its own group; its owner-input task is in this group, 6c.6 and 6c.7)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| H0 | Cross-reference: Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 |  |
| C2 | Cross-reference: After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 |  |
| R+24 | Cross-reference: Existing-house input on the renovation cards | main | ruled after the brief | R6-CARD 6c.7 MF-19 |  |
| R+25 | Cross-reference: Owner question "lawfully existing" on the renovation card; unanswered = relief applies with disclosure | main | ruled after the brief | R6-CARD 6c.7 |  |
~~~
(read the rest at backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0779 overnight re-capture: ten items approved, tracking card (names RR-0779) — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)

## Prior reviews and lane reports
### task-97 (this task)
- docs/reports/reviews/task-97/FINDINGS-PLAN.md
- docs/reports/reviews/task-97/FOLD-CHECK.md
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-97)
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)
### task-519 (dependency)
- docs/reports/reviews/task-519/FINDINGS-PLAN.md
- docs/reports/reviews/task-519/FOLD-CHECK.md
- docs/reports/reviews/task-519/GROUNDER-PLAN.md
- docs/reports/reviews/task-519/TRIAGE-PLAN.md
- docs/reports/reviews/task-519/seat-integration-1.md
- docs/reports/reviews/task-519/seat-reality-check-1.md
- docs/reports/reviews/task-519/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-519)
- docs/reports/lanes/2026-12-08/mcreport519/REPORT.md (lane report naming task-519)
### task-79 (dependency)
- docs/reports/reviews/task-79/FINDINGS-PLAN.md
- docs/reports/reviews/task-79/FOLD-CHECK.md
- docs/reports/reviews/task-79/GROUNDER-PLAN.md
- docs/reports/reviews/task-79/TRIAGE-PLAN.md
- docs/reports/reviews/task-79/seat-integration-1.md
- docs/reports/reviews/task-79/seat-reality-check-1.md
- docs/reports/reviews/task-79/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-79)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
- task-519 The neighbours' project strip on the report page: Most recent, Swipe and the project cards (Options 1 to 4) · status: BUILT
  final summary: Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mcreport519/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-OG519 at b201f3491, sha256 7af06f3c1073, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mcreport519/TRIAGE-r1.md (fix 6e5b792d8, STATION PASS on fa852b89a)

task-519 (MF-122): commits 36847260e (commit 0), 658785c6a (the work: server, table, texts, contract, register row FE-67, renderers, capture, landing, goldens, McTest row), 23042f5ab, d0107b84f and 634abee9f (station fixes), e455fc411 (McTest owner MF-122), b201f3491 (review round 1 records), 6e5b792d8 (round 1 fix), fa852b89a (board merge; STATION PASS ~/Buildo-scratch/push-station/pass/fa852b89afd0954b0c6c70902a1d677a124192b6.pass, the last work run), 493fcb3e5 (round 1 line), c6abfd1f3 (review round 2 records), 058788d4d (round 2 grounder and triage). Hooks green on every work commit. Size: the one ruling RR-0947, five parts, nothing exempt.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/lanes/2026-12-08/mcreport519/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcreport519/TRIAGE.md
- task-79 5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one parcel_cost_lines row... · status: BUILT
  final summary: Landed on wf2/mcrecords79: 2c9dfe072 commit 0 (prereg-MB-94-2.json round 262 and the MB-94 panel record alone with the card); C2 red (refused attempt, lane red.out); 82022792e C3 (16 SCENARIO_COST_LINES entries: A 6 garden suite, R 6 renovation, H 4 other roof form; migration 343 as a FILE, 16 parcel_cost_lines rows, not applied; Spec 88 dated note; inventory pair sha line; the plan section 6 tests, hook related run green); 187292f97 C4 (29 step reports, row 1 323 -> 324); 55e2afac4 size line and context-r2.md; ea5dec242 board merge of d7895f848; eaff8ff0e and 67d8f4488 output review round 1 (code-review lens, two parts); 4a619a6cd grounder file and fd0bca5ea its re-issue (RR-0958); 4759c8823 the test-only fold of out-code-review-p2#5 and p2#6; 4ab87328a STATION.pass and TRIAGE.md; 3192e718a board merge of 90559fdb9; station PASS on 3192e718a. Open, not passes: the review was cut by file order (no part saw engine, migration and test together); migration 343 has had no SQL lint on this host (validators exit 0; first parse task-529). The DB rows hold only after task-529 (rehearsal) and task-530 (dev GO). Not folded.

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcrecords79/TRIAGE.md
