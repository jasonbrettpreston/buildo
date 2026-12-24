---
id: TASK-565
title: >-
  McAdopt card: the mock report frame on the phone: top bar with heart and
  settings button, settings sheet with Units, top bubble, 430 px column removed
  (ADOPT.SHELL; RR-1263, RR-1349, RR-1352)
status: BUILT
assignee:
  - '@lane-mcshell565'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-24T13:58:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-572
references:
  - docs/reports/reviews/task-565/GROUNDER-PLAN.md
  - docs/reports/reviews/task-565/TRIAGE-PLAN.md
  - docs/reports/reviews/task-565/seat-integration-1.md
  - docs/reports/reviews/task-565/seat-reality-check-1.md
  - docs/reports/reviews/task-565/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mcshell565/REPORT.md
  - docs/reports/lanes/2026-12-23/mcshell565/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mcshell565/TRIAGE.md
  - docs/reports/lanes/2026-12-23/mcshell565/FIX-CHECK.md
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

Size at registration (RR-1238), re-priced 2026-12-23 at the plan fold (RR-1365 item 1, on Plan-Grounder-H4 D8): expected about 330,000 bytes of review diff, high about 345,000, stop 348,000. R 122,600, D 31,500, G 31,500, F 12,000, tests 108,000, times 1.08 (sum 305,600). Earlier figures 290,000 / 331,000 / 335,000 (RR-1363) and 247,000 / 298,000 / 300,000. Under the 350,000 ceiling (RR-1270 item 1); one card.

