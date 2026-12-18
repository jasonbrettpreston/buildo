---
id: TASK-552
title: >-
  McApp card: the report, the loading screen and the landing sample show the
  operator's chosen wording for the two tile labels, the three Not yet evaluated
  texts and View interactive report (regular path, RR-1181, RR-1192, RR-1018)
status: LATER
assignee: []
created_date: '2026-12-18T18:59:00Z'
updated_date: '2026-12-18T18:59:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 223210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the light path refused six of the wordings the operator chose (task-551 "Not in scope"). He agreed one new regular-path card carries them. Rulings, verbatim (log ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-1181 (:6408): "I like the Mock wording for the examples above... let's build the generator now becayse V18 isn't going to change many of the labels.. ensure you are using the schema.  outside the buttons - all teh databse fields should be the same. We didnt add new functionality"
- RR-1192 (:6463): "1 yes 2 yes 3 yes". It answers the questions at :6462. Item 1 reads: "1. A second small card for the six wordings the light path refused ("Max build size", "Total build cost", the three "Not yet evaluated" texts, "View interactive report")? Recommended: yes, which keeps task-132 smaller." Item 3 moves the Options 1 and 2 wording rows off task-132 to a later card. The question names no keys. The three "Not yet evaluated" texts are pending.available, pending.estimated and summary.not_evaluated (task-551 "Not in scope").
- RR-1018 (:5411), for summary.not_evaluated only: "When you say not in this card you ned to find an existing card and add - but yes to all - im unclear what a badge card is and where it is on the mock report.  please explain". The table he accepted held task-532 plan section H item 10 (task-532 card :384): "The empty-size word: the report says "Not yet estimated" while B5 and the tracked list say "Not yet evaluated". Default (until the operator answers): change the report word in a later page-table card." The log holds only his "yes to all"; the item text is the card's.
- RR-1178 (:6393), for the button text: "I like the view the interactive report button text."
- RR-1185 (:6428), two pieces. "(3) View Interactive buttons - Need the brand colour" (the colour is not on this card). Also "yes to all [pasted: question 3, the five responsive decisions table: smallest phone 360 x 667 and shorter scrolls; portrait lock; tablets a centred phone column; touch targets 48 with a 48 hit area and tap alternative on the panel handle; large text follows the phone's setting with no cap on the main figures]" (the widths and the text rule the fit check uses).
- RR-1191 (:6458), one piece: "(4) Interactive View - should be the same colour as all the other buttons in the small  pages and the add details button colour" (colour; not on this card).
- RR-1188 (:6443): "Let's run New Card A and Task 132 - ensure they are updated with the report if that is revelent. Ensure you follow protocol McLane and avoid all teh issues you have had closing."
- RR-1189 (:6448): "Darft A card should follow the light path and 132 the updated process.  What do yo mean by the generators home? We need this for tha doption"
- RR-1190 (:6453): "that's fine. Let's do it. Hopefully TASK 132 will be much faster than previous tasks"
- RR-1182 (:6413), the review function: the reviewed input is the frozen generator output ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json (sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631; 20 keys).

Five of the six keys are in the frozen file: tile.size.label, tile.cost.label, pending.available, pending.estimated and checked.open. summary.not_evaluated is not. The generator lists it as UNSURE with ruling "none" (labels/label-decisions.json:151-158). Its new text rests on RR-1018 (task-532 item 10) and RR-1192 item 1.

Why regular, not light: WORDS_KEY (rule-lists.mjs:436, :493) refuses pending and not_evaluated keys; checked-text.json is off light.allow; the tile labels move docs/reference/maxbld-report-v2-schema.md; Spec 135 records are owed.

Superseded in words by these later rulings (the cases they name are kept):
- RR-0661 A2 (:3376) "Not yet available".
- RR-0762 D2 (:3968) "Not yet available" on Options 4 to 8, in its words only.
- The MF-83 sign-off "Not yet estimated" (page-text.json $comment, note 2026-11-14).
- Q-G4 a "not yet estimated" (page-text.json $comment).
- The FE-39 cost form label "Cost to Build" (note 2026-12-09, RR-0964).
- MF-62 "View report" (checked-text.json $comment, operator 2026-11-11; Spec 126 :881).

