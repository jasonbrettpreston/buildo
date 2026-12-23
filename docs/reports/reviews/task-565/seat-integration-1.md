### integration#1 CRITICAL: the FE-76 row moves two generated files and the committed system map that no commit regenerates or lists
src/tests/surfaces/handbook-rule-map.logic.test.ts:377 "expect(committed).toEqual(JSON.parse(JSON.stringify(buildRuleMap(rows))));"
P:264 adds the FE-76 row and moves "Next free id" to FE-77. P:1096 lists scripts/surfaces/generate-surface-handbook.mjs as "not changed ... the run is checked at close". The generator's outputs are scripts/surfaces/_schema/surface-rule-map.json (the committed rule map) and docs/specs/02-web-admin/136_mcfrontend_handbook.md. Neither is on the Files line. Neither has a G-line (P:242-249). Neither is in the READER CHECK.
- This test (:377) requires the committed rule map to deep-equal the map built from the register. H4 in the same file requires Spec 136 to equal the render. :470 requires "v1 covers the N FE rulings", with N the live row count, and :426 requires one line per FE row.
- A new row makes all of these fail until the generator is run.
- The two earlier folds that added a row did exactly this. 1c74c33f9 (FE-75) changed 136 (+7 lines), surface-rule-map.json (+15) and 00_system_map.md (+2). 896a4b7b7 (FE-74) did the same.
- src/tests/system-map.infra.test.ts:30 holds the committed 00_system_map.md byte-identical to what scripts/generate-system-map.mjs builds from the specs. If the FE-76 row or the FE-44 note puts a backticked `src/...` or `scripts/...` path inside Spec 135's "### Target Files" section, or Spec 135's fallback scan picks one up, row 135 moves. The map is not on the Files line.
Change the plan to:
- add G6: node scripts/surfaces/generate-surface-handbook.mjs --write (check: the same command with --check), in the same commit as the Spec 135 edit (C1);
- put docs/specs/02-web-admin/136_mcfrontend_handbook.md and scripts/surfaces/_schema/surface-rule-map.json on the Files line;
- add `npm run system-map` as a conditional step, with docs/specs/00-architecture/00_system_map.md on the Files line if the run changes it;
- change the READER CHECK entry for generate-surface-handbook.mjs from "not changed" to a changed writer;
- name src/tests/surfaces/handbook-rule-map.logic.test.ts and src/tests/system-map.infra.test.ts as readers whose read values (row count, rule map, handbook render, map text) move.

### integration#2 HIGH: the new content key build.unit_m2 fails BC2, which the plan calls "not changed"
src/tests/surfaces/build-animation-content.logic.test.ts:64 "expect(Object.keys(BUILD).sort()).toEqual([...want].sort());"
P:227 adds build.unit_m2 to mobile_parcel_detail.content.json. P:676 says build-animation-content.logic.test.ts is "not changed, it reads the story word keys of the content JSON (:30), which stay while new shell keys are added".
- :30 is only a path constant.
- BUILD (:50) is every content key that starts with "build.". BC2 requires that set to equal the closed `want` list exactly (:64), and requires each key to be non-empty and equal in the slice.
- build.unit_m2 starts with "build.", so it is an extra key and BC2 goes red. MF-159 C1 (3bc7c0613) had to edit this test for the same reason.
- The mock draws m² as a literal (M:6505, no key). The signed field table has no m² key either.
Change the plan to one of:
- name the key outside the build.* namespace (for example shell.unit_m2) and use it in U3 (P:77) and 5.3 (P:179);
- or add build.unit_m2 to `want` in BC2 and put src/tests/surfaces/build-animation-content.logic.test.ts on the Files line with a dated re-pin.
Also correct P:676 to cite :64, not :30.

