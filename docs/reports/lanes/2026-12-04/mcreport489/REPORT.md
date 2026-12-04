# REPORT: lane mcreport489, task-489 (MF-106), session 1

## What landed (branch wf2/mcreport489, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport489; no push, no fold)
- f217a2032 commit 0: prereg-MF-106-2.json (round 239, claimed ~/Buildo-scratch/ids/round-239), totals copied from prereg-MF-106-1.json, alone with the card.
- 120790a34 commit 1 (the heart): favouriteBodyFromForm appended to src/app/api/parcels/tracked/types.ts (only '' becomes null; missing or non-string refused by the strict schema); ReportHeart comment rewritten in place (ReportPage.tsx:10-13); report-favourite.logic.test.ts (b2) and (e); MF-106 panel note. Red: red1.out (pre-commit typecheck TS2305, helper not exported). Green: green1.out (21 files, 511 tests).
- 750cf1389 commit 2 (the eight rows): seed per-column loop; report-page.json F9 to F16 (F13 text rule, F15 on_policy_road yes_no, F16 pending available); page-text eight labels; read-stored.ts PARCEL_SQL three CASE reads (centreline version, frontage_m, zoning_base_source_id), exception_number::text, bare in_sixplex_area, zoning_holding, on_policy_road; PARCEL_SELECTED +7; S-001 whitelist +7 with census mirror; factories +7 null columns; generators run (decl, presentation, reference schema and sample, src SQL ledger, consumer registry, target-files, 72 report goldens, page goldens, props views, landing sample); props member from reportProps(view) (s5/props.ts, --check on the parent first: changed 0). Red: red2.out (6 files, 16 tests failed). Green: green2.out (34 files, 1814 tests).
- cbe7eb2f0 commit 3: output review round 1 records (out-code-review-p1/p2 with inputs, TASK, FINDINGS.md 10 ids, context-r3.md).
- 9149b5635 commit 4 (fix): the station on cbe7eb2f0 failed report-binding.logic.test.ts MF-10 retired-source word scan (and the mcfront-proof canary b control that runs it) on one word in the commit 2 seed comment; comment reworded, seed --check current, no generated file moved.

## Review
- Diff 83,103 characters (under the 160,000 stop), two parts at --max 80,000. Grounder Linden-Rule-K6: 8 REJECTED, 2 CONFIRMED (p2#6 LOW, p2#8 NIT, wontfix in TRIAGE.md); no CRITICAL, HIGH or MED; outcomes check: checked 2 ids, rc 0.
- NOTE: the round-1 review files were made on the range ending cbe7eb2f0; fix commit 9149b5635 (a non-test comment in seed-report-v2.mjs) landed after them, before the lane saw GROUNDER.md. By the brief's round rule a non-test fix needs the whole-range round 2 under the same names; the close check may refuse the round-1 chunks against the current range.

## Deviations, flagged for the orchestrator
1. Files line: check-task-files refused commit 2 for four generated Spec consumer blocks moved by target-files (docs/specs/01-pipeline/62, 65, 67, 78); the lane appended exactly those four paths to the Description Files line by backlog task edit --description, with a dated note (plan section 6, trap 2).
2. The plan section 5 phone test run was not started by the lane (standing rule 18); the station's mobile-tests step passed (rc 0) on 9149b5635 (station-2.out).
3. Station-2 on 9149b5635: every step rc 0 but STATION FAIL "worktree changed during the run" (the grounder's GROUNDER.md and the lane's TRIAGE.md and context-r4.md were written into the worktree during the run).
4. Station-3 on 709b8cfb4 (records commit, GROUNDER.md and TRIAGE.md): every step rc 0 except the suite rc 1 with 0 failed tests (1283 files passed, 29521 tests passed) and 3 unhandled test-runner worker errors (Timeout calling onTaskUpdate) attributed to src/tests/backlog/backlog-lane.logic.test.ts (not a file this task touches); fail file ~/Buildo-scratch/push-station/fail/709b8cfb474c44a945b8c70e003148e7d806ac34.fail. Station-2 on 9149b5635 (the last code commit) had suite rc 0, mobile-tests rc 0, and failed only on "worktree changed during the run".

## Records
- Lane report dir in the repo: docs/reports/lanes/2026-12-04/mcreport489/ (TASK, in-/out-code-review-p1/p2, FINDINGS.md, GROUNDER.md, TRIAGE.md, REPORT.md).
- Review round 1: 0 folded, 0 task, 0 ruling, 2 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-04/mcreport489/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcreport489/TRIAGE.md

## Session 1, continued: round 2 and close
- The first close attempt was refused (round 1 bound at 750cf1389; fix 9149b5635 touched seed-report-v2.mjs after it; round line wording). The card went back to RUNNING.
- Round 2 at HEAD 709b8cfb4 under the same names, records f279b8dfd: 7 findings. Grounder Maple-Rule-P2: 5 REJECTED, 2 CONFIRMED LOW (p2#1, p2#3) wontfix; outcomes check: checked 2 ids.
- 8afb74427: the round 1 line in the Final Summary, round 1 files kept in scratch grounder-r1/ (byte copies of 709b8cfb4). 46b572982: round 2 GROUNDER.md (byte copy, sha256 896592d07558), TRIAGE.md, REPORT.md.
- Station on 46b572982: STATION PASS, ~/Buildo-scratch/push-station/pass/46b5729829be602009576e52ef2da664a99e4102.pass (all steps rc 0, mobile-tests included).
- Review round 2: 0 fixed, 0 task, 0 ruling, 2 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-04/mcreport489/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcreport489/TRIAGE.md
