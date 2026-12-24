Seat-Reality-J2, reality check on task-578 (head a25bb4ca3). `node scripts/analysis/report-schema.mjs --check` prints "RS-13 WARN (12)" and every other gate PASS. I also ran `--dry-report`, which is read-only. P:n is the card file's line number. I ran no database connection.

Field coverage and plausibility, in short (no finding block needed):
- This card shows no stored data field. It shows words, chip states and targets. The words are page-text keys. Present today: report.new_build, report.renovate_existing, report.rental_build, row.basement and soon.h. About 17 are absent, and P2 adds them. Absent: report.flat_roof, report.6_units, report.secondary_suite, report.garden_suite, report.laneway_suite, report.add, report.inside, report.back_up, report.envelope, report.gut_job, report.underpinning, report.flat_rear_not_offered, report.rear_pitched_only, shell.options, shell.categories, back.text and panel.handle.more.
- The rail targets are the `rail` list, which P1 adds. No `rail` key exists in report-page.json today. The only stored-data inputs are the view's `counts` and `scenes`.

Real data for question (a), from c3-rows.tsv (1,921 lots) and q7/c3-q7.tsv. The two files agree on every count I compared. "Shown" is the projection rule at project.ts:676-681. It needs the permitted row to be "permitted", and for o3 also a headline row not in a hidden state.

| Option | Lots shown | Notes |
|---|---|---|
| o1 | 1,917 | size row computed on 1,909 |
| o2 | 1,917 | size row computed on 1,910 |
| o3 | 1,910 | 1,917 permitted, minus 7 hidden by the houseplex unit floor; size row computed on 1,909 |
| o4 | 1,917 | size row computed on 1,910 |
| o5 | 0 | hidden by the ready list; garden-suite rows exist (suite_gfa_sqm computed 1,897 per type) |
| o6 | 0 | hidden; no laneway scenario is stored at all |
| o8 | 0 | hidden; no scenario and no stored rows |
| o7, o9 to o13 | 0 | no renovation scenario in the 851,003 rows; the c3-rows.tsv filter "renovation" gives 0 |

- The 4 not-permitted lots are 267789, 313834, 336872 and 82039. On them o1 to o4 are all hidden.
- Stored scenarios are only the six: detached_house, detached_houseplex, house_with_secondary_suite, and their three garden_suite twins.

### reality-check#1 HIGH: The plan's premise that the other roof form "has no stored data" is false for o3 and o4, so the ruled Coming soon rests on a wrong fact
The stored recompute holds both fitted families for the other roof form. Counts are per lot, among the 1,917 permitted lots:
- o3 (detached_houseplex), both families computed: 1,700 lots. footprint_fit_m2 is computed on 1,910 lots and footprint_fit_pitched_m2 on 1,700. Another 1,701 lots have both gfa_flat_m2 and gfa_pitched_a_m2.
- o4 (house_with_secondary_suite), both families computed: 1,899 lots.
- o3 lots whose headline is flat but which also hold the pitched fitted set: 1,371.
- o4 lots in the same case: 1,889.
- o3 lots whose headline is pitched A and which also hold the flat set: 328. For o4 that is 10.
- The page table already binds both families on o3 and o4. They are switched by the flags roof_flat_o3 and roof_pitched_o3. o3 binds footprint_fit_m2 and footprint_fit_pitched_m2, and o4 does the same.
- The server's chip counts already say "a shown o3 or o4 counts both forms whatever its stored roof arm".
- What the plan says is true only of the projection, which picks one arm from the headline word. `view.scenes` therefore holds one roof per option. That is a projection choice, not missing data.

