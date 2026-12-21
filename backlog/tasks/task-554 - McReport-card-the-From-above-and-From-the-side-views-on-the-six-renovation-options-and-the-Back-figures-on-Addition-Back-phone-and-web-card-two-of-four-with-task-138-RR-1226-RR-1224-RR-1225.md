---
id: TASK-554
title: >-
  McReport card: the From above and From the side views on the six renovation
  options and the Back figures on Addition Back, phone and web (card two of four
  with task-138; RR-1226, RR-1224, RR-1225)
status: BUILT
assignee:
  - '@lane-mcreno554'
created_date: '2026-12-20T16:58:00Z'
updated_date: '2026-12-21T03:17:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
milestone: m-8
dependencies:
  - TASK-138
  - TASK-191
references:
  - docs/reports/reviews/task-554/GROUNDER-PLAN.md
  - docs/reports/reviews/task-554/TRIAGE-PLAN.md
  - docs/reports/reviews/task-554/seat-integration-1.md
  - docs/reports/reviews/task-554/seat-reality-check-1.md
  - docs/reports/reviews/task-554/seat-regression-1.md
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
  - docs/reports/lanes/2026-12-20/mcreno554/REPORT.md
  - docs/reports/lanes/2026-12-20/mcreno554/GROUNDER.md
  - docs/reports/lanes/2026-12-20/mcreno554/TRIAGE.md
priority: high
type: build
ordinal: 225210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
McReport card two of four (with task-138, RR-1226). The six renovation options carry the standard From above and From the side views as every other option does (RR-1224, RR-1225). Addition Back shows its seven Back figures (Addition, Width, Rear, Footprint, Storeys, Height, Main wall height) on the two views and in the size sheet, each bound to a stored field of building type renovation_addition; Back Size is the existing size row. The five other options carry the views with seven waiting rows each reading Not yet evaluated; the row set of the last four is a placeholder until the operator answers. A Back that cannot fit (back_below_min_depth) reads No Back fits in See details and the option reads Not yet evaluated on the tile (RR-1025); the other five Back reason words read Not yet evaluated. The Addition row of the size sheet carries (estimated) when the stored depth was assumed. Owed entries stay in the table: the drawing producer (task-288) and the side pictures (task-126); the five's figures and the computed-0 display on Back/Up and Expand Envelope are owed to task-276; pills and the admin words to task-126. Phone and web. Plan: PLAN-554-v4; head 6f5190aeb.

Files: backlog/tasks/task-554 - McReport-card-the-From-above-and-From-the-side-views-on-the-six-renovation-options-and-the-Back-figures-on-Addition-Back-phone-and-web-card-two-of-four-with-task-138-RR-1226-RR-1224-RR-1225.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-142-1.json, docs/reports/panels/MF-142.json, docs/reports/red-evidence/MF-142/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/lib/report-projection/project.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each of o7, o9, o10, o11, o12, o13 holds the From above and From the side parts in the form Option 1 holds.
- [x] #2 The flags list declares side_o7 and side_o9 to side_o13, and the gallery lock reads view.picture on exactly o1 to o5 and o7, o9 to o13 with the matching flags, with its prior text in a dated comment and planted twins shown red.
- [x] #3 Addition Back shows Addition, Width, Rear and Footprint under From above and Storeys, Height and Main wall height under From the side, bound to reno_back_depth_fit_m, reno_back_width_m, reno_back_rear_yard_m, reno_back_footprint_fit_m2, reno_back_storeys, reno_back_height_m and reno_back_main_wall_m.
- [x] #4 The same seven figures are rows of the Addition Back size sheet; Back Size stays the existing B9.1 row.
- [x] #5 A figure whose stored row is not computed shows the dash and the rows after it keep their own figures; a lot with no stored renovation row shows no renovation option, as task-138 left it.
- [x] #6 The Addition row carries "(estimated)" in the size sheet only, when the stored depth-fit row carries the engine's existing-depth-assumed flag, through the flag est_o7.
- [x] #7 The picture set of Addition Back reads the fitted storeys from the binding o7.side.storeys, with no edit to pictures.ts.
- [x] #8 o9 to o13 hold seven waiting label/value pairs each, 35 pending parts tagged task-276, no number invented.
- [x] #9 No owed entry tagged task-554 remains; the six B17 entries are tagged task-288 and the six VIEW-S entries task-126; the owed count is 39; NO TASK stays 22.
- [x] #10 The landing sample carries a fill for every figure it shows (14 on o7, 35 on the five) and nothing in it reads as pending.
- [x] #11 RECORD_FIELDS reads 38 with the seven names, and the bound-number lock passes with its floor re-pinned from the run.
- [x] #12 Phone and web draw the same rows from the same table with no renderer edit; the page_renovation state and the web renovation state each have a lock for the six faces, and the web lock has the 375 px class case.
- [x] #13 Every re-pinned lock has a dated comment with its prior value and ruling, a planted twin, and a red file under docs/reports/red-evidence/MF-142/, fix commits included.
- [x] #14 The review diff is at or under 400,000 bytes (notice, RR-1229; estimate about 210,000 GUESS, realistic upper about 350,000), goldens exempt; above it the lane stops once and a size-stop grounder rules the new bound with notice and no question, nothing cut.
- [x] #15 The dated notes of plan 9.1 to 9.3 are on task-276, task-126 and task-288, written by the orchestrator on the board before launch, the second task-276 note included.
- [x] #16 A lot whose Back height row is not_applicable no_back_room or back_below_min_depth shows Addition Back as Not yet evaluated with the reason in See details: No Back fits for back_below_min_depth. A computed Back is unchanged. o9 is unchanged. (the computed-0 display on o9 and o10 is owed to task-276, section 9.1)
- [x] #17 The six Back reason words each have a status text: No Back fits for back_below_min_depth and Not yet evaluated for the other five.
- [x] #18 An Addition Back that reads Not yet evaluated sends no cost, size or figure value, and a Tracked Lots favourite on it shows the name with no size.
- [x] #19 The sample figures of Addition Back agree with each other: footprint times storeys equals the size tile and Addition times Width equals the footprint, within rounding.
- [x] #20 The FE-71 row carries the dated note that FE-72 amends its shown rule, and the handbook is regenerated with it.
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
PLAN-554-v4 (planner, 2026-12-20; folds the rulings of Sonnet-Pre-554 and round 1 of Sonnet-Plan-554)

0. Head, order, ids
- Head read: 6f5190aeb "docs(08_agents): plan review evidence for task-554, round 1". Code cites were read at b49730d09; since then only review records and card files changed, so they stand. The builder re-reads each at the lane base (trap 4).
- Order: card two of four. task-138 is BUILT and folded (251d42263). task-554 is built before task-556. Dependencies: TASK-138, TASK-191.
- Ids: MF-142 (.cursor/MCFRONTEND-QUEUE.md:5), FE-72 (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17; Next free id becomes FE-73), prereg-MF-142-1.json. The loop round number is taken from the ledger at launch.
- Mock: v27 is being built (RR-1233); this plan reads v26, /Users/brettpreston_macmini/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v26.html, lines :2896, :5937-5938, :5941, :6717, :6727. The v25 lines :2858, :5850-5856, :5858 are Earlier.

1. Rules, quoted first
- "## RR-1224 (2026-12-20; operator, in session; on RR-1222 item 3)" (:6637). Operator, verbatim: "what are the back figures - we sill want the from the side and from the top views - is this the question?"
- "## RR-1225 (2026-12-20; operator, in session; continues RR-1224)" (:6643). Operator, verbatim: "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"
- "## RR-1232 (2026-12-20, operator, his review of phone mock v26; verbatim)" (:6694): "(1) The in the main visual looks great! The rotation and the birds eye view selection all work" and "(2) The calculations on the top view for the renovations should still apply in the mock."
- "## RR-1233 (2026-12-20, operator, the order for phone mock v27; verbatim)" (:6698): "Also include the renovation top view update"
- "## RR-1198 (2026-12-18)" (:6500). Operator, verbatim: "let's use one phrase for everything - even dahsed lines"
- "## RR-1025 (2026-12-09)" (:5450). Operator, verbatim: "1. done 2, a 3, TASK 510 - there is no view report in the final approved mock (or if there is let me see it?)" (ruled: a Back under 3 m reads No Back fits).
- "## RR-1018 (2026-12-09)" (:5409). Operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all - im unclear what a badge card is and where it is on the mock report.  please explain"
- "## RR-0602 (" (:3097). Operator, verbatim: "Yes, so the sample report should have all fakes number to illustrate what a real one would look like"
- "## RR-1226 (2026-12-20; operator, in session)" (:6648). Operator, verbatim: "great! splitting it is fine.. but you should just do it now"
- "## RR-1221 (" (:6620). Operator, verbatim: "This is wrong we need to work all this work - I just want the plan to include all the things that you nomally fail on - it doesnt matter the taks- following the protocil step by step to avoid continual failures is what I waht but all the tasks need to be done"
- "## RR-1229 (" (:6669). Operator, verbatim: "yes and stop asking - just move forward and if there is an issue let me know.. the practice is if the review is done then we dont want to move to another cards because then we need to re do the plan work"
- "## RR-1199 (2026-12-19)" (:6505). Operator, verbatim: "The plan is completed correct and reviewed why would we start a new card? Just planning here. Also why do you keep stopping for this stuff? Do not do anything just respond"
- "## RR-0716 (2026-12-03)" (:3689): item 5, 200,000 as the size-flag ceiling, "yes to all".
- "## RR-1228 (" (:6664), read and relied on for the hidden rule task-138 left.
- RR-1230 (:6674) and RR-1231 (:6679) are no longer open for this card (ruling 5).

