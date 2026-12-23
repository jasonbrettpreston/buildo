### regression#1 HIGH: build.unit_m2 is a build.* key and BC2 pins the whole build.* key set
src/tests/surfaces/build-animation-content.logic.test.ts:64 "expect(Object.keys(BUILD).sort()).toEqual([...want].sort());"
BUILD is every content key that starts with build. (line 37 of the same file). BC2 requires that set to equal an explicit list exactly, so a new key stops it passing. P:5.9 and P:7 C4 add build.unit_m2. The guard list names this file as "reads the story word keys (:30), which stay while new shell keys are added". That is wrong for this one key, and BC2 goes red with no planned re-pin. Other tests are not affected: BC1 matches ASCII digits only, so the superscript 2 in "m²" passes. T2 in reportPage.behaviour pins STORY_CONTENT_KEYS by explicit list, which the plan does not touch.
Plan change: either name build.unit_m2 as a re-pin in C4, with a dated comment and the prior pin kept as text, adding it to `want` at :64, or put the key under another prefix such as shell.unit_m2. Also correct the P:7 C5 guard line, which says BC2 is not changed.

### regression#2 HIGH: the FE-05 no-maths scan reads ReportPageHost, ReportBinding and SurfaceRenderer, not only the three projection folders
src/tests/surfaces/report-no-maths.logic.test.ts:239 "the real tree: bindings.json reads, every listed module exists, and none carries maths"
scripts/surfaces/_schema/bindings.json lists ReportPageHost.tsx, ReportBinding.tsx and SurfaceRenderer.tsx as modules (lines 17, 26, 27), and scanModules(ROOT) must return []. The scan bans these in every one of them: arithmetic operators, Math, Number, parseFloat, parseInt, .reduce, .toFixed, toLocaleString, Intl, and any numeric literal other than 0 and 1. The header's "0 modules ... vacuous" wording is stale; the assertion is live. P:3 says reportSizing sits "outside the no-maths DIRS" and P:7 lists report-no-maths only as a C5 guard. Several planned items put maths or literals in those three files:
- the host's roll rAF (elapsed time is a subtraction)
- the 4000 ms and 220 ms toast timers
- the 300 ms LayoutAnimation duration
- the 48, 44, 20 and 64 sizes
- the roll window 900
- the window and slot state arithmetic
Plan change: put every number and every subtraction in reportSizing.ts or buildFrame.ts, or in constants such as REPORT_SHELL read by name, and have the host and binding only pass values through. The host timers must take their durations from constants. Add to P:7 C2 and C3 a red-on-plant check that scanModules stays [] after each commit.

### regression#3 HIGH: removing max-w-[430px] leaves no width cap between 430 and 478 px, and no replacement is planned
mobile/src/constants/reportPage.ts:66 "column: 'mx-auto w-full max-w-[430px] gap-[32px]"
The column was set in a6b720194 and 2348a5005 (MF-48 Stage A). It mirrors the web page, which has max-w-[430px] md:max-w-[688px] (src/components/report/ReportPage.tsx:869). The comment in buildFrame.logic.test.ts:15 says the loader's cover was derived from "column 430". The mock's rule is colW = max(430, window - 48) (P:3), which is 430 for every window up to 478 px. That covers big phones such as a 440 px Pro Max. If P:7 C2 only deletes the class, the page column runs full width at 440 px while the card is capped at W = min(slot.w, 430). That is a visible misalignment, and nothing fails. The plan does not say what the column becomes. P:5.1 and P:5.4 give widths only for the bar and the card. P:7 C2 names only golden :589-590 as the re-pin.
Plan change: replace the class with a derived style maxWidth = sizing.colW, applied to the page column, the bar, the card, the toast and the state wrapper. Re-pin reportScreens.golden.test.ts:589-590 to assert mx-auto, w-full and the gap and padding classes with no max-w class, and assert the column's style maxWidth. Add tests at windows 440 (colW 430) and 768 (colW 720). Keep W = min(slot.w, colW).

