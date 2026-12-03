# REPORT: lane mcreport497, task-497 (MF-113), 2026-12-03

What was built: the From above (Footprint, Depth, Width, Front, Sides, Rear) and From the side (Storeys, Storeys below the main walls, Height, Walls) faces of Options 1 and 2, on web and phone. Option 2 reads the stored fitted house (footprint_fit_m2, depth_fit_m, front_rear_wall_width_m, front_setback_used_m, rear_yard_fit_m, storeys_fit, wall_storeys_fit, height_fit_m, main_wall_height_fit_m), every length in len_ft_m_paren; Option 1 and the face Sides read Not yet available. The record gains front_rear_wall_width_m (18 to 19).

Commits (wf2/mcreport497): de368d48a commit 0 (prereg-MF-113-1, round 236, totals copied by script from prereg-MB-115-2); 6529a1d73 commit 1 (the work, generators, goldens); 2d312e074 size-stop note; ba3dbe86f review inputs (two parts at --max 80000, plan section 7, RR-0690 decision 5); 24dc27664 lens outputs and FINDINGS.md; then the records commit (GROUNDER.md, TRIAGE.md, this report) and the closing commit.

Tests, red then green: T3b, T5b, T6 (a, d), T6b, T6c and T7 red in red.out (14 failed), green in commit 1 (related run 23 files, 605 tests). T8 phone by hand: red-phone.out, green-phone.out (84 suites, 1,348 tests). T9: red-t9.out (C-2b 97 vs 94, C-8 186 vs 181), new pin { 97, 186 } green in commit 1. Two phone index pins moved by 22 with a dated comment (the 22 face parts precede the tiles).

Station: 2d312e074 was marked failed on two test-runner worker timeouts with every test passing (0 failed of 29,484); the one re-run passed: ~/Buildo-scratch/push-station/pass/2d312e074fd2db6c6610128781ab4d9e8b10c6d0.pass. The later commits are records only.

Size: review diff 83,986 against the 80,000 stop (the landing sample 34,671 against an estimate of about 24,800); reviewed in two parts (27,766 and 57,891).

Output review round 1: code-review p1 and p2, both VERDICT: PASS on code correctness. 8 findings; grounder Birch-Rule-M6: 7 CONFIRMED (4 LOW, 3 NIT), 1 REJECTED (p2#4), Fix needed: none. TRIAGE.md carries the seven as pile for a later report card to take or leave; no card was created.

Current-checks before handover: emit-mobile-surfaces, generate-surface-registry, rule-lists page, seed-report-v2, report-schema, report-fields, report-page-capture and report-capture --check: all current.

Open for the operator (plan section 13, NOT decided; built on the recommended yes as default until answered): Q1 the fourth From the side row Storeys below the main walls; Q2 Option 1 face Front and Width stay Not yet available until task-495; Q3 a bound fitted value with no stored value shows the dash until the dev re-run; Q4 the Option 4 to 7 landing sample trees show both faces as illustrative fills.

Not done here: no push, no fold (the orchestrator folds by merge commit, commit 0 first per RR-0513 C).
