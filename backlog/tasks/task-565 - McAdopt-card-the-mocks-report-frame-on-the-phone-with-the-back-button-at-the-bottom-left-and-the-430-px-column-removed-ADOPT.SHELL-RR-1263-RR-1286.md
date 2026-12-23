---
id: TASK-565
title: >-
  McAdopt card: the mock report frame on the phone: top bar with heart and
  settings button, settings sheet with Units, top bubble, 430 px column removed
  (ADOPT.SHELL; RR-1263, RR-1349, RR-1352)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-23T16:14:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-564
priority: high
type: build
ordinal: 236210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the mock's report frame on the phone: top bar with heart and settings button, settings sheet with Units, top bubble with cost note, 430 px column removed (ADOPT.SHELL; RR-1263, RR-1349, RR-1352)

This card is ADOPT.SHELL, card 7 of the 11 McAdopt cards.

What it builds:
1. The frame of the approved phone report mock on the phone report.
2. A new mobile/src/lib/reportSizing.ts, which sizes the frame to the phone the way the mock does.
3. The 430 px column goes: it is removed at mobile/src/constants/reportPage.ts:66, with its pin at mobile/__tests__/reportScreens.golden.test.ts:573.
4. The report's back button is the round 44 pt chevron at the top left of the top bar, as the mock draws it (M:6491). RR-1286's 'Back corner is Bottom Let' names the mock's bkc switch, the 3D concepts window's own back control; that control belongs to the plan sheets card.

Not on this card: the loader (ADOPT.LOADER, task-564); the option component and the ad positions (ADOPT.OPTION, task-566); the concepts window (ADOPT.CONCEPTS, task-567); Build it (ADOPT.BUILDIT, task-568).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 247,000 bytes of review diff, high about 298,000, stop 300,000. R 127k, D 15k, G 5k, F 44k, x1.08. Sized at registration, RR-1238.

Order and dependencies: it depends on ADOPT.LOADER (task-564). Card zero (task-558) is built and folded. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.OPTION (task-566) waits on this card.

Ids claimed in the ledger: MF-153, round-294. FE ids are claimed at plan time. No migration.