### regression#4 MED: changing REPORT_BACK from 22 to 20 also resizes the See details back, the gallery arrows, the carousel icons and the chip Lock icon
mobile/src/constants/reportPage.ts:47 "export const REPORT_BACK = { size: 22, color: REPORT_HEX.ink } as const;"
The constant was set in a6b720194 for B5 :57, a 22 px chevron. P:5.1 says "REPORT_BACK size goes from 22 to 20". BACK.size is read at ReportBinding.tsx:447, 523, 526, 735 and 1306. backButton at :447 is shared with the See details bar (:703, report-detail-back). :523 and :526 are the gallery previous and next arrows, :735 the carousel icon, and :1306 the Lock icon on the task-564 category chips. The mock's 20 px is for the page bar only.
Plan change: add a separate REPORT_BAR_BACK = { size: 20 } and a distinct bar-back class for the 48 hit box with the 44 round. Keep REPORT_BACK 22 and L.back as they are for the detail bar, gallery and chips. Add a test that the detail bar back and the chip Lock icon stay at 22.

### regression#5 HIGH: moving the shown option's picture into report-card breaks host-level picture and gallery tests that the plan does not list
mobile/__tests__/reportPage.behaviour.test.tsx:908 "an option with a picture draws the contained Image spoken by its alt and the caption chip"
P:7 C2 re-pins only P4 and P10. P:5.4 says reportProps(shown) omits the shown option's picture from its section, and K2 makes the first accepted option, o1, the default. The following host-mounted tests assert report-o1-image, report-o1-caption or report-o1-gal-* inside the section's report-o1-picture box:
- the task-485 block at :898-940 (the failed load removes the Image and caption; the others stay)
- the C4 gallery test at :1090-1120, where report-o1-gal-next and report-o1-gal-image sit inside the picture box
- task-525 (the failed concept slide never drops the main picture)
The gallery's controls, caption and slide state are built inside that same picture View (ReportBinding.tsx:679-688). Omitting the picture also omits the gallery and its select_slide handling. The 204 px box pin at :903 stays green only because reportProps is called with no shown argument.
Plan change: either keep the picture and the gallery in the section and draw the card only as a frame plus bubble, or list every host-level test above as a re-pin with a dated comment. Re-assert that the main picture survives a failed gallery slide in the card, and that onError still removes the Image (fe.54).

### regression#6 MED: shownOption and the card must not reset or remount when the page object changes, or P4 and P10 go red
mobile/__tests__/reportPage.behaviour.test.tsx:959 "it('P10 the same page re-rendered with its pictures shows them and keeps the shown section'"
task-126 (C1 P3 to P12, RR-0485 item 5) says a stored fast page draws first and the report read then re-renders the same page with the pictures signed. Its lock is that a remount, which means a new key, closes the open section. P4 (reportChecked.behaviour.test.tsx:761) locks that the stored page draws before the report read lands. K2 (P:4) says shownOption "resets when the view's parcel changes". If that is coded as an effect on view identity, the picture refetch gives a new view object, and the shown option and the open panel reset. If report-card is mounted only once an image exists, it remounts. The task-485 rule is that a failed or lapsed picture removes the Image only.
Plan change:
- key the reset on the parcel id, and give the card a constant key and a constant height from the first draw, with no dependence on view.images
- in P4 and P10 assert the open size panel and the shown option persist across the rerender, and that the card's height is equal before and after
- a re-pin that only adds report-card hides a remount

### regression#7 MED: Android Back effect, the view-null clear and the "closed, no listener" locks
mobile/src/components/surfaces/ReportPageHost.tsx:236 "if (!optionsOpen && !sheetOpen && !detailOpen) return undefined;"
0155135a5 (task-521) set the close order options, then lot-size sheet, then detail. Tests at reportPage.behaviour:176-190 and :737-745 assert that with everything closed no listener is added (handlers toHaveLength(0)), and that the listener is removed on close. :240 clears optionsOpen when view becomes null, and the test "a null view clears the flag: the sheet does not come back" locks that.
P:5.8 and P:7 C4 add costNote and settingsOpen to the chain but name neither of these three places.
Plan change:
- add both new flags to the early-return condition and to the effect dependency list
- clear settingsOpen and costNote on view === null and on parcel change, because both sheets are unmounted in the loading branch
- add the same flags to the loading-branch handling, so a stale settingsOpen cannot swallow Back on the loader
- add T-U2 and T-W4 cases for "closed gives zero listeners" and "view null then drawn again shows no settings sheet or note"
- the closing order is cost note, settings, options, lot-size sheet, detail, and a mounted detail sheet takes Back first

