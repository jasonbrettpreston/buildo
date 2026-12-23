### reality-check#1 HIGH: Total build cost is "Not yet evaluated" on every option, in every fixture and in live data; no cost string exists for the roll, the parse or the bubble comparison
scripts/surfaces/_schema/report-page.json:1635 "task-214: no scenario cost run yet (parcel_cost_menu scenario keys"
Every option section has cost.value with pending "available" and no field. The pending sits at report-page.json:1635, :2564 and :3591, and it is the same for o5, o6, o7 and the rest. Every page fixture (v21, entered, entry_off, lot_view_*, renovation, props/page_*) sends cost.value as kind pending, text "Not yet evaluated". The saved check says cost is computed at open and not stored; the at-open pricer (task-277) is LATER and unbuilt. No `scenario:` key exists in 0 of 416,187 menus. PAGE_RULES in src/lib/report-projection/format.ts:19 has no cost rule, so no server cost string format exists.
Effects against the plan:
- U1 reads cost.value (P:74), but it never holds a figure today. The bubble draws a dash on every option, plus the one NYE line (M:6644-6651, `v12-nye`).
- The mock's default state 0 shows "$424K" style costs. So `bubble (imperial and m2)` cannot go green at P:385 on any default row, and T-W1 (P:331) can only assert the size half.
- costParse and costFormat (P:197, ports of M:6325-6326) are written against the mock's "$424K / $1.2M" sample. No producer emits that form, so T-R3 would pin an invented format.
- The cost note text (mock key shell.cost_estimate_from_sample, "The cost is an estimate, from sample figures.") would ship beside a permanent dash. "Sample figures" is untrue for real prices, and the settings line "More preferences go here. Sample only." (P:218) is placeholder copy.
Change the plan:
- Say in section 2 and section 11 that cost.value is pending on every option until task-277, and that the cost half of the bubble compares only on `stt=part` rows.
- Hold costParse, costFormat and T-R3 until task-277 fixes the string, or mark them UNVERIFIED with the format taken from the card that adds it.
- Add a fixture or unit case with a priced cost.value, so the roll path has an input.
- Ask the grounder (C3) to rule on shipping the "sample figures" and "Sample only" wording.

### reality-check#2 HIGH: the real "not evaluated" state is kind value with the dash, not kind pending, so the plan's dash flag misses it
src/lib/report-projection/project.ts:693 "if (shownAs === 'not_evaluated') notEvaluated.push(o.id);"
P:92 says "kind pending means Not yet evaluated; kind value with the null text is drawn as sent" (P:449 and P:196 agree). The server does the opposite for real lots:
- A shown option whose stored row is null or not_evaluated gets no `values` key, so the part is kind value with text "—". Fixtures: o4 in every page fixture has size.value, size.unit and size.m2 all kind value "—"; page_renovation o9 the same; page_all_null sends every value as null.
- kind pending occurs only for o5, o6, o8 (no field) and cost. Live data hits the value-dash arm: gfa_max_m2 is null on about 0.6% of lots, gfa_pitched_m2 on 7.1% of houseplex lots (1785 of 1921), and gfa_max_m2 serves o3 and o4. All of this is UNVERIFIED against live rows (see UNVERIFIED).
Consequences as the plan stands:
- In imperial the bubble draws value "—" plus unit "—", which reads "— —".
- No NYE line is drawn, where the mock draws the dash, aria-label NYE and one NYE line (M:6644-6651, `nyeA`). This does not match the mock's state.
- In metric the m2 text "—" has no space, so areaSplitOf draws it whole. That is fine, but the NYE line is still missing.
Change the plan:
- The dash flag is true when kind is pending, or when kind is value and the text equals the page's null dash (content key states.null_value).
- On the dash, drop the unit part.
- Add T-W2b: o4 with "—" in all three size parts draws one dash, no unit and one NYE line, in both units.

