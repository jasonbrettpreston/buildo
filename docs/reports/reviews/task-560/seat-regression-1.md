Seat: regression
Head: 0d2278bfac78615647b36a439c433475f74ce549
Plan: task-560 at 0d2278bfac78615647b36a439c433475f74ce549 (PLAN-560-v1)

Method: I read the card, PLAN-560-v1 and A4-SCOPE-RULING whole. I then read the head text, git blame and git log of the lines the plan changes: project.ts :336-343 and :650-677, core.ts :723-733 and :943-968, the slotOf code at :84-91, seed-report-v2.mjs :715-736, report-page.json (owed rows and the ad and option sections), report-compare.mjs tableFor :285-296, report-schema.mjs main :821-830, the web landing sample, tracked.ts :163-200, and the pins in customer-report-read, report-page.logic, report-schema.logic :345-356, ad-targeting-keys :168-184, reportScreens.golden :352 and reportPage.behaviour :84-102. I ran nothing. The "7 options" pin is the count of 13 options minus 6 renovation options, and it counts o5, o6 and o8 today, so the move to 4 is a real change in what the customer sees and not only a re-pin.

What the plan preserves:
- ad_reno is kept, with its field and place.
- The D-7 rule (no ad beside a hidden or not_evaluated option) is kept through the option anchor.
- The 3 older placements are untouched by on-absent-means-on.
- The four tree ad-slot goldens keep the scenario path.
- The FE-22 lock at ad-targeting-keys :53-57 is untouched.
- :352 and PINNED_OWNERS=6 are not loosened. task-216 goes in the why text and not in the Task cell.
- The FE-23 note is appended in-cell with the prior text kept.
- report-compare behaves as it does today when --ruled is absent: ruled [] gives open = failed, and the :213-220 test still passes.
- The report-schema CLI keeps its strict flag check (unknown flag gives exit 2).
- The FE-22 position lock "each on:false" changes only for position 1, as the card says.

### regression#1 MED: a saved favourite on o5, o6 or o8 still draws on Tracked Lots, because the plan gives the hidden ids no lineage entry
- Evidence: plan 3.4 says o5, o6 and o8 "get none now" (no lineage entry). Section 9 says tracked.ts is "not changed ... a favourite on a hidden option already falls back to Option 1".
- tracked.ts:163-171 (d574dd410; Option 3 fallback 37a98fa65) returns null only when `lineage.options[fav]?.shown_as === HIDDEN`.
- For an id with no entry the state is undefined, `o` is undefined, and the code reaches `return nameOnly`. The row therefore draws the option by name.
- tracked.ts:73 makes FAVOURITE_OPTIONS every option section, and :199 noLineagePick also accepts them. Both existed for these three ids on purpose (task-484, "Options 5 to 8: the name, no size"). The heart can still be set on them and stored favourites survive.
- The report then hides an option the Tracked Lots row still names. The readers claim in plan section 9 is wrong for exactly these three ids.
Change asked: Either write a hidden lineage entry (shown_as hidden, reason null) for every id the ready loop adds, or make favouritePick and noLineagePick refuse ids outside ready. Add a tracked.ts test (favourite o5, o6 or o8 gives Option 1) with red evidence, and correct the section 9 line for tracked.ts.

### regression#2 MED: hiding o5, o6 and o8 reverses the ruled "Not yet available" placeholder cards, and the cited ruling names only two of the three
- Evidence: commit 265e79167 (task-484 c3, RR-0646 and RR-0661 Q3 "Not available yet for now", RR-0653) added o5 to o8 as frames that "show the pending text available", with "the summary lists eight items".
- report-page.json o5, o6 and o8 hold pending parts. The report-page.logic.test.ts :519 comment says "o5 to o8 carry no scenario, so the server never hides them". project.ts:338 says "no scenario ... never tagged".
- RR-1270 item 4 reads "laneway and six-plex hidden until each has a switch-on card". That covers o6 (Laneway Suite) and o8 (Houseplex 6 Units). o5 is "Garden Suite + House" and is not named. The card text (line 70 and AC 9) does list o5, but only by citing RR-1270 item 4.
- No dated note is planned on Spec 126 (the shell note near :1200) or FE-41 recording that the RR-0661 Q3 placeholders are superseded.
Change asked: Quote in the plan the ruling that covers o5, or flag it as an operator-visible choice. Append dated notes (prior text kept) saying o5, o6 and o8 stop showing, and rewrite the "server never hides them" comments in the form "...; prior: ...". Do not overwrite those comments.

### regression#3 MED: --ruled matches by option and group only, so a group ruling hides every later failure in that group, and "green: open 0" is the only thing RS-15 reads
- Evidence: report-compare.mjs:285-296 (bae4660b9) computes `open = counts.failed - ruled.length`, so a ruling is currently one row each. Plan 3.7 makes a failed row ruled when its option and group match, with no row count or pair key. An entry that matches nothing is refused, but an entry that matches more rows than it did when ruled is not.
- Plan 3.3 and A4 F13 turn RS-15 into that one string, `verdict == "green: open 0"`. The ad group is to be ruled to task-566 wholesale.
- A new real ad or title failure in a ruled group would stay green.
Change asked: Give each ruled entry an expected row count (or a pair key list), and refuse an entry whose matched row count differs ("ruled entry now matches N rows"). Add a planted red for that, and list ruled counts in the dry report.