What the operator will see change:
- Phone report:
  - The size tile reads "Max build size" (was "Max Build Size").
  - The cost tile reads "Total build cost" then "(estimate)" (was "Cost to Build").
  - Every waiting part now reads "Not yet evaluated". It used to read "not yet estimated" (49 parts, Options 1 to 3) or "Not yet available" (32 parts). The 49 parts are:
    - the cost badge, rate line, sub line, cost sheet rows, notes and version line;
    - the size sheet rows and Option 3's count, sub and sheet heading lines;
    - "Can you build bigger?" on Options 1 to 3;
    - the "How?" steps on Options 1 and 2;
    - the Add lot size sheet's error line.
  - The 32 parts are:
    - every cost tile value;
    - the size badge and value of Options 5 to 8;
    - "Can you build bigger?" on Options 4 to 8;
    - the neighbours answer on all eight options;
    - the B9.16 row on Options 1 and 2;
    - Backs onto a laneway.
  - A not-evaluated option in the summary reads "Not yet evaluated" (was "Not yet estimated").
  - After the loading story, the button reads "View interactive report" (was "View report").
- Web report, admin preview and PDF: the same page words. The web loading view's link reads "View interactive report". The PDF has no loading button.
- Loading animation: its own words already read "Not yet evaluated". Only the button under it changes.
- Tracked Lots: no change.
- Landing sample: the eight sample tiles read "Max build size" and "Total build cost". It has no waiting words, and its loading link is not drawn (globals.css:216).

What today (file:line, current text):
- scripts/surfaces/_schema/report-v2-seed/page-text.json: :6 tile.size.label "Max Build Size"; :8 tile.cost.label "Cost to Build"; :139 pending.estimated "not yet estimated"; :143 summary.not_evaluated "Not yet estimated"; :172 pending.available "Not yet available"; :2 the $comment (10,650 characters, 18 dated notes).
- scripts/surfaces/_schema/report-v2-seed/checked-text.json: :52 open "View report"; :2 the $comment (2,805 characters).
- scripts/surfaces/_schema/report-presentation.json (generated): :142 states.checked.open, :286, :288, :419, :423, :452.
- Page-table use (report-page.json, counted): pending estimated on 49 parts (o1 to o3); pending available on 32 parts (cost.value o1 to o8, nbr.answer o1 to o8, bigger.answer o4 to o8, size.badge and size.value o5 to o8, size.row.value B9.16 o1 and o2, lot row F8). summary.not_evaluated is the "ne" of the eight summary items (:649 to :859).
- Readers of checked.open: mobile/src/components/surfaces/ReportBinding.tsx:953-954 (derived checked.open.text), src/components/report/ReportView.tsx:89, and the content check src/lib/surfaces/report/core.ts:213. No code change.
- docs/reference/maxbld-report-v2-schema.md (generated by scripts/analysis/report-schema.mjs; the gap table prints the label text, :636 and :646):
  - 9 rows with "Max Build Size": :89, :136, :137, :145, :146, :151, :152, :160, :161.
  - 15 rows with "Cost to Build": :49-51, :69-71, :90-93, :122, :138, :147, :153, :162.
  - :141, :142 and :143 ("House Max Build Size", "Garden suite Max Build Size", "Garden suite Cost to Build") come from report-page.json owed texts (:266, :272, :278) and do not move.
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: "Max Build Size" at :1556, :3352, :5067, :6007, :6990, :7655, :8320, :8841; "Cost to Build" at :1601, :3403, :5111, :6052, :7035, :7700, :8365, :8885.
- Goldens: the 72 report goldens move by fingerprint (FP_FILES, report-checks.mjs:22-28); loading_checked and loading_checked_gated also hold "View report" (:220 and :214). The 36 page goldens hold the tile labels and waiting words. 11 props goldens move. The six page_* props goldens hold the texts in `view`. The five checked props goldens (checking, error_lines, holding, miss_lines, ready) hold "View report" at :106 of their `checked` member, which report-page-capture.ts :227-231 rewrites. The three lifecycle props goldens (loading, miss, error) hold no text.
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
5. summary.not_evaluated: "Not yet evaluated" (RR-1018, RR-1192; not in the frozen file).
6. checked-text.json open: "View interactive report".
7. One dated note appended to the $comment of page-text.json and one to that of checked-text.json. Each names RR-1181, RR-1192 and MF-139, and keeps each prior text. The page-text note adds RR-1018 for summary.not_evaluated. The checked-text note adds RR-1178 for open. No key is added, removed or split. The three pending keys stay three keys. No {token} changes. No code file changes.
8. Spec 135 FE-06: one dated note (prior text kept) at the end of its Status cell. It says:
   - the pending texts available and estimated, and summary.not_evaluated, all read "Not yet evaluated" (priors "Not yet available", "not yet estimated", "Not yet estimated");
   - the keys and the cases they cover are unchanged, so the words no longer tell the cases apart;
   - the same old words stand as history in the FE-41 note of 2026-12-01 and the FE-42 note of 2026-12-09 (5), kept as written.
