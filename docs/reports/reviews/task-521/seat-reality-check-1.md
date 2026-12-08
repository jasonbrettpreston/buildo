# Seat report: reality-check, task-521 plan round 1 (PLAN-521-v2)

Seat: reality-check. Opened: the card in full, context-r1.md, the brief from line 84, and the approved mock ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, not pub/B.html). From the mock I read the CSS at :56-61, :63-71, :224-227, :246-309 and :457-458, the markup at :1079, :1087, :1585-1595 and :2079-2085, and the code at the board head c634b0ee4. The plan's 1df4b4432 is an ancestor of that head. No database, no test, no env file, no write.

Mock facts the findings rest on:
- The box is `.side`: padding var(--s5) = 24 px, radius 24, shadow --sh-2, sticky at top 24, max-height calc(100vh - 48px), gap 24 between the list and This lot.
- The page grid at 1100+ is `minmax(0,1fr) 320px` with `column-gap:var(--s8)` = 64 px, max-width 1120.
- Rows are `.jlist.th`: a 72x52 thumbnail, min-height 52, an amber-ink "Option N" line (13/18), the name 14/20 at 600, and "Max build" 13/18.
- "All lot details" ends with a chevron svg.
- The sheet is `.sheet`: max-width 480, a grab bar, an h2 at 20/26 700, the list at max-height 60vh, and Close as `.btn-ghost` (min-height 44, 16/24 at 600, colour t2).
- The bar button is a link with a chevron and a hidden "(show all options)" label.

Confirmed true against the mock and code:
- F1: no `.glance` element is in the markup. `.glance{display:none}` at :299 hides a v2 class, and the cover `rc-glance` is never hidden.
- The 375 px 60vh list (:71), the 24 px sticky top, and the 44 px link and Close floors all match the mock.
- summary.heading reads "{count} options" (report-presentation.json:378).
- core.ts:574 and :588: the count fill, and no summary when no option is drawn.
- Hidden options leave both the items and the count.
- A null lot value builds `dash` as the part text (core.ts:543 path).
- The TG4 and E-GAP pin shapes: summary 3 becomes 1, and the gap rows drop by two.
- ReportPageHost's detail sheet is mounted only while open (:130-142).
- F12: the StaticBinding.tsx:291 note about `min-[1081px]` is real.
- FE-41, fe.18, fe.31, fe.36, fe.45 and fe.57 sit at the cited Spec lines.

### reality-check#1 HIGH: the lot ref cannot be matched "by role and element id" because the summary role and the lot role never equal
- Cite: scripts/surfaces/_schema/report-page.json:3265 `"role": "row.label",`
- Reason: the plan builds a `from` part "from the lot section's built part with the same role and element id". The About this lot parts have roles `row.label`, `row.value` and `row.source`. The new summary roles are `lot.label` and `lot.value`, so a same-role match returns nothing for every row. The lot rows are also not one part each. Frontage × depth is label F3 plus three value parts, F3.1, F3.2 and F3.3, all with role `row.value`. The brief alone then picks F3.1 for an F3 label, and F4 and F2 each have a second same-role neighbour (F2.1 source, F5 and later rows). The plan never says which lot role each `lot.label` and `lot.value` reads.
- Fix: replace the sentence in Scope 2 with "core.ts builds a `from` part by finding, in the section named by `from`, the built part whose role is the named `row.label` or `row.value` and whose brief equals the part's own element id (F2, F3, F3.1, F3.2, F3.3, F4); the table part names that lot role in a new table key `lot_role`, the summary role (lot.label or lot.value) stays its own".

### reality-check#2 HIGH: assertPage and the resolve loop refuse or skip a ref part that has no `option`, and the plan names none of these lines
- Cite: src/lib/surfaces/report/core.ts:645 `if (p?.kind === 'ref' && (s?.kind !== 'summary' || typeof p.ref !== 'string' || typeof p.option !== 'string'))`
- Reason: the plan says the built lot part is "an ordinary ref part (no new key)". It has no option section, so assertPage line 645 throws RR-PAGE for every lot part. The build rule at core.ts:519 also requires `p.option` to be an option section id. The resolve loop at core.ts:574 `if (p.option === undefined) { parts.push(spec.fill === 'count' ? ...` copies such a part through with `text: ''`, so nothing fills the text. The web summary, the phone summary and the landing capture all group by `p.option`, so a ref part with an empty option needs its own place in each. The plan lists none of the three core.ts lines as changes. Its red plants name only "a `from` outside the summary" and "a copied value".
- Fix: add to Scope 2: "core.ts:519, :574 and :645 gain a lot-ref branch: a part with `from` is exempt from the option rule, is resolved in the :574 loop from the named section's built part, and assertPage at :645 accepts a ref with `ref` and no `option` only when its text equals that lot part's text; the red plants include a lot ref with an empty text".

