Seat: reality-check
Head: 0d2278bfac78615647b36a439c433475f74ce549
Plan: task-560 at 0d2278bfac78615647b36a439c433475f74ce549 (PLAN-560-v1)

Method: I read the card and PLAN-560-v1, A4-SCOPE-RULING, A1, and the standard (sections M2 and the Dated note at :34). I read report-page.json, ad-contract.json, report-compare.mjs, core.ts :905-968, project.ts, tracked.ts, ReportBinding.tsx :1165-1215, the two named tests, and scripts/analysis/rule-lists.json (the exempt list). I counted files and bytes with stat, find and wc. I ran read-only node one-liners that only parse JSON (cells per option, hidden lists per fixture). I ran no test, generator, or write, and I did not run git state commands beyond rev-parse.

Held:
- The plan's dry-report claim holds for all 13 options. Under its cell rule, o1 to o4 have no empty cell. o7 and o9 to o13 are empty on bylaw_specs and bigger. o5 and o8 are empty on bylaw_specs, above and side. o6 is empty on concepts, bylaw_specs, above and side.
- The claim "ready = all but o5, o6, o8" agrees with the page table. o5, o6 and o8 carry no scenario, so no stored row can exist for them. o1 to o4 have scenarios and stored rows. The six renovation options show only once house details are entered.
- The "7 options becomes 4 options" arithmetic is right: 13 minus 6 renovation minus 3 not ready. The seven at :875 are o1 to o4 plus o5, o6 and o8.
- The mobile reportScreens golden :352 is not a visibility change. In v21, hidden is o7 and o9 to o13, so o1 is shown and ad_o1 becomes the first ad section. The P11 rename from ad_o2 to ad_o1 is correct.
- The F4 fixture rename touches only exempt files.

### reality-check#1 MED: Hiding o5, o6 and o8 is a customer-visible removal of three cards that show today, and the plan treats it as a pin edit
- src/tests/customer-report-read.logic.test.ts:875 pins "7 options" for a lot with no rows, so o5, o6 and o8 are drawn. A drawn option is one not in hidden (core.ts:906 `drawn`, and the placement loop at :950-958). They are in neither list today (plan 3.4).
- What they show today: o5 has 22 parts, 17 of them filled (label, number, title, tag, gallery, picture, size label, cost label, the questions). o8 has 22 parts, 17 filled. o6 has 14 parts, 9 filled. In each, size.value, cost.value, bigger.answer and nbr.answer are "waiting" (page.json why), so the cards read as not-yet-available cards.
- After this card, the summary heading goes from "7 options" to "4 options" with no house details. With house details it goes from 13 to 10.
- No other option stops showing. o1 to o4, o7 and o9 to o13 are all in ready.
- The hide is ruled (RR-1270 item 4) and intended. The plan lists it only as P13 to P16 pin edits and never calls it a customer-visible removal.
Change asked: name it in the plan as a visible change (the three cards and their summary items vanish; the heading count drops from 7 to 4). Have the output reviewer check it against the ruling.

### reality-check#2 MED: A tracked-lot favourite on o5, o6 or o8 keeps naming a hidden option, and the plan's reader note is wrong for these three
- Plan section 9 says tracked.ts is "not changed ... a favourite on a hidden option already falls back to Option 1".
- Plan 3.4 says o5, o6 and o8 get no lineage entry.
- tracked.ts:165-166 returns null only when `lineage.options[favourite]?.shown_as === 'hidden'`. With no entry, the state is undefined. It then reaches :170-172, `if (!o || state !== SHOWN) return nameOnly`, so the tracked row names the favourite o5, o6 or o8 with no size.
- FAVOURITE_OPTIONS (tracked.ts:73) is every option section, so these three can be saved as favourites today.
- Result: the Tracked Lots row names an option the report no longer draws. How many stored favourites hit this is UNVERIFIED (no database read).
Change asked: either give o5, o6 and o8 a lineage entry with shown_as 'hidden' (plan 3.4), or edit tracked.ts to treat a non-ready option as hidden. Re-trace the reader note and add a pin test.

