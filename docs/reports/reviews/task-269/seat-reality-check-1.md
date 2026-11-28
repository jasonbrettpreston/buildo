# Seat: reality-check: task-269 plan (PLAN-269-v5)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head 22856feed (`maxbld-web.ts` read at HEAD: MAXBLD_WEB_LIVE = false). I read the task view (sections 3, 7, 10), RR-0533..0539, report-compute.ts, read-stored.ts, format.ts, display-rules.ts, report-page.json, fe.41-44, doc-16 / McSTORAGE-POLICY-v2 (timing source) and the old MF-51 plan.md. I ran read-only queries inside BEGIN READ ONLY on the test stack (55322) against parcel_maxbld_scenarios, parcels, coa_applications and bylaw_resolution_lot_stamps, plus psql timing of the four stored-read statements. Not run: the one-lot compute, the lookup route, or any live-switch path. The switch is off in code, so the real "report compute return" could not be called. I used the stored rows the plan's stored read would return (o1 = detached_house/gfa_pitched_m2, o2 = detached_house/gfa_flat_m2, o3 = detached_houseplex/gfa_max_m2, status computed) as the value proxy.

## Checked and clean
- Stored-row coverage: `count(distinct parcel_id)` on parcel_maxbld_scenarios is 1,921 of 496,536 parcels (0.39%), all computed 2026-11-17. Opening a report stores nothing, so the plan's "almost every saved lot is a miss" is true.
- Size plausibility, 1,910 lots with a computed size: GFA/lot area has median 1.14, min 0.34, max 2.56. Largest sizes are 30,807 m² on a 22,820 m² lot (id 105495) and 608 m² on a 571 m² ravine lot (12437). No zero values and no nulls where status = computed.
- No-priced-option lots: 11 of 1,921 have no computed option (e.g. ids 198197 at 18 m² and 313775 at 56 m², both not_buildable; id 82039 not_evaluated). They give the dash row as the plan says.
- Conversion: format.ts takes a `sqftPerM2` argument and display-rules.ts:8 gives 10.7639. 248 m² gives 2,670 sq ft and 290 m² gives 3,122 sq ft, so the mock's pairs are consistent.
- Read cost: the four stored-read statements take 0.3 to 3 ms locally. The 154 ms figure is from a different host (doc-16:94).
- Mock count line: every parcel is Toronto, so the 'Toronto, ON' default is true. `parcels.parcel_id` is unique with no nulls, so the FK target is valid.

## rc#1 CRITICAL: `optionName` has no source; the option titles do not exist anywhere
- Section 2 says each option "has a title the report shows". report-page.json says otherwise for o1, o2 and o3: the `title` part is `pending: estimated`, "display_label: declared slot, values owed" (o3 adds "open item 7").
- A repo-wide grep finds no string "Pitched Roof". The page response carries no title field, so the plan cannot read `optionName`, and the T2 test "that option's report title" has nothing to assert.
- Also, "Detached House (Flat Roof)" in Q-A is an invented name; the scenarios are `detached_house/pitched`, `detached_house/flat_or_shallow_roof` and `detached_houseplex`.
- Smallest change: before step 1, add a check that the response from `computeCustomerPageResponse` or the stored read contains a title for each option. If it does not, either the operator rules the three names as content strings in `mobile_tracked_lots.content.json` (keyed by option id), or the "Largest option" line waits for display_label. Do not ship the number without its name.

## rc#2 HIGH: the stop limits will trip on the plan's own cited figures, and concurrency of 3 does not help
- The 10.9 s median is the as-built one-lot time on 20 lots; 33.6 s is the maximum. 0.24 s is only "without the garden-suite split", which is 97% of the time (McSTORAGE-POLICY-v2.md:18, :71). The split is task-82 (LATER).
- The plan's table treats 0.24 s and 10.9 s as alternatives. On the committed code the 10.9 s figure applies. That is more than 5 times the stop limit of 2 s median, and a 5-lot list exceeds 3 s under either figure above about 0.6 s per lot.
- The 22 s row for 5 lots assumes the three concurrent lots run in parallel. The split is in-process JavaScript, so at best the lots run one after another on one core: about 54 s, and "1/T a second per core" per doc-16:94.
- The plan itself says no 5-lot list can meet 3 s today, so section 7 should say "expected to stop" and not "recommended A".
- Smallest change: add one sentence that the measurement is expected to hit the stop. Also record that the list needs only the three report options, and ask whether a pure-core call that skips the garden-suite building types, about 0.24 s, is allowed. If it is, say so in the plan.

