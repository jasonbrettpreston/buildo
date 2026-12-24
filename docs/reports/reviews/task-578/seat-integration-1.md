Seat-Integration-J1, task-578 plan review (head a25bb4ca3, mock sha256 begins 156fcf35). P:n is the line in the card file. Nothing was run with a write flag.

Sample checked: every importer line of the six touched files, and 31 test or fixture "not changed" reasons (the S-sbind string count, gallery pins, colour pins, hooks-composition, option-literal-scan, report-mobile, semi-question-design, daylightApp, surface-conformance, mobile-never-do, schemas.test and others). Only one reason was incomplete (finding 13). The surface-validate.logic reason holds: F02 is a report-class surface, so its content keys do not move the 742-string pin.

### integration#1 HIGH: the P7 ad run helper and its naming test break on the ad_oN_pK rows that task-566 is to draw, so 566 must rework both
Evidence:
P:211 "one pure helper in ReportBinding.tsx that uses the page table's ad id naming"
P:364 "A naming test fails if any ad row in the page table that has an option key has an id other than"
scripts/surfaces/_schema/report-page.json:599 "position K from 2 to 4 is a section ad_oN_pK bound to ad_position_K with the same option key"
scripts/surfaces/_schema/report-page.json:2184 "id": "ad_o1"
The page table already records that positions 2 to 4 are separate sections named ad_oN_pK (task-566 draws them). The plan's run is "ad_ plus the option id" and its test forbids any other id. Positions 2 to 4 would then never be drawn on the one-option page, and the test would fail the day 566 adds them.
Change the plan to:
- Define the run as the option section plus every following kind=ad section whose id is ad_ plus the option id, or that starts with ad_ plus the option id plus _p.
- Replace the equality naming test with a prefix test that accepts ad_oN and ad_oN_pK.
- Add one planted fixture row ad_o1_p2 that must be drawn on the o1 page only.
- Name task-566 as the card that adds the ad_oN_pK rows and gives the helper the draw order.
- Keep ad_reno as the plan's point for the grounder.

### integration#2 MED: no named later card turns the Coming soon chips live (roof toggles, 6 units, rear chip)
Evidence:
P:218 "Each becomes pressable on the card that switches its data on"
P:451 "The rear chip's live use goes to the card that switches on o5 and o6."
P:446 "- To task-585 (MF-170): F19, the panel part of #20 and #21, the Escape and Back panel step"
mobile/src/lib/schemas.ts:458 "const ReportScenesSchema = z.record(z.string(), z.object({ corner: z.boolean(), lane: z.boolean()"
The not-built list names cards 585, 579, 566, 576 and 575 and none of them owns "make the chip pressable". The scenes carry one roof form per option, so a Coming soon chip stays soon until some card supplies the second form. The rear-chip line names no card at all (RR-1018 requires an existing card).
Change the plan to:
- Add one owed row naming an existing card (task-575 for the roof arms of o3, o4 and o8, or the data cards task-570 and task-571) for flipping each soon chip.
- Add a second owed row naming the card that un-hides o5 and o6 for the rear chip.
- Give each row its test: "a fixture with both roof forms stored draws the chip pressable".

### integration#3 MED: the shown option is a single section id, but the mock's shown state is an option plus a roof form, and the on-state of a soon chip is thrown away
Evidence:
P:241 "E1: the shown option is host state in ReportPageHost. Undo: a zustand store."
P:252 "E12: the twins 3/3F, 4/4F and 8/8P only retitle."
P:356 "never drawn on."
mobile/src/hooks/useReportShell.ts:94 "const shownOption = useMemo(() => shownOptionOf(view), [view]);"
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6960) "if (FORMS[baseId(id)] || id === 'option-4F' || id === 'option-3F' || id === 'option-8P') st.roof = formOf(id);"
The mock tracks the roof form as part of the shown state, and a chip's on-state follows it. The plan's state holds only the section id, and its tests ("twin retitle") have nothing live to test. Whichever card makes the roof chips live would have to change the type of the state this card creates.
Change the plan to:
- Make the host state a pair: section id plus the stored roof form from scenes. Today the roof form is always the stored one.
- Compute the chip's pressed state from the stored roof form, and keep "soon" as only a pressability and look flag. A soon chip that matches the stored form (a flat-stored o3 or o8) is still drawn pressed.
- Give the twin retitle test a planted fixture that holds both forms.

