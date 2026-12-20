---
id: TASK-138
title: >-
  R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed
  element...
status: BUILT
assignee:
  - '@lane-mcreno138'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-20T22:13:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:R6-CARD
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:BLD
  - comp:HS
  - comp:STO
  - R09
  - LANE-REPORT
milestone: m-8
dependencies:
  - TASK-97
  - TASK-100
  - TASK-122
  - TASK-123
  - TASK-191
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-CARD
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L418 sha256=4153d4a4b736
  - >-
    ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L555
    sha256=06525b7973be
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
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
  - >-
    compliance:inc-6c backlog/docs/increments/doc-9 -
    Increment-6c-requirements.md
  - compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md
  - docs/reports/lanes/2026-12-20/mcreno138/REPORT.md
  - docs/reports/lanes/2026-12-20/mcreno138/GROUNDER.md
  - docs/reports/lanes/2026-12-20/mcreno138/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 1080
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: R6-CARD The six renovation options in the report, on the phone and the web: Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning, each built in the full standard option form, with task-137's words, the picture places and the landing sample (card one of four, RR-1226)

What it builds: Option 7 becomes Addition Back and five new option sections follow it, before Option 8. Each has the standard parts in the standard order (RR-1225): the title, the Most space tag, the main picture and concept gallery, the Size and Cost tiles with See details and their two sheets, the By-law variances heading and the neighbours question. No option number (the mock has none). No Can you build bigger? block now (RR-1222 item 2; owed to task-276). A renovation option is shown only when the lot has a stored row for it; a cost reads Not yet evaluated (RR-1198) until the cost run exists. Nothing is blurred, on the phone or the web (RR-1218, RR-1222 item 5). The words are the five new names, the six tile suffixes (the spoken name inside each See details button) and the renovation Size and (up to) tile texts. The six picture places are bound to their sections; no stored picture key is renamed. One Sponsored slot is placed after the group. The landing sample follows the report and shows the six (RR-1227). Tracked Lots gains the five new option names.

Not on this card: the From above and From the side views and the seven Back rows (task-554, built next); the house-details route and stored entry (task-555); the form, the flags and the before-details state (task-556); category chips, counts and the locked flag (Card B); Locked and Unlocked chips, the renovation loader and its models (C2, task-537); the report layout (Card D).

Design sources: the phone mock v25, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v25.html (names, suffixes and figures; v25 has the views corrected, RR-1225). For the web, the six are the standard option form of RR-1225 with the phone mock's names; candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, draws one renovation option only (RR-1070). Mock numbers are illustrative.

After this card alone no lot shows a renovation option: the six stay hidden until a lot has stored house details (RR-1228), so the page, the summary and the rail are today's report without the old Option 7; the goldens, the new renovation state and the landing sample show the six with their data.

