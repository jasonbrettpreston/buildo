reality-check seat, task-132 PLAN-132-v1, round 1. Read-only. I ran only `node -e` arithmetic on the plan's numbers. No test run, no Python, no checkout, no env file, no database, no file written.

Head: the repo is at 7cff81513, not the plan's 89fd0ad73. The four commits since are docs only (`git diff --stat 89fd0ad73 HEAD -- src scripts mobile` is empty), so no code cite moved because of them.

Rulings read in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (MD below).

**Findings**

reality-check#1 HIGH — backlog/tasks/task-132 …md, Implementation Plan, "Option 3 views… Height 11 m… Depth 17 m" and the R2 test text "Height 11 m … and Depth 17 m" — The repo does not format lengths as "11 m". src/lib/report-projection/format.ts:25-28 (task-491, RR-0706) says every report length uses `len_ft_m_paren`. The formatter returns feet to one decimal, then metres to two decimals in brackets, at format.ts:68-70. scripts/surfaces/_schema/report-page.json:1271-1273 and :1359-1361 bind o2 depth_fit_m and height_fit_m to that rule. With parcels_m_to_ft 3.28084 (scripts/seeds/logic_variables.json:8212), Height 11 m is "36.1 ft (11.00 m)" and Depth 17 m is "55.8 ft (17.00 m)". The "11 m" and "17 m" come from the design file (B.html:1070), not from the formatter. R2 pinned to "11 m" would be red for the wrong reason, or would force a rule change. Pin R2 to the formatter's strings. Say that the design's "11 m" is not what ships.

reality-check#2 HIGH — MD:3868-3871 (RR-0746) against the plan's Q1 and §2.1 — The ruling says "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built". The question it answered (MD:3870) was whether the pairing "should be stored as data in the by-law catalogue now, or left as a check inside the tests on this card and stored later when the houseplex pages are built". This card is the houseplex pages card. The plan's built arm (roof flags derived at read time; no stored pairing rows) is the opposite of the plain reading. The plan lists "OPT Q-L read at read time" as stale against RR-0746 and then builds read-time anyway, with the stored arm as Q1. The plan needs one of two changes. Either build the stored pairing here, with the engine seeds folded before GO-2 (the plan already says that arm would have to fold before GO-2), or quote an operator line that overrides RR-0746. RR-0661 Q5 (MD:3377, "decided at read time from stored sizes") is about Most space, not this. The plan does not cite it for this purpose, and it does not cover it.

reality-check#3 HIGH — MD:3215 (RR-0627 reading) and MD:3204 (RR-0625), against plan Description "Not in scope: The inner roof-form option block" and "The roof form named in the option title" — The operator's RR-0625 verbatim: "we just add an option within the option of the less common type - but it still has main image etc." The orchestrator's reading of RR-0627 (:3215, not the operator's words) says the main card shows the engine's headline form "named in the title; the other form is the option inside", and "item 2 (Option 4 gets it too) stands". RR-0631 (:3232, reading) says every option inside an option carries its own cost. The plan omits all of this because the approved B.html does not draw it (confirmed, see "Checked and true"). That is a design-versus-ruling conflict. The plan files it as QUESTION 2 with "not built" as the built arm. At minimum the plan must say the omission departs from RR-0625 and RR-0627, and that it needs an operator answer before launch, not at the fold. The description's line "Option 3 title text 'Houseplex (4 Units)': no ruling found" is also wrong. RR-0627's reading (:3215) speaks to the title form.

reality-check#4 MED — plan §3 table, row "the seven flat fitted rows … only after GO-2 (task-486's rows)", and "Before GO-2 every fitted value shows the dash" — task-496 card line 25 says task-486 added only three rows: rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m. The other flat fitted rows (storeys_fit, height_fit_m, footprint_fit_m2, depth_fit_m, front_setback_used_m) were bound by task-491 on Option 2 before this. They are likely stored on dev today. UNVERIFIED for houseplex and suite types, since I did not query the database. Only the pitched rows (task-495), the suite rows (task-130) and those three flat rows are certainly GO-2-new (task-496:69, task-143:96 steps 5 and 8). Split the row in the table. Then "every fitted value shows the dash" is overstated for flat-headline lots.

