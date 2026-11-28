# Seat: integration: task-471 plan (PLAN-471-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head 767001070 (the plan read c086d5eb3; the 2 files changed since are the task-471 card and a docs board edit). I read the card, the three test files, gate-five-words:175-178, .husky/commit-msg, validate-commit-msg.sh, station.sh:1-60 and package.json:11. I ran read-only git and node one-liners. I did not run the runner, hooks, a launch or the station.

## Checked and clean
- Helper at assert_schema :204-210, link_massing :361-367, load_ravines :334-340. Edit lines are 206, 363 and 336. Whole-history reads are at :895, :1255 and :1118. I confirmed these with `sed -n`. The card's 205-211 for assert_schema is the plan's own noted correction.
- The after-line adds a plain `maxBuffer` number to the `execFileSync` options object, which is valid. The precedent at src/tests/gate-five-words.infra.test.ts:177 is `maxBuffer: 64 * 1024 * 1024,`.
- Overflow reproduced on HEAD 767001070. Node with the helper's options throws `ENOBUFS`, and the catch turns that into ''. With 64 MB, `git log --format=%H%x1f%s -- .` returns 1,050,614 bytes and 5,254 lines. The assert_schema filter (`122_step_optimization` plus `pilot 1 peel [abc]`) gives 3 peel commits, which is what that test needs.
- The commit-msg chain is `.husky/commit-msg`. Its format check is `^(feat|fix|refactor|test|docs|chore)\([0-9]{2,3}[a-z]?_[a-z0-9_]+\)!?: .+` (validate-commit-msg.sh:25). The scope is only a numeric prefix plus a snake-case name, so `fix(122_step_optimization): ...` passes. The scope name is therefore settled.
- Recent commits touching these test files use `122_step_optimization` (4661bb5f6), `122_pipeline_step_optimization` (3965900e7) and `124_step_standard_policy` (fed94bd19). `122_pipeline_step_optimization.md` is the real spec file, so that is the safer spec-traceable scope.
- `npm run test -- <paths>` is valid. package.json:11 is `vitest run --exclude "**/*.db.test.ts"`, which takes appended file paths.
- station.sh `suite` preconditions are in the plan's step 7. It needs a clean worktree, the `node_modules` link and the `mobile/node_modules` link. It runs `git fetch` and requires HEAD to contain the origin/<branch> tip. It takes one lock. It writes pass/<sha>.pass or fail/<sha>.fail. It runs `.husky/pre-push-checks.sh`.
- The other whole-history readers are not at risk. backlog-status-check.mjs:18 sets `maxBuffer: 1 << 28`. Its whole-history read (:32) measures 233,856 bytes anyway. A `%B` whole-history read measures 6.3 MB, but I found no test that does it without a limit.

## Findings
in#1 LOW The plan's scope name is UNVERIFIED at step 6, but the evidence settles it.
Evidence: validate-commit-msg.sh:25 accepts any `NN_name` scope, and there is no allow-list. The most recent commits touching these files use `122_*` or `124_*` scopes.
Change: replace "UNVERIFIED" with `fix(122_pipeline_step_optimization): ...`. The plan's `122_step_optimization` also passes the regex.

in#2 LOW The plan's counts are one commit stale. HEAD gives 1,050,614 bytes and 5,254 lines. The plan has 1,050,525 bytes (c086d5eb3) and 5,253 lines.
Change: state "measured on c086d5eb3; HEAD is 89 bytes more". The overflow is the same.

in#3 LOW Gap in how I checked step 6. I did not run check-task-files.mjs, because the lane does not exist yet. I verified only by reading the header and the plan's account. The card's Files line has three plain paths, and the card itself is untracked on the board (`git status` shows `?? docs/reports/reviews/task-471/`; the card file's untracked state is not shown in my status output, only that directory).
Change: the builder should check `git status` for the card file before launch, as the plan's section 6 already says. No plan edit needed.

in#4 LOW The candidate list for a second overflow is empty. The three sites are the only `['log','--format=%H%x1f%s','--','.']` reads under src/tests. No other test reads whole history without `maxBuffer` (greps of src/tests and scripts for `log` and `rev-list`). Margin: 5,254 lines with ~11 KB of headroom was not an issue before 2026-11-26, but the history read grows with every commit. After the fix the limit is 64 MB against 1.05 MB, so no new failure is expected.
Change: none.

## Not verified
- I did not run backlog-lane.mjs launch, check-task-files.mjs, the pre-commit hook or the station suite. The station suite is the only route to confirm all three files are the only failures.
- I did not run the three test files red or green. I reproduced the overflow only with a node one-liner, not through the runner.
- The `-SVOLATILE_KEYS` read on the golden harness file was not measured (guard). The plan bounds it at 59,444 bytes by arithmetic.
- I did not measure link_massing's peel count. I only checked that assert_schema's filter gives 3. The plan says link_massing needs `toBe(3)`.
- I did not read the full pre-push-checks.sh list, so I cannot say which checks other than the suite the station runs.

STATUS: ready