9. Spec 135 FE-39: one dated note inserted before the 2026-12-09 Current reading, in the form of the 2026-12-09 cost-form note. It says:
   - the cost form label reads "Total build cost" (prior "Cost to Build");
   - open item (c) is settled: the two words are now one, "Not yet evaluated" (RR-1181);
   - the 2026-12-01 note and the Current reading sentence on "Not yet available" are superseded, prior text kept; the reading stays last, as written, until a later card restates it;
   - the suite-box words ("House: Cost to Build" and the like) are not changed by this card; task-135 owns them.
10. Spec 126: one dated note in 11a.7 after :889 (`open` reads "View interactive report", prior "View report"). One dated note in 11b.7 after item 19 (:1243): the empty case's answer reads "Not yet evaluated"; the rule is unchanged.
11. Regenerate in this order (Spec 137:211):
    - node scripts/surfaces/_schema/seed-report-v2.mjs --write (presentation, decl)
    - node scripts/analysis/report-schema.mjs --write (only the 24 gap rows of the docs/reference md)
    - npx tsx scripts/surfaces/report-capture.ts
    - npx tsx scripts/surfaces/report-page-capture.ts (the 36 page goldens, the views of the six page props goldens, the checked member of the five checked props goldens, web_landing.sample.json)
    - the phone report golden test with REPORT_PROPS_WRITE=1 (mobile/__tests__/reportScreens.golden.test.ts:31-37)
    - node scripts/surfaces/generate-surface-handbook.mjs --write (Spec 136)
    - Then each writer with --check, plus tracked-golden-capture.ts --check and emit-mobile-surfaces.mjs --check. These must pass with no write, because no content.json changes.
12. Tests are edited first and made red where they can be: see the Acceptance criteria.

Not in scope (each with where it goes):
- Option 3's name (option.o3.title, build.option.houseplex_4.title, tracked.option_name_o3): task-132 (RR-1192 item 1).
- The Options 1 and 2 wording rows (the floor-area note, the "Building bigger" title, the "How?" steps): a later card (RR-1192 item 3); none exists at this head.
- The View interactive report button colour (mobile/src/constants/reportPage.ts:109 still draws report-amber): RR-1185 (3) is restated by RR-1191 (4). The adoption plan's loader and closing cards hold it; none exists at this head. The orchestrator places it.
- The suite-box cost labels (FE-39), and the owed texts in report-page.json :266, :272, :278 with their md rows :141-143: task-135, which builds the suite boxes.
- Words outside the six:
  - pending.classified "not yet classified";
  - bylaw.value.not_evaluated, build.not_evaluated and tracked.not_evaluated (already "Not yet evaluated");
  - tile.cost.sub; tile.unit.label; row.max_build_size; the loader's "Max Build:" texts;
  - scripts/seeds/bylaw/building-types.json:195 (label "Max Build Size" of another field).