### integration#3 HIGH: report-no-maths scans ReportBinding, ReportPageHost, SurfaceRenderer and BuildAnimation as binding modules. The plan puts timers, rAF progress and animation constants in them
src/tests/surfaces/report-no-maths.logic.test.ts:242 "expect(scanModules(ROOT)).toEqual([]);"
bindings.json `modules` now lists mobile/src/components/surfaces/ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx and BuildAnimation.tsx. :242 runs the AST scan over them. The scan bans every arithmetic operator, Math, Number, parseInt, .reduce, and any numeric literal other than 0 and 1.
- A grep of the four files for any literal above 1 or any Math/Number found none (only regexes and comments). They are clean today by design. BuildAnimation delegates all numbers to buildFrame.
- P:325 puts "ReportPageHost.tsx: shownOption, costNote, the roll rAF". P:167 puts the 4000 ms hide and 220 ms fade in the host path. P:189 puts the 300 ms LayoutAnimation there. P:138 has the host derive sizes. The rAF clock needs `now - start`.
- P:610 and P:341 list report-no-maths as a "guard" only. P:96 argues only that reportSizing.ts and buildFrame.ts are outside the scan. No line says where 4000, 220, 300, 900 and the pop scale live.
- Pop and fade need maths or a literal in whichever module implements them. SurfaceRenderer.tsx is also a scanned module (P:304 edits it).
- The test is on no list and is not on the Files line.
Change the plan to:
- state that every number and every time/progress calculation lives in reportSizing.ts, buildFrame.ts or a new hook file under mobile/src/lib or mobile/src/hooks, none of which is in `modules`;
- state that the four scanned modules only pass values through;
- add a test that runs scanModules over the final tree, and name report-no-maths.logic.test.ts in the READER CHECK as a changed-value guard.
The same kind of new numbers (toast top 70, 44/83 insets, 667 minimum) must stay in the SIZING table.

### integration#4 HIGH: the bar is not drawn as the mock draws it (no address pill, wrong title weight, heart outside the pill)
mobile/src/constants/reportPage.ts:78 "flex-1 text-[16px] leading-[24px] font-semibold text-report-ink"
P:157-160 say "64 high, paper", back, then a title Text, and "On the right: the lot heart, then the gear". The mock (M:6492-6494) is a header of three controls.
- The back and gear are 44 round buttons with card fill, a line border and the small shadow (CSS M:921).
- Between them is the address pill: 48 high, card fill, border, the --sh-2 shadow, address 800 16/20 centred (CSS M:924-925).
- The track heart is inside that pill (M:6494, a 44 box with a 22 icon and margin -14, CSS M:1608-1612). The gear sits outside, right of the pill.
- The 10 px gaps and 16 px padding are in .v4-top (M:920).
Card #13 (c565.txt:358) says "address pill 48 high ... the lot heart (22 pt ...) inside the pill".
- The plan's 5.1 has no pill, no gap or padding rule, and no fill or border on back or gear. It keeps barTitle at font-semibold (reportPage.ts:78), where the mock is 800.
- Plan row 1 (P:408, T-B4) and P:385 ("Green at close: topbar") would still be reported red by the comparison harness. The harness measures element boxes, so the missing pill means the topbar group cannot go green.
- This is a mock behaviour the plan builds differently and no later card owns. task-578 starts below the bar.
Change 5.1 to draw it per M:6492-6494: back 44 round, the address pill 48 high with 800 16/20, the lot heart inside the pill, the gear 44 round. Add the pill, gap and padding to the SIZING data and the classes. Extend T-B6 and T-F1 to the pill box. Call out that the heart's 48 hit box overlaps the pill's padding (the margin -14).

