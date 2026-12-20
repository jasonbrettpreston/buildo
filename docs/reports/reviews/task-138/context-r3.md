# Review context for task-138 (R6-CARD) written 2026-12-20 by backlog-brief.mjs (round 3)

## Task
task-138 R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed element...
status: RUNNING · milestone: m-8 · assignee: @lane-mcreno138 · labels: 6c, plan:R6-CARD, evidence:planned, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:FIT, comp:BLD, comp:HS, comp:STO, R09, LANE-REPORT

## Description
Full title: R6-CARD The six renovation options in the report, on the phone and the web: Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning, each built in the full standard option form, with task-137's words, the picture places and the landing sample (card one of four, RR-1226)

What it builds: Option 7 becomes Addition Back and five new option sections follow it, before Option 8. Each has the standard parts in the standard order (RR-1225): the title, the Most space tag, the main picture and concept gallery, the Size and Cost tiles with See details and their two sheets, the By-law variances heading and the neighbours question. No option number (the mock has none). No Can you build bigger? block now (RR-1222 item 2; owed to task-276). A renovation option is shown only when the lot has a stored row for it; a cost reads Not yet evaluated (RR-1198) until the cost run exists. Nothing is blurred, on the phone or the web (RR-1218, RR-1222 item 5). The words are the five new names, the six tile suffixes (the spoken name inside each See details button) and the renovation Size and (up to) tile texts. The six picture places are bound to their sections; no stored picture key is renamed. One Sponsored slot is placed after the group. The landing sample follows the report and shows the six (RR-1227). Tracked Lots gains the five new option names.

Not on this card: the From above and From the side views and the seven Back rows (task-554, built next); the house-details route and stored entry (task-555); the form, the flags and the before-details state (task-556); category chips, counts and the locked flag (Card B); Locked and Unlocked chips, the renovation loader and its models (C2, task-537); the report layout (Card D).

Design sources: the phone mock v25, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html (names, suffixes and figures; v25 has the views corrected, RR-1225). For the web, the six are the standard option form of RR-1225 with the phone mock's names; candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, draws one renovation option only (RR-1070). Mock numbers are illustrative.

After this card alone no lot shows a renovation option: the six stay hidden until a lot has stored house details (RR-1228), so the page, the summary and the rail are today's report without the old Option 7; the goldens, the new renovation state and the landing sample show the six with their data.

Files: backlog/tasks/task-138 - R6-CARD-Renovation-card-section-RA-RI-RB-RE-RF-UB-excluded-until-a-designed-element....md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-141-1.json, docs/reports/panels/MF-141.json, docs/reports/red-evidence/MF-141/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/lib/surfaces/report/core.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/parcels/lookup-flow.ts, src/components/report/ReportPage.tsx, src/components/surfaces/web/sampleScene.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/generated/surfaces/mobile_tracked_lots.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-roof-pair.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/mobile_tracked_lots/

## Acceptance criteria
- #1 The page table holds six renovation option sections in the order o7, o9, o10, o11, o12, o13, before o8, each with its scenario and size field as PLAN-138-v2 section 2 lists them; o7 and o8 keep their ids, and no stored picture key, favourite or neighbours contract entry is renamed.
- #2 Each of the six carries the standard option parts of PLAN-138-v2 section 3.1 in the standard order, on web and phone, with See details on both tiles and both sheets; each difference from Option 1 is one the plan names with its ruling or its owed row.
- #3 No part of any renovation section is blurred on the web or the phone, and no renovation blur class is added (RR-1218, RR-1222 item 5).
- #4 No renovation option shows an option number; the texts option.o7.label and option.o7.number are removed; the summary, the rail, the gallery and the favourite heart draw and name a section that has no number.
- #5 No Can you build bigger? part is on any of the six; three owed entries tagged task-276 exist for o7, o9 and o10 (RR-1222 item 2).
- #6 The words are page texts: the five new titles, the six tile suffixes as the spoken name inside each See details button (never drawn), and the renovation Size and (up to) tile texts; the one waiting phrase is Not yet evaluated (RR-1198).
- #7 The six picture places of report-images.json are bound to their sections with pick fixed and no drawn_by task-138; mainKeyOf returns each section's key; a picture's label falls back to the title and never throws.
- #8 With no stored renovation rows all six are in response.hidden and send no size key; a computed row shows the option with its size in feet and metres as the server formats it, a not_applicable row hides it and a not_evaluated row shows it waiting; each is pinned by a test with a planted twin seen to fail; the nine existing golden states hide the six as a real response does.
- #9 The owed entries REN, REN-UB and RIMG are removed; R+24 is retagged to task-556; six view entries are tagged task-554; task-138 leaves PINNED_OWNERS in the same commit; no NO TASK gap is added.
- #10 One Sponsored slot, the declared renovation_section, is placed after the sixth renovation option and inside no option; the no-ad golden state holds no value for it.
- #11 The operator looks, on the web first and on the phone (Pixel 8), using the new state for the six: the six options with titles and no number; the See details sheets of the six; the Back Size tile and sheet row; the tile labels Size (up to) and Total build cost (the cost label of Options 1 to 8, RR-1181, RR-1192); the size tile's dash where the mock draws the phrase (RR-1211); Option 8 keeping its number 8 after six unnumbered cards; the one Sponsored slot after the group; that the phone shows no renovation option before house details; and in the landing sample the thirteen options, the fold scale of the cover, the five cells drawing the existing house, o5, o6 and o8 as clones, and the authored o9 figures (920 sq ft, 85 m2, $644,000), for which the mock gives no figure.
- #12 The landing sample shows the six renovation options as own sections with the mock v25 figures, holds no pending part, and its pins are re-pinned by exact ids; the dated line on RR-0609 is added with the prior text kept.
- #13 Every pin of PLAN-138-v2 section 5 is re-pinned with the prior pin in a dated comment, each changed test title keeps its prior title in that comment, and the roof-pair digest covers o1, o2, o5 and o6 with its value from the C1 run.
- #14 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, rule-lists page, the phone golden with its props written, tracked-golden-capture, emit-mobile-surfaces and generate-surface-registry.
- #15 Spec records: a new Spec 135 row records the six renovation sections, the shown rule, Option 8's kept number and the removed Option 7 bigger parts; Spec 136 and the rule map are regenerated; Spec 126 gains one dated note (prior text kept).
- #16 The owed rows of PLAN-138-v2 section 9 are each on an existing card before close, or in the form section 9 gives for a row with no open card (RR-1018).
- #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-141, the prereg and the panel record; the plan review and the output review run as for any regular card, the output review under the 380,000 bound (RR-1229).
- #18 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15); e and f are db tests, not run here.
- #19 Tracked Lots names every option a favourite can hold: the F17 content has a name for o9 to o13, a favourite on any of them draws its option line, and the unknown-option cases use o14.
- #20 Every stored report is recomputed on its next read because the record shape moves (eight types, 31 fields); the moved-shape tests stay unchanged and the count pin is re-pinned.

## Implementation Plan
PLAN-138-v2
task-138 (MF-141), regular path, card one of four built in a row (RR-1226). Option 7 becomes six renovation option sections on the phone and the web, each in the full standard option form (RR-1225) with See details on both tiles and both sheets, with task-137's words, the picture places, the landing sample and the owed-entry changes. A renovation option is shown only when the lot has a stored row for it (RR-1228); with no house details the six are hidden. The From above and From the side views and the Back figures are task-554. The house-details server side is task-555. The form, the flags and the before-details state are task-556. No new component, route, migration or section kind. This version folds the round 1 ruling (GROUNDER-PLAN.md, RULINGS 1 to 7) and the ten rulings on its open points.

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

0. Head, order, ids
- Head: 488c5264c (wf2/board). The code cites were read at fd2528b20 and re-read where this version changes them; no src, scripts or mobile path changed since fd2528b20 (the commits between are records only).
- Trap 4: the mock lanes write in ~/Buildo-scratch only; no repo file cited here is under a live lane (re-check at launch).
- Order: task-138, task-554, task-555, task-556, then Card B. Never side by side. A card whose plan review is done is built before another card's plan work (RR-1229).
- Ids: MF-141, FE-71, prereg round 281, claimed in the ledger. The plan claims MF-141 and FE-71.
- The other three cards hold MF-142 to MF-144, FE-72 to FE-74, rounds 282 to 284; task-555 also holds migration 347 and census ref S-103.
- The queue row is the orchestrator's, written at launch and at fold. The lane does not edit .cursor/MCFRONTEND-QUEUE.md.
- task-554, task-555 and task-556 are registered, so the page table may name task-554 and task-556 as owners (section 5 row 1).
- task-191 is BUILT (its rows reno_back_* are in the catalogue and in the cost lines, parcel-cost.js:416-421); the card's dependencies line gains TASK-191 by the card tool.

1. Rules quoted first
Ruling: RR-1222 "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."
Ruling: RR-1225 "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"
Ruling: RR-1226 "great! splitting it is fine.. but you should just do it now"
Ruling: RR-1218 "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"
Ruling: RR-1220 "My preference is preplanned checklists and gathering all the files in advance to get the process right."
Ruling: RR-1223 "Please begin and follow the process and avoid errors - dont miss a step"
Ruling: RR-1227 "The land page sample report is just a reflection of the actual report - the report is the approved gold version"
Ruling: RR-1228 "The sample will show the report - as a user experiences it - on the phone.. what is the issue with see details - the input are required to see any renovation option as per the mock - the see details always have the inputted data"
Ruling: RR-1229 "yes and stop asking - just move forward and if there is an issue let me know.. the practice is if the review is done then we dont want to move to another cards because then we need to re do the plan work"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Addition Back/Up"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Expand Envelope · Full"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Full Gut Job"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Basement Reno · With Underpinning"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Basement Reno · No Underpinning"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Size<span>(up to)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html "Total build cost"
- Design sources: mock v25 (names, suffixes and figures equal v24; v25 has the views corrected, RR-1225). Candidate 5 draws one renovation option (Option 7 Renovation (Back)), so the six web sections are the standard option form of RR-1225 with the phone mock's names; the web look is the first item of acceptance 11.
- Rules served: fe.05 (no maths in the UI), fe.06 (not_evaluated always shown), fe.07 (same on every target), fe.15 (the proof canaries), fe.18 (every field binds a declared source), fe.24 (a catalogue row reaches every target with no front-end code), fe.41 (summary items are references), fe.44 (metric stored, both units sent), fe.48 (a mock is a design input), fe.56 (locks proven red).
- Boundary (Engineering Standards 10.2): the scripts/ paths of the Files line are surface seed data and a prereg record, not pipeline scripts or migrations; no script or lib file is edited except the capture's state lists and its sample rules (3.6), the generators and capture are run; the same reading as tasks 551 to 553.

2. The ids (settled)
- Decision: o7 stays and becomes Addition Back; five new section ids o9, o10, o11, o12, o13 follow it in table order, before o8. Page order: o1 to o6, o7, o9 to o13, o8.

