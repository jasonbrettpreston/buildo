---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: LATER
assignee: []
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-04T20:57:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
milestone: m-3
dependencies:
  - TASK-508
  - TASK-130
priority: high
type: build
ordinal: 2011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the Layer 3 run counts the scenarios it hides because nothing fits. Spec 78 says a permitted scenario whose principal envelope field is not buildable "is counted (`scenarios_not_buildable`) and never shown as a negative or zero size" (docs/specs/01-pipeline/78_optimal_lot_configuration.md:556) and lists `scenarios_not_buildable` among the records_meta counters (:1295). No code counts it today: the run's counts are status_outside_closed_set, numbers_without_trace, not_buildable_with_value, closure_violations, flags_missing and units_floor_refusals (scripts/lib/compute/compute-maxbld-scenarios.js:321, :336; the core counts list at scripts/lib/compute/maxbld/catalogue.js:15), and a search of scripts and src finds scenarios_not_buildable only in spec text (task-130 plan review round 1, grounder Hazel-Rule-M2, conflict ids plan-compliance-agents-s5-1to3#1, plan-compliance-bylaw-133-p2#5, plan-compliance-inc-3#1, plan-compliance-ms-3#1, plan-compliance-step-132#4, plan-compliance-surface-136#5, plan-error-paths#4; docs/reports/reviews/task-130/GROUNDER-PLAN.md).

Why this card exists (successor of task-130, replaces the part cut from it): task-130 makes a houseplex with fewer than 2 units not buildable, so the option is hidden. The operator ruled that task-130 only hides the row and that the count is its own engine card. RR-0758 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes". RR-0762, operator, verbatim: "Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes".

Scope (to be settled by this card's own plan review; nothing here is a plan): add the per-run counter of permitted scenarios whose principal envelope field is not buildable, written where the run's other counters are written (records_meta), covering every scenario type and not only the houseplex; tests first, with the houseplex-below-2 lot of task-130 (lot 12389) and one lot narrower than its two side setbacks as vectors; no user-facing number changes (the count is an internal tally for the admin side and the audit); no page file changes.

Not in scope: hiding the row (task-130); any report text for a hidden scenario (task-132); the by-clause count of not-permitted scenarios and the by-reason count of not-evaluated scenarios (Spec 78:1295 lists them; whether they exist is read by this card's planner and, if missing, named as a line, not built here without a ruling).

Depends on: task-130 (the houseplex floor must be folded first: this card counts what task-130 hides, and both edit the Layer 3 run's files).

Lane: engine (LANE-ENGINE), McBylaws queue; a queue row id is claimed by the orchestrator before the plan grounder runs. Priority high (RR-0762). The optimization label is owed after this card's plan review passes (RR-0695; RR-0762 "ensure it is optimized").

Files: scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js (the planner confirms and completes this line, with the tests, before lock)
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The run writes scenarios_not_buildable as Spec 78:556 and :1295 name it, for every scenario type
- [ ] #2 Tests first: the houseplex-below-2 lot and a lot narrower than its side setbacks are counted once each; a buildable scenario is not counted
- [ ] #3 No user-facing number and no page file changes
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
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-507 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

2026-12-04 RR-0786 a (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator rules that this card builds all five Spec 78 P5.11 scenario counters (scenarios_computed, scenarios_permitted, scenarios_not_permitted by clause, scenarios_not_buildable, scenarios_not_evaluated by reason), so one overnight capture covers them. The two breakdown counters (by clause, by reason) are DESIGNED in the plan first; if they do not fit the census pass or the size bound they come back to the operator. Plan v1 (~/Buildo-scratch/lanes-20261204/planners/raw-507-v1.txt) is superseded on scope: plan v2 owed, then plan review. The capture is a second overnight test-stack run with its own tracking card and start-time ruling; it also records task-130's 4 rows per lot.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-507 · Backlog; operator, verbatim: "This is approved as well.")
<!-- SECTION:NOTES:END -->
