# Review context for task-132 (3.4) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-132 3.4 Houseplex (detached_houseplex_2_4) ordered headline list in row-presentation.json:...
status: LATER · milestone: m-4 · assignee: @lane · labels: 3, plan:3.4, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, comp:STO, R05, LANE-REPORT

## Description
task-132: Options 3 and 4 on the report page (joined: task-133, task-210, task-211; RR-0744)

What it brings, in plain words:
- Option 3 (Houseplex) and Option 4 (House with a Secondary Suite) get the same full body that Options 1 and 2 have today:
- the From above and From the side views;
- a See details size sheet that reads the fitted house;
- the cost frame, which still reads Not yet available.
- Every fitted figure comes from the same roof form as the option's Max build size. The engine picks whichever roof form builds more (RR-0627). The page reads that choice from the headline word the engine already stores on gfa_max_m2, and shows the matching flat or pitched fitted rows (RR-0708 "as per the error").
- Option 4 gets the designed "Suite Size (up to)" tile. It reads the basement-suite row from task-130 for the same roof form.
- The three houseplex rows Roof (B9.8), Units with a flat roof (B9.9) and Units with a pitched roof (B9.10) come off the page (RR-0697 10 a). Their three stored rows stay stored and are marked payload_only.
- The measured checks C-3 (Option 3) and C-4 (Option 4) are tests: every designed number on the two options is bound, served and populated on the admin preview route (MD:641 design-fit).

What a person sees once it lands (example: lot 173273, A0175, whose houseplex headline is the pitched form):
- **Option 3 face, as in Daylight B (pub/B.html:756):** Max Build Size 4,137 sq ft and Size per Unit.
- **Option 3 views:** From above shows Footprint, Depth, Width, Front and Rear. From the side shows Storeys 4, Storeys below the main walls 3, Height 11 m and Walls. Each is read from the pitched fitted row (B.html:1070 shows the same figures).
- **Option 3 size sheet:** Max build size, Units, Size per unit (average) and what it includes, Basement, Bedrooms, Storeys, Storeys below the main walls, Height, Footprint, Building depth, Front yard and Rear yard. It has no Roof row and no units-per-roof rows.
- **Option 4 face (B.html:804-806):** Max Build Size, Cost to Build, and Suite Size (up to).
- **Option 4 views and size sheet:** the same rows as Option 2, from the roof-matched fitted set, plus Homes (B.html:1108).
- **Still "Not yet available":**
- cost on both options (RR-0656 item 2);
- Can you build bigger? (Option 3 "not yet estimated"; Option 4 per RR-0762 D2);
- Sides, Coverage, FSI and the version line, as on Option 2;
- the neighbours answer until migration 338 is on dev;
- any row whose roof word is missing (see the PLAN, section 2).
- **The dash ("—"):** shown on dev until the GO-2 recompute pass stores the fitted rows and the suite rows (RR-0730 Q3 dash rule). On lots with no Layer 2 suite share cell, the suite tile also shows the dash.
- **Layout:** no new component and no renderer code. The suite tile reuses the existing wide tile that Option 3 uses today.

Scope:
1. Producer (src/lib/report-projection/project.ts): three page flags per option, roof_flat_<o>, roof_pitched_<o> and roof_unknown_<o>, for o3 and o4. They are set from the stored headline word on gfa_max_m2, exactly one true. This is the existing `when` flag pattern (most_space, nbr_read).
2. Page table (report-page.json):
 - o3 reworked;
 - o4 built on the o2 frame;
 - paired value parts carry `when` flags;
 - B9.8 to B9.10 moved to `owed`, with the RR-0697 reason.
3. Generator inputs:
 - page-text keys;
 - the row-presentation.json headline lists for detached_houseplex and house_with_secondary_suite (Spec 135 FE-30), with the row-labels they require;
 - the payload_only mark for units_flat, units_pitched_a and units_pitched_b (seed-report-v2.mjs).
4. Tests first. Regenerate the declaration family, the landing fills (o3, the o8 clone of o3, and o4) and the goldens.
5. A Spec 126 dated note. The MF queue row at close.