## rc#3 HIGH: "latest nearby approval" has no stated data source, filter or distance rule in v5
- Row 9 says "As mocked" and T2 says "four nearby cases". The rule exists only in the old plan.md: `coa_applications.neighbourhood_id = parcels.neighbourhood_id`, with a decided filter.
- That rule is not a distance. There are 158 neighbourhoods, about 3,100 lots each, so "nearby" is a whole neighbourhood.
- 496,388 of 496,536 lots (all but 148) have a neighbourhood with an approval. Their latest approval dates run 2025-05-13 to 2026-11-10 across 159 neighbourhoods. 28,135 coa_applications rows are approved and none has a future date.
- So "None on record" has no real backing today, and "Address not published" has none either: 0 approved rows have a null or empty address. "Not checked for this lot" is real for 148 lots with a null neighbourhood.
- The decision column is dirty: Approved, approved, "Approved on condition", "Approved with Conditions", "conditional approval" and others. The plan does not say which values count. A literal match on 'Approved' would drop about 200 rows.
- Smallest change: put the join rule, the decision value list, the tie-break by date, and the three-state mapping into section 4 S1. Say that "None" and "Address not published" are test fixtures only.

## rc#4 MED: the largest option is almost always the houseplex, and ties are almost always o1 versus o2
- For 1,907 of 1,921 lots, o3 (houseplex) is strictly largest. o1 and o2 are never largest.
- o1 equals o2 on 1,903 lots, so any lot without a houseplex goes to the tie rule and shows Pitched Roof.
- The number the user sees is therefore nearly always the houseplex's. The plan should say that this is the intended meaning of "Max build", because the row never shows a detached house's size when a houseplex exists. The "Largest option" label does disclose it.
- Outliers: 10 houseplex lots exceed 2,000 m² (8 exceed 5,000) and 2 lots exceed 2.0 times the lot area. The plan states no upper bound.
- Smallest change: state a plausibility bound (a maximum GFA/lot-area ratio and a hard cap in m²) with a dash on breach, or record that it is deliberately unbounded. Add T2 cases for o1 = o2 and for the houseplex-larger path.

## rc#5 MED: no cap on tracked lots per user, and "whole-list budget" and "time limit" have no numbers
- The operator ruled "no cap". Section 4 S1 gives "a time limit" and "a time budget" with no value ("fixed after the measurement").
- At 10.9 s a lot, a user with 20 saved lots gets mostly dashes and the 3-at-once pool stays busy in the background. The plan itself notes the DB statement may not cancel.
- Smallest change: set a ceiling on lots computed per request (for example the first 5 by newest), and say the rest show dashes. Say whether the list is paged.

## rc#6 MED: 10,006 lots have no address
- 10,006 parcels have a null `address_number` or `linear_name_full`. The row heading and "Removed {address}" and "Remove {address}" would be blank or "null".
- Smallest change: state a fallback string (for example the parcel's other address fields) and add a T2 case.

## rc#7 LOW: units, and the stale state
- fe.44 says the client switches between units with a per-user toggle and defaults to imperial. The tracked row shows both together (the mock's form). The plan should add a dated note saying the row is a deliberate exception, or follow the toggle.
- "Lot whose data changed": the plan's title promises a stale row shows "updating" (ST.P3). The frame-14 table has no such row. Only the risk line covers the option name changing.

## Not verified
- The compute and the lookup route on any lot: the switch is off in committed code, so the real compute output could not be compared with stored rows. Per-lot sizes are stored-row proxies only.
- The 10.9 s and 0.24 s figures were not re-measured. Their source is the lane report storage-ondemand/REPORT.md, which is outside the repo.
- Semi-detached lots: the report has no semi option, so I could not sample one.
- A distance (metres) rule for "nearby" does not exist in the data I read; only neighbourhood.

STATUS: ready
