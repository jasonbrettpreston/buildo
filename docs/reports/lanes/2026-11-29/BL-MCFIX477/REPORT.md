# BL-MCFIX477 REPORT (task-477, stage 1)

Operator-only steps: none now. The push of the board is the operator's, through the push station.

## Commits (branch wf2/mcfix477, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix477, base e50b5b443)
- f8a207570 fix(08_agents): mobile/package-lock.json joins the review exempt list, named check npm ci in Mobile CI (rule-lists.json, rule-lists-table.logic.test.ts, task file, context-r2.md). Real hooks: GATE OK, POLICY CHECKS OK.
- 16e8c5d42 docs(08_agents): task-477 output review round 1 (lens records, FINDINGS.md, TASK, context-r3.md, task note). Real hooks: GATE OK.

## Tests (pre-commit related run, the hook is the runner)
- Red (refused commit of the test file + task file only): 2 failed | 33 passed (35). T1 at :159 "mobile/package-lock.json: expected false to be true"; T3 at :206 "expected 12 to be 13". T2 (neighbours not exempt) and T4 (Mobile CI runs npm ci in mobile/, planted defect) green as planned. File: red.out.
- Green (work commit f8a207570): 35 passed (35). File: green.out.
- Full suite: not run (station only; owed on f8a207570 or the lane tip).

## Change (as PLAN-477-v1, no departure)
- rule-lists.json: exempt gains "mobile/package-lock.json" as the last element; one $comment line "exempt mobile/package-lock.json: proved by npm ci in Mobile CI (...) (task-477, RR-0564 MORNING-DECISIONS.md:2915)"; the V2.LIST round 7 comment gains the half clause. `rule-lists.mjs validate`: ok 58 lists, 24 rows.
- Test: OWN map binds the glob to 'npm ci in Mobile CI'; exempt list +1 path; not-exempt list +5 paths (mobile/package.json, package-lock.json, package.json, mobile/x/package-lock.json, mobile/package-lock.json.bak); count 12 -> 13; header clause; new it T4.

## Current-checks (RR-0513 B): current-checks.out
- emit-mobile-surfaces.mjs --check: surfaces ok (8 surfaces, 55 goldens)
- generate-surface-registry.mjs --check: clean, no drift (180 rows)
- rule-lists.mjs page --check: current

## Output review round 1
- Diff: brief command, base e50b5b443 to HEAD f8a207570, 2 files, 20056 bytes; one input (no split needed).
- Context: docs/reports/reviews/task-477/context-r3.md sha256 276729c439ad8adfad2681f190c4e3f006924f24e1dac9c09de2ada33d5870f3 (made by backlog-brief.mjs before the round).
- docs/reports/lanes/2026-11-29/BL-MCFIX477/in-out-code-review.txt sha256 29fc08c5f64baa585acfff8fc1b3d9e39728399d006b608ffef161fb900cfc86
- docs/reports/lanes/2026-11-29/BL-MCFIX477/out-code-review.txt sha256 269b94f2f39ec084cf1be1fd4b3c778e79a2d20d9d3b86dc961190e83fd3b3d6, findings 1 (out-code-review#1 LOW DEFER: job splitter regex [a-z-]+ would not split on a job id with digits/underscore/uppercase), plus one REJECT note, VERDICT PASS on code correctness.
- FINDINGS.md filed. Compliance lens: none (all lists output_off). No plan lens (ruled at the plan).
- Grounder Cairn-Ground-O477 (separate, not the lane): out-code-review#1 CONFIRMED LOW at rule-lists-table.logic.test.ts:215 (the lens cited :214), piled; no fix owed, no round 2. GROUNDER.md sha256 04d1703b9afe0d2841e688d34c8a193b49ab6141383a4b3f6481219821461286 and TRIAGE.md sha256 0801d29b324f77940d973f76b58f34eb00bdfed2181a868f0ecfb5ac423a3a58 copied byte for byte into docs/reports/lanes/2026-11-29/BL-MCFIX477/; check-lane-close.mjs --outcomes: checked 1 ids, exit 0.
- Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile.
- Gate: GATE FAIL on ref moves only (own lane commits; other lanes moving the board, mcstor265, mcweb474); scope ok (19 changed, 19 in scope, 0 unexplained). Accepted by the orchestrator.

## UNVERIFIED
- npm ci refusing an out-of-step lockfile: npm documented behaviour, not run (as the plan).
- Station full suite: PASS on 5f76d6ea7 (run by the orchestrator); folded to the board at dcc1782d7.

Close: the closing commit carries the lane records, the task file (BUILT, Final Summary with the round line, DoD ticks, references) only.

STATUS: ready
