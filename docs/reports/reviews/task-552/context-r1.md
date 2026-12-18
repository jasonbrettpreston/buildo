# Review context for task-552 (no plan id) written 2026-12-18 by backlog-brief.mjs (round 1)

## Task
task-552 McApp card: the report, the loading screen and the landing sample show the operator's chosen wording for the two tile labels, the three Not yet evaluated texts and View interactive report (regular path, RR-1181, RR-1192, RR-1018)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-PHONE, McApp, McFrontend

## Description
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

Files: backlog/tasks/task-552 - McApp-card-the-report-the-loading-screen-and-the-landing-sample-show-the-operators-chosen-wording-for-the-two-tile-labels-the-three-Not-yet-evaluated-texts-and-View-interactive-report-regular-path-RR-1181-RR-1192-RR-1018.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-139-1.json, docs/reports/panels/MF-139.json, docs/reports/red-evidence/MF-139/, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/checked-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-checked.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, src/tests/fixtures/surfaces/report/, src/tests/fixtures/report-page/

## Acceptance criteria
- #1 A key-to-text table is added to src/tests/surfaces/report-page.logic.test.ts. It pins five keys of report-presentation.json `page` (tile.size.label, tile.cost.label, pending.available, pending.estimated, summary.not_evaluated) and states.checked.open to the six new texts. It also pins that page.pending_texts still holds the three keys estimated, classified and available. It is red on the old texts first, with the output saved under docs/reports/red-evidence/MF-139/. Then it is green.
- #2 These pins are edited first, are red on the old texts, and go green. The edited pins are: report-page.logic.test.ts :393 (the pending text set becomes ["Not yet evaluated", "not yet classified"]; today three texts), :532 ("Not yet estimated"), :887, :1349 and :1358 ("Not yet available"), :943 (["Cost to Build", "(estimate)"] becomes ["Total build cost", "(estimate)"]). report-page.logic.test.ts :1366-1369: Options 1 to 8 now all read "Not yet evaluated" on Can you build bigger?. The difference stays pinned by each part's `pending` member: estimated on o1 to o3, available on o4 to o8. report-page.logic.test.ts titles that state old words (:879, :938, :1366) are re-worded in the same edit. report-page.ui.test.tsx :104 (the list of allowed pending texts becomes ["Not yet evaluated", "not yet classified"]). report-shell-fields.logic.test.ts :69 and :92 ("Not yet available"; titles :65, :68, :87, :95, :100 re-worded). report-checked.logic.test.ts :79, :209 (the RULED text the FE-35 lock compares), :392 and :454 ("View report"). mobile/__tests__/reportPage.behaviour.test.tsx :449 comment, :452 title and :455 ("Cost to Build").
- #3 These pins are green before and after, so there is no red step. They are re-pointed so the lock keeps its force, because the old text no longer exists anywhere: reportPage.behaviour.test.tsx :416 and :428: the two negative pins point at "Not yet evaluated". report-page.ui.test.tsx :343: the pattern /^(Not yet available|—|-)?$/ becomes /^(Not yet evaluated|—|-)?$/. trackedPage.behaviour.test.tsx :69 and :89: queryByText also refuses 'View interactive report'. trackedScreens.golden.test.ts :207: the pattern also refuses "View interactive report".
- #4 Fit, at 360 px and 375 px (RR-1185; Spec 137 trap 12). Only two strings grow: the cost tile label, from 13 to 16 characters (mobile/src/constants/reportPage.ts:226, tileLabel, 14 px); the button text, from 11 to 23 characters (:110 openText, 16 px, on the :109 button with min-h-[48px] h-auto). The waiting words keep 17 characters. "Max build size" keeps 14. The plan states the layout at 360, 375 and the tablet. The tablet's centred phone column of RR-1185 is not built at this head (no tablet code under mobile/src); this card adds and tests nothing for it. A phone test renders the report and the checked screen in a View of width 360 and of width 375 (precedent reportPage.behaviour.test.tsx :430 and reportChecked.behaviour.test.tsx :79). It pins that the two texts are whole Text nodes with no numberOfLines, no maxFontSizeMultiplier and no allowFontScaling false (RR-1185: no cap on large text). The same test pins that the label Text, the tile and the button carry no class that fixes or clips a size (h-[, max-h-, w-[, truncate, overflow-hidden, line-clamp, whitespace-nowrap), as report-page.ui.test.tsx :360 does. This is a static pin, because the test runner does not lay out. The device look at 360 and 375 stays in item 10.
- #5 Spec 135 carries the notes of items 8 and 9 and Spec 126 the two notes of item 10. The FE-39 note is before the Current reading, which stays last and unchanged. Spec 136 is regenerated, and only the counts of fe.06 (+4 to +5) and fe.39 (+6 to +7) change. surface-rule-map.json, handbook-rule-map.logic.test.ts and the FE-41 and FE-42 rows are unchanged.
- #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, generate-surface-handbook, tracked-golden-capture and emit-mobile-surfaces. The props golden test passes without REPORT_PROPS_WRITE. docs/reference/maxbld-report-v2-schema.md changes only in the 24 gap rows (9 size, 15 cost). The other three docs/reference report files are byte-identical.
- #7 web_landing.sample.json changes only in its 16 tile-label lines and its input hashes. Every illustrative option name is byte for byte as before.
- #8 Unchanged: the F02 and F17 content files and mobile/src/generated/surfaces/*; the tracked goldens and their copy, report-page.json, report-v2.rulings.json, catalogue-fields.json, surface-rule-map.json; every option title, pending.classified and bylaw.value.not_evaluated; every file off the Files line.
- #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-139, prereg, panel record with the plan. The plan review and the output review run as for any regular card, within the size ruling of the operator.
- #10 The operator looks at the phone report, the loading screen and the web report and confirms the wording, or names what differs. If he has not by the close, this item stays open at BUILT, as task-532's item 7 did.