### integration#5 MED: new picture-card, bubble, toast and settings classes can move two pins in report-colours.logic.test.ts
src/tests/surfaces/report-colours.logic.test.ts:118 "expect(m.split('shadow-report-card').length - 1).toBe(7);"
P:341 names report-colours only for :50-53. This test also reads reportPage.ts as text and:
- pins the count of shadow-report-card at 7 (:118);
- pins `galHint` as the shadow-report-small key (:120);
- checks that the web and mobile colour keys are equal (:44, `expect(mobile()).toEqual(web())`).
The mock bubble has two soft shadows and a .92 white fill (CSS M:1308-1309). The toast and settings panel carry shadows too (M:1048). The plan's new `card`, `bubble`, `wordmark` and `state` classes (P:268) and the toast do not say which shadow or fill they use.
- If the builder picks report-card for the bubble or toast, the count goes to 8 and the test fails.
- A fill of white at .92 is not a key in MAP. Adding a report-* hex key to tailwind.config.js without the matching key in src/app/globals.css breaks :44.
- P:341 says only "no new key ending inner, amber or buttonBorder", so the plan hides this.
Change the plan to say the bubble and toast use the existing report-small shadow (or a style prop), or add a dated re-pin of :118 and put src/tests/surfaces/report-colours.logic.test.ts on the Files line. State the bubble fill (existing `chip` .88 is ruled as a derived colour, or a documented difference). The label colour --t3l (#655f55) equals the existing report-soft, so reuse it.

### integration#6 MED: backButton and REPORT_BACK are shared with the See-details bar, and the plan changes them for the top bar only
mobile/src/components/surfaces/ReportBinding.tsx:445 "const backButton = (key: string, testID: string, action: string, label: string): PropsNode =>"
P:158 changes REPORT_BACK from 22 to 20 (reportPage.ts:47) and makes Back a 48 hit Button with a 44 round View. backButton (:445) is also used at :703 for the sheet's report-detail-back, which uses L.back and BACK.size.
- The plan neither says the detail bar's back stays at 44/22 nor says it moves.
- Tests read it: reportPage.behaviour.test.tsx:847-850, :1073 and :1253, and reportScreens.golden.test.ts:717-718 (back.component, label, icon names).
- Detail-bar ownership sits with task-579 and task-567 (c579, c567).
- Changing the shared helper or REPORT_BACK silently moves the sheet's back for those cards. Not changing it makes P:158 impossible with one size constant.
Change the plan to split the helper: a new topBackProps/ REPORT_TOPBACK for the bar, with backButton and REPORT_BACK left unchanged, or state the detail back moves and say which card owns it. Name the :717 read value (the Icon child list) as kept.

### integration#7 MED: the card is "reserved from the first draw" but the slot comes from an onLayout that fires after the first draw, and the drawn-page branch has no onLayout
mobile/src/components/surfaces/ReportPageHost.tsx:192 "const onSlot = React.useCallback((e: LayoutChangeEvent) => setSlotH(e.nativeEvent.layout.height), []);"
- onSlot is attached only to the loading branch's Box (:260). The drawn-page Box (:283) has no onLayout.
- P:129 says the slot is "the window less 44 above and 83 below". P:138 says the host keeps {slot, window, fontScale} "from onLayout". The mock (M:6249) takes the slot from the window, not from a layout event.
- onLayout always fires after the first render. With no fallback, the first draw has slot 0 or undefined. P:186 and P:190 promise "reserved from the first draw" (card #10 says "reserved from the first draw so pictures landing later move nothing").
- Several tests mount the host with no layout event: buildAnimation.behaviour.test.tsx:393-394, reportPage.behaviour P10 (:960), reportScreen.gateStability. They would draw sizes from an undefined slot.
Change the plan to say the first value is window less 44 above and 83 below (the mock form), that onLayout only refines it, and that onSlot is added to the drawn-page Box. Add a test that mounts with no layout event and checks card.h equals reportSizing at the window size.

### integration#8 MED: reportSizing's model-bottom table is a 4x3x4 test fixture read by production code, with no rule for any other phone
docs/specs/02-web-admin/mcadopt-standard.md:26 "Navigation is a route, tunables are data, every failure has a visible state"
- P:127 captures CH from the mock's __v12.state() at 4 heights x 3 widths x 4 text sizes into mobile/__tests__/fixtures/report-sizing.mock.json. The task-575 dated note says it is "read by reportSizing.ts".
- Production code in mobile/src/lib would read a file under __tests__/fixtures. A real phone (412x915, 393x852, 428x926) matches no row.
- The plan has no lookup rule (nearest row, interpolation) and no failure path for a missing row. P:113 uses modelBottom[category] in min(SHF, room, modelBottom + MB), so the card height at any other phone is undefined.
- The mock gets CH by measuring its live model (bubbleTops, M:6632-6637). The bubble's measured bottom depends on the bubble's real rendered height in the app, which differs by platform fonts. The fixture holds the mock's pixels, so T-S1 tests the table against itself.
- Card #10 requires "for every phone".
- task-575 #25 replaces the table, so part of this card is shaped only for it.
Change the plan to:
- put the table in a data file under mobile/src/constants (not __tests__/fixtures), with the rule for a non-grid phone (for example the largest row not above the window);
- or derive modelBottom from the bubble's bottom and the picture's min height by the mock's own formula;
- have T-S1 test the non-grid cases;
- name the table in P:432 as the thing task-575 #25 deletes.

### integration#9 MED: untrack.failed is copied from F17 with a {address} placeholder, and the plan passes no vars
scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json:35 "We couldn’t remove {address}. Try again."
P:169 says the failure shows untrack.failed, "its text is copied from F17 tracked.remove_failed".
- The F17 text holds {address}. The mock's own placeholder names are {addr} and {name} (shell.track.track_named, shell.heart.save_named).
- The plan's lotHeart label passes vars {addr} (P:166) but says nothing about vars for the failure line. Drawn bare it reads "We couldn’t remove {address}. Try again."
- The route's address can be null (P:449), so the placeholder would stay raw.
Change the plan to give the placeholder name and the vars object for untrack.failed (address from the bar's address), plus the null-address text. Add the check to T-B3. If the text is rewritten rather than copied, drop the "copied" claim in trap 13 (P:847).

### integration#10 MED: the bubble label for renovation options reads "Size", but the mock labels every option's figure "Max build size"
scripts/surfaces/_schema/report-page.json:5874 "tile.reno.size.label"
U1 (P:70-72) draws size.label "the server text Max build size, which is the mock's row.max_build_size".
- That holds for o1-o6 and o8. The six renovation sections (o7, o9-o13) use content key tile.reno.size.label, whose text is "Size" (page-text.json:22). In page_renovation, o7's size.label is "Size".
- figsHTML (M:6648) draws the fixed row.max_build_size label for every option, and tile.cost.label for cost.
- The bubble on Addition Back would read SIZE, not MAX BUILD SIZE.
- The renovation options come from task-577 (P:55), but this card defines the bubble.
Change U1 to draw the bubble labels from fixed content keys (row.max_build_size and tile.cost.label as page-text keys) for every option. Or rule the renovation difference explicitly. Add the renovation case to T-W1 or T-W2.

### integration#11 MED: a value part holding a dash is drawn without the "Not yet evaluated" line the mock draws
mobile/src/components/surfaces/ReportBinding.tsx:1250 "const pending = v === undefined || isPending(v);"
P:92 and P:196 say the dash and the NYE line come from part.kind pending only, and "kind value with the null text is drawn as sent". In the fixtures o4 (page_v21) and o9 (page_renovation) carry size.value of kind "value" with text "—".
- The mock's figsHTML (M:6647-6650) draws the dash plus the v12-nye line for any missing figure (null), because it tests for null, not for a kind.
- A "value" part with a dash text will draw a dash with no explanation, which the standard forbids (rule 6, "An empty value reads Not yet evaluated").
- T-W2 (P:332) tests o5 only.
Change 5.5 to treat a dash value (text equal to the server's null mark, or an empty value) as missing. Name the key it is compared with. Extend T-W2 to o4 and o9.

### integration#12 MED: per-lot state the plan leaves unkeyed
mobile/app/(app)/parcel-tool/[parcelId].tsx:66 "const saving = useRef(false);"
K1 (P:141) keys saved and saveFailed. The in-flight flag `saving` (:66, :68-73) is a ref shared across lots. If lot A's POST (or the new DELETE) is in flight when the route re-renders for lot B, B's press returns at :68 and does nothing. T-K1 (P:146-152) tests only a finished track.
Other new host state:
- costNote is open state with no key and no reset when the parcel changes (P:206 closes it on an outside tap, Back, or an option change only).
- The roll rAF job and the settings sheet carry no key either.
- Existing unkeyed state remains: useHeart's busy and failed, and the host's ui, broken and optionsOpen.
Change K1 to key the in-flight flag by parcelId (a Set, as `inFlight` in useTrackedLots.ts). Add a parcel-change reset for costNote. Add a T-K1 step with lot A's write still pending.

### integration#13 MED: the pop, the 220 ms fade and the card ease need a component or API that is not in the closed tables
mobile/src/components/surfaces/SurfaceRenderer.tsx:36 "export const COMPONENTS = { SafeAreaView, ScrollView, View, Text, Input, Button, Alert,"
The renderer's COMPONENTS (:36) and the host's table (ReportPageHost.tsx:52) are closed. bindings.json mapping.mobile.REPORT is asserted by reportScreens.golden.test.ts:303 ('ScrollView', 'View', ... 'Icon', 'Image'). surface-conformance.logic.test.ts:1007-1022 pins the host's allowed packages and its six library parts.
- P:167 (fade), P:170 (pop), P:199 (pop on the bubble), P:188 (ease) say how long the animation lasts and when it is skipped. They do not say how it is drawn.
- React Native's Animated.View is not in either table. Using it, or reanimated, changes bindings.json, the :303 pin and the host list, none of which are on the Files line or the READER CHECK.
- The only API the plan names is LayoutAnimation, for the card.
Change the plan to name the mechanism for each (state-driven class swaps, LayoutAnimation, or a table entry). If a table entry is added, add bindings.json, reportScreens.golden.test.ts:303 and surface-conformance.logic.test.ts to the Files line with dated re-pins.

### integration#14 LOW: option-literal-scan covers every new file under mobile/src, and the plan does not name it
src/tests/surfaces/option-literal-scan.logic.test.ts:15 "const TREES = ['src/lib', 'src/components', 'src/app', 'mobile/src'];"
The scan fails on a quoted 'o1'..'o13' or 'ad_oN' in any new non-test file under mobile/src, or a changed line in ReportBinding. The folder line (P:690) calls src/tests/surfaces/ files "read no changed value".
- reportSizing.ts, unitsStore.ts, buildFrame.ts and the new bubble code must hold no quoted option id. U4 reads "oN.size.m2" (P:78), BUBBLE_TITLE_DROP (P:194) and the first-option rule must not write 'o1'.
- The plan names report-no-maths and four other guards in C4/C5 but not this one.
Change the plan to name src/tests/surfaces/option-literal-scan.logic.test.ts as a guard with its read value (the BASELINE map). State that option ids come from the page table loader rows, never literals.

### integration#15 LOW: metric storyRowsOf has no unit split for the loader rows
mobile/src/components/surfaces/ReportBinding.tsx:1249 "const u = s.parts.find((p) => p.option === o && p.role === 'item.unit');"
storyRowsOf returns {value, unit, pending} from the summary's item.value and item.unit parts (:1247-1251). U4 (P:78) says metric "reads the loader option's oN.size.m2". That part is the whole string "248 m²" (page_v21).
- The stage draws value and unit apart, and its roller parses digits. P:76 U2 puts the split in areaSplitOf for the bubble only.
- The plan does not say whether the loader row uses areaSplitOf or draws "248 m²" as the value with no unit.
- The loader pairing is task-576's, but the argument change is this card's (P:86).
Change U4 to pass the text through areaSplitOf and set unit to build.unit_m2 (or its renamed key), with a test in T-W1.

### integration#16 LOW: viewportOf must test width 768 before height 'l'
scripts/analysis/report-compare.mjs:54 "if (layout.height === 'l') return { width: 430, height: 932 };"
P:371 says "viewportOf gives 768x1024". The mock's hOf and wOf (M:3227) test `w === 768` first, so at 768 every ph value gives 768x1024.
- As written, viewportOf returns 430x932 for width 768 at height l, which would be paired against a mock frame of 768x1024.
- fullSet will also give 768 pairs with all four heights. These are the same viewport (duplicate runs).
- report-compare.logic.test.ts:128-135 pins only 390 and 360.
Change T-H1 to check 768 at each of s, t, m, l. Order the checks in viewportOf as the mock does. Say fullSet may keep or drop the redundant 768-by-height pairs (re-pin :140-141 accordingly).

### integration#17 NIT: shell.heart.save_named and shell.heart.saved_named are added but nothing reads them
mobile/src/components/surfaces/ReportBinding.tsx:420 "function heartButton(s: PageSection, P: ReturnType<typeof picker>, heart: HeartState | null): PropsNode[] {"
P:226-227 add shell.heart.save_named and shell.heart.saved_named to SCREEN_CONTENT_KEYS. P:195 draws the option heart with the existing heart.mark and heart.marked, and task-581 owns the press rules.
- Dead keys in the slice.
- Either task-581 reads them (say so on the key list, and the mock text "Save this option: {name}" differs from "Mark as favourite, {label}"), or the keys should not be added here.
