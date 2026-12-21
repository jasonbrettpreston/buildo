# REPORT mchouseapi555 (task-555, MF-143), session 1, 2026-12-21

Status line (Spec 137 rule 3): mchouseapi555 lane · task-555 McReport card: the house-details entry, server side · CLOSED at BUILT. Nothing uncommitted except the untracked mobile/node_modules link.

## Commits on wf2/mchouseapi555
- 826284bb2 C0 records: prereg-MF-143-1.json (round 283; CoA totals copied by script from prereg-MF-142-1), docs/reports/panels/MF-143.json, docs/reports/reviews/task-555/context-r5.md, the card note.
- 961275052 commit 0b: prereg-MF-143-2.json (round 285), prereg 1 without the OWED tunables row, after the gate refusal FAIL:C:not-ruled:FE-47 of the second C1 attempt (orchestrator decision 2026-12-21; route ruling Sonnet-Route-555-C1).
- 97694499c C1, the one work commit: the route, its library and types, five settings with migration 347 (written, not applied), the input contract, the CONTRACT and FORM descriptors with content and six web goldens, every generated copy, the tests, the Spec 135 row, two Spec 126 notes; red evidence c1-red.txt (106 failing in 10 files).
- b3058156e c1-green.txt (records).
- 83aa24a3c the 29 step reports refreshed after migration 347 (the first station run on b3058156e failed R-R / Rule 13, migrations count 326 -> 327; orchestrator decision 2026-12-21; plan section 4 had no such step).
- e2a2b87ed review inputs: in-out-single.txt (411,565 bytes / 410,973 characters, 71 files, under the 480,000 bound) and TASK.
- 9063cc1e7 GROUNDER.md (Sonnet-Reviewer-555, saved by save-report, byte-identical): 2 LOW and 1 NIT confirmed, 2 dropped.

## Route rulings and stops
1. Sonnet-Route-555-C1: commit 0b for the OWED rule in prereg 1.
2. The station refusal on b3058156e: the 29 step reports joined the Files line (orchestrator decision 2026-12-21, basis RR-0570).

## Measured
Migration 347 sha256 d1a1cc94511073dbfb7c8a47e5732c00953501de8b4125dc87fbff2324d4c326; MF143-347 rehearsal PASS on the test stack (the database test 7 of 7); STATION PASS on 83aa24a3c; C1 related run 10 files, 326 tests passed, 7 skipped.

## Owed (named for the queue row)
- review#1 (the two footprint bounds may both be set to 1000): piled; the planning list of task-556, the card that turns the switch on, holds it.
- review#2 (no arm fails the real statement on a later row): piled; part (g) ran 7 of 7 in the rehearsal.
- review#3 (the budget row on the regenerated step reports): piled; generator output.
- Future plans that add a migration need the step-report refresh step.

STATUS: ready
