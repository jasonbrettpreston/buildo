---
id: TASK-552
title: >-
  McApp card: the report, the loading screen and the landing sample show the
  operator's chosen wording for the two tile labels, the three Not yet evaluated
  texts and View interactive report (regular path, RR-1181, RR-1192, RR-1018)
status: BUILT
assignee:
  - '@lane-mcphone552'
created_date: '2026-12-18T18:59:00Z'
updated_date: '2026-12-20T00:04:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-552/GROUNDER-PLAN.md
  - docs/reports/reviews/task-552/TRIAGE-PLAN.md
  - docs/reports/reviews/task-552/seat-integration-1.md
  - docs/reports/reviews/task-552/seat-reality-check-1.md
  - docs/reports/reviews/task-552/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-19/mcphone552/REPORT.md
  - docs/reports/lanes/2026-12-19/mcphone552/GROUNDER.md
  - docs/reports/lanes/2026-12-19/mcphone552/TRIAGE.md
priority: high
type: build
ordinal: 223210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the light path refused six of the wordings the operator chose (task-551 "Not in scope"). He agreed one new regular-path card carries them. Rulings, verbatim (log ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-1181 (:6408): "I like the Mock wording for the examples above... let's build the generator now becayse V18 isn't going to change many of the labels.. ensure you are using the schema.  outside the buttons - all teh databse fields should be the same. We didnt add new functionality"
- RR-1192 (:6463): "1 yes 2 yes 3 yes". It answers the questions at :6462. Item 1 reads: "1. A second small card for the six wordings the light path refused ("Max build size", "Total build cost", the three "Not yet evaluated" texts, "View interactive report")? Recommended: yes, which keeps task-132 smaller." Item 3 moves the Options 1 and 2 wording rows off task-132 to a later card. The question names no keys. The three "Not yet evaluated" texts are pending.available, pending.estimated and summary.not_evaluated (task-551 "Not in scope").
- RR-1198 (:6502-6503): "1. This is so unimportant - let's use one phrase for everything - even dahsed lines - why are we wasting time on this.. changin ghti sall the time." Ruled: "(1) one phrase for everything: on task-552 all three waiting phrases become "Not yet evaluated"; this replaces the separate "Not yet available" wording of RR-0762 D2, RR-0661 and RR-0656 item 2 and the "Not yet estimated" of the MF-83 sign-off, in words." RR-1198 names task-552 and all three phrases, so the mapping no longer rests on the orchestrator's reading.
- RR-1018 (:5411), for summary.not_evaluated only: "When you say not in this card you ned to find an existing card and add - but yes to all - im unclear what a badge card is and where it is on the mock report.  please explain". The table he accepted held task-532 plan section H item 10 (task-532 card :384): "The empty-size word: the report says "Not yet estimated" while B5 and the tracked list say "Not yet evaluated". Default (until the operator answers): change the report word in a later page-table card." The log holds only his "yes to all"; the item text is the card's.
- RR-1023 (:5440): "TASK-124 - CLOSE it". task-132 hands this card RR-1023's Options 1 to 3 "Can you build bigger?" wording (task-124 closed as merged).
- RR-1178 (:6393), for the button text: "I like the view the interactive report button text."
- RR-1185 (:6428), two pieces. "(3) View Interactive buttons - Need the brand colour" (the colour is not on this card). Also "yes to all [pasted: question 3, the five responsive decisions table: smallest phone 360 x 667 and shorter scrolls; portrait lock; tablets a centred phone column; touch targets 48 with a 48 hit area and tap alternative on the panel handle; large text follows the phone's setting with no cap on the main figures]" (the widths and the text rule the fit check uses).
- RR-1191 (:6458), one piece: "(4) Interactive View - should be the same colour as all the other buttons in the small  pages and the add details button colour" (colour; not on this card).
- RR-1188 (:6443): "Let's run New Card A and Task 132 - ensure they are updated with the report if that is revelent. Ensure you follow protocol McLane and avoid all teh issues you have had closing."
- RR-1189 (:6448): "Darft A card should follow the light path and 132 the updated process.  What do yo mean by the generators home? We need this for tha doption"
- RR-1190 (:6453): "that's fine. Let's do it. Hopefully TASK 132 will be much faster than previous tasks"
- RR-1182 (:6413), the review function: the reviewed input is the frozen generator output ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json (sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631; 20 keys).

Five of the six keys are in the frozen file: tile.size.label, tile.cost.label, pending.available, pending.estimated and checked.open. summary.not_evaluated is not. The generator lists it as UNSURE with ruling "none" (labels/label-decisions.json:151-158). Its new text rests on RR-1198, RR-1018 (task-532 item 10) and RR-1192 item 1.

Why regular, not light: WORDS_KEY (rule-lists.mjs:436, :493) refuses pending and not_evaluated keys; checked-text.json is off light.allow; the tile labels move docs/reference/maxbld-report-v2-schema.md; Spec 135 records are owed.

Superseded in words by these later rulings (the cases they name are kept):
- By RR-1198 (:6500-6504), operator verbatim "let's use one phrase for everything - even dahsed lines"; Ruled: all three waiting phrases become "Not yet evaluated".
- RR-0661 A2 (:3376) "Not yet available".
- RR-0661 Q3 (:3377) the laneway row.
- RR-0656 item 2 (:3353) costs marked not yet available.
- RR-0762 D2 (:3968) "Not yet available" on Options 4 to 8, in its words only.
- The MF-83 sign-off "Not yet estimated" (page-text.json $comment, note 2026-11-14).
- Q-G4 a "not yet estimated" (page-text.json $comment); its rule that a pending part never shows a value stands.
- The FE-39 cost form label "Cost to Build" (note 2026-12-09, RR-0964).
- MF-62 "View report" (checked-text.json $comment, operator 2026-11-11; Spec 126 :881).

What the operator will see change:
- Phone report:
  - The size tile reads "Max build size" (was "Max Build Size").
  - The cost tile reads "Total build cost" then "(estimate)" (was "Cost to Build").
  - Every waiting part now reads "Not yet evaluated". It used to read "not yet estimated" (40 parts) or "Not yet available" (59 parts). The 40 parts are:
    - the cost sheet rows, note and version line on Options 1 to 4;
    - the Lot coverage and Floor space index rows on Options 1 and 2;
    - "Can you build bigger?" on Options 1 to 3;
    - the "How?" steps on Options 1 to 4;
    - the Add lot size sheet's error line (never drawn while pending).
  - The 59 parts are:
    - every cost tile value;
    - the neighbours answer while unread, on all eight options;
    - the B9.16 row on Options 1 and 2;
    - the Options 3 and 4 roof-pair rows (From above, From the side, size sheet; drawn only under roof_none_o3 and roof_none_o4);
    - Option 4's Suite Size value (same flag);
    - "Can you build bigger?" on Options 4 to 8;
    - the size badge and value of Options 5 to 8 (and their summary items);
    - Backs onto a laneway.
  - The cost tile shows the phrase once, under "Total build cost" and "(estimate)" (task-132 removed the cost badge and rate).
  - A not-evaluated option in the summary reads "Not yet evaluated" (was "Not yet estimated").
  - After the loading story, the button reads "View interactive report" (was "View report").
- Web report, admin preview and PDF: the same page words. The web loading view's link reads "View interactive report". The PDF has no loading button.
- Loading animation: its own words already read "Not yet evaluated". Only the button under it changes.
- Tracked Lots: no change.
- Landing sample: the eight sample tiles read "Max build size" and "Total build cost". It has no waiting words, and its loading link is not drawn (globals.css:219).

What today (file:line, current text):
- scripts/surfaces/_schema/report-v2-seed/page-text.json: :8 tile.size.label "Max Build Size"; :10 tile.cost.label "Cost to Build"; :145 pending.estimated "not yet estimated"; :149 summary.not_evaluated "Not yet estimated"; :178 pending.available "Not yet available"; :2 the $comment (10,656 characters, 18 dated notes).
- scripts/surfaces/_schema/report-v2-seed/checked-text.json: :52 open "View report"; :2 the $comment (2,805 characters).
- scripts/surfaces/_schema/report-presentation.json (generated): :142 states.checked.open, :288, :290, :425, :429, :458.
- Page-table use (report-page.json, counted): pending estimated on 40 parts (o1 to o4 and the Add lot size sheet's error line); pending available on 59 parts (cost.value o1 to o8, nbr.answer o1 to o8, bigger.answer o4 to o8, size.badge and size.value o5 to o8, size.row.value B9.16 o1 and o2, the o3 and o4 roof-pair rows and the o4 Suite Size parts under roof_none_o3 and roof_none_o4, lot row F8). summary.not_evaluated is the "ne" of the eight summary items (:618 to :828).
- Readers of checked.open: mobile/src/components/surfaces/ReportBinding.tsx:970-971 (derived checked.open.text), src/components/report/ReportView.tsx:89, and the content check src/lib/surfaces/report/core.ts:213. No code change.
- docs/reference/maxbld-report-v2-schema.md (generated by scripts/analysis/report-schema.mjs; the gap table prints the label text, :636 and :646):
  - 8 rows with "Max Build Size": :141, :142, :150, :151, :156, :157, :165, :166.
  - 8 rows with "Cost to Build": :49, :67, :90, :120, :143, :152, :158, :167.
  - :146, :147 and :148 ("House Max Build Size", "Garden suite Max Build Size", "Garden suite Cost to Build") come from report-page.json owed texts (:232, :238, :244) and do not move.
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: "Max Build Size" at :1611, :3382, :5216, :6206, :7176, :7816, :8456, :9096; "Cost to Build" at :1650, :3427, :5254, :6244, :7215, :7855, :8495, :9134.
- Goldens: the 72 report goldens move by fingerprint (FP_FILES, report-checks.mjs:22-28); loading_checked and loading_checked_gated also hold "View report" (:220 and :214). The 36 page goldens hold the tile labels and waiting words. 11 props goldens move. The six page_* props goldens hold the texts in `view`. The five checked props goldens (checking, error_lines, holding, miss_lines, ready) hold "View report" at :106 of their `checked` member, which report-page-capture.ts :228-231 rewrites. The three lifecycle props goldens (loading, miss, error) hold no text.
- Spec 135: FE-06 (:28), note 2026-12-01: "the closed status words gain one pending text, `available` ("Not yet available", RR-0661 A2), shown for a value whose stored field does not exist yet ... "Not yet evaluated" stays for a number with no row on a not-evaluated option."
- Spec 135: FE-39 (:61), 2026-12-01 note, 2026-12-09 cost-form note, open item (c) and the Current reading.
  - The 2026-12-01 note says a value with no stored field "shows "Not yet available" ... not "Not yet evaluated"".
  - The 2026-12-09 cost-form note holds the label "Cost to Build", then "(estimate)"; the suite boxes "House: Cost to Build" and "Garden suite: Cost to Build" (Option 6: "Laneway Suite: Cost to Build", RR-0938); and its own line "SUPERSEDED, prior text kept: the sentence "A value with no stored field shows Not yet available ..." of the 2026-12-09 reading that follows this note; that reading stays as written until a later card restates it."
  - Open item (c) reads: "(c) which pending words each option shows: "Not yet evaluated" (EI-D4, Option 1 of the mock) against "Not yet available" (Option 7 of the mock, and RR-0762 D2 for the neighbours answer on Options 4 to 8)."
  - The last note is the Current reading, dated 2026-12-09.
- Spec 135 FE-41 (:63, note 2026-12-01) and FE-42 (:64, note 2026-12-09, item 5) hold "Not yet available" as history, beside "Not yet evaluated" for a not-evaluated option.
- Spec 136 (generated): :148 prints the FE-39 reading. :50 and :149 print "+4 dated notes" and "+6 dated notes".
- Spec 126: :881 (11a.7, note 2026-11-11, MF-62) says the object carries `open` ("View report"). :1243 (11b.7 item 19): "an answer that reads Not yet available ... gives no strip".
- generate-surface-handbook.mjs: :88-90 throws "a dated note follows the Current reading; restate it". :92 is the strict parse of the last note. The comment is :66-72. handbook-rule-map.logic.test.ts B-T11 (:238-252) pins 12 rows with a reading and counts notes.

What the change is (each new text exactly as the frozen file holds it, checked byte for byte; all ASCII, no trailing space):
1. tile.size.label: "Max build size".
2. tile.cost.label: "Total build cost".
3. pending.available: "Not yet evaluated".
4. pending.estimated: "Not yet evaluated".
5. summary.not_evaluated: "Not yet evaluated" (RR-1198, RR-1018, RR-1192; not in the frozen file).
6. checked-text.json open: "View interactive report".
7. One dated note appended to the $comment of page-text.json and one to that of checked-text.json. Each names RR-1181, RR-1192 and MF-139, and keeps each prior text. The page-text note adds RR-1198 for the three waiting texts and RR-1018 for summary.not_evaluated. The checked-text note adds RR-1178 for open. No key is added, removed or split. The three pending keys stay three keys. No {token} changes. No code file changes.
8. Spec 135 FE-06: one dated note (prior text kept) at the end of its Status cell. It says:
   - the pending texts available and estimated, and summary.not_evaluated, all read "Not yet evaluated" (priors "Not yet available", "not yet estimated", "Not yet estimated");
   - the keys and the cases they cover are unchanged, so the words no longer tell the cases apart;
   - the same old words stand as history in the FE-41 note of 2026-12-01, the FE-42 note of 2026-12-09 (5) and FE-44, kept as written; FE-67's "Not yet available keeps the sentence alone" is read under the new word.
9. Spec 135 FE-39: one dated note inserted before the 2026-12-09 Current reading, in the form of the 2026-12-09 cost-form note. It says:
   - the cost form label reads "Total build cost" (prior "Cost to Build");
   - open item (c) is settled: the two words are now one, "Not yet evaluated" (RR-1198, RR-1181);
   - the 2026-12-01 note and the Current reading sentence on "Not yet available" are superseded, prior text kept; the reading stays last, as written, until a later card restates it;
   - the suite-box words ("House: Cost to Build" and the like) are not changed by this card; task-135 owns them.
10. Spec 126: one dated note in 11a.7 after :889 (`open` reads "View interactive report", prior "View report"). One dated note in 11b.7 after the item 20 note of task-132 (:1253), on item 19 (:1243): the empty case's answer reads "Not yet evaluated"; the rule is unchanged.
11. Regenerate in this order (Spec 137:211):
    - node scripts/surfaces/_schema/seed-report-v2.mjs --write (presentation, decl)
    - node scripts/analysis/report-schema.mjs --write (only the 16 gap rows of the docs/reference md)
    - npx tsx scripts/surfaces/report-capture.ts
    - npx tsx scripts/surfaces/report-page-capture.ts (the 36 page goldens, the views of the six page props goldens, the checked member of the five checked props goldens, web_landing.sample.json)
    - the phone report golden test with REPORT_PROPS_WRITE=1 (mobile/__tests__/reportScreens.golden.test.ts:31-37)
    - node scripts/surfaces/generate-surface-handbook.mjs --write (Spec 136)
    - Then each writer with --check, plus tracked-golden-capture.ts --check and emit-mobile-surfaces.mjs --check. These must pass with no write, because no content.json changes.
12. Tests are edited first and made red where they can be: see the Acceptance criteria.

Not in scope (each with where it goes):
- Option 3's name (option.o3.title, build.option.houseplex_4.title, tracked.option_name_o3): task-132 (RR-1192 item 1).
- The Building bigger sheet on Options 1 to 4 (title, the three How? steps, the note "Approval is not guaranteed.") and the best-fit sentence on the Options 1 and 2 size sheets (RR-1198 item 2): task-553 (MF-140; RR-1192 item 3, RR-1195). The floor-area sentence is built nowhere (RR-1185).
- The View interactive report button's look: RR-1200 "Report Button - 3 Minimalist branded." replaces the colour of RR-1185 (3) and RR-1191 (4); no registered card holds it; an owed row for the orchestrator to place on an existing card (RR-1018). mobile/src/constants/reportPage.ts:109 still draws report-amber.
- The tablet rule of RR-1185 (tablets a centred phone column; Tablet column Full by the RR-1198 reading): built nowhere; owed row for the orchestrator (RR-1018). Also the large text rule of RR-1198 (3) and RR-1200 (follow fully): owed row.
- The suite-box cost labels (FE-39), and the owed texts in report-page.json :232, :238, :244 with their md rows :146-148: task-135, which builds the suite boxes.
- No house-only figure under "Total build cost" on Options 5 and 6 until task-135 places the house plus suite total (RR-0937).
- tests/e2e/scenarios.json:899, a McTest expectation in the old word, off this Files line: owed follow-up.
- Words outside the six:
  - pending.classified "not yet classified";
  - bylaw.value.not_evaluated, build.not_evaluated and tracked.not_evaluated (already "Not yet evaluated");
  - tile.cost.sub; tile.unit.label; row.max_build_size; the loader's "Max Build:" texts;
  - panel.cost.h "Cost to build details", row.cost_total "Cost to build" and tile.unit.label "Av. size per unit" keep their words;
  - scripts/seeds/bylaw/building-types.json:195 (label "Max Build Size" of another field).
- No structural change: no page-table key, layout, colour or code file. The prose in report-page.json "why" texts and in seed-report-v2.mjs:501 (decl :2067, md field notes) that says "Not yet available" is owner prose, kept.
- History left as written: the Spec notes (126:1088, :1190; 117:292, :315; 100:138, :142, :157, :196, :198; 99:579; 135 FE-41, FE-42, FE-44 (:66) and FE-67 (:89, read under the new word)) and the code comments that name the old words (ReportView.tsx:61-62, globals.css:154-155, :216, core.ts:14, mobile/src/lib/buildFrame.ts:60, maxbld-landing.ts:18).
- Old texts in files off the list that stay green:
  - report-failure.logic.test.ts:34 and useParcelLookup.test.ts:143 (own objects);
  - buildFrame.logic.test.ts:117-118 (own strings);
  - reportPage.behaviour.test.tsx:464 (the size-sheet row "Max build size");
  - report-generator-fields.logic.test.ts and handbook-rule-map.logic.test.ts (drift checks).

Size: about 191,000 characters of review diff (range 178,000 to 205,000; plan section 8), within RR-1194 ("1 yes", 200,000 characters in up to three parts). The output review is the single form; the measured stop after C2 applies.

Ids: MF-139 (next free, .cursor/MCFRONTEND-QUEUE.md:5; no ledger folder yet; the orchestrator claims it by mkdir before plan-prep). The plan carries the line "Ids claimed: MF-139". One queue row (the orchestrator's board commit at launch). One pre-registration (prereg-MF-139-1.json) and one panel record (the lane's records commit). No FE id, no MB id, no migration.

Files: backlog/tasks/task-552 - McApp-card-the-report-the-loading-screen-and-the-landing-sample-show-the-operators-chosen-wording-for-the-two-tile-labels-the-three-Not-yet-evaluated-texts-and-View-interactive-report-regular-path-RR-1181-RR-1192-RR-1018.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-139-1.json, docs/reports/panels/MF-139.json, docs/reports/red-evidence/MF-139/, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/checked-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-checked.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, src/tests/fixtures/surfaces/report/, src/tests/fixtures/report-page/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A key-to-text table is added to src/tests/surfaces/report-page.logic.test.ts. It pins five keys of report-presentation.json `page` (tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated) and states.checked.open to the six new texts. It also pins report-page.json pending_texts as key to content key, and the pending key of each waiting cost, neighbours, bigger, size badge, size value, Suite Size and B9.16 part by option; each pin that is green both ways has a planted twin that fails. It is red on the old texts first, with the run output saved under docs/reports/red-evidence/MF-139/. Then it is green.
- [x] #2 These pins are edited first, are red on the old texts, and go green. report-page.logic.test.ts: :411 (the pending text set becomes ["Not yet evaluated", "not yet classified"]; today three texts); :609 ("Not yet estimated"); :965, :1427 and :1436 ("Not yet available"; beside :1427 and :1436 the pending member available is pinned too); :1021 (["Cost to Build", "(estimate)"] becomes ["Total build cost", "(estimate)"]); :1444-1447 (Options 1 to 8 now all read "Not yet evaluated" on Can you build bigger?; each part's pending member stays estimated on o1 to o3 and available on o4 to o8). Titles that state old words (:957, :1016, :1395, :1399, :1438, :1444, :1449) are re-worded in the same edit. report-page.ui.test.tsx :107 (the list of allowed pending texts becomes ["Not yet evaluated", "not yet classified"]). report-shell-fields.logic.test.ts :72 and :97 ("Not yet available"; at :97 the referenced size.value part's pending member is pinned available on o5 to o8; titles :68, :71, :92, :100, :105 re-worded). report-checked.logic.test.ts :79, :209 (the RULED text the claims lock compares), :392 and :454 ("View report"). mobile/__tests__/reportPage.behaviour.test.tsx :451 comment, :454 title and :457 ("Cost to Build"), shown red by a run.
- [x] #3 These pins are green before and after, so there is no red step; each is re-pointed so the lock keeps its force, and each is proven both ways by a planted twin in the same test. reportPage.behaviour.test.tsx :418 and :430: the two negative pins point at "Not yet evaluated", and each adds an expect that the part is not of kind pending (the F16 value part; the footer parts). report-page.ui.test.tsx :348: the pattern /^(Not yet available|—|-)?$/ becomes /^(Not yet evaluated|—|-)?$/. trackedPage.behaviour.test.tsx :69 and :89 and trackedScreens.golden.test.ts :207 refuse any View report control by the pattern /\bview\b.*\breport\b/i in place of the literal.
- [x] #4 Fit, at 360 px and 375 px (RR-1185; Spec 137 trap 12). Only two strings grow: the cost tile label, from 13 to 16 characters (mobile/src/constants/reportPage.ts:228, tileLabel, 14 px); the button text, from 11 to 23 characters (:110 openText, 16 px, on the :109 button with min-h-[48px] h-auto). The waiting words keep 17 characters. "Max build size" keeps 14. The plan states the layout at 360, 375 and the tablet, including Option 4's three-tile row (size, cost, Suite Size). The tablet's centred phone column of RR-1185 is built nowhere; this card adds and tests nothing for it, and it is an owed row. A phone test renders the report and the checked screen in a View of width 360 and of width 375 (precedent reportPage.behaviour.test.tsx :433 and reportChecked.behaviour.test.tsx :79). It pins that the two texts are whole Text nodes with no maxFontSizeMultiplier and no allowFontScaling false, so the text follows the phone's setting (RR-1185; RR-1200 follow fully). This is a static pin, because the test runner does not lay out. The device look at 360 and 375 stays in item 10.
- [x] #5 Spec 135 carries the notes of items 8 and 9 and Spec 126 the two notes of item 10 (the 11b.7 note after the item 20 note of task-132). The FE-39 note is before the Current reading, which stays last and unchanged. Spec 136 is regenerated in the same commit, and only the counts of fe.06 (+4 to +5) and fe.39 (+6 to +7) change. surface-rule-map.json, handbook-rule-map.logic.test.ts and the FE-41, FE-42, FE-44 and FE-67 rows are unchanged.
- [x] #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, generate-surface-handbook, tracked-golden-capture (run as node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check) and emit-mobile-surfaces. The props golden test passes without REPORT_PROPS_WRITE. docs/reference/maxbld-report-v2-schema.md changes only in the 16 gap rows that print a tile label (8 size, 8 cost); :146-148 stay. The other three docs/reference report files are byte-identical.
- [x] #7 web_landing.sample.json changes only in its 16 tile-label lines and its input hashes. Every illustrative option name is byte for byte as before.
- [x] #8 Unchanged: the F02 and F17 content files and mobile/src/generated/surfaces/*; the tracked goldens and their copy, report-page.json, report-v2.rulings.json, catalogue-fields.json, surface-rule-map.json; every option title, pending.classified and bylaw.value.not_evaluated; every file off the Files line.
- [x] #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-139, prereg, panel record with the plan. The plan review and the single-form output review run within the operator's size ruling RR-1194 (200,000 characters in up to three parts); a measured overrun is ruled by a grounder.
- [ ] #10 The operator looks at the phone report, the loading screen and the web report and confirms the wording, or names what differs. The look names: the cost tile of Options 1 to 4 at 360 and 375 px and at a larger text setting, above all Option 4's three-tile row, where "Total build cost" may take more lines than "Cost to Build" did; the waiting phrase on the cost tile value; and the View interactive report button. If he has not looked by the close, this item stays open at BUILT, as task-532's item 7 did.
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
PLAN-552-v2
task-552 (MF-139, lane mcphone552), regular path. The report, the loading screen and the landing sample show the operator's chosen wording: the size and cost tile labels, the three waiting texts all reading "Not yet evaluated" (pending.available, pending.estimated, summary.not_evaluated; RR-1198) and View interactive report (checked.open). Two seed files change by words only, each with one dated $comment note. Every generated file and the spec records (Spec 135 FE-06 and FE-39, Spec 126 two notes, Spec 136 regenerated) move in the same work commit as the texts. No key, token, flag, layout, colour or code file changes. The null dash is kept unless the grounder rules otherwise (section 2a).

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

0. Head, lanes, ids, order
- Head: 137ac4955 (wf2/board). task-132 folded in d7515a82f and 3805d3c56. The board fix 758aa110e (RR-1204) changed one test line. 137ac4955 sets the MF-119 queue row. Every cite below was re-read at 137ac4955. The plan-prep refresh at 2b8766e65 (REFRESH-PLAN-1.md) moved nine round-1 cites. 2b8766e65..137ac4955 touches only .cursor/MCFRONTEND-QUEUE.md and that record.
- Trap 4: no live lane changes a file this plan cites. Of the wf2 worktree branches, only wf2/mcdb496 is ahead of the board: one commit, its own card and docs/reports/reviews/task-496/context-r2.md, on no Files path. wf2/mcreport132 is folded; removing its worktree is owed. This is re-checked at launch.
- Ids: MF-139 is claimed for lane mcphone552 (~/Buildo-scratch/ids/MF-139/owner names branch wf2/mcphone552, lane mcphone552, task-552). The prereg round is the next free one, which the orchestrator claims by mkdir before C0. round-278 is task-132's, so the next is round-279; it is not claimed yet.
- The MF-139 queue row belongs to the orchestrator. It is written on the board at the launch and set to BUILT on the board after the fold, in the 5d9c6230a and 137ac4955 form. The lane does not edit .cursor/MCFRONTEND-QUEUE.md.
- Size and go: RR-1194 rules item 1 "200,000 characters in up to three parts" and item 2 "may start once its plan is reviewed, as long as it does not slow down task-132". task-132 is folded, so the condition is met (my reading). RR-1134 is lifted for this card by RR-1194.
- Order against task-132: settled, because task-132 folded first. O1 to O8 of v1 were re-measured here at the fold head:
  - O1: this section and trap 4 are rewritten.
  - O2: every cite into the shared files has moved. The new lines are in sections 2, 4 and 6.
  - O3: the counts are now 40 parts on pending estimated and 59 on pending available (were 49 and 32). The md rows that print a tile label are now 16 (8 size, 8 cost; were 24).
  - O4: section 8 is re-measured.
  - O5: the pin grep was re-run (4.9). No task-132 test types any of the six texts; report-roof-pair reads by key.
  - O6: the landing sample still has 16 tile-label lines.
  - O7: the newest prereg is prereg-MF-119-1.json.
  - O8: task-132's Spec 126 note (item 20) sits after item 19 of 11b.7, so N6 now goes after it.
  If the board moves again before launch, plan-prep refresh runs (Spec 137 7.7).
- Not order-dependent: the six old and new texts and the note wording.

1. Rules quoted first (DoD 1)
- RR-1198 (MORNING-DECISIONS.md:6500-6504). Operator, verbatim: "1. This is so unimportant - let's use one phrase for everything - even dahsed lines - why are we wasting time on this.." The Ruled line reads: on task-552 all three waiting phrases become "Not yet evaluated"; this replaces the separate "Not yet available" wording of RR-0762 D2, RR-0661 and RR-0656 item 2, and the "Not yet estimated" of the MF-83 sign-off, in words. Orchestrator's reading in the log (not his words): "even dashed lines" means the places that show a dash for a waiting value. The planner lists those places and the grounder rules, with no further question to him (section 2a).
- RR-1181 (:6408): the mock's wording wins for the examples of his table, which listed "Total build cost", "Max build size", "Not yet evaluated" and "View interactive report".
- RR-1192 item 1 (:6461-6464): one regular-path card for the six wordings the light path refused.
- RR-1018 (:5411), with task-532 plan section H item 10 (task-532 card :384): the summary word. The log holds his "yes to all"; the item text is the card's.
- RR-1178 (:6393): the button text.
- RR-1185 (:6428): smallest phone 360 x 667; large text with no cap on the main figures; tablets a centred phone column.
- RR-1200 (:6510-6513): "Report Button - 3 Minimalist branded." and "Large text handling 1 follow fully." RR-1198 (3): "We don't want more lines - it looks bad", cut text accepted at 200 %.
- RR-1194 (:6471-6474): the size and the go (section 0).
- RR-1199 (:6497 ff., reading): a size overrun on a reviewed plan is not a question for him; a grounder rules.
- RR-1023 (:5438-5442): task-124 was closed as merged. Its Options 1 to 3 "Can you build bigger?" wording went to task-132, which hands it here (task-132 card :172, :557).
- RR-0937 (:4891-4895): the house plus garden suite total has no home on the report yet.
- Frozen input (RR-1182): labels-app-changes.json, sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631 (re-measured today). tile.cost.label :2002, tile.size.label :3999, pending.available :5735, pending.estimated :13231, checked.open :23512. summary.not_evaluated is UNSURE with ruling "none" (labels/label-decisions.json:151-158).
- Spec 137 7.1 (137_mcqueue.md:209): the Files line once; one size ruling per card. :211: the regeneration order.
- Boundary (eng#1; docs/specs/00_engineering_standards.md:224): the two seed files are authored surface content that every McFrontend card edits (task-551 667c98479 edited page-text.json the same way). They are not pipeline data entry. Every scripts/ writer is run only, never edited.
- Spec 135 notes are M-246 dated notes, prior text kept. The handbook generator refuses a dated note after a Current reading (generate-surface-handbook.mjs:88-90) and a reading that cites its own date (:99). It counts each "Dated note <date>" of a Status cell (:43).

2. The texts (C2), each byte for byte as the frozen file holds it; all ASCII, no trailing space
- page-text.json :8 tile.size.label "Max Build Size" becomes "Max build size".
- :10 tile.cost.label "Cost to Build" becomes "Total build cost".
- :178 pending.available "Not yet available" becomes "Not yet evaluated".
- :145 pending.estimated "not yet estimated" becomes "Not yet evaluated".
- :149 summary.not_evaluated "Not yet estimated" becomes "Not yet evaluated" (RR-1198, RR-1018, RR-1192 item 1; not in the frozen file).
- checked-text.json :52 open "View report" becomes "View interactive report".
- No key is added, removed or split. The three pending keys stay three keys (report-page.json:4-8 pending_texts unchanged). No {token} changes. report-page.json, report-v2.rulings.json and catalogue-fields.json do not change.
- page-text.json :2: note N1 is appended to the end of the $comment, after one space. checked-text.json :2: note N2 is appended the same way. Both are JSON strings, so each inner double quote is written escaped.
- Idempotent append (error-paths#1): a note is appended only when the file holds no "(task-552, MF-139" marker. Before seed --write, grep -c of that marker must print 1 in each file.
- Unchanged on purpose (reality-check#5): pending.classified "not yet classified" (:146, drawn by no part); panel.cost.h "Cost to build details" (:39); row.cost_total "Cost to build" (:40); tile.cost.sub "(estimate)" (:11); tile.unit.label "Av. size per unit" (:95). RR-1181 names only the six.

2a. The dash places (RR-1198 "even dashed lines"; the grounder rules, the planner does not). The list is in the hand-back's part (4). Ruled 2026-12-19 by the separate grounder Sonnet-Rule-552-pre (route a): the report's null dash ("—", seed-report-v2.mjs:673, gated at report-schema.mjs:367) is out of this card: it draws both waiting values and values that will never exist, the producer sends no key in either case, and RR-1198's Reading rules places showing a dash for a waiting value only; it is owed to a producer change that tells waiting from none (no existing card fits; an owed row for the orchestrator to place, RR-1018, RR-0544).

3. The dated notes, exact text. Each is dated the day the lane writes it: written today it reads 2026-12-19, and only the date changes on a later day. None holds " | ", "OWED:", "OWED ->", "Current reading:" or a backticked .test path, and each holds "Dated note" exactly once.
N1, page-text.json $comment:
Dated note 2026-12-19 (task-552, MF-139; regular path; prior text kept): one phrase for every waiting text, and the chosen tile labels, from the phone report mock (RR-1198, operator, verbatim: "let's use one phrase for everything - even dahsed lines"; RR-1181 "I like the Mock wording for the examples above"; RR-1192 item 1 "1 yes 2 yes 3 yes"), read from the frozen generator output labels-app-changes.json (sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631). tile.size.label "Max build size" (prior "Max Build Size"); tile.cost.label "Total build cost" (prior "Cost to Build"; the words "Final: cost tile keeps its Cost to Build (estimate) label" of the 2026-12-07 task-522 note above are superseded in words). pending.available "Not yet evaluated" (prior "Not yet available": RR-0661 A2 and Q3, RR-0656 item 2, RR-0762 D2); pending.estimated "Not yet evaluated" (prior "not yet estimated", Q-G4 a, whose rule that a pending part never shows a value stands); summary.not_evaluated "Not yet evaluated" (prior "Not yet estimated", the MF-83 sign-off of 2026-11-14; RR-1018 "but yes to all", task-532 plan item 10; the word RR-0542 gave Tracked Lots), not in the frozen file. RR-1198 replaces those earlier wordings in words only; the cases they name are kept. The three pending keys stay three keys and still tell the cases apart; the words no longer do. No key, token or code changes. checked.open is the note of checked-text.json.
N2, checked-text.json $comment:
Dated note 2026-12-19 (task-552, MF-139; regular path; prior text kept): `open` reads "View interactive report" (prior "View report", the MF-62 follow-up of 2026-11-11 above, kept as written), the operator's chosen button text (RR-1178 "I like the view the interactive report button text."; RR-1181 "I like the Mock wording for the examples above"; RR-1192 item 1 "1 yes 2 yes 3 yes"), read from the frozen generator output labels-app-changes.json (sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631). Only the words change; the reduce-motion and screen-reader path is as above, and the claims lock compares the new text. The button's look (RR-1200 "Report Button - 3 Minimalist branded.", in place of the colour of RR-1185 (3) and RR-1191 (4)) is not this card's.
N3, Spec 135 FE-06 (:28), appended at the end of the Status cell after one space, before the closing bar:
Dated note 2026-12-19 (M-246, prior text kept; FE-06 · McFrontend queue · lane mcphone552, task-552 (MF-139); RR-1198, operator, verbatim: "let's use one phrase for everything - even dahsed lines"; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"; RR-1018, operator, verbatim: "but yes to all" (task-532 plan item 10)): the pending texts `available` and `estimated`, and `summary.not_evaluated`, all read "Not yet evaluated" (prior "Not yet available", "not yet estimated" and "Not yet estimated"). The keys and the cases they cover are unchanged, so the words no longer tell the cases apart. SUPERSEDED in words only, prior text kept: "Not yet available" of RR-0661 A2 (the note of 2026-12-01 above), RR-0661 Q3, RR-0656 item 2 and RR-0762 D2; "not yet estimated" of Q-G4 a, whose rule that a pending part never shows a value stands; "Not yet estimated" of the MF-83 sign-off of 2026-11-14. The same old words stand as history in the FE-41 note of 2026-12-01, the FE-42 note of 2026-12-09 (item 5) and FE-44, kept as written; the FE-67 words "Not yet available keeps the sentence alone" are read under the new word. On Options 1 to 3 "Can you build bigger?" reads "Not yet evaluated", the wording RR-1023 carried from task-124 (closed as merged) through task-132. The null dash of a value with no stored number is not changed by this note.
N4, Spec 135 FE-39 (:61), inserted as <br> plus the note directly before "<br>Dated note 2026-12-09 (M-246, prior text kept; FE-39 · McFrontend queue · lane mcrecords526; RR-0384" (one occurrence). It follows the 2026-12-09 cost-form note, in that note's form, and the Current reading stays last and unchanged:
Dated note 2026-12-19 (M-246, prior text kept; FE-39 · McFrontend queue · lane mcphone552, task-552 (MF-139); RR-1198, operator, verbatim: "let's use one phrase for everything - even dahsed lines"; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the cost form label reads "Total build cost", then "(estimate)" (prior "Cost to Build", the 2026-12-09 cost-form note above). Open item (c) of that note is settled: every option shows one pending word, "Not yet evaluated" (RR-1198); the pending keys still tell the cases apart (FE-06, the note of this date). SUPERSEDED in words only, prior text kept: the words of the 2026-12-01 note above that a value with no stored field shows "Not yet available", not "Not yet evaluated"; RR-0762 D2 for the neighbours answer on Options 4 to 8; and the sentence of the 2026-12-09 reading that follows this note on "Not yet available", already superseded by the cost-form note above. That reading stays last and as written, and the Spec 136 fe.39 line keeps printing it, until a later card restates it on a later day (a reading cannot cite a note of its own date). The label "Total build cost" sits over a pending value on every option; Options 5 and 6 show no house-only figure under it until task-135 places the house plus suite total, which has no home on the report yet (RR-0937, operator, verbatim: "The total cost of the house + Garden suite does not have a home yet on the report."). The suite-box words ("House: Cost to Build", "Garden suite: Cost to Build", "Laneway Suite: Cost to Build") are not changed by this note; task-135, which builds the suite boxes, owns them.
N5, Spec 126 11a.7, inserted after :889 (the last note of 11a.7) as one blank line and the note, before the 11a.8 heading (:891):
> Dated note 2026-12-19 (M-246, prior text kept; MF-139 · McFrontend queue · lane mcphone552, task-552; RR-1178, operator, verbatim: "I like the view the interactive report button text."; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the `checked` object carries `open` "View interactive report" (prior "View report", the MF-62 follow-up note of 2026-11-11 above, kept as written). Only the words change: the reduce-motion and screen-reader path, the web link at the ready time and the timing stand as that note says. The button's look (RR-1200, operator, verbatim: "Report Button - 3 Minimalist branded."; in place of the colour of RR-1185 (3) and RR-1191 (4)) is not this note's.
N6, Spec 126 11b.7, inserted after :1253 (the last line of task-132's item 20 note) as a ">" line and the note, before the blank line :1254 and the section 12 heading (:1255):
> Dated note 2026-12-19 (M-246, prior text kept, items 1 to 20 unchanged; MF-139 · McFrontend queue · lane mcphone552, task-552; RR-1198, operator, verbatim: "let's use one phrase for everything - even dahsed lines"; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the pending answer of item 19's empty case now reads "Not yet evaluated" (prior "Not yet available"; the pending text `available`, the Spec 135 FE-06 note of this date). The rule is unchanged: that answer gives no strip, no Most recent and no Swipe.
Form of N3 and N4, checked against the parsers:
- One "Dated note <date>" each, so Spec 136 moves fe.06 from +4 to +5 (:50) and fe.39 from +6 to +7 (:149).
- No " | " (cite-parse.mjs:61 splits cells on it). No "OWED:" or "OWED ->" (cite-parse.mjs:77-90). No backticked .test path.
- N4 does not match READING_FRAME (generate-surface-handbook.mjs:75): its lane field is followed by ", task-552", not "; RR-0384". N4 sits before the reading, so :88-89 does not refuse. The reading's cited dates are unchanged, so :97-101 still passes (regression#5).
- surface-rule-map.json holds no counts and does not move. FE-41, FE-42, FE-44 and FE-67 are not edited.

4. Tests: each pin old and new (trap 7). Edited first; every lock is proven both ways, red first.
- The phone tests are committed red at C1, shown red by a RUN on the C1 tree (not by a read).
- The web tests are proven red by a run on the HEAD texts at C1 and committed at C2.
- A pin that is green both ways carries a planted twin in the same test that fails.
4.1 New key-to-text table (acceptance 1). Appended after the last describe of src/tests/surfaces/report-page.logic.test.ts (after :1775, so no earlier cite moves), in the task-551 form of :1487-1510. describe "task-552 the chosen wording: two tile labels, three Not yet evaluated texts and View interactive report (MF-139)":
  (a) Reads report-presentation.json. One toEqual of six pins page["tile.size.label"] "Max build size", page["tile.cost.label"] "Total build cost", page["pending.available"], page["pending.estimated"] and page["summary.not_evaluated"] each "Not yet evaluated", and states.checked.open "View interactive report". Red on the old texts, green after C2.
  (b) report-page.json pending_texts toEqual { estimated: 'pending.estimated', classified: 'pending.classified', available: 'pending.available' } (key to content key; regression#2). Green both ways; the planted twin is a clone with available pointed at 'pending.estimated', which must not equal.
  (c) The role-by-option pending pin (regression#2). pendingOf(t) maps "<section>.<role>" to the sorted pending keys for roles cost.value, nbr.answer, bigger.answer, size.badge, size.value and unit.value, and size.row.value of brief B9.16. WANT literal:
      - cost.value: available on o1 to o8;
      - nbr.answer: available on o1 to o8;
      - bigger.answer: estimated on o1 to o3, available on o4 to o8;
      - size.badge and size.value: available on o5 to o8;
      - unit.value: available on o4;
      - B9.16: available on o1 and o2.
      Green both ways; the planted twin flips o5 cost.value to estimated and must not equal.
  (d) A comment names RR-1198, RR-1181, RR-1192 item 1, RR-1018 (summary) and RR-1178 (open).
4.2 report-page.logic.test.ts edits (C2; red, then green):
- :411 old toEqual(['Not yet available', 'not yet classified', 'not yet estimated']); new toEqual(['Not yet evaluated', 'not yet classified']), with the comment "task-552 (MF-139; RR-1198): available and estimated both read Not yet evaluated; prior pin: the three texts".
- :609 old toEqual(['Not yet estimated']); new toEqual(['Not yet evaluated']).
- :957 title "(c) the size-sheet B9.16 row reads Not yet available on both options, ..." becomes "(c) the size-sheet B9.16 row reads the pending text available on both options, ..."; the rest is kept. Its key pin at :960 stays.
- :965 old toBe('Not yet available'); new toBe('Not yet evaluated').
- :1016 title "the o1 and o2 tiles read Cost to Build and (estimate)" becomes "the o1 and o2 tiles read Total build cost and (estimate)".
- :1021 old toEqual(['Cost to Build', '(estimate)']); new toEqual(['Total build cost', '(estimate)']).
- :1395 describe title: "Not yet available" becomes "the pending text available". :1399 title: both "Not yet available" become "the pending text available". The assertions there are unchanged.
- :1427 old: if pending, text toBe('Not yet available'). New: text toBe('Not yet evaluated') and ans[0]?.pending toBe('available'). A built pending part carries its key (core.ts:826).
- :1436 old: text toEqual(['Not yet available']) on o6 and o8. New: text toEqual(['Not yet evaluated']) and the pending member toEqual(['available']).
- :1438 title "so Not yet available shows" becomes "so the pending text available shows".
- :1444 title becomes "Can you build bigger? reads Not yet evaluated on all eight options; the pending key stays estimated on Options 1 to 3 and available on Options 4 to 8 (RR-0762 D2, RR-1198)".
- :1446: text ['Not yet evaluated'] plus the pending member ['estimated'] on o1 to o3.
- :1447: text ['Not yet evaluated'] plus the pending member ['available'] on o4 to o8. Both read the built tree's parts (opt(tree, id)).
- :1449 title "every Not yet available part" becomes "every pending available part".
- Kept as history: the comments :58, :875, :954, :956, :1292, :1294, :1342, :1343 and :1489.
4.3 src/tests/surfaces/report-page.ui.test.tsx (C2):
- :107 old allowed list ['not yet estimated', 'not yet classified', 'Not yet available']; new ['Not yet evaluated', 'not yet classified']. Red, then green.
- :348 old not.toMatch(/^(Not yet available|—|-)?$/); new not.toMatch(/^(Not yet evaluated|—|-)?$/). Green both ways. Planted twin: one line before the loop asserts the pattern matches 'Not yet evaluated', '—' and ''.
- :367 title "(or Not yet available)" becomes "(or the pending text)". Kept: the comments :322, :345 and :355.
4.4 src/tests/surfaces/report-shell-fields.logic.test.ts (C2; red, then green):
- :72 old toBe('Not yet available'); new toBe('Not yet evaluated').
- :97 old toEqual(['Not yet available']); new toEqual(['Not yet evaluated']), plus, on o5 to o8, the size.value part of the option in the built tree with pending toBe('available'). The summary item is a ref with no pending member.
- Titles:
  - :68 'or "Not yet available" with its owner task' becomes 'or a pending text with its owner task';
  - :71 'reads "Not yet available" (RR-0661 A2)' becomes 'reads "Not yet evaluated" (RR-1198; prior "Not yet available", RR-0661 A2)';
  - :92 'read "Not yet available"' becomes 'read "Not yet evaluated"';
  - :100 'every cost tile reads "Not yet available"' becomes 'every cost tile reads the pending text available';
  - :105 'the laneway row reads "Not yet available"' becomes 'the laneway row reads the pending text available'.
- Kept: :181 plants the key estimated and checks the key; the header comments :2, :6 and :10 are history.
4.5 src/tests/surfaces/report-checked.logic.test.ts (C2; red, then green):
- :79 old toEqual({ text: 'View report' }); new toEqual({ text: 'View interactive report' }).
- :209 RULED open: old 'View report'; new 'View interactive report', with the comment "task-552 (MF-139; RR-1178, RR-1181, RR-1192 item 1); prior ruled text 'View report' (MF-62)". The claims lock (:226) compares it. The new text passes every banned family (:179-191) and holds no digit.
- :392 and :454 old toBe('View report'); new toBe('View interactive report').
- Kept: :21, :441, :519 and :537 name the control.
4.6 mobile/__tests__/reportPage.behaviour.test.tsx (C1):
- :451 comment: 'the tiles read "Cost to Build" and "(estimate)"' becomes 'the tiles read "Total build cost" and "(estimate)" (task-552, MF-139; prior "Cost to Build")'.
- :454 title becomes 'the tiles read Total build cost and (estimate)'.
- :457 old indexOf('Cost to Build') and the pair; new indexOf('Total build cost') and toEqual(['Total build cost', '(estimate)']). Red, then green.
- :418: not.toBe('Not yet evaluated'), plus the kind of the F16 row.value part of view('page_v21') not.toBe('pending').
- :430: not.toContain('Not yet evaluated'), plus the footer section's parts of view('page_v21') filtered by kind 'pending' toEqual([]).
- regression#6: the four expects are green both ways. Each has a planted twin: a part object of kind 'pending' makes the same expectation throw.
- New fit describe (acceptance 4), between :447 and :449: "task-552 fit at 360 and 375 px: Total build cost and View interactive report". For W in 360 and 375:
  - Render a View of width W holding ReportPageHost with view page_v21 (as :433 does). Within report-o1-cost-tile, getByText('Total build cost') is one whole Text node whose children are the one string, and whose props hold no maxFontSizeMultiplier and no allowFontScaling false. The text follows the phone's text size (RR-1185; RR-1200 "follow fully").
  - Render a View of width W holding ReportPageHost with view null, lifecycle loading, screen ready and checked from src/tests/fixtures/report-page/props/ready.mobile.json (as reportChecked.behaviour.test.tsx:52 reads it). Within report-open, getByText('View interactive report') passes the same pins.
  - Red at C1 (the goldens still hold the old texts), green after C2. This is a static pin: the phone test runner does not lay out. The device look is acceptance 10.
  - The v1 pins of no numberOfLines and no clipping class are dropped by change P1 (part (2)), accepted 2026-12-19 by the separate grounder Sonnet-Rule-552-pre (RR-1185, RR-1198 item 3, RR-1200; no confirmed finding asked for those pins).
4.7 mobile/__tests__/trackedPage.behaviour.test.tsx (C1; green both ways): :69 row.queryByText('View report') and :89 screen.queryByText('View report') each become queryByText(/\bview\b.*\breport\b/i) toBeNull. Planted twin: the pattern matches 'View report' and 'View interactive report' (regression#6).
4.8 mobile/__tests__/trackedScreens.golden.test.ts (C1; green both ways): :207 /Max CoA build|Largest option|View report/ becomes /Max CoA build|Largest option|\bview\b.*\breport\b/i, with the same planted twin. The :204 title becomes "... or a View report control".
4.9 Hits of the old texts that stay, each green after the change (grep of src/tests, mobile/__tests__, scripts/tests and tests at 137ac4955):
- Own objects or strings: report-failure.logic.test.ts:34, :44-45; useParcelLookup.test.ts:143; buildFrame.logic.test.ts:117-118.
- reportPage.behaviour.test.tsx:464 (row.max_build_size "Max build size", another key).
- Drift checks: report-generator-fields.logic.test.ts and handbook-rule-map.logic.test.ts.
- Read by key: report-roof-pair.logic.test.ts:188, :251, :300-304.
- Comments or titles only:
  - reportChecked.behaviour.test.tsx (:139, :161-163, :405-408, :429, :459, :467, :543, :557);
  - reportScreen.mount.behaviour.test.tsx:359; reportScreens.golden.test.ts:166-167; buildAnimation.behaviour.test.tsx:200, :425;
  - web-landing.logic.test.ts:600; web-landing.ui.test.tsx (:11, :119, :237, :242);
  - admin-report-preview-live.logic.test.ts:663; parcels-tracked.infra.test.ts:153; customer-report-compute.logic.test.ts:92; customer-report-read.logic.test.ts:94;
  - coa-neighbours.db.test.ts:163; factories.ts:1004; report-compute-owner-input.logic.test.ts:107; report-record.infra.test.ts:77.
- Code reads the texts only through content: core.ts:213 compares checked.open with content; core.ts:823 and :1002 handle pending parts by key and set membership; ReportBinding.tsx:971 draws the derived checked.open.text; ReportView.tsx:89. No code moves.
- tests/e2e/scenarios.json:899 is owed (section 9). Any other red is a STOP with a dated note.
- No test names task-552 as an example of an open card (grep of src/tests, mobile/__tests__ and scripts/tests: no hit; src/tests/surfaces/report-page.logic.test.ts:208 PINNED_OWNERS names task-553, which stays open).
4.10 Count pins: none moves. The page golden count (36, report-page.logic.test.ts:406), the 72 report goldens, the 14 props goldens and the 16 neighbours flags (:1416) keep their numbers. The pending text set goes from three to two once, at C2 (:411).

5. Commits, in order. Messages name task-552 and MF-139 and carry Task: task-552, McFrontend-Task: MF-139 and Operator-Ruling lines. They name the register rows in words, with no FE-n token (cite-parse.mjs:31) and no M-n, LC-n, R-XX, INV-n or BOOT-1 token (cite-parse.mjs:11).
- Every commit that stages a src, scripts or mobile path (C0, C1, C2 and any fix) stages the task file. The task file carries exactly one dated note appended by the backlog CLI in the lane worktree; the Files line is untouched (check-backlog-task.mjs:33-41; precedents 77ad4de34, a6b720194, 1882235b7; integration#1). The board does not edit the card while the lane runs.
- Pre-C1 (eng#3), written into c1-red.txt:
  - a self-skeptical checklist of 5 to 10 items drawn from Spec 126 11a.7 and 11b.7 item 19, Spec 135 FE-06 and FE-39 and Spec 137 7.1 and 7.6, walked against the diff with PASS or FAIL;
  - the sibling list (WF3 form): the other places the same words live (tests typed by literal, goldens, landing sample, md, McTest scenarios, Spec notes), each checked or named.
- C0 records: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-139-1.json and docs/reports/panels/MF-139.json, with the card and its note, before any surface path moves. The prereg:
  - rules FE-06, FE-07, FE-18 and FE-35 (all RULED); no by-law moves;
  - every CoA total copied by script from prereg-MF-119-1.json (O7);
  - expected_tests naming the eight test files (protocol#4): the seven of 4.2 to 4.8 plus mobile/__tests__/reportScreens.golden.test.ts, run as the props writer and not edited;
  - expected_other_moves naming the generated files of section 6; plan_ref PLAN-552-v2.
  The panel record carries the plan. The launch's review context under docs/reports/reviews/task-552/ is always allowed.
- C1 tests red: the three phone test files of 4.6 to 4.8, docs/reports/red-evidence/MF-139/c1-red.txt and the card.
  - Before C1, the web edits of 4.1 to 4.5 are made and run unstaged on the HEAD texts with npm run test -- over the four web files (named files only, never the full suite).
  - The phone files are run with npm --prefix mobile run test:ci -- __tests__/reportPage.behaviour.test.tsx __tests__/trackedPage.behaviour.test.tsx __tests__/trackedScreens.golden.test.ts --coverage=false, then npm --prefix mobile run typecheck.
  - c1-red.txt holds: a header with the HEAD sha and git diff --stat of the unstaged web edits (reality-check#6); both run outputs, cut to the failing test names; the green-both-ways pins as passing; the checklist.
  - Expected red: the new table (a); :411, :609, :965, :1021, :1427, :1436 and the :1444 case; ui :107; shell :72 and :97; checked :79, the claims case (:209), :392 and :454; phone :454 and the four fit cases.
  - The web edits stay unstaged until C2. No push between C1 and C2 (98#1: .husky/pre-push-checks.sh:13 runs the phone tests).
- C2 texts and records, ONE commit (eng#2; form of 1882235b7, which carried work, a Spec 126 note and the card):
  - the web test edits;
  - page-text.json and checked-text.json with N1 and N2;
  - every regenerated file of section 6, in that order;
  - Spec 135 (N3, N4) and Spec 126 (N5, N6);
  - Spec 136 regenerated by generate-surface-handbook --write, then --check;
  - docs/reports/red-evidence/MF-139/c2-green.txt (the same runs, green);
  - the card.
  No hook runs the surface handbook check (.husky/pre-commit-checks.sh:32-33 runs the step and by-law handbooks only), so the manual --write then --check is its gate (integration#4).
  Pre-run before the commit:
  - the four web files and the page and report golden tests;
  - the pin route tests surface-validate, contract-binding, render-smoke and report-page-expiry-floor (scripts/hooks/pin-tests.mjs:33-65);
  - handbook-rule-map.logic.test.ts and report-schema.logic.test.ts;
  - npm --prefix mobile run test:ci and npm --prefix mobile run typecheck.
- Measured stop after C2 (reality-check#7): node scripts/hooks/check-lane-close.mjs --review-diff task-552, piped to wc -c. If the total would exceed 200,000 (RR-1194), STOP before the station. A grounder rules (RR-1199 reading); the recommended remedy is in section 8.
- The station suite runs on C2 with the worktree clean, before any review input (Spec 137 7.2). Its pass is recorded.
- Inputs: one records-only commit in the form of 7e7a7d9f3. It adds TASK (task-552) and in-out-single.txt in docs/reports/lanes/<date>/mcphone552/. The single form applies (check-lane-close.mjs:583): no size flags, no parts.
- Review: one separate reviewer, started with the printed prompt (backlog-brief.mjs --reviewer --task task-552 --lane mcphone552). Its single-form GROUNDER.md is saved by save-report (--dry-run, then for real) and committed BEFORE any fix (close sheet point 14). CRITICAL, HIGH and MED close by fixed:<sha> or ruling; each LOW and NIT gets its own pile or wontfix line in TRIAGE.md.
- A fix is a new work commit with the Task trailer and the card with one dated note (close sheet point 15). The station runs again; FIX-CHECK.md is signed by an agent that is not the lane. No path is edited again after its confirmation.
- The panel record is updated in a work commit, not in the close.
- Before the close (close sheet point 16): grep src/tests, mobile/__tests__ and scripts/tests at the lane tip for task-552 used as an example of an open card. There is none at 137ac4955. A hit is re-pointed to an open card in a work commit before the close.
- Close: one closing commit, records only: the task file status BUILT by the CLI; the Final Summary round line and one line per CRITICAL, HIGH and MED id; the references holding the paths of REPORT.md, GROUNDER.md and TRIAGE.md; GROUNDER.md, TRIAGE.md, REPORT.md and STATION.pass if owed. Acceptance 10 stays open at BUILT if the operator has not looked by then.

6. Regeneration (C2), in the card's order (Spec 137:211), each writer followed by its --check:
- node scripts/surfaces/_schema/seed-report-v2.mjs --write: report-presentation.json at the six lines :142, :288, :290, :425, :429 and :458, and report-v2.decl.json at inputs_sha256_16 only (:14). report-v2.rulings.json and catalogue-fields.json are unchanged.
- node scripts/analysis/report-schema.mjs --write: docs/reference/maxbld-report-v2-schema.md, the 16 gap rows only. Size rows: :141, :142, :150, :151, :156, :157, :165, :166. Cost rows: :49, :67, :90, :120, :143, :152, :158, :167. :146, :147 and :148 stay: they are the owed texts of report-page.json :232, :238 and :244. The other report files of docs/reference stay byte-identical.
- npx tsx scripts/surfaces/report-capture.ts: the 72 report goldens (fingerprint). loading_checked.* and loading_checked_gated.* (8 files, :220 in the mobile one) also carry the open text.
- npx tsx scripts/surfaces/report-page-capture.ts:
  - the 36 page goldens;
  - the view of the six page props goldens;
  - the checked member of the five checked props goldens (:106 of each; report-page-capture.ts:228-231);
  - web_landing.sample.json: its 16 tile-label lines (size :1611, :3382, :5216, :6206, :7176, :7816, :8456, :9096; cost :1650, :3427, :5254, :6244, :7215, :7855, :8495, :9134) and its fingerprint lines for the presentation and decl. Every illustrative option name is kept.
- REPORT_PROPS_WRITE=1 npm --prefix mobile run test:ci -- __tests__/reportScreens.golden.test.ts --coverage=false writes the props member of the six page props goldens (mobile/__tests__/reportScreens.golden.test.ts:31-37). Then the same command without the variable, which must pass.
- Trap 9: the props member of the five checked props goldens is carried over unchanged (report-page-capture.ts:231). It holds only the derived checked.open.text reference (ReportBinding.tsx:971). The three lifecycle props goldens hold no text.
- Check only, no write (integration#6): node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check (header form, :10), and node scripts/surfaces/emit-mobile-surfaces.mjs --check. No content.json changes; emit reads only states.lifecycle (emit-mobile-surfaces.mjs:123).
- Then the spec notes of section 3, and node scripts/surfaces/generate-surface-handbook.mjs --write and --check. Spec 136 changes at :50 (+4 to +5) and :149 (+6 to +7) only; :148 (the FE-39 reading) is unchanged.

7. Layout (trap 12). Re-measured from mobile/src/constants/reportPage.ts at 137ac4955 (integration#2). Only two strings grow. "Max build size" keeps 14 characters; the waiting words keep 17.
- Phone report, cost tile label: 16 characters (was 13); tileLabel 14 px (:228).
  - Containers: column px 16, max 430 (:66); option card p 8 (:176); body px 12 (:182); tile row flex-row flex-wrap gap 8 (:224); each tile flex-1, padding 16 left and 12 right (:225).
  - Options 1 to 3 and 5 to 8 draw a pair of tiles (Option 3's unit tile is wide, on its own row): about 112 px of text at 360, 119 at 375, 147 at the 430 cap.
  - Option 4 draws three tiles in one row: size, cost and the Suite Size box with its opener (ReportBinding.tsx:541-542). That gives about 63 px at 360, 68 at 375, 86 at the cap.
  - Estimated with system font widths, not measured (reality-check#3): "Total build cost" (about 100 px) fits one line on the pairs at 360 and 375. On Option 4 it may take three lines at 360 and two or three at 375, where "Cost to Build" took two. The label has no fixed height, so the tile grows and nothing is clipped; the tiles of a row stretch to one height.
  - At large text the label follows the setting. The no-extra-lines rule of RR-1198 (3) and RR-1200 "Large text handling 1 follow fully" is a layout change, owed to the layout card (section 9); this card adds and removes no numberOfLines.
- Phone checked screen, the button: 23 characters (was 11); openText 16 px (:110), on the :109 button with min-h-[48px] h-auto. The end area has padding 20 (:104), so 320 px at 360 and 335 at 375. The text is about 200 px: one line at both widths. The colour stays report-amber; the look of RR-1200 is owed (section 9).
- Tablet: the report column is capped at 430 px and centred (:66), as today. The RR-1185 tablet rule ("tablets a centred phone column"; the mock's Tablet column taken as Full by the RR-1198 reading) is built nowhere and owed (section 9; mobile-98#4, protocol#1). This card adds and tests nothing for it.
- Web report, admin preview and PDF: the tile is a grid (src/components/report/ReportPage.tsx:140) with a label box of min-h-[38px] (:142). The label may wrap at 375 (not measured). The web loading link (ReportView.tsx:89, flex min-h-12 px-4) holds the new words. The PDF has no loading link.
- Landing sample: the eight sample tiles read the new labels and wrap as the web tile does. Its loading link is not drawn (globals.css:219).

8. Size of the review diff (goldens and props exempt, rule-lists.json:264), estimated by file with the repo's DIFF_ARGS (-U3, inter-hunk 0; rule-lists.mjs:40) and the line lengths at 137ac4955:
- Spec 135: about 62,000. FE-39 (:61) is 12,471 characters, and its context lines include FE-41 (4,580) and FE-42 (8,812); FE-06 (:28) is 2,470.
- page-text.json: about 24,900 (the 10,656-character $comment rewritten whole).
- docs/reference md: about 16,900 (computed from the 16 rows and their context).
- tests: about 45,900, estimated: report-page.logic 19,200, ui 5,300, shell 6,700, checked 3,500, phone report 7,200, tracked 4,000.
- records: about 18,600 (prereg 7,000 from MF-119's 8,838; panel 2,600; c1-red 6,000; c2-green 3,000).
- checked-text.json 7,200; landing sample 5,400; Spec 136 4,100; Spec 126 3,900; presentation 1,700; decl 600.
- Total about 191,000 (range about 178,000 to 205,000). This supersedes the 167,000 and 173,000 of round 1 (reality-check#8).
- Parts by path order, for the record (the single form has no parts):
  - P1 the md, panel, red evidence and Spec 126: about 32,000;
  - P2 Spec 135, Spec 136 and the phone tests: about 77,000;
  - P3 the prereg, presentation, checked-text, page-text, decl, landing sample and web tests: about 82,000.
- Ruling: RR-1194, 200,000 in up to three parts. The output review is single, with no tool size check, so the stop is the measured one of section 5.
- If the measured total would exceed 200,000, the recommended remedy, which the grounder rules (RR-1199 reading), is one work commit that removes N1 and N2. The $comment lines then return to their launch text, which takes about 32,000 off; the record stays in Spec 135 FE-06 and FE-39 and on the card.

9. Carried, moved and not built
- Carried:
  - task-551 "Not in scope" (the six wordings);
  - task-532 plan section H item 10 (RR-1018);
  - task-132 hands all six to this card (task-132 card :172) and the RR-1023 wording (:557; regression#7: N3);
  - RR-1198 (all three waiting texts);
  - the round-1 grounder's confirmed findings (change list).
- Not built here, each with its home:
  - Option 3's name: task-132, BUILT.
  - The Building bigger sheet on Options 1 to 4 (the title "Building bigger", the three How? steps, the note "Approval is not guaranteed.") and the best-fit sentence on the Options 1 and 2 size sheets (RR-1198 item 2): task-553 (MF-140; RR-1192 item 3, RR-1195; its 2026-12-18 dated note). The floor-area sentence is built nowhere (RR-1185).
  - The suite-box cost labels and the owed texts of report-page.json :232, :238 and :244 with their md rows :146-148: task-135. No house-only figure goes under "Total build cost" on Options 5 and 6 before task-135 places the total (RR-0937).
  - pending.classified, bylaw.value.not_evaluated, build.not_evaluated, tracked.not_evaluated, tile.cost.sub, tile.unit.label, row.max_build_size, panel.cost.h, row.cost_total, the loader's "Max Build:" texts, and scripts/seeds/bylaw/building-types.json:195.
  - The null dash (section 2a; ruled out of this card).
  - The heart beside the address (handoff 7.2 row 10): not on this card.
- Owed rows, for the orchestrator to place on an EXISTING card (RR-1018; no registered card holds any of them at 137ac4955, by grep of backlog/tasks):
  (i) The View interactive report button's look: RR-1200 Minimalist branded, replacing the colour of RR-1185 (3) and RR-1191 (4) (mobile-90#1, protocol#2). The handoff names Card C2, which is not registered.
  (ii) The RR-1185 tablet centred phone column, with the Tablet column Full reading of RR-1198 (mobile-98#4, protocol#1).
  (iii) The large text rule of RR-1198 (3) and RR-1200 (follow fully, no extra lines, cut text accepted) for the report labels.
  (iv) tests/e2e/scenarios.json:899: the McTest expectation reads "an answer that reads Not yet available", is off this Files line, and needs one word change (integration#5).
  (v) The Spec 136 fe.39 line keeps printing the 2026-12-09 reading; restating it is owed on a later day (integration#7, regression#5).
- History left as written:
  - Spec notes: Spec 126 :881, :885, :973, :1007, :1088 and :1190; Spec 135 FE-41 (:63), FE-42 (:64), FE-44 (:66) and FE-67 (:89, read under the new word); Spec 117:292, :315; Spec 100:138, :142, :157, :196, :198; Spec 99:579.
  - Code comments that name the old words: ReportView.tsx:61-62; globals.css:154-155, :216; core.ts:14; buildFrame.ts:60; maxbld-landing.ts:18, :52; BuildAnimation.tsx:10; ReportPageHost.tsx:18, :174; parcelSearch.ts:143, :175; report-compute.ts:157; project.ts:113, :629; read-stored.ts:454; useParcelLookup.ts:180; TrackedBinding.tsx:23; ReportBinding.tsx:18, :927, :940, :969, :1103, :1114, :1117; reportPage.ts:76, :92.
  - The F02 and F17 descriptor and census prose, and the owner prose of seed-report-v2.mjs:501.

Known traps block:
1: not applicable, no test count is moved by two commits: the golden counts (36 page, 72 report, 14 props) stay and the one set-size pin (:411) moves once, at C2 (section 4.10).
2: applies, section 6 and the Files line: presentation and decl by seed-report-v2, the md by report-schema, the report goldens by report-capture, the page goldens, props views, checked members and landing sample by report-page-capture, the props member by the props writer, Spec 136 by generate-surface-handbook.
3: applies, section 5: messages name task-552 and MF-139, carry no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token, and name the register rows in words.
4: applies, section 0: head 137ac4955, every cite re-read there after the task-132 fold; no live lane changes a cited file.
5: not applicable, no page-table key is added or removed: the three pending keys stay, report-page.json does not change and only text values move.
6: not applicable, the only new files are the prereg, the panel record and the red evidence, none under a chk3 component glob.
7: applies, section 4: every pin found by grep at 137ac4955 is re-pinned old and new, the negative pins are re-pointed with planted twins, report-roof-pair reads by key, and the green hits are named in 4.9; any other red is a STOP.
8: not applicable, the card adds and changes no flag; every pending part keeps its when flag and key, and only the words it shows change.
9: applies, section 6: the props writer (REPORT_PROPS_WRITE=1) for the page props member; the checked props member is carried over and holds only a derived reference.
10: applies, the Files line is written once, in the Description; this plan refers to it.
11: applies, section 5: seat, grounder and reviewer files are written once with save-report (a second under the next number) and the reviewer's file is committed before any fix; the card carries one CLI dated note per code commit and its status moves once, at close.
12: applies, section 7.
13: applies, sections 2, 2a, 3 and 7: "Not yet evaluated" is the copy for all three pending cases, sourced to RR-1198, RR-1181, the frozen file (:5735, :13231) and RR-1018 for the summary; the null dash stays, ruled out of this card (section 2a).
14: applies, section 9: task-551's refused six, task-532 item 10, task-132's hand-off with RR-1023, and the round-1 corrections are carried; the rest is listed not built with its home or as an owed row.

Failure-path block:
null: applies, sections 2, 2a and 4.2: a null figure keeps the built dash (states.null_value) and a pending part never shows a value (report-page.logic.test.ts:409-415); only the pending words change.
link expired: not applicable, the card changes words only and touches no signed link, picture or expiry; a cached link that lapses later is the same untouched case.
request fails: not applicable, the card adds no request; a failed report read keeps its own error screen and words, which this card does not change.
row absent: applies, sections 2 and 4: a value with no stored row or field shows the pending text, now "Not yet evaluated", pinned with its pending key at report-page.logic.test.ts:965, :1427, :1436 and report-shell-fields.logic.test.ts:72, :97.
user not entitled: not applicable, the entitlement gate runs before any page or loading screen is built, and the card adds no route or gate.
Reduce Motion: applies, sections 3 (N2, N5) and 7: under Reduce Motion or a screen reader every fact, the ready line and the button show at once (Spec 126 :881); the button now reads "View interactive report"; timing and path unchanged.
read error: applies, sections 2 and 4.2: a failed neighbours read shows the pending available text (report-compute.ts:157), which now reads "Not yet evaluated"; the read and its logging are unchanged.

Ruling: RR-1198 "let's use one phrase for everything - even dahsed lines"
Ruling: RR-1198 "on task-552 all three waiting phrases become "Not yet evaluated""
Ruling: RR-1198 "Are you taling about Reflow and Follow fully? We don't want more lines - it looks bad."
Ruling: RR-1198 "2. Obvioulsy - the best fit? See mock and everything we have been working on."
Ruling: RR-1194 "1 yes 2 yes as long as it doesnt slow down TASK 132"
Ruling: RR-1199 "why do you keep stopping for this stuff?"
Ruling: RR-1200 "Report Button - 3 Minimalist branded."
Ruling: RR-1200 "Large text handling 1 follow fully."
Ruling: RR-1181 "I like the Mock wording for the examples above"
Ruling: RR-1181 "outside the buttons - all teh databse fields should be the same. We didnt add new functionality"
Ruling: RR-1192 "1 yes 2 yes 3 yes"
Ruling: RR-1192 "A second small card for the six wordings the light path refused"
Ruling: RR-1195 "yes."
Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add - but yes to all"
Ruling: RR-1023 "TASK-124 - CLOSE it"
Ruling: RR-1178 "I like the view the interactive report button text."
Ruling: RR-1185 "(3) View Interactive buttons - Need the brand colour"
Ruling: RR-1185 "smallest phone 360 x 667"
Ruling: RR-1185 "tablets a centred phone column"
Ruling: RR-1185 "large text follows the phone's setting with no cap on the main figures"
Ruling: RR-1191 "(4) Interactive View - should be the same colour as all the other buttons in the small  pages and the add details button colour"
Ruling: RR-1182 "You need a review function involved here"
Ruling: RR-1188 "Ensure you follow protocol McLane and avoid all teh issues you have had closing."
Ruling: RR-0937 "The total cost of the house + Garden suite does not have a home yet on the report."
Ruling: RR-0661 "A1 yes A2 yes"
Ruling: RR-0661 "3. Not available yet for now"
Ruling: RR-0656 "1. yes 2. yes 3. yes"
Ruling: RR-0762 "D2 yes (Not yet available on Options 4 to 8)"
Ruling: RR-0542 "1. Use the detached2 a yes 2b yes 1 approved"
Ruling: RR-0730 "Move over the built - just a brief hold. yes to all."
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json ""mock_text": "Total build cost""
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json ""mock_text": "Max build size""
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json ""mock_text": "Not yet evaluated""
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json ""mock_text": "View interactive report""
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json "his example 8 ('Not yet evaluated' over 'Not yet available' / 'not yet estimated')"
Mock: ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/label-decisions.json "UNSURE: may belong to decided example 8"

Database: adds no table, the work changes two seed text files, generated copies, goldens, tests and spec notes, with no migration and no stored row.
Ids claimed: MF-139

Readers of the Files line that the work does not change:
- scripts/analysis/gates/rule-map.mjs: not changed, it names the Spec 136 path for the shared handbook write and check shell; this card runs the generator and edits neither script.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it checks queue rows and Spec 135 FE rows by form; the notes keep each row's six cells and add no row.
- scripts/analysis/report-schema.mjs: not changed, the writer is run with --write and --check at C2; its code is not edited by this card.
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it reads only states.lifecycle of the presentation, which this card does not touch; its --check passes with no write.
- scripts/surfaces/generate-surface-handbook.mjs: not changed, the handbook writer is run with --write and --check at C2; the two notes meet its parse rules.
- scripts/surfaces/report-page-capture.ts: not changed, the writer of the page goldens, props views, checked members and landing sample is run, not edited.
- scripts/violations/generate-surface-registry.mjs: not changed, it prints the Spec 126 path as text in its SPEC LINK lines and reads none of the notes.
- src/app/admin/report-preview/goldens.ts: not changed, it imports the report and page goldens by path; their content moves by the capture writers and the path list is unchanged.
- src/components/report/ReportView.tsx: not changed, it renders the open link text from content, so the new words reach it with no code change.
- src/components/surfaces/web/StaticBinding.tsx: not changed, it reads only the citywide line keys of states.checked, which this card does not touch.
- src/lib/parcels/lot-size-entry.ts: not changed, it reads the sheet texts of the presentation page by key; this card rewords no sheet text.
- src/lib/placements/contract.ts: not changed, it reads only the ad placements of the presentation; this card adds no ad section or placement.
- src/lib/placements/preview.ts: not changed, it imports two report goldens for the ad preview; their content moves by the capture writer and its code is unchanged.
- src/lib/report-projection/project.ts: not changed, it reads the status texts, hidden states and the neighbours and footer page texts, none of the six texts.
- src/lib/surfaces/maxbld-landing.ts: not changed, it serves the landing sample by path; the sample's two tile labels move by the capture writer.
- src/lib/surfaces/report/data.ts: not changed, it loads the declaration and presentation by path; their content changes are pinned by the page tests on the Files line.
- mobile/__tests__/: not changed, except the three phone tests the Files line names and reportScreens.golden.test.ts run as the props writer; the other phone tests and fixtures read content, goldens and props by path or key and type none of the six texts.
- src/tests/surfaces/: not changed, except the four tests the Files line names; the other tests under it read the table, texts, goldens, register or handbook by path or key, type none of the six texts, and any red is a STOP under trap 7.
- src/tests/backlog/: not changed, the board-tool tests name these paths as fixture strings for path and table rules; no path is added, moved or removed.
- src/tests/db/: not changed, live-database tests run under test:db, and the card adds no query, table or stored row.
- src/tests/mctest/: not changed, the test-catalogue sweep reads the page props golden by path and form, both unchanged.
- src/tests/fixtures/surfaces/: not changed, except its report/ folder which the Files line names; the other surfaces' goldens hold none of the six texts and are not rewritten.
- src/tests/fixtures/layer3/: not changed, the engine fixtures are fixed inputs of other tests and hold no report text.
- src/tests/fixtures/cost/: not changed, the cost fixtures are fixed inputs of the cost tests and hold no report text.
- src/tests/fixtures/mcbylaws-gate/: not changed, the gate fixtures are fixed inputs of the gate tests and hold no report text.
- src/tests/admin-placements-seed.logic.test.ts: not changed, it reads only the ad placements of the presentation, which this card does not touch.
- src/tests/admin-report-preview-live.logic.test.ts: not changed, it drives the live preview by key (task-132's C-4 compares stored Option 4 values by key) and its "Not yet evaluated" is the status reason sentence, which this card does not change.
- src/tests/hooks-composition.infra.test.ts: not changed, it pins which tests the hooks run for named paths; this card adds no hook or pin-test row.
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it checks McFrontend queue rows and Spec 135 rows by form; the notes keep the row form and the queue row is the orchestrator's.
- src/tests/mcbylaws-gate.logic.test.ts: not changed, it reads the register through the gate parser; the notes add no row, lock path or OWED marker.
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, it checks queue ids against the ledger; MF-139 is claimed there and its row is the orchestrator's.
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads the cost fields of the declaration, and this card adds or moves no field.
- src/tests/parcels-lookup-page.logic.test.ts: not changed, it compares the route with the page_v21 props and gallery goldens, which the writers regenerate at C2.
- src/tests/placements-preview.logic.test.ts: not changed, it compares the ad preview keys with the ad_slot_present golden, which the capture regenerates.
- src/tests/report-lot-size-rule.logic.test.ts: not changed, it reads the lot-size sheet texts, the status text and the null dash of the presentation by key, none of the six texts.
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, it checks the expires_at floor of the page goldens; the capture keeps the far-future value.
- src/tests/report-roof-pair.logic.test.ts: not changed, it reads the pending available text and the null dash by key from report-presentation.json (:188, :251, :300-304), so the new words reach it and it stays green.
- src/tests/report-schema.logic.test.ts: not changed, it runs the seed and schema writers with --check, which pass after the C2 regenerations.
- src/tests/spec-notes-1b.logic.test.ts: not changed, it pins earlier dated notes of Spec 126, Spec 135 and the queue by their markers; this card adds notes and edits none.

UNVERIFIED (in plan)
- The size figures: spec, seed, md, sample and handbook are computed from line lengths at 137ac4955 with the notes as written; tests (about 45,900) and records (about 18,600) are estimates. The measured stop of section 5 settles it.
- The fit of "Total build cost" at 360 and 375 px, above all in Option 4's three-tile row: estimated from system font widths, not drawn. Acceptance 10 is the device look.
- That generate-surface-handbook --check passes with N4 before the reading and moves only the two counts: read from the code (:43, :75, :88-101) and the B-T11 lock (handbook-rule-map.logic.test.ts:238), not run.
- That seed --write moves only the six presentation lines and the decl hash; that report-schema --write changes exactly the 16 rows; that report-page-capture moves exactly the 11 props goldens' view or checked members: read from the writers and grep, not run.
- That queryByText with a pattern and the planted twins behave as written in the phone test runner: not run.
- The red-step failure list of C1: predicted from the pins, not run.
- That no running lane changes these files at launch: checked at 137ac4955 only.

Change list v1 -> v2
- Head and fold: 0e00e9d3c becomes 137ac4955. task-132 folded (d7515a82f, 3805d3c56); board test fix 758aa110e; O1 to O8 re-measured in section 0. Every line moved:
  - page-text :6->:8, :8->:10, :139->:145, :143->:149, :172->:178;
  - presentation :286->:288, :288->:290, :419->:425, :423->:429, :452->:458;
  - md rows (24 becomes 16); landing sample lines; owed texts :266/:272/:278 -> :232/:238/:244;
  - report-page.logic :393->:411, :532->:609, :879->:957, :887->:965, :938->:1016, :943->:1021, :1349->:1427, :1358->:1436, :1360->:1438, :1366-1369->:1444-1447, :1371->:1449, end :1687->:1775;
  - ui :104->:107, :343->:348, :362->:367;
  - shell :65->:68, :68->:71, :69->:72, :87->:92, :92->:97, :95->:100, :100->:105;
  - phone :416->:418, :428->:430, :449->:451, :452->:454, :455->:457, fit insert :445->:447;
  - reportPage.ts :174->:176, :180->:182, :223->:225, :226->:228; ReportBinding :954->:971; ReportPage.tsx :138->:140; report-page-capture :227->:228; golden count pin :388->:406;
  - counts 49/32 -> 40/59; md 24 -> 16; prereg -> MF-119; N6 after task-132's item 20 note; tile.unit.label is now "Av. size per unit".
- task-132 fold, new: the Option 4 three-tile row (section 7); report-roof-pair as a reader (by key); no test names task-552 as an open card.
- New rulings: RR-1198 (all three texts, superseded rulings named, dash places in 2a), RR-1194 (size and go), RR-1199 (size stop ruled by a grounder), RR-1200 (button look owed; follow fully owed; change P1).
- Folded round-1 CONFIRMED findings, by id:
  - mobile-90#1 and plan-protocol#2: section 9 owed row (i).
  - mobile-98#1: section 5, no push C1 to C2.
  - mobile-98#4 and plan-protocol#1: section 7 tablet and section 9 owed row (ii).
  - mobile-98#5: section 5, phone typecheck at C1 and C2.
  - mobile-98#6: N1 and N2 carry the full hash.
  - plan-protocol#4: section 5 C0 names the eight test files.
  - plan-engineering-eng-all#1: section 1 boundary line.
  - plan-engineering-eng-all#2: spec notes and Spec 136 moved into C2; C3 removed.
  - plan-engineering-eng-all#3: section 5, pre-C1 checklist and sibling list.
  - plan-error-paths#1: section 2, idempotent append and one-marker check.
  - plan-ux#1: acceptance 10 look item; section 7.
  - integration#1: section 5, card plus one CLI note in each code commit; trap 11 reworded.
  - integration#2: section 7 and acceptance 4 re-measured at the fold head.
  - integration#3: counts and part list re-measured (Description).
  - integration#4: section 5 C2 reason corrected; pin-route pre-runs added.
  - integration#5: section 9 owed row (iv) and history list.
  - integration#6: section 6 and acceptance 6 tsconfig form.
  - integration#7: N4 sentence and section 9 owed row (v).
  - integration#8: section 0 and trap 4 rewritten.
  - reality-check#1: answered by RR-1198 (N1, N3, N4); acceptance 10 asks no mapping.
  - reality-check#2: acceptance 10 cost tile look (the badge and rate are gone at the fold head).
  - reality-check#3: section 7 wording ("not measured").
  - reality-check#4: Description list (only the sheet error line is never drawn; roof_none parts under their flags).
  - reality-check#5: section 2 unchanged keys.
  - reality-check#6: c1-red header.
  - reality-check#7: section 5 "would exceed 200,000".
  - reality-check#8: section 8.
  - regression#1: supersession lists in N1, N3, N4.
  - regression#2: 4.1(b), 4.1(c), 4.2, 4.4 pending members.
  - regression#3: N1 Final note; N4 and section 9 RR-0937 line.
  - regression#4: N3 names FE-44 and FE-67.
  - regression#5: N4 sentence.
  - regression#6: 4.6 to 4.8 patterns, kind pins and twins.
  - regression#7: N3 RR-1023 clause; carried in section 9.
  - regression#8: RR-1194 cited (sections 0 and 8); task-553 named in section 9.
- REJECTED, not folded: plan-compliance-inc-1#1, mobile-90#2, mobile-90#3, mobile-98#2, mobile-98#3, ms-1#1, ms-1#2, ms-1#3, ms-1#4, plan-protocol#3, plan-ux#2, plan-ux#3. Their stale facts were rewritten only where a confirmed finding carried them: regression#8 for the size, integration#8 for the head.

Plan review round 1: 37 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-552/GROUNDER-PLAN.md; triage docs/reports/reviews/task-552/TRIAGE-PLAN.md
plan-compliance-mobile-98#4 MED folded (ii) The RR-1185 tab
plan-compliance-plan-protocol#1 MED folded The tablet rule of R
plan-engineering-eng-all#1 MED folded Boundary (eng#1; doc
plan-engineering-eng-all#2 MED folded C2 texts and records
integration#1 HIGH folded The task file carrie
integration#2 MED folded Re-measured from mob
reality-check#1 MED folded RR-1198 names task-5
regression#1 MED folded RR-0661 Q3, RR-0656
regression#2 MED folded The role-by-option p
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-19 taken on the board at lane launch (lane mcphone552, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone552, branch wf2/mcphone552), RR-0240

2026-12-19 session 1 (lane mcphone552): launched on plan PLAN-552-v2; commit 0 registers prereg-MF-139-1 (round 279, claimed in ~/Buildo-scratch/ids/round-279 by the orchestrator) and the panel record MF-139.json, with the launch review context docs/reports/reviews/task-552/context-r2.md; no surface path moves; no database touched.

2026-12-19 C1 (lane mcphone552): the phone tests of plan 4.6 to 4.8 committed red (the cost tile pair and the four fit cases red on the old texts; the re-pointed negative pins and the tracked pattern pins green both ways with planted twins); the web edits of 4.1 to 4.5 proven red by a refused commit attempt on the HEAD texts and held unstaged until C2; evidence docs/reports/red-evidence/MF-139/c1-red.txt.

2026-12-19 C2 (lane mcphone552): the six texts (page-text.json and checked-text.json, one dated note each), every regenerated file in the Spec 137 order with each writer's --check passing, the Spec 135 FE-06 and FE-39 notes, the Spec 126 11a.7 and 11b.7 notes, Spec 136 regenerated (fe.06 +5, fe.39 +7), the web test edits; the whole phone run passes (85 suites, 1543 tests); the C1 fit helper's children form corrected (test only); evidence docs/reports/red-evidence/MF-139/c2-green.txt.

2026-12-19 review inputs (lane mcphone552): STATION PASS on ef846c88f (C2, the last work commit); the three is-it-current checks clean (emit-mobile-surfaces, surface registry, rule-lists page); the single-form review diff (check-lane-close.mjs --review-diff task-552 at ef846c88f, 191,587 characters, within the 200,000 of RR-1194) saved as docs/reports/lanes/2026-12-19/mcphone552/in-out-single.txt beside the TASK file.

2026-12-19 output review round 1 (lane mcphone552): the separate reviewer's file (Sonnet-Review-552, single form, Reviewed 754bdf01e) saved unedited by save-report as docs/reports/lanes/2026-12-19/mcphone552/GROUNDER.md: 1 CONFIRMED (review#1 LOW, test only), 2 dropped after verifying, 0 CONFLICT; committed before any fix.

2026-12-19 output review round 1 fix (lane mcphone552): review#1 (LOW, test only) fixed by planted twins in the task-552 fit describe of mobile/__tests__/reportPage.behaviour.test.tsx (whole() throws on a Text with maxFontSizeMultiplier 1.2 and on one with allowFontScaling false); run 95 passed, and two mutation runs (one lock line removed each, restored, never committed) show each twin fails; evidence docs/reports/red-evidence/MF-139/fix-twins.txt. No non-test path changes.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-552 (MF-139), lane mcphone552, the operator's chosen wording on the report, the loading screen and the landing sample, built on PLAN-552-v2. Commits: C0 59350d08b (prereg-MF-139-1, round 279, and the panel record); C1 8c1f799f7 (phone tests red by a run: 5 failed of 124; web edits red by a refused attempt: 15 failed of 399; c1-red.txt); C2 ef846c88f (tile.size.label Max build size, tile.cost.label Total build cost, pending.available, pending.estimated and summary.not_evaluated Not yet evaluated, checked.open View interactive report; every writer in the Spec 137 order with each --check passing; Spec 135 and Spec 126 dated notes; Spec 136 regenerated, only the fe.06 and fe.39 counts; hook: four web files 399 passed, pin tests 81 passed; phone 85 suites 1543 passed; STATION PASS); review inputs 754bdf01e (in-out-single.txt, 191,587 characters, within RR-1194); grounder 113de303f; fix 61eeb68fb (review#1, planted twins, test only; STATION PASS). Acceptance 10 (the operator's look at 360 and 375 px, large text, Option 4's three-tile row, the waiting phrase and the button) stays open at BUILT.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-19/mcphone552/GROUNDER.md; triage docs/reports/lanes/2026-12-19/mcphone552/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