### regression#4 MED: targeting_excludes is rewritten rather than appended, and the new text claims a per-caller behaviour that is not built
- Evidence: seed-report-v2.mjs:724 (6e97f7c19, 2026-10-20, Q-7 era) reads 'user identity (targeting runs server-side on the lot / scenario context only)'. It sits beside the Q-7 note and the ad-contract $comment ("User-entered facts and income-derived keys are never targeting keys (FE-22; operator 2026-11-09: no income until reviewed)").
- Plan 3.5 replaces the string with "...the four ad positions resolve their sponsor per signed-in caller on the server". The old identity exclusion is lost from the one home of that line. Plan 3.5 itself says no per-user value exists until task-216.
- The seed's own :730-733 comment, from 7fdc0269d, said the line is knowingly stale and to be rewritten here. So the rewrite is intended.
Change asked: Keep the old sentence as 'prior text' in the dated note (the repo's prior-text-kept form). State in the text what is still excluded (user-entered facts and income, FE-22). Word the per-caller part as owed to task-216, not as present behaviour.

### regression#5 LOW: the o3 D2 owed row is deleted although the slot key it describes stays undeclared, and the swap keeps the pinned 22 NO TASK count
- Evidence: report-page.json owed[0], "ad after Option 3: slot key ad_scenario_detached_houseplex is not declared (open item 17; MF-61) ... task-132 (MF-119 C1b, dated 2026-12-18): re-tagged by the plan grounder (round 2, D2)". The added commit is UNVERIFIED at line level; history shows 2c0e9066a (MF-119 C1b) for the o3 body.
- Plan 3.6 removes the row because ad_o3 now exists, and adds one NO TASK row for ad_o2. report-page.logic :283-289 and the 22-count pin (:298) then pass unchanged. A closed gap and a new gap cancel out in the count.
- The houseplex scenario key stays undeclared and is not mentioned in the new row.
Change asked: Name the o3 houseplex key (ad_scenario_detached_houseplex, open item 17) in the new row's why so it is not lost. Re-pin PINNED_NO_TASK_GAPS with a "prior pin 'o3 D2 owed'" comment, and say in the plan that the 22 count is a swap.

### regression#6 LOW: the F4 rename turns the landing sample's one sponsored box into one per shown option
- Evidence: web_landing.sample.json rendered_tree has `ad_o2` only (["...","o2","ad_o2","o3",...]). Its response_fixture.values has the one key ad_scenario_detached_house_flat_or_shallow_roof and no `hidden` list.
- After rename to ad_position_1, all 13 shared-field ad sections draw (sections ad_o1 to ad_o13), so the public landing animation gets up to 13 identical boxes.
- Commit 265e79167 said the sample "keeps every word and value". The plan's size row counts this growth, and the plan 3.6 "no component changes" line does not say that the visible change is intended.
- Also check 40 page goldens and 8 props goldens: the same repeat.
Change asked: State the landing-sample and golden effect as intended (or keep one ad in the sample). Pin the ad count in web-landing.logic.test.ts, and add a dated note.

### regression#7 LOW: slotOf treats an absent `on` as on, which is fail-open for a paid slot
- Evidence: plan 3.5 core.ts slotOf returns null only when `on === false`. The current guard in ad-targeting-keys positionFindings (the RED "a missing on" case, :184 and following) protects only the four caller-resolved placements.
- A future placement without `on` would draw sponsored content by default.
Change asked: Require `on` to be boolean for any placement the table binds. Or limit absent-means-on to the three legacy keys, and plant a red for a missing `on` on a bound placement.

### regression#8 NIT: re-pins P13 to P16 must append and not overwrite ruled comments
- Evidence: customer-report-read.logic.test.ts :189, :243 and :261 hold `RENO6` with comments "task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228): prior pin []" (7adbb28c2). :875 holds `'7 options'`. The test files carry a "prior pin" comment convention throughout (e.g. report-page.logic :522 and :527, report-schema.logic :348-355).
- The plan says only that hidden "gains o5, o6, o8" and that :875 becomes '4 options'.
Change asked: Each re-pin should keep the existing task-138 comment and append "task-560 (MF-148, dated 2026-12-22; RR-1270 item 4): prior pin ...".

### regression#9 NIT: the "no duplicate-field refusal" claim and the 164/142/22/213 gap count are unverified
- Evidence: core.ts:728-730 shows only `keys.add(String(s.field))` for an ad section, so 13 sections on one field look accepted. The gap counts in P17 are the planner's own read. The A4 UNVERIFIED section says the same.
- UNVERIFIED by running.
Change asked: Make the C4 red evidence run include a planted case of 13 sections on one field, and re-pin P17 from the regenerated table with a "prior pin" comment.

STATUS: complete