| id | Name | scenario (building type) | size.value field | catalogue row (layer3-catalogue.json line) | stored picture key (unchanged) |
|---|---|---|---|---|---|
| o7 | Addition Back (exists, page-text.json:209) | renovation_addition | reno_back_gfa_m2 | 348 | o7/renovation_addition/back |
| o9 | Addition Back/Up | renovation_addition | reno_addition_gfa_m2 | 353 | o7/renovation_addition/back_and_up |
| o10 | Expand Envelope · Full | renovation_expand | reno_expand_gain_m2 | 355 | o7/renovation_expand |
| o11 | Full Gut Job | renovation_interior | reno_existing_gfa_m2 | 345 | o7/renovation_interior |
| o12 | Basement Reno · With Underpinning | renovation_basement_underpinned | reno_basement_underpinned_m2 | 365 | o7/renovation_basement_underpinned |
| o13 | Basement Reno · No Underpinning | renovation_basement_finish | reno_basement_finish_m2 | 364 | o7/renovation_basement_finish |

- The table has a column naming each size field's catalogue row; each field is declared once in report-v2.decl.json; a missing row is a STOP (RR-FIELD at the first build). The same fields are the cost lines' own (scripts/lib/parcel-cost.js:416-421).
- Why this breaks least: o7 is held by stored things a rename would orphan.
  - The six picture keys are media_assets.scenario_key values (pictures.ts PICTURES_SQL), listed in scripts/surfaces/_schema/media-contract.json:91-96.
  - The neighbours contract names o7 (scripts/surfaces/_schema/coa-neighbours-contract.json:70).
  - A stored favourite may name o7 (user_tracked_lots.favourite_scenario_key, migrations/335:25; the closed list is pageOptionIds, src/lib/parcels/tracked.ts:64).
- The picture key strings do not change. In report-images.json :183-233 only the `option` member of the five non-Back rows moves to its section id, `pick` becomes fixed, and `drawn_by: task-138` is removed on all six.
- Two sections share the building type renovation_addition, as o1 and o2 share detached_house. The binding is by section and key (project.ts:266-275, :296); test T3 pins it.
- Two-digit ids: regex pins that assume one digit are widened to one or more digits (section 5 rows 18, 26 and 55).

3. What is built
3.1 The part list of each of the six sections (RULING 2; RR-1225). The six carry the full standard form of Option 1 for the roles that have data or a waiting value. The roles below are the one list, in the order of kinds.option, and T2 reads it:
1. title; tag (the Most space tag, flag most_space_oN). No label and no number (acceptance 4).
2. the concept gallery gal.region, gal.concepts, gal.prev, gal.next, gal.dock, gal.slides (flags gal_o7, gal_o9 to gal_o13). The main picture is the frame the response images draw; it is not a part.
3. Size tile: size.badge (bound to the option's size field, rule confidence, as o1; it reads the stored computed row's switches (project.ts:462, :689); a row whose switches carry no confidence word sends no key and draws the dash), size.label, size.sub, size.suffix (new), size.value (bound to the field of section 2), size.unit, size.m2, size.button (See details), size.count. The server sends the three keys o.size.value, o.size.unit and o.size.m2 (sq ft, its unit and metres, by the area rules of the declared field, metric stored).
4. Cost tile: cost.label, cost.sub, cost.value (pending, task-277), cost.button (See details), cost.suffix (new).
5. Size sheet (flags sheet_oN, reason_oN, exception_oN declared for the six): size.panel.h, size.panel.why, size.panel.notes_h, size.panel.notes for the reason (rule reason_text, field permitted, as o1) and for the exception note (rule exception_note on parcels exception_number, as o1); sheet_oN, reason_oN and exception_oN are declared in the table's flag list and set by the loop at project.ts:733-737 with no code change there; size.panel.all, rows Heritage, Ravine protection area, Corner lot and Max build size (size.row.label and size.row.value, the o1 bindings, the Max build size row on the size field), size.panel.ver, size.panel.hide. The o1 rows that describe a fitted new building (Storeys, Height, Footprint, setbacks, Homes and the like) are not carried: no value is stored for a renovation.
6. Cost sheet: cost.panel.h, the five cost.row pairs (pending, task-277), cost.panel.note, cost.panel.ver, cost.panel.hide, as o1.
7. var_label, nbr.q, nbr.answer (o7 keeps its bound pair and its flags; o9 to o13 carry the one pending part of the o6 and o8 form, tagged task-276).
- The tile suffix. size.suffix and cost.suffix are the two new roles: the spoken name inside the See details button of each tile, never drawn. Named reason: the mock puts the option's name inside both See details buttons as visually hidden text, and no existing role carries a button's spoken name. Each is a content part of the text tile.size.suffix.<o>.
  - Web: PanelButton and PanelLink (ReportPage.tsx:129, :143) render the part as an sr-only span after the See details text (the class the page already uses at :379, :422, :519).
  - Phone: the Button gets an accessibilityLabel built from the two parts in the form the heart's name is built (ReportBinding.tsx:404, a text with vars), through one new page text tile.see_named, "{see}{suffix}", which has no digit.
- Back rows. Back Size is the o7 tile and the o7 sheet's Max build size row (built here). The seven other rows (Addition, Width, Rear, Footprint, Storeys, Height, Main wall height) sit on the From above and From the side views of o7 and as rows of its size sheet, built by task-554 (its acceptance 2).
- Not carried here, each on its card:
  - lotview.*, above.*, side.* and view.picture (From above, From the side, the Back rows): task-554 (six owed entries, brief B17, in the form of the o8 B17 entry).
  - the Existing house heading, the prompt and the form: task-556. The entry route: task-555.
  - bp.* (See blueprint): owed 9.4, task-126.
  - bigger.* (Can you build bigger?): task-276 (RR-1222 item 2). The o7 bigger.q and bigger.answer parts (:5154-5163) are removed; three owed entries (brief B12) tagged task-276 for o7, o9, o10.
  - nbr.recent, nbr.swipe, nbr.scroll and nbr.projects (the strip): owed 9.6, task-276.
  - the By-laws that apply list (bylaws.*) on the six sheets: owed 9.5.
  - a Sponsored line inside every option: owed 9.7.
  - the renovation animation models of the cover: task-537.
