---
id: TASK-471
title: >-
  McFixV2 tests: the three step tests that read the whole repo history take the
  larger output limit (unblocks the push of task-271 and task-71)
status: BUILT
assignee:
  - '@lane-BL-MCFIX471'
created_date: '2026-11-28T12:37:00Z'
updated_date: '2026-11-28T13:16:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
references:
  - decision:RR-0539 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2783
  - docs/reports/reviews/task-471/GROUNDER-PLAN.md
  - docs/reports/reviews/task-471/TRIAGE-PLAN.md
  - docs/reports/reviews/task-471/seat-integration-1.md
  - docs/reports/reviews/task-471/seat-reality-check-1.md
  - docs/reports/reviews/task-471/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-S backlog/docs/increments/doc-2 - Increment-S-requirements.md
  - compliance:ms-S backlog/milestones/m-1 - increment-1·b-search-[s].md
  - docs/reports/lanes/2026-11-28/BL-MCFIX471/REPORT.md
  - docs/reports/lanes/2026-11-28/BL-MCFIX471/GROUNDER.md
  - docs/reports/lanes/2026-11-28/BL-MCFIX471/TRIAGE.md
type: fix
ordinal: 165210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0539 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2783, verbatim 'accepted - A. A small fix card through a lane: the three one-line changes, the full suite, then one push carrying the fix and both cards (my recommendation; it keeps the change under the hooks and the suite).'). Every push is blocked: three step tests read the whole repo history through a helper that uses the default 1 MB output limit of execFileSync and returns an empty string on overflow (src/tests/steps/assert_schema/violations.test.ts:204-210, read at :895; src/tests/steps/link_massing/violations.test.ts:361-367, read at :1255; src/tests/steps/load_ravines/violations.test.ts:334-340, read at :1118). The history list `git log --format=%H%x1f%s -- .` crossed 1,048,576 bytes on 2026-11-26 (measured 2026-11-28 on the board tip c086d5eb3: 1,050,525 bytes), so each test finds 0 peel commits and fails. Station fail records: ~/Buildo-scratch/push-station/fail/910105f58405579134bd791d062f8ce43ec20d92.fail and b857fd21877e92dc786108bbcc71c2123b4520d8.fail. Precedent for the change: src/tests/gate-five-words.infra.test.ts:177 passes maxBuffer: 64 * 1024 * 1024. Change: the same option on the helper in the three files, nothing else. Measured, for the planner to rule in or out against the ruling's "three": five more step test files carry the same helper text (compute_centroids, enrich_parcels, link_parcel_addresses, link_wsib, refresh_snapshot) but none of them reads the whole repo history, so none fails today; they are NOT in this card's Files line. Unblocks the one push that carries task-271 (McApp card 2) and task-71 (McWeb card 6). Planned: PLAN-471-v1 (the Implementation Plan below).
Files: src/tests/steps/assert_schema/violations.test.ts, src/tests/steps/link_massing/violations.test.ts, src/tests/steps/load_ravines/violations.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The history helper in the three named test files passes the larger output limit, as src/tests/gate-five-words.infra.test.ts:177 does, and nothing else in those files changes
- [x] #2 Red is shown on the board tip before the change (the peel-commit test of each of the three files finds 0 commits) and green after it
- [ ] #3 The push station suite passes on the tip that holds this fix, task-271 and task-71
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: Cairn-Plan-471
Plan id: PLAN-471-v1

Head read: wf2/board c086d5eb37d516a3ca4a479a37a1b0b6e8526f4b (/Users/brettpreston_macmini/Buildo-wt-board). Read-only; the plan grounder re-read the cited lines at 767001070 (board records only since: this card and a board edit) and they hold; there the history list is 1,050,614 bytes and 5,254 lines, 89 bytes more than at c086d5eb3, the same overflow. I wrote no files and ran no tests, hooks or generators. I ran read-only git, `rule-lists.mjs resolve`, and one in-memory `node -e` that calls `execFileSync` on the history read with and without the larger limit.

## 1. Rules quoted first
- **The ruling, RR-0539**, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2783: "accepted - A. A small fix card through a lane: the three one-line changes, the full suite, then one push carrying the fix and both cards (my recommendation; it keeps the change under the hooks and the suite)."
  - Option A as put to him (:2781): "the three step tests whose git history read returns nothing over one megabyte (src/tests/steps/assert_schema, link_massing, load_ravines violations.test.ts:204-210) block every push: A a small fix card through a lane, the three one-line changes, the full suite, one push carrying the fix and both cards (recommended)".