Order and dependencies: it depends on ADOPT.LOADER-2 (task-572), which keeps the loader slot (plan-compliance-inc-1#8, RR-1365). Card zero (task-558) is built and folded. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.OPTION (task-566) waits on this card.

Ids claimed in the ledger: MF-153, round-294. FE ids are claimed at plan time. No migration.

Named readers: mobile/__tests__/reportScreens.golden.test.ts (the pin at :573); every reader of mobile/src/constants/reportPage.ts; the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx. The reader list comes first, at A2.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: mobile/src/constants/reportPage.ts, mobile/src/constants/shellModelBottom.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/app/(auth)/report-compare.tsx, mobile/src/lib/buildFrame.ts, mobile/src/lib/reportSizing.ts, mobile/src/hooks/useReportShell.ts, mobile/src/store/unitsStore.ts, mobile/src/store/authStore.ts, mobile/src/lib/debug/stateDebug.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/surfaces/emit-mobile-surfaces.mjs, src/tests/fixtures/report-page/props/, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_remove.descriptor.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/00-architecture/00_system_map.md, mobile/__tests__/reportSizing.logic.test.ts, mobile/__tests__/fixtures/report-sizing.mock.json, mobile/__tests__/fixtures/report-cost-priced.json, mobile/__tests__/unitsStore.test.ts, mobile/__tests__/reportShell.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/report-compare.logic.test.ts, src/tests/property/report-compare.property.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-units.logic.test.ts, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/reports/panels/MF-153.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-153-1.json, docs/reports/red-evidence/MF-153/, docs/reports/lanes/2026-12-23/mcshell565/TASK, docs/reports/lanes/2026-12-23/mcshell565/NEXT.md, docs/reports/lanes/2026-12-23/mcshell565/REPORT.md, docs/reports/lanes/2026-12-23/mcshell565/TRIAGE.md, src/tests/fixtures/report-page/props/error.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/surfaces/report-failure.logic.test.ts, src/tests/surfaces/report-favourite.logic.test.ts, docs/reports/generated/127-surface-review-queue.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: applies; the frame's switch subset's evidence from ADOPT.COMPARE (text 100, 130, 160, 200; width 390, 360, 768; height s, t, m, l; state 0, long, part, rm; the loader start for the bar only) is regenerated at the current page-table sha and green, each failed pair fixed or ruled open with the card that closes it.
- [x] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the frame touches.
- [x] #4 M4: the frame's words are page-text keys and its sizes are data in reportSizing.ts; no literal in a binding.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the 430 px column named as deleted and the existing components named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the frame is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [x] #8 reportSizing.ts exists and the 430 px column is gone (mobile/src/constants/reportPage.ts:66); the golden pin (mobile/__tests__/reportScreens.golden.test.ts:589-590) is re-pinned with its prior value kept in a dated comment; the eight page props goldens are rewritten by REPORT_PROPS_WRITE=1 (reportScreens.golden.test.ts:36-41) and `report-page-capture.ts --check` is green.
- [x] #9 The report's back button is the round 44 pt chevron at the top left of the top bar, left of the address, 20 pt icon, on every switch value (as the mock: topBack M:6491, CSS .v4-rb M:921-923; test: mock `?report&at=option-1` and the app, same box); it keeps today's behaviour (history back, else Lookup) and stays live during a loader (RR-1357 D1; the mock ignores it, M:7011, 7030); the Back corner switch bkc (M:3199) is the 3D concepts window's own back (task-580), not this button. The chevron is drawn 44 round with the 20 pt icon inside a 48 hit box (the mock's touch targets M:1918-1920), which closes the hit:report-back comparison rows task-574 left open.
- [ ] #10 The picture card sits at the mock's size for every phone: x 16, top = bar 64 + chip band 56 + 2 (TOP M:6519), width W minus 32 (W = the host slot width: tablet 768 gives a 720 column, V21S.tablet.margin 24 M:3412, colW M:6207), SHF = round(424 x min(1, (W-32)/358)) (M:6530), height by category from reportSizing.ts (the mock's room rule M:6574; model bottom as data in mobile/src/constants/shellModelBottom.ts measured from `__v12.state().v12.CH` (header: the mock sha256 and the capture grid; the nearest row not above the window, else min(SHF, room); RR-1365 D4), task-575 replaces it), easing 0.3 s on a category change and none under Reduce Motion (setCard M:6559-6566), the page keeps 667 high below 667 and scrolls (M:3423, 1917), the height is reserved from the first draw so pictures landing later move nothing, and tests P4 and P10 (reportChecked.behaviour, reportPage.behaviour) are re-pinned; proven at heights 667, 740, 844, 932 (host slot = window less 44 above and 83 below as the mock M:1604), widths 360, 390, 768, text 100, 130, 160, 200 (scaleText M:6212-6218); mock settings ph, w, tsz.
- [ ] #11 The settings button is the 44 pt round gear at the right of the top bar, label key shell.preferences (M:6493), hidden while a loader plays where Skip takes its place (ldUi M:7991-7994, CSS M:1573-1577); the sheet is the mock's: grab bar, title from shell.preferences, close X (key summary.close), scrim tap closes, Escape closes (M:7042), Android Back closes it, slide-up 0.3 s and none under Reduce Motion, a label (key bylaw.cat.units) and a Units control `sq ft | m²` (keys build.unit and shell.unit_m2) with selected state (M:6503-6506, 7043-7045), and the note shell.more_preferences_go_here beneath it; proven on the mock with `?report&units=m2` (M:6250).
- [x] #12 Units follows FE-44: the server already sends each area figure in both units on the option (size.value plus size.unit, and size.m2 by rule area_m2). The app only switches which one is shown, with no maths. The figure is drawn as number and unit by a text split of the server string. Units changes the top bubble's size figure and the loader bubble's size figures (storyRowsOf reads oN.size.m2 in metric) (fmtArea M:6301, setUnits M:7045, fmtSz M:8049). The closing counts do not change. The choice is kept in a small store, default imperial, reset at sign-out. The tiles, lot-size lines, From above numbers and the name bubble follow in their cards. Test: ?report&units=m2 on the mock and __v12.state().bubble.figs against the app. Two different lots in one process draw their own figures.
- [x] #13 The bar is the mock's: back circle 44, address pill 48 high with the address without the city part (RR-1365 D1; the heart label and the spoken address keep it) bold 16/20 on one line cut with an ellipsis (also with the 50-character address, mock stt=long, LONG_ADDR M:9590; the app test page for `long` passes the address as the host's address prop), the lot heart (22 pt, the existing Heart icon and REPORT_HEART) inside the pill replacing the Track this lot button (M:6492, CSS M:1608-1612), pressed toggles tracked (POST, and DELETE through the existing useTrackedLotWrites().remove, with the failure line) with the pop (M:7017; not under Reduce Motion), a Tracked toast with Undo shows 4 seconds under the bar (top 70, M:7263-7264, CSS M:1474-1477) and Undo untracks (M:7014), offered only after a track and never on the already answer (RR-1365 D3), the heart is drawn on a drawn page only (as today), the gear and the Skip pill never show together; test: mock ret=a (starts tracked).
- [x] #14 The top bubble shows for the shown option (host state shownOption, the first option section the page draws in summary order (the page sends no accepted list, report-page.json:684), no bubble when there is none; task-578 drives it) its title (roof word dropped by rule, titleOf M:6289, rt=d), the option heart beside it (press rules: task-581), two figures Max build size and Total build cost with a dash and 'Not yet evaluated' where a figure is missing (figsHTML M:6644-6651; mock stt=part), the figures read the shown option's own parts (size.value, size.unit or size.m2, cost.value) under the fixed labels tile.size.label and tile.cost.label (renovation parts send Size), a dash value counting as Not yet evaluated, the roll function and its window as data (setBubble M:6655-6674); the option-change trigger is the viewer's move window, task-576 #20 and the bubble popping, none of it under Reduce Motion, width min(300, 100% minus 60), 16 px radius, top = stage top + round(10 x k); at the question screen it reads 'Existing house' (key report.existing_house) with no figures or heart; its type, padding and place step down with k = clamp(min(1, windowW/390, windowH/844) x fontScale, 0.74, 1), labels never under 10 px (bubbleK M:6556-6557; window size, not the slot's); compare reads __v12.state().bubble (M:10223).
- [x] #15 The (i) beside Total build cost opens the one-line note (key shell.cost_estimate_from_sample), closes on a tap outside (M:7012), Escape (M:7042) or Back, aria-expanded (openCostNote M:7267-7268, M:7013); cleared on an option change (M:6961).
- [x] #16 The MaxBLD wordmark sits at the picture card's bottom left, left 16, bottom 14, 800 13/16, opacity .88, never interactive (M:6469, CSS M:1324-1325); the loader's own wordmark and its fade are built (task-572); the dead `.up` class is not ported (never set in v34, read only at M:10241).
- [x] #17 Each shell literal this card draws has a page-text key: the back label (aria 'Back to the search', M:6491; existing key back.text is the spoken label today), the option heart name (existing heart.mark and heart.marked), About the total build cost (M:6649), shell.preferences, shell.more_preferences_go_here, shell.cost_estimate_from_sample, shell.undo, summary.close, bylaw.cat.units, build.unit and the m² word, the fixed screen keys tile.size.label and tile.cost.label (the mock texts Max build size and Total build cost), report.existing_house; in the screen content file, the slice and SCREEN_CONTENT_KEYS; the keys of other cards are theirs (Categories: task-578; Change options: task-576; Footprint in square feet: task-577; the rear-suite sentence: task-578). The list also holds shell.track.track_named, shell.track.tracked_named, shell.heart.save_named, shell.heart.saved_named, shell.about_total_build_cost, shell.unit_m2 (a build key would break BC2, build-animation-content.logic.test.ts:64) and untrack.failed (text from F17 tracked.remove_failed, vars {address}).
- [x] #18 The comparison harness starts the mock at the loader (`ld=1`, `lt=` ms) and at the landing (`ld=0`), not only report&hint=0&ld=0 (report-compare.mjs:36), measures the bar, bubble, wordmark and cost note through `__v12.state()` (M:10213-10245: bubble, wmk, track, v12.save, v12.cnote) and the gear and the settings sheet by DOM query (#gear, #set: they are not in state()); the ELEMENT_MAP (report-compare.mjs:83-94) gains topbar, gear, settings, topbubble, toast, costnote and wordmark (UNMAPPED_GROUPS keeps bubble for the concept name bubble, ruled open); SWITCHES width gains 768 with viewport 768 by 1024 (viewportOf; the host reserves 44 and 83 as the mock, M:1604); `long` gets an app test page and the harness route (mobile/app/(auth)/report-compare.tsx) gets inputs address, units, track state, open-settings, story and a frozen clock; loader pairs other than the bar and the gear/Skip swap are recorded 'not paired: ruled open, closes with task-576'; the tablet and text 160 and 200 are measured.
- [x] #19 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [x] #20 The checklist stages A to F are in the plan (RR-1242).
- [x] #21 The shell's Reduce Motion paths are the mock's: with the setting on (OS, or mock rm=1 / stt=rm; REDUCE M:6224) the card height changes at once (M:6560), the numbers do not roll (M:6659), the hearts do not pop (M:7015, 7017), and the sheet and toast appear without slide or fade (global rule M:243); test: mock `?report&rm=1` and the app with the setting on.
- [x] #22 The shell re-sizes as the mock does on a resize (M:10209): a change of slot, window or font scale re-derives the card, bubble and bar sizes with no remount; test: change the window size in the render and the frame equals reportSizing for the new size; reportSizing.ts is one pure function of (slot, window, fontScale).
- [ ] #23 The Escape chain is the mock's (keydown M:7042): the cost note closes first, else the settings sheet, else the panel (the panel link is task-578); a detail sheet open ignores it.
- [x] #24 The page keeps the top bar on every state screen (error, miss, loading) as the mock (S56 M:9558-9583) and the lot heart draws on a drawn page only (told to the operator).
- [x] #25 The settings sheet, the toast, the cost note and the bubble use the existing components and tokens (RR-1329): BottomSheet as the Add lot size sheet (ReportPageHost.tsx:304-319), REPORT_SHEET, H.scrim, REPORT_HEART, the Heart, X, Info, ChevronLeft icons and one added Settings icon in SurfaceRenderer.tsx ICONS; no new component file.
- [x] #26 Reuse and size: the lot heart's untrack and the Units choice are read from the same two sources in two different lots in one process (learning 4), each test shown red before the change for the right reason (learning 6).
- [x] #27 The error and not-found screens sit as the mock places them (screen and place M:9559-9570): below the top bar, from the chip band top to the tabs top, at least 200 high, content centred (glyph, heading, miss.note, back_to_search.text or retry.text); only the miss and error trees are wrapped, loading and ready do not move; test T-N1 and the set lots run shows group other 0 at nf (closes the task-574 open rows, RULING-COMPARE-7b item 1).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-565-v3. task-565, ADOPT.SHELL: the mock report frame on the phone. Lane mcshell565. The one fold of the plan review (Plan-Grounder-H4, GROUNDER-PLAN.md, 129 CONFIRMED or CONFLICT findings; RR-1365).
Cites re-read at board head 8dc8b3c0f; the code cites are unchanged since 56c67db7b (task-574 folded at c36a3c636).
Standard: docs/specs/02-web-admin/mcadopt-standard.md
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, 5,143,058 bytes, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076. M:n is a line of this file.
Domain: Cross-Domain. The mobile/ Expo source is Admin; report-compare.mjs and the generators are Backend/Pipeline.
Execution provider: claude. Reason: a verification-heavy McAdopt card; the engine is not used for McAdopt cards.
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
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "radial-gradient(120% 90% at 28% 12%, #fefefc 0%, #f4f2ee 46%, #e7e4de 100%)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "More preferences go here. Sample only."
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "The cost is an estimate, from sample figures."
The quotes above were copied with rule-lists.mjs quote. The RR-1357 D1/D5, RR-0704 item 2 and RR-1365 readings come from the card notes and the decisions file; see NOTES.

Ids claimed: MF-153, FE-76
Notes on the ids:
- MF-153 and round-294: both owner files in ~/Buildo-scratch/ids read adoption card 7, ADOPT.SHELL (planned).
- FE-76: free in the ledger; the Spec 135 header at :17 reads Next free id: FE-76.
- No migration and no D- id.
Database: adds no table, the shell reads the page the server already sends and stores only the Units choice on the phone in MMKV

## 1. Scope
Built here; each item is a row of section 10.
- (a) The top bar as the mock draws it (D6): 64 high, paper, no hairline, three controls with gaps of 10 and padding 16: the back (44 round, icon 20, 48 hit box), the address pill (48 high, holding the lot heart), the gear (44 round, 48 hit box). The back stays live during a loader (D1).
- (b) The lot heart inside the pill replaces Track this lot: POST to track, DELETE through useTrackedLotWrites.remove to untrack (retires RR-0535 Q2 A, decision (4)), the Tracked toast for 4 s at top 70 with Undo after a track only (D3), and the pop.
- (c) The gear and the settings sheet: grab bar, Preferences, close X, scrim, Units, the More preferences line. Units lives in a new persisted store, default imperial.
- (d) The picture card frame: x 16, top TOP+2, width W-32, height from reportSizing by category, reserved from the first draw, eased 0.3 s on a category change and not under Reduce Motion; the tablet column, the 667 floor with scroll, resize, and the radial gradient (O3).
- (e) The top bubble for the shown option: the title with the roof word dropped (O2), the option heart (drawn only; press rules are task-581), Max build size and Total build cost, the dash and Not yet evaluated, the roll, the pop, k scaling, and Existing house at the question screen.
- (f) The cost note. (g) The wordmark. (h) The Escape and Android Back chain. (i) The page-text keys. (j) The harness inputs and settings.
- (k) The 430 column class at reportPage.ts:66 becomes a derived maxWidth equal to colW (D7).
- (l) Proposed acceptance #27: the not-found and error screens placed as the mock places them (5.10).

Not built here, each with its owning line:
- The loader slot, Skip from the first frame, the hand-off and the option-change roll trigger: task-576 #10, #20, #21 (decision (3)).
- The opening camera (M:7836-7856): ruled open, owner task-576 (RR-1363 item 3), a ruled-open row of section 8.
- Chips, rail, panel, the one-option page, retiring the address options sheet: task-578 #8 to #11, #19, #20; task-578 #25 drives shownOption.
- The live model in the card and the end of the model-bottom table: task-575 #25 (decision (8)).
- Option heart press rules, the concept heart, the server write: task-581 #8 to #12 (task-581 #15 gives the lot heart untrack and the toast to this card).
- The question screen prompt and form: task-577 #18 (task-577 #21 gives Existing house to this card).
- Tiles, lot-size lines, From above numbers and the name bubble follow Units in their own cards (#12).
Carry-over (trap 14): the task-564 chip note moved to task-578 #8 and #9 under RR-1357 (CONFLICTS C1); this card adds the harness chips group, ruled open to task-578.

## 2. Units under FE-44
FE-44 (Spec 135 :66): "store METRIC only. The page producer sends each number pre-formatted in both units; the client only switches which is shown, with no maths".
Facts read at 8dc8b3c0f (learning 3):
- page_v21.mobile.json:1467-1469 holds the o1 size.m2 part (rule area_m2, text 248 m²); :6507-6530 holds the o4 parts drawn with the dash.
- Live pages show o1 to o4, each with an m² part. o5, o6 and o8 are hidden on live pages (project.ts:699, the ready rule of task-560); only the fixtures still carry them.
- cost.value is pending on every live option until task-277, so the cost half of the bubble is compared only on stt=part rows.
- Renovation (o7, o9 to o13) is verified on fixtures only; its M2 and M8 rows read UNVERIFIED on live data.
- The server m² value can differ by one unit from the mock on-phone multiply; that is server rounding, and the server value is drawn.
Design, with no page-table change:
- U1. The bubble reads the shown option parts: title, size.value with size.unit (imperial) or size.m2 (metric), cost.value. Its two labels are the fixed screen keys tile.size.label and tile.cost.label (renovation parts send Size); size.sub, size.suffix and cost.suffix are not drawn.
- U2. The dash flag is true when a part is pending or its value equals the null mark (key states.null_value, field-table-v34.keys.json:114); the unit is dropped and one Not yet evaluated line is drawn (figsHTML M:6644-6651).
- U3. areaSplitOf(text) in buildFrame.ts splits the server string at its last space with no arithmetic (248 m² gives 248 and m²); an empty or non-string part and the dash are never split; the whole string stays the spoken label. It is a deviations[] row under FE-45 in the mobile_parcel_detail census entry, adjudicator Plan-Grounder-H4, dated 2026-12-23 (O1).
- U4. The unit word is build.unit (sq ft, existing) or shell.unit_m2 (new, m², M:6505); a build.* key would break BC2 (build-animation-content.logic.test.ts:64).
- U5. storyRowsOf (ReportBinding.tsx:1244-1256) gains an optional units argument; in metric each loader row looks up its option section by option id and reads size.m2 through areaSplitOf with the unit shell.unit_m2; a missing section, a pending part or the dash counts as pending, and pending is taken from the summary row first. The closing counts do not change.
- U6. mobile/src/store/unitsStore.ts: Zustand with the lazy MMKV form of semiAnswersStore.ts:17, so authStore imports with no MMKV; units, setUnits, reset; default imperial; a rehydrate shape guard sends an unknown stored value to imperial; setUnits with the same value writes nothing and notifies nobody; reset() runs in clearLocalSessionState after semiAnswers (authStore.ts:128); the store joins wireStoreLogging (stateDebug.ts:237-244).
- U7. Spec 99 gets an additive dated note naming this review for the units store (99_mobile_state_architecture.md:167-178); an operator no moves it to a WF1 amendment.
- U8. The owed FE-44 lock src/tests/surfaces/report-units.logic.test.ts lands here and names the sign-out reset as the reading of RR-1311.
- U9. Cost motion: costParse and costFormat (ports of costNum and costFmt, M:6325-6326) drive the roll only (FE-45); they are tested on mobile/__tests__/fixtures/report-cost-priced.json and the mock sample form; the server cost format is UNVERIFIED until task-277.
- U10. The comparison key is the mock query units=m2 (M:6250) against the harness input units metric.
Rejected alternative: a split page rule (PAGE_RULES, parts, UNSHOWN, manifest, 40 page goldens, props, landing sample, RS-14), about +60,000 for nothing over U1 to U3.
Changed types and readers:
- storyRowsOf: optional argument; readers reportPage.behaviour and reportChecked.behaviour keep their calls.
- SurfaceActions gains optional open_settings, close_settings, set_units, toggle_cost_note, undo_track.
- ReportPageHost props gain optional units, onUnits and track.onUntrack; the host owns the Units fallback when onUnits is absent, and the harness route stays stateless (lock 5 forbids hooks).
- tracked becomes true, false or null; TrackState keeps its shape; trackButton is deleted and lotHeart replaces it.
- reportProps gains an optional shown; schemas.test.ts:434 calls it with one argument, still valid.
Flag sources (trap 8): the dash from part.kind and the null mark of the page; Units from unitsStore after rehydrate; tracked from the tracked-lots query, null until it loads.

## 3. reportSizing.ts, one pure function
mobile/src/lib/reportSizing.ts, outside the no-maths DIRS. Every number and timer of the shell lives in reportSizing.ts, buildFrame.ts, mobile/src/constants/shellModelBottom.ts or mobile/src/hooks/useReportShell.ts, never in the four binding modules that report-no-maths scans through bindings.json (its :242 expects scanModules(ROOT) to equal []); that scan runs after every commit.
Signature: reportSizing({slot:{w,h}, window:{w,h}, fontScale}) returns {W, H, colW, maxW, page:{minH, scroll}, bar, card:{x,y,w,hBy:{new,ren,rent,q},radius,grad}, bubble:{k,top,maxW,radius,padTop,hNye,hPlain,fig,unit,label,title}, toast:{top}, costNote:{gap}, wordmark, state:{top,h}, motion}. It is one pure function of the three inputs (#22): no I/O, no state; the host picks hBy by category.
SIZING, a frozen const; each number from the mock:
- column 430 (M:3423), tablet margin 24 (M:3412), colW = max(430, window.w - 48) (M:6207), W = min(slot.w, colW).
- maxW = colW, applied as a derived maxWidth to the page column, the bar, the card, the toast and the state wrapper (D7).
- minH 667; the page scrolls when H < 667 (M:3423, 1917).
- bar 64 (CSS M:920-925) plus the chip band 56 (M:928) give TOP 120 (M:6519).
- bar row (M:920-925, 1608-1612, 6492-6494): back 44 round with icon 20 (REPORT_BAR_BACK) and gear 44 round, each in a 48 hit box; address pill 48 high, text 800 16/20; gap 10; padding 16; the lot heart in the pill at REPORT_HEART.size 22, hit 48, margin -14 (M:1364).
- Skip: a 48 hit box while the drawn pill stays 32.
- SX 16, SY = TOP + 2 (M:6519, 6528-6549); SW = W - 32; SHF = round(424 x min(1, SW/358)) (M:6530).
- RAIL_H 44, RAIL_H2 96, GAP 6, MB 12, PANEL_FIX 70 (M:6519-6527); picMin = W < 370 ? 70 : 80.
- card height = min(SHF, room, modelBottom + MB), room = H - PANEL_FIX - picMin - GAP - railH - GAP - SY (M:6574, measureOnce M:6569-6630); CHQ for q (M:6627).
- bubble: refW 390, refH 844, kMin 0.74, labelMin 10 (M:3439); k = max(0.74, min(1, min(1, window.w/390, window.h/844) x fontScale)) from the window, not the slot (bubbleK M:6556); top = round(10k); maxW = min(300, card.w - 60); radius 16.
- bubble heights as data: with the NYE line and without it, top padding 4 and 2.
- type: figure 700 26/30, unit 600 13/18, labels 600 11/14, each times k, labels never below 10 (M:1307-1308, 1361-1377, 2292-2300).
- toast top 70 (M:7263); cost-note gap 6 (M:7267).
- wordmark row: left 16, bottom 14, 800 13/16, letter-spacing -.03em, colour #1d1b18 with the amber b, opacity .88, pointerEvents none (M:1324-1325).
- card radius 22; gradient stops #fefefc 0, #f4f2ee 46, #e7e4de 100, centre 28 and 12, ellipse 120 by 90 (M:1267).
- state screen, one form: top = the chip band top; height = max(200, tabs top - top) (M:9570).
- motion data: cardEaseMs 300 (M:6559-6566), sheetSlideMs 300 (M:1046-1057), toastFadeMs 220 and toastHoldMs 4000 (M:7263-7264), popMs 250 (M:1365), roll window [0, 900] (M:8517); every duration is 0 when Reduce Motion is settled and on.
Model bottom (D4): mobile/src/constants/shellModelBottom.ts, a frozen table whose header carries the mock sha256 and the capture grid (4 heights x 3 widths x 4 text sizes, from __v12.state().v12.CH, M:10213-10245), read by reportSizing: the nearest row not above the window, else min(SHF, room). task-575 #25 deletes it. The full geometry capture is the test fixture mobile/__tests__/fixtures/report-sizing.mock.json, read only by T-S1; production never reads a fixture. __v12.state() is read only by that scratch capture and the comparison tool; it is never ported.
Slot: the first-draw value is the window less 44 above and 83 below (M:6249, M:1604); the measured onLayout slot (w and h) on the drawn Box inside the existing safe-area wrapper then refines it; slotH stays for the loader; 44 and 83 are otherwise only the harness inset.
Resize (#22): the host keeps {slot, window, fontScale} from onLayout and useWindowDimensions (fontScale from it, not PixelRatio); a change re-derives every size with no remount.
Tests, mobile/__tests__/reportSizing.logic.test.ts:
- T-S1, red (expects colW 720 at 768, gets 430): every fixture row within 1 px at heights 667/740/844/932, widths 360/390/768, text 100/130/160/200; plus the off-grid phones 412x915, 393x852 and 428x926 by the nearest-row rule.
- T-S2, green both (guard): purity, same input same output.
- T-S3, red: 768 gives colW 720 and 440 gives colW 430.
- T-S4, red: H 600 gives minH 667 and scroll.
- T-S5, red: 360x667 at 100 gives k 0.790, label 10, top 8; 360x600 at 100 gives k 0.74, top 7; at 200 % k is 1 and the label 11.
- T-S6, red: every motion value is 0 with Reduce Motion settled and on, and the mock values otherwise.

## 4. Per-lot and per-option state (learning 4)
- K1. In [parcelId].tsx, saved and saveFailed (:64-65) become savedFor, failedFor and removedFor, each compared with parcelId; removedFor clears on the save 200. tracked (:75) is true, false or null: null (list not loaded) draws the heart neutral, waits or retries, and never toasts.
- K2. shownOption is host state, reset on the parcel id to the first option section the page draws in summary order (the page sends no accepted list: report-page.json:684 is empty); with none, no bubble is drawn.
- K3. A per-parcel in-flight Set (the useTrackedLots inFlight form, useTrackedLots.ts:159) covers POST, DELETE and Undo; the saving ref becomes a Set keyed by parcelId.
- K4. The toast and Undo are keyed by parcelId; an Undo for lot A pressed after lot B opens does nothing; the timer clears on unmount and on a parcel change.
- K5. costNote and settingsOpen join the BackHandler early return and its dependencies (ReportPageHost.tsx:234-239) and clear on a null view and on a parcel change.
- K6. report-card keeps a constant key and its height from the first draw; its reset is keyed on the parcel id.
- K7. Units is one global store by design; both lots read it.
T-K1, reportShell.behaviour.test.tsx, red (B reads tracked before K1): track lot A; rerender with lot B; B heart off, labelled with the B address, the bubble shows B figures; metric: each lot draws its own m²; Undo after the switch sends no DELETE for A; track, untrack, track on one lot ends tracked; a press on B while the A POST is pending posts for B; with the list not loaded the heart is neutral and no toast shows.

## 5. What the app draws
5.1 Top bar (#9, #13, #24).
- backProps (ReportBinding.tsx:1151-1177) becomes barProps({title, heart, gear, skip}); backProps stays a thin call for its readers.
- 64 high, paper H.inner, no border-b, no shadow (reportPage.ts:77); barTitle (:78) becomes 800 16/20.
- Back: a new topBackProps with REPORT_BAR_BACK (20) for the bar: a 48 hit Button holding a 44 round View and ChevronLeft at 20, spoken back.text, keeping the history-back-else-Lookup handler. backButton and REPORT_BACK stay at 22 for the See details back and the Lock.
- The pill: the address without the city part (D1), 800 16/20, numberOfLines 1 with ellipsis (LONG_ADDR M:9552, 9590); the heart label and the spoken address keep the full address.
- Right: the gear; in the loading branch (ReportPageHost.tsx:252-276) Skip takes its place; never both (ldUi M:7991-7994).
- The bar already draws on error and miss (ReportPageHost.tsx:251), so #24 is a guard (T-B4).
- 375 px: back, pill and gear fit at 64 with 48 hit boxes and the title ellipsized, also at 360 and 160 %. Tablet 768: the bar spans colW 720, centred.
5.2 Lot heart, toast, Undo (#13).
- lotHeart(state, address) replaces trackButton (:1138-1147): inside the pill, the Heart icon at REPORT_HEART.size 22 (reportPage.ts:39), hit 48, margin -14, filled and accessibilityState.selected when tracked; label {text: shell.track.track_named or shell.track.tracked_named, vars: {addr}} (syncTrack M:6919).
- Not tracked: a press runs save_lot (POST); on a 200 the toast shows tracked.text with Undo (shell.undo) at top 70, hides after toastHoldMs with a toastFadeMs fade (M:7263-7264); each show clears the pending hide timer first (clearTimeout(saveT), M:7263).
- The track route already answer (addTrackedLot, src/lib/parcels/tracked.ts:257) shows no Undo; what the HTTP body returns for already is UNVERIFIED and is read in C3.
- Undo only after a track (D3, mirroring the mock, M:7014). Dated note on Spec 126: an untrack from the heart drops the saved option and concept, as Manage Remove does.
- Tracked, or Undo: undo_track runs remove (DELETE, useTrackedLots.ts:118-152).
- Failure lines: track.failed, and untrack.failed copied from F17 tracked.remove_failed (trap 13) with vars {address} and a null-address wording; both draw as a role alert overlay at the toast top with the RR-0536 words and their testIDs kept. A failed POST leaves the heart off; a failed DELETE leaves it on.
- Haptics through mobile/src/lib/haptics.ts: lightImpact on the heart press, successNotification on a track 200, errorNotification on track.failed and untrack.failed.
- The pop is a LayoutAnimation scale over popMs (M:1364-1369), skipped under Reduce Motion. Press feedback stays the Button of the closed table; withSpring is not used, recorded in the Spec 90 dated exception (undo: wrap the press in Reanimated).
- Spec 90 dated exception, in the form of 90_mobile_engineering_protocol.md:78, pending the operator: the lot heart POST and DELETE are online-only and not queued.
- Drawn on a drawn page only (decision (7)). 375 px and tablet: the toast is card.w wide, centred.
5.3 Gear and settings (#11, #12, #25).
- The gear: a 44 round in a 48 hit Button with the one added ICONS entry, Settings (lucide-react-native), spoken shell.preferences, running open_settings with lightImpact.
- The sheet reuses the Add-lot-size BottomSheet (ReportPageHost.tsx:305-320), REPORT_SHEET (reportPage.ts:58) and H.scrim (reportPage.ts:32) through BottomSheetBackdrop with press-close; it holds the grab bar, the title shell.preferences, the close X (Icon X, spoken summary.close), the label bylaw.cat.units, a two-Button segment build.unit and shell.unit_m2 with accessibilityState.selected and unitOn/unitOff (ReportBinding.tsx:950-953) and lightImpact on change, and the line shell.more_preferences_go_here in the mock wording (D2). No new component file.
- The slide is the gorhom animationConfigs over sheetSlideMs; 0 under Reduce Motion. Escape is Android Back on the phone. Sources: CSS M:1046-1057; openSet, closeSet, setUnits M:7043-7045.
- 375 px: full width, 16 inset, 48 segment buttons. Tablet: capped at colW, centred.
5.4 Picture card (#10, #22).
- A View with testID report-card between the chip band and the page, styled {derived: sizing.card} in the labelStyles ref pattern (ReportPageHost.tsx:106-107), maxWidth colW, height set from the first draw.
- The shown option picture node moves whole, with its caption and gallery controls, into report-card until task-575; reportProps shown omits it from its section. The main picture survives a failed gallery slide, and onError still removes the Image.
- The background is an SvgXml radial gradient from the SIZING stops (O3, M:1267), radius 22; the old noted difference is deleted.
- The height eases by LayoutAnimation over cardEaseMs on a category change, called only when the Reduce Motion read is settled and off (setCard M:6559-6566).
- 375 px: width 343, SHF 406, then the room rule. Tablet: width 688, SHF 424.
5.5 Bubble (#14).
- Overlaid at the card top + round(10k), maxW min(300, card.w - 60), radius 16, the existing shadow-report-small, the .92 white fill as an inline data value, labels in report-soft.
- Title: an on-phone suffix rule over the title with the closed roof-word pair as data, anchored at the end (titleOf M:6289, rt=d), a deviations[] row under FE-45 (O2); o1 and o2 read the same until the task-578 roof chip.
- The option heart sits beside the title on a tracked lot only, host state only (FE-63), with its own testID and keys, onPress null and a disabled state, drawn only where heartButton draws (ReportBinding.tsx:420-436), spoken shell.heart.save_named or saved_named with {name}; hidden at the question screen.
- Two figures under U1 and U2; one Not yet evaluated line under the dash (M:1466, stt=part).
- Roll: rollFrame in buildFrame.ts reuses figureOf, groupDigits, eOut and rollerAt with a quartic ease (M:6655-6674); cost through U9; the last frame is the server text. useReportShell keeps the rAF id and cancels it on unmount and before a new roll. The trigger is a roll-window prop; option-change moves are task-576 #20 (pl.roll M:6971).
- The pop is sw (M:1321-1322). No motion under Reduce Motion.
- Question screen (house_details, page_house_details_open): report.existing_house, no figures, no heart (figOf M:6320-6322).
- No shown option (page_option_hidden, or a page with no option) draws no bubble.
- 375 px: k about 0.96 at 812 high. Tablet: k from the window, as the mock.
5.6 Cost note (#15). An Info Button after the cost label, spoken shell.about_total_build_cost (M:6649), accessibilityState.expanded; the note shell.cost_estimate_from_sample (mock wording, D2) at the bubble bottom + 6 (M:7267); closes on an outside tap (M:7012-7013), first on Escape or Back, and on an option change (M:6961, with task-576 #20).
5.7 Wordmark (#16). build.wordmark from the SIZING wordmark row in the card, never pressable; the dead .up class (M:1501, 10241) is not ported.
5.8 Escape and Back (#23). The BackHandler chain (ReportPageHost.tsx:234-239) gains costNote, then settingsOpen, ahead of options, sheet and detail; the panel step is task-578; an open detail sheet ignores the new steps (ds-open guard, M:7042).
5.9 Keys (#17). New in mobile_parcel_detail.content.json, texts from the mock label table (M:3284): shell.preferences, shell.more_preferences_go_here, shell.cost_estimate_from_sample, shell.undo, summary.close, bylaw.cat.units, report.existing_house, shell.track.track_named, shell.track.tracked_named, shell.heart.save_named, shell.heart.saved_named, shell.unit_m2, shell.about_total_build_cost, tile.size.label, tile.cost.label, untrack.failed (source F17). SCREEN_CONTENT_KEYS (ReportBinding.tsx:1273) gains them; the slice is regenerated (G1). The D2 texts are one content value each.
5.10 State screens (proposed #27). The mock draws error and not-found from the chip band top to the tabs, at least 200 high, centred: glyph, heading, miss.note, and back_to_search.text or retry.text (M:9559-9570). The host wraps only the miss and error trees in a View styled {derived: sizing.state} below the bar; loading and ready do not move. lifecycleProps (ReportBinding.tsx:1003) is unchanged, so no props golden moves. 375 px and tablet: a centred column, colW wide. It closes the group other nf rows of set lots (RULING-COMPARE-7b item 1).

## 6. Generators (each read from its own code)
- G1: node scripts/surfaces/emit-mobile-surfaces.mjs --write; check: the same with no flag (main :200-211). Writes mobile/src/generated/surfaces/mobile_parcel_detail.json; any other write is off-list: restore and name it (B2).
- G2: cd mobile && REPORT_PROPS_WRITE=1 npx jest __tests__/reportScreens.golden.test.ts; writer reportScreens.golden.test.ts:37-44, the props member of the 8 PAGE_STATES files (:33); check: the variable unset. It is the named writer of the member that report-page-capture carries (trap 9).
- G3: npx tsx scripts/surfaces/report-page-capture.ts --check (:264); no page table changes, so it stays current after G2.
- G4: node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/house-details-golden-capture.ts --check (header :11).
- G5: node scripts/analysis/report-schema.mjs --check (:1127-1130), M3, which includes gate RS-13 strict (report-schema.mjs:753); with it, node scripts/analysis/report-schema.mjs --dry-report, whose lines for o1 to o4, o5, o6 and o8 are pasted at C1 and at close. docs/reference/maxbld-report-v2-schema.md is its output, never hand-edited.
- G6: node scripts/surfaces/generate-surface-handbook.mjs --write after the FE-76 row and the FE-44 note; check --check. Outputs: scripts/surfaces/_schema/surface-rule-map.json and docs/specs/02-web-admin/136_mcfrontend_handbook.md, read by handbook-rule-map.logic.test.ts:377.
- G7: node scripts/generate-system-map.mjs (npm run system-map) after any spec edit; writes docs/specs/00-architecture/00_system_map.md, held by system-map.infra.test.ts:30.
- G8: node scripts/violations/generate-surface-registry.mjs --emit-descriptors after the census notes, then the same with no flag, then --check; writes the two descriptors on the Files line and docs/reports/generated/127-surface-registry.md; the review queue must not move (off-list if it does).
- Order per commit: G1 after a content edit, G2 after a reportProps edit, G6 and G7 after a spec edit, G8 after a census edit, then the G3, G4, G5 checks.
- Comparison run (not a generator; usage :11, parseArgs :434):
node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out <lane scratch dir> --set shell --card task-565
Then --set lots the same way.

## 7. Commit sequence
Red output goes in docs/reports/red-evidence/MF-153/ in the same commit. Every new test is marked red (with its failing assertion), guard, or green both. No M-n, LC-n, R-XX, INV-n or BOOT-1 token in a commit message. Each commit ends with the report-no-maths run (scanModules empty) and the option-literal-scan guard (option-literal-scan.logic.test.ts:15, BASELINE unchanged: no new o1 to o13 literal under mobile/src).
Lane first step (S4): link mobile/node_modules to /Users/brettpreston_macmini/Buildo-wt-mcadoptgen/mobile/node_modules; then G5 (RS-13 strict, green before the first edit) and the wide related run (E1).
- C0, records: docs/reports/panels/MF-153.json, alone with prereg-MF-153-1.json (round 294; every test id with its file) and the card file (O5); the lane directory docs/reports/lanes/<launch date>/mcshell565/ with TASK and NEXT.md (A1 to F1 and S1 to S6 copied in; O4).
- C1, sizing: reportSizing.ts, shellModelBottom.ts, report-sizing.mock.json, reportSizing.logic.test.ts; the FE-76 row in Spec 135 (B4), Lock T-S1, header to FE-77; G6, G7; G5 with RS-13 and the dry-report lines pasted. Each new file carries a SPEC LINK header, and Cross-Spec Dependencies are written both ways (Spec 135 and Spec 126). Red: T-S1, T-S3 to T-S6 against an export that returns the 430 column.
- C2, frame: reportPage.ts (:66 loses max-w-[430px] for the derived maxWidth; card, bubble, wordmark and state classes); ReportBinding.tsx (reportProps shown, cardProps, wordmarkProps); ReportPageHost.tsx (sizing state, the drawn-Box onLayout, report-card, LayoutAnimation, resize, the miss and error wrapper); useReportShell.ts; G2. Dated re-pins: reportScreens.golden.test.ts:589-590 to mx-auto, w-full and the gap classes with no max-w; P4 (reportChecked.behaviour :761) and P10 (reportPage.behaviour :959) assert that the panel, the shown option and the card height persist; reportPage.behaviour :898-940, the gallery test :1090-1120 and the task-525 case follow the picture into report-card.
New: T-F1, red (no report-card): the frame (card, bubble top, wordmark) equals reportSizing at 390x844, 768x1024 and the app-only 375x812 (k about 0.96), and the pill box; the wordmark has pointerEvents none and a press on it does nothing. T-F2, red: on the drawn branch a window change gives the frame of reportSizing for the new window with no remount. T-F3, red: no LayoutAnimation with the Reduce Motion read unresolved or on. T-F4, red: with no layout event the first frame is the window slot. T-F5, green both (guard): the main picture survives a failed gallery slide and onError removes the Image. T-N1, red: on miss and error the wrapper top is sizing.state.top and its height max(200, tabs top - top), content inside; loading and ready positions unchanged (guard part). T-F6, red: maxWidth colW at 440 (430) and 768 (720).
- C3, bar and lot heart: reportPage.ts (:77, :78, REPORT_BAR_BACK); ReportBinding.tsx (barProps, topBackProps, lotHeart, toastProps; trackButton deleted); ReportPageHost.tsx (the keyed toast, the alert overlay); SurfaceRenderer.tsx (undo_track); [parcelId].tsx (K1, K3, remove, Undo); keys shell.undo, shell.track.*, untrack.failed, then G1; Spec 126 dated note (D3); Spec 90 dated exceptions; census dated notes on mobile_parcel_detail and on the tracked remove contract, then G8.
Re-pins turning red: reportScreens.golden.test.ts:305-320, :324 (Skip hit 48), :638-644; reportPage.behaviour :299-320; reportScreen.mount.behaviour :314-345, with :319 re-pinned to the in-flight Set.
New: T-B1, red: POST, toast with Undo, hidden at 4220 ms, a second show clears the first timer. T-B2, red: a press while tracked sends a DELETE. T-B3, red: a DELETE 500 shows untrack.failed with the address, the null-address wording, and the heart stays on. T-B3b, red: a POST 500 shows track.failed and the heart stays off. T-B4, guard: the bar draws on loading, error, miss and page. T-B5, guard: back is live while staged and runs history back, else Lookup. T-B6, red: drawn back 44 round and gear 44 round, pill 48, Skip, each hit box 48; the See details back and the Lock stay 22. T-B7, red: the pill box (48 high, heart inside, address 800 16/20). T-B8, red: a heart press during a POST and an Undo during a DELETE send nothing. T-B9, red: the already answer shows no Undo. T-B10, red: with a failure line showing, the overlay sits at the toast top and the bar does not move. T-K1 (section 4).
- C4, gear, settings, units: SurfaceRenderer.tsx (ICONS Settings after Info; open_settings, close_settings, set_units); ReportBinding.tsx (gearButton, settingsProps); ReportPageHost.tsx (settingsOpen, the chain, the Units fallback); unitsStore.ts, the authStore.ts reset, stateDebug.ts; keys shell.preferences, shell.more_preferences_go_here, bylaw.cat.units, shell.unit_m2, summary.close, then G1; Spec 99 note (U7), Spec 135 FE-44 dated note, G6, G7; surfaceRenderer.smoke.test.tsx gains a smoke and RED pair for open_settings, close_settings, set_units, toggle_cost_note, undo_track and the Settings icon (pattern :188); SPEC LINK headers and Cross-Spec Dependencies for the store and its tests.
New: unitsStore tests, red: default; persist; a stored metric value draws metric on the first render; an unknown rehydrated value gives imperial; setUnits on the same value notifies nobody; reset twice and sign-out twice with no error and no extra notify; authStore imports with no MMKV. report-units.logic, red (U8). T-U1, red: the gear (44 round, 48 hit) opens the sheet with its grab bar; metric is selected; a scrim tap closes it; the X closes it. T-U2, red: Back closes the sheet first. T-U3, red: the gear is hidden while Skip shows. T-U4, red: no slide with Reduce Motion on. T-H6, red: the harness route without onUnits draws through the host fallback and routeProblems stays empty.
Guards: storeReset.coverage.test.ts:114-120 (floor 6), spec99.mandates.lint, surface-conformance host list :1007-1022, surfaceRenderer.smoke :238, semi-question-design.logic.test.ts:136-141.
- C5, bubble and cost note: buildFrame.ts (areaSplitOf, rollFrame, costParse, costFormat); ReportBinding.tsx (bubbleProps, costNoteProps, storyRowsOf units); ReportPageHost.tsx (shownOption, costNote); useReportShell.ts (roll rAF); keys report.existing_house, shell.cost_estimate_from_sample, shell.heart.*, shell.about_total_build_cost, tile.size.label, tile.cost.label, then G1, G2; the FE-45 deviations rows (O1, O2) in the census entry, then G8.
New: T-R1, red: areaSplitOf on 248 m², 1,234 m², the dash, an empty and a non-string part. T-R2, red: the last roll frame is the server text, the middle frames monotone. T-R3, red: costParse and costFormat on the priced fixture and the mock sample form. T-W1, red: o1 shows 2,670 sq ft then 248 m² after the switch, labels from the screen keys; a renovation case reads Max build size; the metric loader rows through areaSplitOf, with a null option and a not-evaluated option. T-W2, red: o5 (fixture-shape guard) and a shown option with the dash draw the dash and one Not yet evaluated line; o4 and o9 add the null-mark case. T-W2b, red: o4 in both units. T-W3, red: Existing house, no figures, no heart. T-W4, red: the note sits 6 below the bubble; Back closes the note before settings. T-W5, red: no roll and no pop under Reduce Motion; the rAF is cancelled on unmount and before a new roll. T-W6, red: k at 360x667 and 360x600 at 100, and at 200 %. T-W7, red: the option heart beside the shown title on a tracked lot, absent on an untracked lot, with a unique testID and no write. T-W8, red: no bubble for page_option_hidden and for a page with no option. T-W9, red: the title rule on o2, o3 pitched and o3 plain.
Guards: report-no-maths; non-null-assertion-comment.logic.test.ts:37 (5, none added); report-gallery.logic.test.ts:173-176; report-colours.logic.test.ts:50-53 and :118 (shadow-report-card stays 7: the bubble and toast use shadow-report-small); buildFrame.property.test.ts.
- C6, harness (section 8): report-compare.tsx, report-compare.mjs, report-compare.measure.ts, report-compare.logic.test.ts, report-compare.property.test.ts; Spec 98 dated note; TOOL_VERSION and ELEMENT_MAP_VERSION (:20-21).
New: T-H1, red: viewportOf tests width 768 before height l and gives 768x1024; s, t, m and l keep their heights. T-H2, red: STATE_PAGE long is page_v21 with the mock LONG_ADDR, one address fed to both sides. T-H3, red: set shell layouts. T-H4, red: loader pairs other than the bar and the gear/Skip swap read not paired: ruled open, closes with task-576; the camera row names task-576. T-H5, red: chips read ruled open, closes with task-578. Re-pins in report-compare.logic :152 (long), :129-131 (viewportOf), :140-141 (fullSet 36 to 60) and the property test, dated.
- C7, evidence, before the station (S3): --set shell and --set lots; the evidence file written once, last (trap 11), in the MF-161 form; G5 with RS-13 and the dry-report lines pasted again; REPORT.md and TRIAGE.md in the lane directory; then the station, with nothing written while it runs.
Test counts (trap 1): reportShell.behaviour and the two store tests are new files; no file pins their counts.

## 8. Comparison settings, fitted to the tool as it is now
After task-574: notPairedReason (:119) pairs storeys, lot and lane through the override; appPageOf (:137) gives no override for NO_LOT_CARRIER (miss, error, :135), marked NO_OVERRIDE_LINE; sets baseline, subset, full, lots (:146), triples (:154), SETS :427, layoutsOf :462; measure.ts inputOf (:39) carries the override. Rule 1 dated note (mcadopt-standard.md:15): a lot-dependent card runs lots and triples.
Changes:
- SWITCHES width gains 768; viewportOf tests width 768 before the height l and gives 768x1024 (the mock tests 768 first, M:3227).
- STATE_PAGE long becomes page_v21 with the address input.
- ELEMENT_MAP (:83) gains topbar, gear, settings, topbubble (its own mock selector), toast, costnote, wordmark; concepts repoints to report-card; UNMAPPED_GROUPS (:97) keeps bubble, the concept name bubble.
- measure.ts gains the shell rows from __v12.state() (bubble, wmk, track, v12.save, v12.cnote) and DOM collectors for #gear and #set, which state() does not hold.
- set shell: the subset plus states part and rm, and 768x1024 at text 100, 130, 160 and 200 across states 0, long, part, nf, err and rm (learning 7); the shell rows of o1 to o4 run on stt=part.
- mockQuery (:109) gains ld=1 with lt= for the loader pairs and ld=0 for the landing.
- report-compare.tsx gains dev-only inputs: address, units, track, openSettings, story, a frozen clock and the 44/83 inset.
The shell does not depend on the lot, so triples is not run; lots runs once, to close:
- (1) hit:report-back, 12 rows per drawn option (owner task-565, RULING-COMPARE-7b item 1): the 48 hit box (T-B6), then hit:report-back 0.
- (2) group other nf rows: proposed #27 (T-N1), then other 0 at nf.
Green at close: topbar, card, topbubble (imperial and m2), wordmark, toast, gear, settings, costnote, the state screens, and the hit rows of back, heart, gear, i and Undo.
Ruled open, with the closing card: loader pairs other than the bar and the gear/Skip swap, and the opening camera M:7836-7856 (task-576); chips and rail (task-578); card contents (task-575); the option and sheet groups (task-566, task-579, task-567); the concept name bubble (its card); cut text at text 200 (rule 2).

## 9. Newly visible on the phone (learning 10), with the mock setting
The 64 paper bar with pill, heart and gear: ?report. The Tracked toast with Undo: ?report then the heart; ?report&ret=a starts tracked. Settings and Units: ?report then the gear; ?report&units=m2. The picture card with gradient and wordmark: ?report&ph=s|m|l&w=360|390|768. The bubble and cost note: ?report then the i. Existing house: ?report&at=option-r1&hd=1. Not-found and error: stt=nf, stt=err. Tablet: w=768.

## 10. M8 behaviour table
M8 is at mcadopt-standard.md:82; whole-mock sentence :32. Row: behaviour | mock lines | setting | section | test | field. Rows 1 to 8 draw no schema field; the card fields are title, size.label, size.value, size.unit, size.m2, cost.label, cost.value and the address.
1 Bar 64 paper, three controls | M:920-925, 6460-6506 | report | 5.1 | T-B4, T-B7 | no field
2 Back 44 round, icon 20, 48 hit | M:6491, 1918-1920 | report | 5.1 | T-B6 | no field
3 Back live in the loader | M:7011; D1 | ld=1 | 5.1 | T-B5 | no field
4 Back stub toast | M:7030; back is a route (rule 10) | - | 5.1 | none, ruled | no field
5 Lot heart in the pill, track, pop, toast, Undo | M:7017, 7014, 7263-7264, 1364-1369, 1469-1478, 1608-1612 | report, ret=a | 5.2 | T-B1, T-B7, T-B8 | no field
6 Untrack and failure lines | M:7017 | ret=a | 5.2 | T-B2, T-B3, T-B3b, T-B10 | no field
7 Heart label | M:6919 | report | 5.2 | T-B1 | no field
8 Gear and settings | M:7031-7033, 7043-7044, 1046-1057 | report | 5.3 | T-U1 | no field
9 Units segment | M:7045 | units=m2 | 2, 5.3 | T-U1 | -
10 Units bubble | M:7045, 6301 | units=m2 | 2 | T-W1, T-W2b | size.m2
11 Units loader | M:8049 | units=m2&ld=1 | U5 | T-W1 | size.m2
12 Units tiles and numbers | M:7045 | - | owners per #12 | their cards | -
13 Escape chain | M:7042 | report | 5.8 | T-U2, T-W4 | -
14 Card geometry | M:6519-6549, 6569-6630 | ph, w, tsz | 3, 5.4 | T-S1, T-F1 | -
15 Card ease and gradient | M:6559-6566, 1267 | rm=1 | 5.4 | T-F3 | -
16 Tablet column | M:6207, 3412 | w=768 | 3 | T-S3, T-H1, T-F6 | -
17 Min 667 | M:3423, 1917 | ph | 3 | T-S4 | -
18 Resize | M:10209 | - | 3 | T-F2 | -
19 Text size | M:6211-6218 | tsz | 3 | T-S1 | -
20 Title drop | M:6289 | rt=d | 5.5 | T-W9 | title
21 Figures, dash, NYE | M:6644-6651, 1466 | stt=part | 5.5 | T-W2 | size.value, cost.value
22 Bubble k | M:6556-6557, 2292-2300 | w, ph, tsz | 3 | T-W6, T-S5 | -
23 Bubble top | M:6632-6637 | - | 3 | T-F1 | -
24 Roll | M:6655-6674 | ld=1 | 5.5 | T-R2, T-W5 (trigger task-576 #20) | cost.value
25 Pop | M:1321-1322 | - | 5.5 | T-W5 | -
26 Option heart in the bubble | M:6654 | - | 5.5 | T-W7 (press task-581 #12) | -
27 Existing house | M:6320-6322 | question | 5.5 | T-W3 | -
28 Cost note | M:7267-7268, 7012-7013, 6961 | report | 5.6 | T-W4 | -
29 Wordmark | M:1324-1325 | - | 5.7 | T-F1 | -
30 Dead .up | M:1501 | - | not ported | none | -
31 Skip, no gear | M:7991-7994, 1573-1577 | ld=1 | 5.1 | T-U3 (first frame task-576 #21) | -
32 State screens | M:9559-9570 | stt=nf, err | 5.10 | T-N1 | -
33 Long address, no city | M:9552, 9590 | long | 5.1 | T-H2 | address
34 Reduce Motion: card at once, no roll, no pops, sheet and toast without slide or fade (sheetSlideMs, toastFadeMs, cardEaseMs, popMs at 0) | M:243, 6224, 6560, 6659, 7015, 7017 | rm=1 | 3, 11 | T-S6, T-F3, T-U4, T-W5 | -
35 App frame 44/83 | M:1600-1612, 6249 | - | 3 | T-F4, T-H1 | -
36 Hit areas 48 | M:1918-1920 | - | 3 | T-B6 | -
37 Chips | M:928, 6861, 6260 | - | task-578 #8, #9 | task-578 | -
38 Opening camera and loader slot | M:7836-7856, 8174-8184 | ld=1 | task-576 #10 | task-576 | -
Renovation rows (o7, o9 to o13) in rows 10, 21 and 24 read UNVERIFIED on live data. The integration seat gets the whole-mock sentence and the four lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (learning 2).

## 11. Failure paths
null: applies, 2 and 5.5: a pending part or the null mark draws the dash and NYE; a missing m2 part in metric draws the dash; a null address labels the heart with track.text and untrack.failed uses its null-address wording; tracked null draws the heart neutral.
link expired: applies, 5.4, including a cached link that lapses later: the existing Image onError fallback is used; the card height is reserved, so a lapsed link moves nothing.
request fails: applies, 5.2: a POST failure shows track.failed and the heart stays off; a DELETE failure shows untrack.failed and the heart stays on; both as the alert overlay.
row absent: applies, 5.5 and 4: with no shown option there is no bubble; a lot not in the tracked list draws the heart off; the already answer shows no Undo.
user not entitled: applies, 5.2: a 403 on track or untrack follows the request-fails path; the gear and Units need no entitlement.
Reduce Motion: applies, 3, 5.2 to 5.5: no card ease, no roll, no pops, no sheet slide, no toast fade; motion only when the read (useReduceMotionRead, useParcelLookup.ts:276-285) is settled and off.
read error: applies, U6 and 5.2: an MMKV error or an unknown stored value keeps imperial; a tracked-list read error leaves tracked null, the heart neutral and no toast.

## 12. Known traps
1: applies, 7: no count pin on the new test files; the fullSet length pin is re-checked in C6.
2: applies, 6: G1, G2, G6, G7, G8 are named with their writers; G3 to G5 as checks.
3: applies, 7: commit messages carry task names and plain words only.
4: applies, cites re-read at 8dc8b3c0f after the task-574 fold.
5: not applicable, no page-table key is added or removed, so no response fixture, page golden or landing sample moves.
6: not applicable, the new source files sit in mobile/src/lib, mobile/src/store, mobile/src/hooks and mobile/src/constants/shellModelBottom.ts, outside chk3_component_globs (policy-config.json:3-8).
7: applies, 7: every red test and pin is named by file and line; guards as guards.
8: applies, 2: part.kind and the null mark; unitsStore after rehydrate; tracked from the query, null until loaded.
9: applies, G2: REPORT_PROPS_WRITE=1 at reportScreens.golden.test.ts:37-44.
10: applies, the Files list is written once, in the Description.
11: applies, C7: the comparison evidence is written once, last.
12: applies, 5.1 to 5.10 each state the 375 px and tablet layout.
13: applies, 5.2 and 5.5: the dash names states.null_value and NYE; untrack.failed names F17.
14: applies, 1: the task-564 chip note is mapped to task-578.
15: applies, 13: the standard is applied whole.

## 13. Standard, checklist, acceptance, learnings
M1 met (trap 15). M2 met at close (8; renovation UNVERIFIED on live data). M3 met: G5 with RS-13 strict at C0 and C7. M4 met (5.9; no binding of the 12 standard elements changes, because no page table moves (trap 5), so report-mock-manifest.json and field-table-v34.keys.json stay off the Files line; RS-14 in G5 proves it). M5 met at close: deleted trackButton, the 430 class, the bar hairline; reused BottomSheet, BottomSheetBackdrop, Button, Icon, Heart, X, Info, ChevronLeft, REPORT_SHEET, H.scrim, REPORT_HEART, shadow-report-small, haptics.ts and the buildFrame roll helpers; one added icon, Settings; no new component file. M6 met at close. M7 met (the capture stays in scratch). M8 met (10).
Checklist: A1 met (14). A2 met (READER CHECK). A3 met (ledger read). A4 met (decisions (1) to (9), RR-1365). A5 met. B1 met (READER CHECK; each test opened). B2 met (6). B3 met (plain Files paths, the lane REPORT.md and TRIAGE.md named). B4 met (C1). B5 met (14). B6 not applicable, no database step. B7 met (11, 12). B8 met. B9 met (FE-44, FE-45, FE-05, FE-63 RULED; FE-76 new). B10 not applicable, no migration. C1 to C6 and D1 to D5: orchestrator steps. E1 met (C0, the first step). E2 met (conflicts built on the grounder Fold text, RR-1365). E3 to E6: lane steps in NEXT.md. F1 met (NOTES).
Acceptance: #1 to #7 M1 to M7. #8 C2. #9 5.1, T-B6. #10 3, 5.4. #11 5.3, T-U1. #12 2. #13 5.1, 5.2, T-B7. #14 5.5, K2. #15 5.6. #16 5.7, T-F1. #17 5.9. #18 C6, 8. #19 10. #20 13. #21 11, row 34. #22 3, T-F2. #23 5.8. #24 5.1, T-B4. #25 5.3, M5. #26 4, T-K1. Proposed #27 5.10, T-N1.
Learnings: (1) mock code read for every frame (10, 5.5, 5.10) met. (2) whole-mock lists to the integration seat (10) met. (3) types first (2) met. (4) per-lot state keyed (4) met. (5) generator commands from their code (6) met. (6) red for the right reason, guards named (7) met. (7) a pairing change brings its settings (8) met. (8) size x 1.08, re-priced at the fold (14) met. (9) not applicable, the plan quotes no review file text. (10) newly visible (9) met.
Station learnings: S1 met, 15. S2 met, READER CHECK. S3 met, C7. S4 met, the first step. S5 met, 15. S6 met, 15.

## 14. Size by group
Review-diff characters x 1.08. Re-priced at the fold (RR-1365): 330,000 expected, 345,000 high, stop 348,000 (was 290,000 / 331,000 / 335,000).
R 122,600: reportSizing 11,000; shellModelBottom 3,000; useReportShell 6,500; unitsStore 3,000; buildFrame 5,000; ReportBinding 28,000; ReportPageHost 22,000; SurfaceRenderer 4,000; reportPage 6,000; [parcelId] 8,000; authStore 300; stateDebug 300; report-compare.tsx 4,000; report-compare.mjs 12,000; measure 7,000; content JSON 2,500.
D 31,500: Spec 90 2,500; Spec 98 3,000; Spec 99 2,000; Spec 126 3,500; Spec 135 5,000; census and contract notes 4,000; MF-153.json 3,000; prereg 3,500; NEXT, REPORT, TRIAGE, TASK 5,000.
G 31,500: props goldens 20,000; slice 3,000; handbook and rule map 4,000; system map 500; descriptors 3,000; registry 1,000.
F 12,000: report-sizing.mock.json 10,000; report-cost-priced.json 2,000.
Tests 108,000: reportSizing.logic 14,000; unitsStore 5,000; reportShell.behaviour 40,000; reportScreens.golden 7,000; reportPage.behaviour 8,000; reportScreen.mount 6,000; reportChecked 2,500; buildFrame.logic 6,000; surfaceRenderer.smoke 5,000; report-compare.logic 8,000; property 1,000; report-mobile.logic 1,500; report-units.logic 4,000.
Sum 305,600; x 1.08 = 330,048, at the expected figure. Running x 1.08: C0 9,200; C1 57,800; C2 117,200; C3 184,100; C4 225,200; C5 284,600; C6 321,300; C7 330,000. No split (RR-1238); nothing cut (RR-1221).

## 15. Lane run discipline (S1, S3, S5, S6)
- S1, after C7: the whole src/tests/property/ folder; every reader test in the READER CHECK; the G1 and G3 to G8 checks (G5 with RS-13 strict); cd mobile && npm run typecheck; the root typecheck; npm run lint for root files only (there is no phone lint).
- S3: nothing committed or written while the station runs.
- S5: one suite at a time; if ~/Buildo-scratch/SUITE.lock is held, wait and retry.
- S6: on a station failure read the fail file in ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix it rules, re-run the readers, then the station.

## CONFLICTS AND NOTES
- C1: the task-564 chip note is superseded by RR-1357 (task-578).
- C2: the address options sheet (ReportBinding.tsx:1153-1158; ReportPageHost.tsx:321-337) stays; task-578 #20 removes it.
- C3: areaSplitOf and the title rule are recorded deviations under FE-45 (O1, O2); costParse and costFormat stay UNVERIFIED for the server format until task-277; a stored-metric first-render case sits in the unitsStore tests.
- C4: standard rule 9 reads as the concept name bubble, not the top bubble.
- C5: the back stub toast is not ported.
- C6: the gradient is drawn (O3); the old flat-drawing note is retired.
- C7: the cover card stays until task-578.
- C8: Scope-Grounder-S5 decision (2) said summary twins; section 2 reads the option parts.
- C9: the 48 hit box around the 44 round back is compliant (O6, Spec 90 section 9).
- C10: motion mechanism (D5): LayoutAnimation (an API, not a component, so no closed table or pin moves) for the card ease, the toast fade and the pop; the gorhom config for the sheet; a rAF hook for the roll; UNVERIFIED on a device. Spec 90 dated exception for the JS-driven roll and ease: 30 fps, no stall over 100 ms. Fallback: one Animated entry with dated re-pins of bindings.json, the golden :303 pin and conformance :1007-1022, added to the Files line by the orchestrator first.
- C11: RR-1365 D2 and D3 are open for the operator; a no changes one content value each (D2) or adds an Undo that restores the saved option and concept (D3).
- C12: the card Description dependency reads task-572 (ADOPT.LOADER-2), a card note by the orchestrator; no plan text changes for it.

READER CHECK (the planner section, kept inside the plan so the tool reads it)
Command: node scripts/analysis/plan-readers.mjs --files "<the Files line without Files:>", at HEAD 8dc8b3c0f.
Result line: READERS at HEAD of 53 Files path(s): importer 57, test 70, snapshot or golden 2691, count or pin 176, generated output 18.
- Absent at HEAD (new): shellModelBottom.ts, reportSizing.ts, useReportShell.ts, unitsStore.ts, reportSizing.logic.test.ts, report-sizing.mock.json, report-cost-priced.json, unitsStore.test.ts, reportShell.behaviour.test.tsx, report-units.logic.test.ts, MF-153.json, prereg-MF-153-1.json, red-evidence/MF-153/, the four lane files.
- Generated outputs, each with its writer on the Files line or named: the props goldens (report-page-capture.ts; member by G2); 00_system_map.md (G7); 136_mcfrontend_handbook.md and surface-rule-map.json (G6); 127-surface-registry.md and the two descriptors (G8); maxbld-report-v2-schema.md (G5, not changed).
- unexplainedReaders, computed in memory with the lines below: unexplained 0.
Each not-changed reader that reads a changed file, opened, with the value it reads (S2):
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, scans the bindings.json modules ReportBinding, ReportPageHost, BuildAnimation, SurfaceRenderer and expects scanModules(ROOT) to equal [] (:242); all numbers and timers sit outside them; run after each commit
src/tests/surfaces/option-literal-scan.logic.test.ts: not changed, walks mobile/src (TREES :15) for o1 to o13 literals against its BASELINE; no new literal; run after each commit
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, holds surface-rule-map.json equal to buildRuleMap of the register rows (:377) and the map path (:493); G6 rewrites the map after the FE-76 row; S1 run
src/tests/system-map.infra.test.ts: not changed, holds 00_system_map.md byte-identical to the generator output (:30); G7 rewrites it; S1 run
src/tests/surface-registry.infra.test.ts: not changed, holds 127-surface-registry.md byte-identical to the census build (:113-116); G8 rewrites it after the census notes; S1 run
src/tests/parcel-tool-meter.logic.test.ts: not changed, reads the mobile_parcel_detail descriptor deviations for the MF-50 lead_gen row (:240-258); the FE-45 rows are appended and that row stays; S1 run
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, BC2 holds the build.* key set equal to its list and the slice equal to the content (:30, :64); the new key is shell.unit_m2, so the build.* set is unchanged; S1 run
src/tests/surfaces/report-colours.logic.test.ts: not changed, reads the amber, inner, buttonBorder hexes (:50-53), counts shadow-report-card in reportPage.ts at 7 (:118) and galHint small (:120); bubble and toast use shadow-report-small; S1 run
src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, reads the surfaceRenderer.smoke source for the Lot Intelligence tagline (:66-68); the new smoke pairs keep it
mobile/__tests__/storeReset.coverage.test.ts: not changed, the authStore fan-out lock: counts at least 6 stores and needs each reset in the signOut source of authStore.ts (:114-120); unitsStore gets its reset; S1 run
mobile/__tests__/stateDebug.prod.test.ts: not changed, asserts wireStoreLogging returns before subscribing in production (:125-134); the units subscribe sits after that return
mobile/__tests__/spec99.mandates.lint.test.ts: not changed, reads stateDebug.ts for __DEV__, trackRender and useDepsTracker (:103-110, :204-212) and the Spec 99 mandates (:32); all kept; S1 run
mobile/__tests__/errorBoundary.behaviour.test.tsx: not changed, mocks stateDebug dumpDiagnostics (:16), an export that stays
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, reads the mobile_parcel_detail descriptor identity.route (:30); G8 keeps the route
mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, asserts report-cats absent on loading and present on a page (:389-394); the wrapper covers only miss and error; S1 run
mobile/__tests__/buildScene.logic.test.ts: not changed, reads ENGINE_MOTION and ENGINE_SIZES of buildFrame, byte-identical; helpers are only added
mobile/__tests__/engineParity.logic.test.ts: not changed, compares buildFrame engine frames with the parity fixtures; no existing export changes
mobile/__tests__/useParcelLookup.test.ts: not changed, reads buildFrame CLOSE_AT and the page_v21 view member (:178), which G2 does not write
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, mounts the route with the page_v21 view (:35) and asserts no remount; K1 keys state with no remount; S1 run
mobile/__tests__/schemas.test.ts: not changed, calls reportProps with one argument (:434-439); shown is optional
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, mocks ReportPageHost whole (:49-52); the semi screen reads no shell value
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, renders through SurfaceRenderer, whose icons and actions only gain entries
mobile/__tests__/trackedScreens.golden.test.ts: not changed, renders the tracked goldens through SurfaceRenderer; ICONS only gains Settings
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx: not changed, reads SurfaceRenderer and the authStore user, unchanged in shape
mobile/__tests__/useTrackedLots.test.ts: not changed, tests the remove and track hooks the route calls unchanged
mobile/__tests__/useAuth.test.ts: not changed, asserts the filterStore and notificationStore resets at signOut (:175-190); one more reset leaves them true; S1 run
mobile/__tests__/useConceptHeart.hook.test.tsx: not changed, reads the authStore token for the concept heart, unchanged
src/tests/report-schema.logic.test.ts: not changed, imports drawnSha and DEFAULT_SHA_EXCLUDES of report-compare.mjs (:490-494), untouched
src/tests/surfaces/report-failure.logic.test.ts: not changed, reads the error and miss constants of reportPage.ts and the slice (:15-17); those keys stay
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, asserts select_slide in the ReportBinding source (:541), kept
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, reads the bindings.json archetypes (:255) and the host list (:1007-1022); no host component added; guard
src/tests/semi-question-design.logic.test.ts: not changed, asserts the ICONS names with ChevronLeft before Info (:135-141); Settings goes after Info; guard
src/tests/non-null-assertion-comment.logic.test.ts: not changed, pins 5 non-null assertions in ReportBinding (:37); none added; guard
src/tests/report-fields.infra.test.ts: not changed, asserts no Headline or CostCard in the route source (:73), still true
src/tests/surfaces/report-gallery.logic.test.ts: not changed, asserts the ReportPageHost broken-picture and cacheKey strings (:173-176), kept when the node moves
src/tests/surfaces/report-favourite.logic.test.ts: not changed, reads the heart.* keys (:29), not edited
src/tests/surfaces/report-page.ui.test.tsx: not changed, reads the web heart keys (:295), not edited
src/tests/parcels-lookup-page.logic.test.ts: not changed, reads the response_fixture and view members of page_v21 (:73), not written by G2
src/tests/mctest/sweep.logic.test.ts: not changed, names the page_v21 props file as an input (:35); only its props member moves; S1 run
src/tests/report-page-expiry-floor.logic.test.ts: not changed, reads expires_at in the view members (:63), not written
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, resolves every Spec 135 Lock (:18); the FE-76 Lock and the built FE-44 lock exist from C1 and C4; S1 run
src/tests/surfaces/contract-binding.logic.test.ts: not changed, reads register row status and locks (:151); the FE-76 row uses the row form; S1 run
src/tests/surfaces/render-smoke.logic.test.ts: not changed, reads register row status and locks (:161); same row form; S1 run
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, reads Spec 126 for its named notes (:17); a dated note is only appended
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, reads the Spec 126 status line and the register (:13); notes and one row only; S1 run
src/tests/mcbylaws-frontend.logic.test.ts: not changed, reads Spec 135 rows and the opening list (:279, :347); row form kept; S1 run
src/tests/mcbylaws-gate.logic.test.ts: not changed, reads the register gate rows (:566); row form and header bump kept; S1 run
src/tests/hooks-composition.infra.test.ts: not changed, reads the Spec 98 hook text (:628); the dated note is appended away from it
src/tests/consumer-parcel-lookup.infra.test.ts: not changed, reads the parcels lookup entry of contracts.json (:139), not the tracked remove entry
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, reads the search entries of contracts.json (:145), not the edited entries
src/tests/spec-notes-1b.logic.test.ts: not changed, reads its own dated notes in contracts.json (:19); the new notes are separate
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, resolves the review lists of the registry path (:38), a path rule the content does not move
Folder lines, only for readers that read no changed value:
src/tests/backlog/: not changed, these tool tests name repo paths as strings in their own fixtures and read no value of the changed files
mobile/__tests__/fixtures/: not changed, golden and situation files read by their own tests; only report-sizing.mock.json and report-cost-priced.json are written, both on the Files line
src/tests/fixtures/: not changed, page fixtures whose props member is written by G2 (on the Files line); the other members are not written
src/tests/surfaces/: not changed, the rest here (report-page.logic, screen-fixture, spec-paths, surface-goldens, surface-validate) hold path strings and read no changed value
src/tests/: not changed, the rest here cite spec paths in SPEC LINK headers or read rows this card does not change
mobile/__tests__/: not changed, the rest here (account, apiClient, appGate, notification, parcelSearch, trackedScreen.mount, the hook tests) read only the authStore token or user
Importers, one by one:
mobile/app/_layout.tsx: not changed, imports authStore for the session listener and calls wireStoreLogging once; the units subscribe is inside
mobile/app/(app)/_layout.tsx: not changed, imports authStore for the signed-in gate; no shape changes
mobile/app/(app)/index.tsx: not changed, reads the authStore user, unaltered
mobile/app/(app)/map.tsx: not changed, reads the authStore user, unaltered
mobile/app/(app)/parcel-tool/account.tsx: not changed, uses SurfaceRenderer and authStore with no report action
mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, uses SurfaceRenderer actions that stay
mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, renders its own tree; optional actions only
mobile/app/(app)/parcel-tool/index.tsx: not changed, renders the search tree and reads authStore; no shape change
mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, renders the question tree; optional actions only
mobile/app/(app)/parcel-tool/tracked.tsx: not changed, keeps its remove_lot flow; the report untrack uses the same hook
mobile/app/(app)/settings.tsx: not changed, reads authStore for sign out; the reset gains one call inside
mobile/scripts/check-spec99-matrix.mjs: not changed, checks only the section 3.1 table; the units note sits in 3.4c
mobile/src/components/ErrorBoundary.tsx: not changed, imports stateDebug dumpDiagnostics, kept
mobile/src/components/paywall/SubscriptionLoadingGuard.tsx: not changed, imports stateDebug trackRender, kept
mobile/src/components/onboarding/IncompleteBanner.tsx: not changed, reads authStore user fields, unchanged
mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, uses SurfaceRenderer and authStore for the gate only
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, reads reportPage constants and buildFrame helpers that stay
mobile/src/components/surfaces/SearchBinding.tsx: not changed, reads reportPage search styles left as they are
mobile/src/hooks/useFlightJobDetail.ts: not changed, reads the authStore token only
mobile/src/hooks/useLeadDetail.ts: not changed, reads the authStore token only
mobile/src/hooks/useParcelLookup.ts: not changed, the shell calls its useReduceMotionRead; buildFrame imports stay
mobile/src/hooks/useTrackedLots.ts: not changed, the route calls its remove; its inFlight form is copied, not changed
mobile/src/hooks/useUserProfile.ts: not changed, reads the authStore token only
mobile/src/hooks/useWallState.ts: not changed, imports SurfaceRenderer types that gain optional members
mobile/src/lib/apiClient.ts: not changed, reads the authStore token; clearLocalSessionState keeps its signature
scripts/analysis/gates/mobile-never-do.mjs: not changed, quotes the Spec 90 section 5 bullets; the dated exceptions sit outside section 5
scripts/analysis/gates/rule-map.mjs: not changed, names the rule-map path; G6 keeps the map shape
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, reads register rows as text; row form kept
scripts/surfaces/generate-surface-handbook.mjs: not changed, the G6 writer of the handbook and the rule map from the register
scripts/surfaces/house-details-golden-capture.ts: not changed, draws houseSectionProps, untouched; G4 checks it
scripts/violations/generate-surface-registry.mjs: not changed, the G8 writer of the registry and the descriptors from the census

Plan review round 1: 154 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-565/GROUNDER-PLAN.md; triage docs/reports/reviews/task-565/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded wordmark row: left 1
plan-compliance-agents-s5-1to3#2 HIGH folded motion data: cardEas
plan-compliance-agents-s5-1to3#3 HIGH folded address pill 48 high
plan-compliance-agents-s5-1to3#4 MED folded 768x1024 at text 100
plan-compliance-agents-s7-s11#1 MED folded page_v21.mobile.json
plan-compliance-agents-s7-s11#2 MED folded Every new test is ma
plan-compliance-agents-s7-s11#4 HIGH folded every duration is 0
plan-compliance-inc-1#1 HIGH folded no sheet slide, no t
plan-compliance-inc-1#2 MED folded through BottomSheetB
plan-compliance-inc-1#3 MED folded build.wordmark from
plan-compliance-inc-1#4 MED folded REPORT_SHEET, H.scri
plan-compliance-inc-1#5 MED folded DOM collectors for #
plan-compliance-inc-1#6 HIGH folded the lot heart in the
plan-compliance-mobile-90#1 MED folded the lot heart POST a
plan-compliance-mobile-90#2 MED folded Spec 90 dated except
plan-compliance-mobile-90#3 MED folded Haptics through mobi
plan-compliance-mobile-90#4 MED folded the measured onLayou
plan-compliance-mobile-98#1 HIGH folded Reduce Motion: card
plan-compliance-mobile-98#2 HIGH folded back 44 round with i
plan-compliance-mobile-98#5 MED folded gradient stops #fefe
plan-compliance-mobile-99-p1#1 HIGH folded The slide is the gor
plan-compliance-mobile-99-p1#2 MED folded T-B6, red: drawn bac
plan-compliance-mobile-99-p1#3 MED folded The background is an
plan-compliance-mobile-99-p2#1 MED folded Spec 99 gets an addi
plan-compliance-mobile-99-p2#2 HIGH folded hides after toastHol
plan-compliance-mobile-99-p2#3 HIGH folded 64 high, paper H.inn
plan-compliance-mobile-99-p2#4 MED folded set shell: the subse
plan-compliance-mobile-99-p2#7 MED folded REPORT_SHEET (report
plan-compliance-ms-1#2 HIGH folded T-U4, red: no slide
plan-compliance-ms-1#3 HIGH folded inside the pill, the
plan-compliance-ms-1#4 MED folded 29 Wordmark | M:1324
plan-compliance-ms-1#5 MED folded (shadow-report-card
plan-compliance-ms-1#6 MED folded T-H3, red: set shell
plan-compliance-ms-1#7 MED folded 15 Card ease and gra
plan-compliance-plan-protocol#1 HIGH folded (sheetSlideMs, toast
plan-compliance-plan-protocol#2 HIGH folded T-B7, red: the pill
plan-compliance-plan-protocol#3 MED folded T-U1, red: the gear
plan-compliance-plan-protocol#5 MED folded the frame (card, bub
plan-compliance-surface-136#1 MED folded on a tracked lot onl
plan-compliance-surface-136#2 HIGH folded No motion under Redu
plan-compliance-surface-136#3 MED folded a deviations[] row u
plan-engineering-eng-all#1 MED folded withSpring is not us
plan-error-paths#1 MED folded A per-parcel in-flig
plan-error-paths#2 MED folded removedFor clears on
plan-error-paths#3 MED folded T-B3b, red: a POST 5
plan-error-paths#5 MED folded useReportShell keeps
plan-ux#1 HIGH folded T-S6, T-F3, T-U4, T-
plan-ux#2 MED folded T-W7, red: the optio
plan-ux#3 MED folded No shown option (pag
plan-ux#4 HIGH folded the address pill (48
plan-ux#5 MED folded a 48 hit Button hold
plan-ux#6 MED folded The picture card wit
integration#1 HIGH folded G6: node scripts/sur
integration#2 HIGH folded The unit word is bui
integration#3 HIGH folded never in the four bi
integration#4 HIGH folded three controls with
integration#5 MED folded the .92 white fill a
integration#6 MED folded a new topBackProps w
integration#7 MED folded T-F4, red: with no l
integration#8 MED folded the nearest row not
integration#9 MED folded with vars {address}
integration#10 MED folded Its two labels are t
integration#11 MED folded or its value equals
integration#12 MED folded the saving ref becom
integration#13 MED folded C10: motion mechanis
reality-check#1 HIGH folded cost.value is pendin
reality-check#2 HIGH folded T-W2b, red: o4 in bo
reality-check#3 MED folded o5, o6 and o8 are hi
reality-check#4 MED folded size.sub, size.suffi
reality-check#5 MED folded a missing section, a
reality-check#6 MED folded o1 and o2 read the s
reality-check#7 MED folded the address without
reality-check#8 MED folded the shell rows of o1
reality-check#9 MED folded 360x600 at 100 gives
reality-check#12 MED folded the page sends no ac
reality-check#13 HIGH folded null (list not loade
regression#1 HIGH folded keys shell.preferenc
regression#2 HIGH folded that scan runs after
regression#3 HIGH folded applied as a derived
regression#4 MED folded backButton and REPOR
regression#5 HIGH folded The shown option pic
regression#6 MED folded report-card keeps a
regression#7 MED folded costNote and setting
regression#8 MED folded slotH stays for the
regression#9 MED folded called only when the
regression#10 MED folded T-B8, red: a heart p
regression#11 MED folded Undo only after a tr
regression#12 MED folded both draw as a role
regression#13 MED folded The host wraps only
regression#14 MED folded with its own testID
regression#15 MED folded Skip: a 48 hit box w
regression#16 MED folded the host owns the Un
regression#17 MED folded topbubble (its own m
plan-compliance-step-132-p1#1 HIGH folded node scripts/analysi
plan-compliance-step-132-p1#2 HIGH folded toastFadeMs 220 and
plan-compliance-step-132-p1#3 HIGH folded radius 22; the old n
plan-compliance-step-132-p1#4 MED folded pill 48, Skip, each
plan-compliance-step-132-p1#5 MED folded colour #1d1b18 with
plan-compliance-step-132-p1#7 MED folded the subset plus stat
plan-compliance-step-132-p2#1 HIGH folded 800 16/20, numberOfL
plan-compliance-step-132-p2#2 HIGH folded Reduce Motion: appli
plan-compliance-step-132-p2#3 MED folded 5.7 Wordmark (#16).
plan-compliance-step-132-p2#5 MED folded with it, node script
plan-compliance-step-132-p3#1 HIGH folded sheetSlideMs 300 (M:
plan-compliance-step-132-p3#2 HIGH folded Escape is Android Ba
plan-compliance-step-132-p3#3 MED folded filled and accessibi
plan-compliance-step-132-p3#4 MED folded the dry-report lines
plan-compliance-step-132-p3#5 MED folded the wordmark has poi
plan-compliance-step-132-p4#1 HIGH folded The lot heart inside
plan-compliance-step-132-p4#2 HIGH folded M:243, 6224, 6560, 6
plan-compliance-step-132-p4#3 MED folded it holds the grab ba
plan-compliance-step-132-p4#4 MED folded 800 13/16, letter-sp
plan-compliance-step-132-p4#5 MED folded the G1 and G3 to G8
plan-compliance-step-132-p4#6 MED folded across states 0, lon
plan-compliance-step-132-p4#7 MED folded C6: the gradient is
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

Dated note 2026-12-23 (RR-1365): the plan fold built the seven CONFLICT verdicts on the grounder Fold text: opening camera owner task-576 (ruled-open row), the dependency reads task-572, the units store row in Spec 99 is an additive dated note naming this review, areaSplitOf and the title rule are deviations rows under FE-45 (O1, O2), no Undo for a lot already tracked, o5/o6/o8 hidden on live pages with o5 kept as a fixture-shape guard, Undo only after a track (D3).

Dated note 2026-12-23 (RR-1365 item 3, OPEN FOR THE OPERATOR): the cost note and the settings note ship the mock wording (The cost is an estimate, from sample figures. / More preferences go here. Sample only.) as content values; a no changes one content value each.

Dated note 2026-12-23 (RR-1365 D3, OPEN FOR THE OPERATOR): an untrack from the lot heart drops the saved option and concept, as Manage Remove does, and Undo is offered only after a track; a no adds an Undo that restores them.

Dated note 2026-12-23 (Spec 90 exceptions, pending the operator): the lot heart POST and DELETE are online-only and not queued; the JS-driven roll and card ease run at 30 fps with no stall over 100 ms; no withSpring press scale (undo: wrap the press in Reanimated).

Dated note 2026-12-23: UNVERIFIED items carried into the lane: the HTTP body of the track route already answer, LayoutAnimation on a device, the server cost format (until task-277), renovation options on live data.

2026-12-23 taken on the board at lane launch (lane mcshell565, worktree /Users/brettpreston_macmini/Buildo-wt-mcshell565, branch wf2/mcshell565), RR-0240

2026-12-23 commit 0 (lane mcshell565): prereg-MF-153-1.json (round 294) with the panel record MF-153.json, the lane TASK and NEXT.md and the review context, before any frontend path moves. First step done: mobile/node_modules points at the full phone install; report-schema --check green (RS-13 WARN 12, no accepted option, so strict holds).

2026-12-23 C1 (sizing): reportSizing.ts (one pure function of slot, window, text size and the Reduce Motion read), shellModelBottom.ts (48 rows captured from the mock), the capture fixture, T-S1 to T-S6 red then green (docs/reports/red-evidence/MF-153/c1-red.txt); FE-76 RULED row with its lock, header FE-77, Spec 126 and 135 Cross-Spec lines both ways; G6 written, G7 no change, G5 green. Deviations from the plan text, each the mock's number (RR-1347), undo by changing one SIZING value: the bubble width is min(300, W - 60) (CSS .v11-bub-in M:1361, 100 % is the app width; the plan text read card.w - 60; the capture shows 300 at 360 wide); popMs is 300 (the v11pop animation .3s, M:1367; the plan text read 250, the .25s transition at M:1365).

2026-12-23 RR-1367 (operator, verbatim, MORNING-DECISIONS.md heading RR-1367: "1. your right -change -  it should say "The cost is an estimate" 2. keep as the mock."), sent as text by the coordinator per Spec 137 7.3: the two OPEN FOR THE OPERATOR notes of RR-1365 items 3 and 4 are now answered. Item 3: the cost note text (key shell.cost_estimate_from_sample, name kept) reads "The cost is an estimate.", and the settings sheet does not draw shell.more_preferences_go_here (title and Units only); both are ruled differences from the mock for the comparison (cite RR-1367). Item 4: the heart un-track stays as the mock (one tap, no Undo after an un-track); no change.

2026-12-23 C2 (frame): reportPage.ts column without max-w-[430px] (cap is the derived shell.column), shellCard/shellState/cardFill/cardPicture/cardWordmark/chipBand classes; ReportBinding: reportProps(view, ui, heart, shown) builds the picture card (cardProps, wordmarkProps) and moves the shown option's picture into it; with shown undefined (goldens) card is null and nothing moves; useReportShell.ts (slot, window, text size, Reduce Motion read, shown option K2, card category, LayoutAnimation on a category change only when settled and off); host: chip band 56, report-card, the miss/error state box, host minHeight under 667. T-F1 to T-F6 and T-N1 red then green (docs/reports/red-evidence/MF-153/c2-red.txt); re-pins golden :589, reportPage.behaviour picture, gallery and P10, reportChecked P4b. Deviations: T-F1's bubble-top and pill-box parts land with the bubble (C5) and the bar (C3) in the same test file, since those elements are built in those commits; grounder ruling G-C2-reduce-motion (option B, saved in the lane scratch grounders/): the three whole-module mocks of useParcelLookup gain useReduceMotionRead; Files line widened by mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx and mobile/__tests__/semiQuestionPage.behaviour.test.tsx (RR-0570 route); undo: drop the one mock line in each and the two paths.

2026-12-23 C2 committed after the Files line declared the two route tests (7cc85a103).

2026-12-23 C3 (bar and lot heart): barProps (topBackProps 44 round in a 48 hit box, ChevronLeft 20; the pill 48 with the address without the city part 800 16/20 and the lot heart; Skip hit 48), lotHeart and toastProps replace trackButton (its four classes deleted, prior text kept); undo_track in the renderer; host toast keyed by the lot with the hold timer; route K1 (sets savedFor and removedFor), K3 (in-flight Set by lot), K4; keys shell.undo, shell.track.track_named, shell.track.tracked_named, untrack.failed, untrack.address_not_published (G1); Spec 126 and Spec 90 dated notes; census notes on mobile_parcel_detail and contract_parcels_tracked_remove (G8). T-B1 to T-B10 and T-K1 red then green (docs/reports/red-evidence/MF-153/c3-red.txt); re-pins golden T4 and bar, reportPage T8, mount T8. Grounder ruling G-C3-already-and-wording: (1) the already answer has the same HTTP body as added (route.ts:111), UNVERIFIED closed, no contract change, T-B9 written as the list path never posting; (2) untrack.failed and untrack.address_not_published copied from F17 (the null-address wording 5.2 requires, not in the 5.9 list). Deviations: the REPORT text weight rule in reportScreens.golden widens to extrabold (the mock's 800, dated re-pin); the Reduce Motion read is taken by the route and passed to the host (motion prop) so the host does not load the lookup module (buildAnimation.behaviour could not load it), within ruling G-C2-reduce-motion; T-F3 drives that prop; the pop is the icon re-keyed with a LayoutAnimation scale (device UNVERIFIED); T-B5 covers the loading screen, not the staged story.

2026-12-23 C4 (gear, settings, units): the gear (Settings icon after Info in ICONS, a 44 round in a 48 hit box, spoken shell.preferences, lightImpact) in the bar on every state, hidden while Skip shows; settingsProps in the Add lot size sheet's look (REPORT_SHEET, the scrim backdrop with press-close, the grab bar), mounted only while open, slide over sheetSlideMs and none under Reduce Motion (animationConfigs, animateOnMount); Back closes it first (an open detail sheet ignores it); actions open_settings, close_settings, set_units (an unknown unit throws); unitsStore (lazy MMKV, default imperial, unknown read as imperial, same value no notify), reset in clearLocalSessionState after the semi answers, wired into wireStoreLogging; the route passes units and setUnits; the host keeps its own choice with no setter (the harness route). Keys shell.preferences, summary.close, bylaw.cat.units, shell.unit_m2 (G1). FE-44 flipped to RULED with its lock src/tests/surfaces/report-units.logic.test.ts in this commit (grounder ruling G-C4-FE44-flip, option a: the row's own text is the 2026-11-14 operator ruling; undo: restore the OWED lead and either drop the lock or add FE-44 to FLIP_PENDING with the Files line widened by register-locks-resolve.infra.test.ts). Spec 99: a dated note only, no §3.4c row (§10 needs a WF1 amendment for §3; plan U7). Tests T-U1 to T-U4, T-H6 (host and route halves), unitsStore, the smoke pair, red then green (docs/reports/red-evidence/MF-153/c4-red.txt). Deviations: (1) RR-1367 item 1: the sheet draws no shell.more_preferences_go_here line and the key is not added (a ruled difference from the mock); (2) grounder ruling G-C4-units-segment, option a: the segment uses new class strings seg, segOn, segOff copying the mock's .v4-seg (pill, 100 wide, chosen in the ink) on the same Button, not unitOn/unitOff as plan 5.3 words it (RR-1347; undo: swap back to unitOn/unitOff and record the look as a comparison red); (3) the sign-out twice case is proven as reset twice in unitsStore.test and by the reset's place in clearLocalSessionState (report-units lock 4, storeReset.coverage), not by a full sign-out mount; (4) toggle_cost_note joins the smoke pair in C5 with its action.

2026-12-23 C5 grounder ruling G-C5-null-mark (option a): the bubble's dash is the page's null mark, one home report-presentation.json states.null_value, emitted into the report slice by scripts/surfaces/emit-mobile-surfaces.mjs (the lifecycle pattern); the Files line is widened by that emitter (RR-0570 route); SCREEN_CONTENT_KEYS and reportPage.behaviour CONTENT gain the key. Undo: drop the emitter line, regenerate the slice, drop the key from both lists, revert the widening.

2026-12-23 C5 (bubble and cost note): buildFrame areaSplitOf, costParse, costFormat, rollFrame (T-R1 to T-R3, the priced fixture report-cost-priced.json; the server cost format UNVERIFIED until task-277); useReportShell bubbleOf and bubbleTitleOf (the roof-word pair as data, REPORT_TITLE_DROP), the rAF roll (id kept, cancelled on unmount and before a new roll; none under Reduce Motion) and the pop (the box re-keyed by the option, a LayoutAnimation create scale over popMs); bubbleProps (title, the option heart drawn only, the figures under tile.size.label and tile.cost.label, the null mark with one build.not_evaluated line, the (i) and the note 'The cost is an estimate.' per RR-1367 item 1, 6 under the bubble); the host's card box with the bubble over the card top, the cost note's outside-tap layer, Back closing the note first and an option change closing it; storyRowsOf with the m² word (U5); toggle_cost_note in the renderer and the smoke pair; keys report.existing_house, shell.heart.save_named, shell.heart.saved_named, shell.about_total_build_cost, tile.size.label, tile.cost.label, shell.cost_estimate_from_sample, states.null_value (G1); census deviations O1, O2 (G8). Grounder rulings: G-C5-null-mark (above); G-C5-option-hidden, option a: on page_option_hidden the bubble is o2's, never the hidden o1's (acceptance #14 and K2 over the plan's 5.5 gloss; undo: a new shownOptionOf rule, breaking the C2 tests). Deviations: (1) the bubble's dash rule also counts an empty text as the dash; (2) the Existing house form is reached only when the shown section is house_details, which no page selects until task-578 drives the shown option, so T-W3 tests bubbleOf and bubbleProps directly; (3) the cost half of the roll is tested on the fixture only (every live cost is pending); (4) the note closes on an outside tap through a layer under the card box (a tap on the card itself outside the bubble does not close it: UNVERIFIED against the mock on a device); (5) T-F3 re-pinned to count the card ease as the one update call (dated).

2026-12-23 STOP at the size line after C5 (3ff9c12fe): the review diff (check-lane-close --review-diff) measures 390,207 bytes against the stop line 348,000 (expected 330,000, high 345,000). By group: source 131,543, tests 124,049, docs and generated 100,785, records 32,341, other 1,489. C6 (the harness) and C7 (the comparison, evidence, REPORT and TRIAGE) are not built; no station run yet; no review yet. Reported to the orchestrator; waiting for its direction (no split, RR-1238; nothing cut, RR-1221).

Dated note 2026-12-23 (size overrun; RR-1369, the orchestrator decision on Size-Grounder-V7's ruling, text at ~/Buildo-scratch/lanes-20261223/mcshell565/grounders/SIZE-GROUNDER-V7.txt; RR-1238, RR-1221, mcadopt-standard E2): the review diff measured 390,207 bytes after C5 (3ff9c12fe) against the size lines of the Description (expected about 330,000, high about 345,000, stop 348,000; RR-1365). By group: source 131,543, tests 124,049, docs and generated 100,785, records 32,341, other 1,489 (net of the exempt list). Reason: the 154 review findings folded into the plan after the card was sized. New figures: expected about 450,000, stop 480,000; the lane re-measures after C6 and stops again only above 480,000. No split, nothing cut. Undo: restore the RR-1365 figures (330,000, 345,000, 348,000).

2026-12-23 C6 (the harness): the tool gains width 768 (768 by 1024 before the height l), long on page_v21 with the mock's drawn address fed to the app (one address both sides, no mock text in the repo), the shell groups in ELEMENT_MAP (concepts to report-card), SHELL_MOCK and shellPairs (viewport boxes; the bar heart as topbar#heart), set shell (42 layouts), the loader query (ld=1, lt= the checking page clock) and RULED_OPEN by grounder ruling G-C6-ruled-open (text unchanged at the lane's grounders/G-C6-ruled-open.md; undo: drop RULED_OPEN and acceptedCut). Lane choice logged: RULED_OPEN, the camera line and acceptedCut apply in set shell only, so the other sets keep their MF-147 and MF-148 tables byte for byte and a lot set rules by --ruled as task-574 did (undo: drop the set guard in ruledOpenOf and acceptedCutOf). The harness route takes address, units, track (with a shown toast), story with frozenAt, inset (44 and 83 from SIZING.frame) and openSettings (taken out; the measure presses the gear, as the route stays stateless). The measure adds the shell scenes (rest, cost note, settings, toast, m2) and the bar, bubble and strip hit rows. Spec 98 dated note. T-H1 to T-H5 red on the HEAD tool (red-evidence c6-red.txt); re-pins dated (viewportOf, fullSet 39 within 36 to 60, long, the property width values). UNVERIFIED: whether a cut at 200 % adds a line is not measured; above_side to task-576 is the grounder's inference from card titles.

2026-12-23 C6 re-pin not named in the plan's list (trap 7, logged): report-compare.logic T26 (task-574) found the take by its old text 'const { override, ...f } ='; it now matches the take that also lifts the shell inputs out before ...f, dated, prior text named; its asserts (take inside __DEV__, before the spread, every override read inside __DEV__) are unchanged.

2026-12-23 C7 Files line widened by src/tests/fixtures/report-page/props/error.mobile.json (grounder ruling G-C7-files-error-golden, text unchanged at the lane's grounders/G-C7-files-error-golden.md; RR-0570): the Retry hit box fix to 48 (G-C7-shell-rows item 8) changes one className in lifecycleProps('error'), so the error props golden's props member is rewritten by hand (the capture keeps props). This supersedes plan 5.10's 'lifecycleProps is unchanged, so no props golden moves'. Undo: revert the Files line edit, the className and this note (or revert the 48 fix).

2026-12-23 C7 Files line widened by src/tests/fixtures/report-page/props/error_lines.mobile.json (grounder ruling G-C7-files-error-lines-golden, text unchanged at the lane's grounders/; RR-0570): the checked-state error golden holds the same Retry className, so its one class is rewritten too; the earlier ruling's 'no other reader moves' missed it. Undo: revert the Files line edit, the className and this note.

2026-12-23 C7 fixes from the first shell comparison (o1, 42 layouts; grounder ruling G-C7-shell-rows, text unchanged at the lane's grounders/G-C7-shell-rows.md): the bubble's i is a 48 hit box with its vertical margin derived from the sized label line (shell.bubbleInfo; it no longer holds the bubble 3 px taller at k below 1); the wordmark's BLD tail carries 13/16 and -0.39 px (the Text default 16/24 won on the nested Text); Retry is 48. The tool: the picture card pairs as a shell row (card); RULED_DIFF records the ruled differences (cost note RR-1367 and the mock's own 44 px offset; settings RR-1367 and the 48 X; the bar heart's 48 hit box, T-B6; the state screens replacing the page; the gear on every state, a plan-level deviation); HIT_RULED_OPEN names the option openers' cards (task-579; the options opener task-566, weaker, for the orchestrator to confirm); the measure compares a host state against the mock's app frame, not the option article behind it (the 900 px rows were the tool's), and waits 1500 ms for the settings sheet. Found in passing: the C5 null mark was missing from the measure's content (every harness draw threw); fixed in this commit. Undo per item in the ruling text.

2026-12-23 station run 1 FAIL (04f62da0d; S6 grounder ruling G-STATION-1, text unchanged at the lane's grounders/G-STATION-1.md): correction to the READER CHECK lines for src/tests/surfaces/report-failure.logic.test.ts and src/tests/surfaces/report-favourite.logic.test.ts ('not changed'): both are re-pinned. Causes: C5 made the binding's buildFrame import a value import, which the web test's alias mocks did not cover (three mocks added from the real files); C2 added reportProps' 4th parameter shown and C3 made the heart call useHeart(parcelId, trackedList, tracked === true) (tracked is boolean or null until the list loads), which report-favourite pinned as text (two dated re-pins). The S2 plan check missed two readers that read phone source as text or by import. Files line widened by the two test paths (RR-0570). Test-only fix; the plan text is left as signed (an edit would change the plan hash). Undo: revert the three mocks, the two regexes, the Files line edit and this note.

2026-12-23 station run 1 fix committed (test-only, G-STATION-1): the three alias mocks in report-failure and the two dated re-pins in report-favourite; station run 2 follows.

2026-12-23 C8 (grounder ruling G-M2-SHELL-REMAINDER, text at the lane's grounders/G-M2-SHELL-REMAINDER.md), from the set shell run (210 jobs, mock v34): (1) card and wordmark 34 px short at 390 and 360 were the harness's override line sitting in flow (the slot 683, not 717); the line now sits out of flow; no ruling row. (2) The bubble at text 130 to 200 is 14 px taller than the mock's (the OS text scaling at k=1; the mock's text-size switch holds it): a ruled difference in the tool, OPEN QUESTION FOR THE OPERATOR: should the bubble text stop growing past the mock's size at large text sizes (a cap on the bubble's text scaling, about 15 lines and a test, on a later card), or keep growing with the phone's text size as now? (3) The miss and error screens follow the approved mock v34 (.v23-state M:2061-2066, RR-1193): one centred column with the 48 glyph, the heading 18/24, the note and the button (at least 200 wide) under them; this supersedes RR-0517's Back to search at the bottom for this screen and plan 5.10's 'lifecycleProps is unchanged'; the four lifecycle goldens and the task-480 item 12 pin move (dated re-pin). (4) The o4 unit opener's hit row joins task-579's option openers. Undo: per item in the ruling text.

2026-12-23 size after C8: 483,156 bytes of review diff, over RR-1369's 480,000 stop (C8 was the set shell comparison's grounded fixes: the state screens, the harness slot, two tool rows). Orchestrator decision RR-1371 (basis RR-1238, the grounded raise logged; Size-Grounder-V7's saved ruling that no tool refuses at this size; RR-1221 nothing cut): the stop is 500,000 bytes; the evidence is not trimmed. Undo: restore 480,000 and trim the red-evidence files under a grounder's ruling as task-574 did.

2026-12-24 M2 run at c539dfbbf (shell 210 jobs, lots 1320 jobs, all passed); final remainder ruled by G-M2-FINAL-REMAINDER (text at the lane's grounders/): card/wordmark at 360 ruled open to task-575 #25; o3/o7 card heights ruled open to task-578 #25; wordmark 768 text 200 and two pairing differences ruled in the evidence only (no tool change after station run 3); RED owed to a follow-up card: state screens 24 px off centre at 768, state heading/note wrap at text 130+. Acceptance #27 'other 0 at nf' not met. Evidence docs/reports/red-evidence/MF-153/m2-compare-shell.txt.

2026-12-24 C9 (acceptance #27 met on this card, orchestrator order under RR-1221, RR-0693, RR-1364, RR-1347): (1) the lot heart draws on the miss and error screens as the mock keeps its bar there (#trk visible on stt=nf/err; grounder ruling G-C9-HEART, text at the lane's grounders/), correcting G-C7 item 7a for the heart only; acceptance #24's 'the lot heart draws on a drawn page only' and plan 5.2's 'Drawn on a drawn page only (decision (7))' now read: except the miss and error screens, as the mock; loading and the checked screens draw none (T-N2). (2) the pill pads 14 left and 6 right and the 48 heart takes -16 (mock .v15-app .v4-addr M:1692, .v15-trk M:1609). (3) the state heading and note keep one line with an ellipsis (numberOfLines 1, the bar title's prop path; mock M:2064-2065). (4) the comparison harness: a host state pairs against the column (the mock's app frame, 720 centred at 768; hostContainerOf), and a mock control's own label is measured by its text, as the app's label Text. Undo: restore view !== null && at ReportPageHost.tsx:293, px-[18px] and -mr-[14px], drop numberOfLines from the three Texts, drop hostContainerOf and the control-label rule; revert T-N2, T-H5d and the re-titles.

2026-12-24 C10 (acceptance #27): the comparison harness pairs an app cut with the mock element its text paired with (the mock cuts its state lines by the same pixels, probe of v34 at tsz 130 to 200; cutWithMockOf); RULED_DIFF entries may name sets, and three rows are ruled per grounder ruling G-C9-NF-REMAINDER (text at the lane's grounders/): the state buttons' label at 100 (the mock draws 400 through its font:inherit trap, RR-1191 (9) precedent), their growth at 130 to 200 and the bar address growth at 130 to 200 (G-M2-SHELL-REMAINDER item 2, open question for the operator), states nf and err as measured. Undo: drop cutWithMockOf, the mockCut and cut fields, the sets filter and the three entries; revert T-H5e, T-H5f and the length re-pin.

2026-12-24 size: the review diff is 500,350 after C10, over the 500,000 stop; the stop is 520,000 by orchestrator decision RR-1372 (basis RR-1238, Size-Grounder-V7's saved ruling, RR-1221; evidence not trimmed). Reason: acceptance #27 met on this card. Undo: restore 500,000 and trim red-evidence under a grounder's ruling. C11: the heart keeps the mock's margin -14 (M:1609); C9's -16 overlapped the gear by 1 px (set shell at C10). Undo: -mr-[16px].

2026-12-24 acceptance #27 MET at 57bdd578f (station run 5 PASS): set lots group other 0 open at nf for every drawn option (18 ruled rows per option, each citing its rule in the tool, G-C9-NF-REMAINDER); set shell nf and err 0 open. Newly visible, outside #27: report-title cut 12 px at text 130 on nf at 390 (the address ellipsizes in the pill with the heart drawn; mock M:1936 wraps it), the checked.skip ruling's class, no tool row yet. Evidence: docs/reports/red-evidence/MF-153/m2-compare-shell.txt.

2026-12-24 output review round 1 (GROUNDER.md, Reviewer-M7, 21 findings) folded on this card (RR-1373, orchestrator decisions; lane grounder ruling G-R1-FOLD, text at the lane's grounders/). Fold A (app): review#3 the miss and error screens draw the toast and the failure line too (the heart kept as the mock, RR-1347; a not-found lot POSTs and the refusal shows the failure line; undo: gate the heart on a drawn page); review#4 a failed Tracked Lots read is untracked, null only while pending (undo: the one-armed ternary); review#21 the Units segment buttons are radios with checked (undo: role button, selected); tests T-N2b, T-U1b, the route error read; coverage tests T-U2b (review#7, RR-1373 item 2), T-W2c (review#8), T-W1c (review#18), T-W5b (review#9), two lots with the real units store (review#10), red by planted breaks.

2026-12-24 fold B (comparison tool, review#1, #2, #5, #6, #11, #12, #16; G-R1-FOLD items 1-4, 7, 8; RR-1373 item 4): the testID-absent entry names the page groups; every entry names the measures it covers (sides, text width) and centred where the ruling says the same centre; loader bar and gear rows stay judged; an unpressable app control is an unpaired row; the text-growth rows cite RR-1373 item 4 and the not-found title cut is one narrow row; set shell gains 16 phone layouts. Undo: G-R1-FOLD's per-item undo.

2026-12-24 fold C (records and tests): review#13 the schema check run strict now (o1-o4 RS-13 empty none; the 12 warnings are other cards' cells), repeated at close; review#14 and #19 the reds re-created and pasted (c4, c5, c11 evidence, dated; T-H6's red is its planted case); review#17 the remove contract is shared by the Tracked Lots page and the lot page (surfaces, consumers, varies_by_surface); review#18 the no-factor scan covers reportSizing.ts and shellModelBottom.ts (buildFrame.ts stays out, G-R1-FOLD item 9); review#20 FE-76 reads every animation duration (handbook and system map regenerated).

2026-12-24 Files line widened by docs/reports/generated/127-surface-review-queue.md (grounder ruling G-R1-FILES, RR-0570): the review#17 fix edits the census source of the remove contract, and the registry generator rewrites the queue with it (the pre-commit --check refuses a stale queue). Undo: remove the path and restore the queue, descriptor and census together.

2026-12-24 fold C carries the remove contract edit in its census source (scripts/surfaces/_schema/census/contracts.json), the emitted descriptor and the two registry reports (G-R1-FILES).

2026-12-24 output review round 1 review#7 (MED): Escape built where key events arrive (web), the mock's chain M:7042 (cost note, else settings sheet; ignored with a detail sheet open; panel step is task-578's), sharing the Back chain's first two steps; grounder ruling G-R1-ESC. Tests first (T-W4c).

2026-12-24 review#7 fix: ReportPageHost closeTop shared by Back and the web Escape listener; red evidence docs/reports/red-evidence/MF-153/r1-esc-red.txt; phone 91 suites 1804 tests pass.

2026-12-24 review#11, #12: the RR-1373 tool rows in report-compare.mjs name it as an orchestrator decision (not an operator ruling); task-575 takes a cap if the operator says cap (note on task-575 at 1ba3f6340).

2026-12-24 58-layout shell run (G-R1-SHELL58 + addenda): bar heart ruled open to task-578 (#20, options button) at text 100 on pages; heart box rows at 360 and nf/err 768 rows ruled (plan T-B6; RR-1373 item 4 orchestrator decision); text-200 rows at 360 ruled (mock frame scroll, lane probe); card and wordmark at the l height ruled open to task-575 #27; harness scales px letter-spacing with the imitated text size.

2026-12-24 G-R1-HEART360: the two RULED_DIFF heart rows bound the centre shift (centreMax 4 at 360, 160 at 768 nf/err).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcshell565, MF-153, ADOPT.SHELL): the mock's report frame on the phone: the top bar (back circle 44, address pill with the lot heart, gear 44), the settings sheet with Units (both units sent by the server, no maths), the Tracked toast with Undo, the top bubble for the shown option, the cost note "The cost is an estimate." (RR-1367 item 1), the wordmark, the error and not-found screens under the bar, reportSizing.ts (one pure function) and the 430 px column removed; Back and, on web, Escape close the cost note then the settings sheet.
Work commits: C1 to C11 as REPORT.md lists; output review fold: a9184f7f3 (app), 6dc6a220b (tool), 15b096cf6 (docs, census, spec 135), 0ccc6b92a (review#7 Escape, web), 992356539, 47c4132d6 and 2e1106c40 (comparison tool rows and harness); records 796321b55 (M2), a5c13fc17 and 855a525ca (TRIAGE, STATION.pass), 8f07d446c (FIX-CHECK.md), 2fac43fe3 (REPORT), c75eba86c (the task-575 note of 1ba3f6340 reverted; the coordinator puts it on the board card).
Size: 558,464 at 855a525ca (check-lane-close --review-diff), under the 600,000 stop (RR-1373 item 6 amended).
Station: 8 runs, 1 FAIL (run 1, 04f62da0d), 7 PASS; the last on 2e1106c40 (STATION.pass).
M3 (#3): report-schema.mjs --check at the first step and at close (c75eba86c): "report-schema current; ... RS-13 WARN (12) · RS-14 PASS · RS-15 PASS · RS-16 PASS"; --dry-report at close: o1 to o4 ready yes, RS-13 empty none; o7, o9 to o13 RS-13 empty bylaw_specs, bigger; o5, o8 bylaw_specs, above, side; o6 concepts, bylaw_specs, above, side; accepted is empty.
M5 (#5): git diff --numstat 673076fdd..c75eba86c: mobile/src +1018 -99, mobile/app +82 -21, src (outside src/tests) 0; scripts/analysis +336 -23, scripts/surfaces +79 -17. Deleted: the 430 px column class (reportPage.ts, prior value in a dated comment). Reused: BottomSheet, REPORT_SHEET, the scrim, REPORT_HEART and the existing icons; one Settings icon added to the renderer's list.
M2 (#2): shell 290 jobs (58 layouts) and lots 1320 jobs passed on 47c4132d6 (m2-compare-shell.txt); shell open o1 16, o2 16, o3 80, o4 16, o7 40, card and wordmark rows only (task-575 #26 at 360; task-578 #26 for o3 and o7); acceptance #27 met in set lots (other at nf 0 open per option). The loader start is measured in the lots set. The heart caps of 2e1106c40 were checked by an offline recompute over the 47c4132d6 tables, not a re-measurement.
#13 and #24 ticked as amended: the lot heart draws on the miss and error screens too (grounder ruling G-C9-HEART: the mock keeps it there).
Not met at the close, open as written: #10 the card height at width 360 and at the 430 px l height and for o3 and o7 (owners task-575 #26 and #27, task-578 #26); #11 the more-preferences note is not drawn by the operator's ruling RR-1367 item 2 (review#15 wontfix); #23 the panel step of the Escape chain (owner task-578 #19), and Escape is built for web only.
Text growth: the state buttons, the bar address and the not-found title grow with the phone's text size where the mock caps them at x1.15; built as is under RR-1373 item 4; the operator has since said cap it at the mock's size (RR-1374), which task-575 #28 builds.
Hand-overs: task-575 (the card's live model extents, the cap, the board note of the review); task-578 (shownOption from the chips, the options button out of the pill so the heart centres, the panel step); task-576 (the bubble change trigger).
UNVERIFIED: nothing seen on a device; the bubble's real-phone text scaling; a cut at text 200 adding a line is not measured; the wordmark letter-spacing on iOS (React Native iOS does not scale it, up to 2.34 px at text 200); Escape on a device keyboard.
Validation (the reviewer's, GROUNDER.md "## Validation"): plan none; findings, descriptors, milestone, exploit and red-green as listed there.

Review round 1: 20 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mcshell565/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcshell565/TRIAGE.md

review#1 MED fixed 6dc6a22
review#2 MED fixed 2e1106c
review#3 MED fixed a9184f7
review#4 MED fixed a9184f7
review#5 MED fixed 6dc6a22
review#6 MED fixed 6dc6a22
review#7 MED fixed 0ccc6b9
review#8 MED fixed a9184f7
review#9 MED fixed a9184f7
review#10 MED fixed a9184f7
review#11 MED fixed 796321b
review#12 MED fixed 9923565
review#13 MED fixed 15b096c
review#14 MED fixed 15b096c
<!-- SECTION:FINAL_SUMMARY:END -->
