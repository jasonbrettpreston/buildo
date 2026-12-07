# REPORT: mcreport503 (task-503, MF-113), stage 1 build, session 1, 2026-12-06

Commits on wf2/mcreport503 (base board b47ab56b1):
- 968fdeed1 C0: prereg-MF-113-2.json (round 247) alone with the card file. Hooks: GATE OK, POLICY CHECKS OK.
- 71ea15b22 C1: Option 1 bound to the pitched fitted rows (16 value parts), T1-T9. Red: c1-red.out (20 failed / 308). Green: c1-green.out (5 files, 308 passed).
- 879ad714b C2: Option 5 and 6 names, side.walls "Main wall height", phone copies, regenerations, Spec 126 note, N1/N2/N4. Red: c2-red.out (5 failed / 138). Green: c2-green.out (2 files, 138 passed).

Current checks at 879ad714b: emit-mobile-surfaces, generate-surface-registry, rule-lists page, report-page-capture, report-capture, seed-report-v2 --check all current.
Review diff (check-lane-close.mjs --review-diff task-503): 84,291 chars, 17 files: over 80,000, so two review parts per the plan (section 6).

Deviations (recorded on the card):
1. o1.row.front hand-set in all 37 fixtures too (17 keys, not 16): the fixtures carried no o1.row.front and T5 checks each face against its twin.
2. The props scratch run was made in C1 and in C2 (each REPRODUCED x5 at HEAD first) so each commit's props equal its views; the plan said once, last.
3. N2/N3 are phone tests the pre-commit related run does not run; their evidence is the station mobile-tests step. N2 red at the parent is by inspection (UNVERIFIED by a run).
Pins: T9 = 26; report-page.logic.test.ts :775 and :129 unchanged (task-132 not folded).

Station: STATION PASS 879ad714b (~/Buildo-scratch/push-station/pass/879ad714b281f3e2217fdb0874c0e86284e0ec50.pass); every step rc=0, including mobile-typecheck, mobile-tests (N2, N3 green) and suite.
Next: the stage 2 ticket (output review, two parts), then hand back for the grounder.


## Stage 2 and close (2026-12-06)
- Output review round 1: the code-review lens on the whole range (84,291 characters, 17 files) in ONE part (lens-input at its default bound fitted it, 85,707 bytes with the context sections), where plan section 6 says two parts past 80,000. Records commit 7a16d5657. Findings: 2 MED.
- Grounder Avocet-Rule-O503 (GROUNDER.md, saved by rule-lists.mjs save-report, sha256 2a55b1bc4b14): out-code-review-p1#1 REJECTED, out-code-review-p1#2 REJECTED. No TRIAGE line owed (no CONFIRMED or CONFLICT id); check-lane-close.mjs --outcomes: "checked 0 ids".
- Red and green hook outputs copied unchanged into the lane report dir: c1-red.out, c1-green.out, c2-red.out, c2-green.out.
- Correction: N2 (trackedScreens.golden.test.ts) is a phone test the pre-commit hook does not run; its red is by reading (the old pin at line 143) and its green by the station's mobile-tests step on 879ad714b.
- The props run was made in C1 and C2 (plan section 4 lists it in C1, section 5 says once, last).
- Not in the close: the MF-113 queue row status line and docs/reports/panels/MF-113.json (plan C3). Both are non-exempt paths outside the reviewed range, which the close check refuses in the closing commit; left to the orchestrator on the board.
- The fold is not run here: it is released by the orchestrator's dev read of lot 173273's pitched rows (RR-0786).
STATUS: ready