### reality-check#3 MED: the root grid classes are unconditional, so the web landing (which draws the same component) changes at 1100 px and wider
- Cite: src/components/report/ReportPage.tsx:460 `<div data-report-page data-target={view.target} data-details={view.layout.details}`
- Reason: Section 5 gives the root `min-[68.75rem]:grid-cols-[minmax(0,430px)_320px] gap-x-8 max-w-[782px]` with no condition. The landing draws the same ReportPage with a sample view (src/components/surfaces/web/StaticBinding.tsx:1210 `return <ReportPage key={k} view={reportOf(p.view, 'sample', ctx.report)}`). The capture drops the parts after the items (F7), so the landing has no box. At 1100 px and wider it would still get a 782 px grid with an empty 320 px track, with the sections off-centre in the left 430. Plan F7 and "web-landing.logic.test.ts:385-393 unchanged" test text only, not layout. The ui test "375 px: the box is not drawn there" does not cover this.
- Fix: add to Section 5: "the two-column root classes are added only when the summary section holds a list.heading part (the box is drawn); a view without it keeps `mx-auto grid max-w-[430px]` at every width; a ui test mounts the landing sample at 1100 px and asserts the root classes are unchanged".

### reality-check#4 MED: Section 4 says the box binds a parcels column `zone_label`; the declaration binds zoning_zn_string
- Cite: scripts/surfaces/_schema/report-v2.decl.json:219 `"source": "parcels:zoning_zn_string",`
- Reason: Section 4 says "Those bind the parcels columns lot_size_sqm, frontage_m, depth_m and zone_label (the gap row's zoning_zn_string is not what F4 binds)". `zone_label` is the declared field name (report-v2.decl.json:216). Its source is `parcels:zoning_zn_string`, so the gap row's column is exactly what F4 binds. There is no stored `zone_label` column. The stored-data claim that the plan says it checked is wrong, and a builder who checks it will find no column.
- Fix: replace in Section 4 "and zone_label (the gap row's zoning_zn_string is not what F4 binds)" with "and zoning_zn_string (the field zone_label, report-v2.decl.json:216-219)".

### reality-check#5 MED: layout numbers depart from the mock without saying so (gap 64 vs 32, padding 24 vs 20, row form)
- Cite: src/components/report/ReportPage.tsx:334 `<a href={`#${o}`} data-item={o} className="grid gap-[2px] rounded-xl border border-report-line bg-report-card px-4 py-3`
- Reason: the plan's "Layout" lines and Section 5 state the as-built 430 column and 32 px gap. The mock gives:
- `.page{column-gap:var(--s8)}` = 64 px, and `.side{padding:var(--s5)}` = 24 px with 24 px between the list and This lot. The plan says "padding 20" and "32 px apart".
- Section 6 names the 688/736 columns as not built, but never the 64 px gap or the 24 px padding.
- The box rows in the mock are the `.jlist` form: borderless, min-height 52, hover well, "Option N" in amber-ink 13/18, name 14/20 at 600, number line 13/18 in the soft colour. The plan has the box reuse the summary's bordered card markup (:334, 12 px label, 16/22 title), so the box's rows are neither the mock's nor the plan's "rows 14/20". "Link 44 px" is also not the mock's 52 px row.
- The mock puts a chevron svg after "All lot details"; the plan has none.
- All of these are departures the plan never lists in Section 6.
- Fix: add to Section 6 "Departures from draft v3, each ruled by RR-0867 item 3 only as far as the plan names them: box padding 24 (plan 20 corrected to 24 to match :272), column gap 32 (v3 64), rows drawn in the summary item card form (v3 .jlist rows, 52 px, amber option line), and no chevron on All lot details"; or change the plan to the mock's 24, 64 and `.jlist` numbers.

### reality-check#6 MED: the phone sheet's numbers come from the existing sheet, not from the mock's sheet, and the plan says they are v3's
- Cite: mobile/src/constants/reportPage.ts:194 `sheetTitle: 'mt-[4px] text-[18px] leading-[24px] font-bold text-report-ink',`
- Reason: Known trap 13 says "every new word is v3's" and Section 5 says "Phone sheet: the host's BottomSheet with the existing backdrop and colours". In the mock the sheet title (`.sheet h2`) is 20/26 at 700. The existing class is 18/24. Close in the mock is `.btn-ghost` 16/24 at 600 in the t2 colour. The existing `cancel` (reportPage.ts:210) and `cancelText` (:211) are 15/20 at 600 in the dim colour. The mock's sheet is the card colour with a 24 px radius and a 480 px cap. The host sheet uses H.inner and a 20 px radius. The plan's own line "Close uses the existing cancel class (:210)" is therefore a departure it does not list. The one 44 px height claim is true (cancel is min-h 44), which settles the plan-ux#6 concern.
- Fix: add to Section 5: "Phone sheet departs from v3 in the title (18/24, v3 20/26), Close (15/20 dim, v3 16/24 t2), the sheet colour and radius (the host's, v3's card colour and 24), and the 480 px cap; these follow the existing sheet pattern (fe.31)". Or give new classes with v3's numbers.