reality-check#5 MED — plan §4 report-record.logic.test.ts :124-135 "RECORD_FIELDS gains basement_livable_m2, basement_units, suite_interior_sqm and suite_interior_pitched_sqm … net +2 on the folded base (19, or 26 after task-503)" — The count omits the pitched fields. The seven new paired fields (storeys_fit_pitched, wall_storeys_fit_pitched, height_fit_pitched_m, footprint_fit_pitched_m2, depth_fit_pitched_m, rear_yard_fit_pitched_m, main_wall_height_fit_pitched_m) are in scripts/seeds/bylaw/layer3-catalogue.json for the three types. No part in report-page.json binds them today (grep "_pitched" gives 8 hits, none a bound field). RECORD_FIELDS is built from BOUND_FIELDS (project.ts:283), so they join. The net is +4 (basement x2, suite x2) +7 (pitched) −2 (units_flat, storeys_max) = +9, so 28 on today's 19. Under the plan's own "26 after task-503" base it would be 35. The test pin and the RECORD_SHAPE_SHA reasoning both need this.

reality-check#6 MED — B.html:1070 against plan "Option 3 size sheet: … Basement, Bedrooms, … Rear yard. It has no Roof row" — The plan puts Daylight B first and cites it as the Option 3 sheet (:1056-1079). That sheet (row :1070) holds Max build size, Units, Av. size per unit (incl. basement), Storeys, Storeys below the main walls, Height, Footprint, Buildable width, Building depth and Front yard. It has no Basement, no Bedrooms and no Rear yard row. It does have "Buildable width 5.81 m", which the plan's sheet list omits. Basement and Bedrooms come from REPORT-MOCK-v21-APPROVED.html:457. That mock row also says "Roof: Flat or pitched" and shows Basement as one row ("1 unit, 753 sq ft"). So "no Roof row" follows RR-0697 10 a, not the field mock, and the two-row Basement is the plan's own Q5. The plan should state where each sheet row comes from, and that the design and the mock disagree. The test should not claim to match B.html for the sheet.

reality-check#7 MED — plan §2.2 / R5 "A0175 flat suite is 83.9545 m²… The flat headline of A0175's suite house is UNVERIFIED" — The headline is verifiable. src/tests/fixtures/layer3/increment-5/fitted-alone.json:224-227 gives A0175 house_with_secondary_suite "headline_form": "pitched_a", with gfa_flat_m2 378.812. So the 83.9545 flat suite (task-130 card:240, G 378.812, F 98.77) is the non-headline arm on A0175. A flat-headline "reads suite_interior_sqm" case cannot use A0175. The "lane confirms at C2" line can be replaced by this. Also 83.9545 is in no fixture file. grep finds it only in the task-130 card (:240) and in review files. The suite rows are not in src/tests/fixtures/layer3, because task-130 has not folded (`suite_interior_sqm` has no catalogue row yet). Name task-130 :240 as the source, not "the fixture files".

reality-check#8 LOW — plan §2.1 "The word is written by evaluate-l3.mjs:188 (`headline:<label>`)" and §11 "UNVERIFIED… label is the candidate field id" — Both are true, and the second can be settled now. scripts/analysis/bylaw/evaluate-l3.mjs:187 builds `marks` and :188 returns the flags. LEX.p.headline_ is "headline:" (layer3-catalogue.json:100). The houseplex and suite gfa_max_m2 revision is `best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: …)` (catalogue :238 revisions), so the label is the bare row id. One gap: no golden stores the word on a houseplex row. golden-25/expected.jsonl has "headline:gfa_flat_m2" on 22 cases and "headline:gfa_pitched_a_m2" on 2. A0175's flag there sits on the detached_house gfa (flat), and its houseplex block (gfa 384.2944) carries no flags in that file. R3 (a flat-headline houseplex lot "UNVERIFIED which") should be pinned from a real run at C1a, as the plan says. Also, flat wins ties (the reducer uses strict >), so a lot where flat equals pitched reads flat. That is worth one line in R1.

