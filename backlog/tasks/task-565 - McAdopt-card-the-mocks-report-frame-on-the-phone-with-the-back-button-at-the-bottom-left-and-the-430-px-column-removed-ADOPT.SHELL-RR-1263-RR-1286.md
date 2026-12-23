---
id: TASK-565
title: >-
  McAdopt card: the mock report frame on the phone: top bar with heart and
  settings button, settings sheet with Units, top bubble, 430 px column removed
  (ADOPT.SHELL; RR-1263, RR-1349, RR-1352)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-23T22:05:00Z'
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

Size at registration (RR-1238), re-priced 2026-12-23 before the plan by Scope-Grounder-S5 (RR-1363): expected about 290,000 bytes of review diff, high about 331,000, stop 335,000. R 105,000, D 20,000, G 30,000, F 44,000 plus 37,000 of tests over the floor. Earlier figures 247,000 / 298,000 / 300,000. Under the 350,000 ceiling (RR-1270 item 1); one card.

Order and dependencies: it depends on ADOPT.LOADER (task-564). Card zero (task-558) is built and folded. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.OPTION (task-566) waits on this card.

Ids claimed in the ledger: MF-153, round-294. FE ids are claimed at plan time. No migration.

Named readers: mobile/__tests__/reportScreens.golden.test.ts (the pin at :573); every reader of mobile/src/constants/reportPage.ts; the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx. The reader list comes first, at A2.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/app/(auth)/report-compare.tsx, mobile/src/lib/buildFrame.ts, mobile/src/lib/reportSizing.ts, mobile/src/store/unitsStore.ts, mobile/src/store/authStore.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, src/tests/fixtures/report-page/props/, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, mobile/__tests__/reportSizing.logic.test.ts, mobile/__tests__/fixtures/report-sizing.mock.json, mobile/__tests__/unitsStore.test.ts, mobile/__tests__/reportShell.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-153-1.json, docs/reports/lanes/2026-12-23/mcshell565/NEXT.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the frame's switch subset's evidence from ADOPT.COMPARE (text 100, 130, 160, 200; width 390, 360, 768; height s, t, m, l; state 0, long, part, rm; the loader start for the bar only) is regenerated at the current page-table sha and green, each failed pair fixed or ruled open with the card that closes it.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the frame touches.
- [ ] #4 M4: the frame's words are page-text keys and its sizes are data in reportSizing.ts; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the 430 px column named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the frame is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 reportSizing.ts exists and the 430 px column is gone (mobile/src/constants/reportPage.ts:66); the golden pin (mobile/__tests__/reportScreens.golden.test.ts:589-590) is re-pinned with its prior value kept in a dated comment; the eight page props goldens are rewritten by REPORT_PROPS_WRITE=1 (reportScreens.golden.test.ts:36-41) and `report-page-capture.ts --check` is green.
- [ ] #9 The report's back button is the round 44 pt chevron at the top left of the top bar, left of the address, 20 pt icon, on every switch value (as the mock: topBack M:6491, CSS .v4-rb M:921-923; test: mock `?report&at=option-1` and the app, same box); it keeps today's behaviour (history back, else Lookup) and stays live during a loader (RR-1357 D1; the mock ignores it, M:7011, 7030); the Back corner switch bkc (M:3199) is the 3D concepts window's own back (task-580), not this button. The chevron is drawn 44 round with the 20 pt icon inside a 48 hit box (the mock's touch targets M:1918-1920), which closes the hit:report-back comparison rows task-574 left open.
- [ ] #10 The picture card sits at the mock's size for every phone: x 16, top = bar 64 + chip band 56 + 2 (TOP M:6519), width W minus 32 (W = the host slot width: tablet 768 gives a 720 column, V21S.tablet.margin 24 M:3412, colW M:6207), SHF = round(424 x min(1, (W-32)/358)) (M:6530), height by category from reportSizing.ts (the mock's room rule M:6574; model bottom as data measured from `__v12.state().v12.CH`, task-575 replaces it), easing 0.3 s on a category change and none under Reduce Motion (setCard M:6559-6566), the page keeps 667 high below 667 and scrolls (M:3423, 1917), the height is reserved from the first draw so pictures landing later move nothing, and tests P4 and P10 (reportChecked.behaviour, reportPage.behaviour) are re-pinned; proven at heights 667, 740, 844, 932 (host slot = window less 44 above and 83 below as the mock M:1604), widths 360, 390, 768, text 100, 130, 160, 200 (scaleText M:6212-6218); mock settings ph, w, tsz.
- [ ] #11 The settings button is the 44 pt round gear at the right of the top bar, label key shell.preferences (M:6493), hidden while a loader plays where Skip takes its place (ldUi M:7991-7994, CSS M:1573-1577); the sheet is the mock's: grab bar, title from shell.preferences, close X (key summary.close), scrim tap closes, Escape closes (M:7042), Android Back closes it, slide-up 0.3 s and none under Reduce Motion, a label (key bylaw.cat.units) and a Units control `sq ft | m²` (keys build.unit and the m² word) with selected state (M:6503-6506, 7043-7045), and the note shell.more_preferences_go_here beneath it; proven on the mock with `?report&units=m2` (M:6250).
- [ ] #12 Units follows FE-44: the server already sends each area figure in both units on the option (size.value plus size.unit, and size.m2 by rule area_m2). The app only switches which one is shown, with no maths. The figure is drawn as number and unit by a text split of the server string. Units changes the top bubble's size figure and the loader bubble's size figures (storyRowsOf reads oN.size.m2 in metric) (fmtArea M:6301, setUnits M:7045, fmtSz M:8049). The closing counts do not change. The choice is kept in a small store, default imperial, reset at sign-out. The tiles, lot-size lines, From above numbers and the name bubble follow in their cards. Test: ?report&units=m2 on the mock and __v12.state().bubble.figs against the app. Two different lots in one process draw their own figures.
- [ ] #13 The bar is the mock's: back circle 44, address pill 48 high with the address bold 16/20 on one line cut with an ellipsis (also with the 50-character address, mock stt=long, LONG_ADDR M:9590; the app test page for `long` passes the address as the host's address prop), the lot heart (22 pt, the existing Heart icon and REPORT_HEART) inside the pill replacing the Track this lot button (M:6492, CSS M:1608-1612), pressed toggles tracked (POST, and DELETE through the existing useTrackedLotWrites().remove, with the failure line) with the pop (M:7017; not under Reduce Motion), a Tracked toast with Undo shows 4 seconds under the bar (top 70, M:7263-7264, CSS M:1474-1477) and Undo untracks (M:7014), the heart is drawn on a drawn page only (as today), the gear and the Skip pill never show together; test: mock ret=a (starts tracked).
- [ ] #14 The top bubble shows for the shown option (host state shownOption, first accepted option of the summary order; task-578 drives it) its title (roof word dropped by rule, titleOf M:6289, rt=d), the option heart beside it (press rules: task-581), two figures Max build size and Total build cost with a dash and 'Not yet evaluated' where a figure is missing (figsHTML M:6644-6651; mock stt=part), the figures read the shown option's own parts (size.label, size.value, size.unit or size.m2, cost.label, cost.value), the roll function and its window as data (setBubble M:6655-6674); the option-change trigger is the viewer's move window, task-576 #20 and the bubble popping, none of it under Reduce Motion, width min(300, 100% minus 60), 16 px radius, top = stage top + round(10 x k); at the question screen it reads 'Existing house' (key report.existing_house) with no figures or heart; its type, padding and place step down with k = clamp(min(1, windowW/390, windowH/844) x fontScale, 0.74, 1), labels never under 10 px (bubbleK M:6556-6557; window size, not the slot's); compare reads __v12.state().bubble (M:10223).
- [ ] #15 The (i) beside Total build cost opens the one-line note (key shell.cost_estimate_from_sample), closes on a tap outside (M:7012), Escape (M:7042) or Back, aria-expanded (openCostNote M:7267-7268, M:7013); cleared on an option change (M:6961).
- [ ] #16 The MaxBLD wordmark sits at the picture card's bottom left, left 16, bottom 14, 800 13/16, opacity .88, never interactive (M:6469, CSS M:1324-1325); the loader's own wordmark and its fade are built (task-572); the dead `.up` class is not ported (never set in v34, read only at M:10241).
- [ ] #17 Each shell literal this card draws has a page-text key: the back label (aria 'Back to the search', M:6491; existing key back.text is the spoken label today), the option heart name (existing heart.mark and heart.marked), About the total build cost (M:6649), shell.preferences, shell.more_preferences_go_here, shell.cost_estimate_from_sample, shell.undo, summary.close, bylaw.cat.units, build.unit and the m² word, the server's size.label and cost.label parts, which carry the mock's row.max_build_size and tile.cost.label texts, report.existing_house; in the screen content file, the slice and SCREEN_CONTENT_KEYS; the keys of other cards are theirs (Categories: task-578; Change options: task-576; Footprint in square feet: task-577; the rear-suite sentence: task-578). The list also holds shell.track.track_named, shell.track.tracked_named, shell.heart.save_named, shell.heart.saved_named, shell.about_total_build_cost, build.unit_m2 and untrack.failed (text from F17 tracked.remove_failed).
- [ ] #18 The comparison harness starts the mock at the loader (`ld=1`, `lt=` ms) and at the landing (`ld=0`), not only report&hint=0&ld=0 (report-compare.mjs:36), measures the bar, bubble, wordmark and cost note through `__v12.state()` (M:10213-10245: bubble, wmk, track, v12.save, v12.cnote) and the gear and the settings sheet by DOM query (#gear, #set: they are not in state()); the ELEMENT_MAP (report-compare.mjs:83-94) gains topbar, gear, settings, bubble, toast, costnote; SWITCHES width gains 768 with viewport 768 by 1024 (viewportOf; the host reserves 44 and 83 as the mock, M:1604); `long` gets an app test page and the harness route (mobile/app/(auth)/report-compare.tsx) gets inputs address, units, track state, open-settings, story and a frozen clock; loader pairs other than the bar and the gear/Skip swap are recorded 'not paired: ruled open, closes with task-576'; the tablet and text 160 and 200 are measured.
- [ ] #19 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #20 The checklist stages A to F are in the plan (RR-1242).
- [ ] #21 The shell's Reduce Motion paths are the mock's: with the setting on (OS, or mock rm=1 / stt=rm; REDUCE M:6224) the card height changes at once (M:6560), the numbers do not roll (M:6659), the hearts do not pop (M:7015, 7017), and the sheet and toast appear without slide or fade (global rule M:243); test: mock `?report&rm=1` and the app with the setting on.
- [ ] #22 The shell re-sizes as the mock does on a resize (M:10209): a change of slot, window or font scale re-derives the card, bubble and bar sizes with no remount; test: change the window size in the render and the frame equals reportSizing for the new size; reportSizing.ts is one pure function of (slot, window, fontScale).
- [ ] #23 The Escape chain is the mock's (keydown M:7042): the cost note closes first, else the settings sheet, else the panel (the panel link is task-578); a detail sheet open ignores it.
- [ ] #24 The page keeps the top bar on every state screen (error, miss, loading) as the mock (S56 M:9558-9583) and the lot heart draws on a drawn page only (told to the operator).
- [ ] #25 The settings sheet, the toast, the cost note and the bubble use the existing components and tokens (RR-1329): BottomSheet as the Add lot size sheet (ReportPageHost.tsx:304-319), REPORT_SHEET, H.scrim, REPORT_HEART, the Heart, X, Info, ChevronLeft icons and one added Settings icon in SurfaceRenderer.tsx ICONS; no new component file.
- [ ] #26 Reuse and size: the lot heart's untrack and the Units choice are read from the same two sources in two different lots in one process (learning 4), each test shown red before the change for the right reason (learning 6).
- [ ] #27 The error and not-found state screens sit as the mock places them (screen and place M:9559-9570): from the chip band's top to the tabs, at least 200 high, the glyph, heading (states.lifecycle.miss or states.lifecycle.error), note miss.note and button back_to_search.text or retry.text centred, under the top bar of #24; the host wraps the existing lifecycle tree with no change to lifecycleProps; test T-N1, and the comparison's nf and err rows of group other (set lots, MF-161 open rows with no owner, built by task-267) are green or ruled.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-565-v2. task-565, ADOPT.SHELL: the mock's report frame on the phone. Lane mcshell565.
This version is refreshed after the task-574 fold. task-574 folded at c36a3c636. Every cite below was read at board head 56c67db7b.
Standard: docs/specs/02-web-admin/mcadopt-standard.md
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, 5,143,058 bytes, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076. M:n is a line of this file.
Domain: Cross-Domain. The mobile/ Expo source is Admin; scripts/analysis/report-compare.mjs is Backend/Pipeline.
Execution provider: claude. Reason: this is a verification-heavy McAdopt card, and the engine is not used for McAdopt cards.
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Ruling: RR-1352 "it is a physical representation of exactly what is needs and we test against it"
Ruling: RR-1354 "its an incredibly easy guide to getting this right the first time"
Ruling: RR-1355 "you need to create the mock itself"
Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
Ruling: RR-1347 "the app should mirror the mock 100%"
Ruling: RR-1221 "all the tasks need to be done"
Ruling: RR-1238 "seperating a card after the plan"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function colW() { return Math.max(V20S.layout.column, window.innerWidth - 2 * V21S.tablet.margin); }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "bubble: { refW: 390, refH: 844, kMin: 0.74, labelMin: 10 }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var RAIL_H = 44, RAIL_H2 = 96, GAP = 6, MB = 12, PROMPT_H = 58, PANEL_FIX = 70;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function picMin() { return W < 370 ? 70 : 80; }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var STATUS_H = 44, TABS_H = 83;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (costNoteOpen) { closeCostNote(); return; } if (!$('set').hidden) closeSet();"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "hideSave, 4000"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function setUnits(u)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "Math.round(424"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "TOP = 120"
The quotes above were copied with rule-lists.mjs quote. The RR-1357 D1/D5 and RR-0704 item 2 readings come from the card notes. They were not copied; see NOTES.