### reality-check#7 MED: list.heading has no element id, and list.heading and close are not placed in the phone page tree
- Cite: mobile/src/components/surfaces/ReportBinding.tsx:63 `export const UNSHOWN: Record<string, { role: string; whenPending: boolean }[]> = {`
- Reason: Scope 1 gives `lot.heading`, `lot.all` and `close` their element ids (RR.2, RR.2, OS.1) and gives `list.heading` and the six `lot.label` and `lot.value` parts none. The brief pattern and the P1 placed-ids test (report-page.logic.test.ts:54-63) need a brief on every part, so the builder must guess it. ReportBinding.done() (:134-139) throws for any part that is neither placed nor in UNSHOWN. UNSHOWN has entries for `option` and `sheet` only. The plan lists only "the four lot.* roles" as not drawn. If the sheet is a separate tree from the summary's tree, `list.heading` and `close` are not drawn in the page tree and throw there as well. The plan does not say whether the sheet shares the summary's part-index set (`P.used`).
- Fix: add to Scope 1 "list.heading carries element id RR.2 (the box heading) and the six lot parts carry their lot element ids F2, F3, F3.1, F3.2, F3.3 and F4", and to Scope 5 "UNSHOWN gains a summary entry for lot.heading, lot.label, lot.value and lot.all, and the page tree marks list.heading and close used when it builds the sheet from the same part indexes (state which)".

### reality-check#8 LOW: Android Back needs a change to the existing hardware-back effect and the plan names none
- Cite: mobile/src/components/surfaces/ReportPageHost.tsx:97 `const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (sheetOpen) setSheetOpen(false); else setUi((u) => REPORT_UI.closeDetail(u)); return true; });`
- Reason: the plan tests Android Back and claims it, but the Scope 5 code list names only open state, the actions and the sheet. The effect at :96 returns early unless `sheetOpen` or `detailOpen` is true, and the handler closes the lot-size sheet first and otherwise the detail. An options-open flag is in neither branch, so with the sheet open Back goes to the screen's own Back or to the detail close.
- Fix: add to Scope 5 "the BackHandler effect in ReportPageHost.tsx:96-99 also depends on the options flag and closes it first".

### reality-check#9 LOW: the box row for an option with no size has no Max build line, and the phone bar is not the mock's bar
- Cite: scripts/surfaces/_schema/report-page.json:716 `"content": "summary.max",`
- Reason: the Description says each box row has "its Max build line, the same texts as the summary". The table marks item.max `ne: false`, and item.unit `ne: false`. A not-evaluated option therefore shows its label, title and "Not yet estimated", with no "Max build:" line. The mock row always shows one. The launch scope covers options the engine does not price today, and they have no Max build line in the box or the sheet. Separately, the bar button text in the plan, "Show all options", is not v3's word: the mock has a hidden label "(show all options)" at :1079 inside a link with a chevron, and Question 1 leaves the chevron out. The bar in the code is a text Back button, the address and a Track button (ReportBinding.tsx:574-582), not the mock's arrow, address and chevron. The plan says only that the chevron is a question.
- Fix: add to the Description and AC 1 "an option that is not evaluated shows Option N, its name and Not yet estimated, with no Max build line, in the box and the sheet, as in the summary", and name "Show all options" in trap 13 as the plan's own capitalisation of v3's "(show all options)".

### reality-check#10 LOW: "Each lot text equals About this lot's" omits the source line and rests on wrapping text the plan never sizes
- Cite: scripts/surfaces/_schema/report-page.json:3277 `"content": "sheet.now"`
- Reason: F2 in About this lot is the value and a second line, "City lot record" (row.source F2.1). The box's lot rows carry only F2, F3 and F4, so the box's Lot size is shorter than About this lot's. AC 1's "equals" holds for the value part, not for the row. F11 notes that the box shows both units where the mock shows one ("3,057 sq ft · 284 m²" against the mock's "2,749 sq ft"). Frontage × depth is three parts (value, "×", value), each in the ft and m form, in a 280 px box (320 minus 40 padding) at 14/20, beside a label in a flex row. No line says it wraps or where.
- Fix: change AC 1 to "Each lot value part equals About this lot's value part (the City lot record line stays only in About this lot)" and add to Section 5 "a long lot value wraps under its label in the box".

## UNVERIFIED
- The exact text a populated Frontage × depth builds (rule len_ft_m_paren), so the width finding in #10 is by reasoning about three formatted parts, not an observed string.
- Whether a not-evaluated option's item.value copy keeps pending styling on the web (the ref part's kind is `ref`, so the existing pending style is skipped; pre-existing and not read for this card).
- The census of tests that assert one summary item per `data-item` or one brief per section across the repo. I opened report-page.ui.test.tsx :34-48 and :208-219 and report-page.logic.test.ts :44-75 and :155-163 only. A lot part carrying brief F2 inside the summary section could trip a rule I did not find.
- The 72 report goldens and the page-golden count (not opened; fixtures are large).
- Whether ReportPageToggles or an admin wrapper puts an overflow on an ancestor that would stop `sticky` working (the component file was not opened).
- The generator behaviour behind the --check commands in C1 (not run, by the read-only brief).
- The surface-conformance C-2b and C-8 pin values after the change (measured only by a run).
- Spec 99's "starts closed on every visit" and RR-0575's form: cited by the plan, not opened.
