---
id: TASK-514
title: >-
  MB118-339: migration 339 (the houseplex minimum setting) as a rehearsed dev
  job, for the one typed GO with migration 338 (tracking card for the database
  job)
status: DONE
assignee:
  - '@orchestrator'
created_date: '2026-12-06T00:09:00Z'
updated_date: '2026-12-06T19:05:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
dependencies:
  - TASK-508
priority: high
ordinal: 199210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: migration 339 ready to run on the dev database beside migration 338 under the operator's one typed GO (GO-1), so code that holds task-508 can run on dev. Tracking card for the database job MB118-339 (operator, RR-0818, verbatim: "GO for the migration run as recommended": 338 and 339 stay together; a tracking card is made for the 339 job; RR-0693). Grounded by the separate grounder Tern-Rule-D3 on 2026-12-05: the migration 338 job is built, rehearsed and still valid (~/Buildo-scratch/dbjobs/MF110-338/REHEARSAL.pass); migration 339 has no dev job, no re-run safety read and no rehearsal pass.

type: job

Job folder: ~/Buildo-scratch/dbjobs/MB118-339 (RUN.md and the blocks are built there, in the form of ~/Buildo-scratch/dbjobs/MF110-338). Targets: the test stack for the rehearsal (127.0.0.1:55322); dev only on the operator's own typed token in his own terminal (RR-0709).

Steps, in order; each is ticked in the notes with its evidence path when done:
1. A database lane writes the job files only, touching no database: the generator file for 339, its snapshot and restore statements, the blocks c1 to c4, r-release and r-restore copied from the common form, the pinned BLOCKS.sha256, RUN.md. The pin is a commit on the pushed branch that holds migration 339 (the 338 pin 96f074245 does not). Content: before, the key houseplex_min_units absent and 339 unapplied; after, one row with value 2, the ledger checksum equal to the migration file's sha256, the row count one more than the copy taken first, every other row unchanged; a guarded restore that deletes the key only if its value is still 2, and the ledger row. One shared go token with the 338 job if the common form allows it, so one typed GO covers both (RR-0763).
2. A separate Claude Sonnet seat reads the pinned blocks for re-run safety: IDEMPOTENCY-LENS.md in the job folder. CRITICAL or HIGH is fixed and re-pinned before the rehearsal.
3. The orchestrator rehearses on the test stack: c1, c2, c3, the real hooks on the result (the staged step check and the gate's ci check), then r-restore with the fingerprint equal to c1. Evidence: rehearse.out and REHEARSAL.pass in the job folder. The capture inside task-511's job is not this rehearsal (Spec 137 rule 9).
4. The orchestrator hands the operator the exact typed commands for both jobs while he is present; the operator types the GO and runs 338 then 339 on dev. Evidence: the dev job logs. Card task-143 records the GO.

Not in scope: production; the dev recompute (GO-2, task-496); any change to the migration 338 job as built; any re-capture.
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-06 (M-246, prior text kept; MB-118 · McBylaws · job MB118-339; operator, verbatim: "1 y 2y 3y status update: all lanes and database and the queued tasks and whether they are optimized", his "3y" covering the seat's file). RR-0826: step 2 (the re-run safety read) was missed before the rehearsal and the dev run and done after them by the separate seat Dotterel-Seat-I339: 6 findings (5 LOW, 1 NIT), none CRITICAL or HIGH, safe to re-run. Its returned text was placed by the orchestrator byte for byte as ~/Buildo-scratch/dbjobs/MB118-339/IDEMPOTENCY-LENS.md (sha256 96ccf6845bdf60a5a332dac4551ea761349cb15b4315b0b6257637afc9424385), to be confirmed by the seat by hash.

2026-12-06: the seat Dotterel-Seat-I339 confirmed the placed IDEMPOTENCY-LENS.md by its own shasum (96ccf6845bdf..., 15,109 bytes). Steps: 1 done (job files, lane mcdb514); 2 done LATE, after steps 3 and 4 (orchestrator miss); 3 done (REHEARSAL.pass, rehearsed 2026-12-06T00:27:41Z, hooks rc 0); 4 done (dev job log closed 2026-12-05 19:28:52, operator-typed GO, RR-0818, RR-0822). RUN.md line 3 corrected.

2026-12-06 TKT-1 audit: dev job closed 2026-12-05 19:28:52 on the operator-typed GO (RR-0818, RR-0822); rehearsal REHEARSAL.pass.
<!-- SECTION:NOTES:END -->