### regression#8 MED: onLayout sits only on the loading branch's Box, so slot and resize never update on a drawn page
mobile/src/components/surfaces/ReportPageHost.tsx:192 "const onSlot = React.useCallback((e: LayoutChangeEvent) => setSlotH(e.nativeEvent.layout.height), []);"
task-510 (55151775f) measures the slot for the loader's stage, and only the loading Box at :260 has onLayout. The drawn-page Box at :283 has none. P:3 widens onSlot to {w, h} and promises resize without remount (T-F2, #22) on the drawn page. As built, the width and height would freeze at the loader's last value, and rotation would never re-derive.
The slotH measure also includes the bar, but P:3 defines the slot as the window less 44 and 83. Stage reads slotH as the room above the shelf (roomOf, bandRoomOf, pinned by BA19-BA21).
Plan change: put a separate onLayout slot (w and h) on the drawn branch's Box. Keep slotH for the loader unchanged. State which box the sizing slot measures, and add a test that fires a layout event on the drawn page and sees the card re-derive.

### regression#9 MED: Reduce Motion read starts unsettled and false
mobile/src/hooks/useParcelLookup.ts:276 "export function useReduceMotionRead(): { on: boolean; settled: boolean } {"
The hook starts as { on: false, settled: false } and the OS answer arrives asynchronously. The story gate latches on settled (storyLatchOf). P:11 names this hook as the source but uses `on` alone. A Reduce Motion user would then get the first card ease, the heart pop and the bubble roll before the read settles. T-F3 and T-W5 use mockResolvedValue(true) and would pass after a tick.
Plan change: treat animation as allowed only when settled && !on, in the card ease, the roll, the pops and the toast fade. Add a test that renders with the read unresolved and asserts no LayoutAnimation call.

### regression#10 MED: the Track in-flight guard and the shared per-lot write guard are not carried to the heart, DELETE and Undo
mobile/app/(app)/parcel-tool/[parcelId].tsx:68 "if (saving.current || !parcelId) return;"
The ref guard stops a second POST while one runs. reportScreen.mount.behaviour.test.tsx:319 locks it ("a second press while it runs posts nothing") and is on the P:7 C3 re-pin list, so it could be rewritten away. useTrackedLots.ts:159 has `inFlight`, a per-lot set that serialises favourite writes (MF-106 and MF-157). K1 replaces saved and saveFailed (:64-65) with savedFor, failedFor and removedFor but says nothing on guarding. A fast heart, Undo, heart sequence could race POST against DELETE, and a heart press during a favourite PATCH could interleave.
Plan change:
- keep the saving ref and extend it to remove and Undo, so a second press while any tracked-lot write runs does nothing
- check the shared inFlight set, or an equivalent, before DELETE
- keep a re-pinned form of the :319 double-press test for the heart
- add T-B7 for a heart pressed during a POST, and for Undo during a DELETE

### regression#11 MED: ruling (4) reads "un-tracks with Undo", but the plan shows Undo only after tracking, and an untrack deletes the favourite and concept silently
mobile/src/hooks/useTrackedLots.ts:135 "const remove = useCallback(async (parcelId: string) => {"
RR-1311 decision (4), MORNING-DECISIONS.md:7413: "The lot heart on the report un-tracks with Undo as the mock does, retiring removal in Manage only (RR-0535 Q2 A)". The plan's P:5.2 gives untrack no toast. remove DELETEs the whole user_tracked_lots row, and the row holds the saved option and concept (RR-1294, task-568 ruling; the Tracked Lots row shows them). A tap on the filled heart on a lot with a favourite loses both, with no way back. D-9 a (Manage Remove is at once, with no undo) applied to a list Manage action, not a one-tap heart.
Plan change: either show an Undo toast after an untrack that re-POSTs and restores the prior favourite and concept, or record a dated ruling that a one-tap untrack drops the favourite. Add a test for the chosen behaviour.

### regression#12 MED: POST and DELETE failure lines have no place in the fixed geometry
mobile/src/components/surfaces/ReportBinding.tsx:1172 "node('Text', { key: 'track-failed', testID: 'report-track-failed', className: L.trackFailed, role: 'alert' }, [{ content: 'track.failed' }])"
RR-0536 approved "We couldn't track this lot. Try again." as an in-flow alert under the bar, and the existing tests (reportPage.behaviour :313-320, mount :331-338) assert it. P:11 keeps track.failed and adds untrack.failed but does not say where they draw. The card sits at TOP+2 and the card position comes from sizing, so an in-flow line under a 64 px bar shifts the chip band and the card from the mock's geometry. It would also break the T-F1 and compare rows at the failure moment.
Plan change: draw both failure lines as a role=alert overlay in the toast slot (top 70), or reserve their height in sizing. Keep the exact RR-0536 words, keep testID report-track-failed, and add a geometry test with the line showing.

