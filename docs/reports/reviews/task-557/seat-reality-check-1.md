Seat: reality-check
Head: d7e09ba27bc81aee16794c1705b7deffebfe8c1e
Plan: task-557 at d7e09ba27bc81aee16794c1705b7deffebfe8c1e (PLAN-557-v1)

Method. I read mcadopt-standard.md section 3 (the reality-check question: for each mock field the card shows, is there a schema field, and does real stored data fill it for every option, lot type and state; then do the values look plausible). The card shows no mock field value, only counts, so I answered with the two instruments the standard names. First, the mock's own option rows (report-phone-v34.html:6272-6279 and drawnCounts at :8367) against scripts/surfaces/_schema/report-page.json (ready list at :708, the option sections, the roof flags). Second, real stored data: SELECT-only, session set read-only, one helper script under the scratchpad seat557 folder. It read parcels, bylaw_resolution_lot_stamps and parcel_maxbld_scenarios for all 1,921 cohort lots. I re-implemented the hidden logic of project.ts:660-700 by hand (gate, then hidden states, then the houseplex headline row, then the implausible-size rule at :675, then the roof arm from the headline word) and applied the plan's counting rule. I did not run the projection code or any test runner. Counts below are mine, from those SELECTs.

Answers to your five questions.

(1) The mock's rows give 6 / 6 / 4. The mock's drawnCounts skips the existing-house row ren-0 and counts the other 16 OPTION_ROWS by category.
- nb 6: option-1, option-2, option-4, option-4F, option-5, option-6.
- ren 6: option-r1 to option-r6, which the plan maps to o7 and o9 to o13.
- rent 4: option-3, option-3F, option-8, option-8P.
The plan's roof_forms values match: o1, o2, o5, o6 count 1 and o4 counts 2 in nb (1+1+1+1+2 = 6); o7, o9 to o13 count 1 each in ren (6); o3 and o8 count 2 each in rent (4). The page table at this head has ready = o1, o2, o3, o4, o7, o9, o10, o11, o12, o13, with o5, o6 and o8 outside it. So today is nb o1+o2+o4 = 1+1+2 = 4, ren 6, rent o3 = 2, which is 4 / 6 / 2. With all 13 ready it is 6 / 6 / 4. Both plan figures follow from the table. Only o3 and o4 carry roof flags (roof_flat_ and roof_pitched_); o8 has none (see reality-check#5).

