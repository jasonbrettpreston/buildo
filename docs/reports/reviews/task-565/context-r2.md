# Review context for task-565 (no plan id) written 2026-12-23 by backlog-brief.mjs (round 2)

## Task
task-565 McAdopt card: the mock report frame on the phone: top bar with heart and settings button, settings sheet with Units, top bubble, 430 px column removed (ADOPT.SHELL; RR-1263, RR-1349, RR-1352)
status: RUNNING · milestone: m-3 · assignee: @lane-mcshell565 · labels: LANE-PHONE, McApp, McAdopt

## Description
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

Files: mobile/src/constants/reportPage.ts, mobile/src/constants/shellModelBottom.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/app/(auth)/report-compare.tsx, mobile/src/lib/buildFrame.ts, mobile/src/lib/reportSizing.ts, mobile/src/hooks/useReportShell.ts, mobile/src/store/unitsStore.ts, mobile/src/store/authStore.ts, mobile/src/lib/debug/stateDebug.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, src/tests/fixtures/report-page/props/, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_remove.descriptor.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/00-architecture/00_system_map.md, mobile/__tests__/reportSizing.logic.test.ts, mobile/__tests__/fixtures/report-sizing.mock.json, mobile/__tests__/fixtures/report-cost-priced.json, mobile/__tests__/unitsStore.test.ts, mobile/__tests__/reportShell.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/report-compare.logic.test.ts, src/tests/property/report-compare.property.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-units.logic.test.ts, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/reports/panels/MF-153.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-153-1.json, docs/reports/red-evidence/MF-153/, docs/reports/lanes/2026-12-23/mcshell565/TASK, docs/reports/lanes/2026-12-23/mcshell565/NEXT.md, docs/reports/lanes/2026-12-23/mcshell565/REPORT.md, docs/reports/lanes/2026-12-23/mcshell565/TRIAGE.md

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: applies; the frame's switch subset's evidence from ADOPT.COMPARE (text 100, 130, 160, 200; width 390, 360, 768; height s, t, m, l; state 0, long, part, rm; the loader start for the bar only) is regenerated at the current page-table sha and green, each failed pair fixed or ruled open with the card that closes it.
- #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the frame touches.
- #4 M4: the frame's words are page-text keys and its sizes are data in reportSizing.ts; no literal in a binding.
- #5 M5: lines added and removed in the three named source trees are reported, with the 430 px column named as deleted and the existing components named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the frame is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- #8 reportSizing.ts exists and the 430 px column is gone (mobile/src/constants/reportPage.ts:66); the golden pin (mobile/__tests__/reportScreens.golden.test.ts:589-590) is re-pinned with its prior value kept in a dated comment; the eight page props goldens are rewritten by REPORT_PROPS_WRITE=1 (reportScreens.golden.test.ts:36-41) and `report-page-capture.ts --check` is green.
- #9 The report's back button is the round 44 pt chevron at the top left of the top bar, left of the address, 20 pt icon, on every switch value (as the mock: topBack M:6491, CSS .v4-rb M:921-923; test: mock `?report&at=option-1` and the app, same box); it keeps today's behaviour (history back, else Lookup) and stays live during a loader (RR-1357 D1; the mock ignores it, M:7011, 7030); the Back corner switch bkc (M:3199) is the 3D concepts window's own back (task-580), not this button. The chevron is drawn 44 round with the 20 pt icon inside a 48 hit box (the mock's touch targets M:1918-1920), which closes the hit:report-back comparison rows task-574 left open.
- #10 The picture card sits at the mock's size for every phone: x 16, top = bar 64 + chip band 56 + 2 (TOP M:6519), width W minus 32 (W = the host slot width: tablet 768 gives a 720 column, V21S.tablet.margin 24 M:3412, colW M:6207), SHF = round(424 x min(1, (W-32)/358)) (M:6530), height by category from reportSizing.ts (the mock's room rule M:6574; model bottom as data in mobile/src/constants/shellModelBottom.ts measured from `__v12.state().v12.CH` (header: the mock sha256 and the capture grid; the nearest row not above the window, else min(SHF, room); RR-1365 D4), task-575 replaces it), easing 0.3 s on a category change and none under Reduce Motion (setCard M:6559-6566), the page keeps 667 high below 667 and scrolls (M:3423, 1917), the height is reserved from the first draw so pictures landing later move nothing, and tests P4 and P10 (reportChecked.behaviour, reportPage.behaviour) are re-pinned; proven at heights 667, 740, 844, 932 (host slot = window less 44 above and 83 below as the mock M:1604), widths 360, 390, 768, text 100, 130, 160, 200 (scaleText M:6212-6218); mock settings ph, w, tsz.
- #11 The settings button is the 44 pt round gear at the right of the top bar, label key shell.preferences (M:6493), hidden while a loader plays where Skip takes its place (ldUi M:7991-7994, CSS M:1573-1577); the sheet is the mock's: grab bar, title from shell.preferences, close X (key summary.close), scrim tap closes, Escape closes (M:7042), Android Back closes it, slide-up 0.3 s and none under Reduce Motion, a label (key bylaw.cat.units) and a Units control `sq ft | m²` (keys build.unit and shell.unit_m2) with selected state (M:6503-6506, 7043-7045), and the note shell.more_preferences_go_here beneath it; proven on the mock with `?report&units=m2` (M:6250).
- #12 Units follows FE-44: the server already sends each area figure in both units on the option (size.value plus size.unit, and size.m2 by rule area_m2). The app only switches which one is shown, with no maths. The figure is drawn as number and unit by a text split of the server string. Units changes the top bubble's size figure and the loader bubble's size figures (storyRowsOf reads oN.size.m2 in metric) (fmtArea M:6301, setUnits M:7045, fmtSz M:8049). The closing counts do not change. The choice is kept in a small store, default imperial, reset at sign-out. The tiles, lot-size lines, From above numbers and the name bubble follow in their cards. Test: ?report&units=m2 on the mock and __v12.state().bubble.figs against the app. Two different lots in one process draw their own figures.
- #13 The bar is the mock's: back circle 44, address pill 48 high with the address without the city part (RR-1365 D1; the heart label and the spoken address keep it) bold 16/20 on one line cut with an ellipsis (also with the 50-character address, mock stt=long, LONG_ADDR M:9590; the app test page for `long` passes the address as the host's address prop), the lot heart (22 pt, the existing Heart icon and REPORT_HEART) inside the pill replacing the Track this lot button (M:6492, CSS M:1608-1612), pressed toggles tracked (POST, and DELETE through the existing useTrackedLotWrites().remove, with the failure line) with the pop (M:7017; not under Reduce Motion), a Tracked toast with Undo shows 4 seconds under the bar (top 70, M:7263-7264, CSS M:1474-1477) and Undo untracks (M:7014), offered only after a track and never on the already answer (RR-1365 D3), the heart is drawn on a drawn page only (as today), the gear and the Skip pill never show together; test: mock ret=a (starts tracked).
- #14 The top bubble shows for the shown option (host state shownOption, the first option section the page draws in summary order (the page sends no accepted list, report-page.json:684), no bubble when there is none; task-578 drives it) its title (roof word dropped by rule, titleOf M:6289, rt=d), the option heart beside it (press rules: task-581), two figures Max build size and Total build cost with a dash and 'Not yet evaluated' where a figure is missing (figsHTML M:6644-6651; mock stt=part), the figures read the shown option's own parts (size.value, size.unit or size.m2, cost.value) under the fixed labels tile.size.label and tile.cost.label (renovation parts send Size), a dash value counting as Not yet evaluated, the roll function and its window as data (setBubble M:6655-6674); the option-change trigger is the viewer's move window, task-576 #20 and the bubble popping, none of it under Reduce Motion, width min(300, 100% minus 60), 16 px radius, top = stage top + round(10 x k); at the question screen it reads 'Existing house' (key report.existing_house) with no figures or heart; its type, padding and place step down with k = clamp(min(1, windowW/390, windowH/844) x fontScale, 0.74, 1), labels never under 10 px (bubbleK M:6556-6557; window size, not the slot's); compare reads __v12.state().bubble (M:10223).
- #15 The (i) beside Total build cost opens the one-line note (key shell.cost_estimate_from_sample), closes on a tap outside (M:7012), Escape (M:7042) or Back, aria-expanded (openCostNote M:7267-7268, M:7013); cleared on an option change (M:6961).
- #16 The MaxBLD wordmark sits at the picture card's bottom left, left 16, bottom 14, 800 13/16, opacity .88, never interactive (M:6469, CSS M:1324-1325); the loader's own wordmark and its fade are built (task-572); the dead `.up` class is not ported (never set in v34, read only at M:10241).
- #17 Each shell literal this card draws has a page-text key: the back label (aria 'Back to the search', M:6491; existing key back.text is the spoken label today), the option heart name (existing heart.mark and heart.marked), About the total build cost (M:6649), shell.preferences, shell.more_preferences_go_here, shell.cost_estimate_from_sample, shell.undo, summary.close, bylaw.cat.units, build.unit and the m² word, the fixed screen keys tile.size.label and tile.cost.label (the mock texts Max build size and Total build cost), report.existing_house; in the screen content file, the slice and SCREEN_CONTENT_KEYS; the keys of other cards are theirs (Categories: task-578; Change options: task-576; Footprint in square feet: task-577; the rear-suite sentence: task-578). The list also holds shell.track.track_named, shell.track.tracked_named, shell.heart.save_named, shell.heart.saved_named, shell.about_total_build_cost, shell.unit_m2 (a build key would break BC2, build-animation-content.logic.test.ts:64) and untrack.failed (text from F17 tracked.remove_failed, vars {address}).
- #18 The comparison harness starts the mock at the loader (`ld=1`, `lt=` ms) and at the landing (`ld=0`), not only report&hint=0&ld=0 (report-compare.mjs:36), measures the bar, bubble, wordmark and cost note through `__v12.state()` (M:10213-10245: bubble, wmk, track, v12.save, v12.cnote) and the gear and the settings sheet by DOM query (#gear, #set: they are not in state()); the ELEMENT_MAP (report-compare.mjs:83-94) gains topbar, gear, settings, topbubble, toast, costnote and wordmark (UNMAPPED_GROUPS keeps bubble for the concept name bubble, ruled open); SWITCHES width gains 768 with viewport 768 by 1024 (viewportOf; the host reserves 44 and 83 as the mock, M:1604); `long` gets an app test page and the harness route (mobile/app/(auth)/report-compare.tsx) gets inputs address, units, track state, open-settings, story and a frozen clock; loader pairs other than the bar and the gear/Skip swap are recorded 'not paired: ruled open, closes with task-576'; the tablet and text 160 and 200 are measured.
- #19 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- #20 The checklist stages A to F are in the plan (RR-1242).
- #21 The shell's Reduce Motion paths are the mock's: with the setting on (OS, or mock rm=1 / stt=rm; REDUCE M:6224) the card height changes at once (M:6560), the numbers do not roll (M:6659), the hearts do not pop (M:7015, 7017), and the sheet and toast appear without slide or fade (global rule M:243); test: mock `?report&rm=1` and the app with the setting on.
- #22 The shell re-sizes as the mock does on a resize (M:10209): a change of slot, window or font scale re-derives the card, bubble and bar sizes with no remount; test: change the window size in the render and the frame equals reportSizing for the new size; reportSizing.ts is one pure function of (slot, window, fontScale).
- #23 The Escape chain is the mock's (keydown M:7042): the cost note closes first, else the settings sheet, else the panel (the panel link is task-578); a detail sheet open ignores it.
- #24 The page keeps the top bar on every state screen (error, miss, loading) as the mock (S56 M:9558-9583) and the lot heart draws on a drawn page only (told to the operator).
- #25 The settings sheet, the toast, the cost note and the bubble use the existing components and tokens (RR-1329): BottomSheet as the Add lot size sheet (ReportPageHost.tsx:304-319), REPORT_SHEET, H.scrim, REPORT_HEART, the Heart, X, Info, ChevronLeft icons and one added Settings icon in SurfaceRenderer.tsx ICONS; no new component file.
- #26 Reuse and size: the lot heart's untrack and the Units choice are read from the same two sources in two different lots in one process (learning 4), each test shown red before the change for the right reason (learning 6).
- #27 The error and not-found screens sit as the mock places them (screen and place M:9559-9570): below the top bar, from the chip band top to the tabs top, at least 200 high, content centred (glyph, heading, miss.note, back_to_search.text or retry.text); only the miss and error trees are wrapped, loading and ready do not move; test T-N1 and the set lots run shows group other 0 at nf (closes the task-574 open rows, RULING-COMPARE-7b item 1).

