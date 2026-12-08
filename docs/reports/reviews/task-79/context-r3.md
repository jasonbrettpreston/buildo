# Review context for task-79 (5.6) written 2026-12-08 by backlog-brief.mjs (round 3)

## Task
task-79 5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one parcel_cost_lines row...
status: RUNNING · milestone: m-6 · assignee: @lane-mcrecords79 · labels: 5, plan:5.6, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:RH, comp:GO, comp:ID, comp:STO, comp:AV3, comp:HS, comp:FIT, R11, LANE-RECORDS, COST

## Description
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
#### PLAN-79-v5 (task-79, joined task-208 by RR-0942; lane mcrecords79; type build; parts A, R, H)
Planner, read-only, 2026-12-08. Cites read at board head c9c680ebe (code and specs are unchanged since cbfee7ba1; only card files moved). No database run. Execution provider: claude. The spec text is task-526's, not this card's. v3 changes v2 for RR-0943 (no capture or sameness check now), RR-0944 (the six Option 7 costs) and the claimed ids (migration 343, round-262).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Facts this plan rests on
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

#### 1. Rules quoted first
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

#### 2. Part A: Option 5, six lines (field names validated by RR-0937)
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

#### 3. Part R: Option 7, six lines (RR-0944; joined from task-208)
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

#### 4. Part H: other roof form, four lines (grounder recommendation COSTSET answers 1 and 4, standing under RR-0359; operator words RR-0631 and RR-0794)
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

#### 5. The older stored lines
- report-v2.decl.json is untouched. It is generated; it serves the legacy lookup and the admin tool; its unbinding is MB-94's (task-217). The closed binding set FE-18, FE-27 and FE-39 is unchanged.
- New lock in src/tests/parcel-cost-scenario.logic.test.ts:
- no report-page.json part with `field` names a report-v2.decl.json field whose source is parcels:parcel_cost_menu;
- green today; red on a planted {field:'total'} and a planted {field:'area'};
- it covers both the garden_suite and laneway_suite stored lines (report-v2.decl.json:2220 and :2230), green today because no report-page part binds either.
- The stored laneway estimate is retired: RR-0938 and RR-0934, both later than the 2026-11-15 'a' reading, retire it, so R+23 shows the scenario card with no number until MB-107. Pending: if he wants the stored laneway estimate kept in See details as 'a' said, that reverses RR-0938 and RR-0934 for that line and is his word.
- report-page.json is not edited, and no page key moves.
- Not added (RR-0937 item 3): the two stale-rate tests.

#### 6. Tests first (commit C2 red, then C3 green; npm run test -- <named files>, never the whole suite)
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

#### 7. Build and generated outputs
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

#### 8. Commits, order and orchestrator notes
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

#### 9. The DB job (RR-0477, RR-0709)
- Migration 343 is written, never applied by the lane.
- Migration 343 is not parse-tested by the lane; it is the 317 form. The first parse and apply-time proof is the rehearsal card migrate.js --only=343 on the test stack, before any GO, and no infra test is added here.
- It rides a new card pair, created by the orchestrator at O1:
- a db-rehearsal card: the test stack, migrate.js --only=343; SELECT count(*) FROM parcel_cost_lines WHERE id LIKE 'scenario:%' returns exactly the 21 ids of section 6 (the five existing and the 16 new), compared as a list; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:renovation_basement_new/%' returns no row;
- a db-go card: dev, on the operator's typed GO.
- The code of C3 is on an environment before 343 is applied there; the db-go card says so on its GO line; the rehearsal card runs compute_parcel_cost_estimates on the test stack after migrate.js --only=343 on the C3 code and expects no halt; rollback deletes the rows before the code is reverted.
- Warn window: between C3 on an environment and 343 applied there, a lot whose area row for a new line is computed (Part H rows on the houseplex and suite-house cohort; Part A where garden rows exist) states no_rate_line and counts gfa_computed_cost_missing (parcel-cost.js:513-516), so the post check scenario_gfa_computed_cost_missing (viol == 0, WARN, not blocking; compute-parcel-cost-estimates.descriptor.json:232) reports violations on each cost run in the window. The db-go card applies 343 right after the C3 code is on dev and before the next cost run, and says a run in between shows WARN and is not a failure; the rehearsal card records the WARN count on the C3 code before 343 and zero after.
- It does not ride the cost-capture cards (RR-0943).

#### 10. Report fields (gap table docs/reference/maxbld-report-v2-schema.md)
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

#### 11. Size (MEASURED = git diff | wc -c of the named precedent; GUESS otherwise)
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

#### 12. Not built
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

#### Known traps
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

