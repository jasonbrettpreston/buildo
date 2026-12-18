# Review context for task-132 (3.4) written 2026-12-18 by backlog-brief.mjs (round 6)

## Task
task-132 Options 3 and 4 on the report page: the houseplex and the house with a secondary suite, built from the approved draft v3 (joined: task-133, task-210, task-211)
status: LATER · milestone: m-4 · assignee: @lane · labels: 3, plan:3.4, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, comp:STO, R05, LANE-REPORT, McFrontend, COST, PLAN-NEEDS-REFRESH

## Description
task-132: Options 3 and 4 on the report page, built from the approved report mock, draft v4 candidate 5 (RR-1070; earlier source draft v3, RR-0794; joined: task-133, task-210, task-211; RR-0744)

Design source. The approved report mock is draft v4 candidate 5 of 2026-12-08: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (RR-1070 "1 yes - only teh most recent approved."; RR-1068). Draft v3 of 2026-11-30 (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html, RR-0794) is the earlier edition and is cited only where candidate 5 draws the same thing. Where a later ruling differs from candidate 5, the ruling wins, and each case is named below.

What it brings, in plain words:
- Option 3 (Houseplex) and Option 4 (House + Secondary Suite) get the full option body candidate 5 draws (c5:1212-1270 and :1273-1325):
  - the From above and From the side views, with the From the side picture labels as Options 1 and 2 draw them (task-525);
  - the By-law specifications tiles with See details;
  - the size sheet (c5:1881-1895 and :1916-1930), with its lot rows, notes and By-laws that apply list;
  - the cost frame. Cost words come from the cost card (RR-0656 item 2).
- The main card shows the roof form that builds more on this lot. The engine already stores that winner, per lot, as the headline word on the gfa_max_m2 row (scripts/analysis/bylaw/evaluate-l3.mjs:188). The page reads that word at read time (RR-0627; RR-0661 item 5 is the precedent; RR-0799 ladder step 2).
  - The catalogue key fitted_family.headline_pairing (scripts/seeds/bylaw/layer3-catalogue.json:236, landed by task-130 under RR-0804) decides three things: which fitted set every figure reads, which roof form the title names, and when the fitted figures read the pending available text (pitched B headline, RR-0741 (a)).
- Titles in the report carry the roof form (RR-1170 (1a)), after the operator's chosen names (RR-1181, RR-1107):
  - "Houseplex · 2–4 Units · Pitched Roof" or "Houseplex · 2–4 Units · Flat Roof";
  - "House + Secondary Suite · Pitched Roof" or "House + Secondary Suite · Flat Roof".
  - With no stored word, the plain name shows. Option 3's plain name option.o3.title becomes "Houseplex · 2–4 Units" on this card (RR-1192 item 1; frozen wording input ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json). Option 4's plain name option.o4.title "House + Secondary Suite" came with Card A (task-551).
  - The loader copy build.option.houseplex_4.title (F02 mobile_parcel_detail.content.json) moves with the Option 3 name, because BC5 holds them equal. The Tracked Lots name tracked.option_name_o3 stays "Houseplex ({n} Units)": no ruling words it.
  - The top bubble shows no roof word (RR-1174 (4)); that bubble is not this card's.
- From the side shows one total storeys count, Height and "Main wall height" (RR-0632). "Storeys below the main walls" is a sheet row only.
- Option 3's per-unit tile reads "Av. size per unit" with the sub "(incl. basement)" (c5:1236). The sheet row reads "Av. size per unit (incl. basement)".
- Option 4 gets the Suite Size (up to) box (c5:1297):
  - a box like the others, with See details opening the size sheet (RR-0632);
  - no picture (RR-0624);
  - it reads the roof-matched suite row from task-130.
- The houseplex rows Roof (B9.8), Units with a flat roof (B9.9) and Units with a pitched roof (B9.10) come off the page (RR-0697 10 a); their three stored rows stay stored and are marked payload_only. B9.6 Basement and B9.7 Bedrooms come off too (candidate 5 draws neither).
- RR-1185: the size sheet does not show the "4 units share 4,680 sq ft" total (c5:1890). It keeps the words as the existing row "Size per unit includes: the basement, not shared stairs and halls" (page-text.json:96-97).
- The cost badge, the tile per-sq-ft row and the cost Confidence row come off Options 1, 2 and 3 (RR-0997 one cost form; RR-1016 "task-132 alone removes the cost badge, per sq ft row and Confidence row on Options 1 to 3").
- The title flags (title_flat_<o>, title_pitched_<o>, title_plain_<o>) are response flags. A later card's server count of drawn roof forms reads them (RR-1185, "the server counts what is really drawn"). This card does not build the count.
- Pictures: the producer gives the picture choice its roof form and the storeys of the shown arm (src/lib/report-projection/pictures.ts:20, :65, :82-84 name task-132 as the card that binds them).
- The measured checks C-3 (Option 3) and C-4 (Option 4) are tests: every designed number on the two options is bound, served and populated (MD:641 design-fit).

What a person sees once it lands. Example: lot 173273 (A0175). Its houseplex and suite headlines are both pitched_a (src/tests/fixtures/layer3/increment-5/fitted-alone.json:211, :226). The figures are the report formatter's strings (src/lib/report-projection/format.ts, RR-0706), not the design's samples.
- Option 3 title: Houseplex · 2–4 Units · Pitched Roof. The summary list follows the title. The real unit count shows in the sheet's Units row.
- Option 3 tiles:
  - the size tile (label tile.size.label) 4,137 sq ft;
  - the cost tile (label tile.cost.label) with the pending available text;
  - Av. size per unit (incl. basement), from unit_area_m2.
- Option 3 From above:
  - Footprint 1,063 sq ft · 99 m²;
  - Depth 55.8 ft (17.00 m);
  - Width 19.1 ft (5.81 m);
  - Front 14.3 ft (4.37 m);
  - Sides, from bylaw_side_setback_m (task-520 form);
  - Rear 40.0 ft (12.20 m).
- Option 3 From the side: Storeys 4, Height 36.1 ft (11.00 m), Main wall height 27.9 ft (8.50 m).
- Option 3 size sheet (c5:1881-1895):
  - Heritage, Ravine protection area, Corner lot;
  - Max build size 4,137 sq ft (384 m²);
  - Units;
  - Av. size per unit (incl. basement), and the basis row;
  - Storeys 4;
  - Storeys below the main walls 3;
  - Height 36.1 ft (11.00 m);
  - Footprint 1,063 sq ft (99 m²);
  - Buildable width 19.1 ft (5.81 m);
  - Building depth 55.8 ft (17.00 m);
  - Front yard 14.3 ft (4.37 m) (estimated);
  - the notes (front yard, simple box, storeys, exception);
  - the By-laws that apply list.
- Option 4: the same views from the suite house's fitted set, plus:
  - the size and cost tiles and Suite Size (up to) with See details;
  - sheet rows Max build size, Storeys, Storeys below the main walls, Height, Footprint, Buildable width, Building depth, Front yard with "(estimated)", and Homes (c5:1922), with the notes and the By-laws that apply list.
- Both options: the How? button beside Can you build bigger? (c5:1251, :1312). Its steps are not built here (see Not on this card).
- Still the pending available text (page-text.json pending.available):
  - cost on both options (RR-0656 item 2);
  - Can you build bigger? on Option 4 (RR-0762 D2). On Option 3 it reads the pending estimated text (page-text.json pending.estimated);
  - every roof-paired fitted figure on a lot whose headline is the pitched B roof (RR-0741 (a)) or whose headline word is missing. The two base rows, Width and Front (front_rear_wall_width_m, front_setback_used_m), show on every arm.
  - The words of pending.available, pending.estimated, tile.size.label and tile.cost.label belong to the new wording card of RR-1192 item 1, which sets "Not yet evaluated" (delivering the RR-1023 note), "Max build size" and "Total build cost". This card binds the keys only, so its texts follow whichever card folds first.
- The dash ("—"): a fitted or suite figure not stored on dev shows the dash (the built null rule, RR-0730 Q3).
- Layout: Option 4's three boxes sit in the existing two-column grid; the suite box takes the left half of the second row. Option 3's per-unit tile stays full width with no button.

Scope: the plan field holds the work per file (producer, pictures, page builder, page table, renderers, generator inputs, the Option 3 name, tests, regenerations, the Spec 126 dated note, the MF-119 queue row at close). The pending kind "evaluated" and the page-schema enum change of the earlier scope are dropped: the new wording card sets the words.

Not on this card (each with its home):
- The inner "Other roof form" block of Options 3 and 4 (c5:1238, :1299; and Option 8 :1549): RR-0793 rules it later work; ROOF is owed to task-277 (RR-0631).
- The size-sheet Confidence row: RR-1001 item 3 removes it (NO TASK).
- The Options 1 and 2 wording rows (the Building bigger title, the How? steps and the size-sheet note 1 on Options 1 and 2; RR-1007 item 1, RR-1016 as RR-1192 item 3 names them): a later card, no id yet (RR-1192 item 3). RR-1185 drops the floor-area sentence that note 1 names.
- The six wordings the light path refused (tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated, checked.open), with the Spec 135 FE-39 and FE-06 records and the docs/reference page: the new regular-path card of RR-1192 item 1, task-552 (MF-139). It also carries RR-1018 item 10 and the RR-1023 note.
- RR-1016's footer Sources sentence (RR-1001 item 6) and RR-1018 items 2, 5 and 6 (the legal line above Lot details, the legal sentence repeated in the footer, "Report" in the title in amber): owed to the same later card as the Options 1 and 2 wording rows. This is the orchestrator's recommended default, not a ruling (RR-1192 item 3 names only Options 1 and 2), pending the operator. A no puts them back on this card as one more commit, about 39,000 to 54,000 characters of review.
- The Building bigger title and the How? steps on Options 3 and 4 (RR-1007 item 1; wording open item 19, lawyer check owed): owed to the same later card. This is the orchestrator's recommended default, not a ruling, pending the operator. A no leaves them owed under task-132, unbuilt, because no ruled wording exists.
- Ad D2 after Option 3: no live card (task-216 carries the label dead); re-tagged NO TASK.
- Costs and the suite house cost line: task-277 and task-214 (RR-0656 item 2).
- Gain (INV-4 to INV-6): candidate 5 draws no gain, so there is no page work.
- Any engine row, migration, step file, descriptor, compute module or by-law catalogue change.
- The dev recompute: task-496, GO-2.
- The row-presentation.json headline lists: none are added (Spec 135 FE-30 part 2; ad-targeting-keys.logic.test.ts:48).
- The landing sample keeps its own names, "Houseplex (4 Units)" included (RR-0777 c, "c) no: the landing sample keeps its own names.").
- task-127 and task-76 carry the label dead; the notes, lot rows and B9.22 they held are built here (task-520 re-tag, task-535).

Dependencies:
- Card A (task-551) folded at f0720eb4f; this card is written over its words.
- task-122, task-508, task-130, task-499, task-503, task-345 and task-520 are BUILT. GO-2 (task-143) is DONE.
- This card and the new wording card of RR-1192 item 1 run one at a time, never side by side: they share page-text, presentation, the goldens and report-shell-fields. The order is being ruled; the planner recommends this card first.
- No capture: the card touches none of the four fingerprinted files.