reality-check#9 LOW — plan §3 table first row "dev Layer 3 is 'at increment-5 content' (queue :1393; UNVERIFIED current)" — The line is .cursor/MCBYLAWS-QUEUE.md:1393, not MCFRONTEND-QUEUE.md (975 lines). It is a 2026-11-17 record. It says "(the stale word) until INC8-RECAP". It predates RR-0786 and says nothing about today's dev. The plan marks it UNVERIFIED, but the file name is missing and the record is stale. Replace it with task-143:96 and task-496:69.

reality-check#10 LOW — plan §5 "no M-n, LC-n, R-XX, INV-n or BOOT-1 token … (cite-parse.mjs:31)" — The regex is in scripts/analysis/mcbylaws/cite-parse.mjs:11 (`M-\d+|LC-\d+|R-[A-Z]{2}|INV-\d+|BOOT-1`). Line :31 is `FE_ID_RE = /\b(FE-\d+)\b/g`. So FE-nn tokens are also parsed, and the plan's list omits them. The plan quotes "Spec 135 FE-30" and "FE-30" in several places. Cite :11 and add FE-n to the list.

reality-check#11 LOW — B.html:1108 against plan "plus Homes (B.html:1108)" — Line 1108 is the caption "Not from a survey. Illustrative." The Homes row ("Homes 2") is in the sheet row at :1112. The same row lists Storeys, Storeys below the main walls, Height, Footprint, Buildable width, Building depth and Front yard.

reality-check#12 LOW — plan §8 "o3 page table (+50, −6 parts) and owed ~8.6k" — At the plan's 137 chars per part, +50 −6 is 44 net, or about 6.0k to 6.9k gross, not 8.6k. 8.6k is about 63 parts. The o4 line (+114 parts, 15.6k) and the total do reconcile. The row is probably misstated, or the Basement-units and flag additions are not written into the plan. State which.

reality-check#13 NIT — MD:3762-3764 (RR-0730) against plan "RR-0730 Q3 dash rule" — Q3 as ruled (:3764) says "the three not-yet-stored Option 2 figures show the dash until the dev re-run". It is about Option 2. Extending it to Option 3 and 4 fitted rows and the suite tile is a fair reading but is an extension. The plan's "yes to all" shorthand should say so.

reality-check#14 NIT — MD:3650 (RR-0708) against plan Description "(RR-0708 'as per the error')" — The verbatim ends "…and a double check on which report line is reading it. As per the error." The quote is real, but it does not say the page reads the roof choice from the headline word. The plan's line makes the quote carry more than it says.

reality-check#15 NIT — plan §1 "§7.1 (137_mcqueue.md:209)" — The quoted sentence ("A review range stays within about 80,000 characters…") is on :209, in the long paragraph, so the cite is true. The plan's own totals (142k to 196k, two parts of 79-109k and 63-87k) exceed two 80k parts at the top. The plan names the ruling route (--max-chars, ceiling 200000, :209). That is consistent. No change needed.