## Implementation Plan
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

#### 1. Scope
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

#### 2. Units under FE-44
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

#### 3. reportSizing.ts, one pure function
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

#### 4. Per-lot and per-option state (learning 4)
- K1. In [parcelId].tsx, saved and saveFailed (:64-65) become savedFor, failedFor and removedFor, each compared with parcelId; removedFor clears on the save 200. tracked (:75) is true, false or null: null (list not loaded) draws the heart neutral, waits or retries, and never toasts.
- K2. shownOption is host state, reset on the parcel id to the first option section the page draws in summary order (the page sends no accepted list: report-page.json:684 is empty); with none, no bubble is drawn.
- K3. A per-parcel in-flight Set (the useTrackedLots inFlight form, useTrackedLots.ts:159) covers POST, DELETE and Undo; the saving ref becomes a Set keyed by parcelId.
- K4. The toast and Undo are keyed by parcelId; an Undo for lot A pressed after lot B opens does nothing; the timer clears on unmount and on a parcel change.
- K5. costNote and settingsOpen join the BackHandler early return and its dependencies (ReportPageHost.tsx:234-239) and clear on a null view and on a parcel change.
- K6. report-card keeps a constant key and its height from the first draw; its reset is keyed on the parcel id.
- K7. Units is one global store by design; both lots read it.
T-K1, reportShell.behaviour.test.tsx, red (B reads tracked before K1): track lot A; rerender with lot B; B heart off, labelled with the B address, the bubble shows B figures; metric: each lot draws its own m²; Undo after the switch sends no DELETE for A; track, untrack, track on one lot ends tracked; a press on B while the A POST is pending posts for B; with the list not loaded the heart is neutral and no toast shows.