- **RR-0392**, same file :1975-1976: "I don't think we need any other infastrcuture beyond this"; ruled "(2) no other infrastructure is needed beyond this." So no new tool, helper, field or rule.
- **Spec 08 §11.3**, docs/specs/00-architecture/08_agents.md:499-500: "Every lock is proven in BOTH directions (fails on the old shape, passes on the new) before red is claimed ... Red must land at the DESIGNED assertion; red-for-the-wrong-reason is a test defect found NOW. Survive-the-fix locks (green-both) are stated as such per case."
- **Spec 08 §11.4**, 08_agents.md:502-503: "The failing tests — cases, fixtures, red/green expectations, invocation mode — are written INTO the plan and reviewed at PLAN altitude".
- **Spec 08**, 08_agents.md:528: "Red tests first, then the code, through the real hooks. The full suite runs on the current origin tip before \"ready\"".
- **Spec 08**, 08_agents.md:366 (task-470 dated note): "a TEST_ROOT-only fix plus a later STATION.pass skips round 2". This card's diff is test-only, so it applies.
- **Engineering standards §5.3**, docs/specs/00_engineering_standards.md:114: "You MUST write and run a **failing test** (Red Light) BEFORE writing any feature or fix code."
- **Engineering standards §12.11**, :366 and :369: the silent-catch-fallback ban is "Initially scoped to `src/features/leads/` and (rule-by-rule) `src/lib/`". It does not reach src/tests, so no standard forces a change to the catch.
- **Stale line numbers on the card's Definition of Done:** it cites 08_agents.md:462, :490 and :505; the quoted text is now at :500, :528 and :545. Its 124a:988 quote is now at :992.

## 2. What the code does today (executed)
**The helper** is the same text in all three files. The line to edit is the `return execFileSync(...)` line.

| File | Helper lines | Edit line | Whole-history read | Test that fails |
| --- | --- | --- | --- | --- |
| src/tests/steps/assert_schema/violations.test.ts | 204-210 | 206 | :895 | "#154 Gate 3 — a peel commit contains only that peel" (:893), at :897 `peels.length >= 3` |
| src/tests/steps/link_massing/violations.test.ts | 361-367 | 363 | :1255 | same test name (:1253), at :1261 `peels.length >= 1` |
| src/tests/steps/load_ravines/violations.test.ts | 334-340 | 336 | :1118 | same test name (:1116), at :1120 `peels.length >= 3` |

- **Card correction:** the card cites assert_schema 205-211; the helper is at 204-210. The other two citations are right.
- **Census:** these three sites are the only `['log', '--format=%H%x1f%s', '--', '.']` reads under src/tests (grep).
- **Measured size on c086d5eb3:** `git log --format=%H%x1f%s -- .` is 1,050,525 bytes against 1,048,576, so 1,949 over.
- **When it crossed:** dbfda68df (2026-11-26 15:58:21) is the last tip under, at 1,048,217. 367e1b929 (15:59:54) is at 1,049,487.
- **Cause reproduced in memory on c086d5eb3 (node v24.22.0):**
  - With the helper's options, the call throws `ENOBUFS`. The catch turns that into `''`, so each test sees 0 peel commits.
  - With `maxBuffer: 64 * 1024 * 1024`, it returns 5,253 lines and 3 peel commits for each of pilots 1, 2 and 3. All three count assertions hold, including link_massing's `toBe(3)` at :1266.
- **Station records:** both fail files (910105f58 and b857fd218) list exactly these three tests, `failed=1` per file, and every other station step at rc=0. So every other test in the three files is green today.

**Other reads through the same helper in the three files:** none is near the limit.

| File | Largest other read | Bytes |
| --- | --- | --- |
| assert_schema | :1393 `log --format=%H%x1f%B%x1e -- scripts/quality/assert-schema.js` | 44,944 |
| link_massing | :2276 `log --format=%B%x1e cd6d35d4 -- scripts/link-massing.js` | 35,417 |
| link_massing | :2099 `show fa702050:scripts/link-massing.js` | 33,827 |
| load_ravines | :1848 `log --format=%H%x1f%B%x1e 33786d1a -- scripts/load-ravines.js` | 5,339 |

