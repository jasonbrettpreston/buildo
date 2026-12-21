Seat: integration
Head: 681a5853579e763071a9d3a72cbf6525fc5f4fd1
Plan: task-556 at 681a5853579e763071a9d3a72cbf6525fc5f4fd1

Method. I read PLAN-556-v4 whole. I ran git grep over src, mobile, scripts, tests and docs/reference for MAXBLD_WEB_LIVE, the house_details setting names, report-page.json, PAGE_RESPONSE_KEYS, RECORD_SHAPE_SHA and the migration-347 names. I opened the generators' write calls and the group-list generator. I opened the tests that mock maxbld-web or read the house settings, and the exact-count pins. I checked that every Files-line path exists or is named new, and that the 29 step-report paths equal the set of files holding "migrations count=327" (they do). I ran no tests, no database and no Python. I once typed a python3 call by mistake and the hook blocked it. I also wrote one stray temp file, /tmp/x, with a redirect. It held only a git file list, and I deleted it.

### integration#1 HIGH: scripts/generate-logic-variable-groups.mjs holds a hand-written key list that the new ratio key must join. It is on neither the Files line nor section 10, and §4.2 step 11 would throw.
Evidence. scripts/generate-logic-variable-groups.mjs:1414 "is not pinned in GROUP_ORDER under that label" (the throw for a seed key that declares admin.group but is missing from the list). The MaxBLD Report group at :1317-1320 ends with the other four house_details keys.
Fix. Add scripts/generate-logic-variable-groups.mjs to the §4.1 and §13 Files lists. State in §3.4 that house_details_footprint_lot_ratio_max is added to its MaxBLD Report group. §10 does not mention this script today.

### integration#2 HIGH: src/tests/parcel-routes.security.test.ts reads HOUSE_DETAILS_SETTING_KEYS and plants five setting rows. It is on neither the Files line nor section 10, and the sixth key breaks it.
Evidence. src/tests/parcel-routes.security.test.ts:89 "variable_key: HOUSE_DETAILS_SETTING_KEYS.per_day" (the last of five fixture rows, :84-90). With the switch lifted to on and no ratio row, the plan's settings read has a missing key. The house-details POST cases there would answer 500 or reach the ratio read with no value.
Fix. Add src/tests/parcel-routes.security.test.ts to §13 and TC3 or TC4. Say its fixture gains a ratio row with value 3. If a missing ratio row is meant to read as "no check", say so in §3.4 and pin it.

### integration#3 MED: the same test file asserts "switch off" for the Tracked Lots route. The split makes that false, and section 10's blanket "src/tests/: not changed" hides it.
Evidence. src/tests/parcel-routes.security.test.ts:290 "the POST stores no record and computes nothing while the live switch is off (committed state)". A comment at :106 says "the switch is off in committed code, so the list makes no stored read". With MAXBLD_REPORT_DATA_LIVE true, tracked.ts:213, :216 and :257 now query. Its pool mock throws "unexpected pool query" for statements it does not know. The mocks cover entitlements and usage_events, and ensureLotRecord is not mocked (only readOrComputeLot is). Whether storeTrackedRecord skips or computes depends on the mocked access arm. I could not run it.
Fix. Add the file to §13 and TC10. Either set the live flag off for those cases through a getter mock and keep the assertion, or re-pin the POST case for the on state. Re-word the two comments.

### integration#4 MED: the pin table misses two pins in report-page.logic.test.ts that removing owed R+24 moves.
Evidence. src/tests/surfaces/report-page.logic.test.ts:67 "'R+22', 'R+24', 'R+31'," sits in BRIEF_IDS. Line 80 asserts placedIds(table()) equals that list sorted. Line 347 PINNED has "o7: 4, o8: 5, o9: 3", so o7 goes 4 to 3. The plan's rows are :348 and :350 (39 to 38), and neither of these appears in the table.
Fix. In §5 add two rows. First, BRIEF_IDS :67 drops 'R+24', unless the new house_details section parts carry brief R+24, in which case say so in §3.1 (task-138 removed REN, REN-UB and RIMG from this list the same way). Second, PINNED :347 o7 4 to 3. Quote the cited lines as :347 for PINNED, :348 for the title and :350 for the length.

