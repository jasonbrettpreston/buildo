---
id: TASK-79
title: >-
  5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one
  parcel_cost_lines row...
status: BUILT
assignee:
  - '@lane-mcrecords79'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T13:51:00Z'
due_date: '2026-11-26'
labels:
  - '5'
  - plan:5.6
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:RH
  - comp:GO
  - comp:ID
  - comp:STO
  - comp:AV3
  - comp:HS
  - comp:FIT
  - R11
  - LANE-RECORDS
  - COST
milestone: m-6
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.6
  - scripts/lib/parcel-cost.js#L403 sha256=a2a5146712d4
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1
    sha256=1f5e65442637
  - docs/reports/reviews/task-79/GROUNDER-PLAN.md
  - docs/reports/reviews/task-79/TRIAGE-PLAN.md
  - docs/reports/reviews/task-79/seat-integration-1.md
  - docs/reports/reviews/task-79/seat-reality-check-1.md
  - docs/reports/reviews/task-79/seat-regression-1.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-5 backlog/docs/increments/doc-7 - Increment-5-requirements.md
  - >-
    compliance:ms-5 backlog/milestones/m-6 -
    increment-5-garden-suite-add-on-[5].md
  - docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md
  - docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md
  - docs/reports/lanes/2026-12-08/mcrecords79/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-7 - Increment-5-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: 5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one parcel_cost_lines row (new migration, operator DB job, id by mkdir) per garden type, captured by the J10 run (8.29-8.31). The House-cost basis on the card is STILL OPEN (Q-5-COST)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.25 day + J10 already planned

Plan text at the snapshot: READY (code); House-cost basis waits Q-5-COST
landingPush: push 9 (8.33)
slicePart: (6)
planNote: 5: dependsOn ["6.43"] (8.31 already depends on 7.4; the code builds on the post-push-6 tip)
planNote: gaps: closes GS-HC, GS-SC (house and garden-suite cost tiles) (cost lines already planned by 5.6)
who (plan text): lane
element ids delivered: GS-HC, GS-SC

Current scope (2026-12-08; RR-0932, RR-0937, RR-0938, RR-0940, RR-0942, RR-0943, RR-0944; PLAN-79-v3, prior text above kept): 16 scenario cost line definitions and migration 343 (a file, not applied by the lane). Part A, Option 5: six lines, the house on main_gfa_with_suite_sqm and the garden suite on suite_gfa_sqm for each of the three garden-suite types. Part R, Option 7 (joined: task-208): the six costs of RR-0944: back, back and up, expand envelope, gut job, basement renovation, basement underpinning; no new-basement line. Part H: the other roof form of Options 3 and 4, four lines. Prices are computed at each open by task-277 and are not stored, so this card closes no element on its own. No renovation cost shows on any lot until the owner record of task-97 exists. The capture and the sameness check are deferred (RR-0943). Option 6 laneway lines and Option 8 wait. The spec text is task-526. landingPush: push 9.