Evidence:
- P:120 "scenes holds a value once the report read has returned, and it holds one roof form per option"
- P:243 "a roof chip whose roof form has no stored data is drawn in the RR-1382 Coming soon form"
- src/lib/report-projection/pictures.ts:145 "const roof = reno ? null : SCENE_FACTS.forms[o] ?? (SCENE_FACTS.roof_flip.includes(o) ? f.roof : null);"
- src/lib/report-projection/project.ts:220 "export function roofArmOf(rows: readonly StoredRow[], buildingType: string, pairing: unknown): RoofArm {"
- src/lib/report-projection/counts.ts:6 "unitsOf: the counting unit is the roof form (RR-1312"
- scripts/surfaces/_schema/report-page.json:3220 "when": "roof_pitched_o3"
- The counts above: c3-rows.tsv, scenario detached_houseplex, field footprint_fit_m2 computed 1,910 and field footprint_fit_pitched_m2 computed 1,700. Scenario house_with_secondary_suite gives 1,910 and 1,899. The q7 file agrees.

Change the plan to: In trap 8 (P:120), E3 (P:243) and the heading at P:222, replace "no stored data" with "the projection sends one arm per option (project.ts roofArmOf); the other form's rows are stored on 1,700 lots for o3 and 1,899 for o4". Say that Coming soon is a display choice made for lack of a server flag, not a data fact. Add a named follow-up card (a server read of both arms with a flag per form) and state RR-1385's premise as corrected. Put the follow-up card id in E3's undo.

### reality-check#2 HIGH: On most lots the stored roof is flat, so #9 "pitched" is wrong and E3 and P6 would turn the chip that is currently on into a dead dashed chip
Headline words on shown lots:
- o3: flat 1,497, pitched A 328, pitched B 84 (fit none), none about 1.
- o4: flat 1,898, pitched A 10, pitched B 2, none 7.

Consequences:
- Pressing Rental Build opens o3, which is flat on 1,497 of 1,910 lots (78 percent), not "pitched" as #9 says.
- The mock draws the Flat roof chip pressed (amber, check) on that page.
- P6 draws both chips as Coming soon and "never drawn on". On those lots the rail shows two dashed chips while the page title says flat roof.
- The same happens at o4 on flat lots, 1,898 of 1,917. The "Flat roof" chip is the current state and is drawn dead, not on.
- "Coming soon today" at P:226-227 lists the toggle at o4 and o3 for both forms. That drops the on state for the form that is stored.

Evidence:
- P:69 "Rental Build option-3 (the 2 to 4 unit houseplex, pitched)"
- P:218 "never drawn on or off"
- P:356 "a press does nothing; never drawn on"
- Mock M:6774-6778 draws on: fl and the key flat as the pressed state, from railModel.
- Data: c3-rows.tsv, scenario detached_houseplex, field gfa_max_m2, status computed, flags containing headline:gfa_flat_m2: 1,497. The same filter for headline:gfa_pitched_a_m2 gives 328 and for headline:gfa_pitched_b_m2 gives 84. For scenario house_with_secondary_suite, headline:gfa_flat_m2 gives 1,898.

Change the plan to: Draw the chip of the stored form as on (pressed, aria-pressed true, check glyph, not pressable). Draw only the chip whose target form is not stored as Coming soon. Apply this in P5 for o4 and in P6 for o3. Change the P6 test "never drawn on" to "the stored form's chip is on, the other is soon". Rewrite #9 to read "Rental Build opens o3 in its stored roof form (flat on 78 percent of lots)". Add one fixture per stored form (flat, pitched A, pitched B, none) for o3 and o4.

### reality-check#3 MED: The plan's "Live today" list hides how few New Build rail chips are live, and the default screen is mostly dead
- The default shown option is o1, on 1,917 lots.
- o1's Secondary suite chip targets o4 pitched. That form is stored on only 12 lots (pitched A 10 plus pitched B 2), so it is Coming soon on 1,905 of 1,917 lots, which is 99.4 percent.
- From o2 the chip targets o4 flat, which is live on about 1,898 lots.
- The rail's dead chips (stored 1,917 lots for o1) are a majority of the New Build rail on the first screen.
- P:230 and P:235 are right in rule but give no frequency. A reader would expect a working suite chip.