Files: backlog/tasks/task-132 - 3.4-Houseplex-detached_houseplex_2_4-ordered-headline-list-in-row-presentation.json-....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-119-1.json, docs/reports/panels/MF-119.json, .cursor/MCFRONTEND-QUEUE.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/report-roof-pair.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/report-generator-fields.logic.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
(MF-119 is the queue row at .cursor/MCFRONTEND-QUEUE.md:492, head 5d9c6230a. ~/Buildo-scratch/ids/MF-119/ is empty: the orchestrator writes its owner file, naming the lane mcreport132 or, as its first task id, task-132, and claims the prereg round (the next after round-277) before the plan-prep commit.)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-1070 (:5724): "1 yes - only teh most recent approved." (candidate 5 is the approved report; supersedes RR-0794's draft v3 as the design source).
- RR-1068 (:5712): "... ensure the most recent addition of the mock report is followed (do not I repeat do not use an ealier addition)".
- RR-1181 (:6408): "I like the Mock wording for the examples above" (the mock's names; supersedes RR-0801 and RR-0802 for Option 3's name).
- RR-1107 (:6016): "Option3 Houseplex (2-4 Units)".
- RR-1170 (:6353): "(1a) The option Title  in the report needs to include the roof option choosen".
- RR-1174 (:6373): "(4) Roof In title - for top bubble - dropped".
- RR-1185 (:6428; Ruled): "Yes: the three lines of the approved report (RR-0794) are trimmed as recommended." (the 4,680 total dropped, words kept); and "the server counts what is really drawn".
- RR-1188 (:6443): "Let's run New Card A and Task 132 - ensure they are updated with the report if that is revelent. Ensure you follow protocol McLane and avoid all teh issues you have had closing."
- RR-1189 (:6448): "Darft A card should follow the light path and 132 the updated process."
- RR-1190 (:6453): "Hopefully TASK 132 will be much faster than previous tasks".
- RR-1192 (:6463): "1 yes 2 yes 3 yes" (1: a new regular-path card for the six wordings, the Option 3 name stays here; 2: the review size stop for this card is 320,000 characters in up to four parts, replacing RR-0803's 250,000; 3: the Options 1 and 2 wording rows move to a later card).
- RR-1016 (:5398; Ruled): "task-132 alone removes the cost badge, per sq ft row and Confidence row on Options 1 to 3".
- RR-1007 (:5346; Ruled): "1. the Options 1 to 4 wording rows go to task-132" (Options 1 and 2 moved by RR-1192 item 3).
- RR-0997 (:5287): one cost form (no cost badge, no tile per-sq-ft row, no cost Confidence row).
- RR-1001 (:5311): "3. yes" (the size-sheet Confidence row is removed) and "6. footer is a must" (the footer Sources sentence).
- RR-1018 (:5411): "When you say not in this card you ned to find an existing card and add".
- RR-1023 (:5440): "TASK-124 - CLOSE it" (its Options 1 to 3 Can you build bigger words joined here; carried by the new wording card of RR-1192 item 1).
- RR-0968 (:5115): "we do have the option of expanding the size first".
- RR-0777 (:4068): "c) no: the landing sample keeps its own names."
- RR-0794 (:4170-4171): "Oh could you use the wrong draft - obviously the current one - which we worked on and perfected - what a mistake if this is true - it also has all the fields" (draft v3, now the earlier edition by RR-1070).
- RR-0793 (:4164-4165): "... This is less of a priority because we just need the main report to work - this is later work - if it going to take time?" (inner roof block held out).
- RR-0627 (:3212-3213): "go with what the engine does today" (the engine's winning form leads and is named in the title; RR-0626 item 2, Option 4 too, stands).
- RR-0632 (:3234-3235): "... just state the total nbr of stories and it should match the main image ... the suite size box now connects with the MAx Build size box - standard seperation and the - layout within the suite size box is not consisten with max build size and other boxes ...".
- RR-0624 Option 4 (2), as recorded at pub-v3/CHANGES.json:428-429: "the secondary suite illustration - looks bad - let's remove the illustration".
- RR-0663 (:3387-3389): "Absolutely  - approved Recommendation: the fitted house ..." (the size sheet reads the fitted house).
- RR-0706 (:3638-3639): "They all get the same treatment even the About the Lot" (every length feet first, metres in brackets).
- RR-0656 (:3351-3352): "1. yes 2. yes ..." (item 2: costs read not yet available).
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
- RR-0799 (:4200-4201): "yes add now" (the report-value ladder, task-509 card:435-440; step 3: the rule behind a read-time choice is data in the by-law catalogue).
- RR-0800 (:4206-4207): "... this is a feature which we can build later ..." (the units switch is later work on card 75; both units until then).
- RR-0801 (:4212-4213): "The name for Houseplex (4 Units) should be Houseplex (up to 4 Units) or (2 to 4 Units) ..." (superseded for the name by RR-1181 and RR-1107).
- RR-0802 (:4218-4219): "Let's do this  recommend "up to 4 Units". ..." (superseded for the name by RR-1181 and RR-1107).
- RR-0803 (:4224-4225): "size yes ..." (its 250,000 stop is superseded for this card by RR-1192 item 2).
- RR-0804 (:4230-4231): "... pairing yes ..." (the roof pairing table is stored as by-law catalogue data on task-130, before the dev pass).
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
PLAN-132-v7B
task-132 (joined: task-133, task-210, task-211). Options 3 and 4 on the report page, built to the approved report mock, draft v4 candidate 5 (RR-1070). Card A (task-551, close 0925af1f6, fold f0720eb4f) has folded with seven names and the lot heading.

It covers:
- the roof-matched fitted figures, read from the stored headline word through the catalogue pairing key task-130 landed;
- the roof word in the report title;
- the Option 3 name "Houseplex · 2–4 Units" and its loader copy (RR-1181, RR-1107, RR-1192 item 1);
- the roof form and storeys for the picture choice;
- the full Option 4 frame with the Suite Size box;
- the Options 1 to 3 cost-form removals (RR-0997, RR-1016);
- the o3 and o4 gap tags;
- the measured checks C-3 and C-4.

v7B is v7 re-read at 5d9c6230a. Of the files this plan changes, only report-page.logic.test.ts, report-shell-fields.logic.test.ts and .cursor/MCFRONTEND-QUEUE.md moved since v6's head c49acdf8d. It takes in RR-1189, RR-1190 and RR-1192, and the orchestrator's recommended default on points A and B (section 9), pending the operator.

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

Changes from v6 (every one):
- a. Card A has folded. It delivered only option.o1, o2, o4, o5, o6, o7 and o8 titles, their F02 build.option copies and F17 tracked names, and lot.h "Lot details". v6 section 1's ownership list is replaced by section 0.
- b. Option 3's name is now this card's: page-text option.o3.title, F02 build.option.houseplex_4.title, the regenerated phone slice, three digit-lock entries, and re-pins in report-shell-fields and report-page.logic (sections 2.9 and 4).
- c. tracked.option_name_o3 ("Houseplex ({n} Units)") stays. Neither the frozen v19 file nor the v20 file lists any tracked key, and RR-1181 rules only the examples in its table. So F17 and the tracked goldens are not on the Files line.
- d. The six wordings go to the new regular-path card of RR-1192 item 1, not to Card A: tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated, checked.open. So do the RR-1023 and RR-1018 item 10 notes. Every task-132 test reads those texts by key.
- e. The size stop is 320,000 in up to four parts (RR-1192 item 2). Re-estimated in section 8.
- f. The Options 1 and 2 wording rows are moved (RR-1192 item 3) and re-tagged in the NO TASK form. RR-1016's cost removals on Options 1 to 3 stay here and are counted.
- g. RR-1016's footer Sources sentence and RR-1018 items 2, 5 and 6 are not built here. They are owed to the later card of the Options 1 and 2 wording rows: the orchestrator's recommended default, pending the operator (section 9).
- h. The Building bigger title and How? steps of Options 3 and 4: the same default, pending the operator (section 9).
- i. The dated notes go in Spec 126. The one-line $comment fields of report-page.json and page-text.json are not edited by default (open for the grounder 1).
- j. Pins added: TG4 owed by section (report-page.logic.test.ts:292, :295), Card A's Option 3 pin (:1429-1431), report-shell-fields (:83-86), PINNED_RETIRE 12 to 6 (C1a) to 0 (C1b), and the digit-lock list (c).
- k. Moved cites: test (h) is now :1670-1677; DIGIT_TEXTS is :230-254 with its test (c) at :287-291; the MF-119 row is MCFRONTEND-QUEUE.md:492.
- l. The close records are in the closing commit after the review inputs. They are not counted in the review size.

0. Head, lanes, order
- Head: 5d9c6230a (wf2/board). Every cite below was re-read at this head.
- Trap 4: no live lane changes a file this plan cites. Of the worktree branches, only wf2/mcdb496 is ahead of the board (1 commit), and it touches none of these files. task-374 (RUNNING, no worktree): its card names src/components/report/ReportPage.tsx as its one changed file (task-374 card :52, the footer link, already in this tree at ReportPage.tsx:14 and :647); the lane re-reads the tile row at launch.
- Card A's texts at HEAD:
  - page-text.json :175 "Detached House · Pitched Roof", :178 "Detached House · Flat Roof", :184 "House + Secondary Suite", :187 "Garden Suite + House", :190 "Laneway Suite + House", :193 "Addition Back", :196 "Houseplex · 6 Units", :104 "Lot details";
  - :181 option.o3.title still reads "Houseplex".
- Who owns what:
  - task-132 owns these page-text keys: :181 option.o3.title, :93 tile.unit.label, :95 row.unit_size, and the new keys tile.unit.sub, option.o3.title_flat, option.o3.title_pitched, option.o4.title_flat, option.o4.title_pitched, tile.suite.label and tile.suite.sub. It also owns F02 :47 build.option.houseplex_4.title.
  - :96 and :97 stay (RR-1185). :98-:102 stay unused.
  - The new wording card (RR-1192 item 1, task-552, MF-139) owns :6 tile.size.label, :8 tile.cost.label, :172 pending.available, :139 pending.estimated, :143 summary.not_evaluated and checked-text.json checked.open, with the Spec 135 FE-39 and FE-06 records and the docs/reference page it regenerates. task-132 edits none of these.
  - Both cards change page-text.json, report-presentation.json, the decl, the page and report goldens, the landing sample fingerprint, docs/reference/maxbld-report-v2-schema.md and report-shell-fields.logic.test.ts. They run one at a time, never side by side.
- Order: the planner recommends task-132 first.
  - Why: task-132 has the go (RR-1188) and a plan; it types none of the six texts, and its tests read them by key from report-presentation.json `page`.
  - The new card's drafter recommends the new card first. A grounder is ruling. This plan holds in either order except the lines below.
  - Lines that depend on the order (D1 to D6):
    - D1. This Order bullet.
    - D2. §3, last bullet: the texts a roof_none part and the o3 bigger answer show at build time. Task-132 first: "Not yet available" (page-text.json:172) and "not yet estimated" (:139). New card first: the new card's words. The keys read are the same either way.
    - D3. §2.4 o4 tiles: the size and cost tile labels shown at build time. Task-132 first: "Max Build Size" (:6) and "Cost to Build" (:8). New card first: its words. The parts bind the same content keys either way.
    - D4. Known trap 13's line, which names today's text of pending.available.
    - D5. Trap 4's line and every cite in §4 into src/tests/surfaces/report-page.logic.test.ts (:393, :1366-1368, :1429-1431, :1670-1677 and any line after an insertion), src/tests/surfaces/report-shell-fields.logic.test.ts:83-86, the goldens and the landing fingerprint. If the new card folds first, these are re-read at its fold head before launch, and moved cites are re-pointed by dated note (trap 4). If task-132 goes first, they stand.
    - D6. §8's parts. If the new card folds first, report-shell-fields and page-text diffs start from its text; the size moves by under 1k either way.
  - Not order-dependent: no task-132 test or part types any of the six texts, and RR-1018 item 10 and the RR-1023 note are off task-132 in both orders (RR-1192 item 1).
- Dependencies task-122, 508, 130, 499, 503, 345, 520 and 551 are BUILT. GO-2 (task-143) is DONE. The pairing key is at scripts/seeds/bylaw/layer3-catalogue.json:236.
- Capture: none owed. The card stages none of the four fingerprinted files and no seed.

1. Rules and design, quoted first (DoD #1)
- Spec 137 §7.1 (137_mcqueue.md:209):
  - the Files line is written once;
  - review range about 80,000 characters of diff per part, a size ruling once per card. For this card: RR-1192 item 2, 320,000 in up to four parts;
  - a gap becomes a line on an existing card.
- Spec 137 §7.2 (:214): the station suite passes on the last work commit before the review inputs.
- Spec 137 §7.4: the fold regenerates. §7.6: traps. §7.7: refresh.
- RR-1189: task-132 follows the updated (regular) process. RR-1190: plan-stage reviewers; the output review stays in the single form.
- Spec 136: fe.05 (:46), fe.06 (:49), fe.24 (:103), fe.41 (:154), fe.44 (:163), fe.53 (:190), fe.56 (:199).
- Spec 08 §11.3: every lock is proven both ways.
- Ladder: RR-0799 steps 2 and 3; RR-0804; RR-0746.
- Design: candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html.
  - Option 3: title :1212; From above :1226; From the side :1227; tiles :1234-1236; bigger :1251-1252; size sheet :1881-1895.
  - Option 4: title :1273; faces :1287-1288; tiles :1295-1297; bigger :1312-1313; size sheet :1916-1930.
  - Inner Other roof form block, not built (RR-0793): :1238, :1299, :1549.
- Frozen wording input for the Option 3 name: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json (sha256 f8c0767e9e5e9e2a…, 20 keys, the file Card A's page-text note cites).
  - option.o3.title: "Houseplex" becomes "Houseplex · 2–4 Units" (:544).
  - build.option.houseplex_4.title: the same text, the "loader copy of option.o3.title".
  - The v20 file gives the same o3 text, and row.unit_size "Av. size per unit (incl. basement)", which this card uses.
- Later rulings that override c5:
  - RR-1181 and RR-1107 (names);
  - RR-1185 (the 4,680 total dropped, words kept);
  - RR-0656 item 2, RR-0997 and RR-1016 (one cost form on Options 1 to 3);
  - RR-1001 item 3 (no size-sheet Confidence row);
  - RR-0706 (feet first);
  - RR-0663 (the sheet reads the fitted house);
  - RR-0741 (a) (pitched B shows no fitted figures);
  - RR-0762 D2 (the Option 4 bigger answer is the pending available text);
  - RR-0793 (inner block later);
  - RR-0800 (units switch later).

2. What is built, per file

2.1 Producer, src/lib/report-projection/project.ts (C1a)
- New pure export roofFlags(rows, pairing):
  - for o3 (detached_houseplex) and o4 (house_with_secondary_suite), it reads the flags of the stored gfa_max_m2 row (StoredRow.flags, project.ts:50, may be null);
  - it takes the one flag that starts with headline: and strips the prefix;
  - it looks up the bare id in fitted_family.headline_pairing (layer3-catalogue.json:236), imported as project.ts:8 imports the catalogue.
- The word is headline: plus the bare id (evaluate-l3.mjs:188; labelOf :192). The reduce at :182 keeps the first candidate on a tie, so a tie reads flat (round 2 wrote "the reduce at evaluate-l3.mjs:181-182 keeps the first on a tie"; the winner expression spans :180-182).
- Table:
  - headline:gfa_flat_m2 gives fit flat, title flat;
  - headline:gfa_pitched_a_m2 gives fit pitched, title pitched;
  - headline:gfa_pitched_b_m2 gives fit none (RR-0741 (a)), title pitched;
  - no row, null flags, no word, two words, an unknown word or a below-floor houseplex gives fit none, title plain. A below-floor houseplex returns before best_of (evaluate-l3.mjs:536 area), so it has no word.
- Twelve flags, one true per arm per option: roof_flat_<o>, roof_pitched_<o>, roof_none_<o>; title_flat_<o>, title_pitched_<o>, title_plain_<o>. They join the flag block after project.ts:671.
- The title flags are response flags set at read time from the stored word and never stored. Exactly one of three is true per option. A later card's count of drawn roof forms reads them (RR-1185, "the server counts what is really drawn"); the count is not built here.
- yard_o3, yard_o4, sheet_o3, sheet_o4, reason_o3, reason_o4, exception_o3 and exception_o4 need no producer code: flagOptions reads the table's flag list (project.ts:150-155) and the loops at :661-670 set them. width_ stays o2 only.
- By-laws that apply on o3 and o4:
  - BYLAW_OPTIONS (project.ts:489-491) takes each option's roof from its binding;
  - for o3 and o4 the producer passes the title-arm roof form (flat_or_shallow_roof or pitched) to bylawRowsOf;
  - title_plain sends no list (fe.41);
  - both views carry the two classes (migrations/329_resolve_bylaws_reno_targets.sql:36, :63).
- Picture facts (project.ts:713-723):
  - storeysOf for o3 and o4 reads the shown arm's key (<o>.side.storeys on roof_flat, <o>.side.storeys_pitched on roof_pitched, null on roof_none);
  - a fourth, optional argument roofOf gives pictureFactsOf the title-arm roof form; every other option keeps roof null.
- RECORD_SHAPE_SHA (project.ts:418) moves with the bindings (C1b, C2), not with the flags.

2.2 Pictures, src/lib/report-projection/pictures.ts (C1a)
- pictureFactsOf (:60-66) takes roofOf and sets roof from it, in place of the fixed null at :65.
- mainKeyOf and sideKeyOf (:72-86) are unchanged. The four o3 and o4 side label rows exist in scripts/surfaces/_schema/report-side-labels.json. The 2026-12-08 card note's "no change to the picture code" is corrected: :65 changes.

2.3 Page builder, src/lib/surfaces/report/core.ts (C1a)
- labelOn (:722-727) picks the value part whose own when flag is on, not the first match by label name.
- Every part's key is checked (:776).
- The summary ref takes the first title part (:902-903). The one-title test (section 4) is the lock.

2.4 Page table, scripts/surfaces/_schema/report-page.json
- C1a:
  - the twelve roof and title flags and the eight sheet flags are appended to flags (:9-57);
  - RR-1016 on Options 1 and 2: the o1 parts at :1293, :1317, :1672 and the o2 parts at :2214, :2238, :2599 (cost.badge, cost.rate, the B10.5 cost row value, each "NO TASK (retire: RR-0997 ...)") are removed, with the B10.5 label part if it is left with no value.
- Paired value: three parts:
  - field X with when roof_flat_<o>, key <o>.<place>;
  - field X_pitched with when roof_pitched_<o>, key <o>.<place>_pitched;
  - pending available with when roof_none_<o>.
  - The pairs: storeys_fit, wall_storeys_fit, height_fit_m, footprint_fit_m2, depth_fit_m, rear_yard_fit_m, main_wall_height_fit_m.
  - front_rear_wall_width_m and front_setback_used_m: They show on every arm, roof_none included.
  - Sides binds bylaw_side_setback_m, keys o3.above.sides and o4.above.sides.
- From the side labels: per label (storeys, height, wall), two value parts (flat when roof_flat_<o>, pitched when roof_pitched_<o>) and one word part (when side_<o>).
- Rules as o1 and o2: area_sqft_m2_dot on the face footprint, area_sqft_m2_paren in the sheet, len_ft_m_paren on lengths, int on counts.
- o3 (C1b), from 93 parts to about 156:
  - Titles: three parts, plain first: content option.o3.title when title_plain_o3; option.o3.title_pitched when title_pitched_o3; option.o3.title_flat when title_flat_o3.
  - From above (19 parts) and From the side (side.label, nine label parts, sixteen row parts), in the o1 order.
  - Tiles:
    - unit.label is content tile.unit.label; unit.sub is content tile.unit.sub;
    - size.count is content tile.size.count; cost.sub is content tile.cost.sub;
    - cost.badge, cost.rate and cost.row B10.5 (:2904, :2930, :3211) are removed (RR-0997, RR-1016);
    - no unit.button, so the tile stays wide.
  - Size sheet, in the c5 order:
    - R+15 Heritage, Ravine protection area, Corner lot (6 parts);
    - B9.1 Max build size; B9.4 Units;
    - B9.5 row.unit_size, with the basis row kept unchanged (RR-1185);
    - B9.2 Storeys and Storeys below the main walls (pairs); the by-law Storeys (storeys_max, replaced by the fitted pair under RR-0663) goes;
    - B9.3 Height (pair); B9.11 Footprint (pair); B9.21 Buildable width; B9.17 Building depth (pair);
    - B9.14 Front yard (key o3.row.front), followed by one content part row.estimated (estimated) beside the Front yard value (role size.row.sub, when yard_o3);
    - bylaws (B9.22); size.panel.ver binds bylaw_version;
    - notes: reason when reason_o3; front_estimated, simple_box and storeys when sheet_o3; exception when exception_o3.
  - Removed: B9.6, B9.7, B9.8, B9.9 and B9.10 (10 parts, including the retire parts at :3062, :3110, :3134) and the storeys_max value. B9.8 to B9.10 go to owed (RR-0697); B9.6 and B9.7 go to owed (c5 draws neither).
  - Bigger:
    - bigger.answer stays pending estimated;
    - bigger.how (content btn.how) is added;
    - bigger.how.steps is a pending part tagged in the later-card form below (point B default).
- o4 (C2), from 30 parts to about 160:
  - titles: three parts as o3; the plain one is content option.o4.title (Card A);
  - spec_label; size.button and size.count; cost.sub and cost.button (no badge, no rate);
  - Suite Size box, 13 parts:
    - unit.badge (gfa_max_m2, rule confidence);
    - unit.label tile.suite.label; unit.sub tile.suite.sub;
    - unit.value, unit.unit and unit.m2 as triples over suite_interior_sqm / suite_interior_pitched_sqm / pending available;
    - unit.button btn.see_details;
  - From above and From the side as o3;
  - the size panel frame, notes and flags as o3; R+15; sheet rows as o3 without Units and the unit rows, plus B9.19 Homes (units_max, c5:1922); bylaws and the version line;
  - the cost panel as o2 without B10.5;
  - bigger.how, and bigger.how.steps tagged in the later-card form.
  - Not taken from o2: Coverage, FSI, Rear setback and Side setbacks rows, and an ad section.
- The size and cost tiles of o4 bind content tile.size.label and tile.cost.label. The words shown are D3.
- Owed and tags:
  - C1b and C2 remove o3 B17, B9.2, B9.11, B9.21, B9.14.1, R+15, B9.22 and o4 B17, B5, B6, B7, B9, B10, SUITE, B9.22.
  - B9.22 is built here by the task-520 split (RR-1072); RR-0797 item 3 is a Reading (a write-up, not approved work) and is not its basis.
  - ROOF (o3, o4) is re-tagged task-277 (RR-0793, RR-0631).
  - C1b re-tags the Options 1 and 2 wording rows (RR-1192 item 3): owed B13 o1 and o2 (:113, :131), the o1 and o2 B9 note-1 entries, and the o1 and o2 bigger.how.steps parts (o1 :1729-1733, o2 :2656). Each becomes "NO TASK (owed: RR-1192 item 3 moves the Options 1 and 2 wording rows to a later card, not yet opened)". RR-1185 drops the floor-area sentence that note 1 names.
  - Point B default, at C1b (o3) and C2 (o4): owed B13 o3 and o4 (:191, :257) and the o3 and o4 bigger.how.steps parts become "NO TASK (owed: the later card of the Options 1 and 2 wording rows, the orchestrator's recommended default pending the operator; open item 19 wording)".
  - Point A default, at C2: owed G2 (footer, :346-350) becomes "NO TASK (owed: the later card of the Options 1 and 2 wording rows, the orchestrator's recommended default pending the operator; RR-1001 item 6, RR-1016)". RR-1018 items 2, 5 and 6 have no owed entry today and none is added. They are recorded in the Description and the Spec 126 note.
  - D2 (o3 ad): open for the grounder 2.
  - So no task-132 tag is left after C2.
- The report-page.json $comment is not edited (open for the grounder 1). Its clause "storeys_max stays only through o3" is recorded as superseded in the Spec 126 note.

2.5 Renderers (C2)
- Web, src/components/report/ReportPage.tsx:
  - the web Tile takes an explicit panel id and route target (Tile, :137-150);
  - the o4 unit tile opens the size panel (route #o4/size in sheet mode);
  - it is not wide when unit.button exists (tile row :505-507).
- Web, src/components/report/ReportPageToggles.tsx (today :157-167):
  - openers of one panel do not close each other;
  - every opener of a panel sets aria-expanded together;
  - Hide returns focus to the opener that opened it.
- Phone, mobile/src/components/surfaces/ReportBinding.tsx:
  - the phone gets a unit opener beside opener('size') and opener('cost') (:506-529): toggle_panel panel size, testID report-<o>-unit-open, className L.pill;
  - it marks unit.button in every state (done() throws on an unplaced part, :176-183);
  - wide comes from the absence of unit.button (:529);
  - size.row.sub is already placed (:537, :553).
- The cost.badge and cost.rate placement code stays.
- Admin and PDF render through the web page targets.

2.6 Generator inputs
- page-text.json:
  - C1b: option.o3.title :181 becomes "Houseplex · 2–4 Units" (prior "Houseplex"); tile.unit.label :93 becomes "Av. size per unit" (prior "Size per Unit"); new tile.unit.sub "(incl. basement)"; row.unit_size :95 becomes "Av. size per unit (incl. basement)" (prior "Size per unit (average)"); new option.o3.title_pitched "Houseplex · 2–4 Units · Pitched Roof" and option.o3.title_flat "Houseplex · 2–4 Units · Flat Roof".
  - C2: new option.o4.title_pitched "House + Secondary Suite · Pitched Roof", option.o4.title_flat "House + Secondary Suite · Flat Roof", tile.suite.label "Suite Size" and tile.suite.sub "(up to)".
  - The en dash is U+2013 and the dot U+00B7. row.front_yard (:29), row.estimated (:30), row.buildable_width (:26) and row.main_wall (:34) exist.
  - The $comment at :2 is not edited.
- seed-report-v2.mjs (C1b): a new set CATALOGUE_PAYLOAD_ONLY = {units_flat, units_pitched_a, units_pitched_b} (RR-0697) gives render payload_only; declared above :118, which hard-codes 'rendered' (round 2 read "CATALOGUE_PAYLOAD_ONLY is declared above :114"; the line moved to :118); :147 PAYLOAD_ONLY is the proposal-leaf set.
- row-presentation.json and row-labels.json are unchanged (FE-30 part 2).

2.7 Landing sample (web_landing.sample.json)
- C1a: delete the o1 and o2 fills of the removed cost parts (unused keys throw, report-page-capture.ts:152).
- C1b:
  - a fill for every new o3 part on the pitched arm;
  - the o3 title fill stays "Houseplex (4 Units)" (:124, :1142, :5047) and replaces the one built title part whole; round 2 noted "(a fill replaces a part of any kind by role, report-page-capture.ts:75-76)", now fillOf and filled at :78-90. The landing keeps its own names by the planner's extension of RR-0777 c, pending the operator. That extension (RR-0777 c, verbatim "c) no", asked on the Option 6 landing rename), pending the operator, keeps the o3 fill.
  - delete common size.row.value#B9.6 and #B9.8 (web_landing.sample.json, the common block, by key name) and the fills of B9.7, B9.9 and B9.10;
  - common unit.sub (web_landing.sample.json, the common block, by key name) becomes (incl. basement);
  - o8 (from o3) takes the same removals row by row.
- C2: o4 gets its own unit.sub "(up to)" and its own fills, or keeps from:o1 (the lane pins the form the capture accepts).
- The response_fixture hand step sets exactly one title flag true per option (title_pitched).

2.8 Spec 126 (C2): one dated note (M-246, prior text kept). It records:
- RR-1070;
- the roof flags through the catalogue key (RR-0627, RR-0741 (a), RR-0746, RR-0799, RR-0804);
- the Option 3 name from the frozen v19 file (RR-1181, RR-1107, RR-1192 item 1), with each prior text of 2.6 and F02 :47;
- RR-1170 (1a) and RR-1174 (4);
- the Suite Size box (RR-0632, RR-0624);
- RR-0697 10 a as the dated exception to fe.30;
- RR-1185;
- the Options 1 to 3 cost-form removals (RR-0997, RR-1016);
- the RR-1192 item 3 re-tags;
- points A and B as owed to the later card (the orchestrator's recommended default, pending the operator), naming RR-1018 items 2, 5 and 6, which have no owed entry;
- the report-page.json $comment clause "storeys_max stays only through o3", superseded;
- each figure the page stops showing (storeys_max, units_flat, Bedrooms, the Basement row);
- the o2-frame parts kept on purpose: Knowingly kept from the o2 frame, not drawn in draft v3: the confidence badge (fe.06), the m2 subline (RR-0706, RR-0800), the cost sub, the lot notes and the Most space tag; the cost badge and rate are removed (RR-0997, RR-1016).

2.9 The Option 3 name (C1b, one commit with the o3 titles)
- page-text.json :181 option.o3.title "Houseplex · 2–4 Units".
- F02 mobile_parcel_detail.content.json :47 build.option.houseplex_4.title "Houseplex · 2–4 Units". BC5 (build-animation-content.logic.test.ts:64-73) holds it equal to option.o3.title; BC1 lets named titles hold digits.
- node scripts/surfaces/emit-mobile-surfaces.mjs --write rewrites mobile/src/generated/surfaces/mobile_parcel_detail.json (:54 and its input_sha $comment); BC2 holds.
- F17 tracked.option_name_o3 stays (change c). No phone golden carries a build.option title.

3. Data source of every value, and when dev holds it (trap 8)
- gfa_max_m2 with its headline word, unit_count, unit_area_m2, units_max, permitted: Layer 3 rows, stored where computed. GO-2 (task-143) is DONE.
- Flat fitted rows (task-491), task-486 rows and pitched fitted rows (task-495): stored after GO-2.
- suite_interior_sqm and suite_interior_pitched_sqm (task-130): only on lots with the share cell.
- bylaw_side_setback_m and bylaw_list: the by-law results views, per lot. bylaw_version: bylaw_resolution_lots.
- R+15: parcels columns.
- Roof and title flags: read time from the stored word through the catalogue key; with no word, roof_none and title_plain.
- Sheet flags: read time, from shown_as and the sent values (project.ts:661-670).
- Names, labels and pending texts: report-presentation.json `page`, generated from page-text.json, read at page build.
- A value not stored shows the dash (states.null_value). A roof_none part shows the text pending.available holds at build time (D2).

4. Tests first (each red at its commit's parent, then green). No test here types any of the six texts of the new wording card; each reads its text by key.
- New src/tests/report-roof-pair.logic.test.ts (SPEC LINK Spec 126 11b; RR-0627, RR-0741, RR-0746). Stored rows come from makeStoredScenarioRow (src/tests/factories.ts).
  - R0 (C1a): the key exists, and its candidates equal the three best_of candidates of gfa_max_m2's live revision, read as P1 reads it (fitted-family test header :15; pairingOf :298). A planted copy with no key gives roof_none and title_plain everywhere.
  - R1 (C1a): the table rows; a stored gfa_max_m2 row with flags null gives roof_none and title_plain without throwing; a real-evaluator tie reads flat; a planted below-floor houseplex gives roof_none and title_plain; one true flag per arm. No property test: roofFlags is a lookup with no arithmetic, so standards 12.12 does not reach a lookup.
  - R2 (C1b, A0175 pitched_a, fitted-pitched.json:134-148): Storeys "4", below the walls "3", Height "36.1 ft (11.00 m)", Depth "55.8 ft (17.00 m)", Rear "40.0 ft (12.20 m)", Main wall height "27.9 ft (8.50 m)", face Footprint "1,063 sq ft · 99 m²", sheet "1,063 sq ft (99 m²)", title "Houseplex · 2–4 Units · Pitched Roof".
    - The flat-copy plant: the plant goes red only on Height, Rear, Main wall height and wall storeys.
    - A planted lot whose sets differ makes Storeys, Footprint and Depth red.
  - R3 (C1b, A0067 flat, fitted-alone.json:18-31): Storeys "2", Footprint "1,502 sq ft (140 m²)", Depth "34.1 ft (10.39 m)", Height "18.2 ft (5.54 m)"; R3 plants rear, wall storeys and main wall height on A0067 as labelled planted values; title "Houseplex · 2–4 Units · Flat Roof".
  - R4 (C1b): pitched_b and missing-word lots (A0166, A0553 planted). Every paired part shows texts['pending.available'], read by key. Width, Front and Sides show figures. Titles read pitched and plain. One copy per paired row on every page golden.
  - R5 (C2): A0182 flat suite 177.446 m² (suite-size.json:76-83); the planted pitched case (76.5 and 85.0, named A0553); A0175's non-headline flat suite 83.9545 (suite-size.json:56-63) must not show; a refused or absent row shows the dash. The fixture is src/tests/fixtures/layer3/increment-6/suite-size.json, added by task-130 (7441fe00f), so the lane takes it from task-130's folded fixture at C2.
  - R6 (C2): the opposite-copy plant on each o4 paired value and the suite value. R6b, the wrong-type plant: It binds o4 to the detached_houseplex row on A0182, and goes red (RR-0708).
  - R7 (C1a): picture facts. o3 roof is pitched on pitched_a, flat_or_shallow_roof on flat, null on plain. Storeys come from the shown arm and are null on roof_none.
  - Digest (C1a, after the RR-1016 removal): o1, o2, o5, o6 and o7 sections are pinned unchanged from C1a to C2; red on a planted o2 change.
- src/tests/report-pictures.logic.test.ts: :73 is re-pinned at C1b (o3 and o4 read the shown arm, o5 to o8 stay null); :92 keeps roof null for o1 and o2.
- src/tests/surfaces/report-page.logic.test.ts:
  - BRIEF_IDS (:46): B9.6 and B9.7 stay in BRIEF_IDS and are now placed through owed (the :67 lock).
  - PINNED_RETIRE (:249, length :261 = 12): 12 to 6 at C1a, then 6 to 0 at C1b (trap 1, both written). The planted test at :270-272 keeps a planted retire row.
  - PINNED_NO_TASK_GAPS (:241, length :260 = 19): re-pinned at C1b (the RR-1192 item 3 re-tags and the o3 point B re-tags) and at C2 (the o4 point B re-tags and G2), each with the measured count and its derivation.
  - TG4 owed by section (:286; PINNED :292; length :295 = 43): re-pinned at C1b (o3: B9.6 to B9.10 added; B17, B9.2, B9.11, B9.21, B9.14.1, R+15, B9.22 removed) and at C2 (o4), each with a dated prior pin (trap 1). Re-tags move no count.
  - PINNED_OWNERS (:201): task-132 leaves at C2.
  - pv (:673) and unsent (:676): re-pinned at C2.
  - The four flags {} builds (:1157, :1165, :1175, :1208) are re-pinned to send title_plain flags (round 2 found two of them as ":603 and :635 build a response with flags {}"). The grep at C1b finds any other hand-built response.
  - item.title (:520): one assertion per arm (flat, pitched, plain, and o4) that the summary item equals the built title.
  - Card A's Option 3 pin (:1429-1431): re-pinned at C1b to "Houseplex · 2–4 Units", dated, with the prior pin in the comment.
  - Test (h) (:1670-1677): re-pinned (the list is on o1 to o4, no B9.22 owed entry left).
  - KEYS (:1291), O1_KEYS (:1297), files (:1303), nbr_ (:1337), the pending-text set (:393) and the bigger-answer words (:1366-1368): unchanged by this card. The new card owns any change to the last two.
  - New tests:
    - a planted fixture with two title flags true (two titles built) is proven red; none true is red;
    - the three payload_only ids are bound by no part;
    - o4 has no ad section;
    - no cost.badge, cost.rate or B10.5 value part on o1 to o4 (planted back: red);
    - no part or owed entry carries a task-132 tag after C2.
- src/tests/surfaces/report-shell-fields.logic.test.ts:83-86: re-pinned at C1b to ['Houseplex · 2–4 Units', 'Houseplex · 6 Units'], dated (RR-1181, RR-1192 item 1; prior "Houseplex").
- src/tests/admin-report-preview-live.logic.test.ts:
  - C-3 (C1b) and C-4 (C2) in the G25f loop. C-3 population check: o3 gfa_max_m2 is at least the detached figure when both are permitted (no INV token; INV-5 stays not assessed).
  - Test (d) (:206) is re-pinned with o4 pairs; the storeys_max comment (:200-201) moves.
  - DIGIT_TEXTS (:230-254) gains option.o3.title, option.o3.title_flat and option.o3.title_pitched at C1b: count 2 each (the runs 2 and 4), kind ruled_name, why citing RR-1181, RR-1107 and the frozen file.
  - Test (c) (:287-291) is re-pinned to the longer exact list, dated (round 2: "The :264 (c) exact list in admin-report-preview-live.logic.test.ts is re-pinned"; the test moved to :287). Test (a)'s scanned >= 90 holds.
- src/tests/customer-report-read.logic.test.ts: EXPECTED_CURRENT (:169) gains the o3 and o4 keys and the twenty flags; :216 gains o4; :391 is re-pinned.
- src/tests/report-record.logic.test.ts (trap 1): :134 toBe(26) becomes 23 at C1b (minus units_flat, storeys_max, houseplex_bedrooms), then 25 at C2 (plus the two suite fields). :137's storeys_max moves to not.toContain at C1b; the suite fields join at C2. task-503 folded first (43b61c2ab), so its round 2 line holds: "Task-503 line (OWED): its RECORD_FIELDS pin is 26 if it folds first", and the pin reads 26.
- src/tests/surfaces/report-generator-fields.logic.test.ts:203: rendered for every catalogue row except exactly the three payload_only ids, planted both ways (C1b).
- src/tests/surfaces/report-page.ui.test.tsx (C2):
  - the o4 suite box is not wide; it asserts the 44px class (min-h-11) on the o4 unit See details, beside the existing min-h-11 check (report-page.ui.test.tsx:301; round 2 cited "beside the existing min-h-11 check (report-page.ui.test.tsx:295)"); it pins the suite box part roles (badge, label, sub, value, unit, m2, button) as the size box has them, with no picture;
  - inline order: unit button, Hide, size button (focus returns to the unit button);
  - (estimated) after Front yard on o3 and o4;
  - the o3 unit tile is wide;
  - all four targets.
- src/tests/surfaces/web-landing.logic.test.ts: the o1, o2, o3, o8 and o4 fills are pinned. The EIGHT pin (:382-398) stays green (RR-0777 c); round 2 cited it as "The EIGHT pin (web-landing.logic.test.ts:381-396) stays green".
  - C1b, the planted stale-fill test covers common keys too: in its RED (planted) test (:437-447), a copy of the illustrative block with common size.row.value#B9.6 put back must throw the unused-key error (report-page-capture.ts:152, "illustrative keys name no part") naming common.size.row.value#B9.6; red if the throw is removed, while the committed sample does not throw.
- mobile/__tests__/reportScreens.golden.test.ts: the panel list (:357) gains o4-cost-panel and o4-size-panel at C2; T1 totality (:205) proves the unit opener places every part. The golden props pin the o4 unit tile onPress toggle_panel (panel size).
- Green-stays: build-animation-content.logic.test.ts (BC1, BC2, BC5 at C1b), report-honest-k2.logic.test.ts, mcfront-proof.infra.test.ts.
- Any other red: STOP. Add it to the Files line by a dated note, or fix it.

5. Commits and build order (RR-1188 "Ensure you follow protocol McLane and avoid all teh issues you have had closing.")
- O1 (orchestrator, before plan-prep commit and launch):
  - write ~/Buildo-scratch/ids/MF-119/owner naming lane mcreport132 or, as its first task id, task-132 (the folder is empty; check-lane-close.mjs:1143-1158 refuses);
  - claim the prereg round (round-277 is MF-138's);
  - the brief's write_scope equals the Files line;
  - plan review; OPT (RR-0695).
- C0: prereg-MF-119-1.json (rules R0 to R7, expected moves and the pins above, a 5 to 10 item self-check list from Spec 126 11b and FE-30), keyed to MF-119, committed alone with the task file and its panel record. The rules sit next to the expected moves in the prereg. (Round 2 fold plan-compliance-inc-3#5 read "C0: prereg-MF-119-1.json alone, holding rules (R0 to R6 text) and expected_moves"; R7 joined in v6.)
- C1a: project.ts roofFlags and flags; pictures.ts roofOf; core.ts labelOn; the table flags; the RR-1016 removal on o1 and o2 with its landing fills; R0, R1, R7, the digest, PINNED_RETIRE 12 to 6; regenerations. Red, then green. Commit.
- C1b: the o3 body, titles, tags and owed; the RR-1192 item 3 and o3 point B re-tags; the Option 3 name (2.9); page-text; seed payload_only; the landing o3, o8 and common fills; regenerations; the o3 tests, R2 to R4, the digit lock, the shell-fields and Card A pin re-pins. Red, then green. Commit. Then measure (section 8).
- C2: the o4 body and Suite Size box; the o4 point B and the G2 re-tags; unit.button in both renderers and ReportPageToggles.tsx; page-text; the landing o4 fills; regenerations; R5, R6, R6b and the o4 tests; the Spec 126 note; rule-lists page --write. Red, then green. Commit.
- Closing order (plain steps):
  1. Commit at each boundary; no work sits uncommitted across a station run.
  2. Run the station suite on the last work commit; it passes before any review input (Spec 137 §7.2). Commit STATION.pass.
  3. Make the round 1 review inputs from that commit. Run the round.
  4. After a round, change only tests. A code fix is a new work commit, and steps 2 and 3 repeat. After any test change, run the station again and commit its pass before the next inputs.
  5. Commit each round's line and grounder file (save-report; the next number for a second file) before the next inputs.
  6. Touch the task file once more, in the one closing commit after the last inputs: status, round lines, panel MF-119.json, the MCFRONTEND-QUEUE row (:492).
  7. Do not edit the card on the board while the lane runs.
- Commit messages name MF-119 and task-132 only. They carry no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE-n token (cite-parse.mjs :11, :31).

6. Regenerations per commit (each followed by its --check; Spec 137:211 order)
- C1a, C1b, C2:
  1. node scripts/surfaces/_schema/seed-report-v2.mjs --write
  2. node scripts/analysis/report-schema.mjs --write
  3. node scripts/analysis/report-fields.mjs --write
  4. npx tsx scripts/surfaces/report-capture.ts
  5. the response_fixture hand step (every page golden and the landing sample)
  6. npx tsx scripts/surfaces/report-page-capture.ts
  7. the phone report golden test with REPORT_PROPS_WRITE=1 (the only props writer)
  8. C1b also: node scripts/surfaces/emit-mobile-surfaces.mjs --write. Every commit runs its --check.
  9. npm --prefix mobile run test:ci
- C2 also: node scripts/analysis/rule-lists.mjs page --write, then --check.
- Page and report goldens are exempt from the review diff (rule-lists.json exempt rows). The report goldens move at C1a, C1b and C2 because the seed rewrites report-presentation.json and report-v2.decl.json, both FP_FILES inputs (scripts/surfaces/report-checks.mjs:22); report-capture (step 4) carries them.

7. Risks, fold and switch points
- Fold: the grounder re-executes every claim and writes its PASS line.
- Dev read-only check: lot 173273's houseplex and suite words and fitted rows are stored, and a suite figure is non-null on at least one real lot. Else STOP.
- RECORD_SHAPE_SHA moves at C1b and C2.
- STOP points:
  - the sub-row or label arm cannot keep one value per label;
  - the by-law list on o3 and o4 cannot take a per-lot roof without a contract change;
  - a third copy of a key is refused by core;
  - the review tool refuses one file as over its room (rule-lists.mjs:750).

8. Size (RR-1192 item 2: 320,000 characters, up to four parts), on the default of section 9 (points A and B not built). Every row is a GUESS unless marked MEASURED. The basis is task-503's per-part figure, about 137 characters per page-table part (MEASURED).

| Item | Raw |
|---|---|
| C0 prereg | 7.0k |
| C1a, with the o1 and o2 cost removal | 23.9k |
| C1b page table o3, tags and re-tags | 16.6k |
| C1b page-text keys, seed, generated, landing | 13.5k |
| C1b Option 3 name: F02, phone slice, presentation | 1.0k |
| C1b tests | 46.4k |
| C2 page table o4, re-tags, renderers, page-text, generated, landing | 37.2k |
| C2 tests | 30.0k |
| C2 Spec 126 note and rule-lists page | 6.5k |
| Closing records (after the review inputs) | 0 |

- Total raw about 182k. Calibrated x1.3 to x1.8: about 237k to 328k (middle about 282k). The low and middle estimates fit 320,000; the top passes it.
- Four parts (the tool cuts at file boundaries; calibrated):
  - P1: report-page.json, about 40k raw (51k to 71k);
  - P2: page-text, seed, catalogue-fields, presentation, decl, docs/reference x5, landing, F02, phone slice, Spec 126, rule-lists page, prereg: about 38k (50k to 69k);
  - P3: project.ts, pictures.ts, core.ts, the three renderers, report-roof-pair (with the digest), report-pictures: about 47k (61k to 85k);
  - P4: the other tests: about 57k (75k to 103k).
- MEASURED, not in the total: report-page.json :2 is one 18,372-character line and page-text.json :2 one 10,656-character line. Writing both notes there adds about 62k (about 300k to 393k) and puts P1 near the tool's single-file room.
- If the operator says no to point A (keep it here): about 30k raw more (39k to 54k), giving about 276k to 382k. Point B adds no size either way (nothing is buildable).
- Measured stop: after C1b, project from the C0-to-C1b diff. If the projection passes 320,000, STOP before review and the orchestrator asks.

9. Carried, moved, and not built
- Carried:
  - 132's B3, the views, B6, B8 and the B9 rows to c5;
  - 133's Suite Size box and its no-value state;
  - 210's C-3; 211's C-4;
  - the AC and DoD of all four cards;
  - the Option 3 name (RR-1192 item 1);
  - RR-1016's cost badge, per-sq-ft row and cost Confidence row removal on Options 1 to 3 (RR-1192 item 3 answers "the Options 1 and 2 wording rows", not these).
- Moved off by ruling:
  - The Options 1 and 2 wording rows (RR-1007 item 1, RR-1016 as RR-1192 item 3 names them) go to a later card, no id yet (RR-1192 item 3): B13 on o1 and o2, the o1 and o2 How? steps, the o1 and o2 note-1 entries (RR-1185 drops the floor-area sentence). Re-tagged at C1b.
  - The six wordings (tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated, checked.open), with FE-39, FE-06 and the docs/reference page, go to the new regular-path card (RR-1192 item 1). So do RR-1018 item 10 and the RR-1023 note.
- Point A, pending the operator; not built here. RR-1016's footer Sources sentence (c5:1602; RR-1001 item 6; owed G2) and RR-1018 items 2, 5 and 6: the legal line above Lot details (c5:1572-1573), the legal sentence repeated in the footer (c5:1601), and "Report" in the title in amber. These are recorded as owed to the same later card as the Options 1 and 2 wording rows. That is the orchestrator's recommended default, not a ruling: RR-1192 item 3 names only Options 1 and 2. G2 is re-tagged at C2; items 2, 5 and 6 have no owed entry and are recorded in the Description and the Spec 126 note. A no (keep them here) adds a commit C3 after C2: the legal section moves before lot_facts; the footer gains the legal and Sources parts with their page texts; the title splits for the amber word in both renderers; the G2 owed entry closes; the tests are report-shell-fields, report-page.logic and the ui test; plus the landing fills and the regenerations of section 6. Size: about 39k to 54k more. A style file joins the Files line by dated note if needed.
- Point B, pending the operator; not built here. The Building bigger title B13 on o3 and o4 (owed :191, :257) and the How? steps on o3 and o4: RR-1007 item 1 put them here, and their wording is open item 19 with a lawyer check owed. They are recorded as owed to the same later card as the Options 1 and 2 wording rows: the orchestrator's recommended default, not a ruling (RR-1192 item 3 names only Options 1 and 2). They are re-tagged at C1b (o3) and C2 (o4). A no (keep them here) leaves them owed under task-132, unbuilt, since no ruled wording exists. In that case PINNED_OWNERS keeps task-132, the no-task-132-tag test is not written, and the close names them.
- The summary heading stays "{count} options" by fe.41 (Spec 136:154).
- Not built, each with its home:
  - the inner Other roof form block (RR-0793; ROOF to task-277);
  - the c5 "Most space" note (not built on any option);
  - the size-sheet Confidence row (RR-1001 item 3; NO TASK);
  - the gain rows (no page work; INV-4 and INV-6: They get a named line on task-130, the engine card that holds the INV-13 vectors, task-130 card :637 and :656);
  - the units switch (RR-0800, card 75);
  - row-presentation lists (FE-30 part 2).

10. Layout (trap 12)
- 375 px: the tile grid stays two columns. On Option 4 the Suite Size box takes the left half of row 2, and its label wraps like the size tile label. Option 3's per-unit tile spans both columns. Views, sheet rows and the By-laws list stack as on Options 1 and 2. Options 1 and 2 lose only the cost badge and the rate row, so the cost tile is shorter.
- Tablet: the column widens to 688 px from 768 px; from 1100 px the rail shows (task-485). Nothing new.

11. UNVERIFIED (in plan)
- The o3 and o4 part totals (about 156 and 160).
- Whether bylawRowsOf with a read-time roof passes RS-1 without a contract edit.
- Whether the landing o4 keeps from:o1.
- That admin and PDF share the web tile.
- The measured size and the review tool's single-file room for report-page.json.
- That no check requires a $comment note in report-page.json or page-text.json. If one does, STOP and the grounder rules.

12. Folds carried
- The round 1 and round 2 folds stay in force, with v6's changes:
  - binding note 1 is withdrawn;
  - note 2 reads the RR-1181 names, three entries of count 2;
  - note 3 no longer arises;
  - note 7 is reversed by RR-1185;
  - round 2 note 6 is the live revision;
  - round 2 note 7: the phone names are Card A's, except Option 3's loader copy (2.9);
  - round 2 note 9 matches 2.4.
- eng-all#2: the related-tests run of the web test runner over project.ts is required at C1a, C1b and C2.
- Every other v5 section 12 fold line stands, re-read at 5d9c6230a.

Open for the grounder
1. The two one-line $comment fields are not edited; the notes go to Spec 126 (2.4, 2.6, 8). The alternative costs about 62k and risks P1's room.
2. D2 (Option 3 ad): task-216 is dead. Default: re-tag "NO TASK (owed: slot key not declared, open item 17)".
3. Whether the RR-1185 words should also move into the o3 notes list (c5:1890). Default: keep the existing basis row only.
4. The order against the new wording card (§0): the planner recommends task-132 first; the drafter recommends the new card first. D1 to D6 name every line that depends on it.

Known traps block:
1: applies, §4: RECORD_FIELDS 26→23 (C1b)→25 (C2); PINNED_RETIRE 12→6 (C1a)→0 (C1b); TG4 and PINNED_NO_TASK_GAPS re-pinned at C1b and C2 with prior pins.
2: applies, §6 and the Files line: the decl family, schema trio, inventory pair, report goldens, page goldens, landing tree, props goldens, the phone slice by emit-mobile-surfaces and the rule-lists page, each with its writer.
3: applies, §5: messages name MF-119 and task-132 only; the cite-parse token classes are stated.
4: applies, §0: head 5d9c6230a, every cite re-read; no live lane changes a cited file; D5 names the cites re-read if the new wording card folds first.
5: applies, §2.4, §2.7 and §6: new o3 and o4 keys and flags, and the o1 and o2 removals, go into every response fixture, page golden and landing fill; R4 checks each golden.
6: not applicable, the only new file is a logic test under src/tests and no file is added under a chk3 component glob.
7: applies, §4: every pin found by grep is re-pinned with its line, including Card A's Option 3 pin, report-shell-fields :83-86, TG4 and the digit list; any other red is STOP plus a dated note.
8: applies, §3: each value's source and when dev holds it; flags are read time from the stored word through the catalogue key.
9: applies, §6: the response_fixture hand step, the REPORT_PROPS_WRITE=1 props writer and emit-mobile-surfaces for the phone slice are named.
10: applies, the Files line is written once, in the Description.
11: applies, §5 steps 5 and 6: round lines and grounder files are written once, the next number for a second file, the task file once at close.
12: applies, §10.
13: applies, §3 and §9: roof_none parts show pending.available, whose text today is "Not yet available" (page-text.json:172, RR-0661 A2) and which the new wording card of RR-1192 item 1 changes (D4); the dash is the built null rule.
14: applies, §9 and §12: every joined-card item and earlier fold is carried, moved with its ruling, owed by the default pending the operator, or listed not built.

Failure-path block:
null: applies, §2.1 and §4 R1: null flags on the gfa_max_m2 row give roof_none and title_plain; a null figure shows the built dash.
link expired: not applicable, this card only feeds the roof form and storeys into the existing picture choice, and a cached link that lapses later is the same case; signing and expiry are task-485 and task-525 code it does not change.
request fails: not applicable, the card adds no request; the report read and its error path are unchanged and covered by their own tests.
row absent: applies, §2.1 and §4 R1, R4, R5: no gfa_max_m2 row gives roof_none and title_plain; an absent suite row shows the dash.
user not entitled: not applicable, the entitlement gate runs before the page is built and this card adds no route or gate.
Reduce Motion: not applicable, the card adds no animation; the unit See details toggles a panel with no motion.
read error: applies, §2.1 and §4 R0: a missing catalogue key fails closed to roof_none and title_plain; a missing by-law list sends no list (fe.41).

Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "<span class="ot">Houseplex (up to 4 Units) · Pitched Roof</span>"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "<span class="ot">House with a Secondary Suite · Pitched Roof</span>"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Av. size per unit<span>(incl. basement)</span>"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Suite Size<span>(up to)</span>"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "4 units share 4,680 sq ft of living space"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "(basement included, stairs and halls excluded)"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Sources: City of Toronto zoning by-law, lot and Committee of Adjustment records."
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json "his example 2. The mock's table holds 'Houseplex · 2–4 Units · Pitched Roof'"
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json "loader copy of option.o3.title"
Ruling: RR-1070 "1 yes - only teh most recent approved."
Ruling: RR-1181 "I like the Mock wording for the examples above"
Ruling: RR-1107 "Option3 Houseplex (2-4 Units)"
Ruling: RR-1170 "(1a) The option Title  in the report needs to include the roof option choosen"
Ruling: RR-1174 "(4) Roof In title - for top bubble - dropped"
Ruling: RR-1185 "Yes: the three lines of the approved report (RR-0794) are trimmed as recommended."
Ruling: RR-1188 "Ensure you follow protocol McLane and avoid all teh issues you have had closing."
Ruling: RR-1189 "Darft A card should follow the light path and 132 the updated process."
Ruling: RR-1190 "Hopefully TASK 132 will be much faster than previous tasks"
Ruling: RR-1192 "1 yes 2 yes 3 yes"
Ruling: RR-1192 "A second small card for the six wordings the light path refused"
Ruling: RR-1192 "3. May the Options 1 and 2 wording rows move off task-132 to a later card?"
Ruling: RR-0968 "we do have the option of expanding the size first"
Ruling: RR-0741 "a now and c later"
Ruling: RR-0762 "D2 yes (Not yet available on Options 4 to 8)"
Ruling: RR-1016 "task-132 alone removes the cost badge, per sq ft row and Confidence row on Options 1 to 3"
Ruling: RR-1001 "6. footer is a must"
Ruling: RR-1007 "1. the Options 1 to 4 wording rows go to task-132"
Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add"
Ruling: RR-0777 "c) no: the landing sample keeps its own names."

Database: adds no table, the work changes the page table, page and phone texts, producer, page builder and renderers only, with no migration and no stored row.
Ids claimed: MF-119

Readers of the Files line that the work does not change:
- src/lib/parcels/: not changed, importers of the producer, page builder and declaration; their output moves only through the new parts and flags, which the changed tests pin.
- src/app/admin/: not changed, the admin preview pages render the page targets through the shared web renderer this plan changes and tests.
- src/lib/placements/: not changed, placements read the declaration only for ad slots, and this card adds no ad section or slot.
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it calls the producer unchanged and is covered by the admin preview test on the Files line.
- src/lib/report-projection/read-stored.ts: not changed, the stored rows and by-law rows it reads keep their shape; only the producer's use of them grows.
- src/lib/surfaces/report/data.ts: not changed, it loads the table and texts by path, and their content changes are covered by the page tests.
- src/lib/surfaces/maxbld-landing.ts: not changed, it serves the landing sample whose fills this card edits and the landing test pins.
- src/components/report/ReportView.tsx: not changed, it hosts ReportPage, whose tile change is pinned by the ui test on the Files line.
- src/components/surfaces/web/: not changed, the landing scene and static binding read the landing tree generically; the landing test covers the new fills.
- mobile/src/components/surfaces/ReportPageHost.tsx: not changed, it mounts ReportBinding, whose unit opener is pinned by the phone golden test.
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, the screen passes the page view and the loader texts to their hosts unchanged; no new prop is added.
- mobile/src/hooks/useTrackedLots.ts: not changed, the Tracked Lots names are their own content keys, and no ruling rewords Option 3's tracked name, so F17 stays.
- scripts/analysis/report-schema.mjs: not changed, the writer is run with --write and --check; its code is not edited by this card.
- scripts/analysis/rule-lists.mjs: not changed, the page writer is run with page --write and --check; its code is not edited here.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it checks the queue rows and prereg files by form, and this card adds one prereg and edits its own row in that form.
- scripts/surfaces/report-capture.ts: not changed, the writer of the report goldens is run, not edited; its output folder is on the Files line.
- scripts/surfaces/report-page-capture.ts: not changed, the writer of the page goldens and landing tree is run, not edited; its outputs are on the line.
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, the phone content writer is run with --write at C1b and --check after; its code is not edited.
- scripts/violations/generate-surface-registry.mjs: not changed, the registry reads the renderer paths, which keep their names and exports.
- src/tests/backlog/: not changed, board-tool tests read the table, content and goldens by path; the paths are unchanged by this card.
- src/tests/db/: not changed, live-database tests run under test:db, and the card adds no query, table or stored row.
- src/tests/property/: not changed, property tests of formatting, most space and neighbours keep their inputs; this card adds no rule or formatter.
- src/tests/steps/: not changed, the fitted-family and CoA tests read the catalogue, which this card reads and does not edit.
- src/tests/mctest/: not changed, the test-catalogue checks read the queue and test files by form, and this card adds tests in the existing form.
- src/tests/fixtures/layer3/: not changed, the engine fixtures are read by the new and changed tests as inputs and are never rewritten.
- src/tests/fixtures/cost/: not changed, the cost fixtures read the declaration's cost keys, which this card does not add or move.
- src/tests/fixtures/mcbylaws-gate/: not changed, the gate fixtures are read by gate tests as fixed inputs and do not hold report texts.
- src/tests/fixtures/surfaces/: not changed, except its report/ folder which the Files line names; the other surfaces' goldens name the renderer path only, and their screens are not touched.
- mobile/__tests__/: not changed, except reportScreens.golden.test.ts which the Files line names; the behaviour tests and phone fixtures under it read the renderer and content by path, and any red is a STOP under trap 7.
- src/tests/surfaces/: not changed, except the tests the Files line names; the other tests under it read the table, goldens, content or renderers generically, and any red is a STOP with a dated note under trap 7.
- src/app/admin/placements-preview/page.tsx: not changed, it imports only ReportRenderError from core.ts, an error class this card does not touch.
- src/app/admin/report-preview/goldens.ts: not changed, it imports the report goldens by path; their content moves by the capture writer and the path list is unchanged.
- src/app/admin/report-preview/page.tsx: not changed, it renders ReportPage with the page view it is given; the tile change inside ReportPage is pinned by the ui test.
- src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, it imports only the PageView and ReportView types from core.ts, whose shapes this card keeps.
- src/components/surfaces/web/sampleScene.ts: not changed, it imports only the PageView type from core.ts, whose shape this card keeps.
- src/components/surfaces/web/StaticBinding.tsx: not changed, it renders ReportPage for the landing sample; the new fills are pinned by the landing test.
- src/lib/parcels/consumer-lookup.ts: not changed, it imports only LOT_SIZE_PLAUSIBLE_M2 from project.ts, a constant this card does not touch.
- src/lib/parcels/lookup-flow.ts: not changed, it calls buildTree and viewOf from core.ts, whose signatures this card keeps; only labelOn inside core changes.
- src/lib/parcels/lot-size-entry.ts: not changed, it reads the sheet texts of report-presentation.json page by key; this card adds and rewords no sheet text.
- src/lib/parcels/lot-view-rule.ts: not changed, it reads only drawing.states and drawing.classes of report-page.json, which this card does not edit.
- src/lib/parcels/report-compute.ts: not changed, it calls projectStoredPage with stored rows; the new flags come back in the response it passes on unchanged.
- src/lib/parcels/report-page.ts: not changed, it calls buildPage and pageViewOf from core.ts, whose signatures this card keeps.
- src/lib/parcels/report-record.ts: not changed, it imports RECORD_FIELDS, RECORD_SHAPE_SHA and RECORD_TYPES and stores by them; their new values recompute records on next open.
- src/lib/parcels/tracked.ts: not changed, it reads each option size.value binding through pageBindings; this card keeps every size.value binding.
- src/lib/parcels/what-we-checked.ts: not changed, it imports only LOT_SIZE_PLAUSIBLE_M2 from project.ts, a constant this card does not touch.
- src/lib/placements/contract.ts: not changed, it reads only ad_placements of report-presentation.json, and this card adds no ad section or placement.
- src/lib/placements/preview.ts: not changed, it calls buildTree and viewOf from core.ts for the ad preview, whose signatures this card keeps.
- src/tests/customer-report-compute.logic.test.ts: not changed, it drives projectStoredPage and pageOptions generically; the option list and its order are unchanged.
- src/tests/factories.ts: not changed, it imports only the StoredRow and LotStamp types, whose shapes this card keeps; the new test calls its row maker.
- src/tests/format.logic.test.ts: not changed, it imports only SQFT_PER_M2 from project.ts, a constant this card does not touch.
- src/tests/maxbld-web-pages.logic.test.ts: not changed, it checks that the page file imports ReportView and ReportPage by name; both names and exports stay.
- src/tests/parcels-lookup-page.logic.test.ts: not changed, it mocks pictures.ts and compares the route with the page_v21 props golden, which the props writer regenerates.
- src/tests/parcels-tracked.infra.test.ts: not changed, it uses pageOptions, pageOptionIds and RECORD_SHAPE_SHA generically under test:db; the option ids are unchanged.
- src/tests/placements-preview.logic.test.ts: not changed, it builds the ad preview with buildTree and compares keys with the ad_slot_present golden, which the capture regenerates.
- src/tests/report-checked-producer.logic.test.ts: not changed, it calls assertTree and buildTree on the checked list, which this card does not touch.
- src/tests/report-lot-size-rule.logic.test.ts: not changed, it reads the lot-size settings of project.ts and the sheet texts of the presentation, neither of which this card edits.
- src/tests/report-most-space.logic.test.ts: not changed, it builds rows from RECORD_TYPES and RECORD_FIELDS by mapping, so their new lengths flow through; most space keeps its rule.
- src/tests/report-pictures.property.test.ts: not changed, it tests clampStoreys and STOREY_SETS of pictures.ts, which this card does not edit.
- src/tests/report-projection-settings.logic.test.ts: not changed, it checks the settings constants and that project.ts holds no literal setting; this card adds no literal.
- src/tests/report-record.infra.test.ts: not changed, it reads RECORD_SHAPE_SHA under test:db and stores by it; the new hash value flows through.
- src/tests/admin-placements-seed.logic.test.ts: not changed, it reads only ad_placements of report-presentation.json, and this card adds no placement.
- src/tests/bylaw-exc-w2-apply.logic.test.ts: not changed, it looks for building_history_permission in the generated schema, a field this card does not touch.
- src/tests/hooks-composition.infra.test.ts: not changed, it pins which tests the hooks run for ReportPage.tsx; this card adds no pin-test mapping.
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it checks the McFrontend queue rows by form; this card edits its own MF-119 row in that form at close.
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, it checks the queue ids against the ledger; MF-119 is already a row and its owner file is written at O1.
- src/tests/media-contract.logic.test.ts: not changed, it reads the option section ids and kinds of report-page.json; this card adds and removes no section.
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, it pins five commented non-null assertions in ReportBinding.tsx; the unit opener adds none, and a red is a STOP.
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads the cost fields of the decl, and this card adds or moves no cost field.
- src/tests/parcel-lot-view.logic.test.ts: not changed, it reads only drawing.states and drawing.classes of report-page.json, which this card does not edit.
- src/tests/placements-serving-tripwire.logic.test.ts: not changed, it scans core.ts and the other serving files for offer SQL; this card adds no query.
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, it checks the expires_at floor of the page goldens; the capture keeps the far-future value.
- src/tests/report-schema.logic.test.ts: not changed, it runs the seed and schema writers with --check, which pass after the regenerations of section 6.
- src/tests/spec-notes-1b.logic.test.ts: not changed, it reads the task-376 dated note of Spec 126 by its marker; this card adds a new note and keeps that one.
- src/tests/supabase-report-media-signer.security.test.ts: not changed, it checks that only pictures.ts imports the media signer; this card adds no import of it.
- src/tests/surface-registry.infra.test.ts: not changed, it pins the owner of ReportPage.tsx, ReportView.tsx and ReportPageToggles.tsx in the registry; names and paths stay.

Superseded plan review round 1: 57 folded, 0 task, 14 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-132/GROUNDER-PLAN.md; triage docs/reports/reviews/task-132/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-3#2 HIGH ruling RR-0794
Superseded round 1 plan-compliance-inc-3#3 HIGH ruling RR-0794
Superseded round 1 plan-compliance-inc-3#4 HIGH folded the brief write_scop
Superseded round 1 plan-compliance-inc-3#5 MED folded The fold grounder re
Superseded round 1 plan-compliance-inc-3#6 MED folded is non-null on at le
Superseded round 1 plan-compliance-inc-3#7 MED ruling RR-0799
Superseded round 1 plan-compliance-ms-3#1 HIGH ruling RR-0799
Superseded round 1 plan-compliance-ms-3#2 HIGH ruling RR-0794
Superseded round 1 plan-compliance-ms-3#3 MED folded The inner roof-form
Superseded round 1 plan-compliance-ms-3#4 MED ruling RR-0741
Superseded round 1 plan-compliance-ms-3#5 MED folded Named lots: flat hou
Superseded round 1 plan-compliance-ms-3#6 MED folded the planted fixture
Superseded round 1 plan-compliance-ms-3#7 MED ruling RR-0794
Superseded round 1 plan-compliance-plan-protocol#1 HIGH ruling RR-0803
Superseded round 1 plan-compliance-plan-protocol#2 HIGH ruling RR-0799
Superseded round 1 plan-compliance-plan-protocol#3 HIGH folded no fold without that
Superseded round 1 plan-compliance-plan-protocol#4 HIGH folded At O1 the orchestrat
Superseded round 1 plan-compliance-plan-protocol#6 MED folded Dev design-fit check
Superseded round 1 plan-compliance-plan-protocol#7 MED folded Search quoted for th
Superseded round 1 plan-compliance-surface-136#1 HIGH folded Every length is pinn
Superseded round 1 plan-compliance-surface-136#3 MED folded which read payload_o
Superseded round 1 plan-engineering-eng-all#1 HIGH folded Standards 10.2 (00_e
Superseded round 1 plan-engineering-eng-all#2 HIGH folded src/lib/report-proje
Superseded round 1 plan-engineering-eng-all#3 MED folded C0 names a self-skep
Superseded round 1 plan-engineering-eng-all#5 MED folded Stored rows in R1 to
Superseded round 1 plan-error-paths#1 HIGH folded R6 plants the opposi
Superseded round 1 plan-error-paths#2 MED folded so C-3 and C-4 never
Superseded round 1 plan-ux#1 HIGH ruling RR-0794
Superseded round 1 plan-ux#3 MED folded Option 3 Can you bui
Superseded round 1 integration#1 HIGH folded This card adds no ro
Superseded round 1 integration#2 HIGH folded No list is added (FE
Superseded round 1 integration#3 HIGH folded A named hand step ed
Superseded round 1 integration#4 HIGH folded The props member of
Superseded round 1 integration#5 HIGH folded panel list is re-pin
Superseded round 1 integration#6 HIGH folded report-generator-fie
Superseded round 1 integration#7 HIGH folded RECORD_FIELDS by nam
Superseded round 1 integration#8 MED folded RECORD_SHAPE_SHA has
Superseded round 1 integration#9 MED ruling RR-0741
Superseded round 1 integration#10 MED folded The Suite Size badge
Superseded round 1 integration#11 MED folded Each arm has a lot:
Superseded round 1 integration#12 MED folded Green-stays: report-
Superseded round 1 reality-check#1 HIGH folded the 11 m of the desi
Superseded round 1 reality-check#2 HIGH ruling RR-0799
Superseded round 1 reality-check#3 HIGH folded The Option 3 and 4 t
Superseded round 1 reality-check#4 MED folded may hold values on d
Superseded round 1 reality-check#5 MED folded minus units_flat, st
Superseded round 1 reality-check#6 MED folded Every sheet row name
Superseded round 1 reality-check#7 MED folded A0175 suite house is
Superseded round 1 regression#1 HIGH folded except exactly units
Superseded round 1 regression#2 HIGH folded a planted stale fill
Superseded round 1 regression#3 HIGH folded o8 fills are named r
Superseded round 1 regression#4 MED folded o4 takes the o2 fram
Superseded round 1 regression#5 MED folded 19 plus seven pitche
Superseded round 1 regression#6 MED ruling RR-0794
Superseded round 1 regression#7 MED ruling RR-0656
Superseded round 1 regression#8 MED folded o4 stays not_evaluat
Superseded round 1 regression#9 MED folded A digest test of sec

Plan review round 1: 45 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-132/GROUNDER-PLAN.md; triage docs/reports/reviews/task-132/TRIAGE-PLAN.md
plan-compliance-mobile-90#1 MED folded They show on every a
plan-compliance-ms-3#4 MED folded It binds o4 to the d
plan-error-paths#1 MED folded a planted fixture wi
integration#1 HIGH folded delete common size.r
integration#2 MED folded common unit.sub (web
integration#3 HIGH folded :603 and :635 build
integration#4 HIGH folded the web Tile takes a
integration#5 HIGH folded gets a unit opener b
integration#6 MED folded CATALOGUE_PAYLOAD_ON
integration#12 MED folded Trap 1 also covers :
reality-check#1 MED folded followed by one cont
reality-check#3 MED folded R3 plants rear, wall
regression#1 HIGH folded B9.6 and B9.7 stay i
regression#2 HIGH folded (a fill replaces a p
regression#3 MED folded by-law Storeys (stor
regression#5 MED folded They get a named lin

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

Dated note 2026-12-04 (M-246, prior text kept; RR-0804 · task-132 · Backlog; operator, verbatim: "pairing yes")

Correction 2026-12-04: in the RR-0804 decision note above, the operator's own word is "yes" (MORNING-DECISIONS.md:4231); "pairing yes" is the orchestrator's question text that his message carried. The ruled text is at :4233.

Binding notes from the plan grounder's round 2 re-read (Birch-Rule-D8, RE-READ: PASS at board 96a5e1f19, 2026-12-04; its note 2 is applied in the plan: the landing sample is cited by key name; the older line cite in the round 1 note above is the round 1 grounder's text and stays):
1. The size stop is measured, not guessed. After C1b, add the characters of the C0 to C1b diff to the remaining raw rows (C2 30.5+30.0+4.5, C3 4.5) times the ratio of C1b actual to its 65.0k raw. If that projection passes 250,000, STOP before review and the orchestrator asks the operator (RR-0803; 137_mcqueue.md:209).
2. Cite web_landing.sample.json by key name, never by line: card :515, :516 and :932 (trap 4, :274).
3. The sub-id row join (B9.14.1) lands in both renderers in C1b before any o3 row uses it; if one value per label cannot be kept, STOP (card :489, :496).
4. The (estimated) part is built on o3 and o4 only. The o1 and o2 Front rows are the task-503 line (card :427; task-503 note).
5. BRIEF_IDS gains B9.21 and B9.14.1, and B9.6 and B9.7 stay in the list and go through owed, or the :50 lock is red (report-page.logic.test.ts:50-54; card :598).
6. R0 reads the pairing key and the best_of candidates from the gfa_max_m2 revisions[0] row, never a file scan (layer3-catalogue.json; card R0 line).
7. Landing and phone names stay "Houseplex (4 Units)" and "Houseplex ({n} Units)" as the planner's extension of RR-0777 c, pending the operator. A no changes the o3 landing fill, the EIGHT pin (web-landing.logic.test.ts:382) and the phone names (card :120-122, :396).
8. The INV-4 and INV-6 line lives on task-130 notes (:579) and changes no task-130 plan text. Do not read it as card work (card :748).
9. o3 is 124 parts and o4 is 129 parts, itemised in sections 2.2 and 2.3; a different count at C1b or C2 is a plan error to fix by dated note, not silently.
10. The commit lines name MF-119 only; no INV or FE token appears in a commit message (cite-parse.mjs:11 and :31; trap 3, card :825).

2026-12-06 (orchestrator record, not a ruling): the plan field holds PLAN-132-v5, the planner's re-read of v4 at board a55129278 after the folds of task-130, task-515 and task-512; v5 is NOT yet reviewed (the committed round 2 evidence in docs/reports/reviews/task-132/ is for v4, so the launch gate refuses, as it should). The review round of v5 was started and abandoned today: its two whole-card lens calls came to 212,519 characters, over the 200,000 ceiling (RR-0716), and three seat reports (kept at ~/Buildo-scratch/lanes-20261206/mcreport132/seat-*-v5-handback.md) found that this card shares 12 hand-written files, 2 generated files and the goldens with task-503, which is BUILT but not folded (its fold waits on the dev read, RR-0786). task-503 folds before this card (task-503 pins the record count with the comment that it folds before task-132; ordinal 1005 before 1010), so this card is re-read and reviewed once more after that fold, with the plan cut to fit the review bound. Seat findings to carry into that round: RR-0772 answers the build-story title (the title moves with the report title on this card; test BC5); the roof-matched suite check needs a planted lot whose flat and pitched figures differ (76.5 and 85.0 by the fixture formula) and names A0553; R0 reads the live revision as P1 does; the below-floor houseplex state needs a row and a planted case.

2026-12-07 (orchestrator; RR-0860, MORNING-DECISIONS.md:4563): depends on task-345 as well: the report-field list runs before Options 3 and 4 (operator: "run it next before option3 and 4").

Dated note 2026-12-08 (task-79, PLAN-79-v5 section 8 O1; plan review ruled by grounder Sonnet-Rule-PG79, fold check PASS, evidence commit 5a9c86111): this card and task-79 both regenerate the report-field inventory pair (docs/reference/maxbld-report-field-inventory.*). Whichever of the two folds second regenerates the pair from the head after the first fold.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 section 3; RR-0632, RR-0982): task-485 keys the main pictures by option (o1 to o8) and chooses them by the storeys the option states in its From the side storeys line. When this card adds that line for Options 3 and 4, their main pictures show with no change to the picture code.

Dated note 2026-12-09 (orchestrator): owed here under RR-1001 item 6, the footer Sources sentence is shown (page part footer G2, report-page.json:450-451, whose why still reads 'left off as ruled'); task-535 row 25 re-tags :450 only; names out-compliance-surface-136-p5#1 (task-536 round 1); pending the operator's choice of owner. Text as ruled by grounder Sonnet-Rule-O536 (route ruling 2026-12-09), placed through the card tool.

Dated note 2026-12-09 (operator, RR-1018, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all"; RR-0544; task-532 plan section H open items 2, 5, 6 and 10; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also brings, in the page table and its goldens: the legal line above About this lot (report-page.json section order); the footer repeating the mock's legal sentence (with the footer Sources sentence, RR-1016); "Report" in the title in amber (a page-table split); and the word "Not yet evaluated" in place of "Not yet estimated" (page text, replacing the MF-83 word). Paths: scripts/surfaces/_schema/report-page.json, report-page-text seed, report-presentation.json, the page goldens src/tests/fixtures/report-page/*.json, web_landing.sample.json, the response fixtures and the props goldens. It starts after task-97 and task-532 fold; the plan is re-grounded because this note changes the card.

Dated note 2026-12-09 (orchestrator; operator RR-1023; joined from task-124, closed MERGED): this card's Option 3 line for Can you build bigger? widens to Options 1, 2 and 3: the answer reads Not yet evaluated on all three, as the approved mock draws it (candidate 5 lines 1121, 1192, 1252; RR-1011 item 6; today the page reads not yet estimated, report-page.json:1642, :2451, :3001; Options 1 and 2 had no owner). Options 4 to 8 keep Not yet available (RR-0762 D2). The owner tags of those rows stay tasks 262 and 276 (RR-1007 item 3). The plan must be re-grounded with this line. Source: ~/Buildo-scratch/lanes-20261209/plan124/PLAN-124-and-engine-queue-handback.txt and the planner's second hand-back on task-124.

Dated note 2026-12-09 (orchestrator; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5409; RR-1017 :5401; task-510 plan review round 1, grounder Sonnet-Rule-P510, fold F9):
- The phone loading screen's last frame now draws the report cover as Small Pages v8 draws it, with no options-at-a-glance heading (task-510, PLAN-510-v3).
- The page cover still shows the summary heading ("8 options", content summary.heading, fe.41 Spec 136:154).
- That difference is owned here, with this card's other page-table items. When this card next edits the summary section it says whether the heading stays (fe.41) or follows the approved artifact. Either way the plan quotes the ruling it rests on.
- No change is made by this note.
- Paths if it changes: scripts/surfaces/_schema/report-page.json, the report-page-text seed and the page goldens. The plan is re-grounded because this note changes the card.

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
- docs/reports/reviews/task-132/seat-integration-2.md
- docs/reports/reviews/task-132/seat-reality-check-2.md
- docs/reports/reviews/task-132/seat-regression-2.md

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
- RR-0772 Option 6 name in the report — "yes Question: shall Option 6 become" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4038)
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
- RR-0804 roof pairing table stored now on task-130 — "pairing yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4231)
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf).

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
- RR-0772 Option 6 name in the report (names RR-0772) — "yes Question: shall Option 6 become" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4038)
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names (names RR-0777) — "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4068)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0794 the approved report design is draft v3 (names task-132, RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0799 the report value ladder (names task-132, RR-0799) — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0803 task-132 size (names task-132, RR-0803) — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)
- RR-0741 ridge the other way (names task-132, RR-0741) — "a now and c later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3841)
- RR-0656 costs read Not yet available (names task-132, RR-0656) — "1. yes 2. yes 3. yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3352)
- RR-0804 roof pairing table stored now on task-130 (names task-132, RR-0804) — "pairing yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4231)

## Prior reviews and lane reports
### task-132 (this task)
- docs/reports/reviews/task-132/FINDINGS-PLAN.md
- docs/reports/reviews/task-132/FOLD-CHECK.md
- docs/reports/reviews/task-132/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-132/GROUNDER-PLAN.md
- docs/reports/reviews/task-132/READERS-PLAN.md
- docs/reports/reviews/task-132/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-132/TRIAGE-PLAN.md
- docs/reports/reviews/task-132/seat-integration-1.md
- docs/reports/reviews/task-132/seat-integration-2.md
- docs/reports/reviews/task-132/seat-reality-check-1.md
- docs/reports/reviews/task-132/seat-reality-check-2.md
- docs/reports/reviews/task-132/seat-regression-1.md
- docs/reports/reviews/task-132/seat-regression-2.md
- docs/reports/lanes/2026-12-06/mcengine130/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-06/mcreport503/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-08/mcreport519/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcrecords536/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-11/mcreport520/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-11/mcreport525/REPORT.md (lane report naming task-132)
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
- docs/reports/lanes/2026-12-04/mcengine508/REPORT.md (lane report naming task-508)
### task-130 (dependency)
- docs/reports/reviews/task-130/FINDINGS-PLAN.md
- docs/reports/reviews/task-130/FOLD-CHECK.md
- docs/reports/reviews/task-130/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-130/GROUNDER-PLAN.md
- docs/reports/reviews/task-130/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-130/TRIAGE-PLAN.md
- docs/reports/reviews/task-130/seat-integration-1.md
- docs/reports/reviews/task-130/seat-integration-2.md
- docs/reports/reviews/task-130/seat-reality-check-1.md
- docs/reports/reviews/task-130/seat-reality-check-2.md
- docs/reports/reviews/task-130/seat-regression-1.md
- docs/reports/reviews/task-130/seat-regression-2.md
- docs/reports/lanes/2026-12-06/mcengine130/REPORT.md (lane report naming task-130)
- docs/reports/lanes/2026-12-06/mcengine507/REPORT.md (lane report naming task-130)
### task-499 (dependency)
- docs/reports/reviews/task-499/FINDINGS-PLAN.md
- docs/reports/reviews/task-499/FOLD-CHECK.md
- docs/reports/reviews/task-499/GROUNDER-PLAN.md
- docs/reports/reviews/task-499/TRIAGE-PLAN.md
- docs/reports/reviews/task-499/seat-integration-1.md
- docs/reports/reviews/task-499/seat-reality-check-1.md
- docs/reports/reviews/task-499/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)
- docs/reports/lanes/2026-12-04/mcapp499/REPORT.md (lane report naming task-499)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-499)
### task-503 (dependency)
- docs/reports/reviews/task-503/FINDINGS-PLAN.md
- docs/reports/reviews/task-503/FOLD-CHECK.md
- docs/reports/reviews/task-503/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-503/GROUNDER-PLAN.md
- docs/reports/reviews/task-503/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-503/TRIAGE-PLAN.md
- docs/reports/reviews/task-503/seat-integration-1.md
- docs/reports/reviews/task-503/seat-reality-check-1.md
- docs/reports/reviews/task-503/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcreport503/REPORT.md (lane report naming task-503)
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-503)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-503)
- docs/reports/lanes/2026-12-08/mcreport521/REPORT.md (lane report naming task-503)
### task-345 (dependency)
- docs/reports/reviews/task-345/FINDINGS-PLAN.md
- docs/reports/reviews/task-345/FOLD-CHECK.md
- docs/reports/reviews/task-345/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-345/GROUNDER-PLAN.md
- docs/reports/reviews/task-345/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-345/TRIAGE-PLAN.md
- docs/reports/reviews/task-345/seat-integration-1.md
- docs/reports/reviews/task-345/seat-integration-2.md
- docs/reports/reviews/task-345/seat-reality-check-1.md
- docs/reports/reviews/task-345/seat-reality-check-2.md
- docs/reports/reviews/task-345/seat-regression-1.md
- docs/reports/reviews/task-345/seat-regression-2.md
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-20/BL-V2LIST/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-345)
### task-520 (dependency)
- docs/reports/reviews/task-520/FINDINGS-PLAN.md
- docs/reports/reviews/task-520/FOLD-CHECK-2.md
- docs/reports/reviews/task-520/FOLD-CHECK.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-520/GROUNDER-PLAN.md
- docs/reports/reviews/task-520/REFRESH-PLAN-1.md
- docs/reports/reviews/task-520/TRIAGE-PLAN.md
- docs/reports/reviews/task-520/seat-integration-1.md
- docs/reports/reviews/task-520/seat-reality-check-1.md
- docs/reports/reviews/task-520/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-11/mcreport520/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-11/mcreport525/REPORT.md (lane report naming task-520)

## Dependencies
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
- task-508 McEngine: houseplex with fewer than 2 units is not buildable, the floor on the headline floor area behind its own switch, with the stored minimum houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763) · status: BUILT
  final summary: task-508 (MB-118, MF-118), lane mcengine508, sessions 1 to 12. Build commit D 7cdc9f5e9 on prereg 1 ed18c3ea3 and prereg 2 78bd0b30c (MB-118), after the capture records row 9617ed84d (RR-0791): the houseplex unit floor on gfa_max_m2 (800.50(181)) behind formula:unit_count:increment_3, the stored minimum houseplex_min_units = 2 with migration 339 (written; applied only on the test stack for the capture and undone; dev waits for the operator typed GO, task-143), seed row, descriptor and grandfather entries, catalogue setting, Spec 78 and Spec 131 LC-65 notes, the named re-pins, the regenerated report files and the four capture files (golden 25 = key, 150 of 150 cells). Then the P7 named re-pin 8bc532fef and the 29 scorecard refresh 354274f68 (D-91); station PASS on 354274f68. Output review round 1 inputs ba61298cf, outputs and FINDINGS 74d1c0e6f; round 1 fix 4dc3ee369 (card note, docs only). Board merge 80ef23f5a of the named board commit b0338f0d2 (RR-0806, RR-0807; Spec 137 section 7.4). Station on 80ef23f5a: the first run failed one suite test this card does not touch (STATION-1.fail, the fixture-copy ENOENT of src/tests/backlog/backlog-lane.logic.test.ts) and one re-run with nothing changed PASSED (STATION.pass, 477e529c9), ruled acceptable by the round 2 grounder Wren-Rule-O508b on the mcfix513 precedent. Output review round 2 over the whole merged range: inputs b0be2b2a6, outputs and FINDINGS da32f1782. All commits through the real hooks, none bypassed; no push by the lane.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/GROUNDER.md (round 1 as ruled by Marten-Rule-O508, outputs at 74d1c0e6f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-04/mcengine508/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine508/TRIAGE.md
- task-130 3.1 Houseplex with fewer than 2 units: catalogue row change behind its own switch sets... · status: BUILT
  final summary: Work commits on wf2/mcengine130: c37d0a266 (A, prereg-MF-117-1 round 242, MF-117 panel), 23a56326a (B, prereg-MB-117-1 round 243), a76f2aa7c (prereg-MB-117-2 round 250, rules [M-199] only; grounder Knot-Rule-S130 remedy for the gate refusal FAIL:C:not-ruled), 7441fe00f (D: the four suite rows suite_interior_sqm, host_interior_sqm, suite_interior_pitched_sqm, host_interior_pitched_sqm on house_with_secondary_suite at increment 6 with their own formula switches, fitted_family.headline_pairing, four switches, four labels, Spec 78 and 69a notes, increment6-suite-size and the increment5-fitted-family P1, R5 and ridge locks, the named re-pins, the generators with every --check green, MB-117 panel, loop record round-91; red at C 45 failures red.out, green at D 136/136 green.out), a8d2dcaff (the increment2-revisions:172 flat-tag re-pin, 21 to 23 ids, plan correction by Knot-Rule-S130; green-repin.out). Station PASS on a8d2dcaff. Output review round 1: code-review lens in three parts (170,280 characters; size RR-0825, parts RR-0835), 15 findings; grounder Stint-Rule-O130: 8 CONFIRMED all LOW or NIT pile, 7 REJECTED; outcomes check: checked 8 ids. Deviations on the card: plan section 4 golden sentence, prereg 2, the increment2-revisions re-pin, switches ship on. DoD #6 (the queue rows) is the orchestrator's at the fold.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-12-06/mcengine130/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcengine130/TRIAGE.md
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: BUILT
  final summary: Landed on wf2/mcapp499: 59a0675ff commit 0; 62a00a4cc D; 571b98b61 F and 88b8b03d4 its fix; 5293c39f2 RR-0784 note; 3b15c696e W (the report screen mounts the loading animation) and a7ea6996d its fix; 259b41cd1 N (spec notes, Spec 136 regenerated); 754b094da L (stage line widths); f0a1fec9b output review round 1 records (code-review lens, 5 parts, 21 findings); 3ba533625 the test-only fix of out-code-review-p2#2; 87ffe1561 STATION.pass of 3ba533625. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: D, F, W and L red/green files in docs/reports/lanes/2026-12-04/mcapp499/. Station PASS on 3ba533625 (every step rc=0; mobile-tests 84 suites, 1397 tests); only records changed after it. Grounder Finch-Rule-O499 (separate): 14 CONFIRMED, 7 REJECTED (the HIGH p3#1 rejected, reason on the card); outcomes pre-check rc=0, 14 ids. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366; check-lane-close.mjs:606-617). DoD 1 plan section 1; 2 and 3 the red/green files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 plan Principles line. OPEN: Step M, the frame rate on the operator's iPhone (RR-0771 C, 30 frames a second), is the operator's own step; fps.out says not run; no figure invented.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
out-code-review-p2#2 MED fixed 3ba5336
- task-503 Option 1 on the report page: bind the fitted house figures once card B (task-495) lands and the dev re-run has run · status: BUILT
  final summary: Work commits on wf2/mcreport503: 968fdeed1 (C0, prereg-MF-113-2, round 247), 71ea15b22 (C1, Option 1 bound to the pitched fitted rows: 16 value parts, T1 to T9 red then green through the hook, c1-red.out 20 failed, c1-green.out 308 passed), 879ad714b (C2, Option 5 Garden Suite + Detached House, Option 6 Laneway Suite + Detached House, side label Main wall height, phone copies, regenerations, Spec 126 note; N1 and N4 red then green, c2-red.out and c2-green.out; N2 and N3 green by the station's mobile-tests step). Hooks green on every commit; STATION PASS on 879ad714b (every step rc=0). Output review round 1 (records 7a16d5657): the code-review lens on the whole range in one part, 2 MED findings, both REJECTED by grounder Avocet-Rule-O503; no fix, no round 2. Principles served: standardization (the Option 2 twin form and one length rule), accuracy (every value read from its stored field, the null dash when absent), understandability (the ruled names and draft v3 label). DoD #6 (queue row) is left to the orchestrator on the board; the fold waits for the dev read of lot 173273 (RR-0786).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-06/mcreport503/GROUNDER.md; triage none (both findings REJECTED, no CONFIRMED or CONFLICT id)
- task-345 Report page schema: every gap in the approved report gets its task, shown in one generated table (summary, lot information, Options 1 to 8, footer). Task-67 is joined into this card. · status: BUILT
  final summary: task-345 (MF-120), lane mcreport345. Commit 0 96c3c9395 (prereg-MF-120-1, round 253); commit 1 4912fe9a4: every waiting part and owed entry of report-page.json carries a task tag, 73 owed entries join the owed list, report-schema.mjs prints Report gaps by section with the count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap over 171 rows; the design-fit proof row (task-67 joined) has blockedBy [] with its reason; page goldens and the landing sample re-captured by fingerprint only; commit 2 b84844317: the Spec 126 dated note. Tests first (red.out, green.out; hooks GATE OK). Station PASS on b84844317. Nothing retired (RR-0868). Output review round 1 in two parts: 5 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
- task-520 Sides and the By-laws that apply list in the size sheet (Options 1 to 4) · status: BUILT
  final summary: task-520 (card B, MF-125), lane mcreport520, BUILT. C0 ced3eeaa9 (prereg and panel); C1 fa0de2c81 (the bylaw_results source FE-68, its contract and view resolver, the by-law read on the admin preview, the customer read and the computed page, Sides on the Option 1 and 2 faces); C2 51312e667 (the By-laws that apply list on Options 1 and 2, web, admin preview and phone); station fixes a3657afc3, a05379050, 7aebec780; round 1 fixes cce73f342; STATION PASS 7aebec780 and 27e38384e; every commit through the real hooks. Open: AC1 and AC4 live data (a real lot on a stack with migration 329 and the by-law night), AC7 real device and browser, AC10 and DoD 2 the phone red (unproven). Report: docs/reports/lanes/2026-12-11/mcreport520/REPORT.md.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/GROUNDER-round1-as-committed-cce73f342.md (round 1 as ruled, Sonnet-Out-G520R1, outputs at 54ed5c293, fix cce73f342); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/TRIAGE-round1-as-committed-cce73f342.md
Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-11/mcreport520/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mcreport520/TRIAGE.md