### regression#13 MED: wrapping the lifecycle tree in the state-screen View would also wrap the loader, closing and wall
mobile/src/components/surfaces/ReportPageHost.tsx:272 "<Renderer tree={loading as SurfaceTree} content={content} data={screenData} actions={actions} />"
`loading` is lifecycleProps for loading, miss and error, and also checkedProps (the live check lines, staged). P:5.10 says the host wraps "the existing lifecycle tree (ReportPageHost.tsx:252-276)" in a View with sizing.state. That range holds the Stage, the wall and the checked lines. A height of max(200, tabs top - top) from the chip band's top would move and resize the task-572 loader screens and the wall, which BA and reportChecked pin. P:5.10's own tests (T-N1) cover only miss and error.
Plan change: wrap only when the tree is lifecycleProps('miss') or lifecycleProps('error') (and failed stage), never checkedProps, the closing, the Stage or the wall. Add a guard test that the loading and ready screens' positions are unchanged by C2.

### regression#14 MED: the bubble heart "drawn only" would reuse a form that writes the favourite, and its testID would collide
mobile/src/components/surfaces/ReportBinding.tsx:432 "onPress: heart.busy ? null : { action: 'heart', option: id },"
P:5.5 draws the option heart "in the heartButton form (ReportBinding.tsx:420-436)" but leaves press rules to task-581. That form carries testID report-oN-heart and the heart action, which PATCHes the favourite (MF-106, RR-0652, RR-0661). The same option's title row already draws that heart (ReportBinding.tsx:674), so a second node with the same testID breaks getByTestId in the MF-106 tests. It also draws a control that is hidden when the lot is not tracked (heart === null returns []) but that the plan shows on every lot. A drawn heart with no press is a dead control with a button role.
Plan change: give the bubble heart its own testID and keys, set onPress to null with accessibilityState disabled (or draw it non-interactive with role none), and draw it only where heartButton would draw. Add a test for unique testIDs and for no write on a press.