## Implementation Plan
PLAN-552-v1
task-552 (MF-139, lane mcphone552), regular path. The report, the loading screen and the landing sample show the operator's chosen wording: the size and cost tile labels, the three Not yet evaluated texts (pending.available, pending.estimated, summary.not_evaluated) and View interactive report (checked.open). Two seed files change by words only, each with one dated $comment note; every generated file moves in the same commit as the texts; Spec 135 (FE-06, FE-39), Spec 126 (two notes) and the regenerated Spec 136 carry the records. No key, token, flag, layout, colour or code file changes.

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

0. Head, lanes, ids, order
- Head: 0e00e9d3c (wf2/board). The card was registered at 8c81a3ff5; 8c81a3ff5..0e00e9d3c changes only the task-132 card and docs/reports/reviews/task-132/TRIAGE-PLAN.md. Every cite below was re-read at 0e00e9d3c.
- Trap 4: no live lane changes a file this plan cites. Of the worktree branches ahead of the board, wf2/mcdb496 (1 commit) and the old wf1 branches touch no Files path; task-132's lane (mcreport132) has claimed round-278 and has no worktree yet. Re-checked at launch.
- Ids: MF-139 is claimed for lane mcphone552 (~/Buildo-scratch/ids/MF-139/owner). The prereg round is the next free one, claimed by the orchestrator by mkdir before C0 (round-277 is MF-138's, round-278 is task-132's).
- The queue row MF-139 is the orchestrator's: written on the board at launch and set to BUILT on the board after the fold, in the MF-138 form (03a7c4f17, 5d9c6230a). The lane does not edit .cursor/MCFRONTEND-QUEUE.md.
- Owed before launch, not this plan's to give: the operator's size ruling (section 8) and his launch go (RR-1134 stands; RR-1188 lifted it for Card A and task-132 only).
- Order against task-132: no ruling orders them; they never run side by side. The plan is true in either order except the lines O1 to O8. If task-132 folds first, the plan is refreshed at its fold head before launch (plan-prep refresh, Spec 137 7.7) and each O line is re-read or re-measured there; if this card folds first, they stand as written.
  - O1. Section 0's head line and trap 4's line.
  - O2. Every line cite into the shared files: page-text.json (:2, :6, :8, :139, :143, :172), report-presentation.json (:142, :286, :288, :419, :423, :452), the md rows of section 6, the landing sample lines, Spec 126 (:881, :889, :1243) and the section 4 cites into report-page.logic.test.ts, report-page.ui.test.tsx and report-shell-fields.logic.test.ts. task-132 adds keys, parts, notes and tests in these files, so the numbers can move; the six texts do not.
  - O3. The counts: 49 parts on pending estimated and 32 on pending available (task-132 removes the o1 and o2 cost badge and rate parts and adds o3 and o4 parts), and the md gap rows that print a tile label (24 today: 9 size, 15 cost). Acceptance 6 is checked against the count at the launch head.
  - O4. The size figures of section 8 (the page-text, md and shared test diffs start from task-132's text); they move by a few thousand characters at most.
  - O5. The pin grep of section 4 (trap 7), re-run at the launch head. task-132's plan says no task-132 test types any of the six texts; a new hit is re-pinned with a dated comment.
  - O6. The landing sample's tile-label line count (16 today), if task-132 adds sample tiles that use tile.size.label or tile.cost.label.
  - O7. The newest prereg on the launch tip, from which C0 copies the CoA totals (prereg-MF-138-1.json today; prereg-MF-119-1.json if task-132 folds first).
  - O8. The Spec 126 insertion points (after the last note of 11a.7, after item 19 of 11b.7), if task-132's Spec 126 note lands in either block.
- Not order-dependent: the six old and new texts, the notes' wording and every test's new assertion.

1. Rules quoted first (DoD 1)
- RR-1181 (MORNING-DECISIONS.md:6408): the mock's wording wins for the examples of his table, which listed "Total build cost", "Max build size", "Not yet evaluated" and "View interactive report".
- RR-1192 item 1 (:6461-6463): one regular-path card for the six wordings the light path refused (task-551 "Not in scope" maps the three Not yet evaluated texts to pending.available, pending.estimated, summary.not_evaluated).
- RR-1018 (:5411) with task-532 plan section H item 10 (task-532 card :384): the summary word; the log holds his "yes to all", the item text is the card's.
- RR-1178 (:6393): the button text. RR-1185 (:6428): smallest phone 360 x 667; large text with no cap on the main figures.
- Frozen input (RR-1182): labels-app-changes.json, sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631: tile.cost.label :2002, tile.size.label :3999, pending.available :5735, pending.estimated :13231, checked.open :23512. summary.not_evaluated is UNSURE with ruling "none" (labels/label-decisions.json:151-158).
- Spec 137 7.1 (137_mcqueue.md:209): the Files line once; about 80,000 characters per part, two parts at most; one size ruling per card. :211: the regeneration order.
- Spec 135 notes are M-246 dated notes, prior text kept. The handbook generator refuses a dated note after a Current reading (generate-surface-handbook.mjs:88-90) and counts each "Dated note <date>" of a Status cell (:43, :146).

2. The texts (C2), each byte for byte as the frozen file holds it; all ASCII, no trailing space
- page-text.json :6 tile.size.label "Max Build Size" becomes "Max build size".
- :8 tile.cost.label "Cost to Build" becomes "Total build cost".
- :172 pending.available "Not yet available" becomes "Not yet evaluated".
- :139 pending.estimated "not yet estimated" becomes "Not yet evaluated".
- :143 summary.not_evaluated "Not yet estimated" becomes "Not yet evaluated" (RR-1018, RR-1192 item 1; not in the frozen file).
- checked-text.json :52 open "View report" becomes "View interactive report".
- No key is added, removed or split; the three pending keys stay three keys (report-page.json pending_texts unchanged); no {token} changes; report-page.json, report-v2.rulings.json and catalogue-fields.json do not change.
- page-text.json :2: note N1 appended to the end of the $comment, after one space. checked-text.json :2: note N2 appended the same way. Both are JSON strings, so each inner double quote is written escaped.

3. The dated notes, exact text. Each is dated the day the lane writes it; written today it reads 2026-12-18, and only the date changes on a later day.
N1, page-text.json $comment:
Dated note 2026-12-18 (task-552, MF-139; regular path; prior text kept): the operator's chosen wording, the phone report mock's (RR-1181 "I like the Mock wording for the examples above"; RR-1192 item 1 "1 yes 2 yes 3 yes"), from the frozen generator output labels-app-changes.json (sha256 f8c0767e9e5e9e2a). tile.size.label "Max build size" (prior "Max Build Size"); tile.cost.label "Total build cost" (prior "Cost to Build"); pending.available "Not yet evaluated" (prior "Not yet available", RR-0661 A2); pending.estimated "Not yet evaluated" (prior "not yet estimated", Q-G4 a). summary.not_evaluated "Not yet evaluated" (prior "Not yet estimated", the MF-83 sign-off of 2026-11-14) rests on RR-1018 ("but yes to all", task-532 plan item 10) and RR-1192 item 1; it is not in the frozen file. The three pending keys stay three keys and still tell the cases apart; the words no longer do. No key, token or code changes. checked.open is the note of checked-text.json.
N2, checked-text.json $comment:
Dated note 2026-12-18 (task-552, MF-139; regular path; prior text kept): `open` reads "View interactive report" (prior "View report", the MF-62 follow-up of 2026-11-11 above, kept as written), the operator's chosen button text (RR-1178 "I like the view the interactive report button text."; RR-1181 "I like the Mock wording for the examples above"; RR-1192 item 1 "1 yes 2 yes 3 yes"), from the frozen generator output labels-app-changes.json (sha256 f8c0767e9e5e9e2a). Only the words change; the reduce-motion and screen-reader path is as above, and the claims lock compares the new text. The button colour (RR-1185 (3), RR-1191 (4)) is not this card's.
N3, Spec 135 FE-06 (:28), appended at the end of the Status cell after one space, before the closing bar:
Dated note 2026-12-18 (M-246, prior text kept; FE-06 · McFrontend queue · lane mcphone552, task-552 (MF-139); RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"; RR-1018, operator, verbatim: "but yes to all" (task-532 plan item 10)): the pending texts `available` and `estimated`, and `summary.not_evaluated`, all read "Not yet evaluated" (prior "Not yet available", "not yet estimated" and "Not yet estimated"). The keys and the cases they cover are unchanged, so the words no longer tell the cases apart. The same old words stand as history in the FE-41 note of 2026-12-01 and the FE-42 note of 2026-12-09 (item 5), kept as written.
N4, Spec 135 FE-39 (:61), inserted as <br> plus the note directly before "<br>Dated note 2026-12-09 (M-246, prior text kept; FE-39 · McFrontend queue · lane mcrecords526; RR-0384", so it follows the 2026-12-09 cost-form note, in that note's form, and the Current reading stays last and unchanged:
Dated note 2026-12-18 (M-246, prior text kept; FE-39 · McFrontend queue · lane mcphone552, task-552 (MF-139); RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the cost form label reads "Total build cost", then "(estimate)" (prior "Cost to Build", the 2026-12-09 cost-form note above). Open item (c) of that note is settled: every option shows one pending word, "Not yet evaluated" (RR-1181); the pending keys still tell the cases apart (FE-06, the note of this date). SUPERSEDED, prior text kept: the words of the 2026-12-01 note above that a value with no stored field shows "Not yet available", not "Not yet evaluated"; and the sentence of the 2026-12-09 reading that follows this note on "Not yet available", already superseded by the cost-form note above. That reading stays last and as written until a later card restates it. The suite-box words ("House: Cost to Build", "Garden suite: Cost to Build", "Laneway Suite: Cost to Build") are not changed by this note; task-135, which builds the suite boxes, owns them.
N5, Spec 126 11a.7, inserted after :889 (the last note of 11a.7) as one blank line and the note, before the 11a.8 heading (:891):
> Dated note 2026-12-18 (M-246, prior text kept; MF-139 · McFrontend queue · lane mcphone552, task-552; RR-1178, operator, verbatim: "I like the view the interactive report button text."; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the `checked` object carries `open` "View interactive report" (prior "View report", the MF-62 follow-up note of 2026-11-11 above, kept as written). Only the words change: the reduce-motion and screen-reader path, the web link at the ready time and the timing stand as that note says. The button colour (RR-1185 (3), RR-1191 (4)) is not this note's.
N6, Spec 126 11b.7, inserted after item 19 (:1243) as a ">" line and the note, before the section 12 heading (:1245):
> Dated note 2026-12-18 (M-246, prior text kept, item 19 unchanged; MF-139 · McFrontend queue · lane mcphone552, task-552; RR-1181, operator, verbatim: "I like the Mock wording for the examples above"; RR-1192 item 1, operator, verbatim: "1 yes 2 yes 3 yes"): the pending answer of item 19's empty case now reads "Not yet evaluated" (prior "Not yet available"; the pending text `available`, the Spec 135 FE-06 note of this date). The rule is unchanged: that answer gives no strip, no Most recent and no Swipe.
Form of N3 and N4, checked against the parsers: one "Dated note <date>" each, so Spec 136 moves fe.06 from +4 to +5 and fe.39 from +6 to +7; no " | " (cite-parse.mjs:61 splits cells on it); no "OWED:" and no "OWED ->" (statusOf, cite-parse.mjs:77-90); no backticked .test path (locksOf); no "Current reading:"; N4 does not match the reading frame (generate-surface-handbook.mjs:75-76). surface-rule-map.json holds no counts and does not move. FE-41 and FE-42 are not edited.

4. Tests: each pin old and new (trap 7). Edited first, red where they can be; the phone ones commit red at C1, the web ones are proven red at C1 and commit at C2.
4.1 New key-to-text table (acceptance 1), appended at the end of src/tests/surfaces/report-page.logic.test.ts after the last describe (after :1687, so no earlier cite moves), in the task-551 form of :1412-1432: describe "task-552 the chosen wording: two tile labels, three Not yet evaluated texts and View interactive report (MF-139)".
- It reads report-presentation.json and pins page["tile.size.label"] "Max build size", page["tile.cost.label"] "Total build cost", page["pending.available"] "Not yet evaluated", page["pending.estimated"] "Not yet evaluated", page["summary.not_evaluated"] "Not yet evaluated" and states.checked.open "View interactive report" as one toEqual of six.
- A second case pins Object.keys(table().pending_texts).sort() toEqual ["available", "classified", "estimated"] (green both ways: the keys stay three).
- A comment names RR-1181, RR-1192 item 1, RR-1018 (summary only) and RR-1178 (open). Red on the old texts, green after.
4.2 report-page.logic.test.ts edits (C2; red, then green):
- :393 old toEqual(['Not yet available', 'not yet classified', 'not yet estimated']); new toEqual(['Not yet evaluated', 'not yet classified']), with a comment "task-552 (MF-139): available and estimated both read Not yet evaluated; prior pin: the three texts".
- :532 old toEqual(['Not yet estimated']); new toEqual(['Not yet evaluated']).
- :879 title old "(c) the size-sheet B9.16 row reads Not yet available on both options, ..."; new "(c) the size-sheet B9.16 row reads the pending text available (Not yet evaluated) on both options, ..." (the rest kept).
- :887 old toBe('Not yet available'); new toBe('Not yet evaluated').
- :938 title old "the o1 and o2 tiles read Cost to Build and (estimate)"; new "the o1 and o2 tiles read Total build cost and (estimate)".
- :943 old toEqual(['Cost to Build', '(estimate)']); new toEqual(['Total build cost', '(estimate)']).
- :1349 old toBe('Not yet available'); new toBe('Not yet evaluated').
- :1358 old toEqual(['Not yet available']); new toEqual(['Not yet evaluated']).
- :1366 title old "Can you build bigger? reads Not yet available on Options 4 to 8 (RR-0762 D2) and not yet estimated on Options 1 to 3"; new "Can you build bigger? reads Not yet evaluated on all eight options; the pending key stays estimated on Options 1 to 3 and available on Options 4 to 8 (RR-0762 D2, RR-1181)".
- :1368 old text toEqual(['not yet estimated']) on o1 to o3; new text toEqual(['Not yet evaluated']) plus, from the table, the bigger.answer part's pending member toEqual(['estimated']) on o1 to o3.
- :1369 old text toEqual(['Not yet available']) on o4 to o8; new text toEqual(['Not yet evaluated']) plus the pending member toEqual(['available']) on o4 to o8. The table is read as at :1011 (the sections of table(), parts by role), since the T8 describe has no sec helper.
- Found by grep at this head and re-worded in the same edit (the card names :879, :938, :1366): the titles at :1360 ("so Not yet available shows" becomes "so the pending text available shows") and :1371 ("every Not yet available part" becomes "every pending available part"). Assertions there are unchanged.
4.3 src/tests/surfaces/report-page.ui.test.tsx (C2):
- :104 old for each pending element toContain of ['not yet estimated', 'not yet classified', 'Not yet available']; new ['Not yet evaluated', 'not yet classified']. Red, then green.
- :343 old not.toMatch(/^(Not yet available|—|-)?$/); new not.toMatch(/^(Not yet evaluated|—|-)?$/). Green both ways; re-pointed so the lock keeps its force.
- :362 title "(or Not yet available)" becomes "(or the pending text)", found by grep; the body reads the part text and is unchanged.
4.4 src/tests/surfaces/report-shell-fields.logic.test.ts (C2; red, then green):
- :69 old toBe('Not yet available'); new toBe('Not yet evaluated').
- :92 old toEqual(['Not yet available']); new toEqual(['Not yet evaluated']).
- Titles: :65 'or "Not yet available" with its owner task' becomes 'or a pending text with its owner task'; :68 'reads "Not yet available" (RR-0661 A2)' becomes 'reads "Not yet evaluated" (RR-1181; prior "Not yet available", RR-0661 A2)'; :87 'Options 5 to 8 read "Not yet available"' becomes 'Options 5 to 8 read "Not yet evaluated"'; :95 'every cost tile reads "Not yet available"' becomes 'every cost tile reads the pending text available'; :100 'the laneway row reads "Not yet available"' becomes 'the laneway row reads the pending text available'.
- Kept: :176 plants the key estimated on o5 cost.value and checks the key, not the text, so it stays green and unchanged; the header comments :2, :6, :10 are history.
4.5 src/tests/surfaces/report-checked.logic.test.ts (C2; red, then green):
- :79 old toEqual({ text: 'View report' }); new toEqual({ text: 'View interactive report' }).
- :209 RULED open old 'View report'; new 'View interactive report', with a comment "task-552 (MF-139; RR-1178, RR-1181, RR-1192 item 1); prior ruled text 'View report' (MF-62)". The FE-35 claims lock (:226) compares it; the new text passes every banned family (:179-191) and holds no digit.
- :392 old toBe('View report'); new toBe('View interactive report').
- :454 old toBe('View report'); new toBe('View interactive report').
- Kept: the titles and comments that name the button by its old name (:21, :441, :519, :537) name the control, not a pinned text.
4.6 mobile/__tests__/reportPage.behaviour.test.tsx (C1):
- :449 comment old 'the tiles read "Cost to Build" and "(estimate)"'; new 'the tiles read "Total build cost" and "(estimate)" (task-552, MF-139; prior "Cost to Build")'.
- :452 title old 'the tiles read Cost to Build and (estimate)'; new 'the tiles read Total build cost and (estimate)'.
- :455 old indexOf('Cost to Build') and toEqual(['Cost to Build', '(estimate)']); new indexOf('Total build cost') and toEqual(['Total build cost', '(estimate)']). Red, then green.
- :416 old not.toBe('Not yet available'); new not.toBe('Not yet evaluated'). :428 old not.toContain('Not yet available'); new not.toContain('Not yet evaluated'). Green both ways; re-pointed.
- New fit test (acceptance 4), a describe after :445: "task-552 fit at 360 and 375 px: Total build cost and View interactive report". For each width W of 360 and 375:
  - render a View of width W holding ReportPageHost with view page_v21 (as :431 does); within report-o1-cost-tile the node getByText('Total build cost') is one whole Text node (its children are the one string) whose props hold no numberOfLines, no maxFontSizeMultiplier and no allowFontScaling false; its className and the tile's className match none of /(^|\s)(h-\[|max-h-|w-\[|truncate|overflow-hidden|line-clamp|whitespace-nowrap)/;
  - render a View of width W holding ReportPageHost with view null, lifecycle loading, screen ready and checked from src/tests/fixtures/report-page/props/ready.mobile.json (as reportChecked.behaviour.test.tsx:52 reads it); within report-open the node getByText('View interactive report') passes the same pins, and the button's className matches none of the same classes (min-h-[48px] and h-auto are allowed: the pattern needs a space or start before h-[).
  - Red at C1 (the page_v21 view and the ready golden still hold the old texts), green after C2. A static pin: the phone test runner does not lay out; the device look at 360 and 375 is acceptance 10.
4.7 mobile/__tests__/trackedPage.behaviour.test.tsx (C1; green both ways): :69 old expect(row.queryByText('View report')).toBeNull(); new adds expect(row.queryByText('View interactive report')).toBeNull(). :89 old expect(screen.queryByText('View report')).toBeNull(); new adds the same line for 'View interactive report'.
4.8 mobile/__tests__/trackedScreens.golden.test.ts (C1; green both ways): :207 old /Max CoA build|Largest option|View report/; new /Max CoA build|Largest option|View report|View interactive report/. :204 title gains "or View interactive report".
4.9 Hits of the old texts that stay, each green after the change (grep of src/tests, mobile/__tests__, scripts/tests and tests at this head): report-failure.logic.test.ts:34 and useParcelLookup.test.ts:143 (own objects); buildFrame.logic.test.ts:117-118 (own strings); reportPage.behaviour.test.tsx:462 (the size-sheet row, inside report-o1-size-panel); report-generator-fields.logic.test.ts and handbook-rule-map.logic.test.ts (drift checks); tests/e2e/scenarios.json:899 (prose); and comments or titles only in reportChecked.behaviour.test.tsx (:139, :161-163, :405-408, :429, :459, :467, :543, :557), reportScreen.mount.behaviour.test.tsx:352, reportScreens.golden.test.ts:166-167, buildAnimation.behaviour.test.tsx:200 and :425, web-landing.logic.test.ts:582, web-landing.ui.test.tsx (:11, :118, :236, :241), admin-report-preview-live.logic.test.ts:591, customer-report-compute.logic.test.ts:92, customer-report-read.logic.test.ts:94, coa-neighbours.db.test.ts:163, factories.ts:1004, report-compute-owner-input.logic.test.ts:107 and report-record.infra.test.ts:77. Code reads the texts only through content (core.ts:213 compares checked.open with content; core.ts:956 and :1000 test pending parts by set membership; ReportBinding.tsx:954 draws derived checked.open.text; ReportView.tsx:89), so no code moves. Any other red is a STOP with a dated note.
4.10 Count pins: none moves. The page golden count (36, report-page.logic.test.ts:388), the 72 report goldens and the 11 props goldens keep their numbers; the pending text set goes from three to two once, at C2 (:393).

5. Commits, in order. Messages name task-552 and MF-139 and carry Task: task-552, McFrontend-Task: MF-139 and Operator-Ruling lines; they name the register rows in words, with no FE-n token (FE-39 is OWED, and cite-parse.mjs:31 reads every FE-n of a message) and no M-n, LC-n, R-XX, INV-n or BOOT-1 token (cite-parse.mjs:11), so "M-246" is never written in a message.
- C0 records: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-139-1.json and docs/reports/panels/MF-139.json, alone with the card (its dated note by the backlog CLI) and the G1 context file, before any surface path moves (the McFrontend judgement reads the newest prereg at the parent of each frontend commit). The prereg: rules FE-06, FE-07, FE-18 and FE-35 (all RULED); no by-law moves; every CoA total copied by script from the newest prereg on the tip (O7); expected_tests naming the eight test files of section 4; expected_other_moves naming the generated files of section 6; plan_ref PLAN-552-v1. The panel record carries the plan.
- C1 tests red: the three phone test files of 4.6 to 4.8 and docs/reports/red-evidence/MF-139/c1-red.txt. Before it: the web edits of 4.1 to 4.5 are made and run on the HEAD texts with the web test runner over the four files (the allowed npx run form; never the full suite), and the phone files are run from mobile/ with npx jest __tests__/reportPage.behaviour.test.tsx __tests__/trackedPage.behaviour.test.tsx __tests__/trackedScreens.golden.test.ts --ci. Both outputs go into c1-red.txt with the failing test names (expected: the new table, :393, :532, :887, :943, :1349, :1358, the :1366 case, ui :104, shell :69 and :92, checked :79, the claims case reading :209, :392 and :454; phone :452 and the four fit cases), and the green-both-ways pins listed as passing. The web edits stay unstaged until C2 (no web test is committed red: the pre-commit related run would refuse it).
- C2 texts: the web test edits, page-text.json and checked-text.json with N1 and N2, and every regenerated file of section 6 in that order, in ONE commit, with docs/reports/red-evidence/MF-139/c2-green.txt (the same two runs, green). Then measure the size (section 8) and run the station after this large commit.
- C3 records in the specs: Spec 135 (N3, N4), Spec 126 (N5, N6) and Spec 136 regenerated by node scripts/surfaces/generate-surface-handbook.mjs --write, then --check, in ONE commit (the pre-commit runs the handbook --check, so the register and the handbook land together).
- Then: the station suite on C3 with the worktree clean, its pass committed; the review inputs from C3 (single form) within the size ruling; each round's files saved once with save-report, a second file under the next number; after a round only tests change, and a code or text fix is a new work commit followed by the station again.
- Close: one closing commit after the last inputs, records only (task file status BUILT, round lines, lane report, GROUNDER.md, TRIAGE.md if owed, STATION.pass, REPORT.md, references). Acceptance 10 stays open at BUILT if the operator has not looked by then. The card is not edited on the board while the lane runs.

6. Regeneration (C2), in the card's order (Spec 137:211), each followed by its --check:
- node scripts/surfaces/_schema/seed-report-v2.mjs --write: report-presentation.json (the six lines :142, :286, :288, :419, :423, :452) and report-v2.decl.json (inputs_sha256_16 only, as task-551 moved it); report-v2.rulings.json and catalogue-fields.json unchanged.
- node scripts/analysis/report-schema.mjs --write: docs/reference/maxbld-report-v2-schema.md, the 24 gap rows only (:49-51, :69-71, :89-93, :122, :136-138, :145-147, :151-153, :160-162); :141-143 stay (owed texts of report-page.json :266, :272, :278). The other report files of docs/reference stay byte-identical.
- npx tsx scripts/surfaces/report-capture.ts: the 72 report goldens (fingerprint; loading_checked and loading_checked_gated also carry the open text).
- npx tsx scripts/surfaces/report-page-capture.ts: the 36 page goldens, the view of the six page props goldens, the checked member of the five checked props goldens (report-page-capture.ts:227-231), and web_landing.sample.json (its 16 tile-label lines and its input hashes; every illustrative option name kept).
- the phone report golden test with REPORT_PROPS_WRITE=1 (mobile/__tests__/reportScreens.golden.test.ts:31-37): the props member of the six page props goldens; then the same test without it, which must pass.
- trap 9: the props member of the five checked props goldens is carried over unchanged (report-page-capture.ts:231) and holds no text, only the reference derived checked.open.text (ReportBinding.tsx:954), so it needs no writer; the three lifecycle props goldens (loading, miss, error) hold no text and do not move.
- No write, check only: npx tsx scripts/surfaces/tracked-golden-capture.ts --check and node scripts/surfaces/emit-mobile-surfaces.mjs --check (no content.json changes; emit reads only states.lifecycle of the presentation, emit-mobile-surfaces.mjs:123).
- Then npm --prefix mobile run test:ci, and the web runner over the four web test files and the page and report golden tests.
- C3: node scripts/surfaces/generate-surface-handbook.mjs --write and --check: Spec 136 :50 (+4 to +5) and :149 (+6 to +7) only; :148 (the FE-39 reading) unchanged.

7. Layout (trap 12). Only two strings grow; "Max build size" keeps 14 characters and the waiting words keep 17.
- Phone report, the cost tile label (16 characters, was 13; tileLabel 14 px, mobile/src/constants/reportPage.ts:226). The tile row is flex-row flex-wrap gap 8 inside the column (px 16, max 430, :66), the option card (p 8, :174) and its body (px 12, :180); each tile is flex-1 with padding 16 left and 12 right (:223). Text width per tile: about 112 px at 360, about 120 px at 375, about 147 px at the 430 column cap. Estimated with system font widths, "Total build cost" wraps to two lines at 360 and 375 and fits one line at the cap; "Cost to Build" fitted one. The label has no numberOfLines, so it wraps and is never cut; the tiles of a row stretch to the same height, so the size tile grows with it by one 20 px line.
- Phone checked screen, the button (23 characters, was 11; openText 16 px, :110, on the :109 button with min-h-[48px] h-auto). The end area has padding 20 (:104): 320 px wide at 360, 335 at 375. The text is about 200 px: one line at both widths. Large text follows the phone's setting with no cap (RR-1185); at large sizes the text wraps and the button grows (h-auto). The colour is unchanged (report-amber; RR-1185 (3) and RR-1191 (4) are not this card's).
- Tablet: the report column is capped at 430 px and centred (:66), as today; the cost label fits one line there. The RR-1185 tablet rule (a centred phone column for every screen) is not built at this head and this card adds and tests nothing for it; the checked screen's width on a tablet is as today.
- Web report, admin preview and PDF: the tile is a centred grid (src/components/report/ReportPage.tsx:138); the label wraps inside it at 375 and sits on one line at the wider widths. The web loading link (ReportView.tsx:89, flex min-h-12 px-4) holds the new words on one line at 375. The PDF has no loading link.
- Landing sample: the eight sample tiles read the new labels and wrap as the web tile does; its loading link is not drawn (globals.css:219).

8. Size (trap 1 has no count; this is the review diff). The grounder measured about 167,000. My figures, by file, simulated with the repo's DIFF_ARGS (rule-lists.mjs:40) on the texts and notes of sections 2 and 3, goldens and props exempt (rule-lists.json exempt):
- Spec 135: 59,900 (simulated; FE-39 is one 12,471-character line and FE-06 one of 2,470, each rewritten whole with long rows as context).
- page-text.json: 24,300 (simulated; the 10,657-character $comment line rewritten whole).
- docs/reference md: 17,700 (simulated, the 24 rows).
- tests: about 30,000 (estimated from the edits of section 4; the largest is report-page.logic.test.ts at about 14,000).
- records: about 16,700 (estimated from the MF-138 sizes: prereg 5,768, panel 2,453, red evidence 4,818, plus a green file).
- checked-text.json: 6,700 (simulated). Spec 126: 5,400 (simulated). Landing sample: 4,300 simulated plus about 600 for its input hashes. Spec 136: 4,300 (simulated). Presentation: 2,200 (simulated). Decl: about 600.
- Total about 173,000 (range about 160,000 to 185,000).
- Parts (the tool cuts at file boundaries, in path order): P1 the md, the panel, the red evidence and Spec 126, about 33,000; P2 Spec 135, Spec 136 and the phone tests, about 73,000; P3 the prereg, checked-text, page-text, presentation, decl, landing sample and the web tests, about 67,000. Each part stays under 80,000; the largest single file is 59,900.
- Size it needs: an operator ruling of 200,000 characters in up to three parts. plan-prep review runs with --max-chars N --ruling RR-NNNN only if its prompt needs it.
- Measured stop: after C2, measure the review diff with node scripts/hooks/check-lane-close.mjs --review-diff task-552 and add 69,600 (the simulated C3: Spec 135, 126 and 136). If that passes the ruled size, STOP before C3; the orchestrator asks. After C3, measure again; past the ruled size, STOP before the review inputs.
- If the operator rules less: the only lever is to drop N1 and N2 (about 28,000 less, about 145,000 in two parts), which loses the seed files' own history; not recommended.

9. Carried, moved and not built
- Carried: task-551 "Not in scope" (the six wordings); task-532 plan section H item 10 (RR-1018, the summary word); task-132 hands all six to this card (task-132 :158, :297); the grounder's corrections (shape pins red first, four vacuous negative pins repaired, FE-41 and FE-42 named in N3, size, order unruled, launch go owed).
- Not carried: RR-1023 (its verbatim holds no wording; the grounder removed it).
- Not built here, each with its home: Option 3's name (task-132); the Options 1 and 2 wording rows (a later card, RR-1192 item 3); the View interactive report button colour (RR-1185 (3) restated by RR-1191 (4); the adoption plan's loader and closing cards, none at this head; the orchestrator places it); the suite-box cost labels and the owed texts of report-page.json :266, :272, :278 with their md rows :141-143 (task-135); pending.classified, bylaw.value.not_evaluated, build.not_evaluated, tracked.not_evaluated, tile.cost.sub, tile.unit.label, row.max_build_size and the loader's "Max Build:" texts; scripts/seeds/bylaw/building-types.json:195.
- History left as written: the Spec notes of the card's list and the code comments that name the old words (also BuildAnimation.tsx:10, ReportPageHost.tsx:18 and :174, parcelSearch.ts:143, report-compute.ts:157, project.ts:109 and :562, read-stored.ts:454, useParcelLookup.ts:180, TrackedBinding.tsx:23); the F02 and F17 descriptor and census prose; the owner prose of seed-report-v2.mjs:501 (decl :2067).

Known traps block:
1: not applicable, no test count is moved by two commits: the golden counts (36 page, 72 report, 11 props) stay, and the one set-size pin (:393) moves once, at C2 (section 4.10).
2: applies, section 6 and the Files line: presentation and decl by seed-report-v2, the md by report-schema, the report goldens by report-capture, the page goldens, props views, checked members and landing sample by report-page-capture, the props member by the props writer, Spec 136 by generate-surface-handbook.
3: applies, section 5: messages name task-552 and MF-139, carry no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token, and name the register rows in words.
4: applies, section 0: head 0e00e9d3c, every cite re-read there; no live lane changes a cited file; O1 to O8 name what is re-read if task-132 folds first.
5: not applicable, no page-table key is added or removed: the three pending keys stay, report-page.json does not change and only text values move.
6: not applicable, the only new files are the prereg, the panel record and the red evidence, none under a chk3 component glob.
7: applies, section 4: every pin found by grep is re-pinned with old and new assertion, the four vacuous negative pins are re-pointed, and the green hits are named in 4.9; any other red is a STOP.
8: not applicable, the card adds and changes no flag; every pending part keeps its when flag and key, and only the words it shows change.
9: applies, section 6: the props writer (REPORT_PROPS_WRITE=1) for the page props member; the checked props member is carried over and holds only a derived reference.
10: applies, the Files line is written once, in the Description; this plan refers to it.
11: applies, section 5: round lines and grounder files are written once with save-report, a second file under the next number, the task file once at close.
12: applies, section 7.
13: applies, sections 2, 3 and 7: "Not yet evaluated" is the no-value copy for all three pending cases, sourced to RR-1181, the frozen file (:5735, :13231) and RR-1018 for the summary; a null figure keeps the dash.
14: applies, section 9: task-551's refused six, task-532 item 10 and the grounder's corrections are carried; RR-1023 is named as not carried; the rest is listed not built with its home.

Failure-path block:
null: applies, sections 2 and 4.2: a null figure keeps the built dash and a pending part never shows a value (report-page.logic.test.ts:391-396); only the pending words change.
link expired: not applicable, the card changes words only and touches no signed link, picture or expiry; a cached link that lapses later is the same untouched case.
request fails: not applicable, the card adds no request; a failed report read keeps its own error screen and words, which this card does not change.
row absent: applies, sections 2 and 4: a value with no stored row or field shows the pending text (every cost tile, the Options 5 to 8 summary and size, the unread neighbours answer), now "Not yet evaluated", pinned at :887, :1349, :1358 and shell :69, :92.
user not entitled: not applicable, the entitlement gate runs before any page or loading screen is built, and the card adds no route or gate.
Reduce Motion: applies, sections 3 (N2, N5) and 7: under Reduce Motion or a screen reader every fact, the ready line and the button show at once (Spec 126 :881); the button now reads "View interactive report"; timing and path unchanged.
read error: applies, sections 2 and 4.2: a failed neighbours read shows the pending available text (report-compute.ts:157), which now reads "Not yet evaluated"; the read and its logging are unchanged.

Ruling: RR-1181 "I like the Mock wording for the examples above"
Ruling: RR-1181 "outside the buttons - all teh databse fields should be the same. We didnt add new functionality"
Ruling: RR-1192 "1 yes 2 yes 3 yes"
Ruling: RR-1192 "A second small card for the six wordings the light path refused"
Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add - but yes to all"
Ruling: RR-1178 "I like the view the interactive report button text."
Ruling: RR-1185 "(3) View Interactive buttons - Need the brand colour"
Ruling: RR-1185 "smallest phone 360 x 667"
Ruling: RR-1185 "large text follows the phone's setting with no cap on the main figures"
Ruling: RR-1191 "(4) Interactive View - should be the same colour as all the other buttons in the small  pages and the add details button colour"
Ruling: RR-1182 "You need a review function involved here"
Ruling: RR-1188 "Ensure you follow protocol McLane and avoid all teh issues you have had closing."
Ruling: RR-0661 "A1 yes A2 yes"
Ruling: RR-0762 "D2 yes (Not yet available on Options 4 to 8)"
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
- scripts/surfaces/generate-surface-handbook.mjs: not changed, the handbook writer is run with --write and --check at C3; the two notes meet its parse rules.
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
- src/tests/admin-report-preview-live.logic.test.ts: not changed, it drives the live preview by key and pins the status sentence Not yet evaluated, which this card does not change.
- src/tests/hooks-composition.infra.test.ts: not changed, it pins which tests the hooks run for named paths; this card adds no hook or pin-test row.
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it checks McFrontend queue rows and Spec 135 rows by form; the notes keep the row form and the queue row is the orchestrator's.
- src/tests/mcbylaws-gate.logic.test.ts: not changed, it reads the register through the gate parser; the notes add no row, lock path or OWED marker.
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, it checks queue ids against the ledger; MF-139 is claimed there and its row is the orchestrator's.
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads the cost fields of the declaration, and this card adds or moves no field.
- src/tests/parcels-lookup-page.logic.test.ts: not changed, it compares the route with the page_v21 props and gallery goldens, which the writers regenerate at C2.
- src/tests/placements-preview.logic.test.ts: not changed, it compares the ad preview keys with the ad_slot_present golden, which the capture regenerates.
- src/tests/report-lot-size-rule.logic.test.ts: not changed, it reads the lot-size sheet texts and status text of the presentation, none of the six texts.
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, it checks the expires_at floor of the page goldens; the capture keeps the far-future value.
- src/tests/report-schema.logic.test.ts: not changed, it runs the seed and schema writers with --check, which pass after the C2 regenerations.
- src/tests/spec-notes-1b.logic.test.ts: not changed, it pins earlier dated notes of Spec 126, Spec 135 and the queue by their markers; this card adds notes and edits none.

UNVERIFIED (in plan)
- The size figures: the spec, seed, md, sample and handbook diffs are simulated with the notes as written here; tests (about 30,000) and records (about 16,700) are estimates; the measured stop of section 8 settles it.
- The wrap of "Total build cost" at 360 and 375 px: estimated from system font widths, not drawn; acceptance 10 is the device look.
- That generate-surface-handbook --check passes with N4 before the reading, and moves only the two counts: read from the code (:43, :75-90, :146) and the B-T11 lock (handbook-rule-map.logic.test.ts:238-252), not run.
- That seed --write leaves report-v2.rulings.json and catalogue-fields.json unchanged and moves only the six presentation lines and the decl hash; that report-schema --write changes exactly the 24 rows; that report-page-capture moves exactly the 11 props goldens' view or checked members: read from the writers and grep, not run.
- The exact host props for the ready screen in the fit test (screen, checked; ReportPageHost.tsx:116): read, not run.
- The red-step failure list of C1: predicted from the pins, not run.
- That no running lane changes these files at launch: checked at 0e00e9d3c only.

## Implementation Notes
(none)

## References
- (none)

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
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer) — "These look great - teh 13 are perfect. Task 430 becomes three small things: stop the clipping, make each line reflect its notes, and add these 13 lines. Item 9 stays a pointer, so the page does not grow by copying tables." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1901)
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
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
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer) (names RR-0384) — "These look great - teh 13 are perfect. Task 430 becomes three small things: stop the clipping, make each line reflect its notes, and add these 13 lines. Item 9 stays a pointer, so the page does not grow by copying tables." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1901)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-552 (this task)
- docs/reports/reviews/task-552/READERS-PLAN.md

## Dependencies
- (none)