#### 5. What the app draws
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

#### 6. Generators (each read from its own code)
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

#### 7. Commit sequence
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

#### 8. Comparison settings, fitted to the tool as it is now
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

#### 9. Newly visible on the phone (learning 10), with the mock setting
The 64 paper bar with pill, heart and gear: ?report. The Tracked toast with Undo: ?report then the heart; ?report&ret=a starts tracked. Settings and Units: ?report then the gear; ?report&units=m2. The picture card with gradient and wordmark: ?report&ph=s|m|l&w=360|390|768. The bubble and cost note: ?report then the i. Existing house: ?report&at=option-r1&hd=1. Not-found and error: stt=nf, stt=err. Tablet: w=768.

#### 10. M8 behaviour table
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

#### 11. Failure paths
null: applies, 2 and 5.5: a pending part or the null mark draws the dash and NYE; a missing m2 part in metric draws the dash; a null address labels the heart with track.text and untrack.failed uses its null-address wording; tracked null draws the heart neutral.
link expired: applies, 5.4, including a cached link that lapses later: the existing Image onError fallback is used; the card height is reserved, so a lapsed link moves nothing.
request fails: applies, 5.2: a POST failure shows track.failed and the heart stays off; a DELETE failure shows untrack.failed and the heart stays on; both as the alert overlay.
row absent: applies, 5.5 and 4: with no shown option there is no bubble; a lot not in the tracked list draws the heart off; the already answer shows no Undo.
user not entitled: applies, 5.2: a 403 on track or untrack follows the request-fails path; the gear and Units need no entitlement.
Reduce Motion: applies, 3, 5.2 to 5.5: no card ease, no roll, no pops, no sheet slide, no toast fade; motion only when the read (useReduceMotionRead, useParcelLookup.ts:276-285) is settled and off.
read error: applies, U6 and 5.2: an MMKV error or an unknown stored value keeps imperial; a tracked-list read error leaves tracked null, the heart neutral and no toast.

