---
id: TASK-354
title: >-
  MOBILE.CI-1 Mobile CI baseline on the pushed tip: 3 test files fail (lot map
  goldens, lot map page behaviour, report goldens), 5 of 777 tests
status: OPERATOR
assignee:
  - '@lane-BL-MOBILECI'
created_date: '2026-11-19T21:37:00Z'
updated_date: '2026-12-25T03:53:00Z'
labels:
  - McFixReborn
milestone: m-1
dependencies: []
references:
  - docs/reports/lanes/2026-11-20/BL-MOBILECI/REPORT.md
  - docs/reports/lanes/2026-11-20/BL-MOBILECI/TRIAGE.md
  - docs/reports/lanes/2026-11-20/BL-MOBILECI/causes.md
type: build
ordinal: 54012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope now: find the cause of each failure and fix it. GitHub Mobile CI run 44619210752 on wf1/mb-rulings at 78f552fbb (log saved: ~/Buildo-scratch/lanes-20261119/inc1b/mobileci/run-44619210752.log): __tests__/lotMapScreens.golden.test.ts (TypeError reading 'children'), __tests__/lotMapPage.behaviour.test.tsx (Continue reads Choose a lot and is disabled; map props; unlinked message), __tests__/reportScreens.golden.test.ts (MF-48 mobile REPORT props goldens T1 expected 18 received 65; T3). The mobile tests are not run by the commit hook nor the push station; the operator ruled they run by the GitHub job's manual trigger. Files: mobile/__tests__/, mobile/src/, scripts/surfaces/

Grounded: the work is on origin at 247026905, 9ec753794, c35105324 (origin/wf1/mb-rulings 53cee2dbf); the close check refuses BUILT or DONE here: leg 3, no lane report folder holds a TASK file naming task-354 (check-lane-close.mjs:841; docs/reports/lanes/2026-11-20/BL-MOBILECI exists without one); leg 2 passes (launch commit 0fa1e0a64 on the board first-parent chain); no dead label; see the dated note of 2026-12-24 (task-583).
Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled (UNVERIFIED route, a grounder rules it under RR-0672).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 each of the 5 failing tests has a stated cause with file:line and the commit that introduced it
- [x] #2 the fix is committed; Mobile CI green on the pushed branch is the proof (run id recorded)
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
1. Cause per failing case with file:line and commit (causes.md; 18 cases, none a code defect). 2. Fix the stale pins and wrong tests without weakening a check; regenerate the five report golden props members with the binding's own output; dated comments. 3. Review round r1 (plan and diff), TRIAGE.md. 4. Commit; checks before and after; grounder owed; AC2 waits for the Mobile CI run after the next push.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-19 taken on the board at lane launch (lane BL-MOBILECI, worktree /Users/brettpreston_macmini/Buildo-wt-mobileci, branch wf1/inc1b-mobileci), RR-0240

2026-11-20 taken on the board at lane launch (lane BL-MOBILECI, worktree /Users/brettpreston_macmini/Buildo-wt-mobileci, branch wf1/inc1b-mobileci), RR-0240

2026-11-20 lane BL-MOBILECI: Mobile CI run 44741125636 (3a36e8b26): 6 files, 18 of 786 tests. Every case classified, cause with file:line and commit in docs/reports/lanes/2026-11-20/BL-MOBILECI/causes.md; none is a code defect (stale pins and wrong tests; 5 report golden props members regenerated with the binding's own output). No test deleted, skipped or loosened. AC2 waits for the Mobile CI run after the next push. Grounder owed.

2026-12-01 (RR-0660 item 2, operator: the Mobile CI run was green). Recorded run: Mobile CI run 46457949621, conclusion success, 2026-11-30T16:06:11Z, on 70fd0870f, which contains the fix commit 247026905 (git merge-base --is-ancestor). Status corrected from RUNNING to BUILT; no code in this change.

2026-12-01: the status stays RUNNING; the close check refuses BUILT because no lane report folder docs/reports/lanes/<date>/BL-MOBILECI/ names this task. The refusal is not worked around; the status correction is owed through the close path.

Dated note 2026-12-24 (M-246, prior text kept; task-354 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the work landed at 247026905, 9ec753794, c35105324, on origin. The card read RUNNING. It reads OPERATOR because the close check refuses BUILT or DONE here: leg 3, no lane report folder holds a TASK file naming task-354 (check-lane-close.mjs:841; docs/reports/lanes/2026-11-20/BL-MOBILECI exists without one); leg 2 passes (launch commit 0fa1e0a64 on the board first-parent chain). Separate grounder owed (no GROUNDER.md in the lane folder). Its AC2 Mobile CI run is recorded in the note of 2026-12-01 (run 46457949621, success, on 70fd0870f). The route is the operator's point 1 on task-583.

Dated note 2026-12-25 (M-246, prior text kept; task-354 · Backlog card · task-588 · lane mcold588; RR-1403, operator, verbatim: 'need to review the 15 of the 22 old cards with a seperate checker', first clause of his message): separate checker Old-Card-Checker-A (read-only, ran no test, 2026-12-24; text unchanged at docs/reports/reviews/task-588/CHECKER-A.txt, sha256 b5077c9bf0ba) rules SOUND, no open item. Fixed or met: K4 and F-1, the props goldens' off-by-default write mode (mobile/__tests__/reportScreens.golden.test.ts:33, task-532); F-2, the legal-line placement replaced in Spec 100 (docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:191, task-389); K1 and K2 present (mobile/__tests__/parcelScreens.golden.test.ts:393 and :127); R1 and R5 rejected; AC1 met. Not settled by the checker: the green Mobile CI run 46457949621 (AC2, UNVERIFIED by reading); whether the old 'min-h-[44px]' literal at mobile/__tests__/reportScreens.golden.test.ts:354 matches the current helper message. Ruled by class, not one by one: the checker ruled the named, HIGH, MED and code-level findings against today's code; the other N lens findings of this card were ruled by class or not read (N UNVERIFIED: the lane folder docs/reports/lanes/2026-11-20/BL-MOBILECI holds no FINDINGS file, only TRIAGE.md with the lane's own KEPT and REJECTED items; the checker stated none). The findings were folded as KEPT or REJECTED by the lane itself, never by a separate checker. The card sits at OPERATOR only because of close-check leg 3 (no TASK file naming it in the lane folder). Earlier review outside the repo: none found. The 'Separate grounder owed' of the task-583 note is answered in part by this separate checker; the close check's own GROUNDER.md is still absent. Cites read at board head 75455b5c5 (lane head fb0039071; no code file changed between); drift marked where a line moved. Status unchanged; this note does not mark the card BUILT or DONE.
<!-- SECTION:NOTES:END -->
