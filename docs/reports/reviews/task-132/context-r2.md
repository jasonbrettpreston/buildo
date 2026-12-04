# Review context for task-132 (3.4) written 2026-12-04 by backlog-brief.mjs (round 2)

## Task
task-132 Options 3 and 4 on the report page: the houseplex and the house with a secondary suite, built from the approved draft v3 (joined: task-133, task-210, task-211)
status: LATER · milestone: m-4 · assignee: @lane · labels: 3, plan:3.4, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, comp:STO, R05, LANE-REPORT, McFrontend

## Description
task-132: Options 3 and 4 on the report page, built from the approved report draft v3 (joined: task-133, task-210, task-211; RR-0744; design source RR-0794)

Design source. The approved report is the report draft v3 of 2026-11-30: ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html. Its generator is pub-v3/build.mjs and its change list is pub-v3/CHANGES.json. The operator named it under RR-0794 ("obviously the current one ... it also has all the fields"). The 12 November pub/B.html is stale and is cited nowhere as the design. Where a later ruling conflicts with draft v3, the ruling wins, and each case is named below.

What it brings, in plain words:
- Option 3 (Houseplex) and Option 4 (House with a Secondary Suite) get the full option body draft v3 draws (B-current.html:1210-1262 and :1271-1320):
  - the From above and From the side views;
  - the By-law specifications tiles with See details;
  - the size sheet (B-current.html:1870-1883 and :1905-1918);
  - the cost frame, which still reads Not yet available (RR-0656 item 2).
- Draft v3's own note says the main card shows the roof form that builds more on this lot (build.mjs:797, B-current.html:1262). The engine already stores that winner, per lot, as the headline word on the gfa_max_m2 row (scripts/analysis/bylaw/evaluate-l3.mjs:188). The page reads that word at read time (RR-0627; RR-0661 item 5 is the precedent; RR-0799 ladder step 2). A small pairing table decides three things: which fitted set every figure reads, which roof form the title names, and when the fitted figures read Not yet available (pitched B headline, RR-0741 (a)). The table is data in the by-law catalogue (key fitted_family.headline_pairing; RR-0799 ladder step 3; RR-0746), landed by a named line on task-130 before GO-2. task-130 also replaces the task-495 test constants with a read of the same key, so there is one source.
- Titles as draft v3 draws them (B-current.html:1211, :1272):
  - "Houseplex (up to 4 Units) · Pitched Roof" or "· Flat Roof" (the name is RR-0802's, not draft v3's "(4 Units)");
  - "House with a Secondary Suite · Pitched Roof" or "· Flat Roof";
  - with no roof word while the stored word is missing.
- From the side shows one total storeys count, Height and "Main wall height" (RR-0632; CHANGES.json:38). "Storeys below the main walls" is a sheet row only.
- Option 3's per-unit tile reads "Av. size per unit (incl. basement)" (B-current.html:1235).
- Option 4 gets the Suite Size (up to) box (B-current.html:1296):
  - a box like the others, with See details opening the size sheet (RR-0632; CHANGES.json:549);
  - no picture (RR-0624, CHANGES.json:428-429);
  - it reads the roof-matched suite row from task-130.
- The houseplex rows Roof (B9.8), Units with a flat roof (B9.9) and Units with a pitched roof (B9.10) come off the page (RR-0697 10 a). Their three stored rows stay stored and are marked payload_only.
- The measured checks C-3 (Option 3) and C-4 (Option 4) are tests: every designed number on the two options is bound, served and populated (MD:641 design-fit).

What a person sees once it lands. Example: lot 173273 (A0175). Its houseplex and suite headlines are both pitched_a (src/tests/fixtures/layer3/increment-5/fitted-alone.json:211, :226). The figures are the report formatter's strings (src/lib/report-projection/format.ts, RR-0706), not the design's samples.
- Option 3 title: Houseplex (up to 4 Units) · Pitched Roof (RR-0802). The summary list follows the title. The real unit count shows in the sheet's Units row.
- Option 3 tiles:
  - Max Build Size 4,137 sq ft;
  - Cost to Build Not yet available;
  - Av. size per unit (incl. basement), from unit_area_m2.
- Option 3 From above:
  - Footprint 1,063 sq ft · 99 m²;
  - Depth 55.8 ft (17.00 m);
  - Width 19.1 ft (5.81 m);
  - Front 14.3 ft (4.37 m);
  - Sides Not yet available;
  - Rear 40.0 ft (12.20 m).
- Option 3 From the side: Storeys 4, Height 36.1 ft (11.00 m), Main wall height 27.9 ft (8.50 m).
- Option 3 size sheet (draft v3 :1877):
  - Max build size 4,137 sq ft (384 m²);
  - Units;
  - Av. size per unit (incl. basement);
  - Storeys 4;
  - Storeys below the main walls 3;
  - Height 36.1 ft (11.00 m);
  - Footprint 1,063 sq ft (99 m²);
  - Buildable width 19.1 ft (5.81 m);
  - Building depth 55.8 ft (17.00 m);
  - Front yard 14.3 ft (4.37 m).
- Option 4: the same views from the suite house's fitted set, plus:
  - tiles Max Build Size, Cost to Build (Not yet available) and Suite Size (up to) with See details;
  - sheet rows Max build size, Storeys, Storeys below the main walls, Height, Footprint, Buildable width, Building depth, Front yard and Homes (draft v3 :1912).
- Both options: the How? button beside Can you build bigger? (B-current.html:1251, :1312), with its steps still pending, as on Option 2.
- Still "Not yet available":
  - cost on both options (RR-0656 item 2);
  - Can you build bigger? on Option 4 (RR-0762 D2); on Option 3 it reads "Not yet evaluated", as draft v3 draws it (B-current.html:1251);
  - Sides, the size count, the notes heading and the version line, as on Option 2;
  - every fitted figure on a lot whose headline is the pitched B roof (RR-0741 (a)) or whose headline word is missing;
  - the neighbours answer until migration 338 is on dev.
- The dash ("—"): a fitted or suite figure not yet stored on dev shows the dash until the GO-2 recompute (the built null rule, as on Option 2 under RR-0730 Q3).
- Layout: Option 4's three boxes sit in the existing two-column grid; the suite box takes the left half of the second row. Option 3's per-unit tile stays full width with no button, as draft v3 draws it.

Scope:
1. Producer (src/lib/report-projection/project.ts):
   - a pure roofFlags reads the stored headline word on gfa_max_m2 for o3 and o4;
   - it maps the word through the by-law catalogue key fitted_family.headline_pairing (landed by task-130; read the way src/lib/report-projection/seed-shas.ts:8 imports the catalogue);
   - it sets six page flags per option: fitted arm roof_flat_<o>, roof_pitched_<o>, roof_none_<o>; title arm title_flat_<o>, title_pitched_<o>, title_plain_<o>;
   - exactly one flag of each arm is true;
   - no number is derived.
2. Page table (scripts/surfaces/_schema/report-page.json):
   - the twelve flags (no pairing block: the table is catalogue data);
   - o3 reworked and o4 built, both to draft v3;
   - paired value parts carry `when` flags;
   - titles in three variants;
   - B9.8 to B9.10 moved to `owed` (RR-0697);
   - the new role unit.button;
   - B9.21 Buildable width.
3. Renderers:
   - the unit tile becomes a standard box with See details when its option carries unit.button: web ReportPage.tsx and phone ReportBinding.tsx;
   - Option 3's tile is unchanged (no unit.button).
4. Generator inputs:
   - page-text keys (titles "Houseplex (up to 4 Units)" with and without the roof word, "Av. size per unit", "(incl. basement)", "Buildable width", "Front yard", "Suite Size", "(up to)", and the pending text "Not yet evaluated");
 - the page schema's closed pending enum gains evaluated (scripts/surfaces/_schema/report-page.schema.json:43);
   - payload_only for units_flat, units_pitched_a and units_pitched_b (seed-report-v2.mjs).
5. Not on this card: the pairing key and the re-pointing of the task-495 test constants are a named line on task-130 (RR-0694), which folds before GO-2. This card reads the key and guards that it exists (R0).
6. Tests first; regenerate the declaration family, the landing fills (o3, the o8 clone of o3, o4) and the goldens; the Spec 126 dated note; the MF-119 queue row at close.

Not in scope (each with its home):
- The inner "Other roof form" block of Options 3 and 4 (B-current.html:1237, :1298; and Option 8 :1548):
  - RR-0793 rules it later work ("we just need the main report to work - this is later work");
  - owed as a named line (RR-0694) on task-277 (ST.C1 cost at open for each option), because RR-0631 gives the inner block its own engine cost;
  - its picture is owed on task-485;
  - the orchestrator writes both lines.
- The sheet's Heritage, Ravine, Corner and Confidence rows: task-76.
- The sheet's Notes list, including the "(estimated)" front-yard note and the suite disclosure sentence ("1y 2y", MD:706-707):
  - no option builds the notes list today (only reason_text);
  - draft v3's Option 4 notes (B-current.html:1915) carry no suite sentence;
  - owed with the notes on task-127.
