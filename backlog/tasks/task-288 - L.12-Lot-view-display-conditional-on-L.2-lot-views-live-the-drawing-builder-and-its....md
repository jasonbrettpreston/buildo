---
id: TASK-288
title: >-
  L.12 Lot-view display (conditional on L.2 lot views live): the drawing builder
  and its...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T15:00:00Z'
labels:
  - L
  - plan:L.12
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:BLD
  - comp:HS
  - comp:DN
milestone: m-13
dependencies:
  - TASK-275
  - TASK-285
  - TASK-122
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#L/L.12
  - >-
    ~/Buildo-scratch/lanes-20261117/avail-report/REPORT-AVAILABILITY.md#L191
    sha256=65e22b9b393a
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/L/SITTING.md#L37
    sha256=0bc1270663e9
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md#L9
    sha256=7322be02ce86
documentation:
  - backlog/docs/increments/doc-14 - Increment-L-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 14017
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: L.12 Lot-view display (conditional on L.2 lot views live): the drawing builder and its wiring for lotview.above (B17), reading the stored parcel_lot_view rows through the MF-14 renderer; designed, NOT-BUILT

when: L.3 DONE
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED (no source figure; size at the build pass)

Plan text at the snapshot: CONDITIONAL on L.2, L.3 (rulings)
landingPush: push 12 (L.11), only if lot views are live
slicePart: (3) page section and binding (lot views)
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
Dated note 2026-12-20 (orchestrator; RR-1018; RR-1225; plan ruling Sonnet-Pre-554): the drawing builder for lotview.above also serves the six renovation option sections (o7, o9 to o13), reading the existing footprint and the new part from the stored rows; task-554 places the lotview parts on them and they draw nothing until the builder is wired.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1176 (2026-12-16), operator, verbatim: "Lot views in report - yes"; adoption plan revision 9, Part 2): the condition this card names, only if lot views are live, is met: lot views are live (RR-1176). The card is no longer conditional on that point. task-255 (L.2, the ruling on lot views) is DROPPED as answered by RR-1176.

Dated note 2026-12-22 (M-246; board record by the orchestrator): the when line no longer names L.2. L.2 is task-255, which is DROPPED in the adoption batch of this date (RR-1176, lot views are in the report), so a when line that waited on it would never be met.
<!-- SECTION:NOTES:END -->
