# MB-123 rehearsal (task-571): the one recompute, rehearsed on the test stack

Test stack only (127.0.0.1:55322); nothing was written to dev and no block connected to dev. Job folder ~/Buildo-scratch/dbjobs/MB123-GO at PIN be99f371b; driver blocks/rehearse.zsh, started by blocks/start.zsh. Pre-registration: predictions.md (commit 0, 6417f7687; commit 0b, 935904146).

## Result: PASS (second attempt, 2026-12-23 23:05 to 2026-12-24 00:22)
REHEARSAL.pass (written last by the driver):
- blocks_sha256=da2cc51b64b4e7e3252387c0a4044d3b501d88d9d6642aff2f03d84f82ea57bb (= predictions.md line 7); undo digest e374fbf7 (= commit 0b)
- target=127.0.0.1:55322/postgres; hooks_rc=0; hooks_head=origin_tip=be99f371b; table_version=6d15523b...
- datacheck=PASS; restore=PASS by undo.zsh after C4-DONE; home=PASS (fingerprint fdf978e5, 851,003 rows)
- migs_teststack 326|347; migs_dev 327|350, recorded, not blocking (plan G8). Dev's three extra migrations: 348 (348_house_details_lot_ratio.sql) adds one logic_variables key, house_details_footprint_lot_ratio_max, and rewrites two logic_variables descriptions; logic_variables is a table the step reads, but the 37 settings the step reads are equal on both targets (SETTINGS b11a9d1a, G8 q8 SAME, teststack/G8-pfcmp.txt) and c1 checks all 37 present and equal, so no step input moves. 349 adds a column on user_tracked_lots and 350 inserts four placements rows; neither table is in the step's 57-file load set. The same basis goes into dev-run.md.
The rehearsal gate (rarms/night-tools/rehearsal-gate.zsh) reads it as PASS: "blocks da2cc51b64b4, rehearsed on 127.0.0.1:55322/postgres at be99f371b table_version 6d15523be87c, hooks rc 0".

## Blocks, in order (teststack/job.log)
| Block | rc | Time | Result |
|---|---|---|---|
| R0 | 2 (as required) | 1 s | c1 refused before any lock: fingerprint fdf978e5, want the dev start 228fcf9d |
| p0 SRC=dev | 0 | 46 s | the dev start loaded: 804,899 rows, fingerprint 228fcf9d; 339 and 340 at 1|1 |
| pf | 0 | 19 s | preflight read |
| c1 | 0 | 33 s | gate RUN; affected-lots 0; L2_COUNTS equal; INPUTS_FP efefdfcf; owner inputs 0; q18 0|0; V1 PASS; locks, copies, dc-before, restore file |
| c2 | 0 | 4,416 s | the step once, one completed run; 851,003 rows; VACUUM FULL |
| c3 | 0 | 27 s | all checks below PASS |
| c4 | 0 | 1 s | PASS.txt (DATA CHECK PENDING), C4-DONE |
| d1 | 0 | 14 s | DATA-CHECK.txt VERDICT PASS |
| hooks | 0 | | job tree clean after the step; step-validate --staged rc 0; gate.mjs --ci --base f4e289c13 rc 0 (hooks tree at be99f371b) |
| undo.zsh | 0 | 23 s | back to the dev start: 804,899 rows, fingerprint 228fcf9d = c1, row dump byte-equal to c1, state snapshot equal to c1, schema_migrations as at c1 |
| p0 SRC=home | 0 | 39 s | the test stack's own rows back: 851,003 rows, fingerprint fdf978e5 |
Total about 77 min (predicted 95 to 105).

