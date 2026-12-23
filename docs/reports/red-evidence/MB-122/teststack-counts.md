# MB-122 test-stack counts, before and after (task-570)

Test stack only. Host line of both runs: 192.168.107.6 | postgres | ro on (client target 127.0.0.1:55322). Before = run 1, the stored state at the result-table tree (stored catalogue_sha and switchboard_sha equal the seeds of that tree). After = run 2, the recompute at the build tree 0fe0227f4, PASS 2026-12-23 15:00:09; the start state was restored after the counts (restore check PASS). Nothing was written to the dev database. The counts are those printed by affected-lots.sql (q1, q1b, q2 to q4, q8) and its q7 row dump compared by key.

## Run

- rows=851003 lots=1921 per_lot=443 new_rows=0 old_rows_sha_moved=851003 old_rows_value|status_moved=4116|4116
- stamp_rows=07bc0ba7b615 (label-only; tree 6d15523be87c)
- first_run=1921|0|851003 rerun=1921|0|0
- runs=4483:1921|0|851003|completed 4484:1921|0|0|completed
- migrations=none applied by this job; schema_migrations as c1 found it: 326|347_house_details_entry_settings.sql|07640a6671ef563967c9ebff71657ce6
- checkrows=run 1 check rows: checks_failed=0 verdict=PASS rows=8 not PASS/INFO=0
- census=census check PASS: scenarios_computed=11526 scenarios_permitted=11502 scenarios_not_permitted=24 scenarios_not_buildable=38 scenarios_not_evaluated=6; P_ne=0 H_ne=6; scenario_census INFO with the capped tallies and both truncated flags false; golden counters equal

## q1, the three pitched rows on RM and RT (R, RD and RS rows do not move)

### Before

| type | zone | field | status | reason | lots |
|---|---|---|---|---|---|
| detached_house | RM | height_fit_pitched_m | computed |  | 1361 |
| detached_house | RM | height_fit_pitched_m | not_buildable |  | 6 |
| detached_house | RM | height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RM | main_wall_height_fit_pitched_m | computed |  | 1361 |
| detached_house | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| detached_house | RM | main_wall_height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RM | roof_allowance_pitched_m | computed |  | 1361 |
| detached_house | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| detached_house | RM | roof_allowance_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RT | height_fit_pitched_m | not_evaluated | condition_unknown:unlimited_or_unregulated_in_comparison | 2 |
| detached_house | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_house | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_house | RT | main_wall_height_fit_pitched_m | unregulated |  | 2 |
| detached_house | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_house | RT | roof_allowance_pitched_m | unregulated |  | 2 |
| detached_houseplex | RM | height_fit_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RM | height_fit_pitched_m | not_evaluated | condition_unknown:unlimited_or_unregulated_in_comparison | 1366 |
| detached_houseplex | RM | main_wall_height_fit_pitched_m | not_applicable |  | 1366 |
| detached_houseplex | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RM | roof_allowance_pitched_m | not_applicable |  | 1366 |
| detached_houseplex | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RT | height_fit_pitched_m | not_evaluated | condition_unknown:unlimited_or_unregulated_in_comparison | 2 |
| detached_houseplex | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RT | main_wall_height_fit_pitched_m | unregulated |  | 2 |
| detached_houseplex | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RT | roof_allowance_pitched_m | unregulated |  | 2 |
| house_with_secondary_suite | RM | height_fit_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RT | height_fit_pitched_m | not_evaluated | condition_unknown:unlimited_or_unregulated_in_comparison | 2 |
| house_with_secondary_suite | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RT | main_wall_height_fit_pitched_m | unregulated |  | 2 |
| house_with_secondary_suite | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RT | roof_allowance_pitched_m | unregulated |  | 2 |

### After

| type | zone | field | status | reason | lots |
|---|---|---|---|---|---|
| detached_house | RM | height_fit_pitched_m | computed |  | 1361 |
| detached_house | RM | height_fit_pitched_m | not_buildable |  | 6 |
| detached_house | RM | height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RM | main_wall_height_fit_pitched_m | computed |  | 1361 |
| detached_house | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| detached_house | RM | main_wall_height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RM | roof_allowance_pitched_m | computed |  | 1361 |
| detached_house | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| detached_house | RM | roof_allowance_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| detached_house | RT | height_fit_pitched_m | computed |  | 2 |
| detached_house | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_house | RT | main_wall_height_fit_pitched_m | computed |  | 2 |
| detached_house | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_house | RT | roof_allowance_pitched_m | computed |  | 2 |
| detached_house | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RM | height_fit_pitched_m | computed |  | 1366 |
| detached_houseplex | RM | height_fit_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RM | main_wall_height_fit_pitched_m | computed |  | 1366 |
| detached_houseplex | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RM | roof_allowance_pitched_m | computed |  | 1366 |
| detached_houseplex | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| detached_houseplex | RT | height_fit_pitched_m | computed |  | 2 |
| detached_houseplex | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RT | main_wall_height_fit_pitched_m | computed |  | 2 |
| detached_houseplex | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| detached_houseplex | RT | roof_allowance_pitched_m | computed |  | 2 |
| detached_houseplex | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RM | height_fit_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | main_wall_height_fit_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | computed |  | 1358 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_buildable |  | 6 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_evaluated | no_cited_rafter_span | 3 |
| house_with_secondary_suite | RM | roof_allowance_pitched_m | not_evaluated | pitched_form_not_offered | 5 |
| house_with_secondary_suite | RT | height_fit_pitched_m | computed |  | 2 |
| house_with_secondary_suite | RT | height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RT | main_wall_height_fit_pitched_m | computed |  | 2 |
| house_with_secondary_suite | RT | main_wall_height_fit_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |
| house_with_secondary_suite | RT | roof_allowance_pitched_m | computed |  | 2 |
| house_with_secondary_suite | RT | roof_allowance_pitched_m | not_evaluated | exception_not_authored:900.5.10(122) | 1 |