### reality-check#3 MED: No golden, props file, landing sample or M2 evidence will show the post-card page, because the fixtures' hidden lists are hand-authored
- All of v21, entered, entered_used, entry_off, gallery and the lot_view_* fixtures carry hidden = [o7, o9, o10, o11, o12, o13]. renovation.mobile.json carries hidden = [] and not_evaluated = [o9].
- The plan keeps them (P-not-moved: report-page.logic :2305). The F4 rename then makes all of them show the shared ad_position_1 value.
- So the 40 page goldens, 16 props, the landing sample, and the ADOPT.COMPARE run for o1 to o13 (L12) all still draw o5, o6 and o8. Only the four pin tests (P13 to P16) exercise the ready hide, and the new ad sections draw 7 times in v21 (o1, o2, o3, o4, o5, o6, o8).
- This is the largest gap between the goldens and what a customer gets after this card.
Change asked: add a lock that a fixture's hidden list contains every id outside ready (or that projectStoredPage output equals the fixture's hidden). Alternatively state in the plan that the goldens deliberately show the pre-ready page.

### reality-check#4 MED: The RS-13 cell rule marks cost, bigger and neighbours as filled while real data fills none of them
- The rule is "filled when at least one part with a matching role prefix has no why" (plan 3.2). The plan also says "a waiting part is a gap", which the rule contradicts.
- o1 has 13 waiting parts. cost.value is waiting on o1 and o7 (task-214, no scenario cost run), and cost.label alone makes the cost cell filled. bigger.answer on o1 is waiting (coa_status and coa_gfa_sqm undeclared), and bigger.q makes it filled. nbr.answer is waiting (task-143, migration 338) and nbr.q makes it filled.
- Real stored data therefore fills no cost value for any option, lot type or state. The page shows the pending or dash state, and the dry report says "no empty cell" for o1 to o4.
- The "o1 to o4: no empty cell" line is true under the rule but misleading.
Change asked: key the cell on the value parts (cost.value, size.value, bigger.answer), or print a separate "waiting value" column in --dry-report. Do not change the gate, but make the dry report say so.