Ids claimed: MF-153, FE-76
Notes on the ids:
- MF-153 and round-294. Both are in ~/Buildo-scratch/ids, and both owner files read "adoption card 7, ADOPT.SHELL ... (planned)".
- FE-76, claimed at plan time. It is free in the ledger, and the Spec 135 header at :17 reads "Next free id: FE-76".
- No migration and no D- id.
Database: adds no table, the shell reads the page the server already sends and stores only the Units choice on the phone in MMKV

## 1. Scope
Built here. Each item is a row of section 10.
- (a) The top bar, drawn as the mock draws it: 64 high, paper, no hairline. The back is drawn as a 44 round with a 20 icon, inside a 48 hit box (the mock's touch targets, M:1918-1920). It stays live during a loader (D1).
- (b) The lot heart, which replaces Track this lot. It tracks with a POST. It untracks with a DELETE through useTrackedLotWrites.remove; this retires RR-0535 Q2 A (decision (4)). It shows the Tracked toast for 4 s at top 70 with an Undo, and it pops.
- (c) The gear and a settings sheet: Preferences, Units, the More preferences line, and Close. Units is kept in a new persisted store, default imperial.
- (d) The picture card frame: x 16, top TOP+2, width W-32. Its height comes from reportSizing.ts by category and is reserved from the first draw. It eases 0.3 s on a category change, with no ease under Reduce Motion. This also covers the tablet column, the minimum height of 667 with scroll, and resize.
- (e) The top bubble for the shown option: the title, the option heart (drawn only; press rules are task-581's), Max build size and Total build cost, the dash and Not yet evaluated, the roll function, the pop, k scaling, and Existing house at the question screen.
- (f) The cost note.
- (g) The wordmark.
- (h) The Escape and Android Back chain.
- (i) The page-text keys.
- (j) The harness inputs and the comparison settings.
- (k) Removing the 430 column at mobile/src/constants/reportPage.ts:66.
- (l) Proposed acceptance #27: the not-found and error state screens, placed as the mock places them (5.10).

Not built here, each with the line of the card that owns it:
- The loader slot, the opening camera, Skip's first frame, the hand-off, and the trigger that rolls the numbers on an option change: task-576 #10, #20 and #21 (decision (3)).
- The chips, the rail, the panel, the one-option page, and retiring the address options sheet: task-578 #8 to #11, #19 and #20. task-578 #25 says it drives shownOption, which this card adds.
- The live model in the card and the model-bottom table: task-575 #25 (decision (8)).
- The option heart's press rules, the concept heart and the server write: task-581 #8 to #12. task-581 #15 says the lot heart's untrack and the Tracked toast belong to this card.
- The question screen's prompt and form: task-577 #18. task-577 #21 says the Existing house bubble belongs to this card.
- Tiles, lot-size lines, the From above numbers and the name bubble follow Units in their own cards (#12).

Carry-over from an earlier fold (trap 14): the task-564 note asked this card to set chipSelected to the shown option's category and to make a chip press open the first option. RR-1357 moved that work to task-578, where #8 and #9 build it (CONFLICTS C1). This card adds the harness chips group, recorded as ruled open and closing with task-578.

## 2. Units under FE-44
FE-44 (Spec 135 :66): "store METRIC only. The page producer sends each number pre-formatted in both units; the client only switches which is shown, with no maths".

Finding (learning 3). The summary twins in the card note (item.value_m2, item.unit_m2) cannot be added by hand. Summary items are refs to the option parts, and no part holds a split m² number. The option section already sends the m² part:
- In page_v21, o1 has role size.m2, rule area_m2, key o1.size.m2, text "248 m²".
- o1 to o4 carry the m² part.
- o5, o6 and o8 carry a pending size.value (kind pending, text Not yet evaluated) and no m2 part.

Design (no page-table change):
- U1. The bubble reads the shown option's own parts:
- title
- size.label: the server text Max build size, which is the mock's row.max_build_size
- size.value with size.unit (imperial), or size.m2 (metric)
- cost.label: Total build cost, which is the mock's tile.cost.label
- cost.value
No summary item is read. Cost is not in the summary.
- U2. Metric draws the number and the unit apart, as figsHTML does (M:6644-6651). This goes through areaSplitOf(text) in mobile/src/lib/buildFrame.ts. It splits the server string at its last space ("248 m²" gives 248 and m²) and does no arithmetic. A text with no space is drawn whole. The grounder is asked to rule on it (C3).
- U3. The unit word is build.unit ("sq ft", existing) or build.unit_m2 (new, "m²", M:6505). The segment buttons use the same keys.
- U4. storyRowsOf (ReportBinding.tsx:1244-1256) gains an optional units argument. In metric it reads the loader option's oN.size.m2. The closing counts do not change.
- U5. mobile/src/store/unitsStore.ts uses Zustand with MMKV persist, in the semiAnswersStore pattern. It holds units (imperial or metric), setUnits and reset. The default is imperial. reset() is called in clearLocalSessionState after semiAnswers (authStore.ts:128). Spec 99 gets a section 3.4c row (99_mobile_state_architecture.md:167-178).
- U6. The comparison key is the mock query units=m2 (M:6250), matched against the harness input units metric.

Rejected alternative: a split page rule. That means a PAGE_RULES entry, report-page.json parts, UNSHOWN entries, the manifest, 40 page goldens, the props, the landing sample and RS-14. It costs about +60,000 in G and F and gains nothing over U1 to U3.

Changed types and every reader:
- storyRowsOf gains an optional argument. Its readers are reportPage.behaviour and reportChecked.behaviour; existing calls stay valid.
- SurfaceActions gains optional members only: open_settings, close_settings, set_units, toggle_cost_note, undo_track.
- ReportPageHost props gain optional units, onUnits and track.onUntrack.
- TrackState is unchanged. trackButton is deleted and lotHeart replaces it.
- reportProps gains an optional shown argument. schemas.test.ts:434 calls it with one argument, which stays valid.

Flag sources (trap 8):
- The dash reads part.kind from the server page. kind pending means Not yet evaluated. kind value with the null text is drawn as sent.
- Units reads unitsStore, which holds imperial until MMKV rehydrate.

## 3. reportSizing.ts, one pure function
The file is mobile/src/lib/reportSizing.ts. Like buildFrame.ts, it sits outside the no-maths DIRS of src/tests/surfaces/report-no-maths.logic.test.ts.

Signature: reportSizing({slot:{w,h}, window:{w,h}, fontScale, category: new, ren, rent or q}) returns {W, H, colW, page:{minH, scroll}, bar, card:{x,y,w,h,hMax,radius}, bubble:{k,top,maxW,radius,pad,fig,unit,label,title}, toast:{top}, costNote:{gap}, wordmark:{left,bottom}, state:{top,h}, roll:{from,to}}. It does no I/O and keeps no state.

Data table SIZING, a frozen const. Each number is taken from the mock:
- column 430: V20S.layout.column, M:3423
- tablet margin 24: M:3412
- colW = max(430, window.w - 48): M:6207
- W = min(slot.w, colW)
- minH 667; the page scrolls when H < 667: M:3423, 1917
- bar 64 (CSS M:920-925) plus the chip band 56 (M:928) give TOP 120 (M:6519)
- back drawn 44, icon 20, hit 48: M:6491, M:1918-1920
- SX 16 and SY = TOP + 2: M:6519, 6528-6549
- SW = W - 32
- SHF = round(424 x min(1, SW/358)): M:6530
- RAIL_H 44, RAIL_H2 96, GAP 6, MB 12, PANEL_FIX 70: M:6519-6527
- picMin = W < 370 ? 70 : 80
- card height = min(SHF, room, modelBottom[category] + MB), where room = H - PANEL_FIX - picMin - GAP - railH - GAP - SY: M:6574, measureOnce M:6569-6630
- CHQ for category q: M:6627
- bubble: refW 390, refH 844, kMin 0.74, labelMin 10 (M:3439)
- k = max(0.74, min(1, min(1, w/390, h/844) x fontScale)) (bubbleK M:6556)
- top = round(10k) (M:6519, 6632-6637)
- maxW = min(300, card.w - 60); radius 16
- type: figure 700 26/30, unit 600 13/18, labels 600 11/14, each times k, with labels never below 10 (M:1307-1308, 1361-1377, 2292-2300)
- toast top 70: showSave M:7263
- cost-note gap 6: M:7267
- wordmark left 16, bottom 14: M:1324-1325
- card radius 22: M:1265-1267
- state screen: top = the chip band's top; height = max(200, tabs top - top): place, M:9570
- roll window [0, 900]: M:8517, data until task-576

Model bottom. CH per category and setting comes from the mock's __v12.state().v12.CH and __v12.geo() (M:10213-10245). The lane captures it with a scratch reader outside the repo, at 4 heights x 3 widths x 4 text sizes. It is committed as mobile/__tests__/fixtures/report-sizing.mock.json, holding {mock_sha256, settings, rows}. __v12.state() is read only by that capture and by the comparison tool on the mock side. It is never ported.

Slot. The slot is the window less 44 above and 83 below, as the mock frames it (M:6249, M:1604). The phone passes its onLayout slot; onSlot at ReportPageHost.tsx:192 gains the width.

Tests in mobile/__tests__/reportSizing.logic.test.ts:
- T-S1: every fixture row equals reportSizing within 1 px, at heights 667/740/844/932, widths 360/390/768 and text 100/130/160/200.
- T-S2: purity.
- T-S3: width 768 gives colW 720.
- T-S4: H 600 gives minH 667 and scroll.
- T-S5: k clamps, and the label is at least 10, at 360x667 and 200 %.

Resize (#22). The host keeps {slot, window, fontScale} in state from onLayout, useWindowDimensions and PixelRatio.getFontScale. A change re-derives the sizes with no remount.

## 4. Per-lot and per-option state (learning 4)
- K1. In mobile/app/(app)/parcel-tool/[parcelId].tsx, saved and saveFailed (:64-65) are not keyed by parcelId, so a second lot inherits tracked or failed. They are replaced by savedFor, failedFor and removedFor, each compared with parcelId. tracked (:75) reads list membership or savedFor, and reads false after removedFor.
- K2. shownOption is host state. It resets when the view's parcel changes, to the first accepted option of the summary order.
- K3. The toast and Undo are keyed by parcelId. An Undo for lot A pressed after lot B opens does nothing. The timer is cleared on unmount and on a parcel change.
- K4. Units is one global store by design, and both lots read it.

T-K1 in mobile/__tests__/reportShell.behaviour.test.tsx:
1. Track lot A.
2. Rerender with lot B.
3. B's heart is off, labelled with B's address, and the bubble shows B's figures.
4. Switch to metric: each lot draws its own m² figures.
5. Undo after the switch does not DELETE A.
It is red before K1, because B reads tracked.

## 5. What the app draws
5.1 Top bar (#9, #24).
- backProps (ReportBinding.tsx:1151-1177) becomes barProps({title, heart, options, skip, gear}). backProps stays as a thin call, so its readers still work.
- The bar is 64 high, paper H.inner, with no border-b and no shadow (reportPage.ts:77).
- Back is a 48 hit Button holding a 44 round View and ChevronLeft at 20 (REPORT_BACK size goes from 22 to 20, reportPage.ts:47). It is spoken back.text.
- The title is the address, numberOfLines 1 (LONG_ADDR M:9552).
- On the right: the lot heart, then the gear. In the loading branch (ReportPageHost.tsx:252-276) the Skip pill takes their place. The gear and Skip never show together (ldUi M:7991-7994).
- The bar already draws on the error and miss screens (ReportPageHost.tsx:251), so #24 is a guard (T-B4).
- 375 px: the bar is 64 high, and back, heart and gear each have a 48 hit box. The title is ellipsized, also at 360 and 160 %.
- Tablet 768: the bar spans colW 720, centred.

5.2 Lot heart, toast, Undo (#13).
- lotHeart(state, address) replaces trackButton (:1138-1147). It is a 48 hit Button with the Heart icon, which is already in ICONS. It is filled when tracked and sets accessibilityState.selected. Its label is {text: shell.track.track_named or shell.track.tracked_named, vars: {addr}} (syncTrack M:6919).
- Not tracked: a press runs save_lot (POST). On a 200, the toast shows tracked.text with an Undo (shell.undo) at top 70. It hides at 4000 ms with a 220 ms fade (M:7263-7264).
- Tracked, or Undo: undo_track runs remove (DELETE, useTrackedLots.ts:118-152).
- A failure shows untrack.failed. Its text is copied from F17 tracked.remove_failed (trap 13; scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json).
- The pop (M:1364-1369) is skipped under Reduce Motion.
- The heart is drawn on a drawn page only (decision (7)).
- 375 px and tablet: the toast is card.w wide, centred.

5.3 Gear and settings (#11, #12).
- The gear is a 48 hit Button with a new ICONS entry, Settings, from lucide-react-native (one icon, #25). It is spoken shell.preferences and runs open_settings.
- The sheet is a gorhom BottomSheet in the Add-lot-size form (ReportPageHost.tsx:305-320). It holds:
- the title shell.preferences
- the label bylaw.cat.units
- a two-Button segment, imperial (build.unit) and metric (build.unit_m2), with accessibilityState.selected and unitOn/unitOff (ReportBinding.tsx:950-953)
- the line shell.more_preferences_go_here
- Close (summary.close)
- Sources: CSS M:1046-1057; openSet, closeSet and setUnits at M:7043-7045.
- 375 px: full width, a 16 inset, 48 segment buttons. Tablet: limited to colW, centred.

5.4 Picture card (#10, #22).
- A View with testID report-card sits between the chip band and the page. Its style is {derived: sizing.card}, the labelStyles ref pattern (ReportPageHost.tsx:106-107). Its height is set from the first draw.
- It holds the shown option's main picture until task-575; reportProps gains an optional shown, which omits that picture from its section. It also holds the bubble and the wordmark.
- The background is H.inner with radius 22. The mock's radial gradient (M:1440) is a noted difference (RR-1329, C6).
- The height eases through LayoutAnimation over 300 ms on a category change. It is not called under Reduce Motion (setCard M:6559-6566).
- 375 px: width 343 and SHF 406, then the room rule. Tablet: width 688 and SHF 424.

5.5 Bubble (#14).
- It is overlaid at the card top + round(10k), with maxW min(300, card.w - 60) and radius 16.
- Title: the option title with the roof word dropped (titleOf M:6289, setting rt=d). The drop list is data, BUBBLE_TITLE_DROP (O2).
- The option heart sits beside the title, with heart.mark/heart.marked in the heartButton form (ReportBinding.tsx:420-436). It is hidden at the question screen.
- Two figures with their labels (U1). A pending part draws the dash, labelled build.not_evaluated, plus one line build.not_evaluated (figsHTML M:6644-6651, M:1466, stt=part).
- Roll: rollFrame in buildFrame.ts reuses figureOf, groupDigits, eOut and rollerAt with a quartic ease (M:6655-6674). Cost rolls through costParse and costFormat (ports of costNum and costFmt, M:6325-6326), for the motion only. The last frame is the server text.
- Trigger: a roll-window prop from data. Option-change moves belong to task-576 #20 (pl.roll M:6971).
- The pop is sw (M:1321-1322).
- None of the motion runs under Reduce Motion.
- Question screen (house_details, page_house_details_open): report.existing_house, with no figures and no heart (figOf M:6320-6322).
- 375 px: k is about 0.96 at 812 high. Tablet: k comes from the window, as in the mock.

5.6 Cost note (#15).
- An Info Button after the cost label, spoken shell.about_total_build_cost (M:6649), with accessibilityState.expanded.
- The note shell.cost_estimate_from_sample sits at the bubble bottom + 6 (M:7267).
- It closes on an outside tap (M:7012-7013), first on Escape or Back, and on an option change (M:6961, with task-576 #20).
- The note ships (D5).

5.7 Wordmark (#16). build.wordmark sits at left 16, bottom 14 in the card (M:1324-1325). The dead .up class (M:1501) is not ported.

5.8 Escape and Back (#23). The BackHandler chain (ReportPageHost.tsx:234-239) gains costNote, then settingsOpen, ahead of options, sheet and detail. The panel step is task-578's. A detail sheet that is open ignores the new steps (the ds-open guard, M:7042).

5.9 Keys (#17).
- New keys in mobile_parcel_detail.content.json, with texts from the mock label table (M:3284):
- shell.preferences
- shell.more_preferences_go_here
- shell.cost_estimate_from_sample
- shell.undo
- summary.close
- bylaw.cat.units
- report.existing_house
- shell.track.track_named
- shell.track.tracked_named
- shell.heart.save_named
- shell.heart.saved_named
- build.unit_m2
- shell.about_total_build_cost
- untrack.failed (source F17)
- SCREEN_CONTENT_KEYS (ReportBinding.tsx:1273) gains them, and the slice is regenerated (G1).
- row.max_build_size and tile.cost.label are not screen keys. They are the server's size.label and cost.label parts.

5.10 State screens (proposed #27).
- The mock draws the error and not-found screens (screen and place, M:9559-9570) from the chip band's top down to the tabs, at least 200 high, with the content centred: a glyph, the heading, the note miss.note, and the button back_to_search.text or retry.text.
- The host wraps the existing lifecycle tree (ReportPageHost.tsx:252-276) in a View styled {derived: sizing.state}, below the bar.
- lifecycleProps (ReportBinding.tsx:1003) is unchanged, so no props golden moves.
- Test T-N1: on miss and on error, the wrapper's top equals sizing.state.top and its height is max(200, slot - top), with the heading, note and button inside.
- 375 px and tablet: a centred column, colW wide.
- This closes the group other nf rows of set lots (RULING-COMPARE-7b item 1).

## 6. Generators
- G1: node scripts/surfaces/emit-mobile-surfaces.mjs --write. Check: the same command with no flag (main, emit-mobile-surfaces.mjs:200-211). It writes mobile/src/generated/surfaces/mobile_parcel_detail.json. Any other write is off-list: restore it and name it (B2).
- G2: cd mobile && REPORT_PROPS_WRITE=1 npx jest __tests__/reportScreens.golden.test.ts.
- Writer: reportScreens.golden.test.ts:37-44. It writes the props member of the 8 PAGE_STATES files (:33).
- Check: the same command with the variable unset.
- This is the named writer of the member that report-page-capture carries over (trap 9).
- G3: npx tsx scripts/surfaces/report-page-capture.ts --check (the flag is read at report-page-capture.ts:264). This card changes no page table, so it must stay current after G2. A stale result is an off-list finding.
- G4: node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/house-details-golden-capture.ts --check (header :11).
- G5: node scripts/analysis/report-schema.mjs --check (the flags are read at report-schema.mjs:1127-1130). This is M3, green at the first edit and at close. docs/reference/maxbld-report-v2-schema.md is its output and is not edited by hand.
- Order per commit: G1 after a content edit, G2 after a reportProps edit, then the G3, G4 and G5 checks.
- Comparison run. It is not a generator. Usage is at report-compare.mjs:11, with parseArgs at :434:
node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out <lane scratch dir> --set shell --card task-565
Then run --set lots the same way.

## 7. Commit sequence
Red output is saved in docs/reports/red-evidence/MF-153/, inside the same commit. Guards are named as guards, with no red claimed for them. No M-n, LC-n, R-XX, INV-n or BOOT-1 token goes in any commit message.

Lane first step (S4): link mobile/node_modules to /Users/brettpreston_macmini/Buildo-wt-mcadoptgen/mobile/node_modules, which holds react-native-web for the comparison. Then run G5 and the wide related run (E1).

- C0, records:
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-153-1.json (round 294; it names every test id below with its file)
- docs/reports/lanes/2026-12-23/mcshell565/NEXT.md (checklist A1 to F1 and S1 to S6 copied in)
- C1, sizing:
- Files: reportSizing.ts, report-sizing.mock.json, reportSizing.logic.test.ts, and the FE-76 row in Spec 135 (B4). The FE-76 row's Lock names T-S1, and the "Next free id" header moves to FE-77.
- Red: T-S1 to T-S5, run against an export that returns the 430 column. They fail at the 768 row and at the k clamp.
- C2, frame:
- reportPage.ts: :66 loses max-w-[430px]; adds the card, bubble, wordmark and state classes.
- ReportBinding.tsx: reportProps shown, cardProps, wordmarkProps.
- ReportPageHost.tsx: sizing state, report-card, LayoutAnimation, resize, the state-screen wrapper.
- The props goldens, through G2.
- Re-pins, each with a dated comment:
  - reportScreens.golden.test.ts:589-590 (the 430 pin)
  - P4 in reportChecked.behaviour.test.tsx (the it at :761): adds report-card with its reserved height
  - P10 in reportPage.behaviour.test.tsx (the it at :959): the picture lands in report-card, and the card height does not change
- New tests:
  - T-F1: the frame equals reportSizing at 390x844 and at 768x1024.
  - T-F2: a window change causes no remount (#22).
  - T-F3: no LayoutAnimation under Reduce Motion.
  - T-N1: see 5.10.
- Red: T-F1 and T-N1.
- C3, bar and lot heart:
- reportPage.ts: :77 and :47.
- ReportBinding.tsx: barProps, lotHeart, toastProps; trackButton is deleted.
- ReportPageHost.tsx: the keyed toast.
- SurfaceRenderer.tsx: undo_track.
- [parcelId].tsx: K1, remove and Undo.
- The keys shell.undo, shell.track.* and untrack.failed, then G1.
- Spec 126 gets a dated note.
- Re-pins that turn red:
  - reportScreens.golden.test.ts:305-320
  - reportScreens.golden.test.ts:638-644
  - reportPage.behaviour.test.tsx:299-320
  - reportScreen.mount.behaviour.test.tsx:314-345
- New tests:
  - T-B1: POST, then the toast with Undo, hidden at 4220 ms.
  - T-B2: a press while tracked sends a DELETE.
  - T-B3: a DELETE 500 shows untrack.failed.
  - T-B4: the bar draws on loading, error, miss and page. This is a guard.
  - T-B5: back is live while staged.
  - T-B6: the back, heart and gear hit boxes are at least 48.
  - T-K1: see section 4.
- Red: T-B2, T-B6 and T-K1.
- C4, gear, settings, units:
- SurfaceRenderer.tsx: ICONS gains Settings, placed after Info in the lucide import; open_settings, close_settings, set_units.
- ReportBinding.tsx: gearButton, settingsProps.
- ReportPageHost.tsx: settingsOpen and the BackHandler chain.
- unitsStore.ts, the authStore.ts reset, and unitsStore.test.ts.
- The keys shell.preferences, shell.more_preferences_go_here, bylaw.cat.units, build.unit_m2 and summary.close, then G1.
- A Spec 99 row and a Spec 135 FE-44 dated note.
- New tests:
  - unitsStore tests: default, persist, reset.
  - T-U1: the gear opens the sheet, metric is selected, Close closes it.
  - T-U2: Back closes the sheet first.
  - T-U3: the gear is hidden while Skip shows.
- Red: T-U1.
- Guards:
  - storeReset.coverage.test.ts:114-120 (floor of at least 6; 10 stores after)
  - spec99.mandates.lint
  - surface-conformance host list :1007-1022
  - surfaceRenderer.smoke :238
  - semi-question-design.logic.test.ts:136-141
- C5, bubble and cost note:
- buildFrame.ts: areaSplitOf, rollFrame, costParse, costFormat.
- ReportBinding.tsx: bubbleProps, costNoteProps, storyRowsOf units.
- ReportPageHost.tsx: shownOption, costNote, the roll rAF.
- The keys report.existing_house, shell.cost_estimate_from_sample, shell.heart.* and shell.about_total_build_cost, then G1 and G2.
- New tests:
  - T-R1: areaSplitOf.
  - T-R2: rollFrame's last frame equals the server text, and the middle frames are monotone.
  - T-R3: costParse.
  - T-W1: the o1 bubble shows 2,670 sq ft, then 248 m² after the switch.
  - T-W2: o5 shows the dashes and one Not yet evaluated line.
  - T-W3: Existing house.
  - T-W4: the cost note sits 6 below the bubble, and Back closes the note before settings.
  - T-W5: under Reduce Motion, no roll and no pop.
  - T-W6: k at 360x667 and 200 %.
- Red: T-W1.
- Guards:
  - report-no-maths
  - non-null-assertion-comment.logic.test.ts:37 (ReportBinding keeps its 5 non-null assertions; none are added)
  - report-gallery.logic.test.ts:173-176 (the ReportPageHost source strings are kept)
  - report-colours.logic.test.ts:50-53 (no new key ending inner, amber or buttonBorder ahead of REPORT_HEX)
  - buildFrame.property.test.ts
- C6, harness (section 8):
- report-compare.tsx, report-compare.mjs, report-compare.measure.ts, report-compare.logic.test.ts.
- Spec 98 gets a dated note.
- New tests:
  - T-H1: the SWITCHES width values hold 768, and viewportOf gives 768x1024.
  - T-H2: STATE_PAGE long is page_v21, and appPageOf gives an override for it.
  - T-H3: the layouts of set shell.
  - T-H4: the loader pairs other than the bar and the gear/Skip swap read "not paired: ruled open, closes with task-576".
  - T-H5: the chips group reads "ruled open, closes with task-578".
- Re-check the fullSet length pin at report-compare.logic.test.ts:140-141 (36 to 60) after 768 is added. If it is out of range, re-pin it with a dated comment.
- Bump TOOL_VERSION and ELEMENT_MAP_VERSION (:20-21).
- Red: T-H1.
- C7, evidence. This lands before the station (S3).
- Run --set shell and --set lots, and write the evidence file once, last (trap 11), in the MF-161 form.
- Then run the station, with nothing written in the worktree while it runs.

Test counts (trap 1): reportShell.behaviour is a new file, and no file pins its count.

## 8. Comparison settings, fitted to the tool as it is now
How the tool works after task-574:
- notPairedReason (report-compare.mjs:119) pairs every storeys, lot and lane through the override.
- appPageOf (:137) returns {page, override}. It returns no override for NO_LOT_CARRIER, which is miss and error (:135). Those rows are marked with NO_OVERRIDE_LINE.
- The sets are baseline, subset, full, lots (132 layouts, :146) and triples (12, :154). See SETS at :427 and layoutsOf at :462.
- report-compare.tsx takes the override out before the host props. measure.ts inputOf (:39) carries it.
- The standard's rule 1 dated note (mcadopt-standard.md:15) asks a card whose drawing depends on the lot to run set lots and set triples beside its baseline.

This card's changes:
- The SWITCHES width values gain 768, and viewportOf gives 768x1024.
- STATE_PAGE long becomes page_v21, with the address input.
- ELEMENT_MAP (:83) gains topbar, gear, settings, bubble, toast, costnote and wordmark. The bubble group leaves UNMAPPED_GROUPS (:97).
- A new set, shell: the subset, plus 768x1024 at text 100 and 130 across states 0, long, nf, err and rm (learning 7).
- mockQuery (:109) gains ld=1 with lt= for the loader pairs.
- measure.ts gains a mock-side shell collector.
- report-compare.tsx gains dev-only inputs: address, units, track, openSettings, a frozen story clock, and the 44/83 inset.

The shell does not depend on the lot, so set triples is not run. Set lots is run once, to close the rows below.

task-574 open rows closed here, each with its test:
- (1) hit:report-back: 12 rows per drawn option in set lots, owner task-565 (RULING-COMPARE-7b item 1). The fix is a 48 hit box (T-B6; the lots run then shows hit:report-back 0).
- (2) group other nf rows: proposed #27 (T-N1; the lots run then shows other 0 at nf).

Green at close: topbar, card, bubble (imperial and m2), wordmark, toast, gear, settings, costnote and the state screens; plus the hit rows of back, heart, gear, i and Undo.

Ruled open, with the closing card:
- loader pairs other than the bar and the gear/Skip swap: task-576
- chips and rail: task-578
- card contents: task-575
- the option and sheet groups: task-566, task-579, task-567
- the radial background: C6
- cut text at text 200: rule 2

## 9. Newly visible on the phone after this card (learning 10)
Each item gives the mock setting to compare it with:
- The 64 paper bar with the heart and the gear: ?report
- The Tracked toast with Undo: ?report, then press the lot heart
- The settings sheet and Units: ?report, then the gear; and ?report&units=m2
- The picture card with the wordmark: ?report&ph=s|m|l&w=360|390|768
- The bubble and the cost note: ?report, then the i button
- Existing house: ?report&at=option-r1&hd=1
- The centred not-found and error screens: ?report&stt=nf and stt=err
- The tablet column: w=768

## 10. M8 behaviour table
Standard M8 is at mcadopt-standard.md:82. Each row gives: behaviour | mock lines | setting | section | test.
1 Bar 64 paper | M:920-925, 6460-6506 | report | 5.1 | T-B4
2 Back drawn 44, icon 20, 48 hit | M:6491, 1918-1920 | report | 5.1 | T-B6
3 Back live in the loader | M:7011; D1 rules it live | ld=1 | 5.1 | T-B5
4 Back stub toast | M:7030; not ported, because back is a route (rule 10) | - | 5.1 | none, ruled
5 Lot heart track, pop, toast, Undo | M:7017, 7014, 7263-7264, 1364-1369, 1469-1478 | report | 5.2 | T-B1
6 Untrack | M:7017 | report | 5.2 | T-B2, T-B3
7 Heart label | M:6919 | report | 5.2 | T-B1
8 Gear and settings | M:7031-7033, 7043-7044, 1046-1057 | report | 5.3 | T-U1
9 Units segment | M:7045 | units=m2 | 2, 5.3 | T-U1
10 Units bubble | M:7045, 6301 | units=m2 | 2 | T-W1
11 Units loader | M:8049 | units=m2&ld=1 | U4 | T-W1
12 Units tiles and numbers | M:7045 | - | owners per #12 | their cards
13 Escape chain | M:7042 | report | 5.8 | T-U2, T-W4
14 Card geometry | M:6519-6549, 6569-6630 | ph, w, tsz | 3, 5.4 | T-S1, T-F1
15 Card ease | M:6559-6566, 1440 | rm=1 | 5.4 | T-F3
16 Tablet column | M:6207, 3412 | w=768 | 3 | T-S3, T-H1
17 Min 667 | M:3423, 1917 | ph | 3 | T-S4
18 Resize | M:10209 | - | 3 | T-F2
19 Text size | M:6211-6218 | tsz | 3 | T-S1
20 Title drop | M:6289 | rt=d | 5.5 | T-W1
21 Figures, dash, NYE | M:6644-6651, 1466 | stt=part | 5.5 | T-W2
22 Bubble k | M:6556-6557, 2292-2300 | w, ph, tsz | 3 | T-W6
23 Bubble top | M:6632-6637 | - | 3 | T-F1
24 Roll | M:6655-6674 | ld=1 | 5.5 | T-R2 (the trigger is task-576 #20)
25 Pop | M:1321-1322 | - | 5.5 | T-W5
26 Option heart in the bubble | M:6654 | - | 5.5 | T-W3 (press: task-581 #12)
27 Existing house | M:6320-6322 | question | 5.5 | T-W3
28 Cost note | M:7267-7268, 7012-7013, 6961 | report | 5.6 | T-W4
29 Wordmark | M:1324-1325 | - | 5.7 | T-F1
30 Dead .up | M:1501 | - | not ported | none
31 Skip, no gear | M:7991-7994, 1573-1577 | ld=1 | 5.1 | T-U3 (first frame: task-576 #21)
32 State screens | M:9559-9570 | stt=nf, err | 5.10 | T-N1
33 Long address | M:9552, 9590 | long | 5.1 | T-H2
34 Reduce Motion | M:243, 6224 | rm=1 | 11 | T-F3, T-W5
35 App frame 44/83 | M:1600-1612, 6249 | - | 3 | T-H1
36 Hit areas 48 | M:1918-1920 | - | 3 | T-B6
37 Chips | M:928, 6861, 6260 | - | task-578 #8, #9 | task-578
38 Opening and loader slot | M:8174-8184 | ld=1 | task-576 #10 | task-576
The integration seat is given the standard's whole-mock sentence (mcadopt-standard.md:32) and the four lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (learning 2).

## 11. Failure paths
null: applies, 2 and 5.5: a pending part draws the dash and NYE; a missing m2 part in metric draws the dash; a null address labels the heart with track.text.
link expired: applies, 5.4, including a cached link that lapses later: the existing Image onError fallback is used; the card height is reserved, so a lapsed link moves nothing.
request fails: applies, 5.2: a POST failure shows track.failed; a DELETE failure shows untrack.failed and the heart stays on.
row absent: applies, 5.5 and 4: with no accepted option there are no figures and no heart; a lot that is not in the tracked list draws the heart off.
user not entitled: applies, 5.2: a 403 on track or untrack follows the request-fails path; the gear and Units need no entitlement.
Reduce Motion: applies, 5.2, 5.4 and 5.5: no ease, no roll and no pops; the source is useReduceMotionRead (useParcelLookup.ts:276-285).
read error: applies, U5 and 5.2: an MMKV error keeps imperial; a tracked-list read error draws the heart off, and a press sends a POST.

## 12. Known traps
1: applies, 7: no count pin exists on the new reportShell.behaviour file, and the fullSet length pin is re-checked in C6.
2: applies, 6: G1 and G2 are named with their writers, and G3 to G5 are named as checks.
3: applies, 7: commit messages carry task names and plain words only.
4: applies, all cites were re-read at 56c67db7b, after the task-574 fold.
5: not applicable, no page-table key is added or removed, so no response fixture, page golden or landing sample moves.
6: not applicable, both new source files sit under mobile/src/lib and mobile/src/store, outside chk3_component_globs (docs/reports/policy/policy-config.json:3-8).
7: applies, 7: every red test and pin is named by file and line, and every guard is named as a guard.
8: applies, 2: part.kind from the server page; unitsStore after rehydrate; trackedList from the tracked-lots query.
9: applies, G2: the props member's writer is REPORT_PROPS_WRITE=1 at reportScreens.golden.test.ts:37-44.
10: applies, the Files list is written once, in the Description; this plan holds no Files line.
11: applies, C7: the comparison evidence is written once, last.
12: applies, 5.1 to 5.10 each state the 375 px and tablet layout.
13: applies, 5.2 and 5.5: the dash names build.not_evaluated; untrack.failed names F17 as its source.
14: applies, 1: the task-564 chip note is mapped to task-578.
15: applies, 13: the standard is applied whole.

## 13. Standard, checklist, acceptance, learnings
Standard lines:
- M1: met (trap 15).
- M2: met at close (8).
- M3: met (G5).
- M4: met (5.9).
- M5: met at close. Deleted: trackButton, the 430 column, the bar hairline. Reused: BottomSheet, Button, Icon, the heart form, the buildFrame roll helpers.
- M6: met at close.
- M7: met (the mock reader stays in scratch).
- M8: met (10).

Checklist:
- A1: met (14).
- A2: met (READER CHECK).
- A3: met (the ledger was read).
- A4: met (decisions (1) to (9) applied).
- A5: met.
- B1: met (READER CHECK; each test opened).
- B2: met (6).
- B3: met.
- B4: met (C1).
- B5: met (14).
- B6: not applicable, no database step.
- B7: met (11, 12).
- B8: met.
- B9: met (FE-44 and FE-05 are RULED; FE-76 is new).
- B10: not applicable, no migration.
- C1 to C6 and D1 to D5: orchestrator steps.
- E1: met (C0 and the lane's first step).
- E2: met (CONFLICTS go to the grounder).
- E3 to E6: lane steps, copied into NEXT.md.
- F1: met (NOTES).

Acceptance:
- #1 to #7: M1 to M7 above.
- #8: C2.
- #9: 5.1, T-B6.
- #10: 3 and 5.4.
- #11: 5.3.
- #12: 2 (replace line).
- #13: 5.2.
- #14: 5.5 (replace line).
- #15: 5.6.
- #16: 5.7.
- #17: 5.9 (replace line).
- #18: C6 and 8.
- #19: 10.
- #20: 13.
- #21: 11.
- #22: 3, T-F2.
- #23: 5.8.
- #24: 5.1, T-B4.
- #25: 5.3.
- #26: 4, T-K1.
- Proposed #27: 5.10, T-N1.

Learnings:
- (1) The mock's code is read for every frame of the area: 10, 5.5 and 5.10. Met.
- (2) The integration seat gets the whole-mock lists: 10. Met.
- (3) Types are traced first: 2. Met.
- (4) Per-lot state is keyed: 4. Met.
- (5) Generator commands are read from their own code: 6. Met.
- (6) Red for the right reason, and guards named as guards: 7. Met.
- (7) A pairing change brings its settings with it: 8. Met.
- (8) Size times 1.08, re-priced at the fold: 14. Met.
- (9) Quotes copied from between backticks: not applicable, the plan quotes no review or triage file.
- (10) What is newly visible: 9. Met.

Station learnings:
- S1: met, 15.
- S2: met, READER CHECK.
- S3: met, C7.
- S4: met, the lane's first step in 7.
- S5: met, 15.
- S6: met, 15.

## 14. Size by group
These are estimates of review-diff characters, times 1.08 per the standard. The registration figures are 290,000 expected, 331,000 high, stop at 335,000.

R (code):
| File | Size |
|---|---|
| reportSizing.ts | 9,500 |
| unitsStore.ts | 2,500 |
| buildFrame.ts | 3,500 |
| ReportBinding.tsx | 26,000 |
| ReportPageHost.tsx | 19,000 |
| SurfaceRenderer.tsx | 3,500 |
| reportPage.ts | 5,300 |
| [parcelId].tsx | 5,700 |
| authStore.ts | 300 |
| report-compare.tsx | 3,500 |
| report-compare.mjs | 11,000 |
| measure.ts | 6,500 |
| content JSON | 2,000 |
| R total | 98,300 |

D (docs):
| File | Size |
|---|---|
| Spec 98 | 3,000 |
| Spec 99 | 1,500 |
| Spec 126 | 3,500 |
| Spec 135 | 4,000 |
| prereg | 3,500 |
| NEXT.md | 4,500 |
| D total | 20,000 |

G (generated):
| File | Size |
|---|---|
| props goldens | 20,000 |
| slice | 2,500 |
| G total | 22,500 |

F (fixtures):
| File | Size |
|---|---|
| report-sizing.mock.json | 8,000 |
| F total | 8,000 |

Tests:
| File | Size |
|---|---|
| reportSizing.logic | 14,000 |
| unitsStore.test | 4,000 |
| reportShell.behaviour | 34,000 |
| reportScreens.golden | 6,000 |
| reportPage.behaviour | 5,000 |
| reportScreen.mount | 5,000 |
| reportChecked | 2,000 |
| buildFrame.logic | 4,000 |
| report-compare.logic | 7,000 |
| report-mobile.logic | 1,500 |
| Tests total | 82,500 |

The sum is 231,300, and 231,300 x 1.08 = 249,800. That includes about 9,000 for #27: the host wrapper 3,500, the sizing row 1,000, and T-N1 4,500.

Running totals x 1.08 by commit:
| Commit | Running total |
|---|---|
| C0 | 8,600 |
| C1 | 42,000 |
| C2 | 107,000 |
| C3 | 157,000 |
| C4 | 190,000 |
| C5 | 229,000 |
| C6 | 246,000 |
| C7 | 249,800 |

This is under the expected figure. There is no split (RR-1238).

## 15. Lane run discipline (S1, S3, S5, S6)
- S1, the pre-station run list, after C7: the whole src/tests/property/ folder; every reader test in the READER CHECK; the G1, G3, G4 and G5 checks; typecheck and lint.
- S3: nothing is committed or written while the station runs.
- S5: one suite at a time. If ~/Buildo-scratch/SUITE.lock is held, wait and retry.
- S6: on a station failure, read the fail file from ~/Buildo-scratch/push-station/fail/ and send the cause to a grounder. Make the one fix the grounder rules, then re-run the readers, then the station.

## CONFLICTS AND NOTES
- C1: the task-564 chip note is superseded by RR-1357, which moved the work to task-578.
- C2: the address options sheet (ReportBinding.tsx:1153-1158; ReportPageHost.tsx:321-337) is unchanged here; task-578 #20 removes it.
- C3: the grounder rules on areaSplitOf and costParse/costFormat.
- C4: standard rule 9 reads as the concept name bubble, not the top bubble.
- C5: the back's stub toast is not ported.
- C6: the radial gradient is drawn flat.
- C7: the cover card stays until task-578.
- C8: the Scope-Grounder-S5 decision (2) said summary twins; section 2 reads the option parts instead.
- C9: #9 says chevron 44; the mock draws 44 inside a 48 hit box.

READER CHECK (the planner's section, placed in the plan by the orchestrator unchanged so the tool reads it)
Command: node scripts/analysis/plan-readers.mjs --files "<the Files line above without Files:>", at HEAD 56c67db7b.
Result line: READERS at HEAD of 39 Files path(s): importer 48, test 63, snapshot or golden 2432, count or pin 143, generated output 16.
- Absent at HEAD (new files): reportSizing.ts, unitsStore.ts, reportSizing.logic.test.ts, report-sizing.mock.json, unitsStore.test.ts, reportShell.behaviour.test.tsx, prereg-MF-153-1.json, NEXT.md.
- Generated outputs: the props goldens (writer report-page-capture.ts, member written by G2), and docs/reference/maxbld-report-v2-schema.md (writer report-schema.mjs; not on the Files line and not changed).
- unexplainedReaders was computed in memory with the lines below: unexplained 0.

Each not-changed reader test that reads a changed file, opened, with the value it reads (S2):
mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, it reads the REPORT constants, buildFrame engine exports and ReportPageHost, asserting report-cats absent on loading screens and present on a page (:389-394), which the card and wrapper keep; S1 run
mobile/__tests__/buildScene.logic.test.ts: not changed, it reads the buildFrame engine exports ENGINE_MOTION and ENGINE_SIZES, which stay byte-identical while new helpers are only added
mobile/__tests__/engineParity.logic.test.ts: not changed, it compares the buildFrame engine frames with the parity fixtures, and no existing buildFrame export changes
mobile/__tests__/useParcelLookup.test.ts: not changed, it reads buildFrame CLOSE_AT and the page_v21 view member, which G2 leaves alone because it writes only the props member
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the route with the page_v21 view and asserts no remount; K1 keys local state without a remount; S1 run
mobile/__tests__/schemas.test.ts: not changed, it parses the page_v21 view and calls reportProps with one argument (:434-439), which stays valid because the shown argument is optional
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it mocks ReportPageHost whole (:49-52) and imports the route only for the semi screen, which reads no shell value
mobile/__tests__/surfaceRenderer.smoke.test.tsx: not changed, it asserts that the action track is unknown (:238); the new actions use other names, so it is a guard
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, it renders the lot map tree through SurfaceRenderer, whose icons and actions only gain optional entries
mobile/__tests__/trackedScreens.golden.test.ts: not changed, it renders the tracked goldens through SurfaceRenderer, and the icon table only gains Settings
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx: not changed, it renders tracked rows with SurfaceRenderer and reads the authStore user, neither of which changes shape
mobile/__tests__/useTrackedLots.test.ts: not changed, it tests the remove and track hooks that the route calls unchanged, reading only the authStore token
mobile/__tests__/useAuth.test.ts: not changed, it asserts the signOut resets of filterStore and notificationStore (:175-190); the added unitsStore reset leaves those asserts true; S1 run
mobile/__tests__/spec99.mandates.lint.test.ts: not changed, it reads the Spec 99 mandates and the authStore Sentry calls; the new 3.4c row and the reset call keep every mandate; S1 run
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, it reads the route path string of the detail surface (:169), and the path does not move
src/tests/property/report-compare.property.test.ts: not changed, it reads SWITCHES and fullSet and asserts pairwise cover (:30-36); fullSet is built pairwise from SWITCHES, so 768 stays covered; S1 run
src/tests/report-schema.logic.test.ts: not changed, it imports report-compare.mjs drawnSha and DEFAULT_SHA_EXCLUDES (:490-494), which this card does not touch
src/tests/surfaces/report-failure.logic.test.ts: not changed, it reads the error and miss constants of reportPage.ts through a mock of the real module; those keys stay and new keys are only added
src/tests/surfaces/report-colours.logic.test.ts: not changed, it reads the amber, inner and buttonBorder hex values of reportPage.ts (:50-53); no new key may end with those names, so it is a guard
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, it asserts that the ReportBinding source contains action select_slide (:541), which the card keeps
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, it reads the renderer archetypes in bindings.json and the host list (:1007-1022); no host component is added, so it is a guard
src/tests/semi-question-design.logic.test.ts: not changed, it asserts that the ICONS line keeps its names, with ChevronLeft before Info in the import (:136-141); Settings is added after Info, so it is a guard
src/tests/non-null-assertion-comment.logic.test.ts: not changed, it pins 5 non-null assertions in ReportBinding (:37); the card adds none, so it is a guard
src/tests/report-fields.infra.test.ts: not changed, it asserts that the route source has no Headline or CostCard (:73), which stays true
src/tests/surfaces/report-gallery.logic.test.ts: not changed, it asserts ReportPageHost source strings for broken pictures and cacheKey (:173-176), all kept
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, it reads the story word keys of the content JSON (:30), which stay while new shell keys are added
src/tests/surfaces/report-favourite.logic.test.ts: not changed, it reads the heart.* content keys (:29), which this card does not edit
src/tests/surfaces/report-page.ui.test.tsx: not changed, it reads the heart content keys (:295) for the web page, unchanged by the phone shell
src/tests/parcels-lookup-page.logic.test.ts: not changed, it reads the response_fixture and view members of page_v21 (:73), which G2 does not write
src/tests/mctest/sweep.logic.test.ts: not changed, it names the page_v21 props file as a sweep input (:35); only its props member moves through G2; S1 run
src/tests/report-page-expiry-floor.logic.test.ts: not changed, it reads the expires_at values in the fixtures (:63), and the view members it reads are not written
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, it reads every Spec 135 row Lock; the FE-76 row names T-S1 in reportSizing.logic.test.ts, which exists from C1; S1 run
src/tests/mcbylaws-frontend.logic.test.ts: not changed, it reads Spec 135 rows and the opening list (:279, :347); the FE-76 row uses the existing row form; S1 run
src/tests/mcbylaws-gate.logic.test.ts: not changed, it reads the Spec 135 register (:566) for gate rows; the FE-76 row and the header bump keep the form; S1 run
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Spec 126 status line and the register; this card adds only dated notes and one row; S1 run
src/tests/hooks-composition.infra.test.ts: not changed, it reads the Spec 98 hook text (:628); the Spec 98 dated note is appended and does not touch the hook lines
Folder lines, only for readers that read no changed value:
src/tests/backlog/: not changed, these tool tests name repo paths as strings in their own fixtures and read no value of the changed files
mobile/__tests__/fixtures/: not changed, these golden and situation files are read by their own tests and are not written by this card except report-sizing.mock.json, which is on the Files line
src/tests/surfaces/: not changed, the remaining files here (contract-binding, render-smoke, report-page.logic, rules-acc-notes, screen-fixture, spec-paths, surface-goldens, surface-validate) cite spec paths in headers or stub paths and read no changed value
src/tests/: not changed, the remaining readers here cite spec paths in SPEC LINK headers only, and no changed value is read
mobile/__tests__/: not changed, the remaining readers here (account, apiClient, appGate, notification, parcelSearch, trackedScreen.mount, the hook tests) read only the authStore token or user, which keep their shape
Importers named one by one (unchanged from v1, re-checked at 56c67db7b):
mobile/app/_layout.tsx: not changed, it imports authStore for the session listener only and the reset fan-out does not change its use
mobile/app/(app)/_layout.tsx: not changed, it imports authStore for the signed-in gate and no store shape changes
mobile/app/(app)/index.tsx: not changed, it imports authStore for the user read and nothing it reads is altered
mobile/app/(app)/map.tsx: not changed, it imports authStore for the user read and nothing it reads is altered
mobile/app/(app)/parcel-tool/account.tsx: not changed, it uses SurfaceRenderer and authStore and passes no report action the card adds
mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it uses SurfaceRenderer actions that stay; the new members are optional
mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it renders its own tree; the new optional actions and the Settings icon do not affect it
mobile/app/(app)/parcel-tool/index.tsx: not changed, it renders the search tree and reads authStore; no shape it reads changes
mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it renders the question tree with SurfaceRenderer; optional actions only
mobile/app/(app)/parcel-tool/tracked.tsx: not changed, it keeps its own remove_lot flow; the report's untrack uses the same hook
mobile/app/(app)/settings.tsx: not changed, it reads authStore for sign out, and the reset gains one store call inside
mobile/scripts/check-spec99-matrix.mjs: not changed, it checks only the section 3.1 profile table; the new row goes in section 3.4c
mobile/src/components/onboarding/IncompleteBanner.tsx: not changed, it reads authStore user fields, which are unchanged by this card
mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it uses SurfaceRenderer and authStore for the gate only, with no report action
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it reads reportPage constants and buildFrame helpers that stay; new helpers are additive
mobile/src/components/surfaces/SearchBinding.tsx: not changed, it reads reportPage constants for search styles that this card leaves as they are
mobile/src/hooks/useFlightJobDetail.ts: not changed, it reads the authStore token only, and the store shape is unchanged
mobile/src/hooks/useLeadDetail.ts: not changed, it reads the authStore token only, and the store shape is unchanged
mobile/src/hooks/useParcelLookup.ts: not changed, the shell calls its exported useReduceMotionRead; the buildFrame imports stay
mobile/src/hooks/useTrackedLots.ts: not changed, the route calls its existing remove; its ReportBinding type import is unchanged
mobile/src/hooks/useUserProfile.ts: not changed, it reads the authStore token only, and the store shape is unchanged
mobile/src/hooks/useWallState.ts: not changed, it imports SurfaceRenderer types that only gain optional members
mobile/src/lib/apiClient.ts: not changed, it reads the authStore token, and clearLocalSessionState keeps its signature
mobile/src/lib/debug/stateDebug.ts: not changed, it dumps authStore state for debug only; there is no new field on that store
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads register rows as text, and the FE-76 row is in the existing row form
scripts/surfaces/generate-surface-handbook.mjs: not changed, it reads register rows to build the handbook; the run is checked at close
scripts/surfaces/house-details-golden-capture.ts: not changed, it draws houseSectionProps, which this card does not touch; G4 --check proves it
scripts/violations/generate-surface-registry.mjs: not changed, it reads Spec 126 section headers, and only a dated note is added
<!-- SECTION:PLAN:END -->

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

Dated note 2026-12-23 (Scope-Grounder-S5 under RR-1292 and RR-1311, reversible; RR-1347, RR-1352, RR-1354, RR-1355, RR-1357): (1) cites corrected: wordmark M:6469, lot heart press M:7017, Escape M:7042, rear sentence M:6761, golden pin :589-590. (2) Units follows FE-44: the server sends both units, the app switches only; this card adds the m² twin of the summary items; undo: delete the twin parts and the control. (3) The loader slot on the picture and the opening camera are task-576's; this card owns the reserved picture-card height and re-pins P4 and P10; undo: move the lines back. (4) The lot heart toggles and untracks as the mock does, retiring RR-0535 Q2 A "removal in Manage only"; undo: disable the press when tracked. (5) The back stays live during a loader (D1). (6) The settings note ships (D5). (7) The heart draws on a drawn page only. (8) Card height model-bottom is data from the mock until task-575. (9) Units is kept in a small store, default imperial.

Dated note 2026-12-23 (orchestrator, RR-1363): the pre-plan texts for this card are ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5.txt (behaviour list, gaps, draft Files line, existing components, collisions with task-574) and SCOPE-GROUNDER-S5-part2.txt (rulings, size, final draft Files line); the reader list of the draft Files line is plan-readers-draft.out in the same folder. The plan is written after task-574 folds or re-reads every cite on the folded tree (trap 4).

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (planner, PLAN-565-v2): the summary has no m² twins, because summary items are refs. The option's own size.m2 part (rule area_m2) is already sent for every option with a size, so Units switches the option's parts and the page table does not change (FE-44). This replaces decision (2) of the Scope-Grounder-S5 note.

Dated note 2026-12-23 (orchestrator decision RR-1364 under RR-1311 and RR-1018; undo: remove acceptance #27): the error and not-found state screens' rows of the comparison, which no card owned at the close of task-574, are built on this card as acceptance #27; acceptance #9, #12, #14 and #17 carry the planner's corrections of PLAN-565-v2.
<!-- SECTION:NOTES:END -->
