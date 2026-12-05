# REPORT mcengine508 (task-508), the close, 2026-12-05

Lane mcengine508, task-508 (MB-118, MF-118), branch wf2/mcengine508, worktree ~/Buildo-wt-mcengine508. Sessions 1 to 12. The lane session reports are kept in the lane folder outside the repo (~/Buildo-scratch/lanes-20261204/mcengine508/, s2 to s12).

## What landed
- Prereg 1 ed18c3ea3 and prereg 2 78bd0b30c (MB-118); the golden and witness capture records row 9617ed84d (RR-0791).
- Build commit D 7cdc9f5e9: the houseplex unit floor on gfa_max_m2 (800.50(181)) behind formula:unit_count:increment_3; the stored minimum houseplex_min_units = 2 with migration 339 (written; applied only on the test stack for the capture in DB job MB118-RECAP and undone; dev waits for the operator typed GO, task-143); seed row, descriptor and grandfather entries, catalogue setting; Spec 78 and Spec 131 LC-65 notes; the named re-pins; the regenerated report files; the four capture files (golden 25 = key, 150 of 150 cells).
- The P7 named re-pin 8bc532fef and the 29 scorecard refresh 354274f68 (D-91). Station PASS on 354274f68.
- Board merge 80ef23f5a of the named board commit b0338f0d2 (RR-0806, RR-0807; Spec 137 section 7.4), message re-made by the operator.

## Review round 1 (on record; its files are outside this folder)
- Inputs ba61298cf, outputs and FINDINGS 74d1c0e6f: 15 findings. Grounder Marten-Rule-O508: 9 REJECTED, 6 CONFIRMED, all LOW or NIT.
- p2#2 fixed by 4dc3ee369 (the Spec 133 size in the card note corrected to 139,949 bytes; docs only). p3#2, p3#3, p3#5, p3#6 and p4#5 piled with their reasons.
- The round 1 grounder and triage files: ~/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/GROUNDER.md and s9/aside/TRIAGE.md (named in the Final Summary's Review round 1 line, commit d6b8e1b95). TRIAGE.md here records round 1's outcomes as prose.
- Two points that ruling asked the report to state: MB118-E0 and MB118-E1 are defined only in the catalogue seed line scripts/seeds/bylaw/layer3-catalogue.json:239 (the increment-3 revision of gfa_max_m2, its example_ids); they label the planted 0-unit and 1-unit fixtures of case (e) in src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts and are not worked-example ids. The clause move on other types (round 1 p4#1) is plan-specified (plan section 2.1, "The clause move on other types"; case (h); GROUNDER-PLAN.md:48).

## Station on the merge commit 80ef23f5a
- The first run failed one suite test this card does not touch: src/tests/backlog/backlog-lane.logic.test.ts, the fixture copy at :57, ENOENT on the temp board folder (STATION-1.fail, every other step rc 0).
- One re-run with nothing changed PASSED, every step rc 0 (STATION.pass, commit 477e529c9).
- The round 2 grounder Wren-Rule-O508b ruled this acceptable under lane practice 4, on the mcfix513 precedent, and noted it as the second sighting of the same temp-copy ENOENT in one day: a line for the open card task-509, not a finding of this card. The commits after 80ef23f5a are records only.

## Review round 2 (the files in this folder)
- The merge brought non-test paths into the range, so round 2 ran over the whole merged range (the tool has no narrowed round): context-r11.md, inputs b0be2b2a6 (75 files, 278,799 characters, four parts), outputs and FINDINGS da32f1782: 13 findings (1 MED, 7 LOW, 5 NIT).
- Grounder Wren-Rule-O508b (GROUNDER.md, saved unchanged through rule-lists.mjs save-report): 6 REJECTED (p1#1 MED, p1#2, p1#3, p2#1, p4#3, p4#4), 7 CONFIRMED, every one LOW or NIT (LOW p3#1, p3#2, p4#1; NIT p3#3, p4#2, p4#5, p4#6), all piled (TRIAGE.md). No code, seed, test or generated-file change.
- The outcomes pre-check (check-lane-close.mjs --outcomes on this folder): checked 7 ids, rc 0.

## The close
- The ten Definition of Done items are checked; the card has no acceptance checkboxes, so each acceptance line is listed with its evidence in a dated card note.
- References: the repo copies of REPORT.md, GROUNDER.md and TRIAGE.md.
- Final Summary: what landed, the Review round 1 line (commit d6b8e1b95) and the Review round 2 line. No MED or higher outcome lines. Status BUILT.
- The closing commit holds records only (the card, REPORT.md, GROUNDER.md, TRIAGE.md), through the real hooks; the close check runs in its commit-msg hook.
- Not done by the lane: no fold, merge or push; no DB; the four capture files and both pre-registrations untouched.
