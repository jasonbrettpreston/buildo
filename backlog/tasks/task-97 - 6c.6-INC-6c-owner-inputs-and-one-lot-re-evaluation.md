---
id: TASK-97
title: 6c.6 INC-6c owner inputs and one-lot re-evaluation
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-08T22:55:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:6c.6
  - plan:INC-6c
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:MCP
  - comp:DDV
  - comp:FIT
  - comp:BLD
  - comp:HS
  - R09
  - LANE-ENGINE
  - PLAN-IN-REVIEW
milestone: m-8
dependencies:
  - TASK-62
  - TASK-519
  - TASK-79
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/INC-6c
  - >-
    ~/Buildo-scratch/lanes-20261117/ground-audit/REPORT.md#L58
    sha256=4128f2dc319d
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L8
    sha256=335cecf3b966
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L9
    sha256=7e9c3d23cf65
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L10
    sha256=a2ea3a9f6e8e
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2070
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6.43; the McProof key can start in scratch now
planNote: 6: dependsOn 6.43 (optimize-6c/decisions-6c-final.json 6c.6)
planNote: 6: status WAITING on 6.43; the McProof key can start in scratch now (optimize-6c/decisions-6c-final.json 6c.6)
note: D7-5 point: the 6c DB job (J6) is read as "after push 6", not "after the inc-6 recapture", unless its one-lot run needs current rows (then it waits for J9). Needs the INC-6c R1/R2/R4 ruling.
who (plan text): lane
element ids delivered: H0, C2
plan source tags: ROW:INC-6c