**Checked and true**
- Display strings, recomputed with format.ts rules and parcels_sqm_to_sqft 10.7639 (logic_variables.json:8182):
- Pitched G 384.294 × 10.7639 = 4136.502, which rounds to "4,137" sq ft, with "384 m²" (matches B.html:1070 "4,137 sq ft (384 m²)"). It is a near-tie, 4136.50, so use exactly 10.7639.
- Footprint 98.77 gives 1063.15, so "1,063 sq ft (99 m²)".
- Suite 83.9545 gives 903.68, so "904 sq ft" and "84 m²".
- Flat 378.812 gives 4077 sq ft and 379 m².
- Storeys 4, wall storeys 3, depth 17 and height 11 are the stored values (fitted-pitched.json:134-148 is the A0175 houseplex block: 3, 4, 98.77, 17, 11, rear 12.2, main wall 8.5).
- Flat 378.812 is in fitted-alone.json:214 and :229; pitched 384.294 is in the "work" line of fitted-pitched.json. Both differ as the plan says. A0175 houseplex headline_form is "pitched_a" (fitted-alone.json:~217), so "the headline is the pitched form" holds.
- Design B.html:
- Option 3 face :756-758 has Max Build Size 4,137 sq ft, Cost to Build "Not yet evaluated", and the wide tile "Av. size per unit (incl. basement)".
- Option 4 face :804-806 has Max Build Size, Cost to Build, and the wide tile `Suite Size<span>(up to)</span>`.
- The Option 3 and Option 4 titles are "Houseplex (4 Units)" and "House with a Secondary Suite", with no roof form (Options 1 and 2 do name it).
- Lines 734-812 hold no inner roof-form block.
- The Option 3 views (:748-749) show Footprint 1,063 sq ft · 99 m², Depth, Width, Front, Sides and Rear on From above. From the side shows storeys, Height and Walls.
- Sheets: Option 3 :1070, Option 4 :1112 (Storeys 4, below walls 3, Height 11 m, Footprint, Buildable width, Depth, Front yard, Homes).
- Rulings verbatim at the cited lines:
- RR-0625 (:3204), RR-0626 (:3208), RR-0627 (:3213), RR-0631 (:3231), RR-0656 (:3352), RR-0663 (:3389), RR-0693 (:3574).
- RR-0697 (:3593) "8. a 10 a", with the reading at :3594 matching (B9.8/9/10 held out, three rows stay stored, payload_only).
- RR-0746 (:3869-3871), RR-0763 (:3975), RR-0781 (:4092), RR-0786 (:4123-4125; b is one dev run after task-507, d is GO-2).
- The 2026-11-18 suite rulings: :685, :687, :689, :706 ("1y 2y"), with the :707 disclosure text including {X}.
- RR-0544 (:2809). RR-0661 Q5 (:3377). RR-0695 "1 y 2y" (:3583).
- Code cites that hold:
- project.ts:47, :112, :205, :285, :426-431.
- read-stored.ts:62, :169.
- report-page.json flags :9-33 and o3.row.units_flat :2129-2131.
- ReportPage.tsx:228 and ReportBinding.tsx:227 (`unit.value` gives a wide tile).
- seed-report-v2.mjs:114 (render: 'rendered', hard-coded) and :142 (PAYLOAD_ONLY holds proposal fields only).
- report-page-capture.ts:81 (applyIllustrative).
- report-page.logic.test.ts :35, :50-54, :409-412 (10 and the unsent pair), :549 (7), :707 (9), :712 (37), :745 (12).
- admin-report-preview-live :195 (storeys_max comment) and :200-205 (o3Pairs).
- report-record.logic.test.ts :124-135 (19).
- customer-report-read :182.
- core.ts:466-512 (when-flag handling).
- Spec cites 08_agents.md:500 and :502, 132_step_standard_handbook.md:364, rule-lists.json:255 (goldens exempt), LOOKAHEAD-20261204.md:16-20 and :82, MCFRONTEND-QUEUE.md:5 (next free MF-119).
- Size arithmetic:
- o2 is 102 parts and 13,987 pretty-printed characters, which is 137 per part (measured). o3 is 79 parts today and o4 is 16, so o4 +114 gives 130.
- The table sums to 109.3k. At ×1.3 to ×1.8 that is 142k to 197k, so the plan's 142,000 to 196,000 holds.
- The part split (79 to 109k plus 63 to 87k) adds up to the same total. See finding 12 for the o3 row.
- Dev state (repo and card notes only): task-143:96 has task-508 fold at step 2, GO-1 at step 4, task-130 at step 5, task-507 at step 6, GO-2 at step 8. task-496:69 has the recompute storing the rows of tasks 486, 494 and 495 and the changes of 508, 130 and 507, with migration 339 on dev first. The plan's order, "fold waits for GO-2", and "task-130 suite rows only after GO-2" agree with these. The switch `formula:gfa_max_m2:increment_2` is "on" in scripts/seeds/bylaw/switchboard.json:75, so the headline word is written when the engine runs.
- UNVERIFIED: the suite share cell and the stored headline word on dev (no database access); whether any golden holds a flat-headline houseplex row (golden-25 holds none on a houseplex block); the `headline:gfa_pitched_b_m2` case for a houseplex lot (it exists for detached_house, fitted-pitched.json:211, :219).

STATUS: DONE
