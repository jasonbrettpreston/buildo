# REPORT: lane mcphone549, task-549 (MF-136, the Tracked Lots phone page to its approved mock, light path)
Status (Spec 137 rule 3): task-549 BUILT, lane mcphone549: one records commit and one work commit landed through the real hooks; output review round 1 in the single form ruled and closed; AC#5 (the operator's look) open

## Commits (branch wf2/mcphone549, launch base 37ca9efa2)
- 89c51428d records commit: prereg-MF-136-1.json (round 275; rules FE-31; every CoA total copied by the lane tool from prereg-MF-135-1.json, a compare of every expected_* key printed 0 differences), docs/reports/panels/MF-136.json (plan: "Path: light, no plan review (Spec 137 7.1)"), the task note with RR-1090, RR-1101 and RR-1104 verbatim, the G1 context file.
- a20445bed work commit: the class pins of trackedScreens.golden.test.ts edited first (box, list, text column, nearby, pill re-pinned; two new pins for the top bar, title, Manage, column, meta line and the Manage rows); TRACKED_LOTS_LAYOUT set to the card values (top, title, manage, column, meta, boxList, box, boxText, boxNearby, boxPillAfter, pill, row, rowStatic, rowText, nearby); the eight fixtures and the phone goldens rewritten by tracked-golden-capture.ts --write then emit-mobile-surfaces.mjs --write, both --check exit 0; docs/reports/red-evidence/MF-136/red-green.txt.
- Red and green in the task-525 precedent's form (the commit hook runs no phone test): the phone runner from mobile/ on the one test file; red 3 failed, 14 passed on the old layout; green 17 passed.

## Output review round 1 (single form)
- Inputs a5e89cf5a: in-out-single.txt (22,753 characters) and TASK, after STATION PASS on a20445bed (run 2; run 1 failed with every test passed on two test-runner worker RPC timeouts).
- GROUNDER.md (Sonnet-Reviewer-549-Out), saved unedited in 7baec1af6: review#1 LOW, review#2 NIT confirmed; 0 dropped.
- review#1 piled, a visible side effect the card did not name, for the operator's look: the Manage key also styles the notice's Dismiss button, which is now 3 px wider (12 px sides, -12 px right instead of 10.5 px).
- review#2 piled: the red run shows the first failing expect per test only; the later pins assert exact strings and pass green.
- STATION.pass of a20445bed and TRIAGE.md in c030543c9.

## Left as they are
- Keys not on the card's list: remove, notice, emptyHead, primary and the keys after primaryText. row is converted as the card says but TrackedBinding.tsx draws rowStatic and box, not row.
- The queue row MF-136 is the orchestrator's to update (RR-0690 decision 4).
- AC#5: the operator's look at normal text size on his phone.

STATUS: ready
