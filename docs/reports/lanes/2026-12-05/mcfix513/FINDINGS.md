# Findings, task-513 output review round 1 (code-review lens, 2 files, unsplit)

Made by: node scripts/analysis/rule-lists.mjs findings --dir docs/reports/lanes/2026-12-05/mcfix513
Context: docs/reports/reviews/task-513/context-r6.md (sha256 1955e5f2c3a1)
Diff: node scripts/hooks/check-lane-close.mjs --review-diff task-513 (2 files: src/tests/mcbylaws-frontend.logic.test.ts, src/tests/surfaces/register-locks-resolve.infra.test.ts)
Reviewed: work commit b6652bbfd
Station: run 1 FAIL ~/Buildo-scratch/push-station/fail/b6652bbfdcd45a70b3e244c3d40c97f0306dde28.fail (1 of 30,701: src/tests/backlog/backlog-lane.logic.test.ts B2, ENOENT in fs.cpSync of a temp fixture board; neither task-513 file failed); run 2 (the one re-run) PASS ~/Buildo-scratch/push-station/pass/b6652bbfdcd45a70b3e244c3d40c97f0306dde28.pass (tip d3ca67d6c, 1288 files passed, 2 skipped; 29,754 tests passed, 4 skipped, 943 todo)

```
Ruled: out-code-review.txt sha256:39bf7fb2914b findings:2
out-code-review#1	DEFER severity=MED — src/tests/mcbylaws-frontend.logic.test.ts:425 the result object is never bound, so status and ENOBUFS are discarded; a second over-limit run feeds a cut list into the dead-glob and stale-pending assertions; bind the result and assert status 0 before the split.
out-code-review#2	DEFER severity=NIT — the 64 * 1024 * 1024 literal is copied into two more call sites with no shared constant; hoist one exported constant.
```
(The verbatim finding text is in out-code-review.txt; the lines above abridge it. The lens also REJECTED one point itself, at register-locks-resolve.infra.test.ts:89.)

## Open points for the grounder (not ruled by the lane)
- #1 asks for a change outside the plan section 3 line ("Nothing else in either file changes"; acceptance criterion 1 "nothing else in the two files changes"). The grounder rules whether it is folded in round 1 (MED) or deferred.
- #2 is NIT: recorded, not fixed (RR-0385 rounds).
- Acceptance criterion 2 red: the lane did not run the test files (lane-guard B6); red evidence is the station fail file 0ab7fd94e (2 tests on the board tip) and the in-memory call-level run (~/Buildo-scratch/lanes-20261205/mcfix513/red-call-level.out); green is the pre-commit related run (green.out, 47 tests) and the station pass above.
