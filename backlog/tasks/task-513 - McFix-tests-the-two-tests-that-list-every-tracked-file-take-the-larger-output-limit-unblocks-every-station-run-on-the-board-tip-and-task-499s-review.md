---
id: TASK-513
title: >-
  McFix tests: the two tests that list every tracked file take the larger output
  limit (unblocks every station run on the board tip and task-499's review)
status: BUILT
assignee:
  - '@lane-mcfix513'
created_date: '2026-12-05T15:35:00Z'
updated_date: '2026-12-05T16:59:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
references:
  - decision:RR-0805 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4236
  - decision:RR-0539 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2783
  - docs/reports/reviews/task-513/GROUNDER-PLAN.md
  - docs/reports/reviews/task-513/TRIAGE-PLAN.md
  - docs/reports/reviews/task-513/seat-integration-1.md
  - docs/reports/reviews/task-513/seat-reality-check-1.md
  - docs/reports/reviews/task-513/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-05/mcfix513/REPORT.md
  - docs/reports/lanes/2026-12-05/mcfix513/GROUNDER.md
  - docs/reports/lanes/2026-12-05/mcfix513/TRIAGE.md
priority: high
type: fix
ordinal: 890
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's ruling RR-0805 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4237, verbatim 'I believe we do have a small fix for items that dont invlove compliance etc. outside frontend or backend. This quick fix you mentioned doesnt seem like protocol'), by the small-fix path he ruled in RR-0539 (:2783, 'A small fix card through a lane: the three one-line changes, the full suite') and that task-471 ran on 2026-11-28. Every station run on the board tip fails: two tests list every tracked file with spawnSync git ls-files through Node's default 1 MiB output limit, and the list is now about 1.12 million characters (18.5 thousand paths), so the call returns ENOBUFS, status null and a cut-off list (measured on the board 2026-12-05: default buffer status null, stdout 1,114,072 (the -z call; the plain call gives 1,114,112); with maxBuffer 64 MiB status 0, 18,504 paths). The two calls: src/tests/surfaces/register-locks-resolve.infra.test.ts:88 (expect(r.status).toBe(0) fails at :89) and src/tests/mcbylaws-frontend.logic.test.ts:425 (dead-glob at :444 and stale-pending at :454 read the cut-off list). Red evidence: ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (lane mcapp499, 2 of 30,697 tests). The fix: each of the two calls passes a larger maxBuffer, as task-471 did for the three history-read tests (commit 96746d68d, the 64 MB limit); nothing else in the two files changes. Of the other git ls-files calls in src/tests, four whole-tree calls already pass maxBuffer 64 MiB (spec124-register-locks.logic.test.ts:26, mcbylaws-literal-real-scope.logic.test.ts:16, surfaces/scope-fence.logic.test.ts:106, surfaces/nav-tab-switch.logic.test.ts:107 through the git helper at :103) and the rest are limited to a folder or glob; none is touched.
Files: src/tests/surfaces/register-locks-resolve.infra.test.ts, src/tests/mcbylaws-frontend.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each of the two named calls passes the larger output limit, in the form task-471 used, and nothing else in the two files changes
- [x] #2 Red is shown on the board tip before the change (the two test files fail as in the station fail file) and green after it
- [x] #3 The push station suite passes on the board tip that holds this fix
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: Tern-Plan-513
Plan id: PLAN-513-v2 (v1 with the round 1 fold, each change in the plan grounder's own wording)
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head read: wf2/board 779161e8e76526b6e8f724ec9df5a8d5bfb89e31 (/Users/brettpreston_macmini/Buildo-wt-board). Read-only. I wrote no files and ran no tests, hooks or generators. I ran read-only git, `rule-lists.mjs resolve`, one in-memory `node -e` that reads the length of `git ls-files`, and one in-memory `node -e` that read the rules[] of two prereg files.

## 1. Rules quoted first
- **RR-0805**, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4236 (heading) and :4237: "I believe we do have a small fix for items that dont invlove compliance etc. outside frontend or backend. This quick fix you mentioned doesnt seem like protocol".
- **RR-0539**, same file :2783: "A small fix card through a lane: the three one-line changes, the full suite". This is the small-fix path. task-471 ran it (fix commit 96746d68d).
- **Spec 08**, docs/specs/00-architecture/08_agents.md:500: "Every lock is proven in BOTH directions". :528: "Red tests first, then the code, through the real hooks." :366 (task-470 note): a TEST_ROOT-only fix with a later station pass skips round 2.
- **Spec 124a**, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:992: "no change adds a tool, field or rule its card or ruling did not name".

## 2. What the code does today
- **Measured on 779161e8e (node, in memory):** `spawnSync('git',['ls-files'],{encoding:'utf8'})` gives status `null`, error `ENOBUFS` and a cut-off stdout of 1,114,112 characters for the plain call (register-locks-resolve :88) and 1,114,072 for the -z call (mcbylaws-frontend :425), each cut at the default 1 MiB; the full lists are about 1.12 million characters and 18.5 thousand paths (1,120,789 plain and 1,120,436 -z, 18,506 paths, measured on the board at 26a0598f).
- **Call 1:** src/tests/surfaces/register-locks-resolve.infra.test.ts:88 `spawnSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })`.
- It runs at module load through `TRACKED = trackedSet()` (:94).
- `expect(r.status).toBe(0)` fails at :89. The whole file errors at collection, so none of its tests run.
- **Call 2:** src/tests/mcbylaws-frontend.logic.test.ts:425 `spawnSync('git', ['ls-files', '-z'], { cwd: REAL_ROOT, encoding: 'utf8' })`.
- It is the `tracked` list of describe C2. Two assertions read the cut-off list and fail:
  - the dead-glob assertion `deadGlobLines(real, tracked)` at :444;
  - the planted stale-pending assertion at :454.
- :452 and :457 pass on either list.
- **Station record:** ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (tip 7fec3208e, lane mcapp499) records:
- suite rc=1, and every other station step rc=0;
- mcbylaws-frontend.logic.test.ts `failed=2` (the two C2 tests above);
- register-locks-resolve.infra.test.ts `failed=0 (file-level error: expected null to be +0)`.
- **The form for the limit:**
- 96746d68d added `maxBuffer: 64 * 1024 * 1024` as the last option of the call.
- The same value is already on three whole-tree `ls-files` calls in src/tests: spec124-register-locks.logic.test.ts:26, mcbylaws-literal-real-scope.logic.test.ts:16 and surfaces/scope-fence.logic.test.ts:106.
- **Census:** the whole-tree `ls-files` calls are six; two are this card's, four already carry the 64 MB limit (spec124-register-locks.logic.test.ts:26, mcbylaws-literal-real-scope.logic.test.ts:16, surfaces/scope-fence.logic.test.ts:106, surfaces/nav-tab-switch.logic.test.ts:107 through the git helper at :103); the others are limited to a folder or glob and are not touched. The count of 19 is not relied on.

## 3. The change (one line in each file)
- register-locks-resolve.infra.test.ts:88:
- Before: `{ cwd: ROOT, encoding: 'utf8' }`
- After: `{ cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }`
- mcbylaws-frontend.logic.test.ts:425:
- Before: `{ cwd: REAL_ROOT, encoding: 'utf8' }`
- After: `{ cwd: REAL_ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }`
- Nothing else in either file changes.
- **Fence:** the default limit is an omission, not a reason. No commit to either line gives one.
- **Survive pin:** handbook-rule-map.logic.test.ts:264 reads `FLIP_PENDING` out of the register-locks file's text, and that text does not change.

## 4. Gate doors the two paths open (mcbylaws/protected-paths.json; matcher scripts/analysis/mcbylaws/paths.mjs `globToRegExp`)
- **register-locks-resolve.infra.test.ts** matches `frontend` `src/tests/surfaces/**`. It is not layer23 and not protected. A commit touching it needs three things:
- arm H: mcbylaws/APPROVED in the parent tree. It is tracked at 779161e8e.
- arm C: a `McFrontend-Task: MF-n` trailer, whose newest prereg-MF-n-k.json is in the PARENT tree with every rule RULED (cite-arms.mjs:147-171).
- arm P: docs/reports/panels/MF-n.json in the commit's own tree (panel.mjs:70-85).
- Ruled (plan grounder round 1): reuse MF-98, as the suite repair b5286d4e5 reused MF-93 on this same file; no fresh id and no operator word needed.
  - MF-98 is the last MF id on this file (task-367: 9f47c3454, d5e3695b9).
  - prereg-MF-98-1.json rules are FE-09, FE-10, FE-16 and FE-36, all RULED in Spec 135.
  - docs/reports/panels/MF-98.json exists.
  - Reusing it adds no path to the Files line.
- **mcbylaws-frontend.logic.test.ts** matches `protected` `src/tests/mcbylaws-*`.
- It does NOT match layer23 `src/tests/**/bylaw*`: that regex is `^src/tests/(?:[^/]+/)*bylaw[^/]*$`, and the file name starts "mcbylaws". So no McBylaws-Task, prereg or panel record is needed. That is unlike bylaw-switchboard-confidence, which is layer23.
- It is listed PROTECTED in the pre-push summary, and the push asks the owner `y` at the tty (gate.mjs:568-584). The push is the operator's.

## 5. Tests
- **No new test.** No count or pin moves.
- **Red, test level:** the station fail file ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (tip 7fec3208e, lane mcapp499 worktree, built on the board tip): mcbylaws-frontend.logic.test.ts failed=2 (the two C2 tests, :444 and :454) and register-locks-resolve.infra.test.ts a file-level error 'expected null to be +0' (:89). The lane does not run the test files: lane-guard B6 refused that form on task-471 (docs/reports/lanes/2026-11-28/BL-MCFIX471/REPORT.md:7).
- **Red, call level, on the lane base:** a read-only in-memory node run of the two calls, each with the default buffer and with maxBuffer 67108864. Expect, default: status null, error ENOBUFS, stdout cut at 1,114,112 (plain) and 1,114,072 (-z); 64 MiB: status 0 and the full list. Stop if the default call returns status 0 (the tree is under 1 MiB and the card is moot).
- **Green:** the pre-commit related run on the work commit over the two files, 0 failures; then `bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>`; then the station suite on the board tip (step 8) is acceptance #3.
- **Survive-the-fix:** every other test in the two files is green both ways.

## 6. Order of work
1. Record the plan with the backlog CLI. Launch: `node scripts/analysis/backlog-lane.mjs --task task-513 --lane mcfix513`.
2. Red (section 5): run the in-memory node check of the two calls with the default and the 64 MiB buffer and keep its output for the card; cite the station fail file as the test-level red. Do not run the test files.
3. Make the two edits (section 3). Confirm in memory that each call with the 64 MiB buffer returns status 0 and the full list; green at test level is the pre-commit related run at step 4 and the station at step 5. `git diff --stat` shows 2 files, 2 insertions, 2 deletions.
4. Add the red and green evidence to the card with the backlog CLI. Make one commit of the two files and the task file through the real hooks:
 - Subject: `fix(135_mcfrontend_decisions_register): the two whole-tree file-list tests take the 64 MB output limit`
 - Trailers: `Task: task-513`, and `McFrontend-Task: MF-98` (grounder ruling, round 1: reuse is compliant).
 - Scope: 135 owns register-locks (its SPEC LINK and its last two commits). It has also been used once on mcbylaws-frontend (scope history there: 8× 128, 1× 133, 1× 135).
 - Body: names no FE-, M-, R- or INV- id.
5. Station suite on the lane tip: `bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>`.
6. Output review: one code-review lens on the whole diff, not split. Then the output grounder. Round 2 is skipped (test-only fix with a station pass, 08_agents.md:366).
7. Close task-513 (records only). Fold onto wf2/board.
8. Station suite on the board tip. That pass is acceptance criterion 3, and it unblocks task-499's review.

## 7. Rule lists
`resolve --files "<the Files line>" --type fix --letter 1` (m-3 is "[1]") gives:
- surface-136 §2 Rules (surfaces row);
- eng-all (tests row);
- plan-protocol;
- inc-1;
- ms-1.
`exempt` and `unmatched` are empty. All are `output_off` for a fix task (rule-lists.json:262).

## 8. Out of scope
- The fourteen folder-limited `ls-files` calls.
- The three calls that already have the limit.
- Any other option, test or file.
- A new MF id, prereg or panel record.
- Out of scope: a status or timeout check on either call, recorded as one line on task-509.

## Known traps
1: not applicable, no test is added or removed and no count or pin moves in either file
2: not applicable, no generated output moves; the change is one option on one line in two test files
3: applies, section 6 step 4 (the body names no FE, M, R, INV or BOOT-1 id; FE ids would also trip arm C's cite-not-in-rules)
4: applies, section 2 and 4 (every cite re-read at 779161e8e; no live lane branch, mcapp499 included, changes either file)
5: not applicable, no page-table key is added or removed by an output-buffer option in two tests
6: not applicable, no new file is created anywhere, so no chk3 ledger row can be owed
7: applies, section 5 (the only red tests are the two files named on the Files line; the grep census in section 2)
8: not applicable, the change adds no flag and reads no new data source; it only lifts a buffer
9: not applicable, no golden or capture is touched by this change to two test call options
10: applies, the Files line stays in the Description only and this plan does not repeat it
11: not applicable, no tool-written round record is part of this one-commit test fix
12: not applicable, no UI changes; both paths are test files under src/tests
13: not applicable, no no-value or placeholder copy is written or changed by this fix
14: not applicable, no earlier fold carried an item to this new card (task-513 is fresh, no review yet)

Plan review round 1: 6 folded, 3 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-513/GROUNDER-PLAN.md; triage docs/reports/reviews/task-513/TRIAGE-PLAN.md
reality-check#1 MED folded cite the station fai
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-05 (M-246, prior text kept; RR-0805 · task-513 · Backlog; operator, verbatim: "This quick fix you mentioned doesnt seem like protocol")

2026-12-05 taken on the board at lane launch (lane mcfix513, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix513, branch wf2/mcfix513), RR-0240

2026-12-05 lane mcfix513 red (call level, in-memory node on base 70e20d9ba): git ls-files default buffer status=null ENOBUFS stdout 1,114,112 (18,350 paths, cut); -z default status=null ENOBUFS stdout 1,114,072 (cut); with maxBuffer 64 MiB both status=0, 18,519 paths. Test-level red: station fail file ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (mcbylaws-frontend failed=2; register-locks-resolve file-level error expected null to be +0). Fix: maxBuffer 64 * 1024 * 1024 added at register-locks-resolve.infra.test.ts:88 and mcbylaws-frontend.logic.test.ts:425 (2 files, 2 insertions, 2 deletions). Green: the pre-commit related run on the work commit, then the station suite.

Stage 2 (2026-12-05): station re-run on b6652bbfd PASS (~/Buildo-scratch/push-station/pass/b6652bbfdcd45a70b3e244c3d40c97f0306dde28.pass); run 1 FAIL was backlog-lane.logic.test.ts B2 ENOENT only. Output review round 1: code-review lens unsplit on the whole diff, 2 findings (1 MED, 1 NIT) in docs/reports/lanes/2026-12-05/mcfix513/FINDINGS.md; grounder owed.

Stage 3 close (2026-12-05): AC1 evidence: work commit b6652bbfd changes exactly register-locks-resolve.infra.test.ts:88 and mcbylaws-frontend.logic.test.ts:425 (maxBuffer 64 MiB, the task-471 form), confirmed in the grounder Validation section. AC2 evidence: red = red-call-level.out on base 70e20d9ba (default buffer status null ENOBUFS) and ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (the two files failing on the board tip, lane mcapp499); green = station run 2 PASS ~/Buildo-scratch/push-station/pass/b6652bbfdcd45a70b3e244c3d40c97f0306dde28.pass; station run 1 (lane copy ~/Buildo-scratch/lanes-20261205/mcfix513/STATION-1.fail) failed only backlog-lane.logic.test.ts B2 (temp fixture ENOENT, unrelated), accepted by the grounder under lane practice 4. AC3 stays open: the station on the board tip that holds this fix belongs to the orchestrator after the fold. Findings out-code-review#1 (LOW) and #2 (NIT) piled; a line naming them and the B2 ENOENT is owed on task-509 (orchestrator).

2026-12-05 acceptance criterion 3: the push station suite PASSED on the board tip 712777a37 (the fold of this card), pass file ~/Buildo-scratch/push-station/pass/712777a37dcc3bd3a98ff8cd57f48fef240d17f9.pass; run by the orchestrator after the fold. The MF-98 queue row carries its dated note for the reused id.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Work commit b6652bbfd: the two whole-tree git ls-files calls (register-locks-resolve.infra.test.ts:88, mcbylaws-frontend.logic.test.ts:425) pass maxBuffer 64 MiB; commit hook green; station PASS on b6652bbfd (tip d3ca67d6c) after one re-run of an unrelated temp-folder failure. Output review round 1: code-review lens, 2 findings, both CONFIRMED by grounder Heron-Rule-O513 as LOW and NIT, recorded (pile), no change to the work. AC3 (station on the board tip) open for the orchestrator after the fold.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-05/mcfix513/GROUNDER.md; triage docs/reports/lanes/2026-12-05/mcfix513/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
