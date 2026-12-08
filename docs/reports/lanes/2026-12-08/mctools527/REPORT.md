# REPORT: lane mctools527, task-527 (TOOLS.FOLDQ), session 1
Status line (Spec 137 rule 3): mctools527 lane · TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and its four failures of 2026-12-08 are fixed

## Commits (worktree /Users/brettpreston_macmini/Buildo-wt-mctools527, branch wf2/mctools527, through the real hooks, none bypassed)
1. 72834f5e4 D1, D2 and D4 (the abort stages only generated paths; conflicted generated files resolved before the writers; the landing sample no longer taken from HEAD). Deviation from plan section 6: D2 moved from commit 2 into commit 1 because the F20 re-pin and FQ-D4c need resolveGenerated once the HEAD write is gone (Implementation Notes).
2. ed25e6971 D3 (a leading board merge is walked past).
3. 1ca9a6158 --next, the run lock, the dated output file and summary line, the child bounds, the launchd job scripts/board/launchd/com.maxbld.board-fold.plist, FQ-E4, Spec 137 7.4 texts (a) and (b).
4. 0ae137d7e the close proves the fold (check-lane-close.mjs, protected path, its own commit before the close), Spec 137 7.2 sentence (c).
5. 5036f0d13 practice 1 (Spec 137 note on line 154, prior text kept) and the brief clause (backlog-lane.mjs:168 in place).
6. afaa2c981 docs: the launch context file context-r2.md and the measured review range.

## Red then green (rule 18: red = refused commit with only the tests and the task file staged; green = the landed commit's hook run)
- red-1.out: 12 failed (F20 address case, FQ-D1, FQ-D1b, FQ-D1c, FQ-D1d, FQ-D4, FQ-D4b, FQ-D4c, FQ-D2, FQ-D2b, FQ-D2c, FQ-M); green-1.out 65 passed.
  - D1 today: "git merge --abort failed", MERGE_HEAD left (FQ-D1, FQ-D1b, FQ-D4b); FQ-D1c status " M docs/gen.md"; FQ-D1d hand line named no path.
  - D2 today: FQ-D2 exit 1 (the seed writer parses the conflicted decl json).
  - D4 today: FQ-D4 exit 1 with "cloned value left unfilled".
- red-2.out: FQ-D3 (one merge, FAIL:C:no-rules from the fixture gate) and FQ-D3b failed; green-2.out 67 passed.
- red-3.out: 15 failed (FQ-N1 to N11 but N3b, FQ-O, FQ-O2); green-3.out 84 passed. FQ-N3b and FQ-E4 were green before the change (git refuses board-ff's fast-forward under MERGE_HEAD, so board-ff.zsh is not changed; FQ-E4 guards).
- red-4.out: FC1, FC4, FC7, FC8 failed; green-4.out 413 passed (whole close-check file and the fold file).
- red-5.out: L2 failed; green-5.out 132 passed.

## Size (measured before the station, as the plan's stop requires)
check-lane-close.mjs --review-diff task-527 = 138,742 characters, 8 files (code and spec 71,223; tests 67,505). Under 160,000; lens-input cut it into two parts (71,904 and 68,112). Nothing moved to task-528.

## Station
STATION PASS afaa2c981 (~/Buildo-scratch/push-station/pass/afaa2c981ef24c3627f447fbb8d2471af68e020a.pass). The first try was refused for the suite lock held by mcreport519; the lane waited and ran it again.

## Review
Context round: context-r3.md (backlog-brief.mjs). Lens: code-review, two parts (out-code-review-p1.txt, -p2.txt) in docs/reports/lanes/2026-12-08/mctools527/. Grounder owed (a separate grounder; the lane rules none of its findings).

## For the operator, after the fold (not done by the lane)
cp ~/Buildo-wt-board/scripts/board/launchd/com.maxbld.board-fold.plist ~/Library/LaunchAgents/ && launchctl load -w ~/Library/LaunchAgents/com.maxbld.board-fold.plist

## UNVERIFIED
- The launchd job was not loaded or run under launchd (the operator loads it).
- --next was run only on fixture boards, never on ~/Buildo-wt-board.
- The 30 and 60 minute child bounds and the 60 second lock age are derived constants (pending the operator's view).

## Session 2: round 1 folds (grounder Sonnet-Rule-OG527: 8 CONFIRMED, 5 REJECTED)
- e541b5447 p1#2 MED (lock with a live pid and no start time is held; FQ-N4c), p1#5 LOW (failed staging named; FQ-D1e), p1#6 LOW (comment wording). Red red-6.out (FQ-D1e, FQ-N4c), green green-6.out.
- 16f3e2018 p1#4 MED (a throw after the merge began backs out; output kept; FQ-O3 for --next and --lane). Injection: a lane directory at the seed writer's path makes the step's generatedSet read throw EISDIR after git merge --no-commit (the getter trick was not used). Red red-7.out (board left mid-merge), green green-7.out.
- 19b6b1770 p2#1, p2#2, p2#4, p2#6 (tests only). Red red-8.out (FQ-E4 first in the file, FQ-M anchor, FC1 signing); p2#2 planted line: red-8-p2-2.out (old filter exempts it, new does not). Green green-8.out.
- 9aeaa8c2a proving merge of board commit 90559fdb9 (clean). STATION PASS 9aeaa8c2a.
- Section 0 held: backlog-fold.mjs lines 1 to 292 keep their count; :208-212 R7 and :292 the merge call (FQ-L green).
- Round 2 (whole range, same names, context-r4.md, 146,044 characters, two parts): p1 FAIL 5 findings, p2 FAIL 4 findings (FINDINGS.md). Round 1 files kept outside the folder: scratch round1/. Grounder owed; GROUNDER.md not placed (orchestrator route ruling).

## Session 3: the close
- Round 2 ruling (Sonnet-Rule-OG527, at 3d2899386, sha256 61e71871e9bb): 4 CONFIRMED (all LOW: p1#2, p1#3, p1#4, p2#2), piled by the round 2 rule (08_agents.md:365); 5 REJECTED (the lens HIGHs p1#1 and p2#1 among them). Placed once by save-report in 6e035466f with TRIAGE.md (--outcomes: checked 4 ids).
- a4a6c299b: the Review round 1 line (round 1 grounder and triage kept in this scratch folder: GROUNDER-527-final.md, TRIAGE-r1.md).
- The close rests on STATION PASS 9aeaa8c2a; every commit after it (3d2899386, a4a6c299b, 6e035466f, the close) changes records only (lane folder, review context, card).
- Pile (for task-528, which the orchestrator edits): p1#2 foldNext exit 3 after landings on a moved board; p1#3 the marker catch swallows non-EEXIST errors; p1#4 a --lane held-lock refusal writes no dated file (comment overstates); p2#2 the dead from < 0 guard in FQ-M's at helper.
- Open facts, not passes: --next has never run on the real board; the launchd job is not loaded; the second-layer catch in foldNext (a throw out of fail itself) has no test; the lock takeover race (two ticks on the same stale lock) is not fixed; the three derived constants (30 and 60 minute child bounds, 60 second lock age) are pending the operator's view.
