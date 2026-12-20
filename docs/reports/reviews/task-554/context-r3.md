# Review context for task-554 (no plan id) written 2026-12-20 by backlog-brief.mjs (round 3)

## Task
task-554 McReport card: the From above and From the side views on the six renovation options and the Back figures on Addition Back, phone and web (card two of four with task-138; RR-1226, RR-1224, RR-1225)
status: RUNNING · milestone: m-8 · assignee: @lane-mcreno554 · labels: LANE-REPORT, McFrontend, 6c, R09

## Description
McReport card two of four (with task-138, RR-1226). The six renovation options carry the standard From above and From the side views as every other option does (RR-1224, RR-1225). Addition Back shows its seven Back figures (Addition, Width, Rear, Footprint, Storeys, Height, Main wall height) on the two views and in the size sheet, each bound to a stored field of building type renovation_addition; Back Size is the existing size row. The five other options carry the views with seven waiting rows each reading Not yet evaluated; the row set of the last four is a placeholder until the operator answers. A Back that cannot fit (back_below_min_depth) reads No Back fits in See details and the option reads Not yet evaluated on the tile (RR-1025); the other five Back reason words read Not yet evaluated. The Addition row of the size sheet carries (estimated) when the stored depth was assumed. Owed entries stay in the table: the drawing producer (task-288) and the side pictures (task-126); the five's figures and the computed-0 display on Back/Up and Expand Envelope are owed to task-276; pills and the admin words to task-126. Phone and web. Plan: PLAN-554-v4; head 6f5190aeb.

Files: backlog/tasks/task-554 - McReport-card-the-From-above-and-From-the-side-views-on-the-six-renovation-options-and-the-Back-figures-on-Addition-Back-phone-and-web-card-two-of-four-with-task-138-RR-1226-RR-1224-RR-1225.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-142-1.json, docs/reports/panels/MF-142.json, docs/reports/red-evidence/MF-142/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/lib/report-projection/project.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/

## Acceptance criteria
- #1 Each of o7, o9, o10, o11, o12, o13 holds the From above and From the side parts in the form Option 1 holds.
- #2 The flags list declares side_o7 and side_o9 to side_o13, and the gallery lock reads view.picture on exactly o1 to o5 and o7, o9 to o13 with the matching flags, with its prior text in a dated comment and planted twins shown red.
- #3 Addition Back shows Addition, Width, Rear and Footprint under From above and Storeys, Height and Main wall height under From the side, bound to reno_back_depth_fit_m, reno_back_width_m, reno_back_rear_yard_m, reno_back_footprint_fit_m2, reno_back_storeys, reno_back_height_m and reno_back_main_wall_m.
- #4 The same seven figures are rows of the Addition Back size sheet; Back Size stays the existing B9.1 row.
- #5 A figure whose stored row is not computed shows the dash and the rows after it keep their own figures; a lot with no stored renovation row shows no renovation option, as task-138 left it.
- #6 The Addition row carries "(estimated)" in the size sheet only, when the stored depth-fit row carries the engine's existing-depth-assumed flag, through the flag est_o7.
- #7 The picture set of Addition Back reads the fitted storeys from the binding o7.side.storeys, with no edit to pictures.ts.
- #8 o9 to o13 hold seven waiting label/value pairs each, 35 pending parts tagged task-276, no number invented.
- #9 No owed entry tagged task-554 remains; the six B17 entries are tagged task-288 and the six VIEW-S entries task-126; the owed count is 39; NO TASK stays 22.
- #10 The landing sample carries a fill for every figure it shows (14 on o7, 35 on the five) and nothing in it reads as pending.
- #11 RECORD_FIELDS reads 38 with the seven names, and the bound-number lock passes with its floor re-pinned from the run.
- #12 Phone and web draw the same rows from the same table with no renderer edit; the page_renovation state and the web renovation state each have a lock for the six faces, and the web lock has the 375 px class case.
- #13 Every re-pinned lock has a dated comment with its prior value and ruling, a planted twin, and a red file under docs/reports/red-evidence/MF-142/, fix commits included.
- #14 The review diff is at or under 400,000 bytes (notice, RR-1229; estimate about 210,000 GUESS, realistic upper about 350,000), goldens exempt; above it the lane stops once and a size-stop grounder rules the new bound with notice and no question, nothing cut.
- #15 The dated notes of plan 9.1 to 9.3 are on task-276, task-126 and task-288, written by the orchestrator on the board before launch, the second task-276 note included.
- #16 A lot whose Back height row is not_applicable no_back_room or back_below_min_depth shows Addition Back as Not yet evaluated with the reason in See details: No Back fits for back_below_min_depth. A computed Back is unchanged. o9 is unchanged. (the computed-0 display on o9 and o10 is owed to task-276, section 9.1)
- #17 The six Back reason words each have a status text: No Back fits for back_below_min_depth and Not yet evaluated for the other five.
- #18 An Addition Back that reads Not yet evaluated sends no cost, size or figure value, and a Tracked Lots favourite on it shows the name with no size.
- #19 The sample figures of Addition Back agree with each other: footprint times storeys equals the size tile and Addition times Width equals the footprint, within rounding.
- #20 The FE-71 row carries the dated note that FE-72 amends its shown rule, and the handbook is regenerated with it.

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1224, operator, verbatim: "what are the back figures - we sill want the from the side and from the top views - is this the question?"; RR-1225, operator, verbatim: "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card two of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections and task-137's words), this card (the views and the Back figures), task-555 (the house-details server side) and task-556 (the house-details page). This card builds the From above and From the side views on each of the six renovation options, in the parts Option 1 uses, and the Back figures on Addition Back: Addition, Width, Rear, Footprint, Storeys, Height, Main wall height and Back Size, the rows task-191 stored. Where a figure is not stored the view shows and the figure reads Not yet evaluated; the fitted figures of the other five options, renovation side pictures and a producer for the From above drawing are owed rows. It also builds the words the task-138 note of 2026-12-09 owed: the mark for existing_depth_from_footprint_assumed and the status texts of the six Back reasons. The phone mock v24 leaves the views off the renovation options in error (RR-1225); the design is the built Option 1 and candidate 5's Option 7 labels. It depends on TASK-138 and TASK-191. The plan is PLAN-554-v1.