Files: backlog/tasks/task-79 - 5.6-Garden-suite-cost-lines-one-SCENARIO_COST_LINES-entry-one-parcel_cost_lines-row....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-94-2.json, scripts/lib/parcel-cost.js, migrations/343_mb86_scenario_cost_lines_inc5_inc6.sql, src/tests/parcel-cost-scenario.logic.test.ts, src/tests/compute-parcel-cost-scenario.logic.test.ts, docs/specs/01-pipeline/88_parcel_cost_model.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, docs/reports/panels/MB-94.json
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
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-79-v5 (task-79, joined task-208 by RR-0942; lane mcrecords79; type build; parts A, R, H)
Planner, read-only, 2026-12-08. Cites read at board head c9c680ebe (code and specs are unchanged since cbfee7ba1; only card files moved). No database run. Execution provider: claude. The spec text is task-526's, not this card's. v3 changes v2 for RR-0943 (no capture or sameness check now), RR-0944 (the six Option 7 costs) and the claimed ids (migration 343, round-262).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Facts this plan rests on
- Scope:
- Part A: Option 5, the garden-suite lines (RR-0932, RR-0937, RR-0938).
- Part R: Option 7, the renovation lines (RR-0940; RR-0942 "1. yes" joins task-208; RR-0944 sets the six).
- Part H: the other-roof-form lines of the Options 3 and 4 inner block (RR-0940; RR-0631).
- Option 6 waits for MB-107. Option 8 waits (RR-0940).
- task-277 owns the open-time pricing and every report binding; neither is planned here.
- task-526 owns the P9 spec text.
- The J10 capture and the sameness check are deferred (RR-0943); nothing here feeds or needs them.
- The one standard (grounder Sonnet-Rule-COSTSET answer 4):
- a line is one SCENARIO_COST_LINES entry (scripts/lib/parcel-cost.js:398-405) plus one parcel_cost_lines row (the 298 and 317 migration form);
- the price is computed at each open by lineCost (:248, exported :578) with premium 1 (:481), on the live archetype_cost_rates row, and the page price is not stored (P9, doc-16:38, RR-0934); the cost step still writes the 16 lines into the per-lot parcel_cost_menu as it does the 5 scenario lines now, read by no page (the section 5 lock); retiring that store is MB-94 (task-217, MCBYLAWS-QUEUE.md:688).
- Two lines on one building type are allowed: detached_house has three (:400-401).
- Engine behaviour:
- a stored row is read as `${building_type}/${field_id}` (:482-483);
- a missing area row states no_area_row (:499);
- a row whose status is not computed, not_buildable or not_modelled states l3_<status>[:<reason>] (:501-503);
- a line with no parcel_cost_lines row states no_rate_line (:510-514);
- an unknown parcel_cost_lines id halts the step (:437-439).
- Part A rows:
- The garden rows belong to the three add-on types (scripts/seeds/bylaw/building-types.json:8-10), written under building_type = the type id (split.js:247) and keyed by field_id (split.js:244).
- The field ids are suite_gfa_sqm and main_gfa_with_suite_sqm (building-types.json:171, :174), tier bylaw_derived (maxbld-field-lineage.json:2221-2252, :2668-2688).
- Draft v3 (B-current.html:1345-1347, :1756-1758): "House: Max Build Size" = main_gfa_with_suite_sqm and "Garden suite: Max Build Size" = suite_gfa_sqm. Both cost boxes read "no field yet".
- Part R rows:
- The renovation types are at building-types.json:12-93. RR-0944 sets the six costs: "back, back and up, expand envelope, gut job, basement reno and basement underpinning - (disregard new basement)".
- The stored rows (layer3-catalogue.json):
- reno_back_gfa_m2 (:343) = reno_back_footprint_m2 × reno_back_storeys. The back extension alone, with no FSI room or envelope room cap (renovation.js:86-88).
- reno_addition_gfa_m2 (:348) = min(reno_up_gfa_m2 + reno_back_gfa_m2; reno_fsi_room_m2; reno_envelope_room_m2). Back and up, capped (renovation.js:89-93).
- reno_expand_gain_m2 on renovation_expand.
- reno_existing_gfa_m2 on renovation_interior.
- reno_basement_finish_m2 on renovation_basement_finish.
- reno_basement_underpinned_m2 on renovation_basement_underpinned. This is the existing basement's livable area (ex_footprint_m2 × the livable share × has_basement), not only the new depth.
- Naming: draft v3 draws one block, "Addition (Back/Up)" (B-current.html:1412-1520). The picture tuner names "Addition - Back and Up", "Basement renovation (No underpinning)", "Basement (Underpinning)", "Gut job" and "Expand Full Envelope" (RR-0836). Back alone first appears in RR-0944.
- Rates (migration 205): BAS_UNDERPIN 1,615 (:34), BAS 753 (:35), INT 3,229 (:36), ADD 4,306 (:37). The legacy mapping is in migration 248:43-55: addition ADD medium, gut INT low, basement BAS medium, basement_underpin BAS_UNDERPIN medium.
- The renovation rows exist only where an owner record exists (ST-4, MCBYLAWS-QUEUE.md:92). Today the step reads no owner entry, so no lot has them (PLAN-97-v1 §0, §3).
- Part H rows:
- gfa_flat_m2 and gfa_pitched_m2 are stored for detached_house, detached_houseplex and house_with_secondary_suite (layer3-catalogue.json:247, :279).
- Only detached_house has flat and pitched lines today (parcel-cost.js:400-401). Pitched a and b share gfa_pitched_m2 (:401).
- Draft v3 draws the inner "Other roof form" block with its own Cost to Build for Option 3 (:1237, "Houseplex (4 Units) · Flat Roof") and for Option 4 (:1298, "House with a Secondary Suite · Flat Roof").
- Option 8's inner block (:1548, sixplex) waits (RR-0940).
- Rate table and the older lines:
- Rates are read live at each step run (compute-parcel-cost-estimates.js:92-98). LANE_GARDEN is 5,382 (205:29). FB is 4,844. HOUSEPLEX was added by 298.
- Rate check (RR-0934): migrations/*.sql writers of archetype_cost_rates are 205 (all rows: LANE_GARDEN 5,382 at :29, BAS_UNDERPIN 1,615, BAS 753, INT 3,229, ADD 4,306) and 298 (HOUSEPLEX 4,306); 209 and 227 only name it; no later migration writes it, the step reads it live at each run (scripts/lib/compute/compute-parcel-cost-estimates.js:92-98), and the MB-90 refresh (task-146) is unbuilt; the live dev rows were not read (no database: UNVERIFIED).
- RATE_CONFIDENCE (:426) names FB and HOUSEPLEX only. Every new archetype carries null: no FE-06 word is cited, and "Med-High" is not in the enum (report-tree.schema.json:135).
- The older stored lines are PARCEL_COST_LINES (:94-108): garden_suite on max_garden_suite_gfa_sqm and laneway_suite on max_laneway_suite_gfa_sqm (:104-105), premium included (:237-249), stored per lot. They are declared at report-v2.decl.json:2220 and :2230 (source parcels:parcel_cost_menu, generated).
- No report-page.json part binds a cost-menu field. A value part must match exactly one declared name (src/lib/surfaces/report/core.ts:678).
- Unbinding the legacy values is MB-94's (MCBYLAWS-QUEUE.md:688, task-217).
- The gate:
- cite-arms fires only on layer23 or frontend globs (mcbylaws/protected-paths.json; cite-arms.mjs:174-184).
- parcel-cost.js, migrations and src/tests/*.logic files are neither. The prereg json is layer23 and is exempt when committed alone (:186).
- check-task-files fires when a src, scripts, mobile or migrations file is staged (check-task-files.mjs:11).
- Ids (claimed): migration 343 and prereg round-262. task-97 holds 342, round-260 and round-261. The prereg is prereg-MB-94-2.json (only -1 exists, b0f92fe5f, the 317 precedent).
- Precedents: 43925bfee (the suite line, migration 317, key and tests); ee37b9e96 (29 step reports, row 1, after a migration).

## 1. Rules quoted first
- RR-0937: "There is a box - house cost to build and a box for GArden suite cost to build - you need to validate the right field names here from the report.  The total cost of the house + Garden suite does not have a home yet on the report.  3. No not required yet."
- RR-0938: "yes the lanesuite suite pricing in option 6 is the same - let's do them both."
- RR-0934: "... Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions".
- RR-0940: "We should inlcude option 7 as well because the increment creating it is complete.  Option 8 should wait."
- RR-0942: "1. yes" (join task-208's Option 7 lines into task-79).
- RR-0944: "for renovations - we have back, back and up, expand envelope, gut job, basement reno and basement underpinning - (disregard new basement) - 6 cost to builds".
- RR-0943: "We don't need this test or testing right now - validate later? should be straight forward - I can see teh sq footage".
- RR-0631 (2026-11-30): "yes engine price both - for sure - all options and options within options".
- The 2026-11-15 hold (MORNING-DECISIONS.md:339): "I think we hold on the laneway suite - but I think we still provides it as a scenario in the report" then "a".
- MB-107 (MCBYLAWS-QUEUE.md:992): "Nothing is built before 2027-01-14 (date unchanged, operator-set)".
- Where the rulings are (MORNING-DECISIONS.md): RR-0932 :4852, RR-0934 :4874, RR-0937 :4891, RR-0938 :4896, RR-0940 :4908, RR-0942 :4917, RR-0943 :4922, RR-0944 :4930, RR-0631 :3230, RR-0794 :4170, the Option 6 hold :339.
- MB-94 note 2026-11-12 (MCBYLAWS-QUEUE.md, MB-86 row): "Later scenarios (garden / laneway, renovation) get their line when their increment closes, never before their rows exist."
- Increments 3 to 6 are closed; push 6 landed 2026-11-18 (MORNING-DECISIONS.md:983).
- M-67 (69a:127): Layer 3 produces sizes only.
- RR-0477: a database step stays on its own card. RR-0709: dev only on the typed GO. Size: Spec 137:208-209.

## 2. Part A: Option 5, six lines (field names validated by RR-0937)
| id | archetype | base |
|---|---|---|
| scenario:detached_house_garden_suite/main_gfa_with_suite_sqm | FB | high |
| scenario:detached_house_garden_suite/suite_gfa_sqm | LANE_GARDEN | high |
| scenario:detached_houseplex_garden_suite/main_gfa_with_suite_sqm | HOUSEPLEX | low |
| scenario:detached_houseplex_garden_suite/suite_gfa_sqm | LANE_GARDEN | high |
| scenario:house_with_secondary_suite_garden_suite/main_gfa_with_suite_sqm | FB | high |
| scenario:house_with_secondary_suite_garden_suite/suite_gfa_sqm | LANE_GARDEN | high |
- Precedent: garden_suite LANE_GARDEN high (248:47), the suite house FB high (317:19), the houseplex HOUSEPLEX low (298:43). The planner's own choices, not precedent: the houseplex garden house low and the suite-house roof forms FB high.
- No line is built for gfa_max_m2 or main_gfa_without_suite_sqm of an add-on type, and none for the house-plus-suite total (RR-0937).
- Option 6: no laneway line, because no laneway type or Layer 3 row exists (building-types.json:4-10) and the operator holds MB-107 to 2027-01-14 (MCBYLAWS-QUEUE.md:990-996); RR-0938 is met by the section 5 lock on both stored paths, and the lines are owed at MB-107 build. Pending: if he reads RR-0938 as ordering the laneway type built now, that reverses the MB-107 hold and is his word.

## 3. Part R: Option 7, six lines (RR-0944; joined from task-208)
| RR-0944 cost | id | archetype | base | priced field (what the price covers) |
|---|---|---|---|---|
| Back | scenario:renovation_addition/reno_back_gfa_m2 | ADD | medium | the back extension alone (back footprint × back storeys); NOT capped by FSI room or envelope room (the Spec 88 note says so) |
| Back and up | scenario:renovation_addition/reno_addition_gfa_m2 | ADD | medium | the added floor area of back plus up, capped by FSI room and envelope room; not reno_total_after_m2 |
| Expand envelope | scenario:renovation_expand/reno_expand_gain_m2 | ADD | medium | the gain to the envelope |
| Gut job | scenario:renovation_interior/reno_existing_gfa_m2 | INT | low | the whole existing floor area (envelope unchanged) |
| Basement renovation (no underpinning) | scenario:renovation_basement_finish/reno_basement_finish_m2 | BAS | medium | the livable area of the unfinished basement |
| Basement underpinning | scenario:renovation_basement_underpinned/reno_basement_underpinned_m2 | BAS_UNDERPIN | medium | the livable area of the existing basement (the whole lowered area, footprint x livable share x has_basement) |

- No line names renovation_basement_new (RR-0944 "disregard new basement"). Its stored rows, if any, are priced by no line.
- Back and up, gut, basement finish and underpinning follow the legacy mapping (248:43-55); Back and Expand envelope are the planner's choice of ADD medium, following the addition line. The rates exist (205); no new rate row.
- What the stored rows cannot support: a capped back-only figure. reno_back_gfa_m2 carries no FSI or envelope cap; only the back-and-up total is capped (layer3-catalogue.json:343, :348; renovation.js:86-93).
- Back is priced on reno_back_gfa_m2 as stored. The Spec 88 note says it is the back extension before the FSI-room and envelope-room caps that Back and up carries, so where a cap binds the Back price is above what Back and up shows, and task-277 shows Back with its own size. Part R is six lines.
- The Spec 88 note also says Expand envelope prices reno_expand_gain_m2 (= reno_envelope_room_m2, no FSI cap, renovation.js:122), which is never below Back and up (min of raw, FSI room, envelope room, renovation.js:93); Back and Expand envelope are priced before the limits Back and up carries.
- Owner records:
- No lot shows a renovation cost until task-97's owner record exists. The order is task-97, then its DB cards task-100 (J6 rehearsal) and task-163 (dev GO), then task-277 prices the record's size at open.
- Until then no renovation row exists on any lot, so every R line states no_area_row.
- Nothing is pulled forward: increment 6 is closed, and task-97 is not added to task-277's dependencies (grounder answer 2).
- What the tests plant (§6): synthetic stored renovation rows, the shape an owner record will produce (building_type, field_id, status, value, reason, flags, content_sha), built by the file own row() builder (parcel-cost-scenario.logic.test.ts:46-49); src/tests/factories.ts has no Layer 3 row builder and none is added. No owner input and no task-97 code is used, and no database is touched.

## 4. Part H: other roof form, four lines (grounder recommendation COSTSET answers 1 and 4, standing under RR-0359; operator words RR-0631 and RR-0794)
| id | archetype | base |
|---|---|---|
| scenario:detached_houseplex/gfa_flat_m2 | HOUSEPLEX | low |
| scenario:detached_houseplex/gfa_pitched_m2 | HOUSEPLEX | low |
| scenario:house_with_secondary_suite/gfa_flat_m2 | FB | high |
| scenario:house_with_secondary_suite/gfa_pitched_m2 | FB | high |
- Why here now:
- The standard puts every new line definition on task-79 (grounder answers 1 and 4).
- No card owns these lines today. task-277's 2026-12-04 note owns the block's price and display, and the line definition moves here.
- Increments 3 and 4 are closed, so the rows exist on the cohort, which meets the MB-94 note's condition.
- Approved draft v3 draws a Cost to Build in both inner blocks (RR-0794). RR-0631's words are 'yes engine price both - for sure - all options and options within options'; that the other roof form block is an option within an option is the orchestrator's Reading, not a ruling. Option 4's pair is the planner's extension (inner block B-current.html:1298).
- It shares the file, the migration and the 29-report move with A and R, so joining saves a second migration (RR-0544).
- Which form is "the other" is read at open from the stored headline (fitted_family.headline_pairing, task-277's note). Both forms are defined.
- Option 4's pair is included because its inner block is the suite house (:1298). The grounder named only the houseplex pair.
- The bases follow each type's gfa_max_m2 line (298:43, 317).
- The Option 8 sixplex inner block waits (RR-0940).

## 5. The older stored lines
- report-v2.decl.json is untouched. It is generated; it serves the legacy lookup and the admin tool; its unbinding is MB-94's (task-217). The closed binding set FE-18, FE-27 and FE-39 is unchanged.
- New lock in src/tests/parcel-cost-scenario.logic.test.ts:
- no report-page.json part with `field` names a report-v2.decl.json field whose source is parcels:parcel_cost_menu;
- green today; red on a planted {field:'total'} and a planted {field:'area'};
- it covers both the garden_suite and laneway_suite stored lines (report-v2.decl.json:2220 and :2230), green today because no report-page part binds either.
- The stored laneway estimate is retired: RR-0938 and RR-0934, both later than the 2026-11-15 'a' reading, retire it, so R+23 shows the scenario card with no number until MB-107. Pending: if he wants the stored laneway estimate kept in See details as 'a' said, that reverses RR-0938 and RR-0934 for that line and is his word.
- report-page.json is not edited, and no page key moves.
- Not added (RR-0937 item 3): the two stale-rate tests.

## 6. Tests first (commit C2 red, then C3 green; npm run test -- <named files>, never the whole suite)
In src/tests/parcel-cost-scenario.logic.test.ts:
- DB_ROWS gains the 16 rows. RATES gains LANE_GARDEN 5382, ADD 4306, INT 3229, BAS 753 and BAS_UNDERPIN 1615, each with adjustment 1 and base 100 (205).
- Part A:
- G1: detached_house_garden_suite main_gfa_with_suite_sqm 200 m2 on FB is $968,800.00.
- G2: suite_gfa_sqm 40 m2 on LANE_GARDEN is $215,280.00, rate_confidence null.
- G3: the houseplex garden-type house, 300 m2, is $1,291,800.00, area_confidence low.
- G4: house_with_secondary_suite_garden_suite house on FB.
- G5, the basis lock (RR-0937): with main_gfa_with_suite_sqm 180, main_gfa_without_suite_sqm 250 and gfa_max_m2 260 planted on one add-on type, the house line's area is 180.
- G6: a suite row not_evaluated with reason no_room_for_suite_3m_minimum gives l3_not_evaluated:no_room_for_suite_3m_minimum and no number.
- G7: premium 1.35 is ignored.
- Part R (planted stored rows, §3):
- R1: on one renovation_addition lot, plant reno_back_gfa_m2 30, reno_addition_gfa_m2 50 and reno_total_after_m2 200. Back is 30 m2 on ADD = $129,180.00. Back and up is 50 m2 = $215,300.00. reno_total_after_m2 is priced by no line.
- R1b: with reno_back_gfa_m2 90 and reno_addition_gfa_m2 60 (a cap binds), Back prices 90 = $387,540.00. The test pins today's uncapped basis, which the Spec 88 note states.
- R2: renovation_expand 80 m2 is $344,480.00.
- R3: renovation_interior reno_existing_gfa_m2 150 m2 on INT is $484,350.00 (low band).
- R4: renovation_basement_finish 60 m2 on BAS is $45,180.00.
- R5: renovation_basement_underpinned 60 m2 on BAS_UNDERPIN is $96,900.00.
- R6: a row not_applicable with reason vacant_lot gives l3_not_applicable:vacant_lot and no number.
- R7: a lot with stored detached rows and no renovation rows (no owner record) gives every R line no_area_row.
- R8: a planted renovation_basement_new/reno_basement_new_m2 row yields no line. No SCENARIO_COST_LINES id names renovation_basement_new (RR-0944).
- Part H:
- H1: detached_houseplex gfa_flat_m2 300 m2 on HOUSEPLEX is $1,291,800.00 (low).
- H2: house_with_secondary_suite gfa_pitched_m2 200 m2 on FB is $968,800.00.
- H3: a not_buildable pitched row keeps its reason and has no number.
- Every part:
- Each new row names an archetype inserted by migration 205 or 298 (one live table).
- The §5 lock.
- The parity test reads 298, 317 and 343.
- Structural lock: every SCENARIO_COST_LINES entry has id equal to scenario:<buildingType>/<fieldId>; the 21 ids are unique; each of the 16 new (buildingType, fieldId) pairs is a stored field: the renovation and roof-form pairs appear under that building_type in layer3-catalogue.json, and the garden pairs are the ids at building-types.json:171 and :174. The reshaped key test also pins 16 non-key lines per lot beside the 400.
- The "all five lines present" list becomes the full id list (21) and its title reads "all lines present, each with a total or a non-empty reason" (regression#9). The "13 existing lines are untouched" test (:276) keeps PARCEL_COST_LINES length 13 and no scenario: id, and its last assertion becomes expect(ids).toHaveLength(21) and expect(ids.slice(0, 5)).toEqual([MAX, FLAT, PITCHED, HOUSEPLEX, SUITE]).
- The key test is reshaped; src/tests/fixtures/cost/golden-25-cost-key.json stays byte-equal (the oracle is untouched):
- "the key has 125 lines" stays, and "unpriced 53" stays.
- "the engine produces exactly those lines" becomes: the engine's lines whose id is a key line equal the key exactly, and every other engine line is not_evaluated / no_area_row on all 25 lots, counted exactly 25 x 16 = 400.
- Every produced line is still checked. This departs from 43925bfee (which added key rows) because 400 rows carrying no number would add about 144,000 characters.
- Re-pins (named; red at C2, green at C3):
- COST-9 (parcel-cost-scenario.logic.test.ts:144): refused 5 becomes 21 (one inherited refusal plus 20 no_area_row lines); gfa_computed_cost_missing stays 0.
- status parity (parcel-cost-scenario.logic.test.ts:252): refused 2 becomes 18 (the flat area_not_priceable line, the suite no_area_row and 16 new no_area_row lines); priced 2, not_modelled 1, gfa_computed_cost_missing 1 stay.
- In src/tests/compute-parcel-cost-scenario.logic.test.ts, SCENARIO_ROWS (:32-38) lists the 21 rows in the same order as the new SCENARIO_COST_LINES array (the :57 id-order pin compares in order), and the :150 count re-pins refused 3 to 19 (parcels 1, priced 1, at_least 1, exceed_coa 1, gfa_computed_cost_missing 0 stay).
- Green by grep (any other red is a STOP): parcel-cost.logic, compute-parcel-cost-scenario.logic, steps/compute_parcel_cost_estimates/violations, control-panel.logic, cost-meta-no-logic-variables.logic, s4-empty-source-guard-real-descriptors.logic, report-page.logic and report-schema.
- Read at plan: pricing-tables.db.test.ts:94, :149 and :155 pin 13 parcel_cost_lines rows and select every row (no scenario filter); migrations 298 and 317 already insert scenario rows there, so the pin is already out of step on a fully migrated test database (live-DB test, skipped without a database; not run here: UNVERIFIED). This card does not edit it; the section 9 rehearsal runs it on the test stack and any red there is that card finding, not a STOP here.

## 7. Build and generated outputs
- parcel-cost.js: 16 entries in SCENARIO_COST_LINES, grouped by part, with a comment citing increments 3 to 6, RR-0937, RR-0940, RR-0942 and RR-0944. The comment "Later scenarios add a line when their increment closes." (parcel-cost.js:403) is replaced by one that names RR-0937, RR-0940 and RR-0942, says renovation rows exist only with an owner record (task-97) and that laneway lines wait for MB-107. RATE_CONFIDENCE is unchanged.
- migrations/343_mb86_scenario_cost_lines_inc5_inc6.sql, in the 317 form:
- header with SPEC LINK Spec 88 §2.3 and §2.4 and this card's note, and "OPERATOR DB JOB. This file is committed, NOT applied by the lane. Until applied each new line states no_rate_line; it never halts the step";
- SET LOCAL lock_timeout = '5s'; (the 317 value); the runner wraps one file in one transaction, so a timeout fails the whole file with nothing applied and the operator re-runs it;
- 16 rows, INSERT ... ON CONFLICT (id) DO NOTHING;
- a comment-only DOWN holding the DELETE FROM parcel_cost_lines WHERE id IN (the 16 ids), as 317 does; rollback order: delete the rows, then revert the code (an unknown parcel_cost_lines id halts the step, parcel-cost.js:437-439);
- scripts/hooks/validate-migrations.sh, scripts/hooks/check-migration-down-comments.sh and scripts/validate-migration.js run green.
- Spec 88: one dated note placed after :142 (the 2026-11-13 suite-line note; task-526 writes after :98, a different hunk). It says:
- the lines, their archetypes and their priced fields;
- Back's uncapped basis;
- that no line prices a new basement (RR-0944);
- that the page price is computed at open by task-277 and is not stored;
- that the renovation lines price only an owner record's size;
- that the laneway lines wait for MB-107.
- Admin pages (no change made):
- ParcelCostTool.tsx:112-120 lists every object menu key not in its label table, so after the next cost run each lot's admin menu shows 16 more rows, as it shows the 5 scenario rows now; no change is made there.
- The admin pricing grid reads every parcel_cost_lines row with no scenario filter (control-panel.ts:517), so after 343 it shows and edits the 16 new rows as it does the 5 scenario rows; the LinesGrid.tsx:3 comment 'the 13 rows' is stale and left; no test pins a count.
- Generated outputs (each --write is followed by its --check):
- node scripts/analysis/report-fields.mjs writes the inventory pair (the parcel-cost.js sha line).
- After node scripts/analysis/report-fields.mjs --write, any diff in the pair other than the parcel-cost.js sha line is a STOP (code-link.mjs:44 also reads parcel-cost.js). task-132 (LATER) lists the same pair: whichever of task-79 and task-132 folds second regenerates it from the post-first head, and the O1 note on task-132 says so.
- The 29 step reports: node scripts/analysis/step-validate.mjs --step=<slug> --fast --write, one per report. Row 1 (migrations) moves once, from its value at launch (323, or 324 after task-97's 342). The compute_parcel_cost_estimates report may move its code-fingerprint row. Any other row moving is a STOP.
- schema.ts, relations.ts, the report schema and the page goldens do not move.

## 8. Commits, order and orchestrator notes
- O1, the orchestrator:
- writes the Description and the Files line;
- writes the dated notes:
- task-79: the stale lines ("captured by the J10 run"; "House-cost basis STILL OPEN" and "waits Q-5-COST"; "one row per garden type", now two; "closes GS-HC, GS-SC" and "element ids delivered", now the lines behind those tiles, which belong to task-277 and task-135/78) superseded; H and R added; R is the RR-0944 six. Implementation Note (2) "Option 5 and Option 6 are done together: the house and the garden suite of Option 5, the house and the laneway suite of Option 6" is superseded: the Option 6 lines are owed at MB-107 build. Two more stale lines are superseded by RR-0943: the Description line "Estimate: GUESS 0.25 day + J10 already planned" and, in the "Stale in this card" paragraph, "(the capture stays for the cohort only, as the sameness check)". The capture and the sameness check are deferred, and task-207, task-214 and task-215 gain and need nothing from this card.
- task-208: closed as joined when this plan is folded.
- task-277: the H and R lines are here; it corrects the o1 to o8 "task-214" rows in report-page.json. It also says: show Back and Expand with their own size and a 'before limits' word where the engine records that a limit binds (renovation.js:96); that wording is task-277's page text; whether it can read that word from a stored row is UNVERIFIED; a capped back-only row is a later engine card, not built here. No operator question.
- task-135: the GS-SC why text.
- task-138: the R lines are RR-0944's six; its "RA RI RB RE RF; UB excluded" title is superseded on cost.
- task-76: dated note: the stored laneway estimate is retired (RR-0938, RR-0934); R+23 shows the scenario card with no number until MB-107.
- MB-107: dated note: Option 6 cost lines owed at its build; RR-0938 read as above.
- writes the MB-94 queue note (the orchestrator's step; the queue file is protected and the lane does not edit it): a dated note under .cursor/MCBYLAWS-QUEUE.md:805: RR-0940 ('We should inlcude option 7 as well because the increment creating it is complete') and RR-0942 ('1. yes') release the six renovation lines; 'their rows exist' is read for renovation as the catalogued Layer 3 rows (increment 6 closed); the cost step writes 6 no_area_row entries per Layer 3 lot menu until task-97 lands, a churn the 2026-11-12 note avoided (the operator's words do not mention it; this is the orchestrator's reading);
- creates the two DB cards (§9);
- runs plan review.
- Operator questions: none. The plan grounder (Sonnet-Rule-PG79) ruled the three open questions; the two Pending items are in §2 and §5.
- C1: prereg-MB-94-2.json, the task file and docs/reports/panels/MB-94.json (the form of 0a045bb4d and affe11c7c, backlog-fold.mjs:231-241), never a loop round.
- round-262; rules ["M-67"]; zero scorer moves (no file under scripts/seeds/bylaw or scripts/analysis/bylaw moves); the ids by part.
- `docs(69a_mcbylaw_register): engine inputs prereg 2, the scenario cost lines of increments 3 to 6, committed alone with the task file (task-79)`
- C2: the §6 tests, red, with red.out in the lane dir.
- C3: parcel-cost.js, migration 343, the Spec 88 note, the inventory pair and the re-pins; green.out.
- `feat(88_parcel_cost_model): scenario cost lines for the garden-suite option, the renovations and the other roof forms, migration as a file (task-79)`
- C3 gates: npm run sql:lint (sqlfluff lint --dialect postgres migrations/) on 343, exit code recorded; a missing sqlfluff is a STOP for a note, not a skip.
- C3 exit criteria: a 5-10 item PASS/FAIL self-check of section 6 against the diff, printed before the station run.
- C4: the 29 reports, written once and last.
- `docs(124a_step_standard_policy_appendix): task-79 step report refresh after migration 343, row 1, generated`
- Then: the station on C4, the output review (one part), a separate grounder, close BUILT. No push.
- No M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id goes in a subject or trailer.
- Fold order with task-526: either first; the Spec 88 hunks differ.

## 9. The DB job (RR-0477, RR-0709)
- Migration 343 is written, never applied by the lane.
- Migration 343 is not parse-tested by the lane; it is the 317 form. The first parse and apply-time proof is the rehearsal card migrate.js --only=343 on the test stack, before any GO, and no infra test is added here.
- It rides a new card pair, created by the orchestrator at O1:
- a db-rehearsal card: the test stack, migrate.js --only=343; SELECT count(*) FROM parcel_cost_lines WHERE id LIKE 'scenario:%' returns exactly the 21 ids of section 6 (the five existing and the 16 new), compared as a list; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:renovation_basement_new/%' returns no row;
- a db-go card: dev, on the operator's typed GO.
- The code of C3 is on an environment before 343 is applied there; the db-go card says so on its GO line; the rehearsal card runs compute_parcel_cost_estimates on the test stack after migrate.js --only=343 on the C3 code and expects no halt; rollback deletes the rows before the code is reverted.
- Warn window: between C3 on an environment and 343 applied there, a lot whose area row for a new line is computed (Part H rows on the houseplex and suite-house cohort; Part A where garden rows exist) states no_rate_line and counts gfa_computed_cost_missing (parcel-cost.js:513-516), so the post check scenario_gfa_computed_cost_missing (viol == 0, WARN, not blocking; compute-parcel-cost-estimates.descriptor.json:232) reports violations on each cost run in the window. The db-go card applies 343 right after the C3 code is on dev and before the next cost run, and says a run in between shows WARN and is not a failure; the rehearsal card records the WARN count on the C3 code before 343 and zero after.
- It does not ride the cost-capture cards (RR-0943).

## 10. Report fields (gap table docs/reference/maxbld-report-v2-schema.md)
- This card closes no row: it adds no binding.
- Rows whose meaning changes (the text owners correct report-page.json; the table is regenerated):
- :170 GS-SC (task-135, task-78);
- :163 and :174, o5 and o6 Cost to Build (task-277);
- :109 and :143, o3 and o4 (task-277, inner block);
- :180 o7 Cost to Build and the Renovation scenarios row (task-277, task-138).
- Unchanged: the o6 held rows :172, :173, :176 and :177.
- o8 :189 keeps its text until Option 8 is released (RR-0940), but its owner reading task-214 is stale under RR-0943 and is corrected with the others by task-277's note.
- Consistent with the folds:
- task-502: row 1 = 323 and the inventory pair (re-pin from the value at launch).
- task-518: Spec 135 and 136 are not touched here.
- task-188, task-522, task-523: no shared path.

## 11. Size (MEASURED = git diff | wc -c of the named precedent; GUESS otherwise)
| Item | A | R | H |
|---|---|---|---|
| prereg | 4,100 MEASURED (b0f92fe5f: 4,149) | +500 | +200 |
| parcel-cost.js and migration | 5,000 GUESS (317 pair: 3,897) | +2,500 | +1,500 |
| tests and the key reshape | 15,000 GUESS (43925bfee tests: 14,255) | +9,000 | +4,000 |
| Spec 88 note | 2,500 GUESS | +1,200 | +500 |
| inventory pair | 1,000 GUESS | 0 | 0 |
| 29 reports, row 1 | 28,700 MEASURED (task-265: 28,674) | 0 | 0 |
- Total A+R+H: about 75,000, one review part.
- If the measured diff passes 80,000, stop and ask once (Spec 137:209). The likely split would be C1 to C3, then C4 alone.

## 12. Not built
- The house-plus-suite total (RR-0937).
- The Option 6 lines (MB-107).
- The new-basement line (RR-0944).
- The Option 8 sixplex inner block and cost (RR-0940).
- Pricing at open and every page binding (task-277, task-135, task-78, task-138).
- The owner record and its DB jobs (task-97, task-100, task-163).
- The J10 capture and the sameness check (deferred, RR-0943).
- The stale-rate tests (RR-0937 item 3).
- Rate-confidence words for LANE_GARDEN, ADD, INT, BAS and BAS_UNDERPIN: no FE-06 word is cited.
- Unbinding the legacy menu (MB-94, task-217).
- The P9 spec text (task-526).
- The rate refresh (MB-90, task-146).

## Known traps
1: applies, §6, §7: the key file and its 125/53 pins are unchanged; the reshaped count is 400; scorecard row 1 moves here and in task-97, and the second to fold re-pins.
2: applies, §7 and the Files line: the inventory pair and the 29 reports are named with their writers.
3: applies, §8: rows named in words; no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id in a subject or trailer.
4: applies, §0: cites read at c9c680ebe (code unchanged since cbfee7ba1); no running lane changes these files; task-526 edits a different Spec 88 hunk.
5: not applicable, no report-page.json key is added or removed and the page table is not edited, so no fixture, golden or sample moves.
6: not applicable, the new files are a migration and a prereg json, neither under a chk3 client component glob.
7: applies, §6: SCENARIO_ROWS, DB_ROWS, the parity list, the line list and the reshaped key test; the db test at :94 is read and is a STOP if it does not filter.
8: applies, §0 and §3: A and H read cohort rows now; R reads owner-record rows that exist on no lot until task-97, task-100 and task-163; the parcel_cost_lines rows hold only after the DB GO.
9: not applicable, no capture golden moves and the hand-authored cost key is left byte-equal.
10: applies, the Files line is written once, in the Description.
11: applies, §8 C4: the 29 reports are written once, last; no loop round.
12: not applicable, no page, sheet or admin form changes in this card, so there is no 375px or tablet layout.
13: not applicable, no page or placeholder copy is written; refusals reuse the engine's existing reason words.
14: applies, §12: the grounder items (stale-rate tests ruled out, laneway, Option 8, rate confidence, MB-90, task-208's held text, the deferred capture).

Acceptance:
- Lines: 16 (A 6, R 6, H 4). Migration 343 has the same number of rows and is written, not applied.
- Each line prices its own stored size on the live rate row through lineCost with premium 1.
- The garden house never reads gfa_max_m2 or main_gfa_without_suite_sqm. Back and up never reads reno_total_after_m2.
- No line names renovation_basement_new.
- Every R line states no_area_row on a lot with no owner record.
- No report page part can bind the stored cost menu.
- The cost key file is unchanged. Every --check is green.

Plan review round 1: 50 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-79/GROUNDER-PLAN.md; triage docs/reports/reviews/task-79/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#4 MED folded pin 13 parcel_cost_l
plan-compliance-agents-s5-1to3#7 MED folded Back is priced on re
plan-compliance-bylaw-133-p1#1 MED folded Back is priced on re
plan-compliance-bylaw-133-p2#2 MED folded Back is priced on re
plan-compliance-bylaw-133-p3#7 MED folded pin 13 parcel_cost_l
plan-compliance-inc-5#3 MED folded Back is priced on re
plan-compliance-ms-5#6 MED folded the page price is no
plan-compliance-ms-5#7 MED folded Back is priced on re
plan-compliance-plan-protocol#1 MED folded Back is priced on re
plan-compliance-step-132#3 MED folded the livable area of
plan-engineering-eng-all#2 MED folded npm run sql:lint (sq
plan-error-paths#1 MED folded The code of C3 is on
integration#1 MED folded COST-9 (parcel-cost-
integration#2 MED folded status parity (parce
integration#3 MED folded the :150 count re-pi
integration#4 MED folded Warn window: between
regression#1 MED folded COST-9 (parcel-cost-
regression#2 MED folded status parity (parce
regression#3 MED folded expect(ids).toHaveLe
regression#4 MED folded Structural lock: eve
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (M-246, prior text kept; task-79 · Backlog; rulings in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: RR-0932, RR-0934, RR-0937, RR-0938). Operator, verbatim, RR-0934: "yes - ground this and update the spec in this card with the direction P9's and update the spec itself as well.  Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions". RR-0937: "Look at the report - Draft V3 11-30 There is a box - house cost to build and a box for GArden suite cost to build - you need to validate the right field names here from the report.  The total cost of the house + Garden suite does not have a home yet on the report." RR-0938: "yes the lanesuite suite pricing in option 6 is the same - let's do them both."
What is ruled: (1) The P9 direction (McStorage policy v2 rule P9, backlog/docs/doc-16 line 38; its open point 3, line 140, is answered yes by RR-0934): a lot's cost is computed on the server at each open by Spec 88's one cost function on the lot's stored size and the current rates, and is not stored; no price per lot is stored. (2) Option 5 and Option 6 are done together: the house and the garden suite of Option 5, the house and the laneway suite of Option 6. (3) The total of house plus suite has no home on the report yet; nothing is built for it.
Field names validated against the approved report draft v3 of 2026-11-30 (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html, Option 5 boxes and the element table rows GS-HS, GS-HC, GS-SS, GS-SC): "House: Max Build Size" is main_gfa_with_suite_sqm; "Garden suite: Max Build Size" is suite_gfa_sqm; "House: Cost to Build" and "Garden suite: Cost to Build" read "no field yet" (the element table: "cost line for the house with a suite", "garden-suite cost line", not built). So the house cost prices main_gfa_with_suite_sqm and the suite cost prices suite_gfa_sqm, each under its own size box.
Not to be read by the report: the stored menu lines parcel.costMenu.menu.garden_suite.total and laneway_suite.total (scripts/surfaces/_schema/report-v2.decl.json, the cost section). They are the older stored lines of the first cost menu: priced on the earlier size fields max_garden_suite_gfa_sqm and max_laneway_suite_gfa_sqm (scripts/lib/parcel-cost.js:104-105), with the neighbourhood premium included (parcel-cost.js:237-249; the customer basis is without it, Spec 88 dated note 2026-11-12), and stored per lot. The rate table itself is the same one (archetype_cost_rates); the rate in force is the live row read at the open, never a copy or an earlier capture.
Stale in this card, kept as prior text: "captured by the J10 run" (the capture stays for the cohort only, as the sameness check) and "The House-cost basis on the card is STILL OPEN (Q-5-COST)" (settled above: computed, on main_gfa_with_suite_sqm). Still true: one SCENARIO_COST_LINES entry and one parcel_cost_lines row per line (the line definitions stay stored).
Reading (the orchestrator's, not a ruling): "update the spec in this card ... and update the spec itself" means this card carries the spec text (the dated notes drafted by grounder Sonnet-Rule-P9 for Spec 88, Spec 135 FE-39, Spec 69a P9 and the policy doc status; ~/Buildo-scratch/queues-20261113/grounder-p9-1208.txt.last); the grounder had recommended task-90 as the carrier. The plan is written next; Files line and scope are set at the plan stage. Grounders: Sonnet-Rule-C79 (~/Buildo-scratch/queues-20261113/grounder-cost79-1208.txt.last), Sonnet-Rule-P9.

Dated note 2026-12-08 (RR-0940, RR-0942; grounder Sonnet-Rule-COSTSET, ~/Buildo-scratch/queues-20261113/grounder-costset-1208.txt.last; prior text kept). Operator, verbatim, RR-0942: '1. yes' to: 'Join task-208's Option 7 lines into task-79 (same file, same lane, one larger card)?' This card now also carries the Option 7 renovation cost line definitions (joined: task-208). The spec text moved to its own record card task-526 (PLAN-79-v1 O0).

2026-12-08 taken on the board at lane launch (lane mcrecords79, worktree /Users/brettpreston_macmini/Buildo-wt-mcrecords79, branch wf2/mcrecords79), RR-0240

2026-12-08 commit 0 (lane mcrecords79): prereg-MB-94-2.json (round 262, claimed in ~/Buildo-scratch/ids/round-262; rules M-67; zero scorer moves; every CoA total copied by script from prereg-MF-128-1.json, round 259, the newest prereg on this tip; the 16 line ids by part) and the panel record docs/reports/panels/MB-94.json (stage 1, plan ruled, output owed; the 2026-11-12 part (a) record kept in history at 8863ba9ac), alone with this card, before the red tests.

2026-12-08 C2 red (lane mcrecords79): the plan section 6 tests (parcel-cost-scenario.logic G1-G7, R1-R8, H1-H3, the rate, structural and cost-menu locks, the reshaped key test, the COST-9 and status parity re-pins, the 343 parity; compute-parcel-cost-scenario.logic SCENARIO_ROWS 21 and refused 19) staged alone with this card; the pre-commit related run refuses the commit (red.out in the lane dir).

2026-12-08 C3 green (lane mcrecords79): scripts/lib/parcel-cost.js gains the 16 SCENARIO_COST_LINES entries (A 6, R 6, H 4; RATE_CONFIDENCE unchanged); migrations/343_mb86_scenario_cost_lines_inc5_inc6.sql written in the 317 form, NOT applied (validate-migrations.sh, check-migration-down-comments.sh and validate-migration.js exit 0; npm run sql:lint exit 127, sqlfluff not installed on this host: the plan section 8 C3 gate could not run, recorded here for the orchestrator, not skipped silently); Spec 88 dated note 2026-12-08 after the 2026-11-13 suite-line note; the inventory pair moved its parcel-cost.js sha line only (report-fields --check current). The red attempt of C2 is red.out in the lane dir.

2026-12-08 C4 (lane mcrecords79): the 29 step reports of the Files line, each run alone with step-validate --step=<slug> --fast --write (no --all, no database); every one moved one line and no other (numstat 1/1): row 1, the migrations count, 323 -> 324 with migration 343. The compute_parcel_cost_estimates report moved row 1 only (no code-fingerprint row move). No report hand-edited.

2026-12-08 size (plan section 11, lane mcrecords79): check-lane-close --review-diff measured 81,786 bytes (over the 80,000 one-part bound by 1,786); the review runs in TWO parts, the plan's own split: part 1 = C1 to C3 (55,924), part 2 = C4, the 29 generated step reports (25,862). Orchestrator, not a ruling: Spec 137 section 7.1 allows two review parts of 80,000 without a ruling (orchestrator log of 2026-12-08 in MORNING-DECISIONS.md, six criteria). The launch context file docs/reports/reviews/task-79/context-r2.md is committed with the work in this commit.

2026-12-08 output review round 1 inputs (lane mcrecords79): after STATION PASS on ea5dec242 (~/Buildo-scratch/push-station/pass/ea5dec242207bc7dead15197e9195b0a8f0f51de.pass; the board merge of d7895f848 brought the MB-94 queue note naming migration 343, which cleared the McBylaws gate FAIL:Q:id-no-row:mig-343 of the station run on 55e2afac4). Two code-review lens inputs cut by lens-input at file boundaries with --max 80000 (the two-part size of the orchestrator's line above) on context-r3.md and the whole review diff (check-lane-close.mjs --review-diff task-79, 41 files, 81,786 characters): p1 60,437 characters (40 files: the inventory pair, the 29 step reports, the panel record, Spec 88, migration 343, the prereg, parcel-cost.js and the compute test), p2 24,642 characters (parcel-cost-scenario.logic.test.ts). The tool's cut is by file order, not the C1-C3 / C4 commit split; each part is under 80,000.

2026-12-08 output review round 1 outputs (lane mcrecords79): out-code-review-p1.txt (5 findings) and out-code-review-p2.txt (6 findings), both VERDICT: PASS on code correctness; 11 findings, 0 CRITICAL, 0 HIGH, 1 MED, 8 LOW, 2 NIT, listed untriaged in docs/reports/lanes/2026-12-08/mcrecords79/FINDINGS.md. Grounder owed: a separate grounder rules every finding in GROUNDER.md before any fold (RR-0359).

2026-12-08 output grounder (lane mcrecords79): the separate grounder Sonnet-Rule-OG79, launched by the orchestrator, ruled the 11 round 1 findings at 67d8f4488: 2 CONFIRMED (out-code-review-p2#5 LOW, out-code-review-p2#6 NIT), 9 REJECTED (the MED out-code-review-p1#1 rejected: scripts/lib/parcel-cost.js:581 coerces the rate confidence with ?? null). Its file is saved byte for byte as docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md by rule-lists.mjs save-report (sha256 c1cf3a54f540..., 8,262 bytes). Both folds are test-only, in src/tests/parcel-cost-scenario.logic.test.ts.

2026-12-08 round 1 folds (lane mcrecords79), test-only, as GROUNDER.md rules them: out-code-review-p2#5 (LOW) an H4 case prices scenario:house_with_secondary_suite/gfa_flat_m2 on FB, 200 m2 = $968,800.00, area_confidence high; out-code-review-p2#6 (NIT) the key test count reads 25 * NEW_ROWS.length. Nothing the grounder rejected is folded. The H4 case is coverage on green code: it passes now; the proof of the lock is the structural and parity tests.

2026-12-08 round 1 outcomes (lane mcrecords79): STATION PASS on the test-only fold commit 4759c8823 (run 4759c8823-20261208-153746), its pass file copied as STATION.pass, the form the close check reads for the test-only skip of review round 2 (08_agents.md:366). TRIAGE.md: out-code-review-p2#5 and out-code-review-p2#6 fixed:4759c8823. The board head wf2/board is still d7895f848, merged in ea5dec242, so no new board merge was made. Owed before the close: the grounder re-issues the four verdict lines whose cited test lines the H4 insert moved down by four (out-code-review-p1#5 :411 -> :415, out-code-review-p2#1 :365 -> :369, out-code-review-p2#2 :382 -> :386, out-code-review-p2#3 :371 -> :375); every verdict unchanged.

2026-12-08 dated note (lane mcrecords79, the close): GROUNDER.md is the re-issue of the separate grounder's round 1 file (Sonnet-Rule-OG79, cites at 4ab87328a; sha256 501be907d229), copied byte for byte over the first issue once by RR-0958 in fd0bca5ea (the first issue stays in history at 4a619a6cd). TRIAGE.md and STATION.pass (4ab87328a): out-code-review-p2#5 and p2#6 fixed in the test-only fold 4759c8823, so review round 2 is skipped (08_agents.md:366). The board head 90559fdb9 was merged in 3192e718a and the station passed on it (~/Buildo-scratch/push-station/pass/3192e718abfb8e4804a4748628af45e2bb41f2fc.pass). Acceptance 8 is left open: this is not a McFrontend build, so no McFrontend queue row applies. DoD 6 (the MB-94 queue row) is left to the orchestrator on the board. Open facts, not passes: (1) the output review was cut by file order (lens-input --max 80000), so no part saw the engine, the migration and the test together; the grounder read the cross-file facts at the head; (2) migration 343 has had no SQL lint on this host (npm run sql:lint exit 127, sqlfluff absent); the three migration validators exit 0 and the first parse is the rehearsal card task-529. No database was used.

Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; a plan finding from PLAN-79 section 8, O1, owed on this card and not written before, not a ruling; prior text kept): the stale lines of this card are superseded as PLAN-79 section 8 O1 reads, verbatim: "the stale lines ("captured by the J10 run"; "House-cost basis STILL OPEN" and "waits Q-5-COST"; "one row per garden type", now two; "closes GS-HC, GS-SC" and "element ids delivered", now the lines behind those tiles, which belong to task-277 and task-135/78) superseded; H and R added; R is the RR-0944 six. Implementation Note (2) "Option 5 and Option 6 are done together: the house and the garden suite of Option 5, the house and the laneway suite of Option 6" is superseded: the Option 6 lines are owed at MB-107 build. Two more stale lines are superseded by RR-0943: the Description line "Estimate: GUESS 0.25 day + J10 already planned" and, in the "Stale in this card" paragraph, "(the capture stays for the cohort only, as the sameness check)". The capture and the sameness check are deferred, and task-207, task-214 and task-215 gain and need nothing from this card."
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcrecords79: 2c9dfe072 commit 0 (prereg-MB-94-2.json round 262 and the MB-94 panel record alone with the card); C2 red (refused attempt, lane red.out); 82022792e C3 (16 SCENARIO_COST_LINES entries: A 6 garden suite, R 6 renovation, H 4 other roof form; migration 343 as a FILE, 16 parcel_cost_lines rows, not applied; Spec 88 dated note; inventory pair sha line; the plan section 6 tests, hook related run green); 187292f97 C4 (29 step reports, row 1 323 -> 324); 55e2afac4 size line and context-r2.md; ea5dec242 board merge of d7895f848; eaff8ff0e and 67d8f4488 output review round 1 (code-review lens, two parts); 4a619a6cd grounder file and fd0bca5ea its re-issue (RR-0958); 4759c8823 the test-only fold of out-code-review-p2#5 and p2#6; 4ab87328a STATION.pass and TRIAGE.md; 3192e718a board merge of 90559fdb9; station PASS on 3192e718a. Open, not passes: the review was cut by file order (no part saw engine, migration and test together); migration 343 has had no SQL lint on this host (validators exit 0; first parse task-529). The DB rows hold only after task-529 (rehearsal) and task-530 (dev GO). Not folded.

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcrecords79/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