- The `--format=%B -- <file>` reads of test #171 (:1083, :1497, :1313) run zero times today: no file under the three step test folders matches `rung2|approved`.
- The `show --name-only` reads on the nine peel commits are at most 930 bytes each.
- The `firstCommitTime` reads print one 11-byte line per commit. The ones I measured are at most 671 bytes.
- **UNVERIFIED by measurement:** the `-SVOLATILE_KEYS` read on the golden harness file. The session guard refuses that file's name on a command line (PROTOCOL.md:41), so I did not run it. It is bounded by arithmetic: 11 bytes times 5,404 commits is 59,444 bytes.

## 3. The change
The same edit on one line in each file (assert_schema :206, link_massing :363, load_ravines :336).

Before:
```
    return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', timeout: 60_000 }).trim();
```
After:
```
    return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', timeout: 60_000, maxBuffer: 64 * 1024 * 1024 }).trim();
```
The value is the one at src/tests/gate-five-words.infra.test.ts:177 and :193. Nothing else in the files changes.

**Fence check:**
- `git log -S` on the helper line finds one commit per file, the one that wrote the test file: 3e0b66365 (2026-08-25), fa7020503 (2026-08-27), 33786d1a6 (2026-08-25). The line has not been touched since.
- No commit message gives a reason for the default limit; it is an omission, not a fence.
- **The catch is load-bearing and the plan leaves it alone.** Callers rely on `''` when git exits non-zero:
  - `firstCommitTime` documents "0 = never committed".
  - `git cat-file -t <sha>` on a missing commit must reach `toBe('commit')` with its designed message (link_massing :1081).
  - `git show <ref>:<path>` at link_massing :2099 does the same.