- "By-laws that apply" list (B9.22): no card; it goes on the orchestrator's sweep write-up (RR-0797 item 3).
- The Most recent neighbours strip: no card (sweep write-up).
- Ad D2 after Option 3: task-216.
- Costs and the suite house cost line (SCENARIO_COST_LINES/J10): task-277 and task-214 (RR-0656 item 2).
- Gain (INV-4 to INV-6): draft v3 draws no gain. The lineage-assembly pins stay unchanged.
- INV-13 vectors: task-130.
- Any engine row, migration, step file, descriptor, notes file, compute module or by-law catalogue change: the pairing key is task-130's line (RR-0799 ladder step 3, RR-0746).
- The dev recompute: task-496, GO-2.
- The row-presentation.json headline lists for the two scenarios: none are added.
- Spec 135 FE-30 part 2 says the lists ship empty, so a scenario with no list is the ruled default.
- Adding them would also move the ad-contract key lock (ad-targeting-keys.logic.test.ts:48).
- Dated note 2026-12-04 (FE-30 part 2): this amends the card title clause "ordered headline list in row-presentation.json". Placement is the page table since task-484.
- The landing sample, the build animation and Tracked Lots keep their own Option 3 names:
- the landing keeps "Houseplex (4 Units)" (RR-0777 c);
- Tracked Lots keeps its template "Houseplex ({n} Units)" (mobile_tracked_lots.content.json:16, trackedScreens.golden.test.ts:186);
- the build animation list is unchanged (buildAnimation.behaviour.test.tsx:30);
- RR-0802 names the report option only. Whether the phone names follow is a line for the phone card that next edits them (RR-0694).

Dependencies:
- task-508, task-130 and task-499 must be folded before launch:
  - task-508 holds the catalogue family, the declaration, the landing sample, the goldens and the fitted-family test;
  - task-130 declares suite_interior_sqm and suite_interior_pitched_sqm, and lands the catalogue key fitted_family.headline_pairing (its named line). It folds before GO-2 (task-143 card:96, steps 5 and 8), so the one dev pass stamps the final catalogue hash (RR-0786 c). If task-130 has not folded when GO-2 is called: STOP. This card does not launch, and the orchestrator asks the operator to choose between a second dev pass and holding the roof arm. There is no silent second arm.
  - task-499 holds Spec 126/135/136, ReportBinding.tsx and the phone report golden test.
- Order with task-503: both touch report-page.json, page-text, the declaration and the goldens. Whichever folds second re-runs the four report generators at the fold (Spec 137 §7.4).
- The fold waits for GO-2 (task-143 FINAL ORDER step 8) and a read-only dev check (step 9 form).
- No capture: the card touches none of the four fingerprinted files.