Not in scope (each with its home):
- The inner roof-form option block (RR-0625/0627/0631): not drawn in the approved Daylight B. It is QUESTION 2, not built here.
- The roof form named in the option title: QUESTION 2.
- The suite disclosure sentence with {X} (ruled "1y 2y", MD:706-707): {X} has no stored row. QUESTION 3, not built here.
- Costs and cost lines: task-79 and task-214 (RR-0656 item 2). This includes task-133's SCENARIO_COST_LINES/J10 clause.
- Gain display (task-211's INV-4/INV-6): no gain field is on the approved page. INV-4 to INV-6 stay as engine step checks.
- INV-13 vectors: they live in task-130's S2.
- Any engine row, migration, step file, descriptor, notes file or compute module.
- The dev recompute (task-496, GO-2).
- Renderers, ReportBinding.tsx and reportPage.ts (task-499 holds them).
- The Option 3 title text "Houseplex (4 Units)": no ruling found.

Dependencies:
- task-508 must be folded. It moves the decl, the landing sample and every golden.
- task-130 must be folded. It declares suite_interior_sqm and suite_interior_pitched_sqm and holds row-labels.json.
- task-499 must be folded before launch. It holds Spec 126/135/136 and the phone report files.
- Order with task-503 (shares report-page.json, page-text, decl and goldens): whichever folds second re-runs the four report generators at the fold (Spec 137 §7.4).
- The fold waits for GO-2 (task-143 step 8) and a read-only dev check, as task-503 does.
- No capture: this card touches none of the four fingerprinted files.

Files: backlog/tasks/task-132 - 3.4-Houseplex-detached_houseplex_2_4-ordered-headline-list-in-row-presentation.json-....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-119-1.json, docs/reports/panels/MF-119.json, .cursor/MCFRONTEND-QUEUE.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/row-presentation.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/lib/report-projection/project.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/report-roof-pair.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
(MF-119 is the next free id at head 89fd0ad73, .cursor/MCFRONTEND-QUEUE.md:5. task-130 claims MF-117 and task-508 claims MF-118. The orchestrator confirms the id at O1 and edits this line once if it differs.)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- 2026-11-18 (:685, :687, :689): "It's the basement calculation and we disclose the maximum possible in the disclosure?" / "we esnure it's not more than 45% of the build" / "you use the fitted house footprint.."; (:706) "1y 2y" (the disclosure text, :707).
- RR-0544 (:2808-2809): "... we also creating larger cards/tasks. This works better with out process so keep that in mind."
- RR-0625 (:3203-3204): "Houseplex 4 doesnt have a pitched or flat option - I think it does? This will add another option within the option for these?" … "Similar to renovations - we just add an option within the option of the less common type - but it still has main image etc."
- RR-0626 (:3207-3208): "1. always the flat in the options 2. yes"
- RR-0627 (:3212-3213): "go with what the engine does today" (replaces RR-0626 item 1; item 2, Option 4 too, stands).
- RR-0631 (:3230-3231): "yes engine price both - for sure - all options and options within options"
- RR-0656 (:3351-3353): "1. yes 2. yes 3. yes ..." (item 2: costs read not yet available until the cost job).
- RR-0661 (:3375-3377): "... 5. yes ..." (Most space decided at read time from stored sizes).
- RR-0663 (:3387-3389): "Absolutely  - approved Recommendation: the fitted house ..."
- RR-0693 (:3573-3575): "1 yes 2 yes . We need to add these with the right labels ..." (task-131 retired; its unit-count question carried here).
- RR-0695 (:3582): OPT(date) label only after the plan review passes.
- RR-0697 (:3592-3594): "8. a 10 a" (10 a = B9.8, B9.9 and B9.10 held out; units_flat, units_pitched_a and units_pitched_b stay stored, payload_only).
- RR-0708 (:3648-3650): "... the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error."
- RR-0730 (:3761-3763): "yes to all" (Q3: figures not yet stored show the dash until the dev re-run).
- RR-0744 (:3856-3857): "Proceed with the big board optimization recommendation ..." (the join).
- RR-0746 (:3868-3871): "1 yes 2. reco approved" (ruled: "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built").
- RR-0763 (:3974-3977): "... yess to all".
- RR-0781 (:4091-4093): "yes and figure our 354 and 390 ..." (task-77 closed as joined into task-130).
- RR-0786 (:4122-4126): "MaxBLD app icon approved. This is approved as well. ..." (b: one dev run after task-507 folds; d: GO-2).
- MD:641 design-fit: "every stored row/task maps to a designed report or search element or a supporting function; every designed number bound, served, populated".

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
PLAN-132-v1. task-132 (joined: task-133, task-210, task-211): Options 3 and 4 on the report page, with roof-matched fitted rows, the Suite Size tile and the measured checks C-3 and C-4.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, lanes, order

Head: board 89fd0ad73 (wf2/board). Every line cite below was read at this head.

Trap 4: a running lane is changing these files, so they are cited by name or section only, never by line:
- task-508 (mcengine508, RUNNING) holds:
- layer3-catalogue.json, catalogue-fields.json, report-v2.decl.json and web_landing.sample.json;
- every golden under src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/;
- Spec 78 and Spec 133.
- task-499 (RUNNING) holds Spec 126, 135 and 136, ReportBinding.tsx, reportPage.ts and reportScreens.golden.test.ts.

Order:
- Build order: task-508 fold, then task-130 fold (task-143 FINAL ORDER step 5). This card launches after task-130 and task-499 have folded.
- task-507's capture (step 6) does not wait for this card, and this card does not wait for it.
- If task-503 folds while this lane runs, the lane does not merge it (Spec 137 §7.4). The fold re-runs the four generators on the merged tree.
- The fold of this card waits for GO-2 (step 8) and a read-only dev check (section 7, R1), the task-503 precedent.

Capture: none owed. This card stages none of the four fingerprinted files: the step file, its descriptor, its notes file and the compute module (LOOKAHEAD-20261204.md:16-20). It is not a fingerprint changer (LOOKAHEAD :82), so it rides no capture and changes the order of no capture. If QUESTION 1 is answered "store the pairing", the engine rows are seeds (still no capture), but they would have to fold before GO-2 (see Q1).

1. Rules quoted first (DoD #1)

Spec 08:
- §11.3 (08_agents.md:500): "Every lock is proven in BOTH directions (fails on the old shape, passes on the new) before red is claimed".
- §11.4 (:502): tests live in the plan.

Spec 137:
- §7.1 (137_mcqueue.md:209): "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0690 decision 5, RR-0691); a size ruling is made once per card".
- §7.1 also: "a plan over the size bound is reviewed with `--max-chars N --ruling RR-NNNN` (ceiling 200000, RR-0716)".
- The same paragraph: "The Files line is written once, in the Description".
- §7.4: fold regeneration.
- §7.6: the traps.

Spec 132: no step is touched.
- x-captures.3 (132_step_standard_handbook.md:364): "The golden differential is a mechanical fingerprint gate (G8, #38/#40)". This card moves no fingerprinted file, so no golden differential arises.

Spec 136 (by id; the file is held by task-499):
- §fe.05: "every number from McBylaws; no maths in the UI". The roof choice is a stored flag read, not arithmetic.
- §fe.06: honest display; not_evaluated always shown.
- §fe.18: closed source set.
- §fe.24: "A new catalogue row reaches mobile, web, admin and PDF with zero front-end code". The suite rows arrive through the existing tile.
- §fe.44: metric stored, both units pre-formatted.
- §fe.53: read Spec 126 §11b before changing a MaxBLD page.
- §fe.56: locks proven red.

Spec 135 FE-30 (by id; held by task-499): one ordered headline list per scenario in row-presentation.json; a row not listed is detail.

Spec 78 (by section; the file is held by task-508):
- P5.4 Houseplex units: count, per-unit area, basement as livable with in_gfa false, bedrooms from Layer 2.
- 800.50(181) floor: built by task-508.
- INV-5: houseplex GFA ≥ detached GFA when both permitted.
- INV-13: suite_interior ≤ 0.45 × house_interior.
- INV-4 and INV-6: gain fields only, not on the page.

Design: Daylight B (~/Buildo-scratch/mcfrontend/report-themes/pub/B.html):
- Option 3: :734-764, sheet :1056-1079.
- Option 4: :782-812, sheet :1098-1115.
- The field mock REPORT-MOCK-v21-APPROVED.html:457 has the houseplex rows Basement and Bedrooms.

Rulings: as listed in the Description.

2. What is built, per file

2.1 project.ts (C1a)
- New pure export roofFlags(rows, optionTypes). For o3 (detached_houseplex) and o4 (house_with_secondary_suite), it reads the stored gfa_max_m2 row's flags:
- `headline:gfa_flat_m2` sets roof_flat_<o>;
- `headline:gfa_pitched_a_m2` or `headline:gfa_pitched_b_m2` sets roof_pitched_<o>;
- anything else (no row, no word, two words) sets roof_unknown_<o>.
- Exactly one flag is true per option. The word is written by evaluate-l3.mjs:188 (`headline:<label>`). Stored rows carry `flags` (read-stored.ts:62, :169; project.ts:47).
- The flags join the response next to most_space and nbr (project.ts:426-431). No number is derived. RECORD_SHAPE_SHA moves (project.ts:285), so stored records are recomputed on next open (R2).

2.2 report-page.json
Flags list (:9-33) gains:
- roof_flat_o3, roof_pitched_o3, roof_unknown_o3;
- roof_flat_o4, roof_pitched_o4, roof_unknown_o4.

o3 (C1b):
- Add the o2 faces (B17 above and side), in o2's form. Each value that has a roof pair gets three parts:
- field X_fit with when roof_flat_o3;
- field X_fit_pitched with when roof_pitched_o3;
- pending "available" with when roof_unknown_o3.
- Paired fields:

| Pair (flat / pitched) |
|---|
| storeys_fit / storeys_fit_pitched |
| wall_storeys_fit / wall_storeys_fit_pitched |
| height_fit_m / height_fit_pitched_m |
| footprint_fit_m2 / footprint_fit_pitched_m2 |
| depth_fit_m / depth_fit_pitched_m |
| rear_yard_fit_m / rear_yard_fit_pitched_m |
| main_wall_height_fit_m / main_wall_height_fit_pitched_m |

- Unpaired fields: front_rear_wall_width_m and front_setback_used_m (base rows, no roof form).
- Sheet:
- B9.2 storeys moves from storeys_max to the storeys pair (RR-0663 form);
- a B9.2 "Storeys below the main walls" row is added;
- B9.3 height moves from pending to the height pair;
- B9.11 footprint, B9.14 front, B9.15 rear, B9.17 depth and B9.18 main wall are added as in o2;
- B9.6 Basement moves from pending to basement_livable_m2 (area_sqft_m2_paren), with a second B9.6 row "Basement units" on basement_units (int). This shape is QUESTION 5.
- B9.7 Bedrooms, B9.4 Units and B9.5 stay.
- Remove B9.8, B9.9 and B9.10 (6 parts). Add three `owed` entries, reason "RR-0697 10 a: held out; stored payload_only".

o4 (C2):
- Built on the o2 frame (o2 has 102 parts): lot view, faces, spec label, size tile, See details sheet, cost tile and cost panel, var, bigger, neighbours.
- Every fitted value carries the same three-part roof pairing with the o4 flags. Size reads gfa_max_m2.
- B9.19 Homes reads units_max.
- Suite Size tile, on the existing `unit.*` roles (ReportPage.tsx:228; ReportBinding.tsx:227, wide):
- unit.label = content tile.suite.label "Suite Size";
- unit.sub = content tile.suite.sub "(up to)";
- unit.value, unit.unit and unit.m2 read suite_interior_sqm with when roof_flat_o4, or suite_interior_pitched_sqm with when roof_pitched_o4, with a pending part on roof_unknown_o4;
- unit.badge = confidence.
- Today's o4 bigger.answer pending text (RR-0762 D2) is kept.

2.3 Generator inputs
- page-text.json (C1b/C2): row.wall_storeys and row.footprint already exist. New keys: row.basement_units "Basement units", tile.suite.label "Suite Size" and tile.suite.sub "(up to)". All are digit-free (B2 lock).
- row-presentation.json:
- "detached_houseplex": [unit_count, houseplex_bedrooms, unit_area_m2, basement_livable_m2, basement_units] (C1b; the card title's list);
- "house_with_secondary_suite": [suite_interior_sqm] (C2; task-133's clause). The pitched copy is detail.
- GEN-LIST-NO-ROW and GEN-ROW-NO-LABEL are refused. Any missing label is added to row-labels.json.
- seed-report-v2.mjs (C1b): catalogue fields take render 'payload_only' when the id is in a new set CATALOGUE_PAYLOAD_ONLY = {units_flat, units_pitched_a, units_pitched_b} (RR-0697). Today the render is hard-coded 'rendered' at :114, and the PAYLOAD_ONLY set at :142 covers proposal fields only.

2.4 Landing sample
- Fills for the new o3 keys. o8 is cloned "from":"o3", so it inherits them; applyIllustrative throws on an unfilled cloned part (report-page-capture.ts:81).
- o4 changes from "from":"o1" to its own fills where the o4 parts differ.
- o3.row.units_flat is dropped.
- The flag pair for the illustrative arm is pitched, matching B.html.

2.5 Spec 126 (C2): one dated note (M-246, prior text kept) recording:
- RR-0697 10 a;
- the roof flags (RR-0627, RR-0708) and the QUESTION 1 answer;
- the Suite Size binding (2026-11-18 rulings).

3. Data source of every value, and when it holds a value on dev (trap 8)

| Value | Source | On dev |
|---|---|---|
| gfa_max_m2 and its headline word, units_max, permitted, unit_count, unit_area_m2, houseplex_bedrooms, basement_livable_m2, basement_units | Layer 3 rows, increments 1 to 3 | stored now where the lot was computed; dev Layer 3 is "at increment-5 content" (queue :1393; UNVERIFIED current) |
| the seven flat fitted rows | Layer 3 rows, increment 5 (task-486's rows) | only after GO-2 (task-496 widened, RR-0786 b) |
| the seven pitched fitted rows | task-495's rows | only after GO-2 |
| front_rear_wall_width_m, front_setback_used_m | base rows | stored now |
| suite_interior_sqm / suite_interior_pitched_sqm | task-130's rows; need l2(suite_interior_share_pct) from the migration 329 Layer 2 night (cell UNVERIFIED on dev) | only after GO-2 |
| roof flags | producer, read time, from the stored word | when gfa_max_m2 is stored with the word; else roof_unknown, which shows "Not yet available" |

- Before GO-2 every fitted value shows the dash (RR-0730 Q3).
- In-memory golden run: the suite rows are not_evaluated missing_input:absent_target (task-130 plan §4), so the tile shows the dash there.

4. Tests first (each red at its commit's parent, then green; Spec 08 §11.3)

New file src/tests/report-roof-pair.logic.test.ts (SPEC LINK: Spec 126 §11b; Spec 135 FE-30; RR-0627, RR-0708):
- R1: roofFlags on stored rows:
- gfa_max_m2 with `headline:gfa_pitched_a_m2` gives roof_pitched only;
- `headline:gfa_flat_m2` gives roof_flat only;
- no row, no word, or two words give roof_unknown only.
- Red: the export does not exist.
- R2 (A0175, the pitched arm, values hand-taken from fitted-pitched.json:134-148 and B.html:1070):
- o3 sends Storeys "4", Storeys below the main walls "3", Height 11 m, Footprint "1,063 sq ft (99 m²)" and Depth 17 m, from the pitched rows.
- Plant: bind the flat copy. Red (the flat G 378.812 set differs from the 384.294 pitched set).
- R3 (flat arm): a flat-headline houseplex lot taken from fitted-alone.json. The lane names it at C1a from the key file; UNVERIFIED which.
- Every o3 paired value equals the flat row.
- Plant: pitched. Red.
- R4: on every page golden and props file, exactly one of the three o3 copies is built per paired row (core.ts:468-511, fail closed). The roof_unknown arm shows "Not yet available".
- R5 (o4, C2):
- the suite tile on a pitched-headline suite lot reads suite_interior_pitched_sqm;
- on a flat-headline lot it reads suite_interior_sqm; A0175 flat suite is 83.9545 m², displayed "904 sq ft" and "84 m²". The flat headline of A0175's suite house is UNVERIFIED; the lane confirms at C2.
- Plant: the flat copy on a pitched lot. Red.
- A refused or absent suite row shows the dash, never 0 (task-130 S4).

report-page.logic.test.ts:
- :35 BRIEF_IDS: unchanged. B9.8 to B9.10 stay placed through `owed` (test :50-54).
- :409-412: pv length and `unsent` re-pinned. o4's size keys are now sent by the synthetic response, and o4.unit.* is added.
- :549 pend count and :707 KEYS (9): re-pinned from task-503's folded values if task-503 folded first, or from today's if not (trap 1; both values in the plan at C1b).
- :712 files (37): unchanged unless a golden is added.
- :745: the nbr_ filter is unaffected by the roof_ flags.
- New P1 case: units_flat, units_pitched_a and units_pitched_b are bound by no part. Red at parent (o3.row.units_flat is bound today, report-page.json:2129).

report-page.ui.test.tsx: o3 and o4 render the sheet rows, and the suite tile is wide on all four targets.

admin-report-preview-live.logic.test.ts:
- C-3 (task-210) and C-4 (task-211) in the G25f loop: for o3 and o4, every bound key of the shown arm is non-null on at least one golden lot. Exception: the suite keys are proven on the planted fixture, because golden rows lack the share cell (section 3).
- INV-5 on the served numbers: o3 gfa_max_m2 ≥ the detached gfa when both are permitted. The test reads stored rows, not UI arithmetic.
- (d) :200-205 o3Pairs re-pinned, and o4 pairs added.
- :195: the storeys_max comment and pin move, because o3 no longer binds storeys_max.

customer-report-read.logic.test.ts:
- ROWS and EXPECTED_CURRENT gain the o3 and o4 keys and the roof flags;
- :182 panel.reason gains o4.

report-record.logic.test.ts :124-135:
- RECORD_FIELDS gains basement_livable_m2, basement_units, suite_interior_sqm and suite_interior_pitched_sqm;
- it loses units_flat and storeys_max (if no other section binds it);
- net +2 on the folded base (19, or 26 after task-503). The count is pinned with both arms written in at C1b and C2 (trap 1).

web-landing.logic.test.ts: pins on the o3 fills or clones, if any (grep at C1b; trap 7).

Any other red: STOP, add it to the Files line by a dated note, or fix.

5. Commits (each with the task file)
- O1 (orchestrator): MF row, round claim, plan review, then OPT (RR-0695).
- C0: prereg-MF-119-1.json alone (expected moves: R1 to R5, the pins above).
- C1a: project.ts roofFlags, the six flags in report-page.json, report-roof-pair R1. Red, then green.
- C1b: o3 body, B9.8 to B9.10 to owed, page-text, row-presentation (houseplex), row-labels, seed payload_only, the o3 tests, generators, landing o3 (and o8 clone), goldens. Red, then green. Station run.
- C2: o4 body and Suite Size tile, row-presentation (suite), page-text, the o4 tests (R5, C-4), generators, landing o4, goldens, Spec 126 note. Station run.
- C3: MF-119.json panel, then the two-commit close with the MCFRONTEND-QUEUE row (Spec 137 §7.2).
- Messages name MF-119 only. No M-n, LC-n, R-XX, INV-n or BOOT-1 token appears in any message or trailer (trap 3; cite-parse.mjs:31).

6. Regenerations per commit (each followed by --check)
C1b and C2:
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write (decl, presentation, catalogue-fields; rulings expected byte-equal, STOP if it moves).
2. node scripts/analysis/report-schema.mjs --write (schema md/json/types).
3. node scripts/analysis/report-fields.mjs --write (field inventory md/json; the render change may move it).
4. npx tsx scripts/surfaces/report-capture.ts (72 report goldens).
5. npx tsx scripts/surfaces/report-page-capture.ts (page goldens, props, landing fingerprint).

C1a: report-page-capture only (flags list).

After C2: npm --prefix mobile run test:ci; node scripts/analysis/rule-lists.mjs page --check.

Goldens are exempt from the review diff (scripts/analysis/rule-lists.json:255).

7. Risks and switch points
- R1: the fold waits for GO-2. The orchestrator then reads lot 173273's houseplex and suite fitted rows and suite rows on dev, read-only. While they are absent, no fold.
- R2: RECORD_SHAPE_SHA moves, so every stored report is recomputed on next open (task-491/497 precedent).
- R3 (storage): this card adds no row per lot.

Switch points (the built arm first):
- Q1: roof read-time flags (built) / stored pairing rows.
- Q2: no inner roof block or title form (built) / build it now.
- Q3: suite disclosure held out (built) / derived at read.
- Q4: one card under a size ruling (built) / cut along the OPT line.
- Q5: Basement as two rows (built) / one combined value with a new rule.

8. Size, estimated from task-503's per-item basis
Basis: task-503's table, a part is about 137 characters per page-table part (measured: o2 13,987 for 102 parts). Calibration ×1.3 to ×1.8 (task-503, task-506 113,363 against an 89,000 guess).

| Item | Raw |
|---|---|
| o3 page table (+50, −6 parts) and owed | ~8.6k |
| o4 page table (+114 parts) | ~15.6k |
| flags | ~0.5k |
| project.ts | ~4k |
| seed, row-presentation, row-labels, page-text | ~3.3k |
| generated decl, presentation, catalogue-fields, schema, inventory | ~8k |
| landing fills | ~2.8k |
| report-page logic | ~17k |
| roof-pair test | ~13k |
| admin C-3/C-4 | ~10k |
| customer-read | ~7k |
| record | ~1.5k |
| ui | ~4.5k |
| prereg | ~6.5k |
| panel | ~3k |
| Spec 126 note | ~2.5k |
| queue | ~1.5k |
| total raw | ~109k |

- Calibrated: 142,000 to 196,000.
- Part line between C1b and C2 (Option 3 / Option 4, OPT card 5's own cut):
- Part 1 (C0, C1a, C1b): ~79k to 109k;
- Part 2 (C2, C3): ~63k to 87k.
- If Part 1 measures over 80,000, the extra line falls between C1a and C1b. That makes three parts: QUESTION 4 (a size ruling at --max-chars, ceiling 200,000). Scope is not cut (RR-0544).

9. Carried from the joined cards, and what is dropped
Carried:
- 132: title list (row-presentation), B3, VIEW-S, B6, B8, B9, B9.1 to B9.7;
- 133: card declared, Suite Size tile, no-value state;
- 210: C-3;
- 211: C-4;
- AC #1 to #8 and DoD #1 to #10 of all four.

Dropped, each to a named home:
- B9.8 to B9.10: RR-0697.
- SCENARIO_COST_LINES/J10: task-79 and task-214 (RR-0656 item 2).
- INV-4 and INV-6: engine step checks; no gain field on the page.
- INV-13 vectors: task-130 S2.
- "Not yet evaluated" tile word: the built null rule shows the dash (RR-0730 Q3).
- Inner block and title form: Q2.
- Disclosure: Q3.
- landingPush push 7/9, the GUESS 2 h, and dependsOn 6c.8a: stale (task-122 BUILT).

Stale card text against later rulings:
- Title "ordered headline list in row-presentation.json": placement is the page table since task-484 (report-page.json). The list remains an FE-30 input only.
- Element ids B9.8, B9.9 and B9.10: RR-0697 (:3592) "8. a 10 a".
- OPT report Q-J/Q-K "show yes" recommendations: superseded by the same line.
- OPT Q-L "read at read time" against RR-0746 (:3868) "stored later, when the houseplex pages are built": Q1.
- RR-0626 item 1 is replaced by RR-0627 (:3212) "go with what the engine does today".
- task-133 "until task-77": task-77 is joined into task-130 (RR-0781, :4091).

10. Layout (trap 12)
- No layout change. Both options use the o2 frame.
- At 375 px the suite tile takes the full row, as o3's Size per Unit tile does today.
- Tablet and wide screens: the same single column.

11. UNVERIFIED
- That the label of the stored headline word is the candidate field id (evaluate-l3.mjs:187-188 builds it from `c.label`). C1a pins it from a golden run.
- Which golden lot has a flat houseplex headline.
- A0175's suite headline.
- The suite share cell on dev.
- The dev Layer 3 content.
- Whether report-fields moves.
- Whether the mobile report goldens outside src/tests/fixtures move.
- Next free round and MF id.
- The measured size.

Known traps block:
1: applies, §4 (RECORD_FIELDS, pend, KEYS and pv pins are written with both the task-503-first and this-first values).
2: applies, §6 and the Files line (decl, presentation, catalogue-fields, schema trio, inventory, landing, goldens, each with its generator).
3: applies, §5 (MF-119 only, token classes stated).
4: applies, §0 (head 89fd0ad73; files held by task-508 and task-499 cited by name or section only).
5: applies, §2.2 and §4 (new o3/o4 keys and six flags: every response fixture, page golden and landing fill updated, R4 checks each).
6: not applicable, no new file under a chk3 component glob: the only new file is a logic test under src/tests.
7: applies, §4 (every pin found by grep, listed, and re-pinned; the web-landing test grepped at C1b).
8: applies, §3 (each value's source and when dev holds it; GO-2).
9: applies, §6 (unchanged golden members rewritten by report-capture and report-page-capture, the named writers).
10: applies, the Files line is only in the Description.
11: not applicable, this card writes no loop record or other tool-numbered record twice; the panel is written once at C3.
12: applies, §10.
13: applies, §2.2 and §9 (pending text "Not yet available" from presentation page pending.available; the dash from states.null_value; card 133's word marked stale with RR-0730 Q3).
14: applies, §9 (every joined-card item carried or dropped to a named home).

## Implementation Notes
DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0690 decision 8, RR-0693): open item carried from retired task-131: whether the houseplex See-details unit-count rows B9.9 and B9.10 show (stored rows hold uncapped counts beside Houseplex 4 Units); needs the operator's ruling before this card builds those rows.

DATED NOTE 2026-12-02 (board record by the orchestrator): the open item carried from task-131 is RULED. RR-0697, operator, verbatim: '8. a 10 a': item 10 (a) = GAP-Q5 option (a) (~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md:62): hold B9.8 Roof, B9.9 and B9.10 out of the report for now; units_flat, units_pitched_a and units_pitched_b stay stored, marked payload_only. This card builds that.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Options 3 and 4 on the report page. Joined into it: task-133, task-210, task-211 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md CARD 5, from line 336 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#3/3.4
- ~/Buildo-scratch/lanes-20261117/inc-plan/3/BUILD-PASS.md#L18 sha256=003f7d8481b9
- ~/Buildo-scratch/lanes-20261117/inc-plan/4/BUILD-PASS.md#L3 sha256=a36cbfb8193c
- docs/specs/02-web-admin/126_maxbld_surface_standard.md#L1132 sha256=729b8cb0b3b2
- ~/Buildo-scratch/mcfrontend/MF-37/plan.md#L41 sha256=825473d678fd
- ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L778 sha256=e09288bebc74
- ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md#L9 sha256=7322be02ce86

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
- RR-0663 Option 2 size sheet reads the fitted house rows — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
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
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0663 Option 2 size sheet reads the fitted house rows (names RR-0663) — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests (names RR-0746) — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)

## Prior reviews and lane reports
### task-132 (this task)
- (none)
### task-122 (dependency)
- docs/reports/lanes/2026-11-19/BL-MB94C/REPORT.md (lane report naming task-122)
- docs/reports/lanes/2026-11-19/BL-T122/REPORT.md (lane report naming task-122)

## Dependencies
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
