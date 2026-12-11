# REPORT mctools538 (task-538, TOOLS.EARLY), 2026-12-10, close
STATUS: BUILT (closing commit below). The LOCAL installs L1 to L3 (station.sh precommit mode, the lane-guard N1 rule with its test hook, and the task-533 job form) are the orchestrator's after the fold (card section 7); AC 1 and AC 3 depend on them and stay open, and the card is DONE only after them (DoD 7 open).

## What landed (lane branch wf2/mctools538; every work commit through the real hooks, Task: task-538, Operator-Ruling: RR-1054, RR-1059, RR-1060)
- c920a0096 commit 2 (T4): the launch dry run and the launch run brief.mjs on the launch's own spec before the take. Red red-2.out, green green-2.out.
- 0e846c05d commit 3 (T6, repo half): planBoundAt, the plan-hash predicate. Red red-3.out and red-3b.out, green green-3.out.
- b274cf860 commit 4 (T3, migration form only): --review-diff refuses a covered migration with no test-stack REHEARSAL.pass of its sha256. Red red-4.out, green green-4.out.
- 5e86d0f39 commit 5 (T5, tool half): backlog-next --lanes prints waiting plans, running cards with no live lane, the push line and the lock holders. Red red-5.out, green green-5.out.
- b4fe377aa: the one board merge, of the named board commit f4f4cf48c (task-539 fold, RR-1074).
- 1b089c66b: the launch context context-r3.md committed alone before commit 1 (the measure deviation, recorded on the card and ruled defensible by the round 1 grounder).
- e27d30cf1 commit 1 (T1): one pre-commit check list sourced by the hook and the push station; step-validate --pre-capture; the budget keyed to both hook files and re-measured warm (docs-only 22.84 s <= 25.3 s, registry 33.33 s <= 37.5 s). Red red-1.out and red-1b.out, green green-1.out. STATION PASS.
- efed905bb: output review round 1 inputs and outputs (code-review lens, two parts).
- 17c764f9d: round 1 GROUNDER.md (Sonnet-Out-G538) and TRIAGE.md.
- 27f4c92eb: round 1 fix of out-code-review-p1#1 (non-test, check-lane-close.mjs line 1329) and test RD-M9. Red red-fix1.out, green green-fix1.out. STATION PASS (the last work commit).
- 5ec78474f: STATION.pass of 27f4c92eb and the p1#1 outcome line.
- 15849fd96: output review round 2 inputs and outputs (whole range, two parts, same names).
- 06147b5ca: the round 1 history line in the Final Summary.
- e92fbe8d9: round 2 GROUNDER.md (Sonnet-Out-G538, saved unedited by save-report, rc 0, 4863 bytes) and TRIAGE.md.

## Output review
Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mctools538/GROUNDER-round1-as-committed-27f4c92eb.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mctools538/TRIAGE-round1-as-committed-27f4c92eb.md (out-code-review-p1#1, ruled MEDIUM, fixed 27f4c92eb).
Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; 2 REJECTED (p1#1, p2#3, no outcome line); grounder docs/reports/lanes/2026-12-10/mctools538/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mctools538/TRIAGE.md. Three LOW (p1#2 lowered from MED by the grounder, p1#3, p1#4, p1#5) and five NIT piled with the grounder's reasons; fixes required before the close: none; no third round (RR-0385). check-lane-close.mjs --outcomes: checked 8 ids.

## LOCAL proposals (not installed; the orchestrator's L1 to L3 after the fold; sha256 re-checked at the close, all 7 OK)
- 42e0eec93af59573723f7a6cec99f1621e0d9cad447b22f9ae5f00a2a36193d9 lane-guard.mjs.new
- 98ecfb7151e729f39422340872a803e5842b7cb7e9a792c0e77dbce4d179e042 test-hook.mjs.new
- ba393ae6af3cbaa5554080d8d0fcf7511fc84ab65f3e2d747dd6a81f3726d96f station.sh.new
- 3f0d3cd807c97c409c8f694c969f3449c69358a60b29075cddc135779d741e90 job-form-c1-538.txt
- 46db241ea7d360147bbc5c05ac44910c7527a8e69c37142c0e6db42ada29fa45 lane-guard.mjs.base
- e8de8439cc1ed94b2e9c2144614bb7801ebf6ea8683f195a0610a5610caef0b3 test-hook.mjs.base
- 62a56ceb1a69e0eb680c54a267064544a8fc93d5f820e98f8bad734784fd9ae9 station.sh.base

## Acceptance and Definition of Done
- Ticked: AC 2 (T4), AC 4 (T3), AC 5 (T5); DoD 1, 2, 3, 4, 5, 6, 8, 10.
- Left: AC 1 (the job refusal needs the station precommit mode L1 and the job form L3), AC 3 (the lane-guard refusal needs L2; the repo predicate planBoundAt is built); DoD 7 (DONE waits for L1 to L3); DoD 9 (the card names no principle; none added at the close, since that would be a new unreviewed claim).
- Card carried items not built here (plan section 12 and the 2026-12-10 note): the disk check inside the capture job, the explained-diffs sentence and its count check.

## Not verified
- The station precommit mode end to end and the N1 guard with the board path (L1, L2 after the fold); the job form dry test (L3).
- The records commits after 27f4c92eb touch no covered path (checked by the close check, not by a station run).
