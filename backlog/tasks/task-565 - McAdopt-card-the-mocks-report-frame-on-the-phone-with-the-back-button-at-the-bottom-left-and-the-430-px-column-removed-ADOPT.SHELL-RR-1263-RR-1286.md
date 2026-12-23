---
id: TASK-565
title: >-
  McAdopt card: the mock's report frame on the phone, with the back button at
  the bottom left and the 430 px column removed (ADOPT.SHELL; RR-1263, RR-1286)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-23T14:54:00Z'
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
Full title: McAdopt card: the mock's report frame on the phone, with the back button at the bottom left and the 430 px column removed (ADOPT.SHELL; RR-1263, RR-1286)

This card is ADOPT.SHELL, card 7 of the 11 McAdopt cards.

What it builds:
1. The frame of the approved phone report mock on the phone report.
2. A new mobile/src/lib/reportSizing.ts, which sizes the frame to the phone the way the mock does.
3. The 430 px column goes: it is removed at mobile/src/constants/reportPage.ts:66, with its pin at mobile/__tests__/reportScreens.golden.test.ts:573.
4. The back button sits at the bottom left. The operator wrote "Back corner is Bottom Let" in RR-1286, ruled as bottom left.

Not on this card: the loader (ADOPT.LOADER, task-564); the option component and the ad positions (ADOPT.OPTION, task-566); the concepts window (ADOPT.CONCEPTS, task-567); Build it (ADOPT.BUILDIT, task-568).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 220,000 bytes of review diff, stop 265,000. R 120k, D 15k, G 5k, F 44k. Sized at registration, RR-1238; RR-1270 item 1.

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
- [ ] #9 The back button sits at the bottom left on every switch value.
- [ ] #10 The checklist stages A to F are in the plan (RR-1242).
- [ ] #11 The picture slot holds the height the viewer needs on every phone height and width, and the swipe-up panel covers it and returns it at rest (the mock's panelTo).
- [ ] #12 The opening's governed camera lands on the viewer's resting model (ADOPT.VIEWER-1, task-575).
- [ ] #13 The settings button sits in the top bar as the mock draws it (the 44 pt round button at the right, label key shell.preferences) and opens the settings sheet with the mock's contents and motion; it is hidden where the mock hides it; its page-text keys are bound, none written in code.
- [ ] #14 The three category chips (New Build, Rental Build, Renovate Existing) behave as the mock's: a press opens the category's first option and the viewer makes its move to it (ADOPT.VIEWER-2, task-576, draws the move), the locked Renovate chip opens the renovation question, the chips are hidden where the mock hides them, and each is proven at the mock's settings.
- [ ] #15 The option chips under each category are the mock's toggles (mock railModel): New Build shows Flat roof, Secondary suite and the rear suite (garden suite, or laneway suite on a lane lot); Rental Build shows 6 Units and Flat roof; Renovate Existing shows two rows, Add on and Inside, of three chips each. Each combination of toggles selects one option, a locked combination shows the mock's lock and reason, a hidden option's chip is not offered, the pressed state follows the shown option, and the swipe-up page shows the selected option; every combination the report offers is tested against the mock's map.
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
<!-- SECTION:NOTES:END -->
