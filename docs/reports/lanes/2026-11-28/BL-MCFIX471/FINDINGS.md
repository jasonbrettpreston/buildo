# Findings, task-471 output review round 1 (code-review lens, 1 file, unsplit)

Made by: node scripts/analysis/rule-lists.mjs findings --dir docs/reports/lanes/2026-11-28/BL-MCFIX471
Context: docs/reports/reviews/task-471/context-r3.md
Reviewed: work commit 96746d68d (station PASS, ~/Buildo-scratch/push-station/pass/96746d68dbd0d744edeb5cc463e2360cfe08fa89.pass), range base 22856feed

```
Ruled: out-code-review.txt sha256:4539b49d16f9 findings:1
out-code-review#1	DEFER severity=MED — src/tests/steps/assert_schema/violations.test.ts:206 "+    return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', timeout: 60_000, maxBuffer: 64 * 1024 * 1024 }).trim();" — the enclosing "  } catch {" still swallows everything and returns '', so the next overflow (over 64 MB), a missing repo or bad args again appear to the test as 0 peel commits instead of the real cause — in the catch, log the args and the error once (console.error) before returning '', so a future overflow names itself.
```

## Open point for the grounder (not ruled by the lane or the orchestrator)

Acceptance criterion 2 asks for red on the board tip before the change. The plan step 2 command (the package test script with the three paths) was refused in the lane session by lane-guard B6 ("a full suite from a session is not allowed (inc6-guard/RULES.md:1; one suite at a time)"), so no test run on the lane base 22856feed exists. The red evidence offered instead:
- the history list on 22856feed is 1,050,795 bytes, over 1,048,576;
- a read-only in-memory run of the helper exact git call and the three peel filters (~/Buildo-scratch/lanes-20261128/BL-MCFIX471/red-repro.mjs, output red-repro.out): default limit ENOBUFS, caught, 0 lines, 0/0/0 peels; maxBuffer 64 MB 5,256 lines, 3/3/3 peels;
- the station fail record ~/Buildo-scratch/push-station/fail/910105f58405579134bd791d062f8ce43ec20d92.fail, made on af9924543 (another worktree, not the lane base), listing exactly the three "#154 Gate 3" tests at "expected 0 to be greater than or equal to 3" (assert_schema, load_ravines) and ">= 1" (link_massing).
Green: the pre-commit related run of 96746d68d (3 files, 221 tests passed) and the station pass on 96746d68d.
The grounder rules whether this meets criterion 2 and the "Red then green for each named test" validation duty.