Evidence:
- P:230 "at o1 and o2, the Secondary suite chip whenever its target is o4's form that is not stored."
- P:235 "the Secondary suite chip when its target is o4's stored form, and from o4 back to o1 or o2;"
- Data: c3-rows.tsv, scenario house_with_secondary_suite, field gfa_max_m2, status computed, flags headline:gfa_pitched_a_m2 gives 10 and headline:gfa_pitched_b_m2 gives 2.
- Mock M:6770-6774: o1's suite chip is to: option-4 and o2's is option-4F.

Change the plan to: Add the counts to P:224-237 (live on 12 of 1,917 lots from o1, live on about 1,898 from o2). Put the question to the operator in P5 or the REPORT: should the Secondary suite chip from o1 go to o4 flat while the roof chip stays separate? The mock has no such state. Keep the existing P5 test, and add a two-lot test (flat o4 and pitched o4).

### reality-check#4 MED: A category with no shown option is under-specified, and E2 removes the guard that exists today
Lots affected:
- New Build has no shown option on 4 lots (the not-permitted ones above).
- Rental Build has none on 11 lots: those 4 plus the 7 where the houseplex unit floor hides o3. o8 is never shown.
- Renovate has none before details on all 1,921 lots.

Problems in the plan:
- P:77 "shows the chip row empty" is ambiguous. It could mean the rail row or the category chips.
- P:141 covers only a missing shown option.
- `shownOptionOf` returns null when the page has no option section (the 4 gated lots). Neither P3 nor the null case at P:138 says what the host does.
- A press on a category chip whose first option is hidden has no target. `chipOpen` M:6260 assumes option-3 exists.
- Today `categoryChipsProps` dims and disables a zero-count chip ("zero wins over locked").
- E2 (P:242) turns the counts off, so a Rental chip would be pressable on 11 lots with nothing behind it.

Evidence:
- P:77 "a category whose options are all hidden shows the chip row empty"
- P:141 "P3 falls back to the first option in summary order when the shown option's section is absent"
- mobile/src/hooks/useReportShell.ts:29 "return order.find((o) => drawn.has(o)) ?? view.sections.find((s) => s.kind === 'option')?.id ?? null;"
- mobile/src/components/surfaces/ReportBinding.tsx:1460 "its lock: zero wins over locked, D3) is dimmed and disabled"
- Data: c3-rows.tsv, field permitted, status not_permitted: 4 lots per scenario. Field gfa_max_m2 for detached_houseplex, status not_buildable: 7 lots.

Change the plan to: Say which row is empty in #17 (the rail row, with the three category chips still drawn). State what a press on a chip with no shown option does: it is inert, dimmed, aria-disabled and opens nothing. This keeps the per-category zero rule while the plain words are drawn. State the host value when no option section exists (shownOption null, no rail, no panel). Add three tests: all hidden (the 4 lots), Rental hidden with New Build shown (the 7 lots), and Renovate before details.

### reality-check#5 MED: The renovation question state is not mapped to the page table, and the "entry off" and "partial" states have no page
Facts:
- The page table has no "ren-0". It has a house_details section, shown only when `house_details_open` is true.
- `house_details_open` is `enabled && none`. When the entry switch is off, or only some owner inputs are stored, both flags are false.
- In those states the question section is not drawn, the renovation options o7 and o9 to o13 are hidden (no stored row), and the Renovate chip's press target ren-0 does not exist.
- The plan's rail at the question (hidden) does match the mock: M:6766 railModel returns null for ren-0, and P:256 says so. But P:322's P3 test list has no mapping from the house_details section to ren-0 for the pressed chip, and house_details carries no category in the page table.
- Before details, stored data gives nothing for o7 and o9 to o13. After details they appear only when the size row is stored, and o7 can be not_evaluated (no-Back word).
- The renovation fixture shows o9 as not_evaluated with the other five shown. A chip would then lead to a not-evaluated page.
- Lots with house details entered cannot be counted from the files.

