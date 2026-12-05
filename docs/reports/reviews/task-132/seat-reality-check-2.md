reality-check#1 MED | CARD:403 | The draft draws "(estimated)" inline on the Front yard sheet value on both options. The plan builds Front yard as a plain len_ft_m_paren value and files only the notes-list sentence to task-127, so the inline marker is neither built nor sent anywhere.
card :403 "B9.14 Front yard (front_setback_used_m, new key row.front_yard "Front yard")"
card :167 "including the "(estimated)" front-yard note" (the notes list only)
draft :1877 "Front yard|4.37 m (estimated)". Draft :1912 is the same.

reality-check#2 MED | CARD:376-382 | The From above row order is not the draft's order. The plan copies o2's order: Footprint, Depth, Width, Front, Sides, Rear. Draft :1225 and :1286 draw Street, Depth, Width, Front, Rear, Sides, Footprint, so Rear comes before Sides and Footprint comes last. The plan's Description example lists the rows in the plan's order too (:103-108).
card :378 "Footprint (B9.11, pair);" (first in the list)
draft :1225 "Depth 52.5 ft ... Width ... Front ... Rear 42.7 ft ... Sides 3.0 ft ... Footprint 1,001 sq ft"
The existing o2 table has the same order as the plan (above.row: footprint, depth, width, front, sides, rear). So "as o2" copies an order the draft does not draw. The plan does not name this.

reality-check#3 MED | CARD:539 | R3 (A0067 flat houseplex) takes "the wall rows from fitted-walls-rear.json", but that file has no A0067 row. It also has none for A0182 or A0553.
card :539 "the wall rows from fitted-walls-rear.json at C1a;"
The file's lots are A0097, A0166, A0175 (3 rows), A0179 and A0561 only.
The plan lists this under UNVERIFIED (:717), but it is false, not just unchecked. The flat-arm wall_storeys_fit, rear_yard_fit_m and main_wall_height_fit_m figures have no oracle in the repo for the three flat lots. The C-3 check "every bound key of the shown arm is non-null" will need hand-planted values or a different lot.
The A0067 houseplex values in fitted-alone.json:19-32 do check out: Storeys 2, Footprint 139.5 m² gives "1,502 sq ft (140 m²)", Depth 10.3872 gives 34.1 ft (10.39 m), Height 5.536 gives 18.2 ft (5.54 m).

reality-check#4 LOW | CARD:549 | Two task-130 card line cites are wrong.
card :549 "A0175's flat suite 83.9545 m² (task-130 card:240)"; card :547 "task-130 card:246 says the suite house has no A0175 pitched line"
In the task-130 card, 83.9545 is at :253 ("A0175: G 378.812, F 98.77. suite 83.9545"). The "no A0175 pitched line" sentence is at :259. Lines 240 and 246 hold unrelated text, such as "The failing tests are written here".
The figure itself is true and 904 sq ft / 84 m² is correct. Card :754 repeats the :240 cite.

reality-check#5 LOW | CARD:337 | The tie-break cite is off. The reduce that keeps the first candidate is at evaluate-l3.mjs:181-182. The plan says ":183", but :183 is `if (!winner) return fail(...)`.
The claim is true: the comparison is a strict ">", so a tie keeps the first candidate, which is flat. The :188 headline flag and the :193 labelOf cites are correct. The catalogue's best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ...) matches the plan. Headline flags are in the form "headline:gfa_flat_m2".

reality-check#6 LOW | CARD:536 | The R2 plant "bind the flat copy" is weaker than it reads. The plan says it goes red "because the flat set (G 378.812) differs". For A0175's houseplex the flat set and the pitched set share Storeys 4, Footprint 98.77 and Depth 17.
fitted-alone.json:212-219 vs fitted-pitched.json:139-142
Only Height (10.56 vs 11), Rear, Main wall height and the wall storeys differ. The plant goes red only on those rows. The footprint, depth and storeys assertions cannot catch a wrong-copy bind.

