---
id: TASK-529
title: >-
  MB94-343 rehearsal: migration 343 (the 16 scenario cost lines of task-79)
  rehearsed on the test stack (database card 1 of 2)
status: LATER
assignee:
  - '@orchestrator'
created_date: '2026-12-08T19:16:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - COST
dependencies:
  - TASK-79
priority: high
type: db-rehearsal
ordinal: 4010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: migration 343 (the 16 scenario cost line rows of task-79: 6 garden-suite, 6 renovation, 4 other roof form) proven on the test stack before any dev run. Rehearsal card of the pair the task-79 plan asks for (PLAN-79-v5 section 8, O1; operator RR-0946 launched task-79; RR-0477 the database step is its own card; every database job is rehearsed on the test stack before the typed GO).

Job folder: ~/Buildo-scratch/dbjobs/MB94-343 (RUN.md and the blocks in the form of ~/Buildo-scratch/dbjobs/MB118-339). Target: the test stack only (127.0.0.1:55322).

Steps, in order; each is ticked in the notes with its evidence path when done:
1. After task-79 folds, a database lane writes the job files only, touching no database: the blocks c1 to c4, r-release and r-restore from the common form, the pinned BLOCKS.sha256, RUN.md. The pin is a commit that holds migration 343 and the C3 code of task-79.
2. A separate Sonnet seat reads the pinned blocks for re-run safety (IDEMPOTENCY-LENS.md in the job folder) BEFORE the rehearsal; CRITICAL or HIGH is fixed and re-pinned.
3. The orchestrator rehearses on the test stack: migrate.js --only=343; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:%' returns exactly the 21 ids of the plan section 6 (the five existing and the 16 new), compared as a list; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:renovation_basement_new/%' returns no row; then compute_parcel_cost_estimates runs on the test stack on the C3 code after 343 and does not halt; the real hooks on the result; then the rollback (the DOWN deletes the 16 ids) with the fingerprint equal to c1. Evidence: rehearse.out and REHEARSAL.pass in the job folder.

Not in scope: dev (the db-go card); production; the cost-capture cards (RR-0943); the laneway lines (MB-107).
<!-- SECTION:DESCRIPTION:END -->