### integration#4 MED: onScroll on iOS fires once per gesture unless a scroll event throttle is set, so the 140 ms hand-settle cannot work under the plan's "no numeric prop" rule
Evidence:
P:133 "The new loop ScrollView and rail nodes carry no numeric or string prop, only booleans and"
P:204 "Scroll, layout and ref hooks: SurfaceRenderer ACTION_PROPS (SurfaceRenderer.tsx:267) gains onScroll and"
mobile/src/components/surfaces/ReportBinding.tsx:1481 "node('ScrollView', { key: 'report-cats', testID: 'report-cats'"
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6877) "chips.addEventListener('scroll', function () { if (ccAnim) return; clearTimeout(ccIdle);"
The mock restarts its 140 ms idle timer on every scroll event. The ScrollView default scrollEventThrottle of 0 sends one event per drag on iOS, so the loop would re-centre while the finger is still down. This is React Native behaviour from memory (UNVERIFIED in this repo).
Change the plan to:
- State where scrollEventThrottle comes from. Preferred: SurfaceRenderer sets it itself when onScroll is mapped, from a constant exported by reportSizing.ts (SurfaceRenderer is scanned by report-no-maths, so no literal there). The alternative is adding the key to bindings.json non_display_keys and to the Files line.
- Add a P4 test on that prop.

### integration#5 MED: src/tests/surfaces/report-gallery.logic.test.ts pins text in ReportBinding.tsx and ReportPageHost.tsx and is neither on the Files line nor in the not-changed list
Evidence:
src/tests/surfaces/report-gallery.logic.test.ts:169 "expect(b).toContain('slide?: Record<string, string>; blueprint?: Record<string, boolean> };');"
src/tests/surfaces/report-gallery.logic.test.ts:170 "expect(b).toContain('export const REPORT_UI_CLOSED: ReportUi = { panel: {}, how: {}, chip: {}, slide: {} };');"
mobile/src/components/surfaces/ReportBinding.tsx:94 "export const REPORT_UI_CLOSED: ReportUi = { panel: {}, how: {}, chip: {}, slide: {} };"
The readers tool missed it because the paths are built from 'mobile/src' plus a fragment. P3 and P7 edit both files and the host's slide code, so the lane's C2 run (which runs every listed reader) would not include it.
Change the plan to:
- Add "src/tests/surfaces/report-gallery.logic.test.ts: not changed, it pins the ReportUi type text, REPORT_UI_CLOSED, setBrokenSlides and the images.o.source text; this card keeps ReportUi and REPORT_UI_CLOSED byte-identical (shown option is not in ui) and edits no picture-source text". Also add it to the C2 run list.
- Make "ReportUi gains no key" an explicit P3 test.

### integration#6 MED: acceptance #11 (the rail top follows the card height with a 0.3 s move) has no part, test or M8 row, and the rail heights feed card 585's panel rest line
Evidence:
P:334 "P5, New Build and Renovate rail (about 70,000 bytes)"
P:280 "| Rail hidden at ren-0 | M:6767, M:6954 | hd | "ren-0 hide" |"
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6563) "if (id !== 'ren-0') { RAIL_T = railTOf(id); rail.style.top = RAIL_T + 'px'; rail.style.height = railHOf(id) + 'px';"
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6525) "function restYOf(id) { return id === 'ren-0' ? SY + CHQ + 8 : railTOf(id) + railHOf(id) + 6; }"
Card height differs by category, so the rail top moves when the category changes (and the lock note sits 46 px above it). The P5 test list and the M8 table are silent on this. The panel rest line is rail top plus rail height plus 6, so 585 needs these values from a shared place.
Change the plan to:
- Add an M8 row "rail top follows card height 0.3 s (M:6563, M:6524, M:1526 area)" with a test "rail top".
- Put RAIL_H, RAIL_H2, the 6 gap and the rail-top function in reportSizing.ts, and name them as the values task-585 reads for its rest stop.
- Add the lock note's 46 px offset from the rail top.

