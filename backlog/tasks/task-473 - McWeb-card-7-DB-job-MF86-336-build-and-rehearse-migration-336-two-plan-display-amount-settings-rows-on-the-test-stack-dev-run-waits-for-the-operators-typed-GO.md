---
id: TASK-473
title: >-
  McWeb card 7 DB job MF86-336: build and rehearse migration 336 (two plan
  display-amount settings rows) on the test stack; dev run waits for the
  operator's typed GO
status: RUNNING
assignee:
  - '@lane-BL-DBJ336'
created_date: '2026-11-28T14:31:00Z'
updated_date: '2026-11-28T14:31:00Z'
labels:
  - McWeb
milestone: m-2
dependencies:
  - TASK-466
references:
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
type: record
ordinal: 167210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
DB job for task-466 (McWeb card 7; queue row MF-86): build job folder ~/Buildo-scratch/dbjobs/MF86-336 in the existing job form (models MF47-322 for settings rows and today's MF51-335; shared parts ~/Buildo-scratch/dbjobs/_common and _gen) for migration 336 (two logic_variables rows: parcel_tool_price_display_basic and parcel_tool_price_display_pro), pinned on the lane's commit dec69974e (branch wf2/mcweb466), and rehearse it end to end on the local test stack with the real hooks, including the card's database test src/tests/db/text-settings.db.test.ts, then r-restore and REHEARSAL.pass. Rule: Spec 08 section 11.8 step 7 (docs/specs/00-architecture/08_agents.md:533, MCINC-7). The dev run is the operator's own typed GO and is never run by a lane. Record-only card: no repo file changes; no new tool.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Job folder MF86-336 built from the shared parts, blocks hash-pinned, pin commit dec69974e
- [ ] #2 Rehearsal on the test stack passes end to end with hooks rc 0 and the database test green; REHEARSAL.pass written; test stack restored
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
2026-11-28 taken on the board at lane launch (lane BL-DBJ336, worktree /Users/brettpreston_macmini/Buildo-wt-dbj336, branch wf2/dbj336), RR-0240
<!-- SECTION:NOTES:END -->