2. Scope
2.1 In: each of the six renovation sections of scripts/surfaces/_schema/report-page.json (ids at o7 :5297, o9 :5640, o10 :5974, o11 :6308, o12 :6642, o13 :6976) carries the Option 1 view parts. o7 carries its seven Back figures bound, on the face and in the size sheet. The five others carry the same seven rows as waiting label/value pairs. The No Back fits rule and six status texts. One new page text, one new flag, six side flags, the landing sample, goldens, generated copies, tests, spec records.
2.2 Not in, each an owed row (section 9): a From above drawing producer (task-288); renovation side pictures, the view.label pills and the admin words (task-126); the five's real figures (task-276); the Build-it view, key dimensions and plan sheets (mock stage).
2.3 o9, stated plainly: o9 (Back and up) has scenario renovation_addition (:5641), the same building type as o7 (:5298), so its Back figures are stored today. It is still built as waiting rows (ruling 1): the registered card says so, the side figures would describe only the Back part, and the up part's height is not computed. Its four from-above figures wait only for the operator's look at mock v27. For o10 to o13 the engine computes no view figure (only renovation_addition gets the fit rows: scripts/lib/compute/maxbld/renovation.js:202; catalogue rows :355-365 of scripts/seeds/bylaw/layer3-catalogue.json).
2.4 Nothing in the acceptance waits for v26 or v27 (ruling 5). Settled by RR-1224, RR-1225 and RR-1232 (1). Still moving and not built here: the v27 renovation top view and circle numbers, the Build-it From above, labels on pictures, any drawing or pill, the five's final figure set, whether Back and up binds the stored Back rows. If v27 changes row words, a words-only edit follows.
2.5 Nothing is cut or moved to lower the size (RR-1221); the card stays one card (RR-1226, RR-1229).

