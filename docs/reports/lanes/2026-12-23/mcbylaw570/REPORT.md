# Lane mcbylaw570: task-570 (MB-122 with MF-160), reading (b) of RR-1340

## What landed
- 2213b5e5e prereg-MB-122-1.json (round 303), decision-371 (RR-1340); 03badce6b prereg-MF-160-1.json (round 302) and the MF-160 panel record.
- b398cfabd the result table: reading (b) run in memory on all 75 answer-key cases and every edge input (fitted-pitched.json b_table and b_edges), the MB-122 panel record, affected-lots.sql and the run 1 test-stack counts.
- 580595f8f the regenerated system map (alone; docs-only).
- 8b7047cdd prereg-MB-122-2.json (round 313): the oracle-door entries for the re-pinned line of the switchboard confidence test, directly below the build (the loop gate joins the build round to the prereg its parent adds).
- 0fe0227f4 the build: roof_allowance_pitched_m and main_wall_height_fit_pitched_m gain the branch where the pitched-run main wall cell is not a number; the reading row reading:pitched_peak_at_overall_height_limit (index 218); the two pitched own texts and audit whys; Spec 69a M-521 and two dated-note rows (M-499, M-461); Spec 78 P5 note; Spec 133 regenerated, cap 142,000; table_version outputs; declaration and goldens; the tests P8 (T1 to T11, T17), T18 and the re-pins T3, T4, T7, T12 to T15; the loop round record round-96; red-run.txt.
- 960b4380c the test-stack counts before and after (teststack-counts.md) and the two panel output strings.
- 56f97c948 the conflicts CLI candidate list gains M-521 (test-only re-pin; the station's one failure on 960b4380c).
- Station: STATION PASS on 56f97c948.

## Where the build differs from PLAN-570-v3 (each ruled by a grounder, recorded in card notes)
1. The loop round record lands in the build commit, not in a separate last commit C4 (the loop gate refuses a code commit without a record; precedent ae587ec1e). C4 is dropped.
2. A second prereg (prereg-MB-122-2.json) lands directly below the build, and the Files line of the lane's card copy gains it (Sonnet-Grounder-C2-570; orchestrator answer; precedent ae587ec1e).
3. The system map lands alone (its drift lock).
4. The M-521 row's conflict paragraph uses the bold marker and one verdict per id (arm K named it); the build message names rules in words (arm C).
5. Three P8 tests were corrected before review (the T1 plant asserts the bound's refusal; the E4 plant marks every row that reads main_wall_height_m optional; the once-each count reads the bold id).
6. The conflicts test re-pin (Sonnet-Grounder-C3-570), its path added to the Files line.

## Test stack (MB122-RECAP, PASS 2026-12-23 15:00:09, start state restored)
4,116 rows of 1,372 lots move on the three pitched rows only (detached_houseplex RM 1,366 and RT 2; detached_house RT 2; house_with_secondary_suite RT 2); q1b, q2, q3, q4 = 0 for the three types; q8 0 to 5 (plan D3: a count and a stated note); no computed value moved; the second run writes zero. Details in docs/reports/red-evidence/MB-122/teststack-counts.md.

## Not proven here
- The dev database is not touched: the recompute of the stored lots is task-571 on the operator's typed GO.
- The step's committed standalone golden post is not re-captured (its compare lists the migration count and the table content hash; plan C3 carries only the counts).
- Operator item P1: the two RT lots of the detached house and of the house with a secondary suite move with the houseplex (default built; a no reverts by one data edit under RR-1329).

## Close (2026-12-23)
- Station: FAIL 960b4380c (the conflicts CLI candidate list; fixed by the test re-pin 56f97c948, grounder Sonnet-Grounder-C3-570), PASS 56f97c948.
- Output review round 1, single form (Sonnet-Reviewer-570): 12 findings CONFIRMED, then re-read on in-out-single-2.txt (GROUNDER-2.md, after the Files line declared the system map): 13 CONFIRMED (0 CRITICAL, 0 HIGH, 0 MED, 3 LOW, 10 NIT), 3 dropped; TRIAGE.md: review#6 wontfix, the rest piled; no fix after the review.
- Size: 232,331 bytes (check-lane-close --review-diff, input 2), under the 240,000 stop.
- Test stack (MB122-RECAP run 2, PASS 2026-12-23 15:00:09, start state restored): 4,116 rows of 1,372 lots move on the three pitched rows only; q1b, q2, q3, q4 = 0; q8 0 to 5 (plan D3); no computed value moved; rerun writes zero.
- Open for the operator: item P1 (the four RT lots of the two other types, 235-239 and 251-257 Roywood Dr, peak 10.5 and wall 7.748 after, not evaluated and unregulated before); task-571 (dev recompute on the typed GO).