### reality-check#3 HIGH: the plan's claim "every option sends size.m2" is false as stated, and o5, o6, o8 are never sent by the live server
src/lib/report-projection/project.ts:699 "o5, o6 and o8 have no lineage entry and get none"
The page table has size.m2 (rule area_m2, same field as size.value) on o1, o2, o3, o4, o7, o9, o10, o11, o12 and o13. o5, o6 and o8 have only a pending size.value and cost.value, with no size.m2, no size.unit and no size.badge field (report-page.json:5368 is the o5 MF-107 pending).
Where each fixture stands:
- Every fixture has m2 for o1 to o4. entered, entry_off, gallery, lot_view_* and renovation draw o5, o6 and o8 pending.
- Only renovation and props/page_renovation carry m2 for o7 and o9 to o13.
- o4, o9 and all of page_all_null carry m2 as the dash.
READY_IDS (project.ts:346) leaves o5, o6 and o8 out of ready, and the projection hides every id not in ready (:699-702). So the fixture arm that T-W2 tests ("o5 shows the dashes", P:332) is a state a real page never produces.
Units needs no server change for the options that are shown, and that part of the claim holds. Section 2 (P:63-67) and section 11 must say so precisely:
- m2 absent means o5, o6, o8 (hidden live).
- m2 present as "—" means a null value (finding 2).
Add a T-W test on a shown option with "—", and keep o5 only as a fixture-shape guard.

### reality-check#4 HIGH: renovation options label the first figure "Size", not "Max build size"; the plan reads size.label from the part
scripts/surfaces/_schema/report-v2-seed/page-text.json:22 "tile.reno.size.label"
P:70-71 (U1) says "size.label: the server text Max build size, which is the mock's row.max_build_size". Only new-build options bind tile.size.label ("Max build size", page-text.json:8). o7 and o9 to o13 bind tile.reno.size.label, text "Size". The renovation fixtures read size.label "Size", size.sub "(up to)" and size.suffix "See details: Back". The mock's bubble prints L('row.max_build_size') for every option, renovation included (figsHTML, M:6649), so the app would print "Size" where the mock prints "Max build size". The renovation tile also has cost.suffix.
Change the plan:
- Draw the bubble label from one content key, either a new screen key for row.max_build_size or the existing tile.size.label content.
- Do not read size.label from the option part.
- Fix the P:75-76 remark ("row.max_build_size ... are not screen keys").
- Add the renovation row (o7) to T-W1.
- State that size.sub, size.suffix and cost.suffix are not drawn in the bubble, as the mock does.

### reality-check#5 MED: the loader's metric rows cannot come from the summary, and summary and option parts can disagree
mobile/src/components/surfaces/ReportBinding.tsx:1248 "const v = s.parts.find((p) => p.option === o && p.role === 'item.value');"
storyRowsOf reads the summary section only (role item.value and item.unit). Summary items are refs to size.value and size.unit, and carry no m2 part. U4 (P:78) says metric reads the option's oN.size.m2, which lives in the option section, so the function must look up the option section by id, not summary parts.
Where the two disagree: props/page_not_evaluated (ne ["o2"]) has the summary row for o2 as kind content `summary.not_evaluated` ("Not yet evaluated"), while the o2 tile still carries "2,885", "sq ft" and "268 m²". The loader would show NYE in imperial and a number in metric. The same applies to the bubble, which reads parts (P:75).
Real data: a not_evaluated option has no value keys, so tile and summary agree (finding 2). The page_not_evaluated fixture is synthetic and inconsistent.
Change the plan:
- U4: find the section by option id, and treat a missing section, a pending part or a dash as the pending row.
- Take "pending" from the summary row first in both units.
- Add a metric loader row to T-W1 with a null o9 (renovation fixture) and an ne option.
- Note that o5, o6 and o8 have no section live, so their rows are pending in both units.