Files: backlog/tasks/task-138 - R6-CARD-Renovation-card-section-RA-RI-RB-RE-RF-UB-excluded-until-a-designed-element....md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-141-1.json, docs/reports/panels/MF-141.json, docs/reports/red-evidence/MF-141/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/lib/surfaces/report/core.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/parcels/lookup-flow.ts, src/components/report/ReportPage.tsx, src/components/surfaces/web/sampleScene.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/generated/surfaces/mobile_tracked_lots.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-roof-pair.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/mobile_tracked_lots/, src/tests/report-compute-owner-input.logic.test.ts, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/surfaces/report-footer-date.logic.test.ts, src/components/report/ReportPageToggles.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, src/tests/media-contract.logic.test.ts, src/tests/surfaces/report-honest-k2.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The page table holds six renovation option sections in the order o7, o9, o10, o11, o12, o13, before o8, each with its scenario and size field as PLAN-138-v2 section 2 lists them; o7 and o8 keep their ids, and no stored picture key, favourite or neighbours contract entry is renamed.
- [x] #2 Each of the six carries the standard option parts of PLAN-138-v2 section 3.1 in the standard order, on web and phone, with See details on both tiles and both sheets; each difference from Option 1 is one the plan names with its ruling or its owed row.
- [x] #3 No part of any renovation section is blurred on the web or the phone, and no renovation blur class is added (RR-1218, RR-1222 item 5).
- [x] #4 No renovation option shows an option number; the texts option.o7.label and option.o7.number are removed; the summary, the rail, the gallery and the favourite heart draw and name a section that has no number.
- [x] #5 No Can you build bigger? part is on any of the six; three owed entries tagged task-276 exist for o7, o9 and o10 (RR-1222 item 2).
- [x] #6 The words are page texts: the five new titles, the six tile suffixes as the spoken name inside each See details button (never drawn), and the renovation Size and (up to) tile texts; the one waiting phrase is Not yet evaluated (RR-1198).
- [x] #7 The six picture places of report-images.json are bound to their sections with pick fixed and no drawn_by task-138; mainKeyOf returns each section's key; a picture's label falls back to the title and never throws.
- [x] #8 With no stored renovation rows all six are in response.hidden and send no size key; a computed row shows the option with its size in feet and metres as the server formats it, a not_applicable row hides it and a not_evaluated row shows it waiting; each is pinned by a test with a planted twin seen to fail; the nine existing golden states hide the six as a real response does.
- [x] #9 The owed entries REN, REN-UB and RIMG are removed; R+24 is retagged to task-556; six view entries are tagged task-554; task-138 leaves PINNED_OWNERS in the same commit; no NO TASK gap is added.
- [x] #10 One Sponsored slot, the declared renovation_section, is placed after the sixth renovation option and inside no option; the no-ad golden state holds no value for it.
- [ ] #11 The operator looks, on the web first and on the phone (Pixel 8), using the new state for the six: the six options with titles and no number; the See details sheets of the six; the Back Size tile and sheet row; the tile labels Size (up to) and Total build cost (the cost label of Options 1 to 8, RR-1181, RR-1192); the size tile's dash where the mock draws the phrase (RR-1211); Option 8 keeping its number 8 after six unnumbered cards; the one Sponsored slot after the group; that the phone shows no renovation option before house details; and in the landing sample the thirteen options, the fold scale of the cover, the five cells drawing the existing house, o5, o6 and o8 as clones, and the authored o9 figures (920 sq ft, 85 m2, $644,000), for which the mock gives no figure.
- [x] #12 The landing sample shows the six renovation options as own sections with the mock v25 figures, holds no pending part, and its pins are re-pinned by exact ids; the dated line on RR-0609 is added with the prior text kept.
- [x] #13 Every pin of PLAN-138-v2 section 5 is re-pinned with the prior pin in a dated comment, each changed test title keeps its prior title in that comment, and the roof-pair digest covers o1, o2, o5 and o6 with its value from the C1 run.
- [x] #14 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, rule-lists page, the phone golden with its props written, tracked-golden-capture, emit-mobile-surfaces and generate-surface-registry.
- [x] #15 Spec records: a new Spec 135 row records the six renovation sections, the shown rule, Option 8's kept number and the removed Option 7 bigger parts; Spec 136 and the rule map are regenerated; Spec 126 gains one dated note (prior text kept).
- [x] #16 The owed rows of PLAN-138-v2 section 9 are each on an existing card before close, or in the form section 9 gives for a row with no open card (RR-1018).
- [x] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-141, the prereg and the panel record; the plan review and the output review run as for any regular card, the output review under the 380,000 bound (RR-1229).
- [x] #18 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15); e and f are db tests, not run here.
- [x] #19 Tracked Lots names every option a favourite can hold: the F17 content has a name for o9 to o13, a favourite on any of them draws its option line, and the unknown-option cases use o14.
- [x] #20 Every stored report is recomputed on its next read because the record shape moves (eight types, 31 fields); the moved-shape tests stay unchanged and the count pin is re-pinned.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-20 session 1 (lane mcreno138): launched on plan PLAN-138-v2; commit 0 registers prereg-MF-141-1 (round 281, claimed in ~/Buildo-scratch/ids/round-281 by the orchestrator) and the panel record MF-141.json, with the launch review context docs/reports/reviews/task-138/context-r3.md; no surface path moves; no database touched. Owed rows 9.5 to 9.7 (plan section 12 before-launch item 6, met by section 9): 9.5 no open card (kept in section 9, no table entry); 9.6 task-276; 9.7 task-216.

