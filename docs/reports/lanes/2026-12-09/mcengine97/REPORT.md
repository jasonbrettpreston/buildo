# REPORT: lane mcengine97, task-97 (MB-42, MF-129; joined task-98), 2026-12-08 to 2026-12-09

Status line (Spec 137 rule 3): mcengine97 lane · 6c.6 INC-6c owner inputs and one-lot re-evaluation · BUILT.

## What landed
- b23849dd4 commit A: prereg-MF-129-1.json and the MF-129 panel record. 6dd806cd0 commit B: prereg-MB-42-1.json (round 261) alone with the card.
- 0397d6e7b build commit C: migration 342 parcel_owner_inputs (written, not applied); the record read of the owner entries and the active lot area (read-stored.ts); the one-lot run hands them to the core and fails closed on a nonzero census count (report-compute.ts); renovation rows from the catalogue (reno_fsi_room_m2 reads l2(fsi) x lot_area_m2; the fact env_fsi_cap_m2 removed); generated files with their --check; the MB42-RECAP capture (task-97's patch and task-188's 46,104 rows, Sonnet-Rule-R533A); the P7 named re-pin (Sonnet-Rule-R97G); loop round 94 (no scorer move, 1194 cases).
- 05d5e8dfb merge of board f9228b21b (the queue row naming migration 342, Sonnet-Rule-R97G2).
- 282a58d58 commit E: the Rule 13 scorecard refresh of 29 step reports, row 1 324 -> 325 (Sonnet-Rule-R97G3).
- 15af5a2b7 round 1 fix G: the census close throws with no counts, the owner word sets and the lot area guard at the read.
- dfea56381 J6 fix: the parcelOwnerInputs blocks of schema.ts and relations.ts verbatim from the J6 introspect (Sonnet-Rule-J342B).
- Records commits: 2c24a21bf, ec75a5e54, 2f4c18cb3, de0a422dd, 756117e75, 46b70f48f, d7f35db0f, 352fa9873, 284ab734b, f5af9f59b, 9188604d6, c9dae5f52, d6f5c7e9a.

## Tests
- Red: the commit C attempt refused at typecheck (red.out); the round 1 fix red attempt refused, 4 failed of 18 (lane scratch red-R1.out).
- Green: commit C and G through the real hooks; every later code commit through the real hooks.
- T3 (src/tests/db/parcel-owner-inputs.db.test.ts): 6 passed, 0 skipped in the 342 rehearsal 3 at pin dfea56381 (~/Buildo-scratch/dbjobs/MB42-342/REHEARSAL.pass).

## Capture, rehearsal and station
- MB42-RECAP PASS (test stack): 851,003 rows, 443 a lot; census computed 11526, permitted 11502, not_permitted 24, not_buildable 38, not_evaluated 6; golden 25 150/150; storage 1,814.05 MiB, reported under RR-0843.
- 342 rehearsal 3 PASS at dfea56381: hooks_rc 0, restore PASS, T3 6/0, schema_block and relations_block equal.
- STATION PASS on the last work commit dfea56381 (STATION.pass); every later commit is records only.

## Review
- Round 1 (four parts at --max 170000 under RR-1021): 15 findings; grounder Sonnet-Rule-O97: 8 CONFIRMED, 7 REJECTED; 3 fixed in 15af5a2b7, 5 piled.
- Round 2, re-made at HEAD after dfea56381 (four parts at --max 180000 under RR-1029; part 4 run twice, Sonnet-Rule-L97V): 16 findings; grounder Sonnet-Rule-O97R2B: 11 CONFIRMED (1 MED, 10 LOW or NIT), 5 REJECTED; MED p4#1 ruling:RR-0385, 10 piled (TRIAGE.md).

## Left for others
- task-163: migration 342 on dev on the operator's typed line, after the fold (RR-1024); no push before that run is recorded.
- The fold (the scheduled tool); the MB-42 and MF-129 queue status lines (the board, after the fold); piled findings (TRIAGE.md).

STATUS: ready
