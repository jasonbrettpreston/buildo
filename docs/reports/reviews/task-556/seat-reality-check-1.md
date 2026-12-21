Seat: reality-check
Head: 681a5853579e763071a9d3a72cbf6525fc5f4fd1
Plan: task-556 at 681a5853579e763071a9d3a72cbf6525fc5f4fd1

Method. I read PLAN-556-v4 and the Description. I traced the house-details route, the entry library, the lot-size read, the lookup route, report-record, read-stored, tracked, pictures, the seed and the mock by grep. I read the RR-1035 ruling. I did not read the two route rulings or the other RR entries line by line. Nothing was run. Items 1 to 3 are worked on paper.

### reality-check#1 HIGH: the 337 condition is worded as a close condition, but the fold itself breaks every phone lot lookup on dev
Evidence. Plan section 0 and the Description call 337 a "close condition". Section 8 and 3.3 say "before the fold". src/lib/parcels/report-record.ts:148 reads "if (!MAXBLD_WEB_LIVE) return NOTHING;". Today that line makes a parcelId lookup answer a null page. With the switch true, the lookup runs RECORD_SQL at src/lib/report-projection/read-stored.ts:86, "FROM parcel_report_records WHERE parcel_pk = $1 ORDER BY option_key". Plan 3.3 itself says there is no to_regclass guard and no fallback. A close condition is checked after the fold, so the order is ambiguous. Only Tracked Lots survives a missing table, because tracked.ts:224-230 catches each lot's read.
Fix. In section 0 and the Description, replace "a close condition of this card" with "a fold precondition: the lane does not fold until the 337 DB job log is closed and shows applied". Alternatively add a to_regclass guard on parcel_report_records that reads as a miss, as :78 does for parcel_maxbld_scenarios.

### reality-check#2 MED: Expand Envelope for half storeys is unruled, and the code drops non-whole storeys
Evidence. MORNING-DECISIONS.md:5514 says "Question 6 (which version 1.5, 2.5, 4 and above pick)" and that it is not answered. RR-1035 rules only 1 to 2, 2 to 3 and 3 to 4. The plan rounds the entered value up, adds 1 for Expand Envelope, then clamps to 2..4. Picture shown for Expand Envelope (o10) by entered storeys:
- 0.5 gives ceil 1, +1 = 2: picture 2.
- 1 gives 2.
- 1.5 gives 2+1 = 3.
- 2 gives 3.
- 2.5 gives 3+1 = 4.
- 3 gives 4.
- 3.5 gives 5, clamped to 4.
- 4 gives 5, clamped to 4.
The other renovation options (o9, o11, o12, o13) show the entered value rounded up and clamped: 0.5, 1, 1.5 and 2 give 2; 2.5 and 3 give 3; 3.5 and 4 give 4.
- At 2.5 storeys, Expand Envelope jumps to 4, the same picture as a 3-storey house.
- At 3.5 and 4 storeys it shows the house's own height, so nothing grows.
- A 0.5-storey house is drawn as a 2-storey one.
The operator never ruled on 1.5, 2.5 or 3.5. In the code, src/lib/report-projection/pictures.ts:51 defines "const wholeOrNull = (v: unknown): number | null =>" and it feeds the picture facts. That function turns any non-whole value into null, so the plan's rounding must replace it. The plan does not say so.
Fix. In 3.8 add: "Half-storey rows (0.5, 1.5, 2.5, 3.5) are not ruled by RR-1035; the lane asks the operator before C1 and pins his answer. pictureFactsOf stops using wholeOrNull for these bindings." Print the table above in the plan.

### reality-check#3 MED: a partial house set leaves the user with neither form nor options, and no way out
Evidence. src/lib/report-projection/project.ts:632 reads "if (reno && status === null) shownAs = 'hidden';", which hides the options. The plan sets both flags false, so no form shows. Even if a form did show, house-details-entry.ts enteredRefusal answers 409 when any one of the three keys is active. The user sees an empty renovation area, permanently. The route inserts all three rows in one statement, so a partial set can come only from the task-213 revert, which is not built. The plan has no test that revert must remove all three keys or none.
Fix. In section 8 condition 1, add "task-213 reverts the three house rows together, or none". Add a TC1 row, "partial set: logged, both false". Say in 3.2 that the partial state has no screen by design.

### reality-check#4 MED: the refusal sentence for a too-large footprint tells the user to do what they already did
Evidence. src/app/api/parcels/house-details/route.ts is not the source. The reused sentence is at src/lib/parcels/house-details-entry.ts:128, "return new HouseDetailsRefusal(400, 'FOOTPRINT_NOT_ALLOWED', 'Enter the footprint in square feet.'". Plan 3.4 and 3.7 give FOOTPRINT_EXCEEDS_LOT the same sentence. The user typed square feet. The mock has no case for a too-large footprint. Mock :6801 shows the line only when the footprint is under 100. Worked case: a lot of 30 m² gives a limit of 90 m², which is 968 sq ft (90 x 10.7639). A true 1,020 sq ft entry is refused with "Enter the footprint in square feet." Lots under 50 m² are already flagged implausible (maxbld_report_lot_size_implausible_min_sqm is 50), so this is rare.
Fix. In 3.7, replace "the mock sentence" for FOOTPRINT_EXCEEDS_LOT with a distinct page line such as "That footprint looks too large for this lot.", marked as a new line shown to the operator like the 429 line. If the operator wants only mock words, say that plainly.