- **Note, not a change:** the silent empty return hid this failure. The tests reported "0 peel commits" where the fact was "the read overflowed". Changing that is outside "the three one-line changes". Run in memory on 767001070: at 64 MB the same read would overflow again (ENOBUFS, caught, `''`), and a 60 s timeout is swallowed the same way (ETIMEDOUT, caught, `''`); the failure would be a red test with a wrong reason, never a false green. The 64 MB ceiling is about 15 years away at the measured growth of 12 KB a day (1,050,614 bytes now against 67,108,864), the read takes 90 ms against the 60 s bound, and splitting the catch is a multi-line edit in each of three files, so it is recorded on task-343 (step 12) and not made here (plan-error-paths#1 and #2).

## 4. Scope: the five other files are out
The helper text is in eight files: the three above plus compute_centroids, enrich_parcels, link_parcel_addresses, link_wsib and refresh_snapshot (grep of the exact line). None of the five reads the whole history.

| File | Largest read through the helper | Bytes |
| --- | --- | --- |
| link_wsib | :1408 `log --format=%B%x1e -- scripts/link-wsib.js` | 41,299 |
| compute_centroids | `log -1 --format=%b 0d87759b` | 1,112 |
| enrich_parcels, link_parcel_addresses | `firstCommitTime` only | at most 59,444 by the bound above |
| refresh_snapshot | helper defined, no call site found | 0 |

- The largest is 3.9% of the limit, so none fails today or soon.
- **Recommendation: out.** The ruling says "three" and the option put to him named the three files.
- **Record:** one line on the loose-ends task-343 (status WAITS), added with the backlog CLI, not a new card. Suggested text: "Five step test files (compute_centroids, enrich_parcels, link_parcel_addresses, link_wsib, refresh_snapshot violations.test.ts) keep the git helper with the default 1 MB output limit and the silent empty return; largest read today 41,299 bytes; left out of task-471 by RR-0539's 'three'."

## 5. Tests in the plan
- **No new test.** The three existing "#154 Gate 3" tests are the lock. They are red today against this defect and go green on the change. A new test would exceed "the three one-line changes".
- **Red before the change:** the builder runs the three files on the lane base before editing. Expected: exactly one failure per file, the #154 test, at the count assertion ("expected 0 to be greater than or equal to 3" for assert_schema and load_ravines; "at least peel 8a must exist" for link_massing). If any other test is red, stop and read it.
- **Why the red is the defect and not something else:** the in-memory run in section 2 shows the overflow is the only thing between the tests and green. That covers the §11.3 "red at the designed assertion" point.
- **Green after:** the same three files, 0 failures, and each whole #154 test passes, the per-peel scope loop included (that loop never ran while the peel list was empty; run in memory on the three pilot-1 peels, assert_schema's allowed list finds no foreign file, and no peel of the three pilots touches its frozen step file). Every other test in them is a survive-the-fix lock, green both ways.
- **Invocation:** the three files only, through the package script `test` with the three paths appended. The runner's name is not typed. The pre-commit hook also runs the runner's related mode on the staged files.
- **Full suite:** only through the push station (`station.sh` header: "The ONLY route to a full suite and to a push"). Acceptance criterion 3 is met by the station pass on the board tip that holds this fix, task-271 (bcca1df05) and task-71 (d77535211). Both are already in the unpushed range.

## 6. Files line check
Files: src/tests/steps/assert_schema/violations.test.ts, src/tests/steps/link_massing/violations.test.ts, src/tests/steps/load_ravines/violations.test.ts
- **Plain paths only:** the card's `Files:` line (the Description holds it, the plan repeats it identically on the line above) has three plain paths, no globs, backticks or trailing prose. The parser (`filesEntries`, scripts/analysis/rule-lists.mjs:177-181) reads it as three entries.
- **Coverage:** scripts/hooks/check-task-files.mjs (header lines 2-10) always allows the task file, docs/reports/reviews/<task>/ and docs/reports/lanes/. Every commit this lane makes falls inside that:
  - The first commit is plan review evidence under docs/reports/reviews/task-471/ (precedents: 40997644b for task-469, 97e13d06d for task-470).
  - The work commit is the three test files plus the task file (precedent 1293cbf16).
  - Review records and the close are records only.
  - No generated page, spec or table changes.
- **Rule lists that attach** (`resolve --files "<the Files line>" --type fix --letter S`; milestone m-1 is letter S):
  - eng-all (docs/specs/00_engineering_standards.md, whole, via the tests row).
  - plan-protocol (every task).
  - inc-S (the increment requirements document).
  - ms-S (the milestone objectives sections).
  - `exempt` and `unmatched` are both empty.
  - At the output review of a fix task, eng-all and plan-protocol are off (`output_off`, scripts/analysis/rule-lists.json:239).
- **To know before launch:** the card file is tracked at 767001070 (`git ls-files` lists it, `git status` shows only the evidence folder docs/reports/reviews/task-471/ untracked), and the launch's dirty check skips paths under backlog/ (backlog-lane.mjs:84), so the folded card does not block it.

## 7. Order of work for the builder
1. Record the plan on the card with the backlog CLI (Implementation Plan and a "Planned: PLAN-471-v1" line, as task-469 has). Then launch from the board: `node scripts/analysis/backlog-lane.mjs --task task-471 --lane <name>`. The plan review evidence is the lane's first commit.
2. **Red.** In the lane worktree, before any edit, record `git log --format=%H%x1f%s -- . | wc -c` on the lane base and stop if it is under 1048576 (the tests would already be green and there would be no red to show; the lane base is the board head, backlog-lane.mjs:149, so at least 1,050,525 is expected; the station fail records were made on af9924543 in another worktree, so the red shown on the lane base is this card's evidence):
   `npm run test -- src/tests/steps/assert_schema/violations.test.ts src/tests/steps/link_massing/violations.test.ts src/tests/steps/load_ravines/violations.test.ts`
   Expect 3 failures, one "#154 Gate 3" per file. Keep the output for the card.
3. Make the edit of section 3 on assert_schema :206, link_massing :363 and load_ravines :336.
4. **Green.** Run the command of step 2 again. Expect 0 failures.
5. Confirm the diff is exactly three changed lines: `git diff --stat` shows 3 files, 3 insertions, 3 deletions.
6. Add the red and green evidence to the card with the backlog CLI. Commit the three files and the task file through the real hooks, with the trailer `Task: task-471`. Subject form: `fix(122_pipeline_step_optimization): the three whole-history step tests take the 64 MB output limit`. The scope name is settled: scripts/hooks/validate-commit-msg.sh:24 accepts any `type(NN_name)` scope with no allow-list, and 122_pipeline_step_optimization is the real spec file (docs/specs/01-pipeline/122_pipeline_step_optimization.md) and the scope of earlier commits to these files (3965900e7, b6a39e4fa).
7. Station suite on the work commit: `bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree> wf1/mb-rulings`. Expect a pass file. The station needs a clean worktree, and HEAD must contain the origin/wf1/mb-rulings tip.
8. Output review on the lane (the code-review lens, one small input), then the separate output grounder. Round 2 is skipped for a test-only fix with a later station pass (08_agents.md:366).
9. Fold onto wf2/board, then close task-471 (records only).
10. Station suite on the board tip: `bash ~/Buildo-scratch/push-station/station.sh suite ~/Buildo-wt-board wf1/mb-rulings`. This pass is acceptance criterion 3.
11. The push is the operator's, from his terminal: `bash ~/Buildo-scratch/push-station/station.sh push ~/Buildo-wt-board wf1/mb-rulings`. One push carries the fix, task-271 and task-71.
12. Add the one line of section 4 to task-343 with the backlog CLI, with one more sentence on the helper's silent `catch { return '' }`, which hides an overflow or a timeout as an empty read (section 3 note).

## 8. Open questions for the operator
None. Two points are not verified:
- The size of the `-SVOLATILE_KEYS` read on the golden harness file (bounded by arithmetic, section 2).
- Whether the session guard lets the builder run step 2's command. The package script avoids the runner's name, but I did not run it.

Plan review round 1: 8 folded, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/reviews/task-471/GROUNDER-PLAN.md; triage docs/reports/reviews/task-471/TRIAGE-PLAN.md
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-28 taken on the board at lane launch (lane BL-MCFIX471, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix471, branch wf2/mcfix471), RR-0240

2026-11-28 lane BL-MCFIX471 red (step 2): history list on lane base 22856feed is 1,050,795 bytes (over 1,048,576). Deviation: the plan's 'npm run test -- <3 paths>' was refused by lane-guard B6 ('a full suite from a session is not allowed'), so red on the lane base was shown by a read-only in-memory run of the helper's exact git call and the tests' peel filters (~/Buildo-scratch/lanes-20261128/BL-MCFIX471/red-repro.mjs): default limit -> ENOBUFS caught, 0 lines, pilots 1/2/3 = 0 peels; maxBuffer 64 MB -> 5,256 lines, 3/3/3 peels. The test-level red is the station fail record 910105f58 (af9924543): the three '#154 Gate 3' tests fail at 'expected 0 to be greater than or equal to 3' (assert_schema, load_ravines) and 'at least peel 8a must exist ...: expected 0 to be greater than or equal to 1' (link_massing). Step 3: one line each, assert_schema :206, link_massing :363, load_ravines :336; diff 3 files, 3 insertions, 3 deletions. Green: the pre-commit related run of this commit on the three files.

2026-11-28 output review round 1 on 96746d68d (station PASS, pass file 96746d68dbd0...pass): code-review lens, unsplit (in-out-code-review.txt is the whole-range diff, 2,200 bytes), context-r3.md; 2 items: 1 MED DEFER (the silent catch, pre-existing), 1 REJECT (the repeated literal); listed in docs/reports/lanes/2026-11-28/BL-MCFIX471/FINDINGS.md with the open red-evidence point for the grounder; grounder owed.

2026-11-28 grounder round 1 (Cairn-Ground-O471): out-code-review#1 CONFIRMED, ruled LOW, pile; no fix, no round 2 (test-only, station PASS on 96746d68d, STATION.pass committed). Plan step 12 (task-343 line) added on the board by the orchestrator. Acceptance 3 owed: the board-tip station pass and the push (plan steps 10, 11). DoD 6 queue row owed at the fold.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed in work commit 96746d68d (station PASS on it; records commit f332ec26b): the git helper in src/tests/steps/assert_schema/violations.test.ts:206, link_massing/violations.test.ts:363 and load_ravines/violations.test.ts:336 passes maxBuffer: 64 * 1024 * 1024 (as src/tests/gate-five-words.infra.test.ts:177); 3 files, 3 insertions, 3 deletions; hooks passed, none bypassed. No test run of the three files exists on the lane base 22856feed; lane-guard B6 refused the command. Red on 22856feed is shown by the byte count and an in-memory run of the helper's git call and the tests' peel filters; the test-level red is the station fail record 910105f58 on af9924543, where the three test files are byte-identical to 22856feed. Green is the pre-commit related run 221/221 and the station pass on 96746d68d. Acceptance 3 (station pass on the board tip holding this fix, task-271 and task-71, then the push) is owed after the fold.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-11-28/BL-MCFIX471/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-MCFIX471/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