## c3 against the predictions
| Prediction (predictions.md) | Measured | |
|---|---|---|
| 851,003 rows, 443 a lot, 46,104 new rows, missing 0 | 851,003, 443, 46,104 exact, every old key kept | equal |
| every old row's content_sha moves (804,899) | 804,899 of 804,899 | equal |
| value|status moved 4,116|4,116, pitched fields only | 4,116|4,116; V3 equal to q7-v3-want (12 transitions); other fields 0 | equal |
| END_FP eafde5006bd4 | eafde5006bd4 (undo's before line) | equal |
| one sha set: 8a27a113 / 01ddcbb8 / b11a9d1a / 07bc0ba7 | one set, 851,003 rows (F1 0) | equal |
| run 1921|46104|804899, exactly one | 1921|46104|804899, one | equal |
| census, golden 25, lot 173273, audit (asserted 0; expected 430 and 2) | PASS | equal |
| V2: c3 q7 = MB-122 run2/q7.tsv key for key | added 0, removed 0, changed 0 | equal |
| affected-lots after q1b..q4 0, houseplex q8 5 | 0, 5 | equal |
| storage about 1,809 to 1,813 MiB, OVER-LINE, passes | 1,870.76 MiB (1,172.44 + 0.24 + 698.08; the street index 3.66 printed apart, not in the sum), OVER-LINE, passes | category equal; the point estimate low by about 58 MiB |
| timings: rehearsal 95 to 105 min, c2 70 to 75 min | about 77 min; c2 73.6 min | inside c2; total shorter |
c3's audit also recorded warn rows (not asserted): fitted storeys above three, 26, 16, 24 and the pitched lines (job.log 2026-12-24 00:21:00).

## The data check (d1 against c1's dc-before)
- F1 0, F2 0, F3 0, F4 0 (DC9: 1,361 + 4 + 7 = 1,372 RM houseplex lots OK; no STALE ROW, no LAYER 2 GAP, no OTHER), F5 0 with the 6 predicted moves:
  - o1 detached_house height_fit_pitched_m and main_wall_height_fit_pitched_m 1,901 -> 1,903
  - o3 detached_houseplex the same two fields 332 -> 1,700
  - o4 house_with_secondary_suite the same two fields 1,897 -> 1,899
- No share drop over 5 points; records not on the tree's shas 0 of 0; q18 0|0; expected freshness current on all 1,921 lots.
- Class R (listed, RR-1370 item 2): coa_neighbours answer and projects with value on 1,921 lots on each option that binds them (o1 to o5, o7); user_input lot_area and entered_at with no rows (entry-time inputs).
- H pairs with value on 0 lots, listed with owners: 23 (renovation figures made at the pick, by design; garden suite o5 and o6, task-135 and task-78).
- DC10 (listed, not failed): area above the lot on houseplex gfa_max_m2 1,699 lots, detached_house gfa_flat_m2 1 and gfa_pitched_m2 5, house_with_secondary_suite gfa_max_m2 19; storeys outside 2 to 4 on wall_storeys_fit_pitched 2, 6 and 1. Of the three outliers predictions.md names on lot 105495, gfa_max_m2 30,807 m2 is in the houseplex list; the 130.545 m depth and the 10,269 m2 footprint are not, because they stay within that parcel's depth and lot area (the rule lists only figures above them): a wording miss in the prediction, not a data finding.
- Operator lots (the Roywood reading as built, RR-1370 item 1): 290889 (235-239 Roywood Dr) and 477106 (251-257 Roywood Dr), RT, on all three types: peak 10.5 = limit 10.5, wall 7.748, allowance 2.752.
- q8 lots (decided after the dev run, RR-1370 item 3): 105495 250 Cassandra Blvd, 128258 131 Fenside Dr, 370720 3 Combermere Dr, 370721 270 Cassandra Blvd, 373411 1 Ness Dr: peak, wall, span and ratio equal to the pre-registered list.

## The first attempt (2026-12-23 21:35 to 22:50): HOLD at the restore step
Every block passed through the data check and the hooks (c2 4,294 s; storage 1,870.17 MiB; DATA-CHECK VERDICT PASS). Then undo.zsh refused, rc 2, nothing written: "REFUSED: SUITE.lock is held (owner-mb123go-teststack ): a suite runs or waits". It took the suite under its own owner name while the driver held it. The driver's hold() loaded the test stack's own rows back (home PASS), released the lock and wrote HOLD.txt. The grounder ruled the fix (undo adopts the driver's hold under MB123_DRIVER=1, as its resume branch did; no other block had the gap), the rename of HOLD.txt (kept as teststack/HOLD.txt.20261223t225046; the first attempt's files kept in teststack/attempt1-aborted-20261223t225046/), and commit 0b for the new undo digest. Dry test d29 is red on the old line and green on the fix (dry/run-dry.out 63/63).

## The restore drill
The rehearsed restore is undo.zsh after C4-DONE: the same restore file (run/undo.sql, one transaction, the pipeline_runs delete filtered to compute_maxbld_scenarios) and the same checks as r-restore (dry test d25). r-restore was not drilled in the driver (grounder ruling D1). It was then run once by hand on the test stack, at the orchestrator's ask (2026-12-24 00:47 to 00:50; teststack/job.log; lane folder rr-drill/): p0 SRC=dev PASS (804,899 rows, 228fcf9d); c1 PASS to step c1-done; r-restore PASS ("restore check PASS: 804899 rows, fingerprint = c1, table byte-equal to c1, the job's compute runs removed, 339 and 340 at 1|1, schema_migrations unchanged"; attempt moved aside to teststack/aborted-20261224t004902; both locks released); p0 SRC=home PASS (851,003 rows, fdf978e5). A first home call passed SRC as an argument, not in the environment, and loaded the dev start once more; the kept home copy was untouched (fp fdf978e5, 851,003 rows) and the next call restored home. The drill restored a c1-done state; the state after the step ran was restored by undo.zsh in the rehearsal with the same restore file and checks (dry test d25). REHEARSAL.pass and every pin stayed valid (blocks, undo and keys verify; the rehearsal gate reads PASS). r-release has not run live.

## Not run here
The dev run (the operator's typed GO, RUN.md) and its data check: dev-run.md and data-check-dev.md.

## Size and the kept files
Size (restated from the card, PLAN-571-v2 section 2): records only; expected about 45,000 to 50,000 bytes of review diff, high about 70,000, stop 80,000. The review range at C1 (in-out-single.txt, 3 files) is 44,533 bytes; the dev-run records (dev-run.md, data-check-dev.md) follow.
The passing attempt's files are kept in teststack/attempt2-pass-20261224t002258/ (moved aside, nothing deleted, before the r-restore drill below); teststack/job.log holds every block line of all three runs.

## The GO sheet
RUN.md (the job folder, outside the repo) now tells the operator the test stack's storage figure, about 1,871 MiB (1,870.17 and 1,870.76 in the two attempts), and that dev's figure is measured by c3 and passes over the line whatever it is (RR-1327 item 3); it states that r-restore has run live once only, by hand on the test stack from c1-done, and never on dev; and it tells the operator to close the GO terminal after d1, since the GO line leaves JOB_TARGET=dev and GO exported (output review round 1, review#1, review#2 and the review#8 note).
