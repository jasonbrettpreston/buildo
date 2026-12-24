---
id: TASK-270
title: >-
  LS.5 MF-59 tracked-lots CoA alert delivery (push, email, unsubscribe,
  Account...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T13:36:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.5
  - evidence:planned
  - unverified
  - dep-dropped
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - McAdopt-SwitchOn
milestone: m-13
dependencies:
  - TASK-269
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.5
  - .cursor/MCFRONTEND-QUEUE.md#L444 sha256=56adfa9ae2cd
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LS.5 MF-59 tracked-lots CoA alert delivery (push, email, unsubscribe, Account notification preferences); waits MF-49 and MF-51

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days

Plan text at the snapshot: queue heading LATER; status WAITS
landingPush: launch (see PUSHES.md)
slicePart: launch: tracked lots
who (plan text): lane
dependency not a plan task, dropped: MF-49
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
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): moved to the last increment (launch gate) by the operator's ruling on the Increment 1-C plan.

2026-11-29 (RR-0560, operator: add to a future task): ten optional LOW descriptor pointer edits from the task-269 output review (grounder O269, ids out-code-review-p6#1, p6#2, p6#3, p5#1) were not applied on card 3. Apply them with this card's first descriptor edit: contract_parcels_tracked.descriptor.json sharing answer sole to shared, add surface and consumer mobile_parcel_detail, evidence mobile/app/(app)/parcel-tool/tracked.tsx:25 and [parcelId].tsx:46; add the hook lines of mobile/src/hooks/useTrackedLots.ts to the versioning evidence of the three contracts C-062, C-072, C-073; the same text in scripts/surfaces/_schema/census/contracts.json; then regenerate the surface registry. Exact old and new text: ~/Buildo-scratch/lanes-20261128/BL-MCAPP269/og/FIXES-269-optional.json (re-check each old string against HEAD first; task-265 edits the same descriptor before this card).
<!-- SECTION:NOTES:END -->