### integration#5 MED: the pin table omits the surface-count pins the new rate_limited state moves.
Evidence. src/tests/surfaces/surface-conformance.logic.test.ts:346 "S-screen ok (27 surfaces, 154 goldens)". src/tests/surfaces/surface-validate.logic.test.ts:115 "S-golden ok (18 states x 4; owed 13 states / 52 files)" also carries "154 goldens" and "734 strings". task-555 re-pinned exactly these lines (148 to 154, 715 to 734) for the same surface.
Fix. In §5 add rows. Goldens 154 to 155 and strings 734 to 735 (one content key) in conformance :346 and validate :115. The S-golden "18 states" figure also needs a measured value, so measure with surface-validate --check at C1 and write it in. In §3.7 (f) add these lines beside admin-media :45.

### integration#6 LOW: the DB test comment fix for user-tracked-lots rests on an unstated condition.
Evidence. src/tests/db/user-tracked-lots.db.test.ts:149 "const list = await listTrackedLots(c, USER, { access: 'parcel_tool' });" runs inside one transaction (inTxn). With the switch on, tracked.ts reads parcel_report_records. If a test database lacks 337, the failed statement aborts the transaction and the later removeTrackedLot calls fail, although each per-lot catch swallows the throw.
Fix. In TC10, replace "(UNVERIFIED: a DB test, not run here)" with "holds only where migration 337 is applied on the test database; the C1 red run records it".

### integration#7 NIT: two worked figures in TC3 are slightly off. The conclusions stand.
Evidence. Plan §5 TC3 says "9688 sq ft = 900.06 m²". The product is 9688 × 0.09290304 = 900.04, and 9687 gives 899.95 (not 899.97).
Fix. Replace 900.06 with 900.04 and 899.97 with 899.95. Both still sit either side of 900.

Items I checked and found correct
- The six MAXBLD_WEB_LIVE sites in src match §3.3: report-record.ts:148, report-page.ts:62, report-compute.ts:107, tracked.ts:213, :216, :227 and :257. SearchPageClient.tsx:17 and page.tsx:18 stay on the old constant.
- The seven test getters (customer-report-compute, customer-report-read, report-record.infra, report-record.logic, parcels-tracked.infra, report-compute-owner-input, report-compute-phases) are exactly the seven that mock maxbld-web with a MAXBLD_WEB_LIVE getter. maxbld-web-pages.logic.test.ts:114 only plants WEB_LIVE true, which is right.
- host-policy.logic.test.ts:392, the census and descriptor texts, spec-notes-1b:98, and tests/e2e/crawler.spec.ts all read the old constant, which stays false. The "not changed" reasons hold.
- Counts match the tree: 103 flags, 39 owed entries, and 12 kinds in the schema enum. PAGE_RESPONSE_KEYS is read at core.ts:642 only, so no test pins its length. PAGE_STATES is 10 at report-gallery:112. The report-page.logic :1460 pin is 47, and the reportScreens list has 7 states.
- The 29 §13 step-report paths equal the 29 assessment files holding "migrations count=327". Only three non-assessment files (lanes and reviews) also hold it, and none is regenerated.
- Prereg rule ids FE-05, 07, 15, 18, 19, 20, 34, 54, 71 and 73 read RULED at head. FE-74 is free (the register ends at FE-73) and the migrations folder ends at 347.
- Generator outputs in §4.2: seed-report-v2 writes only its named five files. report-page-capture writes the page goldens, props and the landing sample. report-capture writes the report fixtures directory. emit-mobile-surfaces is check-only, and its slices read only report-presentation lifecycle texts, so no surprise write. I found no unlisted output like task-555's programme-items.json.
- The report-mobile.logic test builds its golden names from MOBILE_PAGE_STATES, so it follows the 7 to 8 change. Only its title says 13 goldens.
- The commit order is consistent with RR-1235: register row, test and red evidence in C2, step reports in C2b after migration 348, C3b after the C3 migration.

What I could not verify
- Which test file hosts the FE-74 register-row test. The plan names none, so the Files line cannot be checked for it.
- Whether the FORM archetype accepts the rate_limited state (the plan marks it UNVERIFIED). That also decides the surface-validate "18 states x 4" value in integration#5.
- The behaviour of parcel-routes.security.test.ts with the switch on (integration#3), and the DB test on a database without 337 (integration#6), since I ran nothing.
- Whether any hook or test reads the Spec 100 dated notes that name MAXBLD_WEB_LIVE (docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:128). I found no test reading them.

STATUS: DONE