2026-12-20 session 1 C1 (lane mcreno138): the tests are written first (PLAN-138-v2 section 4). Web locks T1 to T8, T11 to T19 and the tracked re-pins are proven red by a refused commit attempt on the C0 texts (the related run's failures saved in docs/reports/red-evidence/MF-141/c1-red.txt) and stay unstaged until C2; the phone tests (T9, T14, T15, the 4.4 layout check, the tracked o9 to o13 names and o14) are committed red, shown by a run on this tree (Node 24.22, the pre-push form; no Node 22 is installed on this host). Owed rows 9.5 none, 9.6 task-276, 9.7 task-216.

2026-12-20 session 1 C2 (lane mcreno138): ONE work commit (PLAN-138-v2 section 6): the page table (o7 rebuilt, o9 to o13 and ad_reno before o8, kinds.option + size.suffix and cost.suffix, the flags, the owed moves), the page texts, the images table, the F17 names, the landing fills, the renovation page state and the six hidden in the nine existing fixtures, the code of 3.6 (project.ts shown rule and reason row, core.ts gallery label fallback and the suffix spoken name, pictures.ts pictureLabelOf, lookup-flow.ts, ReportPage.tsx, ReportBinding.tsx, the capture, the scene and the cover), every re-pin, the regenerated files, the Spec 135 row, the Spec 126 note and Spec 136. Deviation for the grounder: tile.see_named cannot reach the phone as a screen content key (the screen content is the F02 file, off the Files line), so buildPage fills each suffix part with it ("See details: Back"): the phone reads the suffix part as the button's accessibilityLabel and the web reads it in the sr-only span with the visible words aria-hidden. Extra in-file pins beyond plan section 5 (same files, each with its prior pin in a dated comment): report-page.logic BRIEF_IDS and SCREEN_ORDER. Pre-Review Self-Checklist (Engineering Standards 11, against this diff): 1 no maths in the UI, every figure a server string (fe.05) PASS; 2 a not_evaluated renovation row shows Not yet evaluated and the dash, never a guess (fe.06, RR-1198, RR-1211) PASS; 3 web and phone draw the same parts, the four goldens of the new state re-run (fe.07) PASS; 4 every new value part binds a declared catalogue field, the ad section a declared slot (fe.18) PASS; 5 no renovation part is blurred and no blur class added (RR-1218) PASS; 6 no label, number or bigger part on the six; Option 8 keeps its number PASS; 7 no new component, route, migration or section kind PASS; 8 a picture label never throws and an empty label drops one picture only PASS. Owed rows 9.5 none, 9.6 task-276, 9.7 task-216.

2026-12-20 ruling Sonnet-Route-138-C2 (plan section 5 STOP): the C2 wide related run (refused commit attempt 2, 72 failing in 16 files) reddened three tests off the Files line, each the plan's own change reaching a pin the readers list missed (section 10 line 'src/tests/: not changed'; trap 7): src/tests/report-compute-owner-input.logic.test.ts O8 (the stored record holds eight option types, 3.3 and row 39, so a lot with a house entry records five renovation types a bare lot cannot; re-pinned: the three shared types still differ only by input_stamp, the five extras pinned by name); src/tests/surfaces/report-favourite.logic.test.ts:46 (the v21 page draws seven options, the six hidden, RR-1228; 8 to the seven exact ids); src/tests/surfaces/report-footer-date.logic.test.ts (f) (the six renovation size.panel.ver parts bind bylaw_version, 3.1 item 5; the exact list of ten). The three paths are added to the Files line as test-only paths by the form of the task-485 decision of 2026-12-10 (29b5ba5cb; basis RR-0570) and the task-553 precedent (73166b48d), and each is re-pinned from the run with the prior pin in a dated comment.

2026-12-20 ruling Sonnet-Route-138-C2 (plan section 5 STOP; files already on the Files line): (1) admin-report-preview-live.logic.test.ts B1: the lock 'every bound number has a row the engine writes' found 12 pairs on the six renovation sections: the six size fields (the harness stored rows had no house entry, so ST-4 renovation.js:17 writes no renovation row) and the six reason_text parts on field permitted (a renovation type stores no permitted row, layer3-catalogue.json; project.ts:264 allows no other field and report-honest-k2b stays unchanged; the reason is read from the section's own size row). Ruled: B1 runs with a house entry through a new helper (storedRowsOf unchanged), and a reason_text binding of a renovation type is exempt only when its section also has a size.value catalogue binding, with planted twins. (2) L4 (8 cases), report-roof-pair R1 :135 and report-gallery :109 are re-pinned from the run: the six hidden with no stored row (RULING 1, RR-1228), PAGE_STATES holds 10. (3) report-page.logic task-552 (c) pending-key map re-pinned from the run (thirteen options, the six pending parts). Each with its prior pin in a dated comment.

2026-12-20 departure (PLAN-138-v2 3.1, T15; ruled by Sonnet-Route-138-C2): tile.see_named cannot reach the phone as a screen content key (its content map is the F02 mobile_parcel_detail content file, off the Files line), so buildPage (core.ts SUFFIX_ROLES, SEE_NAMED_TEXT) fills each built size.suffix and cost.suffix part with the page text tile.see_named, {see} the section's built See details part and {suffix} the suffix's own page text ("See details: Back"). The phone reads it as the closed button's accessibilityLabel; the web prints it in an sr-only span with the visible words aria-hidden while closed, and the island hides the span and un-hides the words when the panel is open (ReportPageToggles.tsx added to the Files line). The suffix is never drawn (RULING 2).

2026-12-20 departure (plan 4.3, Node 22; ruled by Sonnet-Route-138-C2 F): the phone runs on this host are on Node 24.22, a supported line; Spec 98:128 reads "Expo SDK 58 tooling requires Node "22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later"; odd-numbered majors such as 23 and 25 are not supported. Mobile CI runs Node 22 in every job." No Node 22 is installed here (node@20, node@24, node@26 only); CI (.github/workflows/test.yml node-version 22) is the Node 22 check.

2026-12-20 dependencies: TASK-191 added (plan section 12 before-launch item 3, missed at launch; task-191 is BUILT, its rows reno_back_* are in the catalogue and the cost lines, parcel-cost.js:416-421).

2026-12-20 size stop (lane mcreno138, MF-141): review diff measured 540,806 bytes / 540,392 characters at 7adbb28c2 (goldens exempt), over the 380,000 bound; ruled by size-stop grounder Sonnet-Size-138 under RR-1229 and RR-1199: N = 560,000, one reviewer, four reading passes of at most 150,000, nothing cut; admin-report-preview-live B1 floor 23 corrected to the run value 71 (route ruling B4 said copy from the run).

2026-12-20 ruling Sonnet-Route-138-C3 (plan section 5 STOP; station run on 04b9449eb): mobile/__tests__/reportChecked.behaviour.test.tsx:479 W4 failed (expected length 8, received 7, off the Files line). Cause: the page's summary now draws no item for an option it hides (Option 7 with no stored row, RR-1228; also any option the server hides), and the loader's per-option rows were the summary's items in the summary's order (storyRowsOf, ReportBinding.tsx), read by place in buildFrame.ts coverCellsOf and BuildAnimation.tsx (rows?.[index]) over the loader's eight options (RR-0609): the Option 7 cell and its alert showed Option 8's row and the Option 8 cell stayed on Loading…; with a house entry (o9 to o13 in the summary) the Option 8 cell would read o9. The same place-match was already wrong for an option hidden before this card (page_option_hidden). Fixed in ReportBinding.tsx (already on the Files line): storyRowsOf returns the loader's eight slots by option id (o1 to o8), a slot whose option the page does not draw is a pending row (it reads the existing "Not yet evaluated", no new text), and o9 to o13 have no slot; buildFrame.ts, BuildAnimation.tsx and the loader content are not changed. W4 is re-pinned with its prior pins kept (length 8, rows[0], null page) and gains a planted twin W4b (a hidden option leaves its own cell without a figure and no other cell takes its row; Option 3 hidden; the renovation state). The path mobile/__tests__/reportChecked.behaviour.test.tsx is added to the Files line as a test-only path by the form of the task-485 decision of 2026-12-10 (29b5ba5cb; basis RR-0570) and the task-553 precedent (73166b48d). RR-0609 stands (eight animated models and the phone loader). Owed to task-537 (RR-1018, for the orchestrator's fold, task-537's card is not edited here): what the loader's Option 7 cell is called, shows and does for a user with no house details entered, and the renovation animation and its models (plan 9.8). The web needs no change: sampleScene.ts reads the summary by option id and is locked by web-landing.ui.test.tsx:906-912; no web loader reads the story rows yet (task-481). Red on 04b9449eb (the pre-fix run of the one file on the unfixed binding, 2 failed, 31 passed): W4 'the stage rows are the page summary items by option id, one per loader option' (expect(rows).toHaveLength(8): received length 7) and W4b 'planted twin: a hidden option leaves its own cell without a figure and no other cell takes its row (by id, not by place)' (a[6] expected kind notEvaluated, received kind value 5,420). After the fix: that file and the five phone files around it, 260 passed.

2026-12-20 ruling Sonnet-Route-138-C4 (plan section 5 STOP; station run on f8e3855d0, three red files): (1) media-contract.logic.test.ts:185-186, the picture place lock gains a dated carve-out for the five kept o7/ keys of Options 9 to 13 (key and words unchanged, plan 3.5, acceptance 1; no stored picture, admin help or contract enum renamed) with a planted twin; (2) report-honest-k2.logic.test.ts:23, Q2 rules on the words "(by-law allows)" where a setting or estimate sits behind the figure, not on every sub text (RR-1181, the mock wording wins): the lock allows size.sub only on the six renovation tiles, content tile.reno.size.sub "(up to)", with a planted twin; (3) report-schema.logic.test.ts:329 re-pinned to 124 gaps, 102 with a task, 22 NO TASK, 0 task-132 retirements, 49 not a gap, 173 rows (mechanical, pin row 29). The two lock paths join the Files line by the form of 29b5ba5cb and 73166b48d (basis RR-0570; RR-1229). Owed: the admin words of the five places still read Option 7 · Renovation · ...; they and the admin upload help change together on the card that first loads those pictures (task-126; task-554 the alternative), for the orchestrator's fold.

2026-12-20 size stop 2 (lane mcreno138, MF-141): review diff measured 560,147 bytes / 559,719 characters at 490e1f3e8, 147 bytes over the 560,000 stop after the C3 and C4 route-ruling fixes (about 19,300 bytes); ruled by size-stop grounder Sonnet-Size-138-2 under RR-1229 and RR-1199: N = 570,000 bytes, one reviewer, four reading passes (pass 4 about 154,700, under the 200,000 ceiling of RR-0716), nothing cut.

2026-12-20 output review round 1 (single form): the one separate reviewer Sonnet-Review-138 reviewed 7a95a329b; its file is saved unedited by save-report (dry run first; 6076 bytes, byte-identical) as docs/reports/lanes/2026-12-20/mcreno138/GROUNDER.md and committed before any fix: 3 findings (review#1 LOW, review#2 LOW, review#3 NIT), 3 dropped after verifying. A first issue of the file was refused by the save-report dry run on its header form (seven fields on one line); the reviewer re-issued it with the seven header lines and nothing else changed.

2026-12-20 fix of the output review round 1 (Sonnet-Review-138; single form, Spec 08 section 7 note of task-540 (B): 'there is no second output round: a fix after the reviewed commit stands with a STATION.pass of the fix and a FIX-CHECK.md in which an agent that is not the lane confirms each fixed path on its newest commit'): review#1 src/tests/report-record.logic.test.ts the six renovation size fields by name beside the count 31; review#2 docs/reports/red-evidence/MF-141/c2-green.txt gains the C4 and C5 red and green lines, as the runs showed them; review#3 src/lib/surfaces/report/core.ts the suffix branch reads SUFFIX_ROLES through Object.hasOwn, with a planted test in report-page.logic.test.ts (a part with role constructor), red on the old line by a refused commit attempt.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-138 (MF-141), lane mcreno138, the six renovation options on the phone and the web (Addition Back and o9 to o13 before Option 8 in the standard option form, no number, shown only from a stored row of their own size field), built on PLAN-138-v2 with route rulings Sonnet-Route-138-C2, Sonnet-Route-138-C3 and Sonnet-Route-138-C4 and size rulings Sonnet-Size-138 and Sonnet-Size-138-2. Commits: C0 bd0bc6f4f; C1 f6da8333f (phone tests red by a run; web locks red by a refused attempt, 22 failing; c1-red.txt); C2 7adbb28c2 (the work: tables, texts, code, goldens, re-pins, the Spec 135 row, a Spec 126 note, Spec 136; related run 2394 passed); C3 04b9449eb (B1 floor 71, c2-green.txt); C4 f8e3855d0 (loader rows by option id, W4 and W4b); C5 490e1f3e8 (picture place and K2 locks narrowed, gap sentence; STATION PASS); inputs 7a95a329b (560,147 bytes within N 570,000); GROUNDER.md 6a1262ae0; fix a4d87f9f5 (review#1 to review#3; STATION PASS, STATION.pass d35349f99); FIX-CHECK.md 32d395dfb signed by the reviewer. Acceptance 11 (the operator's look) stays open at BUILT. Hooks real throughout; nothing pushed; no database touched.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreno138/GROUNDER.md; triage docs/reports/lanes/2026-12-20/mcreno138/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
