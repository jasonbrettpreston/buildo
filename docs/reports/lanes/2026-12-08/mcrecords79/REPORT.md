# REPORT: mcrecords79 (task-79, MB-94; joined task-208)

## What landed (branch wf2/mcrecords79)
- 2c9dfe072 commit 0: prereg-MB-94-2.json (round 262, rules M-67, zero scorer moves; CoA totals copied by script from prereg-MF-128-1.json, round 259) and the panel record docs/reports/panels/MB-94.json, alone with the card.
- C2 red: a commit attempt with the tests and the card only, refused by the pre-commit related run (red.out: mergeScenarioLines unknown id scenario:detached_house_garden_suite/main_gfa_with_suite_sqm).
- 82022792e C3 green: 16 SCENARIO_COST_LINES entries in scripts/lib/parcel-cost.js (Part A Option 5 six, Part R Option 7 six, Part H the other roof form four); migrations/343_mb86_scenario_cost_lines_inc5_inc6.sql as a FILE (16 parcel_cost_lines rows, 317 form, comment-only DOWN, NOT applied); Spec 88 dated note 2026-12-08; the inventory pair (parcel-cost.js sha line only); the plan section 6 tests (green.out: 3 files, 72 tests).
- 187292f97 C4: the 29 step reports, row 1 only (323 -> 324), each by step-validate --step=<slug> --fast --write.
- 55e2afac4 size line (two review parts) and context-r2.md committed.
- ea5dec242 merge of board d7895f848 (the MB-94 queue note naming migration 343; cleared FAIL:Q:id-no-row:mig-343).
- eaff8ff0e / 67d8f4488 output review round 1 inputs and outputs (code-review lens, two parts cut by lens-input --max 80000: p1 60,437, p2 24,642 characters).
- 4a619a6cd grounder file (Sonnet-Rule-OG79); fd0bca5ea its re-issue copied byte for byte over GROUNDER.md by RR-0958 (sha256 501be907d229...).
- 4759c8823 test-only folds: out-code-review-p2#5 (H4 case), out-code-review-p2#6 (25 * NEW_ROWS.length).
- 4ab87328a STATION.pass of 4759c8823 and TRIAGE.md.
- 3192e718a merge of board head 90559fdb9 (task-519 prereg and card; no cited file).

## Station
- STATION PASS on 3192e718a: ~/Buildo-scratch/push-station/pass/3192e718abfb8e4804a4748628af45e2bb41f2fc.pass (the final tip before the close; the closing commit is records only).
- STATION PASS on 4759c8823 (the fold; STATION.pass in the lane folder) and on ea5dec242.

## Review
- Round 1: 11 findings (0 CRITICAL, 0 HIGH, 1 MED, 8 LOW, 2 NIT); grounder Sonnet-Rule-OG79: 2 CONFIRMED (LOW p2#5, NIT p2#6), 9 REJECTED (the MED p1#1 rejected: parcel-cost.js:581 coerces with ?? null). Both confirmed fixed in 4759c8823 (test-only), so no round 2 (STATION.pass form, 08_agents.md:366).
- Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcrecords79/TRIAGE.md

## Open facts (named as open, not as passes)
1. The review was cut by file order (lens-input --max 80000): p1 held 40 files, p2 only the scenario test file, so no single part saw the engine, the migration and the test together; the grounder checked the cross-file facts by reading the head.
2. Migration 343 has had no SQL lint on this host: npm run sql:lint exits 127 (sqlfluff absent; sql-lint.out). The three migration validators exit 0; the first parse and apply is the rehearsal card task-529, then the dev run task-530 on the operator's typed GO.

## Not done here (by the plan)
- No database: migration 343 is not applied; pricing-tables.db.test.ts:94 not run (UNVERIFIED; a red there is that card's finding, plan section 6).
- Open-time pricing and every page binding: task-277; the owner record behind the renovation lines: task-97; Option 6 laneway lines: MB-107; Option 8 waits (RR-0940).

STATUS: ready
