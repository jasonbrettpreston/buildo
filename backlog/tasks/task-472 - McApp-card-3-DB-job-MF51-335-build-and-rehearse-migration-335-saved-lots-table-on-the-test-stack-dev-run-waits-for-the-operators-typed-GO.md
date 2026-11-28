---
id: TASK-472
title: >-
  McApp card 3 DB job MF51-335: build and rehearse migration 335 (saved lots
  table) on the test stack; dev run waits for the operator's typed GO
status: RUNNING
assignee:
  - '@lane-BL-DBJ335'
created_date: '2026-11-28T14:16:00Z'
updated_date: '2026-11-28T14:16:00Z'
labels:
  - McApp
milestone: m-2
dependencies:
  - TASK-269
references:
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
type: record
ordinal: 166210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
DB job for task-269 (McApp card 3, saved lots; queue row MF-51): build job folder ~/Buildo-scratch/dbjobs/MF51-335 in the existing job form (model MF19-324; shared parts ~/Buildo-scratch/dbjobs/_common and _gen) for migration 335 (table user_tracked_lots), pinned on the lane's server commit 4b1482035 (branch wf2/mcapp269), and rehearse it end to end on the local test stack with the real hooks, including the card's database test T1 (src/tests/db/user-tracked-lots.db.test.ts) and db:generate, then r-restore and REHEARSAL.pass. Rule: Spec 08 section 11.8 step 7 (docs/specs/00-architecture/08_agents.md:533, MCINC-7): every DB job is rehearsed on the test stack before the go; the dev run is the operator's own typed GO and is never run by a lane. Source of the need: task-269's plan (PLAN-269-v6, DB section) and the lane's stop report ~/Buildo-scratch/lanes-20261128/BL-MCAPP269/REPORT.md. Record-only card: no repo file changes; outputs are the job folder, REHEARSAL.pass, the rehearsal logs and the generated-schema diff handed to lane BL-MCAPP269. No new tool: the existing job blocks are used unchanged.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Job folder MF51-335 built from the shared parts, blocks hash-pinned, pin commit 4b1482035
- [ ] #2 Rehearsal on the test stack passes end to end with hooks rc 0 and T1 green; REHEARSAL.pass written; test stack restored (r-restore)
- [ ] #3 RUN.md gives the operator's dev commands; nothing is run on dev by a lane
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
2026-11-28 taken on the board at lane launch (lane BL-DBJ335, worktree /Users/brettpreston_macmini/Buildo-wt-dbj335, branch wf2/dbj335), RR-0240
<!-- SECTION:NOTES:END -->