#### 12. Known traps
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

#### 13. Standard, checklist, acceptance, learnings
M1 met (trap 15). M2 met at close (8; renovation UNVERIFIED on live data). M3 met: G5 with RS-13 strict at C0 and C7. M4 met (5.9; no binding of the 12 standard elements changes, because no page table moves (trap 5), so report-mock-manifest.json and field-table-v34.keys.json stay off the Files line; RS-14 in G5 proves it). M5 met at close: deleted trackButton, the 430 class, the bar hairline; reused BottomSheet, BottomSheetBackdrop, Button, Icon, Heart, X, Info, ChevronLeft, REPORT_SHEET, H.scrim, REPORT_HEART, shadow-report-small, haptics.ts and the buildFrame roll helpers; one added icon, Settings; no new component file. M6 met at close. M7 met (the capture stays in scratch). M8 met (10).
Checklist: A1 met (14). A2 met (READER CHECK). A3 met (ledger read). A4 met (decisions (1) to (9), RR-1365). A5 met. B1 met (READER CHECK; each test opened). B2 met (6). B3 met (plain Files paths, the lane REPORT.md and TRIAGE.md named). B4 met (C1). B5 met (14). B6 not applicable, no database step. B7 met (11, 12). B8 met. B9 met (FE-44, FE-45, FE-05, FE-63 RULED; FE-76 new). B10 not applicable, no migration. C1 to C6 and D1 to D5: orchestrator steps. E1 met (C0, the first step). E2 met (conflicts built on the grounder Fold text, RR-1365). E3 to E6: lane steps in NEXT.md. F1 met (NOTES).
Acceptance: #1 to #7 M1 to M7. #8 C2. #9 5.1, T-B6. #10 3, 5.4. #11 5.3, T-U1. #12 2. #13 5.1, 5.2, T-B7. #14 5.5, K2. #15 5.6. #16 5.7, T-F1. #17 5.9. #18 C6, 8. #19 10. #20 13. #21 11, row 34. #22 3, T-F2. #23 5.8. #24 5.1, T-B4. #25 5.3, M5. #26 4, T-K1. Proposed #27 5.10, T-N1.
Learnings: (1) mock code read for every frame (10, 5.5, 5.10) met. (2) whole-mock lists to the integration seat (10) met. (3) types first (2) met. (4) per-lot state keyed (4) met. (5) generator commands from their code (6) met. (6) red for the right reason, guards named (7) met. (7) a pairing change brings its settings (8) met. (8) size x 1.08, re-priced at the fold (14) met. (9) not applicable, the plan quotes no review file text. (10) newly visible (9) met.
Station learnings: S1 met, 15. S2 met, READER CHECK. S3 met, C7. S4 met, the first step. S5 met, 15. S6 met, 15.