- No structural change: no page-table key, layout, colour or code file. The prose in report-page.json "why" texts and in seed-report-v2.mjs:501 (decl :2067, md field notes) that says "Not yet available" is owner prose, kept.
- History left as written: the Spec notes (126:1088, :1190; 117:292, :315; 100:138, :142, :157, :196, :198; 99:579; 135 FE-41 and FE-42) and the code comments that name the old words (ReportView.tsx:61-62, globals.css:154-155, :216, core.ts:14, mobile/src/lib/buildFrame.ts:60, maxbld-landing.ts:18).
- Old texts in files off the list that stay green:
  - report-failure.logic.test.ts:34 and useParcelLookup.test.ts:143 (own objects);
  - buildFrame.logic.test.ts:117-118 (own strings);
  - reportPage.behaviour.test.tsx:462 (the size-sheet row "Max build size");
  - report-generator-fields.logic.test.ts and handbook-rule-map.logic.test.ts (drift checks);
  - tests/e2e/scenarios.json:899 (prose).

Size: about 167,000 characters of review diff (goldens and props exempt). Estimated by simulating each file's diff with the repo's DIFF_ARGS (the same method reproduced task-551's 65,701 exactly):
- Spec 135: about 62,000 (FE-39 is one 12,471-character line and FE-06 one 2,470-character line; both are rewritten whole, with long neighbouring rows as context).
- page-text.json: about 25,000 (the $comment line is rewritten whole).
- docs/reference md: about 18,000.
- tests: about 22,000.
- records (prereg, panel, red evidence): about 14,000.
- checked-text.json: about 7,000.
- Spec 126: about 7,000.
- landing sample: about 4,500.
- Spec 136: about 4,400.
- presentation and decl: about 3,500.
This is over the default of about 80,000 per part, two parts at most (Spec 137:209). A size ruling is asked of the operator before launch, and plan-prep runs with --max-chars N --ruling RR-NNNN.

Ids: MF-139 (next free, .cursor/MCFRONTEND-QUEUE.md:5; no ledger folder yet; the orchestrator claims it by mkdir before plan-prep). The plan carries the line "Ids claimed: MF-139". One queue row (the orchestrator's board commit at launch). One pre-registration (prereg-MF-139-1.json) and one panel record (the lane's records commit). No FE id, no MB id, no migration.

Files: backlog/tasks/task-552 - McApp-card-the-report-the-loading-screen-and-the-landing-sample-show-the-operators-chosen-wording-for-the-two-tile-labels-the-three-Not-yet-evaluated-texts-and-View-interactive-report-regular-path-RR-1181-RR-1192-RR-1018.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-139-1.json, docs/reports/panels/MF-139.json, docs/reports/red-evidence/MF-139/, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/checked-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-checked.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/gallery.admin.json, src/tests/fixtures/report-page/gallery.mobile.json, src/tests/fixtures/report-page/gallery.pdf.json, src/tests/fixtures/report-page/gallery.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_gallery.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A key-to-text table is added to src/tests/surfaces/report-page.logic.test.ts. It pins five keys of report-presentation.json `page` (tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated) and states.checked.open to the six new texts. It also pins that page.pending_texts still holds the three keys estimated, classified and available. It is red on the old texts first, with the output saved under docs/reports/red-evidence/MF-139/. Then it is green.
- [ ] #2 These pins are edited first, are red on the old texts, and go green. The edited pins are: report-page.logic.test.ts :393 (the pending text set becomes ["Not yet evaluated", "not yet classified"]; today three texts), :532 ("Not yet estimated"), :887, :1349 and :1358 ("Not yet available"), :943 (["Cost to Build", "(estimate)"] becomes ["Total build cost", "(estimate)"]). report-page.logic.test.ts :1366-1369: Options 1 to 8 now all read "Not yet evaluated" on Can you build bigger?. The difference stays pinned by each part's `pending` member: estimated on o1 to o3, available on o4 to o8. report-page.logic.test.ts titles that state old words (:879, :938, :1366) are re-worded in the same edit. report-page.ui.test.tsx :104 (the list of allowed pending texts becomes ["Not yet evaluated", "not yet classified"]). report-shell-fields.logic.test.ts :69 and :92 ("Not yet available"; titles :65, :68, :87, :95, :100 re-worded). report-checked.logic.test.ts :79, :209 (the RULED text the FE-35 lock compares), :392 and :454 ("View report"). mobile/__tests__/reportPage.behaviour.test.tsx :449 comment, :452 title and :455 ("Cost to Build").
- [ ] #3 These pins are green before and after, so there is no red step. They are re-pointed so the lock keeps its force, because the old text no longer exists anywhere: reportPage.behaviour.test.tsx :416 and :428: the two negative pins point at "Not yet evaluated". report-page.ui.test.tsx :343: the pattern /^(Not yet available|—|-)?$/ becomes /^(Not yet evaluated|—|-)?$/. trackedPage.behaviour.test.tsx :69 and :89: queryByText also refuses 'View interactive report'. trackedScreens.golden.test.ts :207: the pattern also refuses "View interactive report".
- [ ] #4 Fit, at 360 px and 375 px (RR-1185; Spec 137 trap 12). Only two strings grow: the cost tile label, from 13 to 16 characters (mobile/src/constants/reportPage.ts:226, tileLabel, 14 px); the button text, from 11 to 23 characters (:110 openText, 16 px, on the :109 button with min-h-[48px] h-auto). The waiting words keep 17 characters. "Max build size" keeps 14. The plan states the layout at 360, 375 and the tablet. The tablet's centred phone column of RR-1185 is not built at this head (no tablet code under mobile/src); this card adds and tests nothing for it. A phone test renders the report and the checked screen in a View of width 360 and of width 375 (precedent reportPage.behaviour.test.tsx :430 and reportChecked.behaviour.test.tsx :79). It pins that the two texts are whole Text nodes with no numberOfLines, no maxFontSizeMultiplier and no allowFontScaling false (RR-1185: no cap on large text). The same test pins that the label Text, the tile and the button carry no class that fixes or clips a size (h-[, max-h-, w-[, truncate, overflow-hidden, line-clamp, whitespace-nowrap), as report-page.ui.test.tsx :360 does. This is a static pin, because the test runner does not lay out. The device look at 360 and 375 stays in item 10.
- [ ] #5 Spec 135 carries the notes of items 8 and 9 and Spec 126 the two notes of item 10. The FE-39 note is before the Current reading, which stays last and unchanged. Spec 136 is regenerated, and only the counts of fe.06 (+4 to +5) and fe.39 (+6 to +7) change. surface-rule-map.json, handbook-rule-map.logic.test.ts and the FE-41 and FE-42 rows are unchanged.
- [ ] #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, generate-surface-handbook, tracked-golden-capture and emit-mobile-surfaces. The props golden test passes without REPORT_PROPS_WRITE. docs/reference/maxbld-report-v2-schema.md changes only in the 24 gap rows (9 size, 15 cost). The other three docs/reference report files are byte-identical.
- [ ] #7 web_landing.sample.json changes only in its 16 tile-label lines and its input hashes. Every illustrative option name is byte for byte as before.
- [ ] #8 Unchanged: the F02 and F17 content files and mobile/src/generated/surfaces/*; the tracked goldens and their copy, report-page.json, report-v2.rulings.json, catalogue-fields.json, surface-rule-map.json; every option title, pending.classified and bylaw.value.not_evaluated; every file off the Files line.
- [ ] #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-139, prereg, panel record with the plan. The plan review and the output review run as for any regular card, within the size ruling of the operator.
- [ ] #10 The operator looks at the phone report, the loading screen and the web report and confirms the wording, or names what differs. If he has not by the close, this item stays open at BUILT, as task-532's item 7 did.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->