reality-check#7 LOW | CARD:430-439 | The plan builds parts that draft v3 does not draw for o3 and o4.
cost.badge, cost.rate and cost.sub on the cost tile: draft :1234 and :1295 draw only label, "(estimate)", value and See details. Card :439 builds "cost badge, sub, rate and button".
size.badge and unit.badge (a confidence badge): draft :1233-1235 and :1294-1296 draw none.
size.m2 and unit.m2 sublines: draft draws "4,137 sq ft" and "631 sq ft" only.
lotview.note shape, edges and unevaluated (3 notes) on o3 and o4: the draft's o3 and o4 views draw none. "Irregular lot..." is drawn only in the o2 state variant.
tag.most_space on o4: card :430 keeps "tag". Draft :1271-1285 draws no tag on Option 4; only Option 3 has "Most space".
Most of these are existing pending or flag-driven o2 patterns, so this is low severity. The plan does not say that it knowingly differs from the draft here.

reality-check#8 LOW | CARD:255-720 | Draft v3 elements of o3 and o4 that the plan neither builds nor sends to a named card:
- The picture gallery: slides 2-4 (design concept), the 1/4 counter, the dock and favourite buttons, gnav, and the "Not from a survey. Illustrative." slide caption. The only mention of task-485 is for the inner block's picture (card :189-192). Draft :1212-1222 and :1273-1283.
- The "Street" label in the From above view.
- Sheet headings "Option 3 · Houseplex (4 Units)" and "Option 4 · House with a Secondary Suite" (draft :1870-1905). RR-0802 renames the option, but the plan does not say whether the sheet and cost-sheet headings follow. The same applies to the Building-bigger sheet heading.
- The draft tags "Storeys below the main walls" as B9.20 (data-el, :1877 and :1912). The plan keeps B9.2 as o2 does and adds only B9.21 to BRIEF_IDS (:35). This is a nit.
Named homes exist for these: inner block (RR-0793, task-277/485), Heritage/Ravine/Corner/Confidence (task-76), notes (task-127), by-laws list (B9.22, no card), neighbours strip (no card), ad D2 (task-216), version line (as on Option 2), size count (pending).
Not drawn by the draft but drawn by the plan: nothing beyond #7. Draft elements the plan does build: titles, both views, 3 tiles, unit tile wide, Suite Size box, both sheets, How?, Can you build bigger.
Everything matches the draft. The sheet row orders match: o3 :1877 (Max, Units, Av. size, Storeys, Below, Height, Footprint, Buildable width, Depth, Front yard) and o4 :1912 (the same without Units and Av. size, plus Homes). The tile labels match: "Av. size per unit (incl. basement)", "Suite Size (up to)", and Suite Size is not wide. The side view matches: one storeys count, Height, Main wall height.

reality-check#9 LOW | CARD:411-420 | "Not yet evaluated" is drawn by the draft on all eight Can-you-build-bigger answers (8 occurrences of ne-txt "Not yet evaluated", including o4 at :1312).
The plan changes o3 only. o4 is a named override (RR-0762 D2). o1, o2 and o5-o8 stay "not yet estimated" (card :775 re-pin) with no named home for the draft mismatch.
report-page.logic.test.ts:775 does read "for (const id of ['o1','o2','o3']) ... ['not yet estimated']" as the plan says.

reality-check#10 LOW | CARD:480 | The cited ruling does not match what it is used for. RR-0777 c verbatim is "c.No". It concerns renaming Option 6 on the landing sample (task-503 question 3). The plan uses it as the ruling for "the landing keeps Houseplex (4 Units)" for Option 3 and Option 8.
MD:4067-4072 "Ruled: ... c) no: the landing sample keeps its own names."
This is a reasonable extension of the ruling but not a ruling on Option 3. The plan should state it as the planner's reading.

reality-check#11 LOW | CARD:309 | The ladder rule is cited as "settled by rule", but it is not yet a spec rule.
card :309 "Ladder (RR-0799, task-509 card:103-109)"
The ladder text is on the task-509 card at :103-109, and RR-0799 says "the spec text ... built when task-509 is planned and built". Spec 136 holds only fe.05 today.
RR-0746's verbatim says "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built". That supports storing it in the catalogue. The plan applies it correctly.