### reality-check#5 MED: Size. The goldens do not count, but the high case can pass 310,000 once the omitted rows and the known test and record misses are added
- Exempt (docs/rule-lists.json "exempt", read from scripts/analysis/rule-lists.json) means goldens are not in the review diff:
  - src/tests/fixtures/report-page/*.mobile, .web, .admin and .pdf.json, and props/*.mobile.json.
  - src/tests/fixtures/surfaces/*/*.mobile, .web, .admin and .pdf.json.
  - docs/reports/lanes/** (so the L12 evidence tables count nothing) and docs/reports/loop-records/**.
- On disk: report-page holds 56 files, 14,260,672 bytes. surfaces/report holds 73 files, 146,500 bytes. All are exempt except surfaces/report/states.json (534 bytes, no sha lines, expected unchanged).
- Each page golden is about 187,000 bytes, and a regenerated one changes the 1-line key, the fingerprint line, and the added ad sections. None of it counts, so the plan's "73 and 57" outputs add 0 bytes of review diff.
- Non-exempt generated files that do count:
  - web_landing.sample.json is 355,947 bytes. ad_o2 appears once, in rendered_tree (342 bytes compact), so about 12 new sections plus the rebind and the sha lines come to about 11,000 bytes. A4's 11,000 and 15,000 hold.
  - docs/reference: v2-schema.md 99,080, the inventory .json 9,264, the inventory .md 9,253. None names ad_o2, so A4's 6,500 and 10,500 are fine.
- The registered Size line is R 140k, D 5k, G 26k, F 44k, and 1.3 R + D + G + F = 257k. The high is 1.67 R + D + G + F = about 309k, so the stop of 310k is the registered high.
- I summed A4's rows: they give expected 165k and high 245k.
- A4 does not price the report-compare.mjs --ruled flag or its tests (plan 3.7 and C1). I put those at about 8k expected and 12k high.
- A4 prices tests plus records at 90k expected and 134.5k high (54 + 36, and 86 + 48.5). Card 11's miss was 44 percent on exactly these classes. Applied here, that adds about 40k expected and 59k high.
- Result: expected about 213k, and high about 316k, which is 6k over the 310,000 stop.
- Card 4's frame ×3 miss does not apply (no frames here). Hunk sizes per file are UNVERIFIED (no diff was run).
- The biggest non-exempt class is red evidence at 25k to 35k.
Change asked: record this stacked-risk figure in the plan's size section, with the cut and split ready in advance. The A1 and A4 cut is the ad half (items 4 and 5 and notes b to d). Measure after C1 to C4 and stop at 280,000 to decide before C5.

### reality-check#6 MED: Position 1 is turned on and a field is declared, yet no stored record carries it, so no lot type, option or state shows a sponsor, while the mock draws a box
- The decl has ad_position_1 to ad_position_4 at report-v2.decl.json:2499-2530, with source ad_slot:<slot>.
- The ad-contract slots exist (ad-contract.json:4-6). seed on:false is at report-presentation.json:269 to :314 (all four).
- Plan 3.5 says "no stored record carries ad_position_1 ... at runtime the value is absent and no ad section draws". Nothing serves an offer (the tripwire test).
- For every option, lot type and state, the screen shows no ad, the same as today. That is not a regression.
- The mock quoted at plan section 1 (".opt > .ph-spon { order:8 }") draws a Sponsored block in each option. So every ad pair in the M2 evidence will fail for o1 to o13, with the app showing nothing and the mock showing a box.
- The plan rules these to task-566, so the card cannot reach "open 0" without a ruling for 13 options. It does not say so in M2.
- ad_position_2 to 4 have fields but no sections at all, which matches the mock only after task-566. The card shows no other mock field.
Change asked: say in section 3.5 or 4 that every ad group fails by design on all 13 options and is ruled whole to task-566. Add that the ruled-560.json entries cover options, groups and row counts.

### reality-check#7 LOW: Rebinding to one shared field makes the demo and golden pages repeat the same sponsor 7 times
- Plan 3.6 binds all 13 sections to ad_position_1, and the F4 rename moves the one golden value (ad_scenario_detached_house_flat_or_shallow_roof) to it.
- In v21, with o5, o6 and o8 still drawn (finding 3), the same creative draws under o1, o2, o3, o4, o5, o6 and o8. Today it draws once, under o2.
- ad_o3 uses brief D2 and the others D1. A customer never sees this (no stored value), but the admin report preview (src/app/admin/report-preview) renders these goldens, so an operator reviewing the preview will see seven identical sponsor blocks.
Change asked: put a short note in the plan that the repetition is a fixture artefact. Optionally give the golden a value for ad_o2 only, which would keep goldens close to today.

### reality-check#8 LOW: Generator order. A half-written run leaves the working tree inconsistent but not a committed state, and the evidence gate cannot catch a stale table
- L1 rewrites 49 files' key (a throwaway script, JSON.stringify(g, null, 2)) before L2 to L10 run. Between L1 and the core.ts and report-page.json edits of C4, the goldens bind a field the page no longer has, so any test run there is red. The plan's "git diff --numstat shows 49 files, each 1 1" check helps.
- L6 and L7 write 72 and 56 files non-atomically, and L8 writes through REPORT_PROPS_WRITE=1. A crash mid-run leaves a mix of new and old fingerprints. The matching --check flags it, and recovery is to re-run or to restore from git. Nothing here writes outside the listed paths.
- Plan 3.3 reads an absent lanes folder as no evidence, and accepted is []. So RS-15 never reads any table at this card and cannot detect a stale L12 run. Only the plan's ordering discipline ("L12 last, after the last report-page.json edit") protects M2, and C7 is the only commit that holds the evidence. If C4 is amended after C7 nothing flags it.
Change asked: add a commit-time step: before C7, re-run report-compare drawnSha against the committed page table and record its equality, or print "RS-15 dry-report: stale" from --dry-report for the touched options.

STATUS: complete