### integration#7 MED: where lot_size, lot_size_entered and house_details draw on a one-option page is not stated, and the table places them once after o1
Evidence:
P:366 "lot_size, lot_size_entered and house_details keep their own rules. legal, lot, footer and sheet trail the page"
mobile/src/components/surfaces/ReportBinding.tsx:828 "case 'lot_size':"
mobile/src/components/surfaces/ReportBinding.tsx:832 "node('Button', { key: `${s.id}-open`, testID: 'report-lot-size-open', className: L.boxButton"
The lot_size section holds the only entry point to the lot-size sheet. If the page draws only the shown option's run, then on o2, o3 and so on the box can vanish. Today every box is on the one scrolling page.
Change the plan to:
- State that lot_size and lot_size_entered draw on every option page, after the option's ad run, until task-579 #13 moves them inside the article.
- Add a P7 test "lot size box present at each shown option, o1 and o4 and a renovation".
- Say what house_details draws when the shown id is the question.

### integration#8 MED: railFit.ts is a "captured" table, but the capture fixture and its test are on no Files line
Evidence:
P:212 "Text-fit table: one new constants file, mobile/src/constants/railFit.ts. Reason: no existing table holds"
P:247 "E7: rail text fit uses the captured table railFit.ts. Undo: measure with onLayout at run time."
mobile/__tests__/reportSizing.logic.test.ts:7 "(mobile/__tests__/fixtures/report-sizing.mock.json; the capture script stays in scratch, FE-48)"
The pattern the plan copies is a fixture of mock measurements plus a logic test that pins the code to it. Here no fixture path and no test that ties railFit.ts to the mock appears on the Files line. That leaves the "text 200 follows the fit table" test checking the table against itself.
Change the plan to:
- Add a fixture path to the Files line (for example mobile/__tests__/fixtures/rail-fit.mock.json), plus its test (a reportSizing.logic-style file, or extend reportSizing.logic.test.ts).
- Name the scratch capture script.
- Say whether railFit.ts values are copied or generated, and that report-units PHONE and its conversion-factor regex see no 3.28 or 10.76 token.

### integration#9 LOW: the press path is one reducer on ui, but later cards need one choose function, and the old chip state is left undecided
Evidence:
P:209 "The REPORT_UI.selectChip reducer (ReportPageHost.tsx:78"
mobile/src/components/surfaces/ReportPageHost.tsx:78 "selectChip: (u: ReportUi, option: string, category: string): ReportUi => {"
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6951) "function choose(id, opts) {"
mobile/__tests__/schemas.test.ts:437 "expect(() => reportProps(parsed as unknown as Parameters<typeof reportProps>[0])).not.toThrow();"
The mock's choose does the ren-0 gate, the roof state, the cost note close, the panel to rest, the page swap, and the rail and chip sync. Task 585 (#12), 576 (#20) and 582 each hook into it. A pure ui reducer cannot hold those effects. chipSelected, CATEGORY_CHIP and ui.chip.report (task-564, read from the server counts) become dead once the pressed chip follows the shown option, and reportPage.behaviour (Files line) pins them.
Change the plan to:
- Name one host function chooseOption(id) as the only press path, with a documented place for the 576 and 585 effects.
- Say chipSelected, CATEGORY_CHIP and the counts-based chip tests are deleted or kept (M5 deleted-code list).
- Keep reportProps(view) callable with one argument, because schemas.test.ts:437 calls it so.