Files: backlog/tasks/task-132 - 3.4-Houseplex-detached_houseplex_2_4-ordered-headline-list-in-row-presentation.json-....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-119-1.json, docs/reports/panels/MF-119.json, .cursor/MCFRONTEND-QUEUE.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/lib/report-projection/project.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/report-roof-pair.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/report-generator-fields.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
(MF-119 is the queue row at head 8c7176b4b, .cursor/MCFRONTEND-QUEUE.md:488. The orchestrator confirms the prereg round number at O1 and edits this line once if it differs.)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0794 (:4170-4171): "Oh could you use the wrong draft - obviously the current one - which we worked on and perfected - what a mistake if this is true - it also has all the fields" (draft v3 is the approved report).
- RR-0793 (:4164-4165): "... This is less of a priority because we just need the main report to work - this is later work - if it going to take time?" (inner roof block held out).
- RR-0627 (:3212-3213): "go with what the engine does today" (the engine's winning form leads and is named in the title; RR-0626 item 2, Option 4 too, stands).
- RR-0632 (:3234-3235): "... just state the total nbr of stories and it should match the main image ... the suite size box now connects with the MAx Build size box - standard seperation and the - layout within the suite size box is not consisten with max build size and other boxes ...".
- RR-0624 Option 4 (2), as recorded at pub-v3/CHANGES.json:428-429: "the secondary suite illustration - looks bad - let's remove the illustration".
- RR-0663 (:3387-3389): "Absolutely  - approved Recommendation: the fitted house ..." (the size sheet reads the fitted house; overrides draft v3's by-law field tags on Storeys, Height, Footprint and Building depth).
- RR-0706 (:3638-3639): "They all get the same treatment even the About the Lot" (every length feet first, metres in brackets; overrides draft v3's metres-only sheet and switchable face).
- RR-0656 (:3351-3352): "1. yes 2. yes ..." (item 2: costs read not yet available; overrides draft v3's sample money).
- RR-0661 (:3375-3377): "... 5. yes ..." (decided at read time from stored values).
- RR-0696 (:3588-3589): "... 9 y ..." (Options 3 and 4 store which roof form leads; held per lot by the stored headline word).
- RR-0697 (:3592-3593): "8. a 10 a" (B9.8 to B9.10 held out; units_flat, units_pitched_a and units_pitched_b stay stored, payload_only).
- RR-0708 (:3648-3650): "... properly correspeond with the optin ... a double check on which report line is reading it. As per the error."
- RR-0730 (:3761-3762): "... yes to all ..." (Q3: figures not yet stored show the dash).
- RR-0741 (:3840-3841): "a now and c later" ((a): on pitched B lots the pitched fitted figures read not available).
- RR-0746 (:3868-3869): "1 yes 2. reco approved" (the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built).
- RR-0762 (:3968-3969): "D1 yes, D2 yes ..." (D2: Not yet available on Options 4 to 8 for Can you build bigger?).
- RR-0786 (:4122-4123): "MaxBLD app icon approved. This is approved as well. ..." (b: one dev run after task-507; c: one recompute pass; d: GO-2).
- RR-0544 (:2808-2809): "... we also creating larger cards/tasks. This works better with out process so keep that in mind."
- RR-0694 (:3578-3579): gaps become lines on existing cards.
- RR-0744 (:3856-3857): "Proceed with the big board optimization recommendation ..." (the join).
- RR-0799 (:4200-4201): "yes add now" (the report-value ladder, task-509 card:103-109; step 3: the rule behind a read-time choice is data in the by-law catalogue).
- RR-0800 (:4206-4207): "... this is a feature which we can build later ..." (the units switch is later work on card 75; both units until then).
- RR-0801 (:4212-4213): "The name for Houseplex (4 Units) should be Houseplex (up to 4 Units) or (2 to 4 Units) ...".
- RR-0802 (:4218-4219): "Let's do this  recommend "up to 4 Units". ..." (Option 3's name is "Houseplex (up to 4 Units)").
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
PLAN-132-v3
task-132 (joined: task-133, task-210, task-211). Options 3 and 4 on the report page, built to the approved report draft v3 (RR-0794). It covers the roof-matched fitted figures read from the stored headline word through the by-law catalogue pairing key that task-130 lands (RR-0799 ladder step 3, RR-0746), the Suite Size box, and the measured checks C-3 and C-4. v3 carries the grounding of the v2 questions (~/Buildo-scratch/lanes-20261204/planners/GROUNDING-QUESTIONS-132-v2.md) and the rulings RR-0799 to RR-0802.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, lanes, order

Head: board 4db56500e (wf2/board). The v3 cites were read at this head. Between 8c7176b4b and 4db56500e only card files and review records changed (git diff --stat: 7 files, no code or seed file), so the v2 cites stand.

Trap 4: these files are held by running lanes. They are cited by name or section only, never by line:
- task-508 (RUNNING):
  - scripts/seeds/bylaw/layer3-catalogue.json, catalogue-fields.json, report-v2.decl.json, the schema trio and the field inventory;
  - web_landing.sample.json;
  - every golden under src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/;
  - the increment-5 fitted tests, including increment5-fitted-family.logic.test.ts;
  - layer3-catalogue.logic.test.ts;
  - logic_variables.json;
  - Spec 78 and Spec 133.
- task-499 (RUNNING): Spec 126, 135 and 136, ReportBinding.tsx, reportPage.ts, reportScreens.golden.test.ts and rule-lists-by-kind.md.
- task-374 (RUNNING since 2026-11-24): its card names src/components/report/ReportPage.tsx (footer lines). Its Files line is not on the card (UNVERIFIED), so ReportPage.tsx is cited by name only.

Order:
- This card launches after task-508, task-130 and task-499 have folded (task-143 card:96 FINAL ORDER steps 2 and 5).
- If task-503 folds while this lane runs, the lane does not merge it. The fold re-runs the four generators on the merged tree (Spec 137 §7.4).
- The fold waits for GO-2 (step 8) and the read-only dev check of section 7.
- task-130 carries the pairing key line and folds before GO-2 (task-143 card:96, step 5 before step 8). So the one dev pass stores every row under the final catalogue hash (RR-0786 c). The hash covers the whole catalogue (scripts/lib/compute/maxbld/catalogue.js:145-151), and a later move would mark every stored lot out_of_date (project.ts:333).
- Fallback: if task-130 has not folded when GO-2 is called, STOP. This card is not launched, and the orchestrator puts the choice to the operator: a second dev pass, or holding the roof arm. No silent second arm.
- Capture: none owed. The card stages none of the four fingerprinted files: the step file, its descriptor, its notes file and the compute module (~/Buildo-scratch/dbjobs/LOOKAHEAD-20261204.md:14-20). It does not touch the seeds either: the pairing key is task-130's line, and a seed does not make the trace stale anyway (~/Buildo-scratch/dbjobs/LOOKAHEAD-20261204.md:25-26). So RR-0786 e names no capture job here.

1. Rules and the design, quoted first (DoD #1)

Spec 137:
- §7.1 (137_mcqueue.md:209): "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card ... a size ruling is made once per card". The same paragraph: "The Files line is written once, in the Description". It also says: "A gap becomes a line on an existing card".
- §7.4: fold regeneration.
- §7.6: the traps.

Spec 08:
- §11.3 (08_agents.md:500): "Every lock is proven in BOTH directions".
- §11.4: tests live in the plan.

Spec 136 (by id; held by task-499):
- fe.05: every number from McBylaws, no maths in the UI. The roof choice is a stored word read, not arithmetic.
- fe.06: honest display.
- fe.24: new rows reach every target with zero front-end code. The suite box is the one renderer change (§2.3).
- fe.44: both units pre-formatted.
- fe.53: read Spec 126 11b first.
- fe.56: locks proven red.

Spec 126 (by section; held by task-499): the o3 and o4 rows of section 11b.3 and the section 11b.7 entries are read before building (fe.53).

Spec 135 FE-30 part 2: the lists ship empty, so a scenario with no list is the ruled default. This card adds no row-presentation list (former QUESTION 4, settled by rule). A dated note in the Description amends the card title clause.
Ladder (RR-0799, task-509 card:103-109): step 2 makes the roof choice at read time from stored values. Step 3 puts the rule behind it in the by-law catalogue (former QUESTION 1, settled by rule with RR-0746).
Standards 10.2 (00_engineering_standards.md:224) does not bind the report surface tooling, by Spec 126 section 11b.2 with Spec 137 section 7.1 (former QUESTION 5, settled by rule).

Design: draft v3, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html.
- Option 3: article :1210-1262; title :1211; From above :1225; From the side :1226; tiles :1233-1235; size sheet :1876-1882; cost sheet :1890-1892.
- Option 4: article :1271-1320; title :1272; views :1286-1287; tiles :1294-1296; size sheet :1911-1917.
- Inner block (not built, RR-0793): :1237, :1298, :1548.
- Generator: build.mjs:781-800 (the roof note at :797); build.mjs:127 tags the Option 3 title unit_count.
- CHANGES.json:38 (Main wall height), :266 and :428-429 (suite box, picture removed), :549 (See details opens the size sheet), :590-591 (one total storeys).

Sources of each sheet row (reality-check#6):
- draft v3 :1877 for Option 3 and :1912 for Option 4;
- RR-0663 for reading the fitted house where draft v3's tags name by-law fields (Storeys storeys_max, Height height_max_m, Footprint footprint_max_m2, Building depth buildable_depth_m). The sample values equal A0175's fitted pitched figures (fitted-pitched.json:134-148).

Later rulings that override draft v3, named:
- RR-0656 item 2: costs Not yet available.
- RR-0706: lengths in feet first, metres in brackets.
- RR-0663: the sheet reads the fitted house.
- RR-0741 (a): pitched B lots show no fitted figures.
- RR-0762 D2: Option 4 bigger answer Not yet available.
- RR-0793: inner block later.
- RR-0802: Option 3 is "Houseplex (up to 4 Units)", not draft v3's "(4 Units)" (B-current.html:1211).
- RR-0800: the units switch (one unit at a time) is wanted later, on card 75. Until then the face shows both units, as built.

2. What is built, per file

2.1 Producer, src/lib/report-projection/project.ts (C1a)
- New pure export roofFlags(rows, pairing). For o3 (detached_houseplex) and o4 (house_with_secondary_suite) it reads the flags of the stored gfa_max_m2 row (StoredRow.flags, project.ts:47). It takes the one flag that starts with headline:, strips that prefix, and looks up the bare candidate id in the by-law catalogue key fitted_family.headline_pairing. It imports scripts/seeds/bylaw/layer3-catalogue.json the way src/lib/report-projection/seed-shas.ts:8 does. A missing key or candidate gives roof_none and title_plain (fail closed).
- The word is headline: plus the bare candidate id (evaluate-l3.mjs:188; labelOf at :193). The candidate order is best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ...) in the catalogue, and the reduce at evaluate-l3.mjs:183 keeps the first on a tie, so a tie reads flat.
- Pairing table: data in the by-law catalogue, fitted_family.headline_pairing, landed by task-130 (the exact key is in task-130's line). The page maps fitted base, pitched and null to roof_flat, roof_pitched and roof_none. It maps roof_form flat_or_shallow_roof and pitched to title_flat and title_pitched:

| headline word | fit | title |
|---|---|---|
| headline:gfa_flat_m2 | flat | flat |
| headline:gfa_pitched_a_m2 | pitched | pitched |
| headline:gfa_pitched_b_m2 | none (RR-0741 (a)) | pitched |
| no row, no word, two words, unknown word | none | plain |

- Flags per option o in {o3, o4}:
  - fitted arm: roof_flat_<o>, roof_pitched_<o>, roof_none_<o>;
  - title arm: title_flat_<o>, title_pitched_<o>, title_plain_<o>;
  - exactly one true per arm.
- They join the response flags next to most_space and nbr (project.ts:426-431).
- RECORD_SHAPE_SHA (project.ts:283-285) hashes RECORD_TYPES and RECORD_FIELDS only, so the flags do not move it; the new bindings do (§4 T5).

2.2 Page table, scripts/surfaces/_schema/report-page.json
- C1a:
  - no pairing block (the table is catalogue data, ladder step 3);
  - the twelve flags appended to `flags`;
  - a dated note in $comment.
- kinds.option gains unit.button (C2).
- Paired values: each paired value is three parts: field X with when roof_flat_<o>, field X_pitched with when roof_pitched_<o>, and pending "available" with when roof_none_<o>. The pairs:
  - storeys_fit / storeys_fit_pitched;
  - wall_storeys_fit / wall_storeys_fit_pitched;
  - height_fit_m / height_fit_pitched_m;
  - footprint_fit_m2 / footprint_fit_pitched_m2;
  - depth_fit_m / depth_fit_pitched_m;
  - rear_yard_fit_m / rear_yard_fit_pitched_m;
  - main_wall_height_fit_m / main_wall_height_fit_pitched_m.
- Unpaired values: front_rear_wall_width_m and front_setback_used_m (base rows).
- Rules as on o2: area_sqft_m2_dot on the face footprint, area_sqft_m2_paren in the sheet, len_ft_m_paren on every length, int on counts.

o3 (C1b), from 79 to 123 parts:
- Title: three parts, the plain one first in table order, because report-shell-fields.logic.test.ts:81 reads the first title part's content. The renderer and the summary see only the one part whose flag is true (core.ts:545).
  - content option.o3.title when title_plain_o3;
  - option.o3.title_pitched when title_pitched_o3;
  - option.o3.title_flat when title_flat_o3.
  - The summary item.title ref resolves to the built title (core.ts:584-586).
- From above (B17), as o2:
  - Footprint (B9.11, pair);
  - Depth (B9.17, pair);
  - Width (B17, front_rear_wall_width_m);
  - Front (B9.14, front_setback_used_m);
  - Sides (B9.16, pending available, the o2 reason);
  - Rear (B9.15, pair).
- From the side (B17), per draft v3 and RR-0632:
  - Storeys (B9.2, storeys pair, label row.storeys);
  - Height (B9.3, pair);
  - Main wall height (B9.18, pair, label row.main_wall "Main wall height");
  - no face row for storeys below the main walls.
- Tiles:
  - unit.label text changes to "Av. size per unit";
  - unit.sub changes from pending to content tile.unit.sub "(incl. basement)";
  - no unit.button, so the tile stays wide.
- Sheet rows in draft v3 order:
  - B9.1 Max build size (gfa_max_m2);
  - B9.4 Units (unit_count);
  - B9.5 row.unit_size, whose text becomes "Av. size per unit (incl. basement)" (unit_area_m2);
  - B9.2 Storeys (pair);
  - B9.2 Storeys below the main walls (wall_storeys pair);
  - B9.3 Height (pair);
  - B9.11 Footprint (pair);
  - B9.21 Buildable width (front_rear_wall_width_m, new key row.buildable_width);
  - B9.17 Building depth (pair);
  - B9.14 Front yard (front_setback_used_m, new key row.front_yard "Front yard").
- Removed from o3:
  - B9.5 basis row (2 parts);
  - B9.6 Basement (pending, 2);
  - B9.7 Bedrooms (houseplex_bedrooms, 2);
  - B9.8 to B9.10 (6), into `owed` with reason "RR-0697 10 a: held out; stored payload_only".
  - Draft v3 draws none of them (B-current.html:1877). The decision rests on RR-0794. The search: RR-0693 (MD:3573), the v21 mock row REPORT-MOCK-v21-APPROVED.html:457 and the v1 card list, all superseded by RR-0794.
- Bigger: add bigger.how and bigger.how.steps (pending, the o2 reason), as draft v3 draws How? (:1251).
- bigger.answer moves from pending estimated to a new pending kind, evaluated:
- report-page.json pending_texts gains evaluated;
- The page schema's closed enum for a part's pending also gains "evaluated" (scripts/surfaces/_schema/report-page.schema.json:43; today estimated, classified, available).
- It is imported at src/lib/surfaces/report/data.ts:12 and checked by AJV in assertPage (core.ts:619). Without the new word, o3's new part is refused (RR-SCHEMA).
- Planted-defect pin in report-page.logic.test.ts, proven both ways:
- on the parent schema (enum without evaluated), o3's built part is refused (red);
- after the change, a planted part with pending "evaluated2" is still refused by assertPage (RR-SCHEMA), so the enum stays closed.
- What moves because the schema file moves:
- it is a page-golden fingerprint input (report-page-capture.ts:26, PAGE_FP_FILES);
- it moves in C1b, the same commit where report-page.json moves (also in PAGE_FP_FILES), so the page goldens' fingerprint.files and the landing sample's fingerprint.files are rewritten by the report-page-capture run already planned;
- it is not in FP_FILES (scripts/surfaces/report-checks.mjs:22-28), so the 72 report goldens do not move for it;
- report-favourite.logic.test.ts:36 reads the file only for a user-key word and stays green;
- no open card holds the file (only task-484 and task-486 name it, both BUILT).
- Cost: about 1.5k characters and no extra golden.
- page text pending.evaluated reads "Not yet evaluated", as draft v3 draws it (B-current.html:1251) and as the register line says (context-r1.md:873, open-questions.md:1124).
- report-page.logic.test.ts:775 is re-pinned for o3 only. o1 and o2 keep "not yet estimated"; o4 keeps Not yet available (RR-0762 D2, :776).
- Unchanged: lotview, size tile, cost tile and panel, var, neighbours.

o4 (C2), from 16 to 128 parts, itemised:
- Kept (13): label, tag, size badge, label, value, unit, m2, cost label, cost value, var, bigger.q, bigger.answer (Not yet available, RR-0762 D2) and nbr.q.
- Nbr answers: 2.
- New:
  - titles: 3 parts (o4 title keys, as o3), with the plain one replacing the current single title part;
  - lotview: 5;
  - From above: 19;
  - From the side: 13;
  - spec_label: 1;
  - size.button and size.count: 2;
  - cost badge, sub, rate and button: 4;
  - Suite Size box: 13 (see below);
  - size panel frame: 7 (h, why, notes_h, notes, all, ver, hide);
  - sheet rows: 28 (Max build size 2; Storeys 4; Storeys below the main walls 4; Height 4; Footprint 4; Buildable width 2; Building depth 4; Front yard 2; Homes B9.19 units_max 2);
  - cost panel: 16, as o2, all pending;
  - bigger.how and steps: 2.
- Suite Size box (13 parts):
  - unit.badge binds gfa_max_m2, rule confidence, unpaired;
  - unit.label content tile.suite.label "Suite Size";
  - unit.sub content tile.suite.sub "(up to)";
  - unit.value, unit.unit and unit.m2 in three-part pairs: suite_interior_sqm (roof_flat_o4) / suite_interior_pitched_sqm (roof_pitched_o4) / pending available (roof_none_o4);
  - unit.button content btn.see_details.
- Of the +112, 30 parts are the roof triples and titles. The rest is the o2-style frame without the o2-only sheet rows Coverage, FSI, Rear setback, Side setbacks and Main wall (draft v3 :1912 draws none of them).
- Not taken from o2: nbr.pointer (B16) and an ad section.

Other edits:
- `owed` gains three B9.8 to B9.10 entries.
- The $comment at report-page.json:2 ("storeys_max stays only through o3") gets a dated note: o3 no longer binds storeys_max.

2.3 Renderers (C2)
- src/components/report/ReportPage.tsx (the tile row near the unit tile; cited by name, task-374):
  - when one(s, 'unit.button') exists, the unit tile is drawn not wide, with its See details opening the size panel or sheet route #<o>/size;
  - otherwise it is unchanged (o3 stays wide, no button).
- mobile/src/components/surfaces/ReportBinding.tsx (the unit tile push; held by task-499 until its fold): the same rule, with the size panel's toggle.
- Admin and PDF render through the same web page targets (UNVERIFIED; the C2 ui test covers all four targets).

2.4 Generator inputs
- page-text.json:
  - option.o3.title becomes "Houseplex (up to 4 Units)" (RR-0802);
  - new option.o3.title_flat "Houseplex (up to 4 Units) · Flat Roof" and option.o3.title_pitched "Houseplex (up to 4 Units) · Pitched Roof" (RR-0802);
  - option.o4.title_flat "House with a Secondary Suite · Flat Roof" and option.o4.title_pitched "House with a Secondary Suite · Pitched Roof";
  - tile.unit.label becomes "Av. size per unit", and new tile.unit.sub "(incl. basement)";
  - row.unit_size becomes "Av. size per unit (incl. basement)";
  - new row.buildable_width "Buildable width", row.front_yard "Front yard", tile.suite.label "Suite Size", tile.suite.sub "(up to)", pending.evaluated "Not yet evaluated";
  - a dated note citing RR-0794 and B-current.html lines;
  - row.unit_size_basis, row.basement, row.bedrooms, row.roof and row.units_* stay as unused keys (RS-4 checks top-level keys only, report-schema.mjs:226).
- seed-report-v2.mjs (C1b): catalogue fields take render payload_only when the id is in a new set CATALOGUE_PAYLOAD_ONLY = {units_flat, units_pitched_a, units_pitched_b} (RR-0697). Today the render is hard-coded rendered at :114, and the set at :142 covers proposal fields only.
- row-presentation.json and row-labels.json: unchanged (Spec 135 FE-30 part 2: no list for these scenarios).

2.5 Landing sample (scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, by name)
- o3: fills for every new o3 key on the pitched arm, matching draft v3.
- Landing title: the o3 title fill stays "Houseplex (4 Units)" (RR-0777 c: the landing keeps its own names; web_landing.sample.json by name). Settled by reading the capture:
- applyIllustrative runs on the built tree (report-page-capture.ts:149, buildPage first);
- the built tree holds only the parts whose when flag is true (core.ts:511, :545);
- fillOf matches a fill by role (report-page-capture.ts:64-67), so the one title fill replaces the one built o3 title part whole, roof word included;
- the landing shows "Houseplex (4 Units)", and no title part is left pending or unfilled.
- The response_fixture hand step (section 6 step 5) sets exactly one title flag true for o3 and for o4 (title_pitched, as draft v3). If none is true, no title part is built, the title fill names no part, and the capture throws (report-page-capture.ts:136).
- o8 (cloned from o3) takes its own title fill "Houseplex (6 Units)" the same way.
- Tracked Lots (tracked.option_name_o3 "Houseplex ({n} Units)", mobile_tracked_lots.content.json:16) and the build animation list keep their own names. Both are phone surfaces on other cards, and RR-0802 names the report option only.
- Removed: the fills size.row.value#B9.9, #B9.10, o3.row.units_flat and those of every removed row.
- o8 (cloned from o3): the same removals, and its fills named row by row.
- o4: drops "from":"o1" and carries its own fill for every o4 part.

2.6 The task-495 pairing test is task-130's line (see its card). This card does not edit increment5-fitted-family.logic.test.ts.
- task-130 replaces the R5 constant ROOF_PAIRING with a read of fitted_family.headline_pairing, mapping fitted null to refuse, and adds the key lock P1.
- One source: the page (roofFlags) and the engine check (R5) read the same catalogue key (RR-0746, RR-0799 ladder step 3). This card adds R0, which guards that the key exists with the three best_of candidates.

2.7 Spec 126 (C2): one dated note (M-246, prior text kept) recording:
- RR-0794, the design source;
- the roof flags read through the catalogue pairing key (RR-0627, RR-0741 (a), RR-0746, RR-0799; RR-0708 only for the matching check), and the Option 3 name (RR-0802);
- the Suite Size box (RR-0632, RR-0624);
- RR-0697 10 a as the dated exception to fe.30 switch-OFF retirement, because the rows must stay computed;
- each figure the page stops showing.

3. Data source of every value, and when it holds a value on dev (trap 8)

| Value | Source | On dev |
|---|---|---|
| gfa_max_m2 and its headline word, units_max, permitted, unit_count, unit_area_m2 | Layer 3 rows, increments 1 to 3 | stored where the lot was computed (task-143 card:96; task-496 card:69) |
| storeys_fit, height_fit_m, footprint_fit_m2, depth_fit_m, front_setback_used_m | task-491's bound flat rows | may hold values now on computed lots |
| rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m | task-486 rows | only after GO-2 (task-496 card:25, :69) |
| the seven pitched fitted rows | task-495 rows | only after GO-2 (RR-0786 b) |
| front_rear_wall_width_m | base row | stored now |
| suite_interior_sqm, suite_interior_pitched_sqm | task-130 rows; need l2(suite_interior_share_pct) | only after GO-2, and only on lots with the share cell |
| roof and title flags | producer at read time, from the stored word through the catalogue key fitted_family.headline_pairing (task-130) | when gfa_max_m2 is stored with its word (the GO-2 pass stamps rows under the catalogue hash that already holds the key); otherwise roof_none and title_plain |

- The dash before GO-2 on o3 and o4 fitted rows and on the suite box is the built null rule (states.null_value) extended to these options. It is not RR-0730 Q3 itself, which named three Option 2 figures (reality-check#13).
- In-memory goldens: the suite rows are not_evaluated with missing_input (no share cell), so the box shows the dash there.

4. Tests first (each red at its commit's parent, then green; Spec 08 §11.3)

New file src/tests/report-roof-pair.logic.test.ts (SPEC LINK Spec 126 11b; RR-0627, RR-0741, RR-0746). Stored rows are made with makeStoredScenarioRow (src/tests/factories.ts).
- R0 (C1a): the catalogue key fitted_family.headline_pairing exists, and its candidates equal the three best_of candidates of gfa_max_m2. With a planted catalogue copy lacking the key, roofFlags gives roof_none and title_plain for every lot (fail closed). Red: the export does not exist.
- R1 roofFlags (C1a):
  - headline:gfa_flat_m2 gives roof_flat and title_flat;
  - pitched_a gives roof_pitched and title_pitched;
  - pitched_b gives roof_none and title_pitched;
  - no row, no word, two words or an unknown word gives roof_none and title_plain;
  - a flat and pitched tie, built with the real evaluator on equal candidates, reads flat;
  - exactly one true per arm.
  - Red: the export does not exist.
- R2 (C1b, A0175 houseplex, pitched_a; figures from fitted-pitched.json:134-148). o3 sends:
  - Storeys "4", below the walls "3";
  - Height "36.1 ft (11.00 m)", Depth "55.8 ft (17.00 m)", Rear "40.0 ft (12.20 m)", Main wall height "27.9 ft (8.50 m)";
  - face Footprint "1,063 sq ft · 99 m²", sheet "1,063 sq ft (99 m²)";
  - title "Houseplex (up to 4 Units) · Pitched Roof".
  - Strings from formatPageRule with the registered factors 10.7639 and 3.28084 (logic_variables.json by name).
  - Plant: bind the flat copy. Red, because the flat set (G 378.812) differs.
- R3 (C1b, flat arm, A0067 houseplex, fitted-alone.json:18-31):
  - Storeys "2", Footprint "1,502 sq ft (140 m²)", Depth "34.1 ft (10.39 m)", Height "18.2 ft (5.54 m)";
  - the wall rows from fitted-walls-rear.json at C1a;
  - title "· Flat Roof".
  - Plant: pitched. Red.
- R4 (C1b): pitched_b and missing-word lots (A0166 and A0553, planted):
  - every fitted part shows "Not yet available";
  - pitched_b keeps "· Pitched Roof", missing shows "Houseplex (up to 4 Units)";
  - on every page golden exactly one of the three copies is built per paired row (core.ts:477-481, :506-511 fail closed).
- R5 (C2, o4 suite box):
  - A0175 suite (pitched_a, fitted-alone.json:226) reads suite_interior_pitched_sqm. The figure is UNVERIFIED: task-130 card:246 says the suite house has no A0175 pitched line, so the lane takes it from task-130's folded fixture at C2.
  - A0182 suite (flat, fitted-alone.json:312) reads suite_interior_sqm from the same fixture.
  - A0175's flat suite 83.9545 m² (task-130 card:240) is its non-headline arm and must not show. It would read "904 sq ft" / "84 m²".
  - A refused or absent suite row shows the dash, never 0.
- R6 (C2): the opposite-copy plant on each of the eleven o4 paired values and the suite value on a pitched lot, each red.

src/tests/surfaces/report-page.logic.test.ts:
- C1a: the unchanged-sections digest of o1, o2, o5, o6, o7 (below).
- BRIEF_IDS (:35) gains B9.21 (draft v3 data-el, build.mjs:149).
- :409-412 pv length and unsent: re-pinned with both arms written at C1b/C2.
- :549 pend count and :707 KEYS (9): re-pinned with both arms (task-503 first or this card first; trap 1), values written in at C1b.
- :712 files (37): unchanged unless a golden is added.
- :745 the nbr_ filter: unaffected (roof_/title_ prefixes).
- :775 is re-pinned for o3 only: Not yet evaluated (draft v3 :1251). o1 and o2 keep not yet estimated.
- :776 stays: o4 bigger.answer Not yet available.
- The :128 pending set and the :549 pend count include the new evaluated text (both arms written).
- New:
  - o4 has no nbr.pointer part and no ad_o4 section;
  - units_flat, units_pitched_a and units_pitched_b are bound by no part (red at parent: o3.row.units_flat is bound today);
  - pending_texts.evaluated maps to pending.evaluated "Not yet evaluated".

report-page.ui.test.tsx (C2):
- the o4 suite box is not wide and has See details opening #o4/size;
- the o3 unit tile is still wide with no button;
- all four targets.

admin-report-preview-live.logic.test.ts:
- C-3 (C1b) and C-4 (C2) in the G25f loop: for every arm (flat, pitched, none) at least one planted or golden lot per option; every bound key of the shown arm is non-null.
- INV-5 on the served numbers: o3 gfa_max_m2 is at least the detached figure when both are permitted, read from stored rows.
- :200-205 o3Pairs re-pinned and o4 pairs added; the :195 storeys_max pin moves.
- The digits lock gains three ruled_name entries, each count 1 ("up to 4" is one digit run): option.o3.title, option.o3.title_flat and option.o3.title_pitched. The lock is admin-report-preview-live.logic.test.ts:217-262, with digitAudit at report-shell-fields.logic.test.ts:9. The o4 titles carry no digit. Dated note citing RR-0802.
- report-shell-fields.logic.test.ts:80-82 is re-pinned: o3 reads "Houseplex (up to 4 Units)" (the first, plain title part) and o8 "Houseplex (6 Units)". Its dated note cites RR-0802.

customer-report-read.logic.test.ts: ROWS and EXPECTED_CURRENT gain the o3 and o4 keys and the twelve flags; :182 panel.reason gains o4.

report-record.logic.test.ts:132-134 (T5):
- RECORD_FIELDS by name: 19 plus the seven pitched fields, plus suite_interior_sqm and suite_interior_pitched_sqm, minus units_flat, storeys_max and houseplex_bedrooms, gives 25.
- task-503-first arm: 26 (its seven pitched fields) plus 2 minus 3, also 25. One pin, 25, written with both derivations.
- The toContain list gains the nine, and not.toContain gains the three.
- Round 1's 28 counted basement_livable_m2 and basement_units, which draft v3 does not draw.

report-generator-fields.logic.test.ts:203: render rendered for every catalogue row except exactly the three payload_only ids, planted both directions.

web-landing.logic.test.ts:405 area: the o8 fills and the o3/o4 fills pinned; the no-pending, no-dash check (:394-403) stays green.

mobile/__tests__/reportScreens.golden.test.ts (by name): :328-form panel list gains o4-cost-panel and o4-size-panel; props equality stays green after the props rewrite.

report-honest-k2.logic.test.ts:34-38 stays green with o4 (its size.panel.why binds panel.settings_note).

src/tests/surfaces/mcfront-proof.infra.test.ts: green at C1b and C2.

Any other red: STOP. Add it to the Files line by a dated note, or fix.

5. Commits (each with the task file)
- O1 (orchestrator): MF-119 row (exists), round claim, plan review, then OPT (RR-0695).
- C0: prereg-MF-119-1.json alone (expected moves: R1 to R6, T5 and the pins above).
- C1a:
  - project.ts roofFlags;
  - report-page.json flags (no pairing block);
  - R1;
  - the digest test;
  - R0, the guard on the catalogue key (the key and the R5 re-point are task-130's);
  - report-page-capture (the fingerprints move).
  - Red, then green.
- C1b:
  - the o3 body and titles; B9.8 to B9.10 to owed;
  - page-text; the seed payload_only; the page schema enum gains evaluated (report-page.schema.json) with its planted pin;
  - the o3 tests and R2 to R4; the generators;
  - the response_fixture hand edit; the landing o3 and o8 fills; goldens; props.
  - Station run.
- C2:
  - the o4 body; unit.button and the two renderers;
  - page-text; the o4 tests, R5 and R6;
  - generators; the landing o4 fills; goldens; props;
  - the Spec 126 note; rule-lists page --write.
  - Station run.
- C3: MF-119.json panel, then the two-commit close with the MCFRONTEND-QUEUE row (Spec 137 §7.2).
- Messages name MF-119 only (trap 3).

6. Regenerations per commit (each followed by --check)
C1b and C2:
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write (decl, presentation, catalogue-fields).
2. node scripts/analysis/report-schema.mjs --write.
3. node scripts/analysis/report-fields.mjs --write.
4. npx tsx scripts/surfaces/report-capture.ts.
5. Hand step: edit the response_fixture of every page golden and of the landing sample.
6. npx tsx scripts/surfaces/report-page-capture.ts (page goldens, mobile views, landing tree and fingerprint).
7. Props rewrite (hand step).
8. npm --prefix mobile run test:ci.

C2 also: node scripts/analysis/rule-lists.mjs page --write, then --check.
C1a: step 6 only.
Goldens are exempt from the review diff (scripts/analysis/rule-lists.json:255).

7. Risks, the fold and switch points
- Dev check at the fold, after GO-2, read-only, by the orchestrator:
  - lot 173273's houseplex and suite headline words and fitted rows are stored;
  - suite_interior_sqm or suite_interior_pitched_sqm is non-null on at least one real lot with the share cell;
  - else STOP, no fold.
- The fold grounder re-executes every claim (AC #5).
- RECORD_SHAPE_SHA moves with the new bindings, so every stored record is recomputed on next open (task-491/497 precedent).
- No row per lot is added. This card moves no seed; the catalogue hash moves on task-130, before GO-2.
- Switch points (built arm first):
  - Q1 settled by rule (RR-0799 ladder step 3, RR-0746): the table is catalogue data on task-130. Fallback, task-130 not folded before GO-2: STOP;
  - Q2 ruled by RR-0803: one card, stop 250,000 characters, up to four parts at the commit lines;
  - Q3 settled by RR-0802: "Houseplex (up to 4 Units)";
  - Q4 settled by rule (Spec 135 FE-30 part 2): no lists;
  - Q5 settled by rule (Spec 126 section 11b.2 with Spec 137 section 7.1): standards 10.2 does not bind the report surface tooling.

8. Size (task-503 basis: about 137 characters per page-table part; calibration ×1.3 to ×1.8)

| Item | Raw |
|---|---|
| prereg | 6.5k |
| C1a: project 4k, flags 0.5k, R0 1k, R1 6k, digest 4k (the pairing key and the fitted-family re-point are task-130's) | 15.5k |
| C1b: o3 +44 parts 6.0k and edits 1.5k | 7.5k |
| C1b: page-text 2k, seed 1k, generated 4k, landing 2.5k | 9.5k |
| C1b tests: R2-R4 8k, page logic 9k (incl. :775, pending evaluated and the schema enum pin), admin 7k (incl. three digit-lock entries), customer 3k, record 1k, generator 2k, landing 2k, ui 2k, mobile 1k, note 0.5k, shell-fields 1k | 36.5k |
| C2: o4 +112 parts 15.3k, renderers 3k, page-text 1k, generated 4k, landing 3k | 26.3k |
| C2 tests: R5-R6 6k, page logic 7k, admin 4k, customer 3k, record 0.5k, ui 3k, mobile 1.5k | 25k |
| C2/C3: Spec 126 3k, rule-lists 1k, panel 3k, queue 1.5k | 8.5k |

- Total raw ~135.5k; calibrated 176,000 to 244,000.
- Four parts cut at the commit lines (raw, then ×1.3 to ×1.8):
  - A (C0, C1a): 22.0k raw, 29k to 40k;
  - B (C1b): 53.5k raw, 70k to 96k;
  - C (C2, with the Spec 126 note and rule-lists page): 55.3k raw, 72k to 100k;
- D (C3, panel and queue close): 4.5k raw, 6k to 8k.
- This is over the two-part rule and, at the top, over the 200,000 ceiling. Ruled by RR-0803 (MORNING-DECISIONS.md:4224-4228, "size yes"): one card, stop 250,000 characters, output review in up to four parts at the commit lines above.

9. Carried, dropped, and the round 1 conflicts
Carried:
- 132: B3 (already built: most_space_o3/o4), VIEW-S, B6, B8, B9 rows per draft v3;
- 133: the Suite Size box and its no-value state;
- 210: C-3;
- 211: C-4;
- AC #1 to #8 and DoD #1 to #10 of all four cards.

Round 1 conflicts, now settled:
- Basement one row or two: none. Draft v3 draws no Basement row (RR-0794).
- Disclosure {X}: owed with the notes list on task-127. Draft v3 :1915 carries no suite sentence.
- Pairing: the read-time word (ladder step 2) plus the catalogue key on task-130 (ladder step 3, RR-0799; RR-0746).
- Inner block and title roof word:
  - the title is built (RR-0627, draft v3 :1211), with the name "Houseplex (up to 4 Units)" (RR-0802);
  - the block goes to task-277 and task-485 lines (RR-0793, RR-0694).
- pitched_b: the RR-0741 (a) arm, Not yet available, not the pitched_a figures (task-495 constants).
- Size: ruled by RR-0803 (one card, stop 250,000 characters, up to four parts at the commit lines).
- Standards 10.2: settled by rule (Spec 126 section 11b.2 with Spec 137 section 7.1).
- Ad lists: settled by rule (Spec 135 FE-30 part 2): no lists, and a dated note amends the card title clause.
- INV-4 and INV-6: no work on this card, and no line is promised on any card.
- Draft v3 draws no gain on Option 4 (B-current.html:1294-1296), so the page binds no gain field and owes no page check. The gain rows themselves are already built by the engine (increment 4, increment4-suite-gain.logic.test.ts).
- INV-4 and INV-6 are cross-row checks. The engine's lineage module lists them as not assessed together with INV-2, INV-3, INV-5, INV-13, INV-14, INV-15, INV-18 and INV-19 (scripts/lib/maxbld-lineage.js:31, NOT_ASSESSED; pinned at lineage-assembly.logic.test.ts:184-186).
- That list is an existing engine design. This card neither opens nor closes it, and no ruling asks for it now.
- task-211's title carried INV-4 to INV-6 only as a measured check on a field the approved design does not show. The pins stay unchanged.
- J10 suite cost line: task-277 line.

Stale card text against draft v3:
- the B.html cites;
- "no renderer code";
- "Option 3 title: no ruling found" (RR-0627 and RR-0802 now rule it);
- Rear yard, Basement and Bedrooms rows;
- the wide suite tile.

10. Layout (trap 12)
- 375 px: the option tile grid stays two columns. On Option 4 the Suite Size box takes the left half of row 2; its label wraps to two lines like Max Build Size. Option 3's per-unit tile spans both columns, as today.
- The views stack as on Option 2.
- Tablet and wide screens: the same single report column at its maximum width; nothing new.

11. UNVERIFIED
- The A0175 and A0182 suite figures (task-130 fixture, after its fold).
- The A0067 wall-row figures (fitted-walls-rear.json).
- Whether report-fields moves.
- task-374's Files line.
- That admin and PDF share the web tile.
- The prereg round number.
- The measured size.
- That the catalogue validator and lexicon tests accept fitted_family.headline_pairing. task-130 proves validateCatalogue = [] at its commit D.

12. Round 1 folds (GROUNDER-PLAN.md CONFIRMED)
- inc-3#4 / plan-protocol#4: At O1 the orchestrator records that the brief write_scope is exactly the Files line of the Description; no new brief file is written.
- inc-3#5 / plan-protocol#3: The fold grounder re-executes every claim of the fold and writes its PASS line into the fold record and the C3 close; no fold without that PASS line.
- inc-3#6 / ms-3#6 / plan-protocol#6: Dev design-fit check: suite_interior_sqm or suite_interior_pitched_sqm is non-null on at least one real dev lot that carries the share cell, else STOP; the planted fixture proves the commit tests only.
- ms-3#5: Named lots: flat houseplex A0067 (fitted-alone.json:18-31), flat suite house A0182 (fitted-alone.json:309-312), pitched_a A0175 for both types (fitted-alone.json:209-226).
- plan-protocol#7: Search quoted for the Basement row: RR-0693 (MD:3573), the v21 mock row (REPORT-MOCK-v21-APPROVED.html:457), the v1 card list; draft v3 settles it (B-current.html:1877 draws no Basement row; RR-0794).
- surface-136#1 / reality-check#1: Every length is pinned to the formatter string, feet first with metres in brackets (format.ts:15-19, :62-65): Height 36.1 ft (11.00 m), Depth 55.8 ft (17.00 m); the 11 m of the design is not what ships.
- surface-136#3 / integration#6 / regression#1: report-generator-fields.logic.test.ts:203 is re-pinned: render rendered for every catalogue row except exactly units_flat, units_pitched_a and units_pitched_b, which read payload_only; planted both directions.
- surface-136#4: Spec 126 read before building (fe.53): the o3 and o4 rows of section 11b.3 and the section 11b.7 entries, cited by section because task-499 holds the file.
- surface-136#5: src/tests/surfaces/mcfront-proof.infra.test.ts (canaries a to d) runs in the station run and is green at C1b and C2.
- eng-all#2: npx vitest related src/lib/report-projection/project.ts --run is a required step at C1a, C1b and C2.
- eng-all#3: C0 names a self-skeptical checklist of 5 to 10 items from Spec 126 section 11b and Spec 135 FE-30, walked PASS or FAIL at Green Light in C1a, C1b and C2.
- eng-all#5: Stored rows in R1 to R6 are made with makeStoredScenarioRow from src/tests/factories.ts; factories.ts joins the Files line by a dated note only if a maker needs a new field.
- error-paths#1: R6 plants the opposite copy on each of the eleven o4 paired values on a pitched lot and expects red, as R2 does for o3.
- error-paths#2 / integration#11: Each arm has a lot: flat A0067 and A0182, pitched A0175, refused A0166 and A0553 (planted rows), so C-3 and C-4 never pass on roof_none alone.
- integration#2: No list is added (FE-30 part 2), so no GEN-LIST-NO-ROW can arise; were a suite list ever authored, its key is house_with_secondary_suite/flat_or_shallow_roof (seed-report-v2.mjs:73-74) and the houseplex key stays bare.
- integration#3: A named hand step edits the response_fixture of every page golden and of the landing sample: the new o3 and o4 value keys and the twelve roof flags, pitched arm for v21.
- integration#4: The props member of the mobile props goldens is rewritten by hand from the reportProps output that reportScreens.golden.test.ts prints, and mobile test:ci runs after C1b and after C2.
- integration#5: reportScreens.golden.test.ts panel list is re-pinned with o4-cost-panel and o4-size-panel at C2.
- integration#7 / reality-check#5 / regression#5: RECORD_FIELDS by name: 19 plus seven pitched fitted fields plus two suite fields, minus units_flat, storeys_max and houseplex_bedrooms, gives 25 on either order with task-503.
- integration#8: RECORD_SHAPE_SHA hashes the types and bound field ids only (project.ts:283-285): the roof flags do not move it, the new bindings do.
- integration#10: The Suite Size badge binds gfa_max_m2 with rule confidence, as size.badge does; it is not paired.
- integration#12: Green-stays: report-honest-k2.logic.test.ts:34-38 holds with o4, whose size.panel.why binds panel.settings_note exactly as o2.
- integration#13: rule-lists.mjs page --write runs after the Spec 126 note and docs/reports/generated/rule-lists-by-kind.md is on the Files line.
- integration#14: o4 grows from 16 to 128 parts, itemised in section 2.2, of which 30 come from the roof triples and titles.
- integration#15: o4 drops from o1 in the landing sample and carries its own fills for every o4 part; the o8 clone of o3 covers every new o3 key.
- integration#16: report-page.json:2 gets a dated note in the same commit: storeys_max is no longer bound by o3.
- reality-check#4: Flat fitted rows of task-491 (storeys_fit, height_fit_m, footprint_fit_m2, depth_fit_m, front_setback_used_m) may hold values on dev now; the task-486 rows and every pitched and suite row arrive only at GO-2.
- reality-check#6: Every sheet row names its source: draft v3 B-current.html:1877 for Option 3 and :1912 for Option 4; RR-0663 for reading the fitted house.
- reality-check#7: A0175 suite house is pitched_a (fitted-alone.json:226), so 83.9545 m2 (task-130 card:240) is its non-headline flat arm; the flat suite case uses A0182.
- reality-check#8: The stored word is headline: plus the bare candidate id (evaluate-l3.mjs:188); a flat and pitched tie goes to the first candidate, flat, and R1 pins it.
- reality-check#9: What dev holds is cited from task-143 card:96 and task-496 card:69, not from the old queue line.
- reality-check#10: Commit messages carry no token of cite-parse.mjs:11 (M-n, LC-n, R-XX, INV-n, BOOT-1) and no FE-n token of cite-parse.mjs:31; they name MF-119 only.
- reality-check#11: Homes on the Option 4 sheet is cited to draft v3 B-current.html:1912 (Homes 2), not to a caption line.
- reality-check#12: o3 grows from 79 to 123 parts, about 6.0k raw for the added parts plus 1.5k of edits.
- reality-check#13: The dash on unstored o3 and o4 fitted rows and on the suite tile is the built null rule extended to these options, not RR-0730 Q3 itself, which named three Option 2 figures.
- reality-check#14: RR-0627 decides which roof form leads; RR-0708 is cited only for the check that each line reads the matching row.
- regression#2: Landing fills size.row.value#B9.9 and #B9.10 and o3.row.units_flat are removed from o3 and from the o8 clone; a planted stale fill asserts the capture throws.
- regression#3: o8 fills are named row by row in the landing sample, the change is landing-only, and web-landing.logic.test.ts pins them.
- regression#4: o4 takes the o2 frame without nbr.pointer and without an ad section; the test asserts o4 has no nbr.pointer part and no ad_o4 section, and bigger.answer stays Not yet available.
- regression#8: o4 stays not_evaluated on every fixture with no stored suite-house row, so the pins at admin-report-preview-live :474, :571 and customer-report-read :176, :189, :347 stay; any that moves is re-pinned by name.
- regression#9: A digest test of sections o1, o2, o5, o6 and o7 lands in C1a before any section moves and is proven red by a planted o2 change.
- regression#10: The Spec 126 note records each figure the page stops showing: by-law Storeys (storeys_max), units_flat, Bedrooms, the pending Basement row and the unit-size basis row.
- plan-ux#3: Option 3 Can you build bigger reads Not yet evaluated through the new pending kind evaluated (draft v3 B-current.html:1251; open-questions.md:1124); report-page.logic.test.ts:775 is re-pinned for o3 only; the closed enum in report-page.schema.json:43 gains evaluated in C1b with a planted pin, and the file is on the Files line.
- ms-3#3: The inner roof-form block stays out under RR-0793 with its owed lines on task-277 and task-485 (RR-0694); the title roof word is main-card content and is bound by the title flags.
- reality-check#3: The Option 3 and 4 titles carry the roof form by the title flags (RR-0627 reading, draft v3 B-current.html:1211 and :1272), with the Option 3 name from RR-0802.

Known traps block:
1: applies, §4: the pend, KEYS, pv and RECORD_FIELDS pins are written with both the task-503-first and the this-first values (25 either way, derived both ways).
2: applies, §6 and the Files line: the declaration family, schema trio, inventory, landing and goldens, each with its generator; the response_fixture and props hand steps are named.
3: applies, §5 and §12: MF-119 only; the token classes of cite-parse.mjs:11 and :31 are stated.
4: applies, §0: head 4db56500e (v2 cites stand from 8c7176b4b, no cited file moved); files held by task-508, task-499 and task-374 are cited by name or section only.
5: applies, §2.2, §2.5 and §6: new o3 and o4 keys and twelve flags go into every response fixture, page golden and landing fill; R4 checks each golden.
6: not applicable, no new file under a chk3 component glob: the only new file is a logic test under src/tests and the renderer edits change existing files.
7: applies, §4: every exact-list and count pin was found by grep and is listed and re-pinned; any other red is STOP plus a dated note.
8: applies, §3: each value's source and when dev holds it; GO-2; the flags read the stored word at read time through the catalogue key that task-130 lands before GO-2.
9: applies, §6: the props member and response_fixture, which the capture carries over, have named hand writers; everything else is rewritten by report-capture and report-page-capture.
10: applies, the Files line is only in the Description.
11: not applicable, this card writes no loop record or tool-numbered record twice; the panel record is written once at C3.
12: applies, §10.
13: applies, §2.2 and §3: Not yet available comes from pending.available (RR-0661 A2, RR-0741 (a), RR-0762 D2, RR-0656 item 2); the dash from states.null_value, named as the built null rule.
14: applies, §9: every joined-card item and every round 1 conflict is carried or sent to a named home.

Plan review round 1: 57 folded, 0 task, 14 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-132/GROUNDER-PLAN.md; triage docs/reports/reviews/task-132/TRIAGE-PLAN.md
plan-compliance-inc-3#2 HIGH ruling RR-0794
plan-compliance-inc-3#3 HIGH ruling RR-0794
plan-compliance-inc-3#4 HIGH folded the brief write_scop
plan-compliance-inc-3#5 MED folded The fold grounder re
plan-compliance-inc-3#6 MED folded is non-null on at le
plan-compliance-inc-3#7 MED ruling RR-0799
plan-compliance-ms-3#1 HIGH ruling RR-0799
plan-compliance-ms-3#2 HIGH ruling RR-0794
plan-compliance-ms-3#3 MED folded The inner roof-form
plan-compliance-ms-3#4 MED ruling RR-0741
plan-compliance-ms-3#5 MED folded Named lots: flat hou
plan-compliance-ms-3#6 MED folded the planted fixture
plan-compliance-ms-3#7 MED ruling RR-0794
plan-compliance-plan-protocol#1 HIGH ruling RR-0803
plan-compliance-plan-protocol#2 HIGH ruling RR-0799
plan-compliance-plan-protocol#3 HIGH folded no fold without that
plan-compliance-plan-protocol#4 HIGH folded At O1 the orchestrat
plan-compliance-plan-protocol#6 MED folded Dev design-fit check
plan-compliance-plan-protocol#7 MED folded Search quoted for th
plan-compliance-surface-136#1 HIGH folded Every length is pinn
plan-compliance-surface-136#3 MED folded which read payload_o
plan-engineering-eng-all#1 HIGH folded Standards 10.2 (00_e
plan-engineering-eng-all#2 HIGH folded src/lib/report-proje
plan-engineering-eng-all#3 MED folded C0 names a self-skep
plan-engineering-eng-all#5 MED folded Stored rows in R1 to
plan-error-paths#1 HIGH folded R6 plants the opposi
plan-error-paths#2 MED folded so C-3 and C-4 never
plan-ux#1 HIGH ruling RR-0794
plan-ux#3 MED folded Option 3 Can you bui
integration#1 HIGH folded This card adds no ro
integration#2 HIGH folded No list is added (FE
integration#3 HIGH folded A named hand step ed
integration#4 HIGH folded The props member of
integration#5 HIGH folded panel list is re-pin
integration#6 HIGH folded report-generator-fie
integration#7 HIGH folded RECORD_FIELDS by nam
integration#8 MED folded RECORD_SHAPE_SHA has
integration#9 MED ruling RR-0741
integration#10 MED folded The Suite Size badge
integration#11 MED folded Each arm has a lot:
integration#12 MED folded Green-stays: report-
reality-check#1 HIGH folded the 11 m of the desi
reality-check#2 HIGH ruling RR-0799
reality-check#3 HIGH folded The Option 3 and 4 t
reality-check#4 MED folded may hold values on d
reality-check#5 MED folded minus units_flat, st
reality-check#6 MED folded Every sheet row name
reality-check#7 MED folded A0175 suite house is
regression#1 HIGH folded except exactly units
regression#2 HIGH folded a planted stale fill
regression#3 HIGH folded o8 fills are named r
regression#4 MED folded o4 takes the o2 fram
regression#5 MED folded 19 plus seven pitche
regression#6 MED ruling RR-0794
regression#7 MED ruling RR-0656
regression#8 MED folded o4 stays not_evaluat
regression#9 MED folded A digest test of sec

## Implementation Notes
DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0690 decision 8, RR-0693): open item carried from retired task-131: whether the houseplex See-details unit-count rows B9.9 and B9.10 show (stored rows hold uncapped counts beside Houseplex 4 Units); needs the operator's ruling before this card builds those rows.

DATED NOTE 2026-12-02 (board record by the orchestrator): the open item carried from task-131 is RULED. RR-0697, operator, verbatim: '8. a 10 a': item 10 (a) = GAP-Q5 option (a) (~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md:62): hold B9.8 Roof, B9.9 and B9.10 out of the report for now; units_flat, units_pitched_a and units_pitched_b stay stored, marked payload_only. This card builds that.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Options 3 and 4 on the report page. Joined into it: task-133, task-210, task-211 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md CARD 5, from line 336 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

Dated note 2026-12-04 (orchestrator; card context, RR-0803, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225, operator, verbatim: "size yes - make sure the card has teh right labels and context and goes directly after the firs tin priority and make sure it has the right lane").
- What this card is now: Options 3 and 4 on the report page, the houseplex and the house with a secondary suite, built from the approved report draft v3 (RR-0794; ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html). The title above is the 19 November import title and is stale: no row-presentation lists are built (FE-30 part 2). It is not renamed because the Files line names this file.
- Joined into it: task-133, task-210, task-211 (RR-0744, RR-0544).
- Lane: mcreport132 (label LANE-REPORT). Queue row MF-119.
- Order: third in the report lane (ordinal 1010), directly after task-503 (1005); task-485 (1000, pictures) waits on the operator's picture angles (RR-0784).
- Launches after task-508, task-130 and task-499 fold (dependencies set). Its fold waits for the dev pass GO-2 (RR-0786 d).
- Size (RR-0803): one card, stop 250,000 characters, output review in up to four parts at the commit lines.
- Rulings that shape it: RR-0802 Option 3's name is "Houseplex (up to 4 Units)"; RR-0793 the inner Other roof form block is later work; RR-0799 the report value ladder (the roof pairing table is by-law catalogue data, carried by a line on task-130); RR-0800 the units switch is later (card 75); RR-0656 item 2 costs read Not yet available; RR-0741 a for lots whose ridge runs the other way.
- Plan state: v2 on the card, v3 amendment in hand; a fresh review round follows before launch. The OPT label is set only after the plan review passes (RR-0695).

Dated note 2026-12-04 (M-246, prior text kept; RR-0794 · task-132 · Backlog; operator, verbatim: "obviously the current one")

Dated note 2026-12-04 (M-246, prior text kept; RR-0799 · task-132 · Backlog; operator, verbatim: "yes add now")

Dated note 2026-12-04 (M-246, prior text kept; RR-0803 · task-132 · Backlog; operator, verbatim: "size yes")

Dated note 2026-12-03 (M-246, prior text kept; RR-0741 · task-132 · Backlog; operator, verbatim: "a now and c later")

Dated note 2026-12-01 (M-246, prior text kept; RR-0656 · task-132 · Backlog; operator, verbatim: "1. yes 2. yes 3. yes")

Binding notes from the plan grounder's round 1 re-read (Gauge-Rule-T2, RE-READ: PASS at board 68a728071, 2026-12-04):
1. C1b adds "evaluated" to the closed pending enum at scripts/surfaces/_schema/report-page.schema.json:43 with the two-way pin (report-page.logic.test.ts). The enum stays closed (card :412-416).
2. The three digit-lock entries for "Houseplex (up to 4 Units)" (title, flat, pitched; count 1; kind ruled_name; dated note citing RR-0802) go in admin-report-preview-live.logic.test.ts:217-262, and report-shell-fields.logic.test.ts:80-82 is re-pinned (card :650, RR-0802).
3. The pairing is read from fitted_family.headline_pairing, landed by task-130 (task-130 card :60, :215, :220). If task-130 has not folded before GO-2, STOP (task-143 card:96, steps 5 and 8; card :190).
4. RECORD_FIELDS is pinned by name: 19 + 7 pitched + 2 suite - units_flat - storeys_max - houseplex_bedrooms = 25 in either fold order with task-503 (card :726; task-503 card:47).
5. The landing sample keeps its own "Houseplex (4 Units)" (RR-0777 c). Pin that the o3 title fill does not blank the roof word across the three title parts (web_landing.sample.json:129; web-landing.logic.test.ts:382).
6. o4 takes the o2 frame without nbr.pointer or an ad section, and keeps bigger.answer Not yet available (RR-0762 D2). Assert the absent parts (card :746).
7. B9.8 to B9.10, Basement, Bedrooms and the unit-size basis row come off o3 on RR-0794 (B-current.html:1877). The Spec 126 note records each figure the page stops showing (card :749).
8. Pin the three catalogue-field exceptions together: units_flat, units_pitched_a and units_pitched_b read payload_only (report-generator-fields.logic.test.ts:203, both directions), and the Spec 126 note records RR-0697 10 a as the dated exception to fe.30 (card :486).
9. Lengths are pinned to the len_ft_m_paren formatter strings (36.1 ft (11.00 m), 55.8 ft (17.00 m)), not the design's metric-only 11 m (format.ts:15-19).
10. The fold grounder re-executes every claim and writes its PASS line into the fold record and the C3 close; no fold without it (card :709).
11. The dev design-fit check needs suite_interior_sqm or suite_interior_pitched_sqm non-null on at least one real dev lot with the share cell, else STOP (card :710).
12. The size stop is 250,000 characters, up to four parts at the commit lines (RR-0803, MD:4225).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#3/3.4
- ~/Buildo-scratch/lanes-20261117/inc-plan/3/BUILD-PASS.md#L18 sha256=003f7d8481b9
- ~/Buildo-scratch/lanes-20261117/inc-plan/4/BUILD-PASS.md#L3 sha256=a36cbfb8193c
- docs/specs/02-web-admin/126_maxbld_surface_standard.md#L1132 sha256=729b8cb0b3b2
- ~/Buildo-scratch/mcfrontend/MF-37/plan.md#L41 sha256=825473d678fd
- ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L778 sha256=e09288bebc74
- ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md#L9 sha256=7322be02ce86
- docs/reports/reviews/task-132/GROUNDER-PLAN.md
- docs/reports/reviews/task-132/TRIAGE-PLAN.md
- docs/reports/reviews/task-132/seat-integration-1.md
- docs/reports/reviews/task-132/seat-reality-check-1.md
- docs/reports/reviews/task-132/seat-regression-1.md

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
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names — "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4068)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0803 task-132 size — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)
- RR-0741 ridge the other way — "a now and c later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3841)
- RR-0656 costs read Not yet available — "1. yes 2. yes 3. yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3352)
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
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names (names RR-0777) — "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4068)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0794 the approved report design is draft v3 (names task-132, RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0799 the report value ladder (names task-132, RR-0799) — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0803 task-132 size (names task-132, RR-0803) — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)
- RR-0741 ridge the other way (names task-132, RR-0741) — "a now and c later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3841)
- RR-0656 costs read Not yet available (names task-132, RR-0656) — "1. yes 2. yes 3. yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3352)

## Prior reviews and lane reports
### task-132 (this task)
- docs/reports/reviews/task-132/FINDINGS-PLAN.md
- docs/reports/reviews/task-132/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-132/GROUNDER-PLAN.md
- docs/reports/reviews/task-132/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-132/TRIAGE-PLAN.md
- docs/reports/reviews/task-132/seat-integration-1.md
- docs/reports/reviews/task-132/seat-reality-check-1.md
- docs/reports/reviews/task-132/seat-regression-1.md
### task-122 (dependency)
- docs/reports/lanes/2026-11-19/BL-MB94C/REPORT.md (lane report naming task-122)
- docs/reports/lanes/2026-11-19/BL-T122/REPORT.md (lane report naming task-122)
### task-508 (dependency)
- docs/reports/reviews/task-508/FINDINGS-PLAN.md
- docs/reports/reviews/task-508/FOLD-CHECK.md
- docs/reports/reviews/task-508/GROUNDER-PLAN.md
- docs/reports/reviews/task-508/TRIAGE-PLAN.md
- docs/reports/reviews/task-508/seat-integration-1.md
- docs/reports/reviews/task-508/seat-reality-check-1.md
- docs/reports/reviews/task-508/seat-regression-1.md
### task-130 (dependency)
- docs/reports/reviews/task-130/FINDINGS-PLAN.md
- docs/reports/reviews/task-130/FOLD-CHECK.md
- docs/reports/reviews/task-130/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-130/GROUNDER-PLAN.md
- docs/reports/reviews/task-130/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-130/TRIAGE-PLAN.md
- docs/reports/reviews/task-130/seat-integration-1.md
- docs/reports/reviews/task-130/seat-reality-check-1.md
- docs/reports/reviews/task-130/seat-regression-1.md
### task-499 (dependency)
- docs/reports/reviews/task-499/FINDINGS-PLAN.md
- docs/reports/reviews/task-499/FOLD-CHECK.md
- docs/reports/reviews/task-499/GROUNDER-PLAN.md
- docs/reports/reviews/task-499/TRIAGE-PLAN.md
- docs/reports/reviews/task-499/seat-integration-1.md
- docs/reports/reviews/task-499/seat-reality-check-1.md
- docs/reports/reviews/task-499/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)

## Dependencies
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
- task-508 McEngine: houseplex with fewer than 2 units is not buildable, the floor on the headline floor area behind its own switch, with the stored minimum houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763) · status: RUNNING
  final summary: (none yet)
- task-130 3.1 Houseplex with fewer than 2 units: catalogue row change behind its own switch sets... · status: LATER
  final summary: (none yet)
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: RUNNING
  final summary: (none yet)