#### 14. Size by group
Review-diff characters x 1.08. Re-priced at the fold (RR-1365): 330,000 expected, 345,000 high, stop 348,000 (was 290,000 / 331,000 / 335,000).
R 122,600: reportSizing 11,000; shellModelBottom 3,000; useReportShell 6,500; unitsStore 3,000; buildFrame 5,000; ReportBinding 28,000; ReportPageHost 22,000; SurfaceRenderer 4,000; reportPage 6,000; [parcelId] 8,000; authStore 300; stateDebug 300; report-compare.tsx 4,000; report-compare.mjs 12,000; measure 7,000; content JSON 2,500.
D 31,500: Spec 90 2,500; Spec 98 3,000; Spec 99 2,000; Spec 126 3,500; Spec 135 5,000; census and contract notes 4,000; MF-153.json 3,000; prereg 3,500; NEXT, REPORT, TRIAGE, TASK 5,000.
G 31,500: props goldens 20,000; slice 3,000; handbook and rule map 4,000; system map 500; descriptors 3,000; registry 1,000.
F 12,000: report-sizing.mock.json 10,000; report-cost-priced.json 2,000.
Tests 108,000: reportSizing.logic 14,000; unitsStore 5,000; reportShell.behaviour 40,000; reportScreens.golden 7,000; reportPage.behaviour 8,000; reportScreen.mount 6,000; reportChecked 2,500; buildFrame.logic 6,000; surfaceRenderer.smoke 5,000; report-compare.logic 8,000; property 1,000; report-mobile.logic 1,500; report-units.logic 4,000.
Sum 305,600; x 1.08 = 330,048, at the expected figure. Running x 1.08: C0 9,200; C1 57,800; C2 117,200; C3 184,100; C4 225,200; C5 284,600; C6 321,300; C7 330,000. No split (RR-1238); nothing cut (RR-1221).