### integration#10 LOW: E2's "one setting" that keeps the task-564 counts and lock is unnamed code shaped only for this card
Evidence:
P:242 "The task-564 counts and lock stay behind one setting. Undo: turn the setting on."
mobile/src/components/surfaces/ReportBinding.tsx:1463 "export function categoryChipsProps(view: PageView, ui: ReportUi): PropsNode | null {"
No setting exists in the code or on the Files line. Keeping a dead branch breaks DoD #8 (nothing added that was not named).
Change the plan to:
- Either delete the counts and lock drawing (the undo is a revert) or name the setting, its home file, and its default.
- Add a test that proves it off.

### integration#11 LOW: the heart.unloaded line is drawn on the first option section only, which a one-option page may never show
Evidence:
mobile/src/components/surfaces/ReportBinding.tsx:1061 "const heartOf = (s: PageSection): HeartState | null => (heart !== null && heart.unloaded && s.id !== firstOption ? null : heart);"
P:604 is the one-option run test list, and it has no unloaded case.
When the shown option is not the first section, the failed-read line (task-484) is never drawn.
Change the plan to:
- Draw the heart.unloaded line on the shown option's section.
- Add a test "unloaded line shows at o4".

### integration#12 LOW: whole-mock accounting for this card's area (RR-1357)
Built as the mock does:
- CAT_ORDER and the three-copy loop.
- The 420 ms and 140 ms moves.
- chipOpen and the ren-0 gate.
- railModel and REN_GROUPS.
- The lock note.
- The 380 ms rail centring and edge fades.
- fitRows (via the table).
- The 260/300/120 page fade.
- hide during loaders (the chips are not drawn while view is null).
- The __v12 hooks.
- Soon CSS (M:934-935).

Owned by a later card:
- panel stops: 585
- hint and hold: 576
- question prompt: 577
- per-option page contents: 579

On no card, or not named:
- lastChip: the mock's railTarget prefers the last tapped chip (M:6815, M:7027), and a chip tap sets it.
- Dup chip copies carry tabindex -1 as well as aria-hidden (M:6454), and E9 names aria-hidden only.
- The page scroll resets at an option change (M:6900 "pbody.scrollTop = 0"). 585 owns the reset at rest, but this card's interim page has no panel.
- The v13-in landing fade (M:8522-8525): AC #10 says 576 lands it, while 576's lines only say "settle to rest".
- The Equal-mode switch SW.tc (M:6455), which is a mock-only trial switch (state it as not built).
Change the plan to:
- Add these as M8 rows or named not-built rows, each with an owner.
- Give the dup copies focusable false.

### integration#13 LOW: the mobile-never-do not-changed reason covers only the spec read
Evidence:
P:469 "scripts/analysis/gates/mobile-never-do.mjs: not changed, it cites Spec 90 lines 55 to 60"
scripts/analysis/gates/mobile-never-do.mjs:38 "for (const rel of walk(root, r)) {"
The gate also scans every changed mobile source file for window, document, fetch, a base Image and web libraries.
Change the plan to:
- Add "and scans ReportBinding, ReportPageHost, SurfaceRenderer, useReportShell and the new railFit.ts; the new code uses no DOM name" to the reason, and run the gate in C2.

### integration#14 NIT: P2's "each value against its mock LABELS line (M:3284)" cannot hold for two new keys
Evidence:
P:318 "Compare: each value against its mock LABELS line (M:3284)."
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6495) is a literal aria-label "Categories".
~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html (M:6761) is the literal 'comes with a pitched roof only.'
So shell.categories and report.rear_pitched_only are not in the mock's label table.
Change the plan to:
- Name those two keys as sourced from mock code literals (M:6495, M:6761), compared by their quotes.

integration: 14 findings

UNVERIFIED:
- The React Native scrollEventThrottle behaviour on iOS (finding 4) is from memory, not checked in this repo or a device.
- The text of RR-1382 and RR-1385 was not read (decision files not opened), so the "never on" wording is judged from the plan only.
- The 25-test sample covered the reasons I could falsify by grep and reading. I did not run any test or generator.
- Later cards 575, 576, 577, 579 and 566 were read at description and acceptance level only. None of them has a plan yet.
- The mock's mouse drag-scroll code (M:6990) was seen but not studied. It looks desktop-only.