Evidence:
- src/lib/report-projection/project.ts:140 "return { house_details_open: enabled && none, house_details_entered: entered, partial: !entered && !none };"
- src/lib/report-projection/project.ts:676 "if (reno && status === null) shownAs = 'hidden';"
- P:69 "else the renovation question ren-0"
- P:256 "E16: the rail is hidden at ren-0 and while loaders run."

Change the plan to: In P3 name the shown-option value for the question (the house_details section id) and say the Renovate chip is pressed there. Say what the Renovate chip does when house_details_open is false and house_details_entered is false (entry off or partial): inert, with a test using the existing entry_off fixture. Add a renovation test where one chip's target is a not_evaluated option (the o9 case in the renovation fixture).

### reality-check#6 MED: AC #3 says RS-13 runs strict, and today it would fail for six ready renovation options
`--dry-report` lists for o7 and o9 to o13 the empty cells bylaw_specs and bigger. That is the 12 behind "RS-13 WARN (12)". o5 and o6 (not ready) are separate, and o8 is not ready. `accepted` is empty. No option is accepted, so strict mode as written cannot pass for the renovation set. All ready options also still list waiting values: cost.value and nbr.answer for every one, and bigger.answer for o1 to o4. Those are option-page content (not this card), but "every field the chips, rail and page shows traces to the signed field table" (AC #4) will not hold on screen for those cells. The plan's P0 only requires the check to be green, and WARN counts as green.

Evidence:
- P:63 "RS-13 runs strict for every option the chips, rail and page touches"
- P:295 "which must be green"
- scripts/surfaces/_schema/report-page.json:684 "accepted": [],
- Tool output: `node scripts/analysis/report-schema.mjs --dry-report`, lines for o7 and o9 to o13 read "RS-13 empty: bylaw_specs, bigger".

Change the plan to: Rewrite AC #3's result line as "RS-13 stays WARN (12) for o7 and o9 to o13; the empty cells belong to the option-page card (ADOPT.OPTPAGE), named by id". Add to M2 or M3 that cost.value, nbr.answer and bigger.answer show as the dash on every shown option, and that the comparison rows for them are ruled open to that card.

### reality-check#7 MED: Ads: one shared switch, none per option, and nothing is served, so every real page shows no sponsor where the mock always does
- There is no per-option ad switch. The thirteen ad sections ad_o1 to ad_o13 (with ad_o7 and ad_o9 to ad_o13 included) all read the same field ad_position_1.
- Switches live per position in report-presentation.json. ad_position_1 is on:true and positions 2 to 4 are on:false. The page table has no second or third ad section per option, so the mock's added slots 2 to 4 have no section.
- ad_reno reads renovation_section. It has no `on` key and is not option-keyed.
- Off, or an empty creative, gives no section at all ("no empty box"). A hidden or not_evaluated option places no ad either.
- No producer fills ad_position_1. `src/lib/report-projection` has no hit for it, and the presentation text says "nothing is served yet" (owed to task-216). So on real lots every ad section is absent.
- The mock always draws the sample sponsor inside each option.
- P7's run helper must therefore tolerate a missing ad. A synthetic-fixture run (the fixtures carry one creative on every ad_oN) hides the real state.
- P:365 puts ad_reno's fate to the grounder. The table has it as a separate section after o13, so it would show on no one-option page.

Evidence:
- src/lib/surfaces/report/core.ts:91 "reads as on only for the three older placements, which carry none"
- src/lib/surfaces/report/core.ts:760 "if (s.kind === AD_KIND_SECTION) { // MF-20 path: a declared ad_slot field; a null or empty creative yields no section (no empty box)"
- src/lib/surfaces/report/core.ts:999 "if (!notEvaluated.includes(t.id)) for (const a of built) if (a[0].kind === AD_KIND_SECTION && a[0].option === t.id) place(a);"
- scripts/surfaces/_schema/report-presentation.json:208 "nothing is served yet"
- P:365 "ad_reno is drawn on no one-option page"

Change the plan to: Add a P7 test that a shown option with no creative draws no ad section, and a not_evaluated option draws none. Add a ruled-open comparison row: "mock sponsor present, real page absent, nothing served (task-216)". State that there is one switch (ad_position_1) for all options. In P:365, say that ad_reno stays unplaced, with the reason that the mock has no separate renovation ad.

### reality-check#8 LOW: The rear option is moot today, but the lane flag cannot say "unknown", and o6 has no stored rows
- o5 and o6 are hidden by the ready list, so the rear chip is not offered (P:238, E4). The plan is correct for today.
- The lot's lane reaches the phone as a boolean only. A null flag, where the centreline step was not stamped, reads false. So an unknown lane would offer Garden suite (o5), not "unknown".
- When o5 and o6 are later switched on, o6 has no stored scenario at all. The six stored scenarios have no laneway-suite twin. o6's size and value parts are pending.
- The lane flag is filled from the parcels column abuts_laneway. I could not count lots with a lane from the files.

Evidence:
- src/lib/report-projection/pictures.ts:43 "return { corner: facts.corner === true, lane: facts.lane === true };"
- P:238 "Not offered (RR-1356, o5 and o6 hidden): the rear chip."
- scripts/surfaces/_schema/report-page.json:672 "ready": [
- Data: c3-rows.tsv scenarios, six values only. Filter field suite_gfa_sqm gives 1,897 computed per garden-suite scenario. No scenario name contains "laneway".

Change the plan to: In E4, note that scenes.lane folds unknown into false (pictures.ts drawLot), so a lot with no centreline stamp offers the garden suite. Add that o6 has no stored rows, so the switch-on card must bring its data. Keep the planted lane 0 and lane 1 fixtures.

### reality-check#9 LOW: Several chip entries are unreachable, and one is mis-cited
- P:228 "at o8 (sixplex), both chips;" and P:229 list o8, which is not ready and has no stored rows. The page never draws an o8 page, so those entries cannot occur. The 6 units chip at o3 does occur (1,910 lots) and is Coming soon.
- The Rental rail is dead on all 1,910 lots where o3 is shown, because every chip there is soon (#2).

Change the plan to: Delete the o8 line from "Coming soon today" and keep "6 units at o3". Count it in #3's frequency note.

### reality-check#10 NIT: Mock citation and text slips
- #14 (P:74) puts the pitched-only literal at M:6763. The literal `rearFlat` is at M:6761, and M:6763 is the REN_GROUPS line.
- The mock's text for report.flat_rear_not_offered ends with a full stop: "Flat roof is not offered with the {rear}.". P:74 and the P2 value comparison write it without one. P2's check against the mock's value will fail on the stop.

Evidence:
- Mock M:6761 "rearFlat: function () { return 'The ' + REARW.toLowerCase() + ' comes with a pitched roof only.'; }"
- Mock LABELS line M:3284 "report.flat_rear_not_offered":{"mock":"Flat roof is not offered with the {rear}."

Change the plan to: Cite M:6761 for the pitched-only literal. Write the value with its full stop in P2 and #14.

reality-check: 10 findings

Could not check (UNVERIFIED):
- The count of lots that have a lane (abuts_laneway true) and the fill rate of the flag. The parcels column is not in any file I was given. Only a column checksum appears in c3-pre.out.
- The count of lots with house details entered, and the stored renovation rows for o7 and o9 to o13. c3-rows.tsv holds no renovation scenario, and owner inputs are not in the files.
- Lots whose size is implausible. Those lots become not_evaluated at project.ts:679. That needs lot_size_sqm, which is not in the files.
- Today's live roof-form chips on a real phone (I did not run the app).
- Whether the picture library holds both roof pictures for o3 and o4. That needs the database, which I was told not to touch.
- The dev c3-rows.tsv holds the recompute's output, not the live serving table. I assumed the recompute is what the page will read.