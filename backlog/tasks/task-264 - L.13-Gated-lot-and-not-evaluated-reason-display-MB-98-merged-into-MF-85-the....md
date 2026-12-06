---
id: TASK-264
title: >-
  L.13 Gated-lot and not-evaluated reason display (MB-98 merged into MF-85):
  the...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-06T19:30:00Z'
due_date: '2026-11-26'
labels:
  - L
  - plan:L.13
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:AV3
  - comp:BLD
  - comp:HS
  - comp:BYL
milestone: m-13
dependencies:
  - TASK-122
  - TASK-257
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#L/L.13
  - >-
    ~/Buildo-scratch/lanes-20261117/avail-details/DETAILS-AVAILABILITY.md#L75
    sha256=be775a5bd717
  - ~/Buildo-scratch/lanes-20261117/inc-plan/L/REVIEW.md#L13 sha256=2d7de99a65ae
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L553
    sha256=548d034beba8
  - scripts/surfaces/_schema/report-page.json#L483 sha256=4d3635bc4e60
  - .cursor/MCBYLAWS-QUEUE.md#L875 sha256=971e020be862
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md#L9
    sha256=7322be02ce86
documentation:
  - backlog/docs/increments/doc-14 - Increment-L-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 14018
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: L.13 Gated-lot and not-evaluated reason display (MB-98 merged into MF-85): the permitted reason sentence in See details for the 39,267 lots gated whole-lot (stored permitted status is not_permitted, so project.ts yields no sentence) and for each not_evaluated reason; words registered in the text registry (6c.8a); the launch call L.4 decides whether this is the disclosure

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED (no source figure; size at the build pass)

Plan text at the snapshot: WAITS L.4 (operator launch call)
landingPush: push 12 (L.11)
slicePart: (3)(4) page section, display text
who (plan text): lane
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
2026-12-06 line from task-507 (plan grounders Cobalt-Rule-P507 and Linden-Rule-P507b, GROUNDER-PLAN.md; RR-0694): a gated lot's stored permission row reads not_permitted:lot_gate:<gate> (scripts/seeds/bylaw/layer3-catalogue.json:231), while the 124a CHAT-140 note (124a:1004) and Spec 78 section 6.6 rule 5 say not_evaluated:<gate reason>. task-507's counters follow the stored row; the word mismatch is this card's to settle.
<!-- SECTION:NOTES:END -->