Named readers: mobile/__tests__/reportScreens.golden.test.ts (the pin at :573); every reader of mobile/src/constants/reportPage.ts; the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx. The reader list comes first, at A2.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the frame's switch subset's evidence from ADOPT.COMPARE, phone width and height included, is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the frame touches.
- [ ] #4 M4: the frame's words are page-text keys and its sizes are data in reportSizing.ts; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the 430 px column named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the frame is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 reportSizing.ts exists and the 430 px column is gone; the golden pin is re-pinned with its prior value in a dated comment.
- [ ] #9 The report's back button is the round 44 pt chevron at the top left of the top bar, left of the address, on every switch value (as the mock: topBack, M:6491, CSS .v4-rb M:921); it keeps today's behaviour (history back, else Lookup), because the mock's own press is a stub toast (M:7030); the Back corner switch bkc (M:3199) is the 3D concepts window's own back (task-SHEETS), not this button.
- [ ] #10 The picture card sits at the mock's size for every phone: x 16, top below the bar, width W minus 32, height by category, easing 0.3 s on a category change (measure M:6528-6558, setCard M:6559-6568); proven at heights 667, 740, 844, 932 and widths 360, 390 and tablet 768 by 1024 (phone height switch ph, width switch w), text 100, 130, 160 and 200 (M:6212-6228 scaleText, M:3416-3423).
- [ ] #11 The opening's governed camera lands on the viewer's resting model (ADOPT.VIEWER-1, task-575).
- [ ] #12 The settings button is the 44 pt round gear at the right of the top bar, label key shell.preferences (M:6493); it is hidden while a loader plays and Skip takes its place (ldUi M:7991-7994); the sheet is the mock's: grab bar, title from shell.preferences, close X (key summary.close), scrim tap closes, Escape closes (M:7041), slide-up 0.3 s, a Units control `sq ft | m²` with aria-pressed (M:6503-6506, 7043-7045), and the note shell.more_preferences_go_here beneath it (same sheet, M:6506).
- [ ] #13 Units changes the bubble size figure, the swipe-up key tiles, the lot size and entered-size lines, the From above numbers and the name and loader bubble sizes (fmtArea M:6301, convertTiles M:7046-7052, setUnits M:7045, fmtSz M:8049, M:6418-6428); the closing counts do not change; the choice holds for the visit; test: units=m2 (M:6250) on the mock, __v12.state().bubble.figs against the app.
- [ ] #14 The bar is the mock's: back circle 44, address pill 48 high with the address bold 16/20 on one line cut with an ellipsis (also with a 50-character address, stt=long), the lot heart inside the pill replacing the Track this lot button (M:6492), pressed toggles tracked with the pop (M:7019), a Tracked toast with Undo shows 4 seconds under the bar and Undo untracks (showSave/hideSave M:7263-7264, M:7014); the gear and the Skip pill never show together.
- [ ] #15 The top bubble shows for the shown option its title (roof word dropped by rule, titleOf M:6289), the option heart beside it, two figures Max build size and Total build cost with a dash and 'Not yet evaluated' where a figure is missing (figsHTML M:6644-6653), the numbers rolling on an option change and the bubble popping (setBubble M:6655-6677), width min(300, 100% minus 60), 16 px radius; at the question screen it reads 'Existing house' with no figures or heart; its type, padding and place step down with k = clamp(min(w/390, h/844) x text size, 0.74, 1), labels never under 10 px (bubbleK M:6556-6558); compare reads __v12.state().bubble.
- [ ] #16 The (i) beside Total build cost opens the one-line note (key shell.cost_estimate_from_sample), closes on a tap outside, Escape or Back, aria-expanded (openCostNote M:7267-7268, M:7013, M:7041); cleared on an option change.
- [ ] #17 The MaxBLD wordmark sits at the picture card's bottom left at 13/16 (M:6481); it is the viewer's slot rule (task-575 handles its fade during the loader).
- [ ] #18 Each shell literal has a page-text key: the back label (M:6491), Save this option, Categories (M:6495), About the total build cost, Change options (M:6475), Footprint in square feet, and the rear-suite lock sentence (M:6763); Escape closes the cost note, the settings sheet, then the panel (M:7041); the handle answers Enter and Space (task-NAV).
- [ ] #19 The comparison harness starts the mock at the loader and at the landing (not only report&hint=0&ld=0, report-compare.mjs:36) and reads __v12.state() (M:10213) for the bar, gear, settings sheet, bubble and toast; the ELEMENT_MAP gains the groups topbar, gear, settings, bubble, toast and costnote (report-compare.mjs:83-94); `long` gets an app test page; the tablet and text 160 and 200 are measured (report-compare.mjs SWITCHES widens width to 768 and text already has 160 and 200).
- [ ] #20 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #21 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): From task-561: the manifest has no rows for the five shell keys (shell.add_house_details_calculate, shell.cost_estimate_from_sample, shell.more_preferences_go_here, shell.preferences, shell.undo) or for report.add, report.inside and report.m. The signed table tags them group other, which maps to none of the 12 standard elements, so RS-14 does not govern them; scripts/surfaces/_schema/field-table-v34.keys.json lists them with that tag. When this card draws the shell, name the page-text key exactly as the table's key and bind it in the shell parts, which are outside RS-14 (the bindings outside the 12 elements are owed to task-564, and the shell ones to this card). If this card changes a binding inside one of the 12 elements, its Files line gains the manifest, its test and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies.