## q1b, q2, q3, q4, q8 by type

- q1b..q8 run 1: detached_house:q1b=0,q2=0,q3=0,q4=0,q8=0 detached_houseplex:q1b=0,q2=0,q3=0,q4=0,q8=0 house_with_secondary_suite:q1b=0,q2=0,q3=0,q4=0,q8=0
- q1b..q8 run 2: detached_house:q1b=0,q2=0,q3=0,q4=0,q8=0 detached_houseplex:q1b=0,q2=0,q3=0,q4=0,q8=5 house_with_secondary_suite:q1b=0,q2=0,q3=0,q4=0,q8=0

q1b (peak not at the height limit where no storey is dropped), q2 (an unlimited height with a numeric storey count), q3 (wall above peak) and q4 (peak above the height limit) are 0 before and after for all three types.

q8 (pitch open, rise over half span under 0.1) is 0 before and 5 after, all detached_houseplex. Plan D3 (Plan-Grounder-H4): the flat-or-shallow threshold is a count and a stated note, no stop and no guard; reading (b) does not read the threshold of M-461 (its dated note in Spec 69a). The five lots (peak, wall, height limit, half span, rise / half span, wall storeys):

| parcel | peak | wall | height limit | half span | rise / half span | storeys |
|---|---|---|---|---|---|---|
| 105495 | 10 | 7.748 | 10 | 39.331 | 0.0573 | 3 |
| 128258 | 10 | 7.748 | 10 | 35.677 | 0.0631 | 3 |
| 370720 | 10 | 7.748 | 10 | 24.337 | 0.0925 | 3 |
| 370721 | 12 | 10.26 | 12 | 27.914 | 0.0623 | 4 |
| 373411 | 10 | 7.748 | 10 | 26.094 | 0.0863 | 3 |

## q7, every stored row compared by key (parcel, type, field)

- q7 diff: changed 4116 (three pitched 4116, other 0); added 0; removed 0; computed values moved 0
- q7 diff by field: {"height_fit_pitched_m":1372,"main_wall_height_fit_pitched_m":1372,"roof_allowance_pitched_m":1372}
- q7 diff by type|zone: {"detached_houseplex|RM":4098,"detached_houseplex|RT":6,"detached_house|RT":6,"house_with_secondary_suite|RT":6}
- q7 diff by columns moved: {"status+v9":1372,"status+v9+flags":1372,"status+v9+reason+flags":1372}

Changed: 4,116 rows = 1,372 lots x the three pitched fields; added 0, removed 0; no computed value moved; every row's catalogue_sha, switchboard_sha and content_sha move (the seeds changed).

## The four RT lots of the two other types (operator item P1)

| address | parcel | type | field | before | after |
|---|---|---|---|---|---|
| 235-239 Roywood Dr | 290889 | detached_house | height_fit_pitched_m | not_evaluated | 10.5 |
| 235-239 Roywood Dr | 290889 | detached_house | roof_allowance_pitched_m | unregulated | 2.752 |
| 235-239 Roywood Dr | 290889 | detached_house | main_wall_height_fit_pitched_m | unregulated | 7.748 |
| 235-239 Roywood Dr | 290889 | detached_house | height_max_m | 10.5 | 10.5 |
| 235-239 Roywood Dr | 290889 | house_with_secondary_suite | height_fit_pitched_m | not_evaluated | 10.5 |
| 235-239 Roywood Dr | 290889 | house_with_secondary_suite | roof_allowance_pitched_m | unregulated | 2.752 |
| 235-239 Roywood Dr | 290889 | house_with_secondary_suite | main_wall_height_fit_pitched_m | unregulated | 7.748 |
| 235-239 Roywood Dr | 290889 | house_with_secondary_suite | height_max_m | 10.5 | 10.5 |
| 251-257 Roywood Dr | 477106 | detached_house | height_fit_pitched_m | not_evaluated | 10.5 |
| 251-257 Roywood Dr | 477106 | detached_house | roof_allowance_pitched_m | unregulated | 2.752 |
| 251-257 Roywood Dr | 477106 | detached_house | main_wall_height_fit_pitched_m | unregulated | 7.748 |
| 251-257 Roywood Dr | 477106 | detached_house | height_max_m | 10.5 | 10.5 |
| 251-257 Roywood Dr | 477106 | house_with_secondary_suite | height_fit_pitched_m | not_evaluated | 10.5 |
| 251-257 Roywood Dr | 477106 | house_with_secondary_suite | roof_allowance_pitched_m | unregulated | 2.752 |
| 251-257 Roywood Dr | 477106 | house_with_secondary_suite | main_wall_height_fit_pitched_m | unregulated | 7.748 |
| 251-257 Roywood Dr | 477106 | house_with_secondary_suite | height_max_m | 10.5 | 10.5 |

## Second run writes zero

- rerun proof PASS: zero writes on parcel_maxbld_scenarios (rewritten 0, row delta 0).

## The step's golden compare

The capture's compare against the committed standalone golden post listed 2 differences: the migration count in the first stdout line (324 committed, 326 on the test stack) and the table content hash (the table changed, by design). This card does not re-capture or commit the golden post (plan section 7, C3 carries only these counts); the recompute of the stored lots and its storage line are task-571's.