#### 15. Lane run discipline (S1, S3, S5, S6)
- S1, after C7: the whole src/tests/property/ folder; every reader test in the READER CHECK; the G1 and G3 to G8 checks (G5 with RS-13 strict); cd mobile && npm run typecheck; the root typecheck; npm run lint for root files only (there is no phone lint).
- S3: nothing committed or written while the station runs.
- S5: one suite at a time; if ~/Buildo-scratch/SUITE.lock is held, wait and retry.
- S6: on a station failure read the fail file in ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix it rules, re-run the readers, then the station.

#### CONFLICTS AND NOTES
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0536 Card 3: the three added sentences approved — "Q4 approved. Is the artifact with frame 14 for the tracked lots up to date on the other frames?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2766)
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
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open (names RR-0535) — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0536 Card 3: the three added sentences approved (names RR-0536) — "Q4 approved. Is the artifact with frame 14 for the tracked lots up to date on the other frames?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2766)

## Prior reviews and lane reports
### task-565 (this task)
- docs/reports/reviews/task-565/FINDINGS-PLAN.md
- docs/reports/reviews/task-565/FOLD-CHECK-2.md
- docs/reports/reviews/task-565/FOLD-CHECK.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-565/GROUNDER-PLAN.md
- docs/reports/reviews/task-565/READERS-PLAN.md
- docs/reports/reviews/task-565/TRIAGE-PLAN.md
- docs/reports/reviews/task-565/seat-integration-1.md
- docs/reports/reviews/task-565/seat-reality-check-1.md
- docs/reports/reviews/task-565/seat-regression-1.md
- docs/reports/lanes/2026-12-22/mcadoptmanifest/REPORT.md (lane report naming task-565)
- docs/reports/lanes/2026-12-23/mclotset574/REPORT.md (lane report naming task-565)
### task-572 (dependency)
- docs/reports/reviews/task-572/FINDINGS-PLAN.md
- docs/reports/reviews/task-572/FOLD-CHECK-2.md
- docs/reports/reviews/task-572/FOLD-CHECK.md
- docs/reports/reviews/task-572/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-572/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-572/GROUNDER-PLAN.md
- docs/reports/reviews/task-572/READERS-PLAN.md
- docs/reports/reviews/task-572/TRIAGE-PLAN.md
- docs/reports/reviews/task-572/seat-integration-1.md
- docs/reports/reviews/task-572/seat-reality-check-1.md
- docs/reports/reviews/task-572/seat-regression-1.md
- docs/reports/lanes/2026-12-23/mcloader572/REPORT.md (lane report naming task-572)

## Dependencies
- task-572 McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip, the wrapping check list, the closing with its three numbers and lock marks, and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330) · status: BUILT
  final summary: Built (lane mcloader572, MF-159, ADOPT.LOADER-2): the phone report's loader drawn as the mock v34 draws it: the bubble by phone size (SIZE.of classes 1 to 3) with the address starter and the working word on the Trade plan; the opening's intro and the progress band; the check list by phone height (3, 2 or 0 rows, one line each); the tick, Achieved, the Max Build label and the Mock 10 cover deleted; the closing at 35.3 s (CLOSE_AT): the report card grows over the stage with the brand line, the ready line, the headline, the three server counts (a locked count above 0 dimmed with Lock and Locked, 0 dimmed with no chip) and View report with the dates line; the Skip pill in the top bar from the server's after_ms, which ends the story at once and goes to the closing once the page is in; Reduce Motion: the house at rest, the still list and the end-area View report, no Skip and no closing.