Dated note 2026-12-22 (Scope-Grounder-N8): (1) it depends on ADOPT.LOADER-2 (task-572), not task-564; (2) the loader plays in the host's stage slot; moving the slot onto the report's picture is this card's with task-568; (3) a category chip press (select_chip, option 'report') opens the category's first option in the frame's rail, 'ren-0' when locked (mock chipOpen :6260); task-564 draws the chip and its selected state only.

Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126, integration#7): after task-126 C1 a stored lot opens on a picture-less page and the pictures land later, with no height reserved; the From the side box (about 175 px at 375 px) moves content down once. This card moves the loader slot onto the picture and so reserves the picture height or holds the open for pictures. Tests P4 and P10 (reportChecked, reportPage.behaviour) are the locks to re-pin. The three code lines in useParcelLookup.ts (:164, :194, :298) are the owner of when the report read is sent; re-read them on the folded tree. Undo: none; this records the seam.

Dated note 2026-12-23 (Plan-Grounder-K6 for task-564, RR-1018, decision RR-1336, reversible): task-564 draws the chips with an interim selection, ui.chip.report (select_chip, option report), read by one function, chipSelected, which falls back to the first chip with count above 0. This card replaces that source with the category of the shown option (mock syncChips :6861) and makes a press open the category's first option (chipOpen :6260, ren-0 when locked). It also replaces the row container, a sideways ScrollView mounted as a third Renderer between the top bar and the page (the mock centres a three-copy loop with a 420 ms slide). The chip Button props, the zero look, the hint, the lock icon and the not-in-loading-branch rule are durable and stay. Also: the compare harness view carries no counts (tests/e2e/report-compare.measure.ts:38) and the compare maps no chips group (scripts/analysis/report-compare.mjs:97); this card, the first that moves the chips, adds counts to the harness input and a chips group to the compare map. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1018, RR-1221): the opening's governed camera (the mock's lStateG and LGOV, the camera track governed by the ported MOTION rules and returned to the report picture at rest, mock :7836-7856) is this card's with task-568, because it lands the opening on the report's own picture, which exists once the slot moves there; task-572 builds only the closing reframe on MOTION. Undo: delete this note.

Dated note 2026-12-23 (orchestrator; RR-1346, operator, verbatim, the part on this card: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"; RR-1347, operator, verbatim: "the app should mirror the mock 100%"; orchestrator decision RR-1348, scope grounder Scope-Grounder-V7, text at ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt): two acceptance lines added before this card's plan: the picture slot's height for the live viewer and the opening camera landing on the resting model. It follows ADOPT.LOTSET (task-574) and comes before ADOPT.VIEWER-1 (task-575). Undo: remove the two lines.

Dated note 2026-12-23 (orchestrator; RR-1349, operator, verbatim: "also ensure the settings button is capture and the chips for Rental Build, New Build and Renovate Existing"; orchestrator's reading, not a ruling): two acceptance lines added before this card's plan, for the top bar's settings button with its sheet and for the three category chips' behaviour. task-564 (built) draws the chips and their counts; the chip press was already this card's; holding a chip to light its part and the first-visit hint are on task-576. This card's scope grounder re-prices the size before the plan (RR-1238). Undo: remove the two lines.

Dated note 2026-12-23 (orchestrator; RR-1350, operator, verbatim: "When you press rental build, two chips appear 6 Units and Flat roof and we you press them the animation changes depending on the option." and "Depending on the option selected the siwpe up page changes as per the mock"; orchestrator's reading, not a ruling): one acceptance line added before this card's plan, stating the option toggle chips in full as the mock's railModel has them. The viewer's move to the selected option is drawn by task-576; the swipe-up contents per option by task-566. Undo: remove the line.

Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): the card is rewritten to the mock: the report back button is the top-left chevron (RR-1286 names the 3D concepts window own back control, which moves to ADOPT.SHEETS); the top bar with the lot heart and Tracked toast, the settings sheet with Units, the top bubble with its cost note, the wordmark, the shell keys and the comparison harness foundation are added; the swipe-up panel, the three category chips and the option rail move to the new card ADOPT.NAV; the report category chips are plain words as the mock draws them (RR-1356); the size is re-priced with the standard x1.08. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.
<!-- SECTION:NOTES:END -->