### reality-check#6 MED: titles carry a roof word on o1 and o2 always and on o3 and o4 only in the pitched and flat variants; after the drop o1 and o2 are the same
scripts/surfaces/_schema/report-v2-seed/page-text.json:197 "Detached House · Pitched Roof"
Titles with a roof word (page-text.json:197-210; fixtures):
- o1 "Detached House · Pitched Roof" and o2 "...· Flat Roof".
- o3 and o4 have three title parts each, chosen by flags title_plain_o3, title_pitched_o3 and title_flat_o3 (and the same for o4). The plain form has no roof word; the pitched and flat forms end in "· Pitched Roof" or "· Flat Roof".
- Renovation, o5, o6 and o8 titles have no roof word. "· Full" and "· With Underpinning" are not roof words.
The mock drops by a regex on the end of the title (M:6283-6284, /· (Pitched|Flat) Roof$/), so the result is "Detached House" for both o1 and o2. P:195 turns that rule into a hand list (BUBBLE_TITLE_DROP, O2). After the drop, nothing on the screen separates o1 from o2 until task-578's roof chip shows, and this card's bubble comes first.
Change the plan:
- Make the drop data the suffix rule itself: the closed pair of roof words, anchored at the end.
- Read the shown title part (the one the server sent), not a table by id.
- Record that o1 and o2 are identical after the drop and that the roof chip is task-578's.
- Add o3 pitched, o3 plain and o2 to T-W1, which today names o1 only.

### reality-check#7 MED: the bar title is the server's address with ", Toronto" added, which the mock's 50-character sample does not carry
mobile/src/components/surfaces/ReportBinding.tsx:1152 "const titleText = node('Text', { key: 'title', testID: 'report-title'"
The title is derived: 'address'. The address is built from page parts number, space, street and `address.city`, which is ", Toronto" (report-page.json:804). So "2150 Lake Shore Boulevard West" arrives as "2150 Lake Shore Boulevard West, Toronto" (39 characters). The mock's LONG_ADDR (M:9552) is 50 characters and ends ", Rear Laneway House", a form the server never sends. The mock's default bar address (v4data) is "306 Cranbrooke Ave", with no city.
At 375 px, three 48 hit boxes (144) leave about 215 px or less for the title at 17 px, so about 20 characters before the ellipsis. With ", Toronto" every real address ellipsizes earlier than in the mock, at 160% and 360 px even more. The mock cannot show this.
Change the plan:
- T-H2 and the `long` setting (P:339, M:9590) use the server form, number street ", Toronto", with the harness address input.
- Compare the bar title as ellipsized in both.
- Ask the grounder whether the bar drops ", Toronto" (a change to the address parts; mock rule 10) or keeps it as a ruled difference.

