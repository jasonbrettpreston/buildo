---
id: TASK-137
title: >-
  R6-TEXT Renovation display words registered in the shared text registry:
  needs_input,...
status: DROPPED
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-20T16:32:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:R6-TEXT
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:AV3
  - comp:BLD
  - comp:HS
  - R09
  - LANE-REPORT
milestone: m-8
dependencies:
  - TASK-122
  - TASK-97
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-TEXT
  - src/lib/surfaces/report/core.ts#L346 sha256=342b808e2d27
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L418 sha256=4153d4a4b736
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 1070
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: R6-TEXT Renovation display words registered in the shared text registry: needs_input, update_pending, not_applicable reason (no_coa_form), the six renovation ids; one commit, no second generator

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: [object Object]

Plan text at the snapshot: WAITING on inc1-2:T1 and 6c.6
landingPush: push 7
slicePart: (4) display text
who (plan text): lane
merged-into: task-138
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-20 (orchestrator; RR-1222, operator, verbatim: "1 yes", answering "Fold task-137 into task-138, then Card B?"; RR-1219, operator, verbatim: "Look at task 137,138 and card B together and determine the optimal path."; RR-1218; RR-0544 larger cards; RR-1018; the earlier notes are kept): DROPPED, merged into task-138. Nothing was built here. The words this card named are built on task-138, which the operator ruled larger (RR-1222). They are the six renovation names as the phone mock v24 spells them (Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning), the chip words, the tile suffixes, the house question and form words, "Existing house", "Add details", the field and error words, and "Not yet evaluated" for a waiting renovation value (one phrase, RR-1198). The separate needs_input and update_pending words of this card are not built: the mock draws neither, and the waiting is the form. The not_applicable reason no_coa_form stays as the stored status of the three renovation options that will have no Can you build bigger? block (Gut job and the two basement options). The source for the drop is RR-1222 item 1, the plan of ~/Buildo-scratch/plan-phone-adoption-20261216, and the grounder Sonnet-Ground-Reno-Mock. The Description gets the line merged-into: task-138 and the status is DROPPED (the form of 13b5921e2), and task-138 loses TASK-137 from its dependencies, by the card tool, in one board commit that is followed by the station.
<!-- SECTION:NOTES:END -->
