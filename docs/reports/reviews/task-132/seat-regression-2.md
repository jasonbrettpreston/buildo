regression#1 HIGH | src/tests/surfaces/report-page.logic.test.ts:50-54 | The P1 lock goes red. The plan removes Basement (B9.6) and Bedrooms (B9.7) from o3 and owes only B9.8 to B9.10.
Quote: "every brief v4 element id is placed, a frame, or listed owed; nothing else" (:50)
It compares the placed set to BRIEF_IDS for exact equality (:35 lists B9.6 and B9.7).
B9.6 and B9.7 appear only in o3 (scripts/surfaces/_schema/report-page.json:2066-2082). No other section, frame or `owed` entry holds them.
Plan §2.2: "B9.6 Basement (pending, 2); B9.7 Bedrooms (houseplex_bedrooms, 2); B9.8 to B9.10 (6), into `owed`". Only B9.8 to B9.10 go to owed.
§4 says only "BRIEF_IDS (:35) gains B9.21".
Fix: add B9.6 and B9.7 to `owed` with a reason, or drop them from BRIEF_IDS with a dated note. Either way the lock's purpose is kept.
Round 1 folded the P1 pin for B9.8 to B9.10 (regression#10), but v3 widened the removal and the pin was not widened.

regression#2 HIGH | scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:52-53 | The shared `common` fills for the removed rows are not named. The landing capture would throw.
Quote: `"size.row.value#B9.6": "Yes", "size.row.value#B9.8": "Flat"`
These sit in the `common` block, not under o3 or o8. B9.6 and B9.8 exist only in o3 and o8 (see #1).
After the rebuild no part uses them, so report-page-capture.ts:136 throws "illustrative keys name no part".
Plan §2.5 names the removal of `size.row.value#B9.9`, `#B9.10` and `o3.row.units_flat`, then "those of every removed row" and "o8: the same removals". It never names the `common` keys.
The planted-stale-fill assertion round 1 folded (regression#2) covers only o3 and o8 fills.
Also, `common` carries `"unit.sub": "Av. size per unit (incl. basement)"` (:46). The plan makes unit.sub a content tile. Whether a fill on a content part counts as "used" is UNVERIFIED. Check it.

regression#3 MED | plan §2.2 "Removed from o3", §2.7 | Bedrooms, Basement, the by-law Storeys and the basis row are removed. Only B9.8 to B9.10 have an explicit ruling.
Quote: "The decision rests on RR-0794"
RR-0794 (MORNING-DECISIONS.md:4170) says only "use the current one ... it also has all the fields". It rules the design source. It does not rule that any live figure goes.
RR-0697 10 a (:3592) covers B9.8, B9.9 and B9.10 only.
houseplex_bedrooms and storeys_max are live bound numbers today (report-page.json:2083, :2095).
The plan records its search (RR-0693, the v21 mock row), which is good.
§2.7 now says only "each figure the page stops showing". Round 1 folded an enumeration: by-law Storeys (storeys_max), units_flat, Bedrooms, the pending Basement row and the unit-size basis row. That list survives only in §12.
Put the list into §2.7 so the Spec 126 note cannot lose it.

regression#4 MED | plan §2.2 "bigger.answer moves ... to a new pending kind, evaluated" | The change is partial, and it opens a gap in an owner-naming lock.
Quote (test comment): "not yet estimated on Options 1 to 3" (report-page.logic.test.ts:773)
Draft v3 draws "Not yet evaluated" with How? on Options 1 to 4 (B-current.html:1120, :1191, :1251, :1312). The plan changes o3 alone. o1 and o2 keep "not yet estimated", and o4 keeps "Not yet available" (RR-0762 D2).
The o1 to o3 state came from earlier rulings, and RR-0762 D2 left it in place. Only RR-0794 backs the o3 change.
The lock at :779 filters `pending === 'available'`. It requires the why to name a task for those parts. An `evaluated` bigger.answer escapes it, so a task-naming guard is weaker for o3. Extend the filter to cover `evaluated`.
o4 also gains bigger.how and bigger.how.steps. The steps part is "estimated" under an answer that reads "Not yet available". Round 1 asked which o2 parts o4 does not take. The plan answers for nbr.pointer and the ad section, but this pairing is a new mixed state. Say that it is intended.

regression#5 MED | plan §12 and the INV-4 / INV-6 line | The round 1 gap is closed by declaring no work, not by naming a home.
Quote: "INV-4 and INV-6: no work on this card, and no line is promised on any card."
The triage record tagged this "ruling RR-0794". RR-0794 is the design-file ruling and says nothing on invariants.
INV-4 and INV-6 are `not_assessed` in the engine (lineage-assembly.logic.test.ts:184-186, as cited in round 1). task-211's title names them. Retiring task-133 and task-211 into this card drops them.
Find a ruling that actually covers it. Otherwise give them a named line on an existing card.
J10 and the suite cost line now have a home: backlog/tasks/task-277 ...md:85. That is fine.

regression#6 LOW | plan §2.5 and Description :184 | RR-0777 c is stretched.
Quote: "the landing keeps 'Houseplex (4 Units)' (RR-0777 c)"
RR-0777 c (MORNING-DECISIONS.md:4067) answered task-503 question 3, the Option 6 rename on the landing sample. The plan applies it to the o3 title.
RR-0801 called a fixed "(4 Units)" a false number on a lot that allows 3. The card records the choice at :184.
Mark it as an extension of c, not c itself, so the operator can overrule it.

regression#7 LOW | src/tests/admin-report-preview-live.logic.test.ts:217-262 | The digit lock re-pin is sound, but one sub-test is not named.
The plan adds three ruled_name entries. Test (c) pins the exact key list ("the list only shrinks") and will go red too. The plan should name (c) for the re-pin with a dated note.
The purpose is kept: fail-closed both ways, and RR-0674 and RR-0676 set the precedent.

Checked and safe:
- RECORD_FIELDS arithmetic: 19 today (report-record.logic.test.ts:132-133). Adding 7 pitched and 2 suite fields and removing units_flat, storeys_max and houseplex_bedrooms gives 25. units_max, unit_count, front_setback_used_m and front_rear_wall_width_m are already bound (report-page.json:942, :1283, :1295, :2038). The count is right.
- o1, o2, o5, o6 and o7 stay byte-same through the C1a digest, which round 1 folded (regression#9) and v3 kept. The o8 page section (report-page.json:2635) is a separate section and is not edited. The o8 landing clone changes only in the landing sample.
- The units_flat, units_pitched_a and units_pitched_b payload_only re-pin keeps the lock's purpose (round 1 regression#1, kept in §4).
- report-shell-fields.logic.test.ts:80-82 re-pin: the plan orders the plain title first, so the first-title-part reader still works. RR-0802 supersedes the old "Houseplex" pin.
- Planted cases: the schema-enum plant, the opposite-copy plants R2, R3 and R6, the R0 missing-key plant and the digest plant are each stated red in both directions.
- Page importing the catalogue: src/lib/report-projection/seed-shas.ts already imports a seed JSON, so there is a precedent. The closed `evaluated` enum with an "evaluated2" refusal pin is stated.
- Round 1 folds kept: regression#1 to #4, #8, #9, and the o4 "no nbr.pointer, no ad_o4" test.

UNVERIFIED:
- Whether a landing fill that targets a part now bound to content (unit.sub) trips the "no part" check.
- That nothing outside report-page.json reads storeys_max or houseplex_bedrooms from the stored record.
- That admin and PDF share the web tile (the plan marks this itself).
- That task-130's catalogue key lands with the name fitted_family.headline_pairing. I did not find the key in layer3-catalogue.json at this head, which fits the plan's order: task-130 folds first.

STATUS: DONE