### reality-check#8 MED: the bubble's bottom, and so the model-bottom fixture, differs because the app's bubble always has the NYE line the mock's default does not
scripts/analysis/report-compare.mjs:29 "values: ['0', 'slow', 'off', 'err', 'part', 'nf', 'empty', 'long', 'rm']"
The mock adds class v12-hasnye when the bubble holds the NYE line; padding becomes 4 top and 2 bottom, and the bubble height changes (#bub.v28-bks.v12-hasnye, M:2290-2291; bubbleTops, M:6632-6637 measures it per option). In the mock's state 0 only o5, o6 and o8 carry the NYE line. In the app, every option carries it, because cost is pending on all of them (finding 1) and size is a dash on null lots. The plan captures CH per category from the mock's state 0 (P:127), and the bubble's bottom and the model top are derived from it, so the card and picture rows differ for every o1 to o4 option. T-S1 and T-F1 (P:132, P:279) would compare the app with a mock fixture that never had the line.
Change the plan:
- Capture the CH rows with both bubble forms (priced and NYE), key the lookup by whether the shown option's figures are NYE (known from the page), and add a second fixture dimension.
- Or rule that the shell rows run on `stt=part` for o1 to o4.
- In either case add the no-NYE and NYE bubble heights to reportSizing, with the 2-pixel and 4-pixel padding cases.

### reality-check#9 MED: T-S5 does not test the clamp, and the k clamp binds only below 625 px of window height
scripts/analysis/report-compare.mjs:31 "driver: 'browser viewport height from ph (l sets 430 by 932)'"
The plan's k (P:116) matches bubbleK (M:6556-6557), which reads window.innerWidth and innerHeight, not the slot. Worked values:
- 360 by 667 (viewportOf :56: height m is 667): min(1, 360/390 = 0.923, 667/844 = 0.790) = 0.790.
- Text 100: k = 0.790. Figure 26 gives 20.5 px, unit 13 gives 10.3 px, label 11 gives 8.7 px, which the 10 px floor lifts to 10. Top round(10k) = 8.
- Text 130: 1.027, so k = 1. Text 200: 2.0, so k = 1. Labels stay at 11 px and nothing clamps.
- kMin 0.74 binds only when window height is below about 625 (H/844 below 0.74), which is the T-S4 case (H 600).
P:136 puts T-S5 "k clamps ... at 360x667 and 200%". At 200% k is 1. At 667 the kMin clamp does not bind and the 10 px floor binds only at text 100. The mock applies the scaling only when k is below 1 (the class v28-bks, M:2292-2300); at k = 1 it uses the base CSS.
Change the plan: T-S5 is two rows.
- 360 by 667 at text 100, with k 0.790, label 10 and top 8.
- 360 by 600 at text 100, with k 0.74 and top 7.
Text 200 at 360 by 667 expects k = 1 and label 11. T-W6 (P:336) has the same wording.

### reality-check#10 LOW: split of the server size string is safe, because the server formats a fixed shape
src/lib/report-projection/format.ts:47 "const sqft = grouped(Math.round(n * sqftPerM2));"
What actually arrives, from format.ts (formatPageRule) and the fixtures:
- Imperial: size.value is grouped digits ("2,670", "4,435", "1,180"); size.unit is "sq ft".
- Metric: size.m2 is one string, grouped digits, one space, then "m²" ("248 m²", "1,234 m²" for four digits or more).
- Null: "—" alone.
- No range, no tilde, no "sq ft" in the m2 part, no decimals; the area rules never emit a thousand separator other than a comma.
So areaSplitOf at the last space (P:76) is correct for all of these. The plan must also say:
- An empty or non-string part is the dash path.
- "—" must not be split.
- The split is only for the draw; the accessibility label keeps the whole server string.
Add the "1,234 m²" and "—" cases to T-R1.

### reality-check#11 LOW: server m2 and the mock's on-phone multiply can differ by 1 for about 5% of values; keep the server value
src/lib/report-projection/project.ts:356 "const displayedSize = (rule: string, m2: number): number"
The server rounds m2 as Math.round(n) (format.ts, rule area_m2) and sq ft as Math.round(n x factor). The mock multiplies its already-rounded sq ft by 0.09290304 and rounds again (fmtArea, M:6301; SQM, M:6223). Whenever the rounded sq ft moves the product across a .5 boundary, the two differ by 1 (about 5% of lots, an area of 0.046 m² around each half).
The six fixtures agree: 2670 gives 248, 2885 gives 268, 4435 gives 412, 540 gives 50, 1180 gives 110, 1650 gives 153, 780 gives 72. The six lots run over one captured page, so no pair shows it. A real lot can. Do not change the app to match the mock, because rule 5 and FE-44 make the server value the truth. Record in section 2 that a one-unit metric difference on a real lot is the server rounding and not a defect. If a pair fails by 1, rule it ("server m2 is round(n); mock is round(round(n x F) x SQM)").

### reality-check#12 MED: K2 reads "first accepted option", but the page has no accepted list and the page table's accepted list is empty
src/lib/report-projection/project.ts:346 "const READY_IDS: ReadonlySet<string> = new Set((reportPage as unknown as { ready: string[] }).ready);"
P:142 (K2) says "the first accepted option of the summary order". The page table's `accepted` is `[]` (report-page.json:684): it is the RS-13 gate list, not a view member. The view carries only the drawn option sections and the summary rows, and the display switch is `ready` (project.ts:346-349, :699-702).
Read literally, K2 resolves to nothing for every lot. It also does not say what happens when:
- o1 is hidden (props/page_option_hidden draws o2 first).
- A hidden option leaves the summary empty.
- The summary says NYE for an option the tiles show (finding 5).
P:452 says no figures and no heart in that case, which is right but not tied to K2.
Change the plan:
- K2 is "the first option section in summary order that the page draws", with a null result and no bubble figures when the summary has none.
- Say that the harness `accepted` list is not read.
- Add page_option_hidden (o1 hidden, first is o2) and a no-option page to T-K1 or T-W3.

### reality-check#13 MED: a null or loading tracked list reads as untracked, so a press on an already-tracked lot POSTs again and then offers an Undo that deletes the earlier tracking
mobile/app/(app)/parcel-tool/[parcelId].tsx:75 "const tracked = saved || (trackedList.data?.lots.some((l) => l.parcelId === parcelId) ?? false);"
While useTrackedLots is loading, errored or has no data, `trackedList.data` is undefined and the heart reads false. P:455 says only "a press sends a POST". The new Undo (K1, K3) then runs remove (DELETE) for a lot the user tracked in an earlier session. The POST may return 200 (is it idempotent? UNVERIFIED), the toast says "Tracked" for a lot that was already tracked, and Undo untracks it.
The plan's K1 (P:141) keys saved, failed and removed by parcelId but keeps `?? false` for the null state.
Change the plan:
- A tri-state `tracked` (true, false, null).
- While null, the heart is drawn disabled or neutral (not filled, no toast), or the press waits for the list to settle.
- T-K1 gets a case "list not loaded: the press does not POST", with the retry path from P:455.

### reality-check#14 LOW: renovation options never show on live data today, so the renovation bubble is exercised only by fixtures
src/lib/report-projection/project.ts:676 "if (reno && status === null) shownAs = 'hidden';"
The saved field check found zero rows for every reno_* field (13 in the decl) and no renovation_* building type in parcel_maxbld_scenarios. A renovation option with no own size row is `hidden`, and one with a row but no back is not evaluated (:683-690). So live, o7 and o9 to o13 are hidden or the dash. Their bubble figures, the renovation title, "Size" label and (up to) are never filled from real data until the renovation turn-on cards (task-556 C3, task-282/283) land.
The plan's T-W1 renovation case and the `Existing house` state therefore test only the fixture shape. State in section 11 that renovation is verified on fixtures only, and put `UNVERIFIED on live data` on the M2 and M8 rows for options o7 and o9 to o13.

### reality-check#15 NIT: this card's schema fields are only title, size.label, size.value, size.unit, size.m2, cost.label, cost.value and the address; the shell shows no field
scripts/analysis/report-schema.mjs:189 "const WAITING_ROLES = Object.freeze(['size.value', 'cost.value', 'bigger.answer', 'nbr.answer']);"
Stated for the record, since the standard asks. For the mock fields this card draws:
- Title: page text (option.oN.title or its pitched and flat variants); there is a schema entry for each and no stored field.
- Max build size: size.value, size.unit and size.m2. The fields are gfa_pitched_m2 (o1), gfa_flat_m2 (o2), gfa_max_m2 (o3 and o4) and reno_* (o7, o9 to o13); o5, o6 and o8 have none (pending, role in WAITING_ROLES). All are declared; none is verified for all lots.
- Total build cost: no field, no decl entry for the scenario keys, no stored data (finding 1).
- Address: parts address_number and linear_name_full, and the fixed ", Toronto".
- Top bar, lot heart, settings sheet, Units, toast, cost note, wordmark and picture-card sizes: no report field. Units is a phone preference; the heart is the tracked-lots list; the others are page text or layout.
If the plan wants a row per element in section 10, M8 rows 1 to 8 should say "no field" for those.