3. What is built
3.1 Table, all six: lotview.above (B17, content lotview.above.label, drawing true, the needs list of :1147), three lotview.note (B18), lotview.caption (B18), above.label (B17), side.label, view.picture (VIEW-S, side true, when side_<o>), in the form of Option 1 (:1147-1198, :1271-1282). Flags side_o7, side_o9 to side_o13 join the flags list (:9-106). No producer sends a renovation drawing or side picture (src/lib/parcels/lot-view.ts:5 "NOT WIRED into any response"; src/lib/report-projection/pictures.ts:93-96), so on a real lot the picture and drawing do not draw; the headings and rows do (ReportBinding.tsx lotView :206-208 returns [] with no drawing; faces :257).
3.2 Table, o7 face rows (label then value, adjacent, one role#brief each). Rules are read from Option 1's rows:
 - Addition: above.row.*, B9.17, reno_back_depth_fit_m, len_ft_m_paren, key o7.above.addition, content above.addition (new text "Addition").
 - Width: B17, reno_back_width_m, len_ft_m_paren, o7.above.width, content above.width (page-text.json:172).
 - Rear: B9.15, reno_back_rear_yard_m, len_ft_m_paren, o7.above.rear, content above.rear (:175).
 - Footprint: B9.11, reno_back_footprint_fit_m2, area_sqft_m2_dot on the face and area_sqft_m2_paren on the sheet, o7.above.footprint, content row.footprint (:37).
 - Storeys: side.row.*, B9.2, reno_back_storeys, int, o7.side.storeys, content row.storeys (:34).
 - Height: B9.3, reno_back_height_m, len_ft_m_paren, o7.side.height, content row.height (:36).
 - Main wall height: B9.18, reno_back_main_wall_m, len_ft_m_paren, o7.side.walls, content side.walls (:176).
 The same rule on face and sheet except Footprint.
 A value part with no sent key reads the dash (core.ts:818); the part is kept, so label and value lists stay paired.
3.3 Table, o7 size sheet: seven size.row.label/value pairs after the B9.1 row and before size.panel.ver, briefs B9.17, B9.21, B9.15, B9.11, B9.2, B9.3, B9.18, keys o7.row.addition, .width, .rear, .footprint, .storeys, .height, .wall, with the rules of 3.2 (Footprint area_sqft_m2_paren). Plus {role size.row.sub, brief B9.17.1, content row.estimated, when est_o7} (page-text.json:42), placed after the B9.17 value. Back Size is the existing B9.1 row of the o7 size sheet (field reno_back_gfa_m2, fe.71's own size field), built by task-138 and not rebuilt here; the card note's 'Back Size' is that row, so the seven rows are the others.
3.4 Table, the five (o9 to o13): the standard parts of 3.1 plus the seven rows of 3.2 as label/value pairs, each value a pending part {pending: available, task: task-276, why: 'Back figure waits for the engine and the v27 look'}; 35 rows. Precedent: o3 and o4 hold pending above.row.value and side.row.value parts today (:3017-3314, :4107-4346). No number is invented on a real report; each reads "Not yet evaluated" (report-presentation.json:473). The row set of o10 to o13 is a placeholder pending the operator's answer (item 1) (item 1: on Expand Envelope, Full Gut Job and the two basement options, the From above and From the side views carry seven waiting rows that read Not yet evaluated because the engine works out no such figures for these types; he is asked at the close look item whether to keep the seven, show fewer, or show none on each of the four; the question and its recommendation are in docs/reports/reviews/task-554/GROUNDER-PLAN.md, Operator items). A no changes only the table: the pending rows of o10 to o13 become what he names, as words and parts only; AC8's 35, TA11's count and pin 12's counts move; no code changes. For o9 the seven rows stay as ruled.
3.5 The six B17 owed entries tagged task-554 are re-tagged task-288 with a why that reads: the From above drawing producer is not wired (lot-view.ts:5); the lotview.above part is placed and draws nothing until task-288 wires it. Six VIEW-S owed entries tagged task-126 are added, one per section, why: the renovation side picture has no key (pictures.ts sideKeyOf); the view.picture part is placed and draws nothing until task-126 adds the key. No entry is tagged task-554. Owed count 33 to 39. NO TASK stays 22.
3.6 Projection flag est_o7 (src/lib/report-projection/project.ts): true when the value o7.row.addition is sent and the stored depth-fit row's flags (StoredRow.flags, :54) hold the word building-types.json:357 maps from existing_depth_assumed. Sheet only; Addition row only; Footprint and Rear carry the same engine flag and are not marked here (ruling 3). The flag is a total function of the sent o7.row.addition value and the stored word. Source and when it holds (trap 8): the engine sets it on every numeric row of five (renovation.js:112-114, the engine key existing_depth_assumed at :113: ex_depth, back_distance_max, back_depth_fit, back_footprint_fit, back_rear_yard), so it is true on every computed Addition, because the existing depth is never entered: the engine always takes it as the footprint over the wall width (renovation.js:69). The engine word is existing_depth_from_footprint_assumed (building-types.json, flag.existing_depth_assumed). est_o7 is false when the stored word is absent (TA5). The mark's condition, the stored depth was assumed, is therefore met by every computed Back; that is intended (RR-1022 Q2, assumption shown).
3.7 No edit expected: src/lib/surfaces/report/core.ts, src/lib/report-projection/pictures.ts (storeysOf reads the binding `<o>.side.storeys`, project.ts:809-814), both renderers (sub joined by brief: ReportPage.tsx:48; ReportBinding.tsx:125), the fields of report-v2.decl.json. o7.side.storeys becoming non-null changes which picture o7 chooses: chooseFrames (pictures.ts:199) and the concept read use clampStoreys(f.storeys) with o7's fixed key, so o7's main picture and concepts follow the Back's storeys. This is AC7 and is intended; the landing sample and the gallery send no sides or concepts and are unaffected. Before launch the builder checks at the lane base whether any media row of key o7/renovation_addition/back carries a storeys rule (a database read; if none the choice does not change).
3.8 RECORD_FIELDS 31 to 38 and RECORD_SHAPE_SHA moves (project.ts:480-484); a stored report is recomputed when its lot's report is next opened; until then Tracked Lots shows no size for that lot and names Option 1 (tracked.ts:203; pinned by parcels-tracked.infra.test.ts:689, no edit).
3.9 Bound-number lock. Each new binding reads a stored field of building type renovation_addition that the engine writes when an owner entry exists (renovation.js:16-20): reno_back_depth_fit_m (catalogue :402, switchboard :215), reno_back_width_m (:403, :216), reno_back_footprint_fit_m2 (:404, :217), reno_back_rear_yard_m (:405, :218), reno_back_height_m (:406, :219), reno_back_main_wall_m (:407, :220), reno_back_storeys (:347, :160). A refused row is still written. Confirmed from text, not a run. The bound-number lock is src/tests/admin-report-preview-live.logic.test.ts B1 (a): the floor at :213 (at least 71), its title :205, and the exact list (a2) at :217-220; all three are re-pinned from the run in C2 (pin 10).
3.10 Layout (trap 12): 375 px and tablet as Option 1; existing row components only.
3.11 The No Back fits rule (ruling 4; RR-1025). Defect at head: with no Back the size row reno_back_gfa_m2 is computed 0 (catalogue :348; increment6c-best-fit.logic.test.ts:351 "Back reads 0"), the shown rule reads only that row (project.ts:612-618), so Addition Back shows 0 sq ft. The size row is computed 0 for both no_back_room and back_below_min_depth (renovation.js:87, noBack at :102), so fe.71's hide rule never fires on them and the height-row arm is the only route; locked by increment6c-best-fit.logic.test.ts:351. Rule, in project.ts terms, inside the options loop (:609-628):
 - Only for a renovation option that the existing lines leave as shownAs 'shown' (so gated, hidden and implausible keep their present result and reason).
 - Look up the field bound by the key `<o.id>.side.height` (a binding lookup like sizeFieldOf :316; no row id in code) and read its stored row.
 - If that row's status is not_applicable and its reason is in renovation.words.not_applicable_reasons of scripts/seeds/bylaw/building-types.json (:390-392: no_back_room, back_below_min_depth), then shownAs = 'not_evaluated' and options[o].reason = that word (line :626 gains this arm after the implausible and no-rows arms).
 - An absent height row, or any other status, leaves the option as it is. So every present test that plants only the size row is unchanged.
 - The existing reason path does the rest: :671 reads options[section].reason first, :672 reads STATUS_TEXT['not_evaluated:' + reason], and the o7 reason note already exists (when reason_o7, report-page.json:5451).
 - o9 is untouched: its rows are pending parts with no key, so it has no side.height binding.
 This is the one place a stored row's own word enters lineage.options[o].reason. The comment at project.ts:81-82 changes, with a dated note and its prior text kept, to say that reason is also set, for a renovation option, from the stored no_back_room or back_below_min_depth word of its height row (task-554). The lineage type is unchanged. TA10 adds a lock that a stored reason on any other option still gives reason null (the twin of admin-report-preview-live.logic.test.ts:591-594, on the Files line), and that this arm is the only route.
 Effect: the summary and size tile read Not yet evaluated, See details reads the status text, est_o7 is false, the picture storeys fact is null. The cost tile and the cost sheet follow the same path: values are sent only for options in shownPermitted (project.ts:714), so a not_evaluated o7 sends no cost, size or figure key.
 Other cases, stated:
 - A Back above 0 whose Height or Main wall height is not_evaluated (fitted_height_above_max, fitted_main_wall_above_max) stays shown with a dash on that row (RR-1211: the dash for a value with nothing stored); the size tile keeps its figure.
 - The words missing_input:* and house_row_* have no status text today; their See details sentence stays as it is. It is owed on task-276 (section 9.1).
 - no_back_room stays Not yet evaluated (registered AC16, RR-1198); only back_below_min_depth reads No Back fits (RR-1025).
 Status texts (seed-report-v2.mjs block :644-657, then report-presentation.json :15-29 by the generator):
 - "not_evaluated:back_below_min_depth": "No Back fits" (RR-1025).
 - "not_evaluated:no_back_room": "Not yet evaluated" (registered acceptance 6; RR-1198).
 - "not_evaluated:fit_inputs_missing": "Not yet evaluated". fit_inputs_missing arrives on the size row, not on the height row. When a fit input is missing and the capped Back is not 0, renovation.js:83 sets the size row to that not_evaluated row, so the existing path makes the option not_evaluated and reads the size row's reason (project.ts:618, :671); this arm is not involved. When the capped Back is 0 the height row reads no_back_room even if the divisor is missing (renovation.js:102-103), which also reads Not yet evaluated. The arm has no fit_inputs_missing case. no_back_room on the height row can also mean the fit inputs were missing with a capped Back of 0; the sentence is Not yet evaluated either way, so the rule must not claim no_back_room means no room. TA10 adds: a size row not_evaluated fit_inputs_missing reads Not yet evaluated, with its twin (a computed height row stays shown).
 The other three words are existing_depth_beyond_lot (the Rear and existing-depth rows, renovation.js:95 and :101), fitted_height_above_max (the Height row, :107) and fitted_main_wall_above_max (the Main wall row, :109). They sit on rows other than the size row, so no screen reads them today (project.ts:669-671 reads the size row only; the new arm reads only no_back_room and back_below_min_depth). Their texts are added all the same, each Not yet evaluated (RR-1198 one phrase), because the card note names the status texts of the six Back reasons and RR-1221 says nothing is cut or deferred.

4. Per-file changes
- scripts/surfaces/_schema/report-page.json: 3.1 to 3.5. No note on line 2 (ruling 6).
- scripts/surfaces/_schema/report-v2-seed/page-text.json: + above.addition. No note on line 2 (ruling 6).
- src/lib/report-projection/project.ts: est_o7, the No Back fits rule, the comment at :81-82.
- scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json: required: six status_text keys: not_evaluated:existing_depth_beyond_lot, not_evaluated:fitted_height_above_max, not_evaluated:fitted_main_wall_above_max (the three words of 3.11, each Not yet evaluated) plus not_evaluated:back_below_min_depth, not_evaluated:no_back_room, not_evaluated:fit_inputs_missing. The presentation hash moves in 72 files under src/tests/fixtures/surfaces/report/, all 40 under src/tests/fixtures/report-page/, and the landing sample.
- scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md: generated, by their generators (trap 2).
- Regeneration order (also Build step 5), each with its check form where it has one: (1) seed-report-v2.mjs with its write flag (presentation and decl provenance); (2) npx tsx scripts/surfaces/report-capture.ts (72 tree goldens; --check); (3) npx tsx scripts/surfaces/report-page-capture.ts (page goldens, props carried over, the landing sample capture; --check); (4) the phone golden test with REPORT_PROPS_WRITE=1 (rewrites the props member only; mobile/__tests__/reportScreens.golden.test.ts:33); (5) report-schema.mjs, rule-lists.mjs, the rule-map and handbook generators; then each check form. A red from any 'is it current' test means the order was wrong, not that a golden is hand-edited. The builder confirms each script's flags from its header at the lane base. report-capture.ts is run, not edited, so no Files entry.
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: fills for the 14 o7 figures, the 35 waiting figures, and est_o7 true on o7. The 49 fills are lane-written illustrative values. Source: RR-0602, operator, verbatim: 'the sample report should have all fakes number to illustrate what a real one would look like'. RR-1227 Reading (the orchestrator's reading, not a ruling): the lane writes the six options' illustrative figures and names them in the operator's look item. The o7 set replaces the v26 :5941 values with a set consistent with the engine: Storeys 2; Footprint 270 sq ft (25.1 m²), so 540 sq ft (50 m²) matches the tile; Width 19.1 ft (5.81 m); Addition 14.2 ft (4.32 m); Height 18.2 ft (5.54 m); Main wall height 17.2 ft (5.24 m); Rear lot depth minus front setback minus existing depth minus Addition, with the sum shown in the TA9 comment. These are derived from the engine formulas (renovation.js:104-109), not from an operator ruling. The change from the mock is named in the look item. The five's 35 fills follow the same rule against each option's own size tile and are named in the look item.
- Own fills override the four common keys: above.row.value#B17, above.row.value#B9.15, size.row.value#B9.15 and size.row.value#B9.21 on o7, and above.row.value#B17 and #B9.15 on each of o9 to o13; the other briefs (B9.17, B9.11, B9.2, B9.3, B9.18) are not in common and are filled as own keys (common block at sample :41-63; capture rule report-page-capture.ts:85). Fill counts do not change.
- src/tests/fixtures/report-page/: renovation.*.json response_fixture is hand-authored (new o7 keys, est_o7); props by step (4) above.
- scripts/surfaces/report-page-capture.ts: no edit expected; on the Files line as a precaution.
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md: row FE-72; line 17 changes only for the id (FE-73) with the minimal dated note; and a dated note on the FE-71 row (prior text kept, M-246 form): FE-72 amends the shown rule of fe.71 (RR-1228): a renovation option whose size row is computed and whose bound height row (key <o>.side.height) is not_applicable with reason no_back_room or back_below_min_depth reads not_evaluated, and its reason reads that height row's word (RR-1025). For every other case fe.71 stands: its reason reads the option's own size row. The handbook is regenerated so fe.71 carries it.
- docs/specs/02-web-admin/126_maxbld_surface_standard.md: one dated note. It carries the same FE-72 amendment sentence; it records that Footprint and Rear carry the same flag and that B9.11.1 and B9.15.1 would extend the mark with no renderer edit; and that the stale task-554 sentence on the table's line 2 is covered here.
- Tests: section 5.

5. Tests first, and the pin table
Every planted row of TA1 to TA11 and of the twins is built with makeStoredScenarioRow (factories.ts:872), as the helper at customer-report-read.logic.test.ts:105 does; factories.ts is not changed.
New locks, each with a planted twin shown red:
- TA1 the six hold the view parts and flags (by section id and role).
- TA2 the o7 face bindings; and an o7 stored row that is not computed sends no key, and the face row reads the dash with the following label and value pairs still aligned (the value part is kept, core.ts:818): with o7's Rear row not computed, Rear reads the dash and the Storeys, Height and Main wall height labels still sit beside their own figures (face and sheet, phone and web), with a twin that drops the value part (red).
- TA3 the sheet rows and the sub part, with the same not-computed case on the sheet.
- TA4, TA5 est_o7 true and false.
- TA6 o7 picture storeys (see pin 11).
- TA7 web faces on the renovation state; plus a 375 px class case in the form of report-page.ui.test.tsx:327 and :368-370 (jsdom draws no layout, so the class is asserted): the o7 face rows and the o7 size-sheet rows carry no fixed or minimum width and no breakpoint class.
- TA8 phone placement on page_renovation.
- TA9 sample fills: every new figure has a fill; TA9 asserts footprint x storeys equals the size tile and Addition x Width equals the footprint within rounding; and that o7's face Width and Rear fills differ from Option 1's.
- TA10 No Back fits: a height row not_applicable with a computed size gives not_evaluated with that reason, the sentence and reason_o7 true. Twins: a computed height row stays shown; o9 with the same rows stays shown. A lineage check for o7. The six status texts by key. A size row not_evaluated fit_inputs_missing reads Not yet evaluated. o7 with a not_applicable height row sends no o7 key of any kind (cost, size, figure). A stored reason on any other option still gives reason null. In src/tests/customer-report-read.logic.test.ts: pickRowOption (exported, tracked.ts:173) on an o7 favourite whose height row is not_applicable gives optionId o7 with maxBuild null.
- TA11 o9 to o13 hold 35 pending rows tagged task-276, by section id and role (twin: a row with no tag is red).
Pin table (prior, then new or "from the run"; each pin has a dated comment with its prior value and a twin). Each twin has its red recorded in cN-red.txt. TA lock names serve as twins only where the table says so.
1. src/tests/surfaces/report-page.logic.test.ts:49-58 BRIEF_IDS: + 'B9.17.1'. Twin: pin 1 a part with brief B9.17.2 is red.
2. :217 PINNED_OWNERS ['task-135','task-262','task-276','task-277','task-554','task-556']: ['task-126','task-135','task-262','task-276','task-277','task-288','task-556'] (both cards are open; TG3 accepts LATER and WAITS). The title at :222 changes to the new count: the owners are exactly the pinned 7. Twin: an owed entry tagged task-554 or an unknown id is red (TG3).
3. :260-281 PINNED_NO_TASK_GAPS 22: 22, not changed.
4. :325 owed by section {o1:2,o2:1,o3:8,o4:2,o5:4,o6:1,o7:3,o8:5,o9:2,o10:2,o11:1,o12:1,o13:1}, :328 length 33, title :311: {o1:2,o2:1,o3:8,o4:2,o5:4,o6:1,o7:4,o8:5,o9:3,o10:3,o11:2,o12:2,o13:2}, length 39. Twin: one extra owed entry on o11, or one removed, is red.
5. :2015-2033 T2 exact role list; pin 5 (T2) prior: ROLES for the five and ROLES plus nbr.answer for o7. New: the lists are written by hand from 3.2 and 3.3: o7 and the five get separate lists (the single ROLES constant splits); label then value adjacent, size.row.sub after the B9.17 value, the seven size pairs after B9.1 and before size.panel.ver. Twins: an extra role is red; the sub placed before its value is red.
6. :2077-2087 T6; prior: viewProblems filters e.task === 'task-554' and expects six B17 entries. New: T6 asserts no owed entry tagged task-554 on any section; the six B17 entries are tagged task-288 and the six VIEW-S entries task-126; each of the six sections holds lotview.above, above.label, side.label and view.picture (by reference to TA1). Twins: a B17 entry on o7 tagged task-554 is red; the same entry tagged task-126 (wrong owner) is red.
7. src/tests/surfaces/report-gallery.logic.test.ts:187-191; prior: view.picture on o1 to o5 only, flags side_o1 to side_o5 only, owed VIEW-S empty. New: view.picture on exactly o1 to o5 and o7, o9 to o13; side_ flags exactly side_o1 to side_o5, side_o7, side_o9 to side_o13; owed VIEW-S on exactly the six renovation sections, each tagged task-126. Twins: view.picture on o8 is red; side_o8 declared is red; a missing VIEW-S owed entry on one of the six is red.
8. src/tests/customer-report-read.logic.test.ts:174 RENO_FLAGS and maps :225, :243: + est_o7 false. Twin: est_o7:true planted on o9 is red.
9. src/tests/report-record.logic.test.ts:141 31: 38; :143 + seven names; title :124. Twin: one of the seven names dropped is red.
10. src/tests/admin-report-preview-live.logic.test.ts; prior: floor 71 (:213), list of exactly six pairs (:217-220), title :205. New: from the run. Twin: one o7 binding removed is red (below the floor and list changed).
11. src/tests/report-pictures.logic.test.ts :76 and :83 are not edited: o7 stays in both null lists. TA6 is a new case with renovation rows planted: o7 reads the fitted storeys. Twins: no reno_back_storeys row reads null; a not_applicable height row (o7 not_evaluated) reads null; a not-shown o7 reads null. The picture-choice effect of 3.7 applies.
12. src/tests/report-schema.logic.test.ts:330 '124 gaps, 102 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 173 rows.' and :332 173: expected 165 gaps, 143 with a task, 22 NO TASK, 214 rows (derived: 124 + 35 + 6; the run confirms). Twin: one pending part deleted is red (one row short).
13. Goldens: regenerated in the order of section 4; counts 47 (report-page.logic :1430) and 40 (:2134) not changed.
14. A pin two commits move is re-pinned in both (trap 1).
Any red not in this table is a STOP (H 4.4): the builder stops, writes the red to the lane record and asks for a route ruling; it does not re-pin on its own.

6. Locks stricter than the operator's words
- report-gallery :187-191 encodes task-525's scope, no operator sentence; RR-1225 widens it; re-pinned (pin 7).
- report-page.logic T6 :2077-2087 encodes task-138's hand-over; rewritten (pin 6).
- T2 :2015-2033 encodes task-138's plan; re-pinned by hand, kept exact (pin 5).
- customer-report-read (c) :871-876 "a not_applicable row hides its option" encodes task-138's rule on the size row. Not narrowed: the new rule reads the height row and gives not_evaluated, not hidden; RR-1025 says "reads". fe.71 is amended on record (section 4).
- The tree and page goldens carrying the presentation hash: regenerated, not hand-edited.
- web-landing.logic :403-411 encodes RR-0602; reached, not narrowed.
- PINNED_NO_TASK_GAPS with TG3 :223-228 encodes RR-1018; reached, not narrowed.
- admin-report-preview-live B1: a floor, raised (pin 10); :591-594 (a stored reason stays out of options.reason) is kept and gains its twin in TA10.
- report-pictures :76 and :83: not edited (pin 11).

7. Commits
- C0 records. C1 phone tests red then green (docs/reports/red-evidence/MF-142/c1-red.txt). C2 the one work commit (c2-red.txt showing every pin of section 5, every twin, and TA10, TA11 red; c2-green.txt).
- In C2, before the wide run: the related-tests command of CLAUDE.md Allowed Commands, run on src/lib/report-projection/project.ts and on src/lib/parcels/report-compute.ts.
- Every later commit that narrows or re-pins a lock, fix commits included, has its own cN-red.txt written first.
- Then the wide related run, the measured size stop, the station.

9. Owed rows (RR-1018). The orchestrator writes these dated notes on the board before launch; the three card files stay off this card's Files line.
9.1 task-276, first note (on the card): "Dated note 2026-12-20 (orchestrator; RR-1018; RR-1222 item 2; RR-1224; RR-1225; plan ruling Sonnet-Pre-554): the future iteration of the renovation sections (B12 on o7, o9, o10) also carries the From above and From the side figure rows of o9 to o13, built by task-554 as waiting rows tagged task-276; their binding waits for the engine rows of the five types and for the operator's look at mock v27 (RR-1233). o9's four from-above figures (Addition, Width, Rear, Footprint) are stored today under renovation_addition and wait only for that look." Second note, to append (plan ruling Sonnet-Plan-554): the row set of o10 to o13 is a placeholder pending the operator's answer (item 1) (item 1: on Expand Envelope, Full Gut Job and the two basement options, the From above and From the side views carry seven waiting rows that read Not yet evaluated because the engine works out no such figures for these types; he is asked at the close look item whether to keep the seven, show fewer, or show none on each of the four; the question and its recommendation are in docs/reports/reviews/task-554/GROUNDER-PLAN.md, Operator items); o9 and o10 with a computed 0 (no up part and no Back; no gain) show 0 sq ft today; their Not yet evaluated rule is owed here; and the See details sentence for the missing_input and house row reasons.
9.2 task-126: "Dated note 2026-12-20 (orchestrator; RR-1018; RR-1225; plan ruling Sonnet-Pre-554): item 3 also covers the six renovation sections o7, o9 to o13: a side picture place and key for each (pictures.ts sideKeyOf has none for them) and the view.label pills on the pictures; task-554 places the view.picture parts and the flags side_o7, side_o9 to side_o13, which draw nothing until a key exists. The admin words 'Option 7 · Renovation · ...' for the five picture places change here with the help text (RR-1231 task-138 C4 ruling)." The six VIEW-S owed entries of 3.5 carry this tag.
9.3 task-288: "Dated note 2026-12-20 (orchestrator; RR-1018; RR-1225; plan ruling Sonnet-Pre-554): the drawing builder for lotview.above also serves the six renovation option sections (o7, o9 to o13), reading the existing footprint and the new part from the stored rows; task-554 places the lotview parts on them and they draw nothing until the builder is wired." The six B17 owed entries of 3.5 carry this tag.
9.4 view.label pills: with 9.2.
9.5 Admin words: stay on task-126 (ruling 7).
9.6 o7 R+24 (task-556) and B12 o7/o9/o10 (task-276): unchanged.
Checked: task-288 WAITS, task-126 LATER (item 3 "The side pictures", card :48), task-276 WAITS; task-544 has Files "none" (:45) and takes nothing.

10. Readers, one path per line (list from the plan-prep readers refusal; every line read at b49730d09 and unchanged at 6f5190aeb)
Position: no test holds a literal index into o7 or o9 to o13. Renderers pair the k-th label with the k-th value in a role group (ReportPage.tsx:66-88; ReportBinding.tsx:128-144), so each label is added with its value. Sub texts join by brief; sample fills by role#brief.
Moved, on the Files line (not repeated in the form below): src/tests/surfaces/report-page.logic.test.ts (pins 1 to 6, TA1 to TA3, TA11); src/tests/surfaces/report-gallery.logic.test.ts (pin 7); src/tests/customer-report-read.logic.test.ts (pin 8, TA4, TA5, TA10 with the pickRowOption twin); src/tests/report-record.logic.test.ts (pin 9); src/tests/admin-report-preview-live.logic.test.ts (pin 10, the TA10 reason twin); src/tests/report-pictures.logic.test.ts (TA6 as a new case; :76 and :83 not edited); src/tests/report-schema.logic.test.ts (pin 12); src/tests/surfaces/web-landing.logic.test.ts (TA9); src/tests/surfaces/web-landing.ui.test.tsx (sample lock); src/tests/surfaces/report-page.ui.test.tsx (TA7); src/tests/surfaces/surface-validate.logic.test.ts (:294-296 re-run on regenerated goldens); mobile/__tests__/reportScreens.golden.test.ts (TA8; :239 runs over 35 more pending parts; the props write of section 4); mobile/__tests__/reportPage.behaviour.test.tsx (TA8).
Importers:
- scripts/analysis/gates/rule-map.mjs: not changed, :24 names the rule map file it writes; it is run in C2 as the generator and its code is not edited
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, :22 and :262 name the queue path and the MF prefix only; the MF-142 row is written by the orchestrator in the row form
- scripts/analysis/report-schema.mjs: not changed, :39 names the declaration; run in C2 as the generator; RS-4 :313-326 checks top-level registry keys only, so six more status texts raise no finding
- scripts/analysis/rule-lists.mjs: not changed, :898 names the generated page it writes; it is run in C2 and its code is not edited
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, :21 and :123 read only the states.lifecycle texts of the presentation file; no lifecycle text changes, so no phone generated file moves
- scripts/surfaces/generate-surface-handbook.mjs: not changed, :35 names the register it reads; it is run in C2 after the FE-72 row and its code is not edited
- scripts/violations/generate-surface-registry.mjs: not changed, :92 holds the Spec 126 path and :939, :1308 only print it in a link line; the spec text is not parsed
- src/app/admin/report-preview/goldens.ts: not changed, :5-10 import tree goldens by file name; no golden file is added, removed or renamed by this card
- src/components/report/ReportView.tsx: not changed, :10 and :13 read the states.view labels of the presentation file only; those labels are not edited
- src/components/surfaces/web/StaticBinding.tsx: not changed, :86 and :126 read the states.checked citywide keys only; no checked text is edited
- src/lib/admin/report-preview-live/stored-page.ts: not changed, :18 imports the types Lineage and PageResponse only; flags is already Record<string, boolean> (project.ts:101)
- src/lib/parcels/consumer-lookup.ts: not changed, :27 imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not edit
- src/lib/parcels/lot-size-entry.ts: not changed, :23, :27 and :127 read page texts by their own keys; one key is added and none is changed or removed
- src/lib/parcels/lot-view-rule.ts: not changed, :14 and :42-43 read drawing.states and drawing.classes of the table only; neither list is edited
- src/lib/parcels/report-compute.ts: not changed, :34 calls projectStoredPage and passes its result on; the new flag and rule arrive through that call with no edit here
- src/lib/parcels/report-record.ts: not changed, :28, :102-103 and :133 read RECORD_FIELDS and RECORD_SHAPE_SHA by name; the seven more fields are stored with no edit (plan 3.8)
- src/lib/parcels/tracked.ts: not changed, :49 and :127-132 read the binding of key <id>.size.value and the option ids; its code is unchanged and its input moves: the record shape, and for a favourite on o7 with no Back the shown_as, now not_evaluated, so the favourite gives the name only (tracked.ts:158) where it gave 0 sq ft
- src/lib/parcels/what-we-checked.ts: not changed, :29 imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not edit
- src/lib/placements/contract.ts: not changed, :14 and :27 read the ad_placements block of the presentation file only; no placement is edited
- src/lib/placements/preview.ts: not changed, :12 and :40 read the response_fixture of ad_slot_present.web.json; only that golden's input hashes move
- src/lib/report-projection/read-stored.ts: not changed, :29, :39-45, :155 and :355 build column lists from parcels, resolution and neighbourhood bindings; the seven new bindings are catalogue kind
- src/lib/surfaces/maxbld-landing.ts: not changed, :35, :74-75 and :179-185 read sample.address and the illustrative bigger and nearby texts; none of the three is edited
- src/lib/surfaces/report/data.ts: not changed, :7-17 gathers the committed files into reportCtx and passes them through; it names no key or count
Tests and count or pin readers:
- src/tests/customer-report-compute.logic.test.ts: not changed, :58 imports the projection; :302 asserts a no-row lot sends no option value key, and the new keys are sent only when computed
- src/tests/db/coa-neighbours.db.test.ts: not changed, :16 imports the type LotFacts only, which this card does not edit
- src/tests/factories.ts: not changed, :869 imports the types StoredRow and LotStamp only; makeStoredScenarioRow :872 is used by the new tests and not edited
- src/tests/format.logic.test.ts: not changed, :19 imports the constant SQFT_PER_M2 only; :270 checks format words, none edited
- src/tests/parcels-tracked.infra.test.ts: not changed, :84 and :113 use RECORD_SHAPE_SHA by name with no literal; :546 reads option ids only; :689 already pins the earlier-shape case (no size, Option 1)
- src/tests/property/report-card-format.property.test.ts: not changed, :15 imports the constant SQFT_PER_M2 only, which this card does not edit
- src/tests/property/report-length.property.test.ts: not changed, :17 imports the constant SQFT_PER_M2 only, which this card does not edit
- src/tests/property/report-most-space.property.test.ts: not changed, :7 imports mostSpaceOption only; that function is not edited by this card
- src/tests/property/report-neighbours.property.test.ts: not changed, :12 imports neighboursSentence only; that function is not edited by this card
- src/tests/property/report-sqft-rounding.property.test.ts: not changed, :13 imports the constant SQFT_PER_M2 only, which this card does not edit
- src/tests/report-lot-size-rule.logic.test.ts: not changed, :28 and :42; :80-81, :183 and :244 read three existing status texts by key; fullRows :69-70 are all computed so the No Back rule does not fire
- src/tests/report-most-space.logic.test.ts: not changed, :9, :22 and :26 read size bindings and plant every RECORD_FIELDS row as computed, so the height row is computed and o7 stays shown
- src/tests/report-projection-settings.logic.test.ts: not changed, :13 imports two constants; :29 scans project.ts text for settings literals, and this card adds none
- src/tests/report-record.infra.test.ts: not changed, :49 imports RECORD_SHAPE_SHA by name and types; it holds no literal of the value
- src/tests/report-roof-pair.logic.test.ts: not changed, :17 and :28; the digest covers o1, o2, o5, o6 (:160-176); :133 plants no height row so the hidden list stands
- src/tests/surfaces/engine-inputs-bind.logic.test.ts: not changed, :14 and :42 read one existing status text; the seven new fields are catalogue fields that do not match LEGACY :24
- src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, :20 and :91 filter bindings of kind bylaw_results only; no such binding is added
- src/tests/surfaces/report-favourite.logic.test.ts: not changed, :22, :31 read the v21 page golden (the six are hidden there) and :36 scans four files for a word list; :46-47 are v21 ids
- src/tests/surfaces/report-footer-date.logic.test.ts: not changed, :20 and :75 read the footer section and version lines (:130) only; the footer is not edited
- src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, :12, :17 and :30-65 read the lot section's yes_no bindings and the o1, o2 lot rows only
- src/tests/surfaces/report-mobile.logic.test.ts: not changed, :16 and :23 read lifecycle texts and the capture's state lists; :82 pins section ids and no section is added
- src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, :23, :46 and :107-138 read bindings of the neighbourhoods kind and one declared field only
- src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, :16, :197-200 pin ten coa_neighbours bindings and :212 reads neighbour texts; no such binding or text is added
- src/tests/surfaces/report-sheet-a11y.ui.test.tsx: not changed, :22 and :26 draw the v21 web page golden, in which the six renovation options are hidden
- src/tests/surfaces/site-footer-route.ui.test.tsx: not changed, :28 and :31 draw the v21 page goldens for the footer only; the footer is not edited
- src/tests/surfaces/site-footer.ui.test.tsx: not changed, :27 and :33 draw the v21 page goldens for the footer only; the footer is not edited
- mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, :52 reads the checked block of ready.mobile.json; W4 :477-483 and W4b :490-512 read summary items by option id and none is added
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, :33 reads the view of page_v21.mobile.json, in which the six renovation options are hidden
- mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, :54 reads the v21 props view and :273 the ready props; the six are hidden in v21
- mobile/__tests__/useParcelLookup.test.ts: not changed, :177 reads the view of page_v21.mobile.json, in which the six renovation options are hidden
- src/tests/admin-placements-seed.logic.test.ts: not changed, :28 reads the ad_placements block of the presentation file only; no placement is edited
- src/tests/backlog/backlog-brief.logic.test.ts: not changed, :467 holds two path names as a planted Files text; it opens neither file
- src/tests/backlog/backlog-fold.logic.test.ts: not changed, :83-97 hold path names used in a planted board; no real file content is read
- src/tests/backlog/check-lane-close.logic.test.ts: not changed, :741-745 and :2058 hold planted paths in a scenario board; no real file content is read
- src/tests/backlog/check-task-files.logic.test.ts: not changed, :184-186 hold three path names for a planted board; no real file content is read
- src/tests/backlog/plan-readers.logic.test.ts: not changed, :59 and :87 assert the tool's output over readers that exist today; none is removed
- src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :152-170 map path kinds to owners; no path kind is added by this card
- src/tests/backlog/rule-lists.logic.test.ts: not changed, :382 lists path kinds and :489 reads the generated page, which is regenerated in C2 by its own generator
- src/tests/db/admin-placements.db.test.ts: not changed, :37 reads the ad_placements block of the presentation file only; no placement is edited
- src/tests/hooks-composition.infra.test.ts: not changed, :715 maps a golden's path name to its pin test; no path or pin row is added
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, :28 names the queue path and :279-439 write planted register text into a test repo
- src/tests/mcbylaws-gate.logic.test.ts: not changed, :566 writes planted register text into a test repo; the real register is not read
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, :16 names the queue path for the id ledger check; MF-142 is the next free id (queue :5)
- src/tests/mctest/sweep.logic.test.ts: not changed, :35 names page_v21.mobile.json as a sweep input; the six are hidden in v21
- src/tests/media-contract.logic.test.ts: not changed, :37 and :185 read the option section ids; :170-200 picture keys; no section or place is added
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, :380-405 refuse a part bound to a cost-menu source; the seven new fields have catalogue sources
- src/tests/parcel-lot-view.logic.test.ts: not changed, :27 reads drawing.states and drawing.classes only; neither list is edited
- src/tests/parcels-lookup-page.logic.test.ts: not changed, :71 reads the v21 props golden; :303 view.picture is built only where sides exist
- src/tests/placements-preview.logic.test.ts: not changed, :52-55 compare response keys with ad_slot_present.web.json; no response key is added to that fixture
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, :63-74 refuse an early expires_at in the page goldens; regeneration keeps the fixtures' far-future values
- src/tests/spec-notes-1b.logic.test.ts: not changed, :21-22 check the dated-note form of Specs 126 and 135; the new notes follow that form
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, :24 and :245 check parts bound to fitted_family rows; the reno_back fields are outside that family
- src/tests/surfaces/auth-class-parity.infra.test.ts: not changed, :103 reads the queue file for its own row text; the MF-142 row does not touch that row
- src/tests/surfaces/build-animation-content.logic.test.ts: not changed, :30 and :64 compare option labels and names with page texts; none of those texts is edited
- src/tests/surfaces/contract-binding.logic.test.ts: not changed, :147 parses the register rows for lock names; FE-72 follows the row form
- src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, :490-491 name the rule map and handbook pair, both regenerated in C2 by their generators
- src/tests/surfaces/lot-map-help-link.logic.test.ts: not changed, :144 reads the queue file for its own row text; the MF-142 row does not touch that row
- src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, :52 lists paths and :273-279 plant edits of core.ts text; core.ts is not edited by this card
- src/tests/surfaces/mcfrontend-queue.infra.test.ts: not changed, :15 checks the queue file's row form; the MF-142 row is written in the form of MF-141
- src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, :13 names Spec 126 for its status table; this card adds one dated note only
- src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, :18 resolves each lock a register row names; FE-72 names tests that exist after C2
- src/tests/surfaces/render-smoke.logic.test.ts: not changed, :161 parses register rows for status and locks; :78 pins 17 of another list; FE-72 follows the row form
- src/tests/surfaces/report-binding.logic.test.ts: not changed, :39 lists the seed script among scanned files; :57-94 check source kinds, and no source kind is added
- src/tests/surfaces/report-checked.logic.test.ts: not changed, :364-380 scan the presentation and page texts for the old report name; no new text holds it
- src/tests/surfaces/report-golden-parity.logic.test.ts: not changed, :52 and :64-68 compare each golden node with the registry; both are regenerated together in C2
- src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, :15 and :26-34 lock the role size.sub and the words "by-law allows"; this card adds size.row.sub and no such words
- src/tests/surfaces/report-honest.logic.test.ts: not changed, :20 and :24 read the disclosure_texts codes only; :45, :74 use planted nodes
- src/tests/surfaces/report-projects-part.logic.test.ts: not changed, :27 clones the v21 web response fixture for the projects part; that fixture is hand-kept
- src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, :68 reads the v21 response; :23, :25 option ids; :107-109 size parts only
- src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, :17 reads Spec 126 for its accessibility notes; this card adds one dated note elsewhere
- src/tests/surfaces/screen-fixture.ts: not changed, :48 holds the Spec 126 path as a fixture value for screen descriptors; the file is not opened
- src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, :123 reads the queue file for its own row text; the MF-142 row does not touch that row
- src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13 checks that the spec paths exist; no spec file is moved or renamed
- src/tests/surfaces/surface-conformance.logic.test.ts: not changed, :343 pins 715 screen content strings, :351 names the queue path, :597 pins 182 descriptors; no screen content file changes
- src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, :89-92 read the entered.source and entered.recalc page texts only; neither is edited
Other tests opened earlier (not in the refusal; kept for the record):
- src/tests/surfaces/report-render.logic.test.ts: not changed, :55-57, :112-113 and :230 read tree nodes and the not_modelled text by key; no key is removed
- src/tests/surfaces/parity.golden.test.ts: not changed, :37 holds the status field name as a constant only
- src/tests/surfaces/new-row-zero-code.golden.test.ts: not changed, :53-56 use planted status_text field cases on a planted context
- src/tests/report-compute-owner-input.logic.test.ts: not changed, :235-256 read option keys and three shared types; :199 is the engine's row count
- src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, :83-87 check the declaration's catalogue fields; none is added
- src/tests/surfaces/report-pictures-render.logic.test.ts: not changed, :180-181 pin admin upload words, which stay owed on task-126
- src/tests/surfaces/ad-slot.golden.test.ts: not changed, :17-23 read tree goldens and ad slots, regenerated together in C2
- src/tests/surfaces/ad-targeting-keys.logic.test.ts: not changed, :27-28 join the ad contract with the presentation's placements only
- src/tests/placements-contract.logic.test.ts: not changed, :39 joins placements with the ad contract only; no placement is edited
- src/tests/report-checked-producer.logic.test.ts: not changed, :28-29 build the what-we-checked tree only; no checked text is edited
- src/tests/parcel-lookup-gate.infra.test.ts: not changed, :106 reads the v21 props response and :523 the checked fixture; the six are hidden in v21
- src/tests/parcel-lot-form.logic.test.ts: not changed, :24 reads the lot form texts of the presentation file only; none is edited
- src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts: not changed, it checks engine rows only and the engine is not edited by this card
- mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, :185 and :355 count four waiting texts among loader rows; :256 reads props by state name
- mobile/__tests__/pageTable.logic.test.ts: not changed, it runs generic page-table cases on planted tables, not on the report table
Fixture folders this card does not touch (none holds the presentation hash or any moved text, by grep at head; task-138's fold moved none of them except where said):
- mobile/__tests__/fixtures/: not changed, the four situation files (account, lotMap, parcelSearch, wall) are hand-kept inputs of other screens' tests
- mobile/__tests__/fixtures/surfaces/: not changed, written by emit-mobile-surfaces.mjs (:115) from the screen goldens of other surfaces; no input of it changes here
- src/tests/fixtures/cost/: not changed, cost engine expected values; this card edits no engine file, setting or catalogue row
- src/tests/fixtures/layer3/golden-25/: not changed, engine inputs and expected rows of the 25 golden lots; this card edits no engine file or catalogue row
- src/tests/fixtures/mcbylaws-gate/: not changed, one test-only driver script for the gate; it reads no file this card moves
- src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_media_delete/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_media_upload/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_media/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_offers/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/admin_placements/: not changed, screen goldens of an admin surface built from its own descriptor and content file
- src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, phone screen goldens written by account-golden-capture.ts from that screen's own content
- src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, phone screen goldens of the lot map screen, built from its own content file
- src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, phone screen goldens written by opening-golden-capture.ts from that screen's own content
- src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, phone screen goldens of the search screen, built from its own content file
- src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, phone screen goldens of the semi question screen, built from its own content file
- src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, phone screen goldens of the wall screen, built from its own content file
- src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, tracked-lots goldens; task-138 moved them through its own content file, and this card edits no tracked-lots text
- src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, lot size entry goldens; they hold no presentation hash and read only their own entered texts
- src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, lot size entry goldens; they hold no presentation hash and read only their own entered texts
- src/tests/fixtures/surfaces/web_account_delete/: not changed, web screen goldens of the account delete page, built from its own content file
- src/tests/fixtures/surfaces/web_account/: not changed, web screen goldens of the account page, built from its own content file
- src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, web screen golden of the checkout cancel page, built from its own content file
- src/tests/fixtures/surfaces/web_checkout_success/: not changed, web screen goldens of the checkout success page, built from its own content file
- src/tests/fixtures/surfaces/web_help/: not changed, web screen golden of the help page, built from its own content file
- src/tests/fixtures/surfaces/web_landing/: not changed, the two landing screen goldens hold the landing's own texts and not the sample report (no o7 or view text in them)
- src/tests/fixtures/surfaces/web_maxbld_error/: not changed, web screen goldens of the error page, built from its own content file
- src/tests/fixtures/surfaces/web_plans/: not changed, web screen goldens of the plans page, built from its own content file
- src/tests/fixtures/surfaces/web_privacy/: not changed, web screen golden of the privacy page, built from its own content file
- src/tests/fixtures/surfaces/web_terms/: not changed, web screen golden of the terms page, built from its own content file
Scripts that read the status text key list, none edited: scripts/surfaces/report-checks.mjs:58 and :82 (a not_evaluated reason must have a text; six are added, none removed); src/lib/surfaces/report/core.ts:75.

11. Size (ruling 8), by group
As ruled at v3:
- report-page.json: o7 face 3,795 + o7 sheet 2,400 + five x view parts 7,800 + 35 waiting rows x 360 = 12,600 + flags 200 + six owed removals 1,500 = 28,295; + 10 % context = 31,100. No line-2 note.
- page-text.json: 100.
- Landing sample: 49 fills 2,900 + rendered parts 22,900 + response values 2,500 + line-7 reprint 2,800 = 31,100; + 10 % = 34,200.
- Tests: 53,200 + 3,000 for the No Back fits locks = 56,200.
- Code and generated: project.ts 3,800; schema md 8,200; rule map 400; decl 600; capture 1,500; presentation and seed 1,800 (1,500 + 300 for the three more texts) = 16,300.
- Spec records: Spec 135 row 3,000 + line 17 reprint 2 x 10,230 + 500 = 24,000; Spec 136 3,000; Spec 126 2,000 = 29,000.
- Records: 15,500.
- Total: about 210,000 characters. GUESS, by reading at v4 (report-page.json 34,800; page-text 100; sample 34,200; tests 64,200; code and generated 20,100; spec records 38,800; records 17,500; sum 209,700); only the two reprinted lines (register line 17 about 10,200 and the FE-71 row about 3,600, each printed twice) are MEASURED; over the 200,000 flag of RR-0716, the raise read as covered by RR-1229 (not a ruling for this card).
- Realistic upper: about 350,000 characters, a projection on task-138 measured group factors (tests 2.65, report-page.json 1.31, code 1.50, sample 0.93, other 1.58; the two reprints fixed): 170,300 + 45,500 + 32,000 + 30,300 + 100 + 45,300 + 27,700 = 351,200; the uniform 1.66 form gives about 330,000 and understates a test-heavy card.
- Stop bound for task-554: 400,000 bytes (wc -c of the saved review diff), goldens exempt, one reviewer, up to four reading passes of at most 150,000 cut at file boundaries; it is a grounder setting with notice, not an operator number; basis RR-1229, operator, verbatim: 'yes and stop asking - just move forward and if there is an issue let me know' (his ruled yes is for task-138; read as covering this card, and if he objects he says so), RR-1199 (operator, verbatim: 'Also why do you keep stopping for this stuff? Do not do anything just respond'; the orchestrator's reading, not his words: a size overrun on a reviewed plan is not a question for him; a grounder rules, the orchestrator logs the raise and the lane continues), RR-1221 (nothing cut or deferred) and task-138's two size-stop rulings (N 560,000, then 570,000, notice only); Spec 137 7.1: a size ruling is made once per card, and this is it; above 400,000 the lane stops once, a separate size-stop grounder rules the new N under RR-1229 and RR-1199, the orchestrator logs it and tells the operator without asking, and nothing is cut or moved.
- Notice for the card note, no question: task-554 is estimated at about 210,000 characters (GUESS); realistic upper about 350,000; stop bound 400,000 bytes, goldens exempt, notice only, a size-stop grounder above it.
Re-derived at v4 after the round 1 folds (by reading, GUESS; size ruled by Sonnet-Size-554): report-page.json 34,800 (the six B17 entries are re-tagged, not removed, 3,300; six VIEW-S entries 1,500); page-text 100; sample 34,200; tests 64,200 (twins for seven pins, the dash cases, the 375 px case, the TA10 additions, the hand-written T2 lists); code and generated 20,100 (project.ts 4,200; schema md 11,600 for 41 rows; rule map 400; decl 600; capture 1,500; presentation and seed 1,800); spec records 38,800 (Spec 135 24,000 plus the FE-71 row reprint 2 x 3,609 + 600; Spec 136 4,500; Spec 126 2,500); records 17,500.

12. Checklists
Before launch:
1. Re-read every cite at the lane base; state the head.
2. Point 1: re-run the reader greps of section 10; any new reader gets a line and, if moved, a place on the Files line.
3. Point 2: confirm no literal part index into the six sections.
4. Point 3: the section 6 rulings are quoted in each re-pin comment.
5. Point 4: the estimate, the upper figure and the 400,000 bound with notice are on the card.
6. Point 5: the seven lines of 3.9 re-read.
7. Point 6: docs/reports/red-evidence/MF-142/ is on the Files line.
8. OPEN 1 to 8 of v2 ruled by Sonnet-Pre-554; round 1 ruled by Sonnet-Plan-554; the owed notes of 9.1 to 9.3 are on their cards, the second task-276 note included.
9. The media-row read of 3.7 (does any o7/renovation_addition/back row carry a storeys rule) is done and written down.
Build:
0. Before the wide run: the 5-10 item self-skeptical checklist from Spec 136 fe.71 and fe.39 and Spec 126, PASS or FAIL per item against the diff (standards :288), and the sibling list (standards :289, applied because 3.11 is a fix): o9's stored Back rows, o10's computed 0, the Tracked Lots favourite, the admin preview lineage, the cost tile.
1. Tests first; a red file before each work commit, fix commits included.
2. Each re-pin carries a dated comment with the prior pin and the ruling.
3. Each planted twin shown red.
4. Each label added with its value, adjacent.
5. Regenerate in the order of section 4, then each check form.
6. After C2 run the bound-number lock and write its numbers.
7. The related-tests command on project.ts and report-compute.ts, then the wide related run; a red outside the pin table is a STOP.
8. Measure the review diff by file; above 400,000 bytes is a STOP.

Failure-path block:
null: applies, section 3.2 (a row not computed sends no key and the part reads the dash; project.ts:714-716, core.ts:818) and 3.11 (an absent height row changes nothing).
link expired: not applicable, this card adds no link and no stored address of any kind, so no cached link can lapse later.
request fails: not applicable, no request is added and the page read path is not changed.
row absent: applies, section 3.9 (no owner entry, no renovation row, option hidden; project.ts:616).
user not entitled: not applicable, entitlement is decided before projection and is not touched here.
Reduce Motion: not applicable, no motion is added; the rows and labels are static text parts.
read error: not applicable, the stored-row read and its error path are unchanged by this card.

Database: adds no table, the work changes the page table, one page text, six status texts, the projection (one flag, one shown rule arm), the landing sample, generated copies, goldens, tests and spec records, with no migration and no stored row; the record shape value moves, so a stored report is recomputed when its lot's report is next opened.
Ids claimed: MF-142, FE-72

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
Known traps block:
1: applies, section 5 row 14
2: applies, section 4 (generated files with their generators and the regeneration order)
3: applies, section 7 (commit messages name rows in words)
4: applies, section 0 and checklist step 1
5: applies, section 4 (response fixtures, page goldens, sample fills)
6: not applicable, no new file is added under a component glob by this card
7: applies, sections 5 and 10
8: applies, sections 3.6 and 3.11
9: applies, section 4 (renovation.*.json response_fixture hand-authored; props written by the phone golden test)
10: applies, the Description block
11: applies, section 0 (the loop round is written once, last)
12: applies, section 3.10 and TA7
13: applies, section 3.11 (no sentence is invented: six status texts use words ruled in RR-1025 and RR-1198)
14: applies, section 9 (items task-138's fold carried)

Plan review round 1: 51 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-554/GROUNDER-PLAN.md; triage docs/reports/reviews/task-554/TRIAGE-PLAN.md
plan-compliance-mobile-98#2 MED folded pin 1 a part with br
plan-compliance-ms-6c#1 MED folded fitted_height_above_
plan-compliance-plan-protocol#1 MED folded Each twin has its re
plan-compliance-plan-protocol#2 MED folded six status_text keys
plan-compliance-surface-136#1 MED folded FE-72 amends the sho
integration#1 MED folded until then Tracked L
integration#2 MED folded the phone golden tes
integration#3 MED folded Own fills override t
reality-check#1 MED folded The row set of o10 t
reality-check#2 MED folded the computed-0 displ
reality-check#5 MED folded TA9 asserts footprin
regression#1 MED folded This is the one plac
regression#2 MED folded Six VIEW-S owed entr
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1224, operator, verbatim: "what are the back figures - we sill want the from the side and from the top views - is this the question?"; RR-1225, operator, verbatim: "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card two of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections and task-137's words), this card (the views and the Back figures), task-555 (the house-details server side) and task-556 (the house-details page). This card builds the From above and From the side views on each of the six renovation options, in the parts Option 1 uses, and the Back figures on Addition Back: Addition, Width, Rear, Footprint, Storeys, Height, Main wall height and Back Size, the rows task-191 stored. Where a figure is not stored the view shows and the figure reads Not yet evaluated; the fitted figures of the other five options, renovation side pictures and a producer for the From above drawing are owed rows. It also builds the words the task-138 note of 2026-12-09 owed: the mark for existing_depth_from_footprint_assumed and the status texts of the six Back reasons. The phone mock v24 leaves the views off the renovation options in error (RR-1225); the design is the built Option 1 and candidate 5's Option 7 labels. It depends on TASK-138 and TASK-191. The plan is PLAN-554-v1.

2026-12-20 taken on the board at lane launch (lane mcreno554, worktree /Users/brettpreston_macmini/Buildo-wt-mcreno554, branch wf2/mcreno554), RR-0240

2026-12-20 session 1 (lane mcreno554): launched on plan PLAN-554-v4; commit 0 registers prereg-MF-142-1 (round 282, claimed in ~/Buildo-scratch/ids/round-282 by the orchestrator) and the panel record MF-142.json, with the launch review context docs/reports/reviews/task-554/context-r3.md; no surface path moves; no database touched. Before-launch item 9 (the media-row read of plan 3.7): not read; standing rule 2 of the lane brief forbids any database connection from this lane, so whether a media row of key o7/renovation_addition/back carries a storeys rule is UNVERIFIED (if none does, the o7 picture choice does not change; if one does, the choice follows the Back storeys as AC7 intends). The MF-142 queue row is on the board (936c6fe1c) and joins this branch at the fold; no board commit was named for a merge.

2026-12-20 session 1 (lane mcreno554), route ruling Sonnet-Route-554-C1: plan pin 11 said src/tests/report-pictures.logic.test.ts :76 and :83 are not edited and o7 stays in both null lists. The plan's table edit makes RECORD_FIELDS 38; allRows (:21-22) computes every field on every type at '100', and o7 was already shown (its size row reno_back_gfa_m2 is planted), so o7 reads reno_back_storeys = 100 and both lines go red. The seat's premise (allRows plants no renovation rows) was wrong. Ruled: both lines re-pinned in the plan's re-pin form (dated comment with the prior pin, RR-1225, AC7): o7 leaves the two null lists, :76 gets o7 toBe(100), :83 gets o7 [100, null]. TA6 plants reno_back_storeys '2' with o1 = 3 and o2 = 4 and keeps the plan's twins (a not_applicable reno_back_height_m row with no_back_room or back_below_min_depth makes o7 not_evaluated by the section 3.11 arm, so storeys read null; a storeys row not computed reads null), and adds the size-row twins (reno_back_gfa_m2 not_evaluated, not_applicable or absent reads null) and the other-reason twin (a not_applicable height row with any other reason leaves o7 shown). Red file c2-red.txt. Same file, already on the Files line, no new path; report-most-space and report-lot-size-rule use the same helper pattern, are not on the Files line, assert nothing about o7 storeys, and are expected unmoved (lane to confirm on the wide run).

2026-12-20 C1 (lane mcreno554): the phone tests of TA8 (reportScreens.golden.test.ts, reportPage.behaviour.test.tsx) committed red by a run, docs/reports/red-evidence/MF-142/c1-red.txt (5 failing, all new TA8 cases; 150 passing). The web test edits stay unstaged until C2.

2026-12-20 C2 red attempt (lane mcreno554): the web locks of plan section 5 (pins 1 to 12 with their twins, TA1 to TA7, TA9 to TA11) staged with the card only and a commit attempted before any table, text or code change; the pre-commit related run refuses it (docs/reports/red-evidence/MF-142/c2-red.txt).

2026-12-20 C2 (lane mcreno554): the one work commit: the page table (the Option 1 view parts on the six, the o7 Back rows on the faces and in the size sheet, 35 waiting rows on o9 to o13, side_o7 and side_o9 to side_o13, est_o7, the six B17 entries re-tagged task-288 and six VIEW-S entries task-126), the page text above.addition, six status texts, the projection (est_o7 and the No Back fits arm), the renovation response fixtures and the landing sample fills (49, named in the look item), every generated copy and golden by its writer in the plan section 4 order (each check form 0), the FE-72 row with the FE-71 dated note, one Spec 126 note, Spec 136 regenerated (fe.72; fe.71 +1 dated note). Measured: RECORD_FIELDS 38; owed 39; gaps 165 / 143 with a task / 22 NO TASK over 214 rows (the derived figures). Phone tests green on this tree (155 passed).

2026-12-20 C2 stop 2 (lane mcreno554): the commit-time gate refused the work commit with FAIL:C:cite-not-in-rules for the new register row's id (the message cited it; prereg-MF-142-1 rules are FE-05, FE-07, FE-15, FE-18, FE-24, FE-71; scripts/analysis/mcbylaws/cite-arms.mjs:168). The in-session reword was denied by the permission system. Route ruling Sonnet-Route-554-C2 (STATUS OPERATOR): the designed form is RR-0672 item 2's fallback, the row described in words with no id in the message (shape D of the task-484 dry run; five earlier row-adding commits). Operator RR-1234, verbatim: "Yes, words form (Recommended)". The work commit carries the row, its dated notes and line 17 unchanged, prereg-MF-142-1 unchanged, no second prereg; the message names the row in words; this yes covers this one commit.

2026-12-20 C2 landed: c2783656e3e7891a1efca52df55449bd470cdebe through the real hooks (related run 44 files, 1722 tests passed; GATE OK). c2-green.txt records the hook tail, the phone run (155 passed) and the bound-number lock (78 checked pairs, floor re-pinned 71 to 78).

2026-12-20 C3 red attempt (lane mcreno554; route ruling Sonnet-Route-554-C3): the new R2b and R2c twins of increment5-fitted-family.logic.test.ts staged with the card only, the helper unchanged; the related run refuses it (c3-red.txt part b).

2026-12-20 task-554 Files line, one more test path. The station on d0411172e failed increment5-fitted-family.logic.test.ts (3 cases, 1317 other files passed). The route grounder Sonnet-Route-554-C3 ruled (~/Buildo-scratch/lanes-20261220/mcreno554/ROUTE-RULING-C3.txt): lock R2b took every no-slash section as best-of; o7's new Back bindings (outside rows of renovation_addition, no roof arm) were red. R2b's best-of test narrows to fitted_family.headline_pairing.building_type with a new R2c on other no-slash sections; o3 and o4 held; twins both ways; red c3-red.txt; plan section 10's 'not changed' line for this file is corrected. Basis RR-1229, RR-1221; not a ruling. Told to the operator. Dated correction of plan section 10 (2026-12-20, lane mcreno554): the line 'src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, ... the reno_back fields are outside that family' was wrong: the lock counted fitted_family.outside rows as family on every no-slash section; the file is changed by C3 as ruled. Note for task-276: a later card binding Back figures on o9 (renovation_addition) is green under R2c; o10 to o13 binding reno_back rows would be red, as the stored rows exist only for renovation_addition.

2026-12-20 review inputs (lane mcreno554): STATION PASS on 74bd24127 (~/Buildo-scratch/push-station/pass/74bd24127b8340a9fb20a69c9bd735c0aaea847c.pass); the five is-it-current check forms pass; the review diff (check-lane-close.mjs --review-diff task-554 at 74bd24127) is 270,126 bytes / 269,895 characters over 30 files, within the 400,000-byte bound (AC14, notice only); saved once as docs/reports/lanes/2026-12-20/mcreno554/in-out-single.txt beside the TASK file. Lock change for the reviewer: increment5-fitted-family.logic.test.ts R2b narrowed to the best-of sections with a new R2c (Sonnet-Route-554-C3).

2026-12-20 output review round 1 (single form): the separate reviewer Sonnet-Review-554 handed back 4 findings (review#1 to review#4, all LOW, all CONFIRMED) and 3 dropped after verifying; its file saved unedited by save-report (dry run first; 9781 bytes, byte-identical) as docs/reports/lanes/2026-12-20/mcreno554/GROUNDER.md and committed before any fix. One fix round follows for all four (RR-1221).

2026-12-20 output review round 1 fix (lane mcreno554), all four findings: review#1 the page table comment re-worded (six B17 owed entries task-288, six VIEW-S task-126) with a dated note keeping the prior text, every copy regenerated in the plan section 4 order and each check form 0; review#2 the pin 8 twin now plants est_o9 in a copy of the table and fails the producer-set check; review#3 the R2c twins split into four cases, each red on its own with only R2c disabled (fix1-red.txt, c3-red.txt part d); review#4 the R2c message and comment say what the check does (an outside row of the section's own building type), allow-list unchanged per Sonnet-Route-554-C3.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-554 (MF-142), lane mcreno554, the From above and From the side views on the six renovation options and the seven Back figures on Addition Back, phone and web, built on PLAN-554-v4 with route rulings Sonnet-Route-554-C1, Sonnet-Route-554-C2 (operator RR-1234) and Sonnet-Route-554-C3. Work commit c2783656e (related run 44 files, 1722 tests; GATE OK), C3 74bd24127, fix round 6a3eede81; STATION PASS on 6a3eede81 (STATION.pass 7fc6d3d07). Review in the single form (Sonnet-Review-554): 4 LOW confirmed, all fixed in 6a3eede81, 3 dropped; FIX-CHECK.md signed by the reviewer (8d52edd01). Evidence: docs/reports/red-evidence/MF-142/ (c1-red, c2-red, c2-green, c3-red, fix1-red). AC15 read on the board: the dated notes are on task-276 (two, the placeholder note included), task-126 and task-288. Owed: the media-row read of plan 3.7 (no database from the lane), operator item 1 (rows of o10 to o13; default seven waiting rows built), the operator's look item with the sample figures, the R2c note for task-276.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreno554/GROUNDER.md; triage docs/reports/lanes/2026-12-20/mcreno554/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