## Implementation Notes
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

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.6
- scripts/lib/parcel-cost.js#L403 sha256=a2a5146712d4
- ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1 sha256=1f5e65442637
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
- compliance:ms-5 backlog/milestones/m-6 - increment-5-garden-suite-add-on-[5].md

## Documents
- backlog/docs/increments/doc-7 - Increment-5-requirements.md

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
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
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
m-6 Increment 5: garden suite add-on [5]

### Description

Increment 5: garden suite add-on

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:13392) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:13398) "Display-text registry empty, so the renderer throws"
- Garden-suite face numbers not bound (~/Buildo-scratch/plan-gen/out/finalplan.json:13404) "Garden-suite face numbers not bound"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:13413) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:13419) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:13425) "Cost lines exist for only 5 scenarios"
- 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:13432) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 5 adds the garden suite add-on; laneway disclosed until MB-57 (origin:.cursor/MCBYLAWS-QUEUE.md:91) "Rear-suite add-on: garden suite (laneway disclosed until MB-57)"
- What the customer sees: garden suite cards on a detached house and houseplex (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:1895) "Garden suite add-on (rear suite with a detached house / houseplex; future cards)"
- The face is House size and cost plus Garden suite size and cost; gain is not on the card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:235) "Suite card face = House: Max Build Size + Cost to Build; Garden suite: Max Build Size + Cost to Build. Gain is NOT on the card"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 5.7: Measured check C-5: every designed garden-suite element bound, served and populated on the admin/tes (~/Buildo-scratch/plan-gen/out/finalplan.json:13319) "Measured check C-5: every designed garden-suite element bound, served and populated on the admin/tes"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:13392) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:13398) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Garden-suite face numbers not bound (~/Buildo-scratch/plan-gen/out/finalplan.json:13404) "Garden-suite face numbers not bound"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:13413) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:13419) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:13425) "Cost lines exist for only 5 scenarios"
- Problem closed at the end of this group: 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:13432) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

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
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- MF-ADDON draft: ~/Buildo-scratch/mcfrontend/MF-ADDON/draft.md (garden-suite card design)
- RESOLVE.md garden-suite card and MB-44 order: ~/Buildo-scratch/lanes-20261117/resolve-design/RESOLVE.md (garden-suite items A1-A5 and rulings R1-R9)
- Garden Suite Cards: https://claude.ai/artifact/AhP3UQgmGHjC66tWiUU4qA (garden-suite card design)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- inc-plan/5 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/5/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc5 WALK2: ~/Buildo-scratch/mcbylaws/inc5/WALK2-20261112.md (increment 5 rulings 2026-11-12)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Garden-suite face = two size and cost pairs, gain not on the card (2026-11-14) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:235) "Suite card face = House: Max Build Size + Cost to Build"
- Operator direction 2026-11-17: fix the garden-suite card with MF-ADDON as its design (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:641) "fix the garden-suite card (MF-ADDON as its design"
- Laneway suite is held back but shown as a scenario card with no numbers until MB-57 (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339) "I think we hold on the laneway suite"
- The 80,682 addon_cand rows question (Q2 (a)); the restore ruling is open (q7) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:614) "Q2 (a) amended 2026-11-17: addon_cand_* rows may be stored until MB-111"
- Open question 4 (ONE-SITTING.md): 5.11: add the garden-suite split speed-up (same outputs, byte-identical, measured on 100 lots) before the MB-38 fill, an (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:14) "5.11: add the garden-suite split speed-up (same outputs, byte-identical, measured on 100 lots) before the MB-38 fill, an"
- Open question 6 (ONE-SITTING.md): Garden-suite card and binding (RESOLVE R2, R3, R4, R9): A1a classes and texts as written; split outputs bind by the new (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:16) "Garden-suite card and binding (RESOLVE R2, R3, R4, R9): A1a classes and texts as written; split outputs bind by the new"
- Open question 7 (ONE-SITTING.md): Stop storing the 14 addon_cand working rows (RESOLVE R5, R6, R7): new (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:17) "Stop storing the 14 addon_cand working rows (RESOLVE R5, R6, R7): new"
- Open question 8 (ONE-SITTING.md): RESOLVE R8 (offered extra): also stop storing the 26 further internal rows read by nothing? y / n. (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:18) "RESOLVE R8 (offered extra): also stop storing the 26 further internal rows read by nothing? y / n."
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"
- Open question 21 (ONE-SITTING.md): Q-5-COST (5.6): what prices the House tile on a garden-suite card? (a) the house type's existing cost line on main_gfa_w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:36) "Q-5-COST (5.6): what prices the House tile on a garden-suite card? (a) the house type's existing cost line on main_gfa_w"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- The garden-suite split is 97 percent of the one-lot time: 0.1 to 33.6 s as built, median 10.9 s (20 lots); 0.24 s without it. 35 s covers the 20 measured lots; 5.11 is still needed for the ruled p95 <= 1 s on reads and for owner recompute (~/Buildo-scratch/lanes-20261117/storage-ondemand/REPORT.md:37) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0060 2026-11-15: Laneway suite is held back but shown as a scenario card with no numbers until MB-57 (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339) "I think we hold on the laneway suite"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0163 2026-11-18: J4 (MB-90 cost-rate refresh with the 106.2 index rebase) runs now (ONE-2 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-2 a"
- RR-0164 2026-11-18: Keep 5.11 (garden-suite split speed-up, same outputs) and start it right after push 6; pass mark: first-open compute p95 well under 35 s on 100 random lots (ONE-4 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-4 a"
- RR-0168 2026-11-18: Garden-suite card House tile price: the house type's existing lineCost applied to main_gfa_with_suite_sqm (only if Spec 88 allows a per-type area override); operator note: "prices the same way as the main house but with a cost figure for a garden suite" (ONE-21 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-21 a"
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
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)