(2) I covered 25 cohort lots. Chips are nb / ren / rent under the plan's rule, with ren locked 6 on every lot (see (3)).
- Interior, all shown, o3 flat, o4 flat: 12273, 12331, 12355 give 4 / 6L / 2.
- Corner, same states: 12376, 12388, 12390 give 4 / 6L / 2.
- Interior, o3 pitched, o4 flat: 6640, 12380 give 4 / 6L / 2.
- Corner, o3 pitched: 58944, 82038 give 4 / 6L / 2.
- o3 shown with stored arm none (plain title): 12453, 12595 give 4 / 6L / 2.
- o4 pitched: 120669, 153191 give 4 / 6L / 2.
- o4 arm none: 58758 (o3 flat) and 119522 (corner, o3 none) give 4 / 6L / 2.
- Houseplex hidden (houseplex gfa_max_m2 is not_buildable): 12389, 58666, 58723, 151285 give 4 / 6L / 0.
- Gated lots (all four options not evaluated): 82039, 313834 (exception_not_authored) and 267789 (ambiguous_zone) give 4 / 6L / 2.
- Lot size outside 50 to 5000 m2, not gated, all four options not evaluated: 105495 (corner), 128258 give 4 / 6L / 2.
Population counts over all 1,921:
- Every lot reads nb 4.
- 1,914 lots read rent 2 and 7 lots read rent 0 (12389, 58666, 58723, 151285, 198197, 313775, 359836).
- Lot 198197 is also lot-size implausible, with a 17.76 m2 lot: o3 is hidden before the size rule runs, so it reads 4 / 6L / 0.
- Houseplex permitted rows exist on all 1,921 lots, so there is no lot with the houseplex row absent. The case with no houseplex shown is the 7 hidden lots above.
- No cohort lot has zero stored rows.
Cards the customer actually sees:
- nb: always 3 cards (o1, o2, o4), counted 4.
- rent: 1 card counted 2, or 0 cards counted 0 on the 7 hidden lots.
- ren: 0 option cards counted 6 (locked).
So on every one of the 1,921 lots the chip number and the card number differ (details in reality-check#1).

(3) The lock, from houseDetailsPageFlags (project.ts:133-142) and the plan's lockedOf. House_details_entered is true only when footprint_m2, storeys and basement are all stored. It is false for owner null, one key, two keys, empty_lot alone, or no house input (preview and Tracked Lots list). The switch does not enter it. Code and T26 agree on every state. On dev: logic_variables house_details_entry_enabled = 0, count(parcel_owner_inputs) = 0, count(parcel_maxbld_scenarios where building_type like 'renovation%') = 0, count(parcel_report_records) = 0. So today the Renovate chip reads 6 with the lock on for all 1,921 lots, including the gated, implausible and rent-0 lots. No dev lot can reach the unlocked state before the turn-on card.

(4) Counting roof forms does show numbers no card can draw as that many things. The ruling RR-1312 covers it. See reality-check#1.

(5) Size table and test list: the sums foot (code row 23,300, totals 127,100 and 170,300, commits 9,700 + 39,300 + 78,100). Report-page.json line 2 is 21,905 bytes and line 635 is the standard.$comment, both as stated. The T1 to T18 and T19 to T36 ranges match the commits. Contradictions found are in reality-check#2, #4, #5 and #6.

### reality-check#1 MED: every counted roof-form pair is drawn as one card on all 1,921 real lots, so no lot shows 4 or 2 things where the chip says 4 or 2
Evidence. Plan line 146 of PLAN-557-v1b.txt reads: A shown roof option counts both its roof forms whatever its stored roof arm. My hand projection of the 1,921 cohort lots:
- o3 (houseplex): flat arm 1,488, pitched 328, none (plain title) 85, hidden 7, not evaluated 13.
- o4 (house plus suite): flat 1,889, pitched 10, none 8, not evaluated 14.
- Both o3 and o4 shown on 1,901 lots.
No lot has two arms. The page table gives o3 and o4 one section each, with the arm chosen by roof_flat_, roof_pitched_ and roof_none_ flags (report-page.json o3 parts, project.ts:841). So the customer sees 3 cards in nb (o1, o2, o4) against the chip 4, and 1 card in rent against the chip 2.
Two lot kinds are worse than a pair drawn as one:
- Not-evaluated card (o3 on 13 lots, o4 on 14, for example gated lot 82039 and lot-size lot 105495). The card has no roof form at all, yet it adds 2.
- Plain-title card (o3 on 85 lots, for example 12453; o4 on 8, for example 58758). It has no named form.
The ruling covers the number. RR-1312 says to count roof forms as the mock does, and records that counting options would give 3 / 6 / 1. The plan's conflict 5 and CONFLICTS record it too. What the plan lacks is the dev reading and the instruction to the drawing cards.
Change asked: add to section 2.3 Numbers one line giving the cohort result (nb 4 on all 1,921 lots against 3 cards; rent 2 on 1,914 and 0 on 7, against 1 card or none). Add one owed note on task-564 and task-537 saying these figures are forms, not cards, with the not-evaluated and plain-title lots named.

### reality-check#2 MED: a count of 0 appears on real lots, and T28's implausible lot case is contradicted by a real implausible lot
Evidence. The SELECT: houseplex (building_type detached_houseplex) gfa_max_m2 with status not_buildable on 7 of 1,921 lots (the same SELECT over all three types gives 6, 7, 6). In project.ts:674 that hides o3 whole. Rent is then 0 on lots 12389, 58666, 58723, 151285, 198197, 313775 and 359836 (a lot of 85.01 m2 is among them). Lot 198197 (17.76 m2) is also lot-size implausible. Because the hidden test at project.ts:669-674 runs before the implausible rule at :675, it stays hidden and reads 4 / 6L / 0, not the 4 / 6 / 2 that T28 (plan line 599) states for an implausible lot. The plan has a hidden-o3 case only on a planted ready list (T21), no wording on what a zero chip means to the drawing cards, and no real-lot pin.
Change asked: in section 2.3 Numbers add: rent reads 0 on a lot whose houseplex is hidden (7 of the 1,921 cohort lots), and the server sends the 0 unchanged. In T28 reword the implausible-lot case to say a lot reading 4 / 6 / 2 is one whose options are not evaluated, and add a second case with o3 hidden before the size rule giving 4 / 6 / 0. Add an owed note on task-564 to say whether a zero chip is drawn or dimmed.

### reality-check#3 MED: the plan never states what the Renovate chip reads on dev today, and it is 6 locked on every lot with no way to change
Evidence. house_details_entry_enabled = 0 on dev, parcel_owner_inputs 0 rows, renovation rows in parcel_maxbld_scenarios 0 rows, parcel_report_records 0 rows. Every lot reads house_details_entered false (project.ts:845). Ren count is 6 for all 1,921 lots, because the plan counts locked renovation sections even though all six are hidden for lack of a row (project.ts:669), and it is locked true. This is the RR-1254 reading, but section 2.3 lists only the before and after details forms. Lens findings already cover the after-details 0 and the locked-hidden count; this finding adds only the dev reading and that no real dev lot can show unlocked until the turn-on card runs.
Change asked: add to the Numbers lines of section 2.3: on dev today every cohort lot reads ren 6, locked true (switch off, no owner rows). Say in T28 that the unlocked cases are planted, because no dev lot reaches them until the turn-on.

### reality-check#4 LOW: the plan does not pin that a plain-title or not-evaluated option counts 2 by a test on that state
Evidence. Plan line 119 explains o3, o4 and o8 by the mock's option-3 and option-3F pairs. In real data 85 o3 lots and 8 o4 lots store an arm with no fitted set (RR-0741 pitched B), so the option may draw plain. T19 and T20 only test the table's declared 2. Nothing in the plan tests that a plain-title lot is counted 2 by design (T12 tests the table only).
Change asked: add one case to T28 (or T21) naming a lot whose stored roof arm is none and a not-evaluated o3, each counting 2 on the server, so that the choice in conflict 5 is pinned by a test and not only by prose.

### reality-check#5 LOW: o8's roof_forms of 2 has no flag behind it, so the new gate cannot check it
Evidence. report-page.json flags list: roof_flat_, roof_pitched_ and roof_none_ exist for o3 and o4 only. Plan section 2.7 cross-checks roof_forms against roof flags only when that number is above 0, so o8 (the 2 in the mock rows option-8 and option-8P) passes with any whole number from 1 up. Today o8 is outside ready, so nothing shows; the 4 in rent with everything ready depends on this unchecked 2.
Change asked: in section 2.7 add that o8's roof_forms of 2 is pinned by T12 against the mock rows (option-8, option-8P) and name it as the one declared value no flag backs, to be cross-checked by o8's switch-on card.

### reality-check#6 NIT: one cite is off by one
Evidence. Plan section 2.6 cites lookup-flow.ts:184-186 for the copy of the house value. At this head the copy is src/lib/parcels/lookup-flow.ts:185-187 (the house comment at :185, the const at :186, page.house = houseValue at :187). The other cites I re-read (project.ts:669, :843-845 now :845, core.ts:457, :462, :689, :855, :427, :432, admin-report-preview-live.logic.test.ts:557) hold.
Change asked: change 184-186 to 185-187 in section 2.6.

STATUS: complete