### reality-check#5 LOW: the plan converts with 0.09290304, but the code uses 10.7639, and its worked figures are wrong
Evidence. src/lib/parcels/geometry.ts:6 reads "export const SQM_TO_SQFT: number = pinnedSetting(seed". The seed value is 10.7639. house-details-entry.ts:105 reads "export const toFootprintM2 = (sqft: number): number => round2(sqft / SQM_TO_SQFT);". Plan 3.4 and TC3 use floor(3 x lot / 0.09290304). With 10.7639, 9687 / 10.7639 = 899.95 and 9688 / 10.7639 = 900.05 after round2. The plan says 899.97 and 900.06. The verdicts (9687 accepted, 9688 refused) hold for a 300 m² lot. At other lots the reported max_sqft can differ by one from what the route accepts.
Fix. In 3.4 replace "floor(3 x lot_m2 / 0.09290304)" with "floor(3 x lot_m2 x SQM_TO_SQFT)", and in TC3 replace 899.97 with 899.95 and 900.06 with 900.05.

### reality-check#6 LOW: the stepper start index is undefined for small storeys_max, and the list can run past the mock's ceiling
Evidence. The seed bounds for storeys_max are 1 to 10 (the house_details_storeys_max entry in logic_variables.json). The mock stepper at report-phone-v28.html:6783 reads "Math.max(0.5, Math.min(4, QV.sto + 0.5 * +b.dataset.step))", and the mock's start is QV.sto = SW.st. At the real values (step 0.5, max 4) the list is 0.5, 1, ... 4: eight items, start index 3, matching the mock. If an admin sets max to 1, the list has no 2. At max 10 it has 20 items.
Fix. In 3.5 add "start = the index of 2, else the last index".

### reality-check#7 NIT: a wrong line citation
Evidence. Plan 3.3 cites lookup/route.ts:103-104 as the route's 500 catch. That catch is the settings-read catch ("return internalError(cause, { route: 'GET /api/parcels/lookup' });"). The flow's catch is at :180-181.
Fix. Replace ":103-104" with ":180-181".

Items I checked and found correct
- Units. The form sends square feet. The lot area is square metres (parcels.lot_size_sqm, value_sqm). The footprint is stored as m² and compared in m².
- Typical lots. A lot of 250 to 600 m² gives limits of 750 to 1,800 m², which is 8,073 to 19,375 sq ft. The 9,999 sq ft maximum binds first, and 1,020 sq ft is accepted.
- A 100 m² lot gives 300 m², about 3,229 sq ft. A semi footprint cannot reach that.
- No lot area gives no check (effectiveLotSize returns null).
- Precedence. The verified source wins over the user entry, and the user entry wins over the City value (lot-size-entry.ts:235).
- Rate limit. The default is 5 a day, the window is 86,400 s and the Retry-After is 86,400 (route.ts:40 and :94). Field refusals come before the limiter and are uncounted. A wild refusal comes after it and is counted. Any POST that reaches the limiter counts, including a 409. The line "Too many attempts. Try again later." is true but vague, since the lockout is about a day. A user who makes one honest typo would not run out.
- Switch split. The sites listed are right. The report_house_details tracked path degrades safely: a missing 337 costs each lot only its size. Tracked Lots with the switch on shows stored sizes. The one uncaught read is readCountedParcelRefs at tracked.ts:213.
- Counts. PAGE_STATES in report-page-capture.ts is 10. MOBILE_PAGE_STATES has 7. PAGE_RESPONSE_KEYS has 11. Flags are 103, owed entries are 39 and the section-kind enum has 12. PINNED_OWNERS has 7 and includes task-556. admin-media.golden.test.ts:44 pins 99. report-page.logic.test.ts:1460 reads toHaveLength(47). The migrations folder holds 327 files. report-images storey_sets is [2, 3, 4]. The report-gallery test at :112 pins 10 states.
- Section 11 sums. 314,600 for the groups, 9,300 for the split and 1,900 for the too-many-attempts line all add up.
- Mock. Placeholder "1,020", the "Add details" button, the 100 minimum and the 0.5 to 4 stepper match the plan. The mock does not draw the 401, offline or 429 lines. The plan adds them and labels the 429 line as the operator's.

What I could not verify
- Whether dev auto-deploys on fold, so how long it would be broken.
- Whether withRateLimit uses a fixed or a sliding window on Upstash. I did not read getUpstashClient.
- The mock lines :6043, :6235, :6731 and the RR-1241, RR-1259 and other rulings in full.
- The migration 337 apply status beyond the plan's own log reference. Also the 29 step-report paths and the other golden counts in section 4. Also the DB-test claim at user-tracked-lots.db.test.ts:160, which the plan itself marks unverified.

STATUS: DONE