- The o7 label and number parts and their two texts are removed.
- Ad slot: one `ad` section (id ad_reno) after o13, in the ad_o2 form (:2645-2650), binding the declared slot renovation_section (report-v2.decl.json :2489-2494; ad-contract.json :4). The projection sends no ad value today. ad_reno has no scenario and no after_option, so with the six hidden a creative would draw between o6 and o8: the serving rule (a renovation_section creative only with at least one shown renovation option) joins owed row 9.7 with the ad serving.
- Favourite heart: on all six (host state); pageOptionIds grows from the table. Its spoken name is in 3.6.
- Tile labels (RR-1181: the mock's wording wins; RR-0960). The six carry size.label "Size" with size.sub "(up to)" (two new page texts without digits: tile.reno.size.label, tile.reno.size.sub; the mock v25 renovation tiles read Size<span>(up to) and its LABELS table holds "tile.size":"Size" and "tile.up":"(up to)"). The cost tile reuses tile.cost.label "Total build cost" and tile.cost.sub "(estimate)": the mock's LABELS table gives "tile.cost.label" mock "Total build cost" (app "Cost to Build"), the wording RR-1181 and RR-1192 item 1 chose. Options 1 to 8 are unchanged. Named at acceptance 11.
- The size.sub role exists (kinds.option, report-page.json:309) and both targets draw it (ReportPage.tsx:173, ReportBinding.tsx:191), so the tile texts need no renderer edit.

3.2 Waiting parts. A figure with no value yet is a pending part with `pending: available` (Not yet evaluated, page-text.json:184, RR-1198), a `task` tag and a `why`; a bound size with no stored value draws the dash (RR-1211).
- cost.value and the five cost.row values on all six: task-277 (the o7 tag "task-277, task-138" loses task-138).
- nbr.answer of o9 to o13: task-276, in the o6 and o8 form (:5084-5088), the renovation neighbours families being its nearest owner (9.6).
- The dash arises in one state only (RULING 4): a row exists with status not_evaluated (house details entered, a figure the engine cannot give; the mock's Back and up). Then size.value is a bound part with no key and draws the ruled dash (core.ts:814), the cost draws the waiting phrase and the badge, a bound part with no key, draws the dash (core.ts:814), and the summary item reads the not_evaluated text. The mock draws the phrase on that size tile; the departure is named at acceptance 11 and is the RR-1211 owed producer change (telling waiting from none), an owed row with no card until the operator asks. Option 7's size tile changes from the phrase to the dash for that state. No lot reaches it before task-556.

3.3 When a renovation option is shown, hidden or not evaluated (RULING 1), and what a user sees
- MAXBLD_WEB_LIVE (maxbld-web.ts:22) guards the web page route only (page.tsx:18). The phone reads the same projection through route.ts:117, which has no such gate, so the states below are what a phone user sees.
- The rule uses the existing mechanisms only (the hidden list, HIDDEN_STATES, the stored status of the option's own size row), in the shown_as loop of project.ts:600-614. For an option whose building_type is in building-types.json renovation.ids, the status read is that of the stored row of the option's own size field (the field_id of its o.size.value catalogue binding, the lookup the Most space block already makes at :709) in place of the permitted row, and computed plays the part permitted plays. Reason for the rule: renovation types hold only their size rows, never a permitted row (layer3-catalogue.json:238 lists three types), so by today's code no renovation option could ever be shown.
  - no stored row for that field (every lot with no house details): hidden. It is in response.hidden, sends no size key and no flag, and core.ts drops it from the page, the summary count, the rail and the heart list; reason null.
  - computed: shown. It joins shownPermitted: its size is sent in feet and metres, it competes for Most space, and it is a valid favourite.
  - not_applicable (task-191: no_back_room, back_below_min_depth): hidden, by HIDDEN_STATES as today.
  - not_evaluated: shown as not evaluated, in response.not_evaluated, no size key, the reason from the stored row through the existing status texts (seed-report-v2.mjs:644-657) by its reason_text part. The six reason_text parts stay on field permitted (project.ts:264 and report-honest-k2b.logic.test.ts:111, :126-129 stay unchanged); the reader at :651-657 takes, for an option whose building_type is in renovation.ids, the stored row of the option's own size field in place of the part's field.
  - a gated lot keeps its guard (a gated lot with a renovation row is not_evaluated, with no row hidden); an out-of-window lot with a computed row is not_evaluated by the existing :607 line.
- After this card alone: no lot has a renovation row until task-555 and task-556 write one (scripts/lib/compute/maxbld/renovation.js:16-20: no owner entry, no renovation row). So the six are hidden for every lot, and the report is today's report without the old Option 7: the page and the summary count 7 options. This changes today's phone page (Option 7 with its waiting tiles leaves) and is exactly RR-1228.
- The See details reason of a shown renovation option is the stored reason of its own size row through the existing status texts; no sentence asks for an entry (RR-1228). The two needs_user_input sentences cannot show for an entered house: task-555 requires all three fields.
- The goldens: the new renovation state and the landing sample carry authored responses with the six shown and the data entered. Each of the nine existing page states (PAGE_STATES: v21, entry_off, entered, entered_used, lot_view_drawn, lot_view_shape, lot_view_edges, lot_view_unevaluated, gallery) gains by hand, in the response_fixture member of each of its four target files, hidden: ["o7","o9","o10","o11","o12","o13"], because a real response for a lot with no stored renovation rows sends exactly that (RULING 1, RR-1228). The capture never writes response_fixture (report-page-capture.ts:4-5, :39-45). Precedent: b372fd220 added flags by hand. Those states draw seven options; renovation draws thirteen. The goldens, the mobile views, the props and the fingerprints are regenerated and each --check passes.
- Option 7's tiles, sheets and neighbours answer, drawn in the nine existing states today, are covered by the renovation state from this card on.
- Stored reports: Option 7 has no scenario today. With the six scenarios and their bound fields, RECORD_TYPES (project.ts:471) grows from three to eight and RECORD_FIELDS (:473) from 25 to 31, so RECORD_SHAPE_SHA (:475) moves and every stored report is recomputed on its next read, as at task-503 and task-132. No code of report-record.ts changes.
- Nothing is blurred and nothing is broken.

3.4 Words (task-137's, built here). New page-text.json keys:
- option.o9.title to option.o13.title (the five names of section 2).
- tile.size.suffix.o7, .o9, .o10, .o11, .o12, .o13: ": Back", ": Back and up", ": Expand to the full envelope", ": Gut job (envelope unchanged)", ": Basement underpinning", ": Basement renovation (no underpinning)". Each is the content of two parts, size.suffix and cost.suffix, the spoken name inside the See details button of each tile, never drawn.
- tile.see_named; tile.reno.size.label "Size", tile.reno.size.sub "(up to)" (3.1).
- Removed: option.o7.label, option.o7.number.
- task-137's other items: the needs_input and update_pending words are retired by its note (the mock draws neither), and no_coa_form stays the stored CoA status (task-276).
- Not here: Addition and the reason words (task-554); the form and prompt words (task-556); chip words and counts (Card B); Locked and Unlocked (C2, task-537).
- One mobile content file moves: F17 mobile_tracked_lots gains five option names; emit-mobile-surfaces and tracked-golden-capture are run with --write, then --check.

3.5 Pictures (RR-1049, RR-1163)
- mainKeyOf (pictures.ts:74-83) returns the fixed key of each section once the rows carry the section id. Its header comment (:71-72) is rewritten.
- No renovation section has the side.storeys part in this card; the part belongs to From the side (task-554 binds o7's fitted reno_back_storeys, its acceptance 7; task-556 brings the entered storeys of the other five). The two-storey default is the operator's proposal, not a rule (card note of 2026-12-20) and is not built: no renovation option is shown before the house details exist, and the six read their fixed picture keys, which draw the empty stage where no picture is stored. T8 pins that with a null storeys fact each of the six reads its fixed key.
- Whether pictures follow RR-1039's half-storey rule (1.5 picks 2, 2.5 picks 3) is built where entered storeys first reach the picture facts: task-556 (pictures.ts wholeOrNull reads a half step as null today; its Files line holds pictures.ts and report-pictures.logic.test.ts). This card changes neither.
- pictureLabelOf (new pure export of pictures.ts) returns the label text, else the title text, else the empty string, and never throws. core.ts:477 drops the single picture with an empty label and the other options' pictures still draw. A throw would land in the catch at pictures.ts:310 and drop every picture of the lot.

3.6 Code
- src/lib/report-projection/project.ts: the rule of 3.3 in the shown_as loop (:600-614); the reason read at :651-657 takes the option's own size field for a renovation type (the part stays on permitted, so the guard at :264 stands); the comment at :140.
- src/lib/surfaces/report/core.ts:
  - kinds.option gains size.suffix and cost.suffix.
  - The gallery {label} fill takes the title text only when the table section has zero label parts and exactly one built title part; two labels, or no label and no title, still push RR-PAGE (:862).
  - A summary item of a section with no label part carries the name only.
  - The gal flags come from the table (:666 already loops the declared flags).
- src/lib/report-projection/pictures.ts: the comment at :71-72 and pictureLabelOf.
- src/lib/parcels/lookup-flow.ts: :174 labelOf calls pictureLabelOf and :35 imports it.
- src/components/report/ReportPage.tsx:
  - Option and Tile draw a section with no label or number part.
  - PanelButton and PanelLink draw the suffix as an sr-only span.
  - The rail and the summary draw one SummaryItem (:599-): with no item.label it draws title, max, value and unit.
  - Heart takes the label part, else the title part.
- mobile/src/components/surfaces/ReportBinding.tsx: option() tolerates no label or number; the two See details buttons take the spoken name; heartButton (:403-404) takes the label part, else the title part, so the spoken name is Mark as favourite, Addition Back. :1085 STORY_OPTION_KEYS is the loader's and stays. No class is added: the suffix is not drawn and size.sub and cost.sub draw through the existing sub place (:191).
- scripts/surfaces/report-page-capture.ts:
  - PAGE_STATES (:31) gains `renovation` and MOBILE_PAGE_STATES (:174) gains page_renovation, which reads renovation.mobile.json as page_gallery reads gallery.mobile.json. The new state's four goldens are hand-authored files before the capture.
  - MOBILE_PAGE_STATES.page_option_hidden (:176) keeps the six hidden: hidden: [...(r.hidden), 'o1'], with a dated comment holding the prior form hidden: ['o1'].
  - The summary rebuild (:134-141): the label ref is skipped when the option's built section holds no label part; every other missing ref still throws.
  - page_no_ad (:178): page_no_ad also nulls every declared ad slot field read from the table's ad sections, not by a hand list (the slot renovation_section has no ad_ prefix).
  - The dated RR-0609 line at :59 (3.7).
- src/components/surfaces/web/sampleScene.ts:
  - sceneOptionsOf (:22-40) groups the summary's parts by their option id, not at each item.label.
  - An option's number is the number in its id, not its place (:37, :54).
  - Only an option that has a size and a model in specsAll is built (the eight of today); :19-20 states this discriminator in the dated form.
  - fillThumbs (:463-470), the angle and model lookups (:454, :499, :505, :608) and optFrame (:553-559) take that number.
  - :607: a cell of an option with no model (o9 to o13) draws thumbSVG(0), the existing house (specsAll()[0]), which every renovation starts from.
  - :501-502: LAST_CELL finds the last built option by its id number, which stays 8. :497 unchanged.
- src/components/surfaces/web/LandingSampleAnimation.tsx: :73 draws the rc-go span only when a label exists; the dated line at :6.
- No new component (existing: Text, View, Image (expo-image), Svg and Button in SurfaceRenderer.tsx:36; the web Tile, Gallery and Frames).

3.7 Landing sample (RULING 3; RR-1227, RR-1228; trap 5)
- Own sections: o7 loses from and scenario; o9 to o13 are own sections; none is a clone of o1. o5, o6 and o8 stay the clones they are (a standing difference of the sample from the table, named for the look). The six carry the parts of 3.1, so no label, number, bigger.* or view part.
- The sample holds no pending part, no "not yet" text and no empty text (web-landing.logic.test.ts:406-408, RR-0604), so every waiting part of the six takes an illustrative fill.
- The figures, from mock v25 (sizes in sq ft, costs in the sample's money form): o7 540 and $378,000; o10 1,180 and $690,000; o11 1,650 and $495,000; o12 780 and $172,000; o13 780 and $86,000; the m2 parts 50, 110, 153, 72 and 72. For o9, only o9's size and cost are authored (the mock draws Not yet evaluated for Back and up): 920 sq ft, 85 m2 and $644,000, named at acceptance 11 with the sentence that the mock gives no figure.
- The fills are the real keys the first capture run names (the capture refuses every pending part and dash and names it). Expected: size.value, size.m2, size.badge, the Max build size row value, cost.value, the cost.row values B10.1 to B10.3, and nbr.answer on o9 to o13; the other cost and size.panel parts take the common fills. The summary heading fill (:11) becomes "13 options". The sample's response_fixture carries no concepts, so no gallery draws; it carries a renovation_section creative.
- The cover and the scene: thirteen cells in the fixed stage. The existing fit (sampleScene.ts:697) scales the cover to the stage during the fold (about 0.33 at 340 px, 0.28 at 300 px, from the CSS, not measured in a browser); no taller stage, no second pass and no landing-sample.css edit (the rule strings at web-landing.ui.test.tsx:711-717 stay). The settled state is the readable one and the fold scale is an acceptance 11 look item.
- The scene builds the eight options that have a model; the cover lists thirteen cells, five drawing the existing house. In the report part of the sample all six show with figures, and each cell with no model draws the existing house.
- RR-0609 beside thirteen. A dated line is appended, prior text kept: RR-1227 (2026-12-20) supersedes RR-0609 for the sample report's listed options only (thirteen, prior eight); RR-0609 stands for the eight animated models and the phone loader. It is added to illustrative.why (web_landing.sample.json:7), to the comments citing RR-0609 (web-landing.logic.test.ts:384, web-landing.ui.test.tsx:571, :628, :649, :664, report-page-capture.ts:59, sampleScene.ts:5 and :19-20, LandingSampleAnimation.tsx:6), and to the FE-71 row. StaticBinding.tsx:1217 is a session 9 note on what that line did then and is not edited.
- Illustrative only (fe.05).

3.8 Tracked Lots (RULING 5 item 1)
- tracked.ts:64 grows to thirteen ids with no edit. TrackedBinding.tsx:72 drops a favourite's option line with no name, so the F17 content file gains tracked.option_name_o9 to o13: Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning.
- The unknown-option cases used o9: move the unknown_option id and the :578 case to o14 (parcels-tracked.infra.test.ts:578, tracked.situations.json:446, trackedPage.behaviour.test.tsx:137, trackedScreens.golden.test.ts:201).
- The edge_rows situation is extended with favourites o9 to o13, so each new name has a golden row (screen-checks.mjs:404 refuses an orphan content key).
- The descriptor prose "(o1 to o8)" in contract_parcels_tracked_favourite.descriptor.json is untouched.

3.9 Spec records
- A new Spec 135 row FE-71: the six renovation sections (ids, scenarios, size fields, the role list, the removed number, the shown rule of 3.3, the RR-0609 dated line). It records that Option 8 keeps its number (RR-0661 Q4 stands) and that o7's bigger.q and bigger.answer, RR-0762 D2, are removed by RR-1222 item 2 and owed to task-276.
- The Next free id line (:17) moves to FE-72 by a dated note in the FE-70 note's form.
- Spec 126 gains one dated note saying the same (prior text kept). Spec 136, the rule map and rule-lists-by-kind.md are regenerated.

4. Tests first. Every new lock has a planted twin seen to fail (fe.56).
4.1 New locks, in src/tests/surfaces/report-page.logic.test.ts unless named:
- T1 the six sections exist in the order o7, o9 to o13 before o8, each kind option with its scenario of section 2. Twin: swap two.
- T2 the role list of 3.1 as data: for each of the six the role list equals the list, and the flags sheet_, reason_ and exception_ are declared for each. Twin: drop cost.button from o11.
- T3 two sections on renovation_addition bind different size fields. Twin: point o9 at reno_back_gfa_m2.
- T4 no bigger.* part on any of the six; the three task-276 owed entries exist. Twin: add bigger.q to o10.
- T5 by exact ids: a label and a number part on o1 to o6 and o8, none on o7 and o9 to o13; no text key option.o7.label or option.o7.number. Twin: restore the part. Capture twin: delete size.unit from an own section's built parts and the summary rebuild throws.
- T6 the six owed entries tagged task-554 exist, one per section. Twin: remove one.
- T7 projection (src/tests/customer-report-read.logic.test.ts), four cases built from the engine's real rows:
  - (a) no rows, and a lot with full rows for the three drawn types: the six in response.hidden, lineage shown_as hidden, no size key, no most_space flag true for them; the summary count drops by six. Twin: plant a permitted row on renovation_addition; the option must stay hidden.
  - (b) a computed row: shown, the three size keys sent with both unit strings, joins the Most space comparison. It also pins the badge both ways: planted switches [{confidence:'medium'}] send the word, switches [] send none. Twins: a not_evaluated row sends none of the three; a computed row with a hand-set value key fails.
  - (c) a not_applicable row: hidden. Twin: a planted computed row shows it.
  - (d) a not_evaluated row (reason as the engine writes it, one comma-joined string): in not_evaluated, no size key, no reason sentence, no sentence that asks for an entry. Twin: a row with a stored reason that has a status text sends that sentence and reason_oN true. Second twin: change the part's field to a size field, expect the load throw of project.ts:264.
  - The helper fullRows of src/tests/report-lot-size-rule.logic.test.ts is corrected to the same real shape.
- T8 pictures (src/tests/report-pictures.logic.test.ts): mainKeyOf of each of the six returns its key of section 2, also with a null storeys fact. Twin: an unknown option returns null.
- T9 phone totality (mobile/__tests__/reportPage.behaviour.test.tsx): every part of the six is placed or marked in the closed tree and the open tree, both sheets included, on page_renovation. Twin: a planted unplaced role throws.
- T10 web and phone parity: the new golden state renders the same parts on the four targets (re-run, not edited).
- T11 the ad section: ad_reno follows o13 and binds renovation_section. Twins: bind it to an undeclared field, expect RR-FIELD; bind it to a declared non-slot field, expect RR-SLOT. The page_no_ad state holds no renovation_section value.
- T12 pictureLabelOf (report-pictures.logic.test.ts), read as (P as Record<string, unknown>).pictureLabelOf so the type check passes before the export exists: Option 1 reads its label; each of the six reads its title. Twin: an option with neither text returns the empty string, and a read of two options still returns the other option's picture; core.ts keeps its test that an empty label is refused.
- T13 the scene (src/tests/surfaces/web-landing.ui.test.tsx): sceneOptionsOf returns the eight modelled options, o7 with label '' and name Addition Back, o8 numbered 8; the five cells with no model draw thumbSVG(0). Twin: a summary item with no item.label is not merged into the item before it.
- T14 the heart's name, web (report-page.ui.test.tsx) and phone (reportPage.behaviour.test.tsx): Mark as favourite, Addition Back. Twin: a section with neither a label nor a title part is a refusal.
- T15 the See details spoken name on both tiles of each of the six, web (the sr-only span) and phone (the accessibilityLabel); the suffix is never a visible text. Twin: a visible suffix node fails.
- T16 the page-level dash case, beside :1268: a not_evaluated renovation row draws the dash on size.value and the phrase on cost.value. Twin: the same row computed draws the value.
- T17 the gallery label fallback (src/tests/surfaces/report-gallery.logic.test.ts): zero labels and one title takes the title. Twins: two labels push RR-PAGE; no label and no title push RR-PAGE.
- T18 Tracked Lots: every id of pageOptionIds has a name (parcels-tracked.infra.test.ts:405-410); a favourite on o9 to o13 draws its option line; o14 is the unknown option.
- T19 the fixtures: every response_fixture of the nine existing page states lists exactly o7, o9, o10, o11, o12, o13 in hidden; the renovation state lists none. Twin: remove one of the six from a copy, expect the lock red. The page_option_hidden props state hides the six and o1.
4.2 Existing pins: section 5. src/tests/surfaces/mcfront-proof.infra.test.ts canaries a to d run in the C2 related run and the station and are expected green with no edit; e and f are db locks, not run here.
4.3 Red evidence: docs/reports/red-evidence/MF-141/c1-red.txt holds the HEAD sha and the failing names.
- The phone red is run in the pre-push form (npm --prefix mobile run test:ci, coverage off, the phone file paths), then the phone typecheck. The phone test:ci and the mobile tsx check are run under Node 22 (Spec 98 note of 2026-11-29).
- The web red is a refused commit. The hook runs the type check before any test (.husky/pre-commit-checks.sh:47), so T12 reads the export through the cast above; c1-red.txt lists the failing test names from the related run's output of that same refused commit. The edits are then unstaged.
- The roof-pair digest's new value is computed in this C1 red run (row 28).
4.4 Layout check: reportLayoutProblems and textProblems (mobile/__tests__/reportScreens.golden.test.ts:93) also run on the new state's open tree and the six sheets as the 375 px layout check, and reportPage.behaviour.test.tsx pins no numberOfLines and no font cap on the six titles.

5. Pin table. "run" means the new value is copied from a run's Received, never by hand. "SHARED" means a later card moves it again. Every re-pin lands in the same commit with a dated comment holding the prior value (the form of surface-conformance.logic.test.ts:43-88), and every test title that states a count or a rule that changes is rewritten with the prior title in that comment. For row 39 the new title names eight types and 31 fields, the comment chain keeps 25, and the moved-shape recompute cases of report-record.logic.test.ts stay unchanged. Three kinds of test read differently: a test that patches hidden replaces the fixture's list and so draws the six on purpose (rows 6, 7, 20 and 40 at :611); a test that reads a golden state reads seven options in each of the nine existing states and thirteen in renovation (rows 17, 32, 33, 40 at :619, 41); a test that reads the table or the landing sample reads thirteen. A row not named per state whose test builds from the v21 fixture takes its value from a run.

| # | File:line | Pins today | This card pins | New value from |
|---|---|---|---|---|
| 1 | src/tests/surfaces/report-page.logic.test.ts:210 PINNED_OWNERS | task-135, 138, 262, 276, 277 | task-135, 262, 276, 277, task-554, task-556 | table; SHARED |
| 2 | :272 PINNED_NO_TASK_GAPS | 22 | unchanged, 22 (no NO TASK gap is added) | checked by run |
| 3 | :315 owed by section | o7: 4 | o7: 3 (R+24 to task-556, B12, B17), o9: 2, o10: 2, o11: 1, o12: 1, o13: 1 | arithmetic, confirmed by run; SHARED |
| 4 | :318 owed length | 27 | 33 (minus REN, REN-UB, RIMG; plus three B12 and six B17) | run; SHARED |
| 5 | :411 | 36 | 40: report-page.logic.test.ts:411 is the capture file count, 36 page goldens, 40 after (not a pending set) | count; SHARED |
| 6 | :471, :476, :485 section order | ..., o7, o8, ... | ..., o7, o9, o10, o11, o12, o13, ad_reno, o8, ... (hidden patched; the :471 comment on scenarios rewritten) | table; SHARED |
| 7 | :610 summary option refs | o1, o3 to o8 | plus o9 to o13 in page order (hidden patched) | table |
| 8 | :623, :625 planted drop list | o5 to o8 | plus o9 to o13 | table |
| 9 | :834-841 option ids and number parts | o1 to o8, each with one number part | the thirteen ids in page order; one number part on o1 to o6 and o8, none on the six | table |
| 10 | :1401 golden files | 42 (36 page, 6 props) | 47 (state renovation: 4 page files, 1 props) | count; SHARED |
| 11 | :1416 FAMILY, :1435 nbr flags 16 | o1 to o5, o7; 16 | unchanged (no family added) | checked by run |
| 12 | :1442, :1458 neighbours answer per id | eight ids; o6, o8 pending | by run: the ids drawn in the state the test reads; o6, o8 and, where drawn, o9 to o13 pending | run |
| 13 | :1475 bigger answer available | o4 to o8 | o4, o5, o6, o8 | table |
| 14 | :1526 title map | option.o7.title | plus the five titles | texts |
| 15 | :1555 strip, :1567 targets 22 | o5 to o8; 22 | plus o9 to o13; run | run |
| 16 | :1850-1856 maps, :1896 | O18; the three maps; the no-How? list | thirteen ids; the list of options that carry no How? (:1896) gains o9 to o13; bigger.answer without o7 (:1854); size.badge and size.value without o7 and o9 to o13 (bound) | table |
| 17 | src/tests/surfaces/report-page.ui.test.tsx:225, :660 | eight hrefs | seven hrefs (o1 to o6, o8) in each existing state, thirteen in renovation | run |
| 18 | src/tests/customer-report-read.logic.test.ts:400 and src/tests/customer-report-compute.logic.test.ts:301 | /^o\d\./ | /^o\d+\./ | by hand (regex) |
| 19 | src/tests/customer-report-read.logic.test.ts:168, :219, :236, :426-436 | flag maps to o8 | plus the flags of the six where the test lists every declared flag | by hand and run (the capture never writes flags; an absent flag is false and not required, core.ts:675); SHARED |
| 20 | src/tests/surfaces/report-mobile.logic.test.ts:80 | ..., o6, o7, o8, ... | with the five and ad_reno (hidden patched) | table; SHARED |
| 21 | src/tests/surfaces/report-shell-fields.logic.test.ts:22, :98 | eight ids; o5 to o8 | thirteen in the table list; the summary list at :94-98 as the state it reads gives | run |
| 22 | src/tests/report-most-space.logic.test.ts:49 | eight flags | thirteen | table |
| 23 | src/tests/surfaces/report-gallery.logic.test.ts:49 | "no gal flag for o6 or o7" | gal_o7 and gal_o9 to gal_o13 declared; none for o6 | table |
| 24 | src/tests/report-pictures.logic.test.ts:75, :82, :129-132, :485 | o7 reads its fixed key; lists to o8 | six fixed keys; lists of thirteen | table; SHARED |
| 25 | src/tests/surfaces/report-pictures-render.logic.test.ts:180-181 | scenario_key and words of the tuner rows | unchanged | checked by run |
| 26 | src/tests/surfaces/web-landing.ui.test.tsx:131, :576, :709, :798; regexes :783, :785 | eight; "Option 7 ... 640"; (o\d) | thirteen; the fills of 3.7; (o\d+) | sample; regex by hand; SHARED |
| 27 | src/tests/surfaces/web-landing.logic.test.ts:388, :402, :623; F12 :138-145 | names; eight ids | the thirteen names written out; thirteen; F12 unchanged | sample |
| 28 | src/tests/report-roof-pair.logic.test.ts:164-169 digest | sha over o1, o2, o5, o6, o7 | the digest drops o7 and covers o1, o2, o5 and o6; the new value is computed at the parent (the C1 red run) and stays unchanged through C2; the dated comment holds the prior pin 35deafe9d214c4ab3332d662575db61ba4a5ea231c942b22a00350770203542b; o7 is locked by T1, T2 and T5 | C1 run; SHARED |
| 29 | src/tests/report-schema.logic.test.ts:316-324 gap sentence and rows | current counts | regenerated | report-schema.mjs output; SHARED |
| 30 | src/tests/admin-report-preview-live.logic.test.ts:251, :262 | option.o7.label and option.o7.number rows | both rows removed | by hand |
| 31 | src/tests/parcels-tracked.infra.test.ts:409 | eight ids | thirteen | table |
| 32 | mobile/__tests__/reportPage.behaviour.test.tsx:696-701; :98-118 chip | eight ids and "8 Possibilities" | seven ids and "7 Possibilities" in page_v21, thirteen in page_renovation; chip unchanged expected | run; SHARED |
| 33 | mobile/__tests__/reportScreens.golden.test.ts:478; :247-279; :361 | o5 to o8; o1 indexes; /^o[0-9]+-/ | plus o9 to o13 in page_renovation only; o5, o6 and o8 in the existing states; o1 unchanged; regex already takes two digits | run; SHARED |
| 34 | src/tests/surfaces/surface-validate.logic.test.ts:113 stdout | the states line and the string count | run (the F17 names move the string count) | run; SHARED |
| 35 | src/tests/surfaces/ad-slot.golden.test.ts:54, :123-124, :192; ad-targeting-keys.logic.test.ts:70-78 | the tree's slot list; the placement's targeting | unchanged | checked by run |
| 36 | src/tests/surfaces/surface-conformance.logic.test.ts:593 | 182 descriptors | unchanged | checked; SHARED (task-555) |
| 37 | src/tests/surfaces/report-page.ui.test.tsx:562 chips | ['22','23'] | unchanged | checked by run |
| 38 | docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17 | FE-71 | FE-72 | by hand; SHARED |
| 39 | src/tests/report-record.logic.test.ts:125, :137 | three record types; 25 fields | eight types; 31 fields | table, confirmed by run; SHARED (task-554) |
| 40 | src/tests/surfaces/report-page.logic.test.ts:611, :619 | '7 options' (:611); '8 options' (:619) | '12 options' (:611, hidden patched); '7 options' (:619, the six hidden by the fixture) | run |
| 41 | src/tests/surfaces/report-page.ui.test.tsx:227, :678, :865, :879 | '8 options'; 8 rail links; 8 items; 8 rows | '7 options'; 7 each for the nine existing states and '13 options'; 13 each for renovation; by exact ids the six have no item.label | run |
| 42 | src/tests/surfaces/report-shell-fields.logic.test.ts:75-80 | every option's label reads Option i+1 | the label on o1 to o6 and o8 by its own number; none on the six | table |
| 43 | src/tests/surfaces/web-landing.logic.test.ts:392, :393, :396, :397 | '8 options'; eight labels; eight sizes; eight "Max build:" | '13 options'; seven labels; thirteen sizes; thirteen | sample |
| 44 | src/tests/surfaces/web-landing.logic.test.ts:399-410, :623-626, :651 | o1 to o8; nothing pending; 8 sections | the thirteen ids written out; nothing pending (unchanged rule); 13 | sample |
| 45 | src/tests/surfaces/web-landing.ui.test.tsx:570-579 | eight built options by place; times 26200, 27450, 29250 | eight built by id number; o7 label '' name Addition Back 540; times unchanged; the title reads numbered by id | run |
| 46 | src/tests/surfaces/web-landing.ui.test.tsx:704, :724-726, :793-801, :811 | "8 options"; 8 thumbs by place; 8 cards each pictured | "13 options"; thirteen cells, eight pictured by their id number and five drawing thumbSVG(0); 13 cards | run |
| 47 | src/tests/admin-report-preview-live.logic.test.ts:303 | eight labels and eight numbers | seven and seven | by hand |
| 48 | src/tests/parcels-lookup-page.logic.test.ts:212-213; customer-report-read.logic.test.ts:743 | two import lines of lookup-flow.ts; the importer list | unchanged | checked by run |
| 49 | src/tests/report-lot-size-rule.logic.test.ts:162-190 | not_in_engine_population for every option from no rows; fullRows with a permitted row per type | the seven non-renovation options only for the two reasons; the six hidden with reason null on no rows | run |
| 50 | src/tests/surfaces/surface-conformance.logic.test.ts:42 | REPORT_RENDERER_PIN of ReportPage.tsx {C-2b, C-8} | re-measured in the C2 pre-commit run | run |
| 51 | src/tests/surfaces/surface-conformance.logic.test.ts:340 | string count | run (five F17 names) | run |
| 52 | src/tests/parcels-tracked.infra.test.ts:405-410, :578 | a name for eight ids; unknown option o9 | thirteen names; unknown option o14 | table |
| 53 | mobile/__tests__/fixtures/tracked.situations.json:446; trackedPage.behaviour.test.tsx:137; trackedScreens.golden.test.ts:201 | unknown option o9 | o14; edge_rows gains favourites o9 to o13 | by hand; goldens by the capture |
| 54 | src/tests/surfaces/build-animation-content.logic.test.ts:66 | label and title of each loader option equal the page's | the o7 case compares the title only, with a dated comment: the loader's label stays Option 7 until task-537 (prior pin kept) | by hand |
| 55 | src/tests/surfaces/web-landing.ui.test.tsx:705 | data-thumb (\d); rc-go span required | (\d+); the rc-go span optional | by hand |
| 56 | src/tests/surfaces/report-colours.logic.test.ts; report-no-maths.logic.test.ts | colour and maths counts of ReportPage.tsx | unchanged expected; if either reds, that file joins the Files line by the card tool with a dated note (the 29b5ba5cb form) | checked by run |
| 57 | src/tests/surfaces/web-landing.logic.test.ts:643-659 | sheetProblems over every option; twin count 8 | sheetProblems is run over o1 to o6 and o8 only; a second check asserts o7 and o9 to o13 hold no bigger.* part; the :659 twin count from a run; a twin that deletes the sheet from o4 expects one problem; best-fit note on o2 only | run |
| 58 | src/tests/report-roof-pair.logic.test.ts:164 | the id list o1, o2, o5, o6, o7 | o1, o2, o5, o6 (row 28) | by hand |

Any red not in this table is a STOP (H 4.4): the lane reports, a route grounder rules, the one path joins the Files line by the card tool with a dated note in the form of 29b5ba5cb. Other suites load the v21 fixture (report-colours, report-roof-pair, customer-report-compute, web-daylight and others); a red among them from the hidden six takes this route.

6. Commits, each through the real hooks, each with Task: task-138, McFrontend-Task: MF-141 and the Operator-Ruling lines; no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token in a message (trap 3). Every commit that stages a src, scripts or mobile path stages the card with one CLI dated note; the Files line is untouched.
- C0 records: prereg-MF-141-1.json and docs/reports/panels/MF-141.json with the card, before any surface path moves (copy 7df8a7798, task-553's C0). The prereg: rules fe.05, fe.07, fe.15, fe.18, fe.24; no by-law moves; expected_tests the test files of section 5; expected_other_moves the generated files of section 7; plan_ref PLAN-138-v2.
- C1 phone tests red: the phone test files, c1-red.txt and the card. The web red is the refused-commit form (4.3). No push between C1 and C2 green.
- C2, ONE work commit:
  - the tables and texts: report-page.json, page-text.json, report-images.json, the F17 content file, the sample's authored fills and own sections, the new state's hand-authored goldens, the hidden list in the response_fixture of the nine existing states;
  - the code of 3.6;
  - every test re-pin of section 5 and the new locks of 4.1;
  - every regenerated file of section 7;
  - the Spec 135 row, the Spec 126 note, Spec 136 and the rule map;
  - c2-green.txt cut to its summary lines; the card.
- It is one commit because the phone binding throws on an unplaced part, the sample is rebuilt from the table, and the hook's related run covers every reader of the table.
- The wide related run at the first edit of C2 (H 4.3): the reader tests of section 10, before staging.
- Measured stop after C2: node scripts/hooks/check-lane-close.mjs --review-diff task-138, counted in characters (section 11).
- Before the station run the lane writes the Pre-Review Self-Checklist (Engineering Standards 11, 5 to 10 items from section 3, PASS or FAIL against the diff) in the C2 card note.
- The station suite runs on C2 with a clean tree, before any review input. Then one records-only commit with in-out-single.txt; one separate reviewer; GROUNDER.md saved by save-report and committed before any fix.
- A fix is a new work commit with the card note, then the station again; no path is edited after its confirmation.
- Close: one records-only commit, status BUILT by the CLI.

7. Regeneration, in the order of Spec 137 7.1 (:211), each writer followed by its --check:
- node scripts/surfaces/_schema/seed-report-v2.mjs --write: report-presentation.json and report-v2.decl.json.
- node scripts/analysis/report-schema.mjs --write: docs/reference/maxbld-report-v2-schema.md.
- npx tsx scripts/surfaces/report-capture.ts: src/tests/fixtures/surfaces/report/.
- npx tsx scripts/surfaces/report-page-capture.ts: src/tests/fixtures/report-page/ (every page golden and the new state) and web_landing.sample.json.
- The phone golden test with REPORT_PROPS_WRITE=1 (the only writer of the props member, trap 9), then the same without the variable.
- node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --write, then --check; node scripts/surfaces/emit-mobile-surfaces.mjs --write, then --check (the F17 goldens and the generated slice).
- Check only: node scripts/violations/generate-surface-registry.mjs --check.
- node scripts/surfaces/generate-surface-handbook.mjs --write, then --check (Spec 136 and the rule map).
- node scripts/analysis/rule-lists.mjs page --write after the handbook --write, then page --check (the hook runs page --check at every commit).
- Response fixtures (trap 5): the new state's fixture carries the six size keys with their units, the flags of the six and a renovation_section creative, written by hand (the capture never writes flags; an absent flag is false and not required, core.ts:675). The nine existing states carry no creative for the slot (a section draws only with a creative, core.ts:713) and list the six in hidden (3.3).
- The canaries of 4.2 run in the C2 related run and the station.

8. Layout (trap 12)
- Phone at 360 and 375: each renovation option is the existing option card in the existing order: the title row (no number badge), the picture or gallery, the two tiles side by side each with its See details button, the variances. The longest title, "Basement Reno · With Underpinning" (33 characters), wraps to two lines at 360 in the title class. The suffix is not drawn, so it takes no room. No fixed text height, line cap or font cap is added (RR-1198 item 3, RR-1200).
- The two sheets are the existing size and cost sheets with fewer rows.
- Tablet: the phone column stays capped at 430 px and centred (mobile/src/constants/reportPage.ts:66).
- Web: the standard option form at each width; the rail and the This lot box list up to thirteen items.
- The landing cover: thirteen cells at the existing fit (3.7).
- Estimated from character counts and the CSS, not measured on a device; the static check is 4.4 and the look is acceptance 11.

Failure-path block:
null: applies, 3.2 and T7: a size not computed sends no key and draws the null dash; a figure with no value yet draws the waiting phrase.
link expired: applies, 3.5: the six main pictures and galleries are signed links read through the existing picture path, whose expiry handling is unchanged; a cached link that lapses later drops the picture as on Options 1 to 5.
request fails: not applicable, this card adds no request; the six sections arrive in the one page response already made.
row absent: applies, 3.3 and T7: with no stored renovation rows the six options are hidden and none is drawn or counted.
user not entitled: not applicable, the entitlement gate runs before any page is built and this card adds no route or gate.
Reduce Motion: not applicable, this card adds no motion; the gallery keeps its existing reduced-motion behaviour unchanged.
read error: applies, 3.5: a failed or timed-out picture read sends no picture and the empty stage is drawn, as today; a failed report read keeps its own screen.

Database: adds no table, the work changes the page table, page texts, the images table, one phone content file, the capture, the projection's shown rule, drawing files, generated copies, tests and spec records, with no migration and no stored row.
Ids claimed: MF-141, FE-71

9. Owed rows (RR-1018), each on an existing card before close
- 9.1 Can you build bigger? on Back, Back and up and Expand envelope: task-276 (its note of 2026-12-20). Three owed entries tagged task-276.
- 9.2 The From above and From the side views on the six and the seven Back rows: task-554 (six owed entries).
- 9.3 Add house details (R+24): task-556 (the entry's server side is task-555).
- 9.4 Renovation blueprints: task-126 (GAP.2, the report image files, LATER).
- 9.5 By-laws that apply on the renovation size sheets: no open card (below).
- 9.6 Neighbours families and the strip of the five new options: task-276 (its note of 2026-12-20 carries the renovation CoA row; the five pending nbr.answer parts are tagged task-276).
- 9.7 A Sponsored line inside every option (the mock, RR-1108), and the serving rule of the renovation_section slot (3.1): task-216 (LINK.MF-61, serve offers into reports: ad slots; open, LATER, labels unverified and dead from the 2026-11-19 import; RR-1018, RR-0544). If the orchestrator holds task-216 dead, the row stays in section 9 as 9.5 does, with no table entry.
- For 9.5: no open card by grep (the cards on By-laws that apply, task-520, task-518, task-522 and task-536, are BUILT); the row stays in section 9 with the grep result, as the plan's own owed row, and no table owed entry is added: a NO TASK owed entry in report-page.json (the o8 B5 form, :270-275) would grow the pinned 22 of row 2, because noTaskGaps counts owed entries (report-page.logic.test.ts:266), and would contradict acceptance 9. For 9.7: task-216. The before-launch step 12.6 records the three names in one dated card note before C0.
- 9.8 Card B: category chips, counts, the lock flag. C2 and task-537: Locked and Unlocked, the loader, the renovation models of the landing cover, and the loader's Option 7 label (it has no report source once the report has no number, RR-1163 item 2). Card D: the layout.
- 9.9 REN's Shown line and house view: task-556 (its Existing house heading and prompt).
- 9.10 RR-1048 (a) o7 storeys: task-554; the five: task-556. RIMG's three concept pictures per renovation: the gallery places are built here, the files are task-126 (GAP.2). REN-UB is lifted by RR-0944 and the note of 2026-12-20, o12 being its element.
- 9.11 The size tile's dash where the mock draws the phrase (3.2): the RR-1211 producer change, no card and no date until the operator asks.

10. Readers of the Files line that the work does not change (from node scripts/analysis/plan-readers.mjs --files with the Files line of this version, at 488c5264c; one path per line)
- src/tests/: not changed, except the tests on the Files line (among them report-lot-size-rule, surface-conformance and build-animation-content); the others read the table through core.ts or the goldens and are in the wide related run.
- mobile/__tests__/: not changed, except the phone tests and fixtures on the Files line; the others read the binding's exports, whose names stay, or the loader's own option keys.
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports REPORT_SLICE and reportScreenState only and passes hearts by whatever option id the page carries.
- mobile/src/components/surfaces/ReportPageHost.tsx: not changed, it draws the trees the binding returns and keys on no role or option id.
- mobile/src/components/surfaces/TrackedBinding.tsx: not changed, optionNameKey (:68-72) looks a name up by key in the generated slice, so the five new names draw with no edit.
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports the HeartState type only and its optionId is any non-empty string, not a closed list.
- scripts/analysis/gates/rule-map.mjs: not changed, it holds the paths of the rule map and the handbook, both regenerated by their writers.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads queue rows and register rows in their standing form; MF-141 and FE-71 are written in that form.
- scripts/analysis/report-schema.mjs: not changed, it walks sections and parts of any id and holds no one-digit id pattern; it is run with its write and check forms.
- scripts/analysis/rule-lists.mjs: not changed, it is the writer of the generated rule-lists page and is run with page --write and page --check.
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it is the writer of the generated phone slices and is run with --write and --check.
- scripts/surfaces/generate-surface-handbook.mjs: not changed, it reads the register's rows to write Spec 136 and is run with its write and check forms.
- scripts/surfaces/report-capture.ts: not changed, it builds the report tree states of states.json through buildTree, not the page table's sections.
- scripts/surfaces/report-pictures.ts: not changed, it reads key, form, tuner_row and words of each picture row; this card moves option, pick and drawn_by only.
- scripts/surfaces/tracked-golden-capture.ts: not changed, it is the writer of the Tracked Lots goldens from the situations file and is run with --write and --check.
- scripts/surfaces/_schema/seed-report-v2.mjs: not changed, it writes report-presentation.json from the authored texts and is run with its write and check forms.
- scripts/violations/generate-surface-registry.mjs: not changed, it holds the Spec 126 path as a constant and reads no dated note of that spec.
- src/app/admin/placements-preview/page.tsx: not changed, it imports the ReportRenderError class only, which this card does not touch.
- src/app/admin/report-preview/goldens.ts: not changed, it imports the sixteen tree goldens and the four v21 page goldens by name; the new state adds files it does not import.
- src/app/admin/report-preview/page.tsx: not changed, it passes the v21 golden through pageViewOf to ReportPage, which draws whatever sections the golden holds.
- src/app/api/parcels/lookup/route.ts: not changed, it calls runLookupFlow, whose name, arguments and answer stay as they are.
- src/components/report/ReportView.tsx: not changed, it draws the older report tree and reads states.view of the presentation file, neither moved here.
- src/components/surfaces/web/StaticBinding.tsx: not changed, it draws the report and the landing sample through ReportPage and LandingSampleAnimation, whose props and exports stay as they are.
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it imports the Lineage and PageResponse types only, whose shapes this card leaves alone.
- src/lib/media/list.ts: not changed, it reads key and words of each picture row for the admin list; neither member moves.
- src/lib/parcels/consumer-lookup.ts: not changed, it imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not touch.
- src/lib/parcels/what-we-checked.ts: not changed, it imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not touch.
- src/lib/parcels/lot-size-entry.ts: not changed, it reads the lot size sheet's page texts by key; none of those keys is added, moved or removed.
- src/lib/parcels/lot-view-rule.ts: not changed, it reads drawing.states and drawing.classes of the table, which this card leaves as they are.
- src/lib/parcels/report-compute.ts: not changed, it hands every stored row to projectStoredPage and names no building type or option id.
- src/lib/parcels/report-page.ts: not changed, it calls buildPage and pageViewOf with the response as given and names no section or role.
- src/lib/parcels/report-record.ts: not changed, it loops RECORD_TYPES and RECORD_FIELDS as exported; both grow from the table (3.3) and its code needs no edit.
- src/lib/parcels/tracked.ts: not changed, its closed favourite list is pageOptionIds, which grows from the table with no edit.
- src/lib/placements/contract.ts: not changed, it reads ad_placements of the presentation file; the slot renovation_section is already among them.
- src/lib/placements/preview.ts: not changed, it runs buildTree over two tree goldens of the older report tree, not the page table.
- src/lib/report-projection/read-stored.ts: not changed, it takes pageBindings, pageOptions and projectStoredPage as exported and reads owner input as before.
- src/lib/surfaces/maxbld-landing.ts: not changed, it passes the sample's rendered tree to pageViewOf and trims the summary to the first three options, o1 to o3.
- src/lib/surfaces/report/data.ts: not changed, it imports the table, the declaration and the presentation file whole and holds no logic of its own.
- src/components/surfaces/web/landing-sample.css: not changed, the cover uses the existing fit and the rule strings pinned at web-landing.ui.test.tsx:711-717 stay.
- mobile/src/constants/reportPage.ts: not changed, the suffix is not drawn and the tile sub texts use the existing sub class, so no class is added.
- src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, the six reason_text parts stay on field permitted, so its lock at :111 and :126-129 holds as written.
- scripts/surfaces/_schema/media-contract.json: not changed, the six picture key strings it lists are not renamed.
- scripts/surfaces/_schema/coa-neighbours-contract.json: not changed, o7 keeps its family and no family is added.
- scripts/surfaces/_schema/report-page.schema.json: not changed, no section kind or part member is added; the role lists live in the table's kinds.
- scripts/surfaces/_schema/ad-contract.json: not changed, the slot renovation_section is already declared in it.
- scripts/surfaces/_schema/placements-contract.json: not changed, the slot renovation_section is already declared in it.
- scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json: not changed, its loader keys (:54-55) keep Option 7 until task-537; row 54 exempts the o7 label case.
- scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json: not changed, its prose "(o1 to o8)" is left as it is by the ruling.

11. Size, by file, goldens and props exempt (estimated, not measured)
- report-page.json about 80,000 (six sections of about 56 parts at about 230 characters, the owed moves, the flags, the ad section).
- web_landing.sample.json about 76,000 (six own sections of about 8,200; o7's old clone of about 14,700 removed; five more summary items; the fills).
- tests about 74,000 (section 5, the nineteen locks, T7's four cases, the lot-size test, the tracked tests and fixtures, the exact-id sample pins, the per-state pins).
- Spec 135, Spec 126, Spec 136 and the rule map about 36,000.
- records and red evidence about 20,000, with c2-green.txt cut to summary lines.
- the schema md about 12,000; page-text, presentation, decl and the images table about 8,000.
- code about 32,000: the capture, the scene, project.ts, core.ts, the two drawing files, lookup-flow.ts, pictures.ts and the F17 content.
- The hidden lists added to the nine existing states' fixtures are in golden files, which are exempt.
- Total about 338,000 (range 300,000 to 370,000); the raise above 200,000 is approved (RR-1229); the bound is 380,000 under RR-1229. Comparables: task-553 measured 172,529; task-552 191,587; task-132 437,620.
- The card stays one card: the sheets and tiles are the Description's promise, the sample and the table must move in one commit (RR-1227), and pageOptionIds and the Tracked Lots names grow with the table. Over 200,000 is approved for this card (RR-1229).
- The output review runs with --max-chars 380000 --ruling RR-1229. At the measured stop the lane does not ask: it records the figure in one dated card note and, at or under 380,000, goes on to the station. Over 380,000 it stops once, a separate size-stop grounder (the RR-1199 form) rules the new N under RR-1229, and the orchestrator reports the figure to the operator without asking.

12. Before launch (orchestrator) and before close (lane)
Before launch:
1. task-554, task-555 and task-556 are registered. The source of task-555 is RR-1226 and RR-1222, and the gap renovation.js:16-20 (no owner entry, no renovation row).
2. MF-141, FE-71 and round-281 are claimed; read each owner file; run node ~/Buildo-scratch/ids/check.mjs ~/Buildo-wt-board.
3. Put this plan on the card as text through the card tool once; add TASK-191 to the dependencies; no note or edit after the plan review binds it (H 0.5, 0.6).
4. Grep the Files line for "(" and for the two commit 0 paths. Run plan-readers.
5. Lens calls bare, one per part, with --max-chars N --ruling RR-0710 for the round (H 2.1). Three seats. The grounder, then the fold checker.
6. Record the cards for owed rows 9.5, 9.6 and 9.7 in one dated card note before C0 (9.5 none, 9.6 task-276, 9.7 task-216).
7. Dry-run the launch on the current board; scan the brief with guard.mjs (H 3.1). The queue row at launch in the form of the last row. Both node_modules links.
Before close:
1. The wide related run at the first edit; every --check of section 7 green; the measured stop.
2. grep src/tests, mobile/__tests__ and scripts/tests for task-138 named as an open card. PINNED_OWNERS :210 is the one place and C2 removes it; the example open card planted near :227 must not be task-138.
3. The station on the last work commit, then the inputs. The panel record is updated in a work commit, never the closing commit.
4. Owed rows 9.1 to 9.11 are on their cards or in the form of 9.5. Acceptance 11 stays open at BUILT unless the operator has looked; the phone look is on the Pixel 8 (API 34+) emulator boot of Spec 98 section 2.2.

Known traps block:
1: not applicable, every count this card moves is moved once, in C2; the later cards' second moves are marked SHARED.
2: applies, section 7 and the Files line: each generated file with its writer.
3: applies, section 6: no register or rule token in a message; the register row is named in words.
4: applies, section 0: head 488c5264c; no cited repo file is under a live lane.
5: applies, 3.3, 3.7 and section 7: every page golden, the nine existing fixtures' hidden lists, the new state's response fixture and the landing fills move with the table keys.
6: not applicable, no new file is added under a chk3 component glob; the only new files are records and goldens.
7: applies, section 5: rows 1 to 58; any other red is a stop.
8: applies, 3.3: an option is shown from the stored parcel_maxbld_scenarios row of its own size field when its status is computed, and is hidden when no row exists; the gal flags are buildPage's own, from the validated response.
9: applies, section 7: REPORT_PROPS_WRITE=1 is the named writer of the props member of the page goldens.
10: applies, the Files line is written once, in the Description; this plan refers to it.
11: applies, section 6: reviewer and grounder files are written once with save-report; the card status moves once, at close.
12: applies, section 8 and 4.4: 360, 375, the tablet, the web and the landing cover.
13: applies, 3.2 and 3.3: the one waiting phrase Not yet evaluated (RR-1198, page-text.json:184); the ruled dash for a bound size or badge with nothing stored (RR-1211); no sentence that asks for an entry.
14: applies, section 9: every item of the card's notes that is not built here has its row and its card.

Plan review round 1: 82 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-138/GROUNDER-PLAN.md; triage docs/reports/reviews/task-138/TRIAGE-PLAN.md
plan-compliance-inc-6c#1 MED folded The two-storey defau
plan-compliance-inc-6c#3 MED folded Every re-pin lands i
plan-compliance-inc-6c#6 MED folded Back Size is the o7
plan-compliance-mobile-90#1 MED folded with a dated comment
plan-compliance-mobile-90#2 MED folded No renovation sectio
plan-compliance-mobile-90#3 MED folded The seven other rows
plan-compliance-mobile-99-p1#1 MED folded T8 pins that with a
plan-compliance-mobile-99-p1#2 MED folded a not_evaluated row
plan-compliance-mobile-99-p1#4 MED folded every test title tha
plan-compliance-mobile-99-p1#5 MED folded each cell with no mo
plan-compliance-mobile-99-p2#2 MED folded the dated comment ho
plan-compliance-mobile-99-p2#3 MED folded by the area rules of
plan-compliance-ms-6c#2 MED folded task-554 binds o7's
plan-compliance-ms-6c#3 MED folded as rows of its size
plan-compliance-plan-protocol#2 MED folded Every re-pin lands i
plan-compliance-surface-136#3 MED folded task-556 brings the
plan-engineering-eng-all#1 MED folded Boundary (Engineerin
plan-error-paths#1 MED folded returns the label te
plan-ux#1 MED folded no sentence asks for
plan-ux#2 MED folded draws thumbSVG(0), t
integration#1 CRITICAL folded computed plays the p
integration#2 HIGH folded no stored row for th
integration#3 CRITICAL folded the label ref is ski
integration#4 HIGH folded move the unknown_opt
integration#5 HIGH folded the o7 case compares
integration#6 HIGH folded REPORT_RENDERER_PIN
integration#7 MED folded so the spoken name i
integration#8 MED folded read as (P as Record
reality-check#1 CRITICAL folded renovation types hol
reality-check#2 HIGH folded which has no such ga
reality-check#3 HIGH folded o7 loses from and sc
reality-check#4 HIGH folded The six carry the fu
reality-check#5 MED folded the spoken name insi
reality-check#6 MED folded only o9's size and c
reality-check#7 MED folded no taller stage, no
reality-check#8 MED folded the F17 content file
reality-check#9 MED folded page_no_ad also null
reality-check#10 MED folded Design sources: mock
reality-check#12 MED folded Total about 338,000
regression#1 HIGH folded a bound size with no
regression#2 HIGH folded o9 to o13 are own se
regression#3 MED folded every other missing
regression#4 HIGH folded MAXBLD_WEB_LIVE (max
regression#5 MED folded not_applicable (task
regression#6 MED folded a read of two option
regression#7 MED folded only when the table
regression#8 MED folded the digest drops o7
regression#9 MED folded nbr.answer of o9 to
regression#10 MED folded 9.9 REN's Shown line
regression#11 MED folded sheetProblems is run
regression#12 MED folded supersedes RR-0609 f

## Implementation Notes
Dated note 2026-12-08 (task-79, PLAN-79-v5 section 8 O1; plan review ruled by grounder Sonnet-Rule-PG79, fold check PASS, evidence commit 5a9c86111): on cost, the renovation lines are RR-0944's six (back, back and up, expand envelope, gut job, basement renovation, basement underpinning; new basement disregarded), built on task-79; this card's 'RA RI RB RE RF; UB excluded' title is superseded on cost.

Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 sections 3 and 7; RR-0632, RR-0985): task-485 keys the main pictures by option and chooses them by the storeys the option states in its From the side storeys line. When this card adds that line for Option 7, its main picture shows. The renovation card pictures r1 to r5 are this card's; the saved tuner rows exist for interior 2, 3 and 4 storeys and none for corner lots. Two questions stay open here: which of the three saved set1 renovation phone files is the one to use (REPORT-4 Q4), and the Option 7 storey count against r1 to r4 (REPORT-5).

Dated note 2026-12-09 (orchestrator; RR-1022 MD:5432; PLAN-191-v2): task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), plus the capped reno_back_gfa_m2 (Back Size). reno_up_fit_gfa_m2, reno_back_distance_max_m and reno_ex_depth_m are supporting rows and are not drawn. Owed here: the page text of the depth-assumption flag word (Q2) and of the fitted height and main-wall refuse words; the R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures (Rear 13.5, Height 8.2, Main wall 5.3) do not follow the engine's formulas; the sample text is this card's. This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; PLAN-191-v3b): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. A very shallow Back is shown as computed (option B, the default); a No Back fits floor under 3 m (option A) is pending the operator and not built. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; RR-1025; PLAN-191-v3d): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, back_below_min_depth (a Back under 3 m reads No Back fits, RR-1025), fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5; after the cap and the floor, A0175 shows No Back fits). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-0994 (2), operator, verbatim: "2. its just option7 - yes", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5269; RR-0991; PLAN-485-v8 sections 2 and 7; the note of 2026-12-08 is kept): task-485 stores the Option 7 main picture under o7/renovation_addition/back and the renovation pictures under o7/renovation_addition/back_and_up (r5), o7/renovation_expand (r4), o7/renovation_interior (r3), o7/renovation_basement_underpinned (r2) and o7/renovation_basement_finish (r1). The spellings back and back_and_up are proposed in PLAN-485-v8; the orchestrator's key-spelling decision governs. This card draws them. The Option 7 main picture shows once Option 7 states storeys.

Dated note 2026-12-09 (orchestrator; RR-1044, operator, verbatim: "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5567; RR-1045, operator, verbatim: "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build", :5573; RR-1047 item 1, operator, verbatim: "1. For option 7 it is blurred out because we dont know the stories - we need to wait for the user input. We could have a default 2 stories here.", :5586; RR-1048, operator, verbatim: "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation", :5592; RR-1049, operator, verbatim: "yes best fitted maximum", :5598; PLAN-485-v8 sections 2 and 3; the notes of 2026-12-08 and 2026-12-09 are kept): task-485 chooses each option's main picture by the storeys of that option's best-fit max build (the fitted building's storeys, RR-1049), read from the field the option's From the side storeys line binds. Option 7's storeys are not known until the user input (RR-1047 item 1). "We could have a default 2 stories here" is his proposal, not yet a build rule; this card's plan puts it to him. The stored candidates for Option 7's count are reno_back_storeys (layer3-catalogue.json), ex_storeys (an owner input) and env_storeys (building-types.json renovation facts and envelope_rows). Until this card binds Option 7's storeys line, Option 7 and r1 to r5 are stored and not drawn by task-485. RR-1048 (:5592, :5594) has three parts. (a) Choosing the main pictures of Option 7 and r1 to r5 once the user inputs are calculated is this card's (RR-1018): it binds Option 7's storeys, and task-485's reader serves the pictures. (b) Their side pictures are task-525's. (c) The top views drawn during the animation are task-537's. "The others" meaning r1 to r5 is a reading (:5594), not a ruling. The loader's half-storey rule (RR-1039: 1.5 picks the 2 storey version, 2.5 picks the 3) is for the animation; whether the pictures follow it is for this card's plan.

Dated note 2026-12-20 (orchestrator; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; RR-1219, operator, verbatim: "Look at task 137,138 and card B together and determine the optimal path."; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1170 items 1b and 1bc, RR-1154 items 4 and 5, RR-1155, RR-1136, RR-0944, RR-0994, RR-1048, RR-1049, RR-1163, RR-1185, RR-1198, RR-0960, RR-1070; the earlier notes are kept): the design this card builds from is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (options option-r1 to option-r6, the house question, the renovation loader), and for the web report candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (RR-1070). Both replace the draft v3 pointer and the unapproved v4 candidate of the note of 2026-12-08. Nothing is blurred, on the phone and on the web (RR-1170 item 1b, RR-1218, RR-1222 item 5): before details the report shows the existing house, the prompt "Add house details to calculate" and the form; after them, six whole renovation options. This card builds task-137's words (task-137 is merged into this card, RR-1222 item 1): the six names as the mock spells them, the chip words Back + up, Back, Envelope, Gut job, Basement, Underpinning, the tile suffixes, the form and prompt words, "Existing house", "Add details", the field and error words, and "Not yet evaluated" for a waiting value. This card builds: the six renovation sections (Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning; the new basement is disregarded, RR-0944) each with the bubble figures, Size (up to) and Cost to Build (estimate) tiles with See details, the three concept views, the stored pictures chosen by the storeys entered as the best fitted maximum (RR-1049, RR-1163) under the task-485 keys, and "Not yet evaluated" where a value waits; no number such as Option 7 (the mock has none; Houseplex 6 Units is Option 8); the house-details entry (footprint in square feet stored as square metres, storeys in half steps, basement none, unfinished or finished), its route, its reading back and its stamping on entry, on the phone and on the web. The form does not ask the lawfully-existing question (RR-1222 item 4); the stored key and its unanswered behaviour stay. No Can you build bigger? block is built on the six now (RR-1222 item 2): it is relevant for Back, Back and up and Expand envelope only, waits for a future iteration, and joins task-276 as an owed row; Gut job and the two basement options keep the stored status not_applicable with reason no_coa_form. The task-191 Back figure rows (Addition, Width, Rear, Footprint, storeys, Height, Main wall height, Back Size) are shown on the Back option (RR-1222 item 3, read by the orchestrator and to be confirmed with the operator before this card's plan); the mock v24 draws them nowhere and candidate 5 draws them as blurred labels on the Back option's lot views, so the plan states where they sit and the operator looks. The category chips, the counts 6 / 6 / 4, the locked flag and the chip words belong to the page-table card (Card B, built after this card); the Locked and Unlocked closing chips to card C2 and task-537; the renovation loader and its top views to task-537 (RR-1048 c); the report layout and the locked chip state to card D; side pictures to task-525, built. Superseded in this card: its title and its "blurred until footprint, storeys, basement entered" rule; the codes RA RI RB RE RF UB; Option 7 as one option with five or six scenarios under it; the notes of 2026-12-09 about Option 7 blurred out until the storeys are known (RR-1047 item 1, withdrawn by RR-1170 item 1b) and about the Option 7 "Not yet available" text on B12; the 2-storey default stays the operator's proposal, not a rule. Open points for the plan: which ids the six sections take (it moves about 25 pins); where the Back figure rows sit; the web layout of six whole options.

2026-12-20 taken on the board at lane launch (lane mcreno138, worktree /Users/brettpreston_macmini/Buildo-wt-mcreno138, branch wf2/mcreno138), RR-0240

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-CARD
- ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L418 sha256=4153d4a4b736
- ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L555 sha256=06525b7973be
- ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1 sha256=1f885a4c8126
- docs/reports/reviews/task-138/GROUNDER-PLAN.md
- docs/reports/reviews/task-138/TRIAGE-PLAN.md
- docs/reports/reviews/task-138/seat-integration-1.md
- docs/reports/reviews/task-138/seat-reality-check-1.md
- docs/reports/reviews/task-138/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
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
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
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
m-8 Increment 6c: owner inputs [6c]

### Description

Increment 6c: owner inputs

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). "Cost lines exist for only 5 scenarios" is overtaken: task-79 added the 16 new cost lines (fold c9fbc07ea). RR-1001, asked "4. Option 7: follow the mock and show "By-law variances: Not yet available"?", operator, verbatim: "What I told you about Option 7 earlier regarding the mock - the back option is shown in the summary and the main image - but is reported in its own box as well within the report as seen in the mock" and "4. I have a question about this because we need best fit here as well - expand envelope is the same as a new build, gut job - doesnt change any bylaws, back - the max distance back needs to be calculated and a best fit made - same for back and up.  Basement and basement underpinning required no bylaw work - whatever the existing house is.  Just two back and back up and envelope mirror deaaaaatched house.  We should be able to do this."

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-138 (this task)
- docs/reports/reviews/task-138/FINDINGS-PLAN.md
- docs/reports/reviews/task-138/FOLD-CHECK.md
- docs/reports/reviews/task-138/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-138/GROUNDER-PLAN.md
- docs/reports/reviews/task-138/READERS-PLAN.md
- docs/reports/reviews/task-138/TRIAGE-PLAN.md
- docs/reports/reviews/task-138/seat-integration-1.md
- docs/reports/reviews/task-138/seat-reality-check-1.md
- docs/reports/reviews/task-138/seat-regression-1.md
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-138)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-138)
### task-97 (dependency)
- docs/reports/reviews/task-97/FINDINGS-PLAN.md
- docs/reports/reviews/task-97/FOLD-CHECK.md
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcdb100/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcengine97/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-10/mcreport485/REPORT.md (lane report naming task-97)
### task-100 (dependency)
- docs/reports/lanes/2026-12-09/mcdb100/REPORT.md (lane report naming task-100)
### task-122 (dependency)
- docs/reports/lanes/2026-11-19/BL-MB94C/REPORT.md (lane report naming task-122)
- docs/reports/lanes/2026-11-19/BL-T122/REPORT.md (lane report naming task-122)
### task-123 (dependency)
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-PROOF2/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-PROOF3/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R16/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-R17/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-SUITEFIX2/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-TRIAGE/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-W/REPORT.md (lane report naming task-123)
- docs/reports/lanes/2026-11-19/BL-W2/REPORT.md (lane report naming task-123)

## Dependencies
- task-97 6c.6 INC-6c owner inputs and one-lot re-evaluation · status: BUILT
  final summary: task-97 (MB-42, MF-129, joined task-98), lane mcengine97. Commit A b23849dd4 (prereg-MF-129-1 and the MF-129 panel record) and B 6dd806cd0 (prereg-MB-42-1, round 261); build commit C 0397d6e7b: migration 342 parcel_owner_inputs (written, not applied; J6 task-100 rehearsed it, task-163 applies it on dev after the fold, RR-1024), the record read of the owner entries and the active lot area, the one-lot run hands them to the core and fails closed on the census, renovation rows from the catalogue (reno_fsi_room_m2 reads l2(fsi) x lot_area_m2), the MB42-RECAP capture (task-97 and task-188's 46,104 rows) and the P7 re-pin; board merge 05d5e8dfb (queue row of 342); E 282a58d58 (29 scorecards, row 1 325); round 1 fix G 15af5a2b7 (the census close with no counts, the owner word sets, the lot area guard); J6 schema fix dfea56381 (the parcelOwnerInputs blocks verbatim from the J6 introspect; 342 rehearsal 3 PASS at that pin). Loop round 94: no scorer move (1194 cases). Station PASS on the last work commit dfea56381 (STATION.pass) and on the closing tip.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/GROUNDER-round1-as-committed-2f4c18cb3.md (round 1 as ruled, Sonnet-Rule-O97, outputs at ec75a5e54, re-cited at 15af5a2b7); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/TRIAGE-round1-as-committed-2f4c18cb3.md

Review round 2: 0 fixed, 0 task, 1 ruling, 0 wontfix, 10 pile; grounder docs/reports/lanes/2026-12-09/mcengine97/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcengine97/TRIAGE.md
out-code-review-p4#1 MED ruling RR-0385
- task-100 6c.9 Rehearse J6: MB-89 one-lot run with MB-42 on test stack · status: BUILT
  final summary: MB42-342 job files written by lane mcdb100 in the lane folder MB42-342/gen/, placed by the orchestrator at ~/Buildo-scratch/dbjobs/MB42-342 (77815d4e6, ce62edfde, d87a6dfb2); pin dfea5638149cbc996566c1c876f547a8cbdc05ab (station pass RESULT PASS 2026-12-09T18:38:31Z), digest 03f73ab4cfb5; separate seat IDEMPOTENCY-LENS.md (0 CRITICAL, 0 HIGH, 3 MED) ruled in GROUNDER-LENS.md, LENS-2 and LENS-3 re-reads, IDEM3#2 ruled an environment hold by the output grounder; rehearsal PASS on the test stack 2026-12-09T18:39:33Z (REHEARSAL.pass sha256 fcf86a83374b: hooks_rc 0, T3 passed 6 skipped 0, DB tests rc 0, schema and relations blocks equal, size leg 8192 heap, 24576 index, 32768 total bytes for five rolled-back entries on one lot, r-restore PASS), evidence cc6e86531. Acceptance #4: the measured rolled-back write is enough, no exact G-STOR figure for this job (RR-1096, decision-369). Close released by RR-1098 (task-100 only). Nothing on dev: that is task-163. Output review round 1 (compliance on the plan-protocol, inc-6c and ms-6c lists): 13 findings; the grounder Sonnet-Out-G100 (16fe90592) ruled 7 CONFIRMED (LOW 6, NIT 1), fixed in the records by 6bc0aa2db; 3 CONFLICT (MED), ruled RR-1096 (f848b6445); 3 REJECTED.

Review round 1: 7 fixed, 0 task, 3 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-09/mcdb100/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcdb100/TRIAGE.md
out-compliance-inc-6c#3 MED ruling RR-1096
out-compliance-ms-6c#2 MED ruling RR-1096
out-compliance-plan-protocol#1 MED ruling RR-1096
- task-122 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6c.5a recut · status: BUILT
  final summary: Record-only. Part (c) verified committed as 40cbd77b1 (task-121, BL-MB94C): five recut files plus 105 regenerated goldens; five --check generators rerun clean; old staged tree ~/Buildo-wt-mb94c holds nothing the recut lacks except the superseded stamp/gate narrowing and the period in the sentence. One dated M-246 note added on the MB-94 row of .cursor/MCBYLAWS-QUEUE.md (status line unchanged). Not pushed. Commit sha in the lane final message. Report: docs/reports/lanes/2026-11-19/BL-T122/REPORT.md
- task-123 1.3 MB-44 W: customer-scoped read module behind MAXBLD_WEB_LIVE pinned false (display... · status: BUILT
  final summary: W built behind the off switch: commits a3a625fbb (prereg-MB-44-1 alone, round 197), a5c0f1946 (share-out, goldens unmoved), 25dbc7581 (W, T1 to T10 plus T5b, descriptor, notes, panel record addendum on MF-48); red proven (red.out, 16 failed on the stub) then green through the real hooks (118 related tests). AC evidence: 1 prereg commit a3a625fbb; 2 and 4 and 5 plan altitude, lens review and triage were stage 1 (BL-W PLAN.md section 4, r1-plan.txt, TRIAGE.md with opened lines); 3 write_scope in BRIEF.md; 6 red.out then commit4.out; 7 MF-48 panel record addendum and r2 review committed in 25dbc7581; 8 MF-48 owner row, dated note. NOT built: ST.P1, ST.P2 (settings sha not in the verdict), web render, MB-94 part f, What-we-checked wiring, new switch/table/migration/DB job. Live checks owed: PLAN.md 4a (1) to (4). The customer problem stays open until LS.12 flips MAXBLD_WEB_LIVE. D2 branch: pageForVerdict case not_stored in src/lib/parcels/report-page.ts.