reality-check#12 NIT | CARD:371 | o3 79 to 123 (+44) is not itemised, unlike o4. 79 is correct (jq on report-page.json). My count: From above +19, From the side +13, titles +2, How? +2, sheet net +6, giving +42. The stated +44 is not shown. o4 16 to 128 is correct: kept 13, nbr answers 2, new 113.

reality-check#13 NIT | CARD:219 | The line cites for rulings and spec hold. Checked MD:4164, :4170, :4200, :4206, :4212, :4218, :4224-4225, :3868, :3761, :3840 and :3968 (all are section headings, with the verbatim on the next line). Also checked task-509 card:103-109, and task-143 card:96 (FINAL ORDER, steps 2, 5, 8, 9) and task-496 card:25 and :69.

Checked and TRUE:
- Head diff: git diff --stat 8c7176b4b 4db56500e shows 7 files, card and review files only.
- RECORD_FIELDS: 19 bound catalogue fields today (report-record.logic.test.ts:132 toBe(19)). units_flat, houseplex_bedrooms and storeys_max are bound only by o3. The result is 19 + 7 pitched + 2 suite - 3 = 25. The task-503-first arm (26 + 2 - 3) is also 25. The seven pitched names match the task-503 card :47.
- A0175 is lot 173273 (golden-25 shows front 4.37). Both A0175 headlines are pitched_a at fitted-alone.json:211 and :226. A0182 houseplex is pitched_a and its suite is flat at :312. A0553 houseplex and suite are pitched_b (:897-912). A0166 is not_evaluated on all three types (:134-146). The A0175 pitched figures at fitted-pitched.json:134-148 give Storeys 4, below the walls 3, 36.1 ft (11.00 m), 55.8 ft (17.00 m), 40.0 ft (12.20 m), 27.9 ft (8.50 m), 1,063 sq ft (99 m²), and Max 4,137 sq ft (384 m²). The factors 10.7639 and 3.28084 are in logic_variables.json.
- Test and code line cites all landed: report-page.logic.test.ts :35, :409-412, :549, :707, :712, :745, :775, :776; the digit lock admin :217-262; shell-fields :80-82 (currently "Houseplex"); core.ts :477-481, :506-511, :545, :584-586; the capture :26, :64-67, :136, :149; report-checks FP_FILES :22-28 (excludes the page schema); the schema enum :43; seed-report-v2 :114 and :142; seed-shas.ts:8; format.ts :15-19 and :62-65; catalogue.js:145-151; report-schema.mjs:226; data.ts:12; web_landing.sample.json:129 ("Houseplex (4 Units)"); web-landing :382 and :394-403; rule-lists.json:255; maxbld-lineage.js:31 NOT_ASSESSED; MF-119 at queue :488.
- What dev holds and when: task-143 is WAITS and task-496 is LATER. Per task-143 :96 and task-496 :25 and :69, the rows of tasks 486, 494, 495 and the changes of 508, 130 and 507 are stored only at GO-2. Expected rows go from 415 to 419. The plan's §3 table matches this. suite_interior_* and the seven pitched rows are GO-2 only. The headline pairing key is on the task-130 card (:60, :215, :220, :499) and is not yet in layer3-catalogue.json, as the plan says.
- Ladder (fe.05): passes. roofFlags reads a stored "headline:" word and a catalogue table, and sets booleans. Every figure is a stored field chosen by a when flag. The suite value is chosen between suite_interior_sqm and suite_interior_pitched_sqm, both stored. The unit count and Units row are stored. Nothing is computed on the page. The formatter work is server-side (RR-0706).

UNVERIFIED:
- Whether stored dev rows already carry a "headline:" word that includes pitched candidates before GO-2. This needs the database, which was off limits. The plan's §3 row says "stored where the lot was computed".
- The A0175 and A0182 suite figures, because the task-130 fixture is not folded.
- Whether report-fields moves, and task-374's Files line.
- That admin and PDF share the web tile.
- Hand-count of the o3 +44.
- Whether the o2 "Irregular lot" notes belong to o3 and o4 in any state.

STATUS: DONE