### Documents
- Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#5
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L112-L112 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#5

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-7 - Increment-5-requirements.md lines 1-44 of 44
~~~
---
id: doc-7
title: Increment 5 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 5 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
Nothing is built for the garden-suite or rear-suite cards: report-page.json has no section for them.
counts: {"BUILT":0,"BUILT-NO-DATA":0,"NOT BUILT":36}


## Scenario
Garden suite add-on (Option 5 of the current report: the ruled face of four tiles, MORNING-DECISIONS.md:235)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | NOT BUILT |
| GS-HS | House: Max Build Size | main | NOT-BUILT | 5.3 5.5 | NOT BUILT |
| GS-HC | House: Cost to Build | main | NOT-BUILT | 5.6 | NOT BUILT |
| GS-SS | Garden suite: Max Build Size | main | NOT-BUILT | 5.3 5.5 | NOT BUILT |
| GS-SC | Garden suite: Cost to Build | main | NOT-BUILT | 5.6 | NOT BUILT |
| RULING | Garden-suite card face: House Max Build Size + Cost to Build; Garden suite Max Build Size + Cost to Build (gain not on the face) | main | NOT-BOUND, NOT-BUILT | 1.3 MB-44 MB-38 L.5b 5.1 5.3 5.5 | NOT BUILT |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | NOT BUILT |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BOUND, NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | 5.3 L.12 MB-109 X:MB109-rehearse MB-88 MF-83 GAP.3 | NOT BUILT |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 GAP.3 | NOT BUILT |
| R+22 | See details sentence on a lower option: "Adds a home, X m2 less floor area in total" | details | ruled after the brief | 5.5 | NOT BUILT |
| R+23 | Laneway suite as its own scenario card (title, one line, low confidence, no numbers) | main | ruled after the brief | MF-85 | NOT BUILT |
| B1 | Option label on the picture (Option 5 card) | main | NOT-BUILT | GAP.4 |  |
| B2 | Option title on the picture (Option 5 card) | main | NOT-BOUND | MB-94 GAP.4 |  |
| B11 | BY-LAW VARIANCES label (Option 5 card) | main | text |  |  |
| B12 | "Can you build bigger?" question (Option 5 card) | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 |  |
| B14 | "Did the neighbours build bigger?" question (Option 5 card) | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 |  |
| B15 | MOST RECENT row and the project mini cards (Option 5 card) | main | NOT-BOUND | 1.3 GAP.7 |  |
| FALL | Lot view fallback line for Options 5-7 | main | NOT-BUILT | MF-83 |  |

## Scenarios (matrix-verified.json)
- Garden suite / rear-suite add-on on detached house and detached houseplex (laneway disclosed only): cards detached_house_garden_suite detached_houseplex_garden_suite; rows per category 0_lot=51 1_maxbuild=8 2_cost=13 3_images_side_above=16 4_coa_project=12 5_facts_header_image=20 6_details=34 7_search=38 suite_extra=45
~~~
(read the rest at backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-79 (this task)
- docs/reports/reviews/task-79/FINDINGS-PLAN.md
- docs/reports/reviews/task-79/FOLD-CHECK.md
- docs/reports/reviews/task-79/GROUNDER-PLAN.md
- docs/reports/reviews/task-79/TRIAGE-PLAN.md
- docs/reports/reviews/task-79/seat-integration-1.md
- docs/reports/reviews/task-79/seat-reality-check-1.md
- docs/reports/reviews/task-79/seat-regression-1.md
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
