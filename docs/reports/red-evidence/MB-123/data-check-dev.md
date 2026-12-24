# MB-123 data check on dev (task-571, acceptance #5 and #14)

Written from ~/Buildo-scratch/dbjobs/MB123-GO/dev/DATA-CHECK.txt (sha256 9f1317cfe079a9a2), written by d1 at 2026-12-24 12:37:26 after c4, in one read-only transaction (identity line: db postgres, read_only on, head be99f371b, page_table_sha256 ac6d60cf0ac2). The query text is the pinned datacheck/data-check.sql.txt (sha256 6ddfab7af3f106df, byte copy committed at C0 as data-check.sql). The lane made no dev read; this file reads the run's own output. The dev file is line for line the rehearsal's (rehearsal.md) except the host line, the two folder paths and the m2-counts sha.

## Verdict: PASS
| Line | Count | Meaning |
|---|---|---|
| F1 | 0 | rows off the tree shas or the settings stamp: 0 (all 851,003 rows in one group 8a27a113de2b / 01ddcbb88f0d / b11a9d1a5270); rows whose layer2_table_version differs from the lot stamp: 0 |
| F2 | 0 | bound fields with stored rows and a value on 0 lots |
| F3 | 0 | bound fields not on the by-design list and not in class R with no stored rows |
| F4 | 0 | DC9 STALE ROW lots (#14) |
| F5 | 0 | lots-with-value moves outside the predictions (6 predicted, and the 6 are the moves predictions.md names) |

## The six predicted moves (DC1, lots with a value of 1,921 in scope, before -> after)
| Option, type, field | Before | After | Status after |
|---|---|---|---|
| o1 detached_house height_fit_pitched_m | 1,901 | 1,903 | computed 1,903, not_buildable 6, not_evaluated 12 |
| o1 detached_house main_wall_height_fit_pitched_m | 1,901 | 1,903 | same |
| o3 detached_houseplex height_fit_pitched_m | 332 | 1,700 | computed 1,700, not_buildable 6, not_evaluated 215 |
| o3 detached_houseplex main_wall_height_fit_pitched_m | 332 | 1,700 | same |
| o4 house_with_secondary_suite height_fit_pitched_m | 1,897 | 1,899 | computed 1,899, not_buildable 6, not_evaluated 16 |
| o4 house_with_secondary_suite main_wall_height_fit_pitched_m | 1,897 | 1,899 | same |
Every other bound field keeps its count. The 12-22 field check (lanes-20261222/field-db-check/FIELD-DB-CHECK.txt line 36) read height_fit_pitched_m at houseplex 332/1,921, house 1,901, suite house 1,897: the before column equals it, so nothing drifted between that read and this run. The weakest field it named (houseplex pitched peak, 17.3 %) is now 88.5 % (1,700 of 1,921).
The lots that moved, read from the run's c1 and c3 q7 files (status not_evaluated to computed on height_fit_pitched_m): 1,372 rows, 1,368 houseplex lots, 2 detached house, 2 house with a secondary suite. List: docs/reports/lanes/2026-12-24/mcdata571/m2-moved-lots.tsv (sha256 ffbb5919dd3c2292).

## LISTED (ruled, not FAIL)
- Share drops over 5 points: 0. H names not measured: 0 (48 H names). DC9 LAYER 2 GAP lots: 0. DC9 OTHER lots: 0. Records not yet on the tree's shas: 0 of 0 records (DC8; parcel_report_records holds none on dev).
- Class R (read-time inputs, not stored in the scenarios table): the neighbour answer and projects for o1 to o5 and o7 come from coa_neighbours, 1,921 of 1,921 lots with a value; the entered lot size and its time (user inputs) 0 of 1,921, by design (a user enters them).
- H pairs and unstored types with a value on 0 lots: 23, each with its owner. Renovation figures o7 and o10 to o13 (11 pairs): by design, made at the pick. Garden suite o5 (9 pairs) and o6 (3 pairs, no type stored): owner task-135 and task-78 (garden suite). d1 lists no houseplex_6 or o8 pair (their owner would be task-205, sixplex part).

## #14 table (DC9: RM houseplex lots by stored height_m and the label)
| Class | Stored height_m | Label height_m | Layer 2 height_m | Lots |
|---|---|---|---|---|
| OK | 10.0 | 10.0 | 10.0 | 1,361 |
| OK | 11.0 | 11.0 | 11.0 | 4 |
| OK | 12.0 | 12.0 | 12.0 | 7 |
No lot stores 10 m where the label says 12 m (STALE ROW 0) and no lot lacks its Layer 2 height (LAYER 2 GAP 0). The seven 12 m lots (m2-counts.out): 58758, 120669, 151413, 221251, 244513, 283723, 370721.

## DC2 to DC7 (in scope, with row, with value)
Parcels (DC2): all 16 members 1,921 / 1,921 / 1,921, except exception_number 1,921 / 551 / 551 (most lots carry no exception) and is_corner_lot, is_through_lot 1,921 / 1,921 / 1,918. By-law results (DC3): list 1,917 and principal.side_setback_m 1,916 with a value, per type. DC4 resolution stamps and DC5 neighbourhood names: 1,921 each. DC6: coa_decided_total 33,982 / 32,388 / 31,046, centroid 1,921. DC7 user inputs: 0 rows (by design).

## DC10 outliers (listed, not failed; full lists in docs/reports/lanes/2026-12-24/mcdata571/dc-ids/, IDS.sha256 sha256 3df9b82ae9075af2)
| Class | Count | First 20 ids |
|---|---|---|
| area above lot, houseplex gfa_max_m2 | 1,699 | 6640, 12273, 12331, 12355, 12356, 12358, 12359, 12360, 12361, 12362, 12363, 12364, 12367, 12369, 12370, 12374, 12375, 12376, 12377, 12378 |
| area above lot, detached house gfa_flat_m2 | 1 | 120669 |
| area above lot, detached house gfa_pitched_m2 | 5 | 58758, 120669, 151413, 221251, 244513 |
| area above lot, suite house gfa_max_m2 | 19 | 30554, 58758, 120669, 151413, 153191, 170105, 173273, 221251, 244513, 274216, 283723, 290889, 304365, 403569, 410720, 427312, 442123, 461807, 477106 |
| storeys outside 2 to 4, houseplex wall_storeys_fit_pitched | 2 | 205238, 258388 |
| storeys outside 2 to 4, detached house wall_storeys_fit_pitched | 6 | 153191, 173273, 258388, 283723, 304365, 442123 |
| storeys outside 2 to 4, suite house wall_storeys_fit_pitched | 1 | 258388 |
The counts equal the rehearsal's. The three known outliers predictions.md names (line 45), all on lot 105495, show as the DC10 maxima for the houseplex: depth_fit_m 130.545, footprint_fit_m2 10,269.018, gfa_max_m2 30,807.054 (lot 105495 is in the gfa_max_m2 list). DC9 lists (stale row, Layer 2 gap, other) are empty files.

## Operator lots and q8 lots (peak, wall and allowance in m; span the half span in m; ratio = (peak - wall) / span)
| Class | Lot | Type | Zone | Address | Peak | Wall | Allowance | Limit | Span | Ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| op | 290889 | detached_house | RT | 235-239 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 10.794 | 0.255 |
| op | 290889 | detached_houseplex | RT | 235-239 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 19.428 | 0.142 |
| op | 290889 | house_with_secondary_suite | RT | 235-239 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 19.428 | 0.142 |
| op | 477106 | detached_house | RT | 251-257 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 11.750 | 0.234 |
| op | 477106 | detached_houseplex | RT | 251-257 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 21.150 | 0.130 |
| op | 477106 | house_with_secondary_suite | RT | 251-257 Roywood Dr | 10.5 | 7.748 | 2.752 | 10.5 | 21.150 | 0.130 |
| q8 | 105495 | detached_houseplex | RM | 250 Cassandra Blvd | 10 | 7.748 | 2.252 | 10 | 39.331 | 0.057 |
| q8 | 128258 | detached_houseplex | RM | 131 Fenside Dr | 10 | 7.748 | 2.252 | 10 | 35.677 | 0.063 |
| q8 | 370720 | detached_houseplex | RM | 3 Combermere Dr | 10 | 7.748 | 2.252 | 10 | 24.337 | 0.093 |
| q8 | 370721 | detached_houseplex | RM | 270 Cassandra Blvd | 12 | 10.26 | 1.74 | 12 | 27.914 | 0.062 |
| q8 | 373411 | detached_houseplex | RM | 1 Ness Dr | 10 | 7.748 | 2.252 | 10 | 26.094 | 0.086 |
The Roywood lots are as built (RR-1370 item 1). The q8 lots are the five predicted (predictions.md); their decision was left until after the dev run (RR-1370 item 3) and is the orchestrator's to put; this card writes no reading for them.

## M2 data part (m2-counts.out, sha256 62e20b4bafedc11c, same read)
| Type | q1b | q2 | q3 | q4 | q8 |
|---|---|---|---|---|---|
| detached_house | 0 | 0 | 0 | 0 | 0 |
| detached_houseplex | 0 | 0 | 0 | 0 | 5 |
| house_with_secondary_suite | 0 | 0 | 0 | 0 | 0 |
q1b: no storey dropped and the peak differs from the height limit. q2: an open height limit with a storey cap. q3: the wall above the peak. q4: the peak above the height limit. q8: an open pitch with (peak - wall) / span below 0.1. All three types are 0 on q1b, q3 and q4 over every lot, the 1,368 moved houseplex lots included.

## M2 drawing part (acceptance #8): not run on this card
The compare tool of ADOPT.COMPARE (scripts/analysis/report-compare.mjs, owner card task-559) was not run in this card's range, so no ADOPT.COMPARE evidence current to the page-table sha ac6d60cf0ac2 exists for the 1,368 lots: the drawing part of acceptance #8 is open and task-559 owns it. The tool draws fixture pages, not dev rows (PLAN-571-v2 section 8). PENDING the operator (plan section 8): whether the data part above with a fixture-page run meets acceptance #8 (the default); a no means a tool card that draws dev rows, named by id as its owner.

## Other d1 lines
q18 (cost menu scenario keys | running cost rows) 0|0; expected freshness by lot: current on all 1,921.
