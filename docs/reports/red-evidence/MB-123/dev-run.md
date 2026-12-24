# MB-123 dev run (task-571): the one recompute of the 1,921 stored lots, on the operator's typed GO

Dev (127.0.0.1:54322), 2026-12-24 11:26:41 to 12:37:26, the GO line of MB123-GO/RUN.md typed by the operator in his own terminal (RR-1367). This record is written from the run's own files in ~/Buildo-scratch/dbjobs/MB123-GO/dev/ (job.log, PASS.txt, DATA-CHECK.txt, q7/, c3-*.out), read after the run; the lane made no dev connection. Pre-registration: predictions.md (commit 0 6417f7687, commit 0b 935904146); rehearsal: rehearsal.md.

## Blocks (dev/job.log)
| Block | Time | Result |
|---|---|---|
| c1 | 11:26:41 to 11:27:37 | past the rehearsal gate (c1 refuses without REHEARSAL.pass and the data check PASS; it did not refuse); PUSHED and INPUTS PASS ("origin ac9cc36b1 contains the pin; the 57 load-set blobs equal"); fingerprint 228fcf9d = START_FP; population 1,921; preflight read PASS (gate RUN; affected-lots 0; L2_COUNTS equal; INPUTS_FP efefdfcf; owner inputs 0; q18 0|0); V1 PASS; schema_migrations 327|350; upstream gate RUN (upstream_activity_since_last_run); then locks, the whole-table copy (804,899 rows), dc-before (1,948 lines), the restore file verified |
| c2 | 11:27:37 to 12:36:10 | the step started once at 11:28:03, detached; polls every 10 min (rows 804,899, 816,899, 828,899, 840,899; free disk 73 to 71 GiB); one completed run (1|completed|1921); 851,003 rows; VACUUM FULL (lock_timeout 60 s): 2,283,364,352 bytes total before, 1,164,173,312 after |
| c3 | 12:36:11 to 12:36:53 | PASS: 851,003 rows, 443 a lot, the 24 new keys exact, END_FP, one sha set, one run 1921|46104|804899, census, golden 25, lot 173273, audit, V2, V3, affected-lots, storage |
| c4 | 12:36:54 | PASS.txt (recompute verified; DATA CHECK PENDING), C4-DONE; dblock released; SUITE.lock kept to d1 |
| d1 | 12:36:54 to 12:37:26 | DATA-CHECK.txt VERDICT PASS; SUITE.lock released |
The step took 68 min (rehearsal: 73.6 min); GO to d1, 71 min (predicted 80 to 85).

## c3 against the predictions (dev/PASS.txt)
| Prediction (predictions.md) | Dev | |
|---|---|---|
| 851,003 rows, 443 a lot, per type 70/72/79/72/78/72; 46,104 new rows (24 a lot) | 851,003, 443, the keys dir per type as predicted; added 46,104, unexpected keys 0, missing 0 | equal |
| every old row's content_sha moves | 804,899 of 804,899 | equal |
| value|status moved 4,116|4,116 on the three pitched fields only; computed values moved 0 | 4,116|4,116; V3: three pitched fields 4,116, other fields 0; computed values moved 0; flags moved on 2,744 of them | equal |
| fingerprint 228fcf9d -> eafde500 | 228fcf9d2344 -> eafde5006bd4 | equal |
| one sha set 8a27a113 / 01ddcbb8 / b11a9d1a / 07bc0ba7 | 8a27a113 / 01ddcbb8 / b11a9d1a / 07bc0ba7 on all 851,003 rows (the scenarios table carries three sha columns; the building_types sha is on report records, DC8: 0 records) | equal |
| one run 1921|46104|804899 | run 4460: 1921|46104|804899|completed, exactly one | equal |
| census: computed 11,526 | computed 11,526, permitted 11,502, not_permitted 24, not_buildable 38, not_evaluated 6 | equal |
| golden 25; lot 173273 (5.236 / 16.01136 / 2) | 150/150 cells; main_wall_height_fit_m 5.236, rear_yard_fit_m 16.01136, wall_storeys_fit 2 | equal |
| audit asserted 0; expected 430 and 2 | asserted 0; addon_fitted_storeys_above_max 430; warn rows recorded (fitted storeys above three 26, 16, 24; pitched roof pitch above one 17) | equal |
| V1 at c1: dev start = MB-122 run 1 less the 46,104 new keys | V1 PASS | equal |
| V2: c3 q7 = MB-122 run 2 key for key | keys added 0, removed 0, changed 0 | equal |
| affected-lots after q1b..q4 0; houseplex q8 5 | detached_house 0|0|0|0|0; detached_houseplex 0|0|0|0|5; house_with_secondary_suite 0|0|0|0|0 | equal |
| storage about 1,809 to 1,813 MiB, over the line, passes | 1,810.11 MiB (see below) | equal |
| no migration | none applied; schema_migrations as c1 found it, 327|350 | equal |

## Storage
The log line, as c3 wrote it: "storage MiB scenarios|population|street index|Layer 2: 1110.50|0.27|3.49|699.34; sum 1810.11 MiB: OVER-LINE (above 1650) (STORAGE_OVER=report)".
What it means: the scenarios table (1,110.50 MiB), its population table (0.27) and Layer 2 (699.34) together take 1,810.11 MiB on dev (c3 adds those three; the street index, 3.49 MiB, is printed apart and is not in the sum: with it the total is 1,813.60), above the 1,650 MiB planning line the jobs report against (L2_LINE 1650 in the job's pins). With STORAGE_OVER=report the job reports the figure and passes; it does not stop. The rule that owns it is the operator's storage ruling for this job, RR-1327 item 3 ("1 yes 2 yes 3 yes"), which keeps the RR-0861 handling (reported as over the line and passed); acceptance line #4 checks only that the figure is reported against the line and passes under that ruling. Nothing was changed for it. The figure sits inside the pre-registered 1,809 to 1,813 MiB; the test stack measured 1,870.76 by the same three-part sum, where the scenarios table read 1,172.44 MiB after its VACUUM FULL against 1,110.50 here (the cause of that gap was not read).

## Departures from the test stack (plan G8)
- schema_migrations: dev 327|350, test stack 326|347. Dev's 348 (348_house_details_lot_ratio.sql) adds one logic_variables key, house_details_footprint_lot_ratio_max, and rewrites two descriptions; logic_variables is a table the step reads, but the 37 settings the step reads are equal on both targets (SETTINGS b11a9d1a; G8 q8 SAME; c1 checked all 37 present and equal on dev), so no step input moves. 349 adds a column on user_tracked_lots and 350 inserts four placements rows; neither table is in the step's 57-file load set.
- resolved_at on bylaw_resolution_lots, _texts and _units differs between the targets: a column the step does not read (grounder ruling D3); recorded, not blocking.
- Storage: 1,810.11 MiB on dev, 1,870.76 on the test stack (above).

## Restore
Not used: c3 passed. After C4-DONE the undo is dev/run/undo.sql by hand, operator only (RUN.md); the c1 copy dev/pre-mb123-table.copy and the restore file are kept until the fold.

## The GO window
The operator typed the GO line himself while present. The job held SUITE.lock from c1 to the end of d1 (log: c4 "SUITE.lock kept until d1"; 12:37:26 "SUITE.lock released"), so no station run or close could take it in the window.
