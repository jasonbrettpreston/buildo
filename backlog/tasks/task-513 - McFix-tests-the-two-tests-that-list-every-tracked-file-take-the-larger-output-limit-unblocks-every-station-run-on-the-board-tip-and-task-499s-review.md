---
id: TASK-513
title: >-
  McFix tests: the two tests that list every tracked file take the larger output
  limit (unblocks every station run on the board tip and task-499's review)
status: LATER
assignee: []
created_date: '2026-12-05T15:35:00Z'
updated_date: '2026-12-05T15:36:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
references:
  - decision:RR-0805 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4236
  - decision:RR-0539 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2783
priority: high
type: fix
ordinal: 890
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's ruling RR-0805 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4237, verbatim 'I believe we do have a small fix for items that dont invlove compliance etc. outside frontend or backend. This quick fix you mentioned doesnt seem like protocol'), by the small-fix path he ruled in RR-0539 (:2783, 'A small fix card through a lane: the three one-line changes, the full suite') and that task-471 ran on 2026-11-28. Every station run on the board tip fails: two tests list every tracked file with spawnSync git ls-files through Node's default 1 MiB output limit, and the list is now 1,120,098 characters (18,504 paths), so the call returns ENOBUFS, status null and a cut-off list (measured on the board 2026-12-05: default buffer status null, stdout 1,114,072; with maxBuffer 64 MiB status 0, 18,504 paths). The two calls: src/tests/surfaces/register-locks-resolve.infra.test.ts:88 (expect(r.status).toBe(0) fails at :89) and src/tests/mcbylaws-frontend.logic.test.ts:425 (dead-glob at :444 and stale-pending at :454 read the cut-off list). Red evidence: ~/Buildo-scratch/push-station/fail/0ab7fd94e8f466bba7630d3b88a6e6eac5befbab.fail (lane mcapp499, 2 of 30,697 tests). The fix: each of the two calls passes a larger maxBuffer, as task-471 did for the three history-read tests (commit 96746d68d, the 64 MB limit); nothing else in the two files changes. The other fifteen git ls-files calls in src/tests are limited to a folder and are not touched.
Files: src/tests/surfaces/register-locks-resolve.infra.test.ts, src/tests/mcbylaws-frontend.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each of the two named calls passes the larger output limit, in the form task-471 used, and nothing else in the two files changes
- [ ] #2 Red is shown on the board tip before the change (the two test files fail as in the station fail file) and green after it
- [ ] #3 The push station suite passes on the board tip that holds this fix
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-05 (M-246, prior text kept; RR-0805 · task-513 · Backlog; operator, verbatim: "This quick fix you mentioned doesnt seem like protocol")
<!-- SECTION:NOTES:END -->