2026-12-20 taken on the board at lane launch (lane mcreno554, worktree /Users/brettpreston_macmini/Buildo-wt-mcreno554, branch wf2/mcreno554), RR-0240

## References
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
- compliance:inc-6c backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md

## Documents
- (none)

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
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

### Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- (none)

## Prior reviews and lane reports
### task-554 (this task)
- docs/reports/reviews/task-554/FINDINGS-PLAN.md
- docs/reports/reviews/task-554/FOLD-CHECK.md
- docs/reports/reviews/task-554/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-554/GROUNDER-PLAN.md
- docs/reports/reviews/task-554/READERS-PLAN.md
- docs/reports/reviews/task-554/TRIAGE-PLAN.md
- docs/reports/reviews/task-554/seat-integration-1.md
- docs/reports/reviews/task-554/seat-reality-check-1.md
- docs/reports/reviews/task-554/seat-regression-1.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-554)
### task-138 (dependency)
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
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-138)
### task-191 (dependency)
- docs/reports/reviews/task-191/FINDINGS-PLAN.md
- docs/reports/reviews/task-191/FOLD-CHECK-2.md
- docs/reports/reviews/task-191/FOLD-CHECK-3.md
- docs/reports/reviews/task-191/FOLD-CHECK.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-5.md
- docs/reports/reviews/task-191/GROUNDER-PLAN.md
- docs/reports/reviews/task-191/REFRESH-PLAN-1.md
- docs/reports/reviews/task-191/TRIAGE-PLAN.md
- docs/reports/reviews/task-191/seat-integration-1.md
- docs/reports/reviews/task-191/seat-reality-check-1.md
- docs/reports/reviews/task-191/seat-regression-1.md
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-191)
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-191)

## Dependencies
- task-138 R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed element... · status: BUILT
  final summary: task-138 (MF-141), lane mcreno138, the six renovation options on the phone and the web (Addition Back and o9 to o13 before Option 8 in the standard option form, no number, shown only from a stored row of their own size field), built on PLAN-138-v2 with route rulings Sonnet-Route-138-C2, Sonnet-Route-138-C3 and Sonnet-Route-138-C4 and size rulings Sonnet-Size-138 and Sonnet-Size-138-2. Commits: C0 bd0bc6f4f; C1 f6da8333f (phone tests red by a run; web locks red by a refused attempt, 22 failing; c1-red.txt); C2 7adbb28c2 (the work: tables, texts, code, goldens, re-pins, the Spec 135 row, a Spec 126 note, Spec 136; related run 2394 passed); C3 04b9449eb (B1 floor 71, c2-green.txt); C4 f8e3855d0 (loader rows by option id, W4 and W4b); C5 490e1f3e8 (picture place and K2 locks narrowed, gap sentence; STATION PASS); inputs 7a95a329b (560,147 bytes within N 570,000); GROUNDER.md 6a1262ae0; fix a4d87f9f5 (review#1 to review#3; STATION PASS, STATION.pass d35349f99); FIX-CHECK.md 32d395dfb signed by the reviewer. Acceptance 11 (the operator's look) stays open at BUILT. Hooks real throughout; nothing pushed; no database touched.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreno138/GROUNDER.md; triage docs/reports/lanes/2026-12-20/mcreno138/TRIAGE.md
- task-191 Option 7 best fit: the maximum distance back and the fitted Back (depth, width, footprint, rear yard, height, main wall), Back capped by the floor-space limits, the up part cut first in Back and up; Gut job and the basement sizes computed without the new-house size · status: BUILT
  final summary: task-191 (MB-121, MF-134), lane mcengine191. Records 259cc7ed3 (prereg-MF-134-1, round 270) and commit 0 cb366e274 (prereg-MB-121-1, round 271); red by the refused commit attempt (red.out); build commit ae587ec1e: Option 7 best fit, nine renovation_addition rows (existing depth, maximum distance back, fitted Back depth, width, footprint, rear yard, height, main wall, the up part after Back), the 6b revision of reno_back_gfa_m2 (Back capped by the floor-space limits, RR-1022 Q4; no Back under the plate minimum, RR-1025 A), the envelope refusal on Back, Back and up and Expand only (Q5), Back priced at its capped size, McProof key v9 (RR-1053, RR-1054 item 1), the test-stack capture MB121-RECAP run 3 (PASS 2026-12-10 11:24:54); merge 8a3c602a1 of board commit 8d7690595 (task-538 note); round 1 fix cd0d0377f (test only); STATION PASS on ae587ec1e and on cd0d0377f. Deviations ruled by Sonnet-Rule-D191 (seven rulings) and recorded in the dated notes above.

Review round 1: 1 fixed, 1 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-09/mcengine191/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcengine191/TRIAGE.md
out-code-review-p1#1 MED task task-538
out-code-review-p3#1 MED fixed cd0d0377f
