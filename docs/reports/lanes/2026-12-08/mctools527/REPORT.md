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
