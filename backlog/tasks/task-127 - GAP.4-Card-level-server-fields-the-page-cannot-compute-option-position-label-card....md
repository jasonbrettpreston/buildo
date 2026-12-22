---
id: TASK-127
title: >-
  GAP.4 Card-level server fields the page cannot compute: option position
  (label), card...
status: DROPPED
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T15:04:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:GAP.4
  - evidence:planned
  - unverified
  - dead
milestone: m-3
dependencies:
  - TASK-122
  - TASK-123
  - TASK-124
  - TASK-332
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.4
  - scripts/surfaces/_schema/report-page.json#L328 sha256=d3410e9b677d
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: medium
type: build
project: McIncrement
ordinal: 4011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: GAP.4 Card-level server fields the page cannot compute: option position (label), card title values (display_label), notes count (disclosure_count), and one version line (the by-law data table version with its date) that also feeds the footer 'Data as of'; the cost-panel Calculated line is dropped (MORNING-DECISIONS.md:682); the Sources sentence stays dropped (no source, brief v4 open item 5); the line 'Building only. Excludes land, permits and design.' is fixed text in See details (CURRENT-REPORT.md:96)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1 day

Plan text at the snapshot: READY: the cost-panel Calculated line is dropped (operator 2026-11-18: costs updated regularly)
landingPush: push 9 with 1.3 (W) / MB-44 F
slicePart: (3) page section and binding / (4) display text
planNote: gaps-r1: status READY: the cost-panel Calculated line is dropped (operator 2026-11-18: costs updated regularly) (Q-GAP-7)
planNote: review-fix: title Card-level server fields the page cannot compute: option position (label), card title values (display_label), notes count (disclosure_count), and one version line (the by-law data table version with its date) that also feeds the footer 'Data as of'; the cost-panel Calculated line is dropped (MORNING-DECISIONS.md:682); the Sources sentence stays dropped (no source, brief v4 open item 5); the line 'Building only. Excludes land, permits and design.' is fixed text in See details (CURRENT-REPORT.md:96) (finding 1-9, 1-8: stale Q-GAP-7 clause; Not included lives in See details)
who (plan text): lane (producer, same tree family as MB-94 c; text in the registry)
element ids delivered: B1, B2, B6, B9, B10, G2, B9.23
merged-into: task-484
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
Dated note 2026-11-19 (M-246, prior text kept; RR-0273 · task-127 · Backlog; operator, verbatim: "this is a shared component")

2026-11-19 RR-0273 (decision-78): the footer is one shared component built by task-332 SRCH.FOOTER; GAP.4 binds its G2 sources-and-data-date line inside it, so this task depends on task-332 (dependency direction corrected by the orchestrator from the R12 question)

- Dated note 2026-12-04 (owed from task-132 and task-130; RR-0694; 2026-11-18 ruling "1y 2y", MORNING-DECISIONS.md:706-707; RR-0794).
- The Option 4 suite disclosure sentence: "Basement suite, inside the walls. Toronto limits a secondary suite to 45% of the house's interior floor area: {X} m² on this lot."
- {X} needs a stored figure. host_interior_sqm and host_interior_pitched_sqm (task-130) times the 45% share is the candidate, picked by the same roof pairing.
- task-130's section 10 sends this disclosure, the M-199 stricter figure and the basement-or-limit-binds disclosure to the page. They are carried here.
- Dated note 2026-12-04 (owed from task-132; RR-0694, RR-0794). The Notes lists of the size sheets, which no option builds today (only reason_text):
- Option 4 "Notes (4)" (B-current.html:1914-1915);
- Option 3 "Notes (6)" (B-current.html:1879-1880), including "4 units share ... of living space (basement included ...)" and "The front yard depth is estimated; a survey confirms it" (the "(estimated)" qualifier on Front yard);
- with the notes count that card already owns.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "2. yes"): this card is the same task as task-484 (task-484 records the join of task-127 with what it contributes and its correction). MERGED into task-484. Carried: nothing beyond what task-484 records (the notes count and the version line sit inside the option cards).
<!-- SECTION:NOTES:END -->