Work commits: C0 04912c28e, C1 3bc7c0613, C2 da09fd0b9, C3a 27ba6fc0b (evidence trimmed 2f4e1678a), C3b 33ab8e643, C4 fba736982, C5 c917784bb, C6 c5d145c64; station fixes b7c745fd7 (engine parity: SIZE.of's record restored, SIZE.kOf) and 463434b5c (surface conformance C-2b: ellipsizeMode as a prop object); records d7ffb72dd, review inputs 3b7898a8e (in-out-single.txt, 329,737 bytes over 47 files); grounder file 3142d8649; review fix c9fd51871; round records d768d710e (STATION.pass, FIX-CHECK.md) and dab86d631 (TRIAGE.md).
Size: 341,600 at c9fd51871 (check-lane-close --review-diff), over the 315,000 report line from C6 on, under the 345,000 stop.
Station: FAIL c5d145c64 (engineParity), FAIL b7c745fd7 (surface-conformance C-2b), PASS 463434b5c, PASS c9fd51871.
M5 (#5): mobile/src +672 -308, src/lib 0, src/components 0 (git diff --numstat 76bfe948e..c9fd51871); mobile/app +7 -2, scripts/surfaces +46 -8. Deleted: the cover tree, the cover helpers and keys, most of the BUILD_STAGE cover block, the tick, the Achieved forms and the Max Build label. Reused: COMPONENTS (View, Text, Button, Icon, SvgXml), the end area's classes, the page box class (closeLayer by reference), the Track and report tokens.
M3 (#3): report-schema.mjs --check exit 0 at the first step (m3-first.txt) and at close (docs/reports/lanes/2026-12-23/mcloader572/m3-close.txt): RS-13 WARN (12), RS-14 PASS; accepted is empty.
task-545 (#8): its acceptance lines 5 to 11 are answered not applicable, citing task-572, which supersedes its item 3; the tick of #8 waits for task-545's own close (owner task-545).
Not met at the close: #18 as written: at text scale above 1 the working word stays on the size line, cut with an ellipsis, by the ruled departure of plan section 14 item 3 (the reviewer dropped it as settled); the undo is in section 14. Nothing is claimed as seen on a device: the operator's phone walk (plan section 13) is owed.
Departures (NEXT.md, each E2, reversible): T14, T10 to T13 and the T40 remount in reportChecked.behaviour; listSizeOf kept; BA7, BA16, BA19, BA21, BA24, BA8 and BA9 re-pins outside plan section 7; the route does not add onOpen to the story object; the card's Files line widened (dated note) for the entitlement call-site cite moved to :362 by review#4.
Hand-overs: task-537 passes the unlocked kind (CLOSE_KINDS unlocked) and owns the renovation headline and button words; task-545 answers its lines 5 to 11; task-565 is the next card that edits useParcelLookup.ts and the route.
UNVERIFIED on a device: the intro's fade drawn as three layered fills, the Skip pill, the closing chip, adjustsFontSizeToFit of the working word, the closing grow at three heights, 200 percent text.
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: rows T1 to T42 read; T13, T16, T20, T41 gaps became findings 1, 7 and 8.
- findings: ReportPageHost.tsx:250, buildFrame.ts:630, BuildAnimation.tsx:175 and 206, useParcelLookup.ts:180, [parcelId].tsx:84, reportPage.ts:88, 481, 492 and 544, build-animation-content.logic.test.ts:166, buildAnimation.behaviour.test.tsx:707.
- descriptors: none. ... (cut; read the rest in backlog/tasks/task-572 - McAdopt-card-the-mocks-loader-drawn-on-the-phone-report-bubble-sizes-Skip-the-wrapping-check-list-the-closing-with-its-three-numbers-and-lock-marks-and-the-closing-timings-ADOPT.LOADER-2-RR-1262-RR-1263-RR-1238-RR-1330.md)