### regression#15 MED: the Skip pill keeps a 44 hit area while the mock gives #skip a 48 area
mobile/src/constants/reportPage.ts:91 "skip: 'min-h-[44px] min-w-[64px] ml-auto items-center justify-center rounded-full bg-transparent px-[4px]"
c9fd51871 (task-572 review#9) set the 44 pt target and the 32 pt pill. The mock's rule at M:1919-1920 lists `#skip` and `.v15-skip` among the controls with a 48 x 48 hit area. P:8 and T-B6 cover back, heart, gear, i and Undo only. The bar's compare group goes green only if hit:skip rows are absent, and the loader pairs are ruled open, so a hit:report-skip row will stay red or unnoticed. reportScreens.golden.test.ts:324 pins min-h-[44px] on the pill.
Plan change: add Skip to T-B6 with a 48 hit box (the visible pill stays 32), re-pin golden :324 with a dated comment, or name hit:report-skip as ruled open with its owner card.

### regression#16 MED: the harness route lock forbids hooks, so Units, track and the story clock cannot be stateful there
src/tests/surfaces/report-compare.logic.test.ts:66 "out.push('route: a hook is called');"
Lock (5) of the route block says no hook is called in mobile/app/(auth)/report-compare.tsx. P:8 gives report-compare.tsx dev-only inputs for units, track, openSettings and a frozen story clock, and P:2 gives the host props units, onUnits and track.onUntrack. The comparison needs the Units segment to switch when pressed, and the route cannot hold state.
Plan change: have the host own the Units fallback state when onUnits is absent (or take a units value that the harness sets once), keep the route stateless, and add a T-H case that routeProblems on the new route is []. Check also the "no navigation call" and "no src/tests/fixtures" locks for the new inputs.

### regression#17 MED: the element map and the bubble group would pair the wrong things
scripts/analysis/report-compare.mjs:85 "concepts: ['report-{o}-picture'],"
The task-559 and task-574 pairs for the mock's concepts group read report-oN-picture, the picture box that P:5.4 empties for the shown option. Those rows go unpaired or red. P:8 adds a bubble entry to ELEMENT_MAP and removes it from UNMAPPED_GROUPS (:97). In the existing tests the mock group bubble means the concept's option name bubble: report-compare.logic.test.ts:362 rules it to task-567 ("drawn by the concepts window"), and the standard's rule 9 reads the same. P:12 C4 notes rule 9 reads as the concept name bubble. Giving group bubble the top bubble's testID mixes two different mock elements, and an existing ruled entry would then match the wrong rows.
Plan change: map the top bubble to a new group name (for example topbubble) that the mock side collects with its own data-el selector, repoint concepts to report-card for the shown option, and keep UNMAPPED_GROUPS holding bubble with its task-567 rule. Re-pin the ELEMENT_MAP and UNMAPPED_GROUPS assertions with dated comments.

### regression#18 LOW: other pins in report-compare.logic.test.ts move besides the fullSet length
src/tests/surfaces/report-compare.logic.test.ts:152 "expect(notPairedReason({ ...DEFAULT_LAYOUT, state: 'long' }, 'o2')).toBe('not paired: no app test page');"
P:8 changes STATE_PAGE long to page_v21, which makes this line wrong (the task-574 T24 re-pin kept long as "no app test page"). The same file also pins viewportOf at :129-131 (l is 430 by 932, width 360 gives 360 by 780) and the subset counts 6 and 18. Adding width 768 to SWITCHES changes fullSet and the pairwise cover property test, and gives five layouts with the same 768x1024 viewport across the four heights.
Plan change: name :152 and :129-131 as re-pins in C6. Say how 768 combines with the height switch (all heights give 768 by 1024), or restrict 768 to one height value, and re-check the property test.

### regression#19 LOW: fontScale from PixelRatio.getFontScale differs from the existing source
mobile/src/components/surfaces/BuildAnimation.tsx:211 "const big = win.fontScale > BUILD_STAGE.textScale.big;"
The loader (task-572) and listRowsOf read useWindowDimensions().fontScale, and the loader tests mock it. P:3 reads PixelRatio.getFontScale into the host state. The tests drive text scale 1 and 2 by mocking the window, so the sizing would not follow them, and the two sources can disagree.
Plan change: read win.fontScale from useWindowDimensions for sizing and for k, and say so.

### regression#20 LOW: a persisted units store must load MMKV lazily, and FE-44's lock stays owed
mobile/src/store/semiAnswersStore.ts:17 "The native MMKV is loaded on first use, not at import"
authStore imports every reset store, and many phone test files import authStore or the route with no native MMKV. P:2 U5 names the "semiAnswersStore pattern". The unitsStore code must copy the lazy storage() form, not recentSearchesStore's import-time createMMKV. FE-44 (135 register line 66) also says "one toggle covers every area and length and is remembered per user", and its lock src/tests/surfaces/report-units.logic.test.ts is still OWED and absent. P:13 B9 calls FE-44 RULED but adds only a dated note. A reset at sign-out drops the choice for the same user, which is weaker than "remembered per user".
Plan change: state the lazy MMKV load, add a test that imports authStore with no MMKV module, and either land report-units.logic.test.ts with this card or record in the dated note that the lock stays owed, naming the sign-out reset as the ruled reading (RR-1311 (5)).

### regression#21 LOW: new SurfaceActions need the renderer's per-action RED test and the census text needs a dated note
mobile/__tests__/surfaceRenderer.smoke.test.tsx:188 "for (const name of ['toggle_manage', 'remove_lot', 'dismiss_notice', 'save_lot']) {"
Every action added to the closed switch got a smoke test (each calls its host function once) and a RED test (a host that does not pass it throws), as at :164-190 and the heart test. P:7 C4 lists only :238 as a guard and adds nothing for open_settings, close_settings, set_units, toggle_cost_note and undo_track, or the Settings icon. scripts/surfaces/_schema/census/mobile-product.json:6385 says the REPORT surface "has no mutation, no store write and no device write"; this card adds a DELETE from the report and a persisted store. contract_parcels_tracked_remove.descriptor.json purpose still says the Remove action of the Tracked Lots page ("no undo").
Plan change: add the five actions and Settings to the smoke and RED pairs, and add a dated note to the census entry and to the remove contract's consumer list (the report now calls DELETE).