Card setup 2026-12-08 (from PLAN-97-v3, in the Implementation Plan field; board head c93a1e7a8; task-98 joined, RR-0744 and RR-0544).
Dependencies:
- TASK-62 (DONE). task-188 folded (be89b3751). task-522 folded (9cb835a0d). task-519 folded (05f11c52d), task-527 folded (fe4770e5e), task-79 folded (c9fbc07ea).
- No other engine lane may run beside this one when it changes scripts/seeds/bylaw/** or the step core.
- The close waits for task-163's dev run (the scheduled fold job folds any closed lane).
- Scorecard row 1 is re-pinned 324 to 325 here (task-79 folded first).
Ids: mig-342, round-260, round-261 (claimed); MF-129, round-loop1-94 (claimed at O1).
Rulings: RR-0744 and RR-0544 (one card, task-98 joined); RR-0477 (the DB job on its own card); RR-0709 (dev only on the typed GO); RR-0944, RR-0955, RR-0962; R4/D-71, R1/R2/A-ST4, MF-19 D-8, FE-20, Spec 126 §11a.9.
Files: backlog/tasks/task-97 - 6c.6-INC-6c-owner-inputs-and-one-lot-re-evaluation.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-129-1.json, docs/reports/panels/MF-129.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-42-1.json, docs/reports/panels/MB-42.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-compute.ts, migrations/342_parcel_owner_inputs.sql, supabase/tests/rls_class_b.test.sql, docs/specs/00-architecture/114_rls_policy_catalog.md, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/migration-342-parcel-owner-inputs.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/report-compute-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/steps/_schema/src-sql-ledger.json, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/loop-records/1/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md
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
- [ ] #9 Migration 342 creates parcel_owner_inputs: five keys, one active row per lot and key, history and revert, Class B, written and not applied.
- [ ] #10 A planted house entry or lot-size entry on one lot moves only that lot's input stamp.
- [ ] #11 On a lot with owner input, the renovation rows equal the approved McProof key, including the no-FSI-cap lots, with the six area rows task-79's renovation cost lines name.
- [ ] #12 Every other lot's rows, and the planted lot's non-renovation rows, are byte-equal to a run with no entry.
- [ ] #13 Each of the six inputs changes a named row in a test (task-98).
- [ ] #14 With no entry, no renovation row exists (ST-4).
- [ ] #15 Every --check is green, Spec 133 is unchanged, each golden moves by the decl fingerprint line only, and scorecard row 1 reads 325.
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
# PLAN-97-v3 (task-97; joined task-98; lane mcengine97)
Board head c93a1e7a8 (c93a1e7a8884c54ccdc4447b08bef49c5a538229): every cite below was read at it (c93a1e7a8 adds only the task-531 card over c9fbc07ea, the task-79 fold). Planner, read-only, 2026-12-08. v3 replaces v2 (head 4bf47d38c) as a re-point to today's board: the same decisions; the changes are the folds of task-519, task-527 and task-79, and the rulings RR-0944 to RR-0964. Nothing was run against any database. Lane: engine. Type: build. Execution provider: claude.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Facts this plan rests on
- Order. Launch only after all of these hold:
  - task-188 is folded by hand (RR-0928). Done: be89b3751, with its pre-registration steps 0a045bb4d and 13fcaa2b3.
  - task-522 is folded. Done: 9cb835a0d.
  - task-519 is folded. Done: 90559fdb9 (step 1) and 05f11c52d (by hand, RR-0961). It changed read-stored.ts only at :306, below every cite here. It moved project.ts by 84 lines; the cites below are re-pointed.
  - task-527 is folded. Done: fe4770e5e. The fold tool and the close check now carry R6 and the fold proof (§6).
  - task-79 is folded. Done: 104c3cd9a and c9fbc07ea. It added migration 343, 16 SCENARIO_COST_LINES entries in scripts/lib/parcel-cost.js:398-425 (six renovation lines at :416-421), Spec 88 text, the inventory pair (the parcel-cost.js sha line) and the 29 scorecards with row 1 at 324.
  - No running engine card changes scripts/seeds/bylaw/** or the step core at the same time.
  - At launch, re-read every cite and base below. A moved base is a STOP and a re-derive.
- The one-lot writer exists. task-265 (ST.P1) built it:
  - computeLot: src/lib/parcels/report-compute.ts:95-139;
  - buildPendingRecord, writeLotRecord and ensureLotRecord: src/lib/parcels/report-record.ts:96, :171, :194;
  - the owner-input trigger in the lot-size route: src/app/api/parcels/lot-size/route.ts:92;
  - the record's input_stamp column, and the stale check src/lib/report-projection/project.ts:426.
- The stamp today reads only the lot-size entry. RECORD_INPUT_SQL is at src/lib/report-projection/read-stored.ts:87-90 and readRecordInputs at :158. RecordInputs is {read_at, input_stamp} (:153).
- The step never reads an owner entry:
  - the batch source carries no owner_input. sourceOf in scripts/lib/compute/compute-maxbld-scenarios.js:703-720 sets no such key, and :483 passes source.owner_input on;
  - so the ST-4 skip (renovation.js:17-20; core :197, :453, :475) drops all six renovation types on every lot;
  - the geometry lot area is the City value (:713).
- The step declares the increment-6 renovation work but never runs it:
  - the 21 catalogue rows reno_* (scripts/seeds/bylaw/layer3-catalogue.json:340-360) read the facts ex_*, env_* and reno_relief (facts :183-193). Since task-188 the facts list runs to :195, with coa_factor_u and coa_unfitted_m2;
  - the step runs no renovation row, because no source carries owner_input (core :483, :713) and nothing supplies those facts. A missing fact reads not_evaluated:missing_input (scripts/analysis/bylaw/evaluate-l3.mjs:450-453).
- renovation.js is the pure key engine (renovationResults :43). It is proven on the 26 McProof examples (src/tests/fixtures/layer3/increment-6/examples.json, approved 2026-11-13), but the step never calls it.
  - Six examples have no FSI cap: H-A0097-1, H-A0097-2, COV-1, E2, S-A0179 and N-A0097.
  - A fact holds only a number or a {not_evaluated} object (evaluate-l3.mjs:447-458). So reno_fsi_room_m2 = max(0 m2; env_fsi_cap_m2 − reno_existing_gfa_m2) cannot reproduce the key's "no FSI cap" on those lots.
  - An unregulated Layer 2 cell passes through arithmetic, and min prefers a number (evaluate-l3.mjs:95-122).
- task-188's fact injection (scripts/lib/compute/maxbld/rows.js:361-364) fills only facts whose declaration carries by_type, and overrides a caller's entry for those facts alone. No renovation fact has by_type, so facts the caller passes reach rows.js:353 unchanged.
- Records store only the page's types (RECORD_TYPES, project.ts:387). The web live switch is false (src/lib/surfaces/maxbld-web.ts:22), so computeLot runs only in tests.
- Migration 305 holds the lot-size entry (parcel_user_inputs, migrations/305_parcel_user_inputs.sql:27-59): one active row per lot and key, history, revert, Class B. Its key CHECK (:40) admits only 'lot_area'.
- The cost step reads its area rows from the batch table only: SCENARIO_TABLE = 'parcel_maxbld_scenarios' (scripts/lib/compute/compute-parcel-cost-estimates.js:50, :236, :539). A missing row is not_evaluated:no_area_row (parcel-cost.js:523).
  - This card writes no row to that table: the batch has no owner input, and computeLot writes parcel_report_records only (report-record.ts:45).
  - So the six renovation cost lines stay no_area_row in the cost step after this card lands. They are priced when task-138 stores Option 7 in the record and task-277 prices the record's size at open (task-79 card :221; RR-0934). See §8 and the MB-94 note correction (§6 O1).
- Ids at c93a1e7a8:
  - Migrations: 341, then 343 (task-79). 342 is a gap held for this card. Scorecard row 1 reads 324 (task-79's fold c9fbc07ea; it was 323 at ee37b9e96).
  - ~/Buildo-scratch/ids holds mig-342, round-260 and round-261, each with the owner line "task-97 ... claimed by the orchestrator 2026-12-08". mig-343 and round-262 are task-79's (folded); round-263 is task-519's (folded).
  - MF-129 and round-loop1-94 are not claimed yet. The highest MF claim is MF-128. .cursor/MCFRONTEND-QUEUE.md:5 says the next free id is MF-129. The MF-128 row is at :526. The highest loop round is round-loop1-93 (task-188).
  - task-485's card plan (LATER, PLAN-NEEDS-REFRESH; its card :162, :546) also names MF-129 without a claim, and task-531 (LANE-PHONE, McFrontend queue) claims its id at its plan stage. The first mkdir claim holds (ids/README.md); O1 claims MF-129 here (§6).
  - Migration 342 keeps its number, though it lands after 343:
    - no validator orders numbers (scripts/hooks/validate-migrations.sh, scripts/validate-migration.js, check-migration-down-comments.sh);
    - migrate.js applies every unapplied file in sorted order (:132-138);
    - --only refuses only a listed file that names an object of a held lower file (scripts/lib/migrate-select.js selectOnly). 342 names nothing 343 creates, and 343 names nothing 342 creates;
    - board precedents: 315 landed after 317, 316 after 322, and 335 after 336.
- Seed drag. A byte change under scripts/seeds/bylaw moves table_version, a files hash over scripts/seeds/bylaw and scripts/analysis/bylaw (scripts/generate-bylaw-layer2-input.mjs:12, :40).
  - At this head table_version is edc07d995c8ab6a6e511522fea7d19f3592192842d35713acdd85d3c0ef69949, set by task-188 (it was c5971d8d...). task-79 moved no seed byte (prereg-MB-94-2.json:2).
  - The same value sits in docs/reference/bylaw-layer2-input.json, in inputs.table_version of scripts/analysis/bylaw-validation/coa-expected/expected-172.json:17 and expected-4d.json:17, and in the top-level table_version of docs/reports/storage-gates/MB-27L2-G-STOR.json:29.
- A catalogue byte change also moves the report declaration's inputs sha (scripts/surfaces/_schema/seed-report-v2.mjs:585; catText at :56 reads the catalogue). With it, the decl fingerprint line of every golden moves. The 104 goldens carrying that line are the same count after task-519. Precedent: task-188, one line in each of 104 goldens and in the landing sample, at be89b3751.
- Review size. The rule-lists.json exempt globs (scripts/analysis/rule-lists.json:264) take the goldens, the 127 pair and the loop records out of the review diff. Paths under docs/reports are optional in the review range (scripts/hooks/check-lane-close.mjs:181, :191).

## 1. Rules quoted first
- INC-6c row (.cursor/MCBYLAWS-QUEUE.md:94, :1301-1303):
  - "the one-lot run after an entry, which writes that lot's rows with the stamp of the input used (ST-4)";
  - "a planted owner input changes only that lot's rows, each carrying the stamp; every input changes the result in a test";
  - "one DB job, no Layer 2 night";
  - "No engine rework, no Layer 2 night, no estimates as input" (:1303).
- MB-42 (:765-774): "What: the user inputs the catalogue reads. ... Done when: each input changes the result in a test."
- MB-42(b), formerly MB-89 (:773-774, :843-848):
  - "a one-lot run on a planted user input changes only that lot's rows, each carrying the stamp";
  - "re-evaluate one lot after a user input (MF-19)".
- MB-42 note (:768): "each input is an MB-42 item at its increment, no input built early".
- R4, the table shape (DECISIONS-6c.md:98, quoting DECISIONS-v2.md:361 D-71):
  - "it needs a new table, not a wider check";
  - "one active row per lot and key, history and revert fields as 305".
- R1 and R2 are ruled (6c.3; MORNING-DECISIONS.md:627, :594). Under A-ST4 (backlog/docs/doc-16 - McStorage-policy-v2.md:79) the owner input is the third trigger of the same store path.
- doc-16 P2 (:31): "first open, track, owner input. Each runs the same compute-and-store path." Line :113: "owner-entered rows stored for that lot on entry (... then the record)".
- Spec 126 §11a.9 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:897-905): "form -> input contract -> McBylaws re-evaluates -> stored, shared results"; FE-20 "verified > user > City".
- R+25 (doc-9): "lawfully existing" unanswered = relief applies with disclosure.
- The approved McProof key (2026-11-13) governs every renovation number. Changing an oracle case is a ruling (.cursor/MCBYLAWS-QUEUE.md:107); this card changes none. No ruling since v2 changes the key: RR-0944 and RR-0950 to RR-0964 rule cost lines, names, titles and the mock (§11).
- RR-0944 (MORNING-DECISIONS.md:4930-4933): Option 7 has six costs to build (back; back and up; expand envelope; gut job; basement renovation; basement underpinning; the new basement is disregarded). task-79 built them. This card computes the area rows those lines name, for a lot with owner input (§2.4, T1 (f)).
- RR-0477: a database step stays on its own card (task-100, task-163). RR-0709: dev only on the operator's typed GO.
- RR-0744 and RR-0544: one larger card; task-98 is joined here.
- RR-0962 (MORNING-DECISIONS.md:5079): after task-519, every fold goes through the new tool (backlog-fold.mjs).
- Size: docs/specs/00-architecture/137_mcqueue.md:209 (§7.1: about 80,000 a part, two parts at most).

## 2. What is built
### 2.1 The store: migrations/342_parcel_owner_inputs.sql (ids/mig-342, claimed)
- Form: the header in the 305 form (SPEC LINK 126 §11a.9, 114 §2), BEGIN ... COMMIT, then a comment-only DOWN.
- Header text: "WRITTEN, NOT APPLIED here: J6 (task-100) rehearses it, the operator's typed GO (task-163) applies it."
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
  - one shape CHECK per key, written with IS NOT NULL (the 324 form):
    - footprint_m2: value_num > 0 and value_word NULL;
    - storeys: value_num > 0, value_num*2 = trunc(value_num*2), and value_word NULL;
    - basement: value_word IN ('none','unfinished','finished') and value_num NULL;
    - empty_lot: value_word IN ('yes','no') and value_num NULL;
    - lawfully_existing_status: value_word IN ('yes','no') and value_num NULL;
  - source = 'user';
  - status IN ('active','reverted');
  - (status = 'reverted') = (reverted_at IS NOT NULL).
- Indexes:
  - unique (parcel_id, input_key) WHERE status = 'active';
  - history (parcel_id, input_key, entered_at DESC);
  - entered_by WHERE NOT NULL.
- RLS: ENABLE ROW LEVEL SECURITY with no policy (Class B).
- No logic variables, no switch, no backfill. Nothing in 342 names an object of 343, and nothing in 343 names one of 342 (--only applies either alone).
- The words equal the building-types.json renovation words (words.basement, words.lawful; scripts/seeds/bylaw/building-types.json:290, :306). The T2 test asserts this.
- The semi keys (wall distance, semi/detached answer) are not admitted. They are task-213's, at increment 7, with its own migration (§11).

### 2.2 The read and the stamp (read-stored.ts)
- RECORD_INPUT_SQL stays one static statement, still matched by "AS read_at". It returns:
  - read_at;
  - input_stamp = GREATEST(the active lot_area entered_at, the newest active parcel_owner_inputs entered_at). GREATEST skips NULL.
  - lot_area_sqm, the active lot_area value_sqm;
  - owner_input: json_object_agg(input_key, value) over the lot's active rows, or NULL.
- RecordInputs (:153) gains lot_area_sqm: number | null and owner_input: OwnerInput | null.
- The mapping, in TypeScript beside readRecordInputs:
  - footprint_m2 and storeys are parsed to numbers;
  - basement and lawfully_existing_status stay words;
  - empty_lot 'yes' becomes true and 'no' becomes false;
  - an unknown key throws (fail closed).
- readStoredRecord (:248) and the stale check (project.ts:426) are unchanged. A house entry now moves the lot's stamp, so its record is never served stale and is recomputed (P4). content_sha does not move: it covers row content only.

### 2.3 The one-lot compute hands the entries to the core (report-compute.ts)
- After the batch row is read, computeLot sets two request fields on that one row and on no other:
  - owner_input, when inputs.owner_input is not null;
  - entered_lot_area_m2 = effectiveLotSize(...).sqm (src/lib/parcels/lot-size-entry.ts:235, the one FE-20 precedence), only when its provenance is 'user'.
- No second precedence is written. The batch runner never sets either field.

### 2.4 The core (compute-maxbld-scenarios.js, renovation.js)
- sourceOf (:703):
  - carries owner_input: r.owner_input ?? null;
  - geometry.lot_size_sqm takes r.entered_lot_area_m2 when that is a number, else p.lot_size_sqm.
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
- A not-computed units_max becomes the 188-proven form {not_evaluated: <words.reason.units_max_not_stored>} (the form evaluate-l3.mjs:455-458 reads; task-188's coa facts use it).
- oneParcel (:453-505), for a renovation type when source.owner_input is set:
  - the envelope is the perType rows of envelopeTypeFor(false), detached_house (the M-415 seam), with field ids from the new renovation.envelope_rows map;
  - envelope status and reason are those of gfa_max_m2;
  - lot frontage comes from geometry; the zone class comes from the core's existing reader (proof P5);
  - settings are the values rows.js reads (catalogueLib.settingVals, rows.js:305), never a literal.
- buildParcelRows (:178-191) passes parcelInput.facts, so rows.js:353 reads them with no rows.js edit. When parcelInput.refusal is set, each runAllRows result becomes {row, status, reason, value: null, flags}, keeping its own switches and clauses, before dbRow.
- All six renovation types are computed as the key has them, renovation_basement_new (RB) included. RR-0944 disregards the new basement for cost only; the key and the catalogue keep RB (§11).
- Increment 7 is not pulled forward: half_lot stays false, and no semi input is read.
- No rows.js edit, so no textual overlap with task-188's rows.js lines (:361-364, folded).

### 2.5 The one catalogue fix (layer3-catalogue.json)
- reno_fsi_room_m2 (:346) becomes max(0 m2; l2(fsi) × lot_area_m2 − reno_existing_gfa_m2).
- The renovation types decode the detached_house cells, so this is the same quantity the fact env_fsi_cap_m2 described.
- An unregulated FSI cell then stores status unregulated, which is the key's "no FSI cap". reno_addition_gfa_m2 keeps the smaller room.
- The fact env_fsi_cap_m2 (:191) is removed, since nothing else reads it (git grep finds no other reader).
- No other row, fact, switch or word changes. This matches the catalogue to the approved key; no oracle case changes.

### 2.6 Seeds data (building-types.json)
- The renovation block (:254) gains:
  - facts: the ten fact ids above;
  - envelope_rows: { F_m2: footprint_max_m2, G_m2: gfa_max_m2, S_storeys: storeys_max, units_max: units_max }.
- No other key moves.

## 3. Data source and when it holds a value (trap 8)
- owner_input: from the active rows of parcel_owner_inputs.
  - Writer: the entry route, not built here (task-138's card, §11).
  - So the table holds no row on dev after the GO; values come only from tests and the test-stack rehearsal.
- entered_lot_area_m2: from parcel_user_inputs, written by the MF-19 route, which stays off (user_lot_size_entry_enabled = 0, 305 header).
- computeLot runs only while MAXBLD_WEB_LIVE is true; it is false (maxbld-web.ts:22).
- The one-lot compute computes renovation rows, and no table stores them yet:
  - the batch has no owner input, so parcel_maxbld_scenarios never holds one, and the cost step's six renovation lines stay not_evaluated:no_area_row on every lot (compute-parcel-cost-estimates.js:50; parcel-cost.js:523);
  - the record stores only page types (project.ts:387).
- They reach the record automatically when Option 7 joins the page table (task-138), and are priced at open by task-277.
- The Options 1 and 2 record rows of an entered lot keep their content_sha and take the new input_stamp.

## 4. Tests first (commit C red, then D green; npm run test -- <named files>, never the whole suite)
- T1 src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts:
  - (a) The key through the step:
    - each real golden lot of the 26 examples (the lane lists them at C; semi examples are excluded, increment 7) runs through materializeRows with owner_input planted. Every reno_* row equals the key at 4 dp, and every refused row carries the key's status, reason and flags;
    - the synthetic examples run through runAllRows with renovationInputs' facts. The harness gives an fsi cell of 1 and a lot area equal to the cap, or an unregulated fsi cell when the cap is null;
    - a real-lot envelope that differs from the key is a STOP (an oracle ruling).
  - (b) Each input changes the result, one case per input (task-98), on A0175:
    - footprint 72.68 → 80 moves reno_existing_gfa_m2;
    - storeys 2 → 1.5 moves it too;
    - basement unfinished → none turns renovation_basement_new computed and renovation_basement_finish not_applicable;
    - empty_lot yes gives not_applicable vacant_lot on all six types;
    - lawfully_existing_status no with footprint 110 (above F 98.77, frontage 7.61) moves reno_up_plate_m2 from 110 to 98.77;
    - an entered lot area moves gfa_max_m2 on detached_house where FSI binds.
  - (c) Only that lot: two lots in one materializeRows run, one with owner_input.
    - Every row of the other lot, and every non-renovation row of the planted lot, has a content_sha equal to a run with no owner input.
    - Renovation rows appear only for the planted lot.
  - (d) The no-cap proof: on H-A0097, reno_fsi_room_m2 stores unregulated with value null, and reno_addition_gfa_m2 equals the key.
  - (e) Data locks:
    - every renovation.facts value is a declared catalogue fact;
    - every fact sourced from request.owner_input or the M-415 seam is in the map;
    - renovation types follow detached_house in building-types.json rows.
  - (f) The cost-line area rows (task-79, RR-0944): for A0175 with owner_input planted, the rows include each (building_type, field_id) pair named by the six Part R lines of SCENARIO_COST_LINES (parcel-cost.js:416-421), read from the module, not copied. With no owner input, none of them is present.
- T2 src/tests/migration-342-parcel-owner-inputs.infra.test.ts (file text):
  - BEGIN and COMMIT; the 11 columns; every CHECK; the three indexes; RLS on; no CREATE POLICY; a comment-only DOWN; the words equal the seed.
  - Plants, each red: a key CHECK naming wall_distance_m; storeys without the half-step test; the basement list without finished; no partial unique index; a CREATE POLICY.
- T3 src/tests/db/parcel-owner-inputs.db.test.ts (live DB, skipIf; every write in BEGIN ... ROLLBACK):
  - (a) exact columns, foreign keys and indexes;
  - (b) Class B, zero policies;
  - (c) each good value accepted. Refused: footprint 0 and −1, storeys 1.3 and 0, basement 'maybe', empty_lot 'true', lawfully_existing_status 'unknown', the key wall_distance_m, source 'admin', and reverted without reverted_at;
  - (d) a second active row for the same lot and key gives 23505; after a revert a new active row is accepted;
  - (e) readRecordInputs:
    - no entries reads input_stamp, owner_input and lot_area_sqm all null;
    - a house entry alone sets the stamp to its entered_at and the owner map;
    - a newer lot_area entry sets the stamp to the newer of the two, and lot_area_sqm is read;
    - a reverted entry is never read;
  - (f) records written for lots A and B (writeLotRecord), then a plant on A: A's current stamp differs from its record's, and B's equals its record's.
- T4 src/tests/report-compute-owner-input.logic.test.ts (pool mocked as in customer-report-compute):
  - no entry: the batch row reaches the core with no owner_input and the City area;
  - a lot-size entry: entered_lot_area_m2 is set (user over City);
  - house entries: the typed owner_input object is set;
  - with the switch off, nothing is read.
- supabase/tests/rls_class_b.test.sql: parcel_owner_inputs reads zero rows and has no policy (the MF-19 and ST.P1 arms).
- Proof first, at C (the 188 form, a throwaway probe reverted before C commits):
  - P1: arm L shows zero excess on renovation.js and the core;
  - P2: validateCatalogue returns [] on the edited catalogue;
  - P3: (d) above on the evaluator;
  - P4: the refusal override keeps row ids, units and switches;
  - P5: name the core's existing zone-class reader (no new parser).
  - Any refusal is a STOP; there is no other route without a ruling.
- Re-pins (named; base read at c93a1e7a8, unchanged since the 188 fold): layer3-catalogue.logic.test.ts PINNED_SHA catalogue (now 8e9734ee..., set by task-188) and buildingTypes (now d25cb4d6..., :73). switchboard is asserted unchanged.
- Row counts are unchanged, because the batch has no owner input: determinism 397, runner-plan 2 × 443, runtime-loader 25 × 443, customer-report-compute 443, increment5-work-guard W3 (all as task-188 left them).
- Green by grep (any other red is a STOP):
  - golden-25, determinism, runtime-loader, runner-plan;
  - increment5-work-guard (the batch has no owner input);
  - increment5-split-speed W6 (catalogue facts read once);
  - every increment6-* test;
  - coa-mechanism;
  - customer-report-compute, customer-report-read, report-record (logic and infra), parcels-lot-size-route.infra;
  - task-79's tests, unchanged and green, because none reads a row this card produces (their area rows come from static fixtures and the batch table):
    - src/tests/parcel-cost-scenario.logic.test.ts: the 400-line no_area_row count (:98-107), COST-9 refused 21 (:181), Part R R1 to R8 (:284 on), R7 every R line no_area_row;
    - src/tests/compute-parcel-cost-scenario.logic.test.ts: refused 19 (:150-165);
  - src-sql-ledger;
  - report-schema, new-row-zero-code.golden, surface-registry.infra, and the stale-scorecard test.

## 5. Generated outputs (each --write is followed by its --check; one end gate runs every --check again before the loop record)
- In order, after the seeds are final:
  - node scripts/generate-bylaw-layer2-input.mjs;
  - node scripts/analysis/phase3/generate-amendment-index.mjs.
- Then a hand re-bind of table_version only (every other byte equal, else STOP), from edc07d99... to the new value:
  - inputs.table_version in expected-172.json:17 and expected-4d.json:17;
  - the top-level table_version in MB-27L2-G-STOR.json:29.
  - The coa-expected files are protected; this follows the task-188 precedent (da969d998, folded be89b3751).
- node scripts/surfaces/_schema/seed-report-v2.mjs:
  - report-v2.decl.json moves one line, the inputs sha (inputs_sha256_16, decl :14; its value at this head is 634aaae1ee155dfc, set by task-519);
  - catalogue-fields.json is expected unchanged. It carries no expression; reno_fsi_room_m2 is at :1115-1122.
- node scripts/analysis/report-schema.mjs --check: the schema md, json and types and maxbld-report-v2.sample.json are expected unchanged; on a move, --write.
- node scripts/analysis/report-fields.mjs --check: the inventory pair is expected unchanged.
  - Its inputs (docs/reference/maxbld-report-field-inventory.md:91-110) name none of this card's files. task-79 moved it through the parcel-cost.js sha line (:104); task-132 regenerates it next.
  - On a move, --write, and the pair joins the Files line.
- node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check: expected unchanged; a move is a STOP.
- npx tsx scripts/surfaces/report-capture.ts, then npx tsx scripts/surfaces/report-page-capture.ts, each then --check. These are the named writers of the 104 goldens and web_landing.sample.json (trap 9).
  - Golden gate: exactly one changed line per file, the report-v2.decl.json fingerprint; anything else is a STOP. That line is a rebuilt member (backlog-fold.mjs REBUILT_MEMBERS :529), so a fold beside another report-family lane regenerates it and does not refuse it.
  - A failure of these writers on the launch head is a STOP. Precedents: RR-0930's failed 522 attempt; the 188 fold's tool crash at step 1 (be89b3751 message); the task-519 fold's step-2 writer failure (report-page-capture.ts:143, MORNING-DECISIONS.md:5039).
- node scripts/analysis/src-sql-ledger.mjs.
- node scripts/generate-bylaw-handbook.mjs --check: 0 bytes.
- The 29 scorecards: node scripts/analysis/step-validate.mjs --step=<slug> --fast --write, one per file.
  - Row 1 moves the migration count by one, from 324 (task-79, c9fbc07ea) to 325. This card is the second of task-79 and task-97 to fold, so it makes the re-pin (task-79 card :317; PLAN-79). Any value at launch other than 324 is a STOP and a re-read.
  - Any other row moving is a STOP.
- schema.ts and relations.ts (src/lib/db/generated/): parcel_owner_inputs only, in the introspect form of the 341 and 335 blocks (b8ccecc2a, bd4cfbad8). Migration 343 added no block (rows only). Then scripts/violations/generate-surface-registry.mjs writes the 127 pair.
- The loop record docs/reports/loop-records/1/round-94.json (scripts/analysis/mcbylaws-loop/loop-gate.mjs) is written once, last (trap 11).

## 6. Commits and order
- O1, the orchestrator (before launch):
  - claims MF-129 and round-loop1-94. mig-342, round-260 and round-261 are already claimed for task-97;
  - one queue commit:
    - the MB-42 dated note naming this card and migration 342;
    - the MF-129 row after the MF-128 row (:526), with MCFRONTEND-QUEUE.md:5 moved to "Next free id: **MF-130**";
    - the INC-6c status (:1302);
    - a dated note under the MB-94 note (:806) correcting "until task-97 lands": the cost step's six renovation lines stay no_area_row after task-97 too (the batch table holds no renovation row); they are priced when task-138 stores Option 7 in the record and task-277 prices it at open;
  - dated notes on task-98 (carried), task-138, task-213, task-100, task-163, task-485 and task-79's successors (§7, §11);
  - writes the Description and the Files line; runs plan review; OPT (RR-0695).
  - After launch only the lane writes its card (Spec 137 practice 1, :154; backlog-lane.mjs:168). A board edit of the card after the branch point refuses the fold (R6, backlog-fold.mjs:505-509) until the lane merges the named board commit.
- A: prereg-MF-129-1.json and MF-129.json, with the task file.
  - `docs(135_mcfrontend_decisions_register): MF-129 prereg and panel record (task-97 commit A)`
- B: prereg-MB-42-1.json alone, with the task file.
  - rules[] holds ruled rows only.
  - Expected moves: no by-law move; renovation rows exist only on a lot with owner input; the one catalogue expression; table_version re-bound; the cost step's lines unchanged (the batch has no owner input).
  - `docs(69a_mcbylaw_register): MB-42 prereg 1, committed alone with the task file (task-97)`
  - A and B are each a prereg, at most its panel and the card, so the fold tool lands them as steps 1 and 2 (backlog-fold.mjs planFold, the pre-registration walk). Trailers: one McBylaws-Task (MB-42) and one McFrontend-Task (MF-129) at most (R7).
- The lane writes no queue line; queue lines are the orchestrator's (O1).
- C: T1 to T4, the rls arms and the proof P1-P5, red; red.out saved.
  - The four new test files are checked against the chk3 component globs; tests take no row (scripts/analysis/policy-checks/chk3-nothing-new.mjs:23).
- D, in this order:
  - building-types.json → catalogue → renovation.js → core → read-stored.ts → report-compute.ts;
  - migration 342 → rls arms → Spec 114 §2 dated note (Class B, the ST.P1 form);
  - re-pins → §5 generators → schema.ts and relations.ts and the 127 pair;
  - a PASS/FAIL list against the diff → the end gate → the panels → the loop record, last.
  - validate-migrations and check-migration-down-comments (scripts/hooks/) run green on D.
  - `feat(78_optimal_lot_configuration): MB-42 owner inputs: the house details store, the one-lot run reads the entries, renovation rows from the catalogue (task-97)`
- E: the 29 scorecards, row 1 (324 → 325).
- Then: the station, the output review in two parts, a separate grounder.
- The close waits for task-163's dev run. This keeps any board head from reading parcel_owner_inputs before dev holds it:
  - the Tracked Lots read (src/lib/parcels/tracked.ts:195) calls readStoredRecord, which runs RECORD_INPUT_SQL through readRecordInputs (read-stored.ts:252);
  - the scheduled fold job (com.maxbld.board-fold, backlog-fold.mjs --next) folds any closed lane by itself, and its only hold is the operator's global STOP file (startRefusal). So the lane writes BUILT only after the dev run is recorded on task-163.
- Before the close: the lane merges the board commit the orchestrator names, before its last station run (Spec 137 practice 1, :154). The close proves the fold against the board (check-lane-close.mjs:1107-1108, foldProof): a conflict outside the generated set, or a board edit of the card, refuses the close.
- The fold: backlog-fold.mjs (RR-0962), by --next or --lane mcengine97.
- No push meanwhile (Spec 137 §7.5).
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token appears in any subject or trailer (trap 3).

## 7. The DB job hand-off (task-100 J6, task-163 GO)
- J6 on the test stack, with the real hooks:
  - migration 342 alone (migrate.js --only=342). If the stack already holds 343 (task-529), 342 still applies alone: nothing below 342 is held, and neither file names the other's objects (migrate-select.js);
  - the introspect, checked against D's schema.ts block (a mismatch is a job stop and a fix commit on this lane before the close);
  - npm run test:db -- src/tests/db/parcel-owner-inputs.db.test.ts;
  - a measured relation size before and after planting five entries on one lot (ST-3 per-entry growth; D-4 cap of 5 a day).
- Dev, on the operator's typed GO only: migration 342 (--only=342), in either order with task-530's 343. No row is planted on dev. The MF-19 switch and the web switch stay off (6c.10).
- task-100's planner owns the job folder.

## 8. Report fields this card feeds (task-345 gap table, docs/reference/maxbld-report-v2-schema.md)
- o7 "Max Build Size" (:172, :173), "the renovation gain is stored only after house details (MB-42, INC-6c)": this card builds the engine half (the entries read, the renovation rows computed, the six sizes RR-0955 asks for among them). The rows reach the page when task-138 binds Option 7.
- o7 "Cost to Build" (:174): not this card. The six lines exist (task-79); their sizes are priced at open by task-277 once the record holds Option 7.
- o7 "Add house details" (:180): this card builds the store behind the input. The bubble and button stay with task-138, task-137 and task-78.
- No gap row names task-97. The table's text is not changed; report-schema --check stays green.
- Overlap with folded and moving cards (shared paths from their Files lines):
  - task-518, task-502, task-523: no shared path.
  - task-522 (folded 9cb835a0d): read-stored.ts and project.ts. This card's statement edit lies outside the PARCEL_SQL lines 522 changed (read-stored.ts:53-70).
  - task-188 (folded be89b3751): the catalogue, the layer3-catalogue pin, the table_version files, the decl, the landing sample and the goldens. Every base above is read after it.
  - task-519 (folded 05f11c52d): read-stored.ts (:306), project.ts, the decl, the landing sample, both golden folders and the schema outputs. Every base above is read after it.
  - task-79 (folded c9fbc07ea): the 29 scorecards (row 1, re-pinned here, §5). Code paths (parcel-cost.js, migration 343, Spec 88): none shared. The inventory pair is shared only if this card moves it, which is not expected.
  - task-527 (folded fe4770e5e): no shared path. Its fold tool and close check govern §6.
  - task-521 (Report lane, LATER, refresh in progress; RR-0964 moves it beside this card):
    - shared: report-v2.decl.json, web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, and docs/reference/maxbld-report-v2-schema.md and maxbld-report-v2.sample.json only if this card moved them, which is not expected;
    - this card edits none of those by hand (writers only);
    - if task-521 launches first, the decl :14 and schema md cites above are re-read at launch (trap 4);
    - each card's fold is refused while the other is in output review or grounded (windowRefusal, backlog-fold.mjs:429), and the second to fold regenerates the report family on the merged tree (Spec 137 §7.4).
  - task-528 (tooling, LATER, Files set at its plan): no shared path expected; it changes the plan-refresh tooling this card's records may use.
  - task-531 (Phone lane, Tracked Lots, LATER, Files set at its plan): the Tracked Lots read reaches readStoredRecord and readRecordInputs (tracked.ts:195, read-stored.ts:252). If its Files line names read-stored.ts or tracked.ts, the second card to launch re-reads these cites (trap 4).
  - task-529 and task-530 (migration 343 DB cards): no shared file. Apply order with 342 is free (§0, §7).

## 9. Size (MEASURED = git diff | wc -c of the precedent named; GUESS otherwise)
- Method: the review range is the lane diff minus the exempt globs (rule-lists.json:264). Paths under docs/reports and backlog are optional in the range (check-lane-close.mjs:191), so they are counted apart.
- Part 1, about 72,500:

| Item | Characters |
|---|---|
| MB prereg | 10,400 MEASURED (188's prereg-MB-120-1.json: 10,449) |
| T1 | 17,500 GUESS (v2's 16,000 plus (f)) |
| T2 | 10,500 GUESS (341's infra test file: 10,466) |
| T4 | 4,000 GUESS |
| migration | 7,000 GUESS (305's add, the same shape: 6,761) |
| read-stored.ts | 3,500 GUESS |
| report-compute.ts | 2,000 GUESS |
| the core | 5,000 GUESS |
| renovation.js | 4,000 GUESS |
| building-types.json | 2,000 GUESS |
| catalogue | 4,000 GUESS (one fact line out, one row expression changed, long-line context) |
| re-pins | 3,000 GUESS |

- Part 2, about 40,000:

| Item | Characters |
|---|---|
| T3 | 15,000 GUESS (305's db test file: 15,111) |
| MF prereg | 5,500 MEASURED (188's prereg-MF-123-1.json: 5,501) |
| rls arms | 2,700 MEASURED (265's 9c0afbaa1: 2,666) |
| Spec 114 note | 2,000 MEASURED (265's 9c0afbaa1: 2,020) |
| src-sql-ledger | 2,700 MEASURED (265's 9c0afbaa1: 2,685) |
| table_version files outside docs/reports | 3,500 MEASURED (188: 1,143 + 936 + 690 + 686) |
| decl and landing sample | 1,400 (landing 901 MEASURED at be89b3751; decl line 500 GUESS) |
| schema.ts and relations.ts | 7,400 MEASURED (341's b8ccecc2a: 4,140 + 3,209; 335's bd4cfbad8: 5,004) |

- Optional docs/reports paths, about 31,600, which fit in Part 2 if a lens takes them:
  - the MB-42 panel 3,955 and the MF-129 panel 2,830 (188's MEASURED);
  - MB-27L2-G-STOR.json 701 MEASURED;
  - the 29 scorecards, row 1, 24,064 MEASURED (task-79's c9fbc07ea; the same as task-508's 354274f68).
- Not counted (exempt globs): the 104 goldens (78,112 MEASURED at be89b3751), the 127 pair, the loop record.
- Total: about 112,500 in range, 144,000 with the optional paths, in two parts, under Spec 137 §7.1's two parts of 80,000. T3 sits in Part 2; with it in Part 1, Part 1 would be about 87,500.
- If a part measures over 80,000, stop and ask once (Spec 137:209).

## 10. Storage
- One table: at most five active rows per lot plus history. No backfill.
- The record rows of an entered lot are rewritten in place (unique key, no growth).
- No renovation row is stored until task-138. parcel_maxbld_scenarios gains no row.
- Measured by J6 (§7).

## 11. Carried and not built here
- Carried from task-98:
  - task-98's "one red-first test per input" (§4 T1 (b));
  - its acceptance and process lines (A to E map acceptance #1 to #8 as in task-188 §7);
  - R+24 and R+25, the store half.
- Carried from the task-79 fold:
  - the row 1 re-pin (§5, this card second);
  - the six cost-line area rows produced for a lot with owner input (T1 (f));
  - the MB-94 note correction (§6 O1).
- Rulings since v2, each placed:
  - RR-0944: covered. Six cost lines (task-79, built). The engine keeps RB per the key; there is no cost line for it.
  - RR-0950 (Option 7 is Back; the five within it): task-277 (its dated note :95, the Option 7 text rows). The engine's rows already hold Back (reno_back_gfa_m2) and the five.
  - RR-0955 (the Max Build line shows each option's renovation size): the engine half is covered (§8). The size shown in the loading animation is the loading build's question; the orchestrator's reading names task-510's plan.
  - RR-0957 (1) Gut job shows the whole existing area, and (2) the two basement options show the same figure: covered by the catalogue as approved. reno_existing_gfa_m2 is the Gut job row (:340). reno_basement_finish_m2 and reno_basement_underpinned_m2 (:359, :360) are equal on an unfinished basement. These are mock rulings; no engine change.
  - RR-0963 (title "Renovation (Back)"): the mock and task-277; not this card.
  - RR-0964 (report work follows the schema and the mock): no report text or page change in this card; it applies to task-521, task-138 and task-277.
- Not built, each to a named home:
  - the entry sheet, its route, the contract descriptor, the D-4 controls (signed-in, five a day, audited admin revert), its switch, the offboarding descriptor row for entered_by, and the typed footprint unit. Home: the entry card (task-138 holds R+24 and R+25; the route home goes in an orchestrator dated note on task-138; OPT-LANE-ENGINE §7);
  - the semi wall distance and the semi/detached answer (INC-7 B1 and B2): task-213 (GAP.12) at increment 7, adding its keys by its own migration (MB-42 note :768: "no input built early");
  - storing Option 7 rows: automatic when task-138 puts Option 7 in the page table;
  - pricing the six renovation sizes: task-277 at open (RR-0934);
  - the inc-semi test-2 dated note (R2) and the A-ST4 text (task-43): orchestrator records;
  - J6 and the dev GO: task-100 and task-163;
  - no reading row is added (M-481 "no reading row beyond the stamp row": the stamp is the record column).

## Known traps
1: applies, §4 and §5: the layer3-catalogue PINNED_SHA moves once in D, on the base task-188 set (catalogue 8e9734ee..., buildingTypes d25cb4d6...); row counts stay as 188 left them. Scorecard row 1 moves once in E, 324 → 325: task-79 folded first, so this card makes the second re-pin.
2: applies, §5 and the Files line: every generated output is named with its writer and exact command.
3: applies, §6: ids MB-42 and MF-129 only; the token classes are stated.
4: applies, §0 and §8: every cite is read at one head, c93a1e7a8, after the 188, 522, 519, 527 and 79 folds. No running lane changes a cited file today. task-521 and task-531 may launch beside this card: their shared files are named in §8, and those cites are re-read at launch.
5: not applicable, this card adds no key to scripts/surfaces/_schema/report-page.json; the goldens move only their decl fingerprint line.
6: applies, §6 C: the four new test files are checked against the chk3 component globs; tests take no ledger row (chk3-nothing-new.mjs:23).
7: applies, §4: the re-pins and the green-by-grep list, task-79's cost tests included (none turns red: they read static fixtures and the batch table).
8: applies, §3 (and §0 on the cost step's source).
9: applies, §5: the goldens and the landing sample are written by report-capture.ts and report-page-capture.ts under the one-line gate.
10: applies, the Files line is set once, in the Description.
11: applies, §5 and §6: round-94 is written once, last.
12: not applicable, no page, sheet or admin form changes in this card, so there is no 375px or tablet layout.
13: applies, §2.4: the stored reason words are the approved key's words from building-types.json renovation.words; no page copy is written (RR-0963 and RR-0964 are other cards', §11).
14: applies, §11: task-98, the task-79 fold's carried items, the OPT-LANE-ENGINE §7 items, and the 6c.6 and 6c.7 decision rows.

Acceptance:
- Migration 342 creates parcel_owner_inputs: five keys, one active row per lot and key, history and revert, Class B. It is written, not applied.
- A planted house entry or lot-size entry on one lot:
  - moves only that lot's stamp;
  - gives renovation rows that equal the approved key (the no-cap lots included), with the six area rows task-79's cost lines name;
  - leaves every other lot's rows, and the lot's non-renovation rows, byte-equal.
- Each of the six inputs changes a named row in a test.
- With no entry, no renovation row exists (ST-4).
- Every --check is green. Spec 133 is unchanged. Each golden moves by the decl fingerprint line only. Scorecard row 1 reads 325.

Questions: none for the operator, beyond the yes/no lines the orchestrator carries.
- The table shape is ruled (R4 / D-71).
- Stored-on-entry is ruled (R2 / A-ST4).
- The lot-size re-evaluation is ruled (MF-19 D-8, 11a.9, FE-20).
- The semi keys are placed (MB-42 :768, task-213).
- The catalogue fix matches the approved key.
- Migration 342 keeps its number (§0).
- Later: only the typed GO (task-163) and, if a part measures over 80,000, one size ruling.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Option 7 owner inputs. Joined into it: task-98 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md section 7, from line 339 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

Dated note 2026-12-08 (orchestrator, not a ruling): PLAN-97-v2 is written and re-pointed to board head 4bf47d38c (~/Buildo-scratch/lanes-20261208/planners/PLAN-97-v2.md; card setup items and owed notes in planner-97-v2-tail.txt beside it). Not yet on the card and not yet reviewed. The planner's launch condition: task-519 is folded first, because task-519 (RUNNING, lane mcreport519) changes read-stored.ts and project.ts, which this plan cites and edits (Spec 137 section 7.6 trap 4). The plan review runs when task-519 has folded, and the launch follows in the same sitting. Operator questions: none.

Dated note 2026-12-08 (orchestrator, not a ruling): PLAN-97-v3 is on the card, re-pointed to board head c93a1e7a8 after the folds of task-519, task-527 and task-79 (planner hand-back ~/Buildo-scratch/lanes-20261208/planners/planner-97-v3.txt.last). This replaces the note above that says the plan is not yet on the card and that the launch waits for task-519. The planner's open questions (hold the close for task-163's dev run; no storing of the entered lot's renovation rows here; the basement-new row kept per the approved key; the six-area-row test kept) go to the plan grounder.
<!-- SECTION:NOTES:END -->
