---
id: TASK-522
title: 'The Options 1 and 2 size sheet: lot rows, version line, notes and counts'
status: LATER
assignee: []
created_date: '2026-12-07T18:32:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
priority: high
type: build
ordinal: 1012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Card S, a section card under the operator's ask RR-0864 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: "If we need multiple cards - let's build it by section - summary, lot information, section 1 etc."). Split out of task-518 by its plan grounder's ruling (Godwit-Rule-P518, docs/reports/reviews/task-518/GROUNDER-PLAN.md note (a) and findings plan-compliance-mobile-90#3, plan-compliance-ms-1#2, integration#8): task-518's plan was three review parts guessed at 180,000 to 235,000 characters against Spec 137 section 7.1 (about 80,000 per part, two parts at most; a larger piece is its own card). Lane LANE-REPORT (McFrontend). Parent: task-518; this card runs after it. task-520 runs after this card.

What it brings: commits C2 and C3 of PLAN-518-v2, the Options 1 and 2 "Max build size" details sheet as the approved draft v3 draws it (RR-0794): the lot rows (Heritage, Ravine, Corner lot, Buildable width), Front yard with "(estimated)", the version line, the fixed notes and the exception note, and the two counts. task-518 keeps C0 and C1 (footer and lot information: Neighbourhood, the City lot record row, the phone copyright, the new source kind).

Not in this card: what task-518 keeps; Sides and the By-laws that apply list (task-520); the This-lot box and the phone options sheet (task-521); the neighbours' project strip (task-519); Options 3 and 4 (task-132).

Dependencies: task-518 (parent; runs first). Order: after the push, after task-345, after task-518.
Size: not measured (the task-518 plan guessed 55,000 to 75,000 for C2 and 35,000 to 50,000 for C3). Not planned yet: the planner moves the C2 and C3 text of PLAN-518-v2 here with the grounder's folds; the plan gets its own plan review. MF queue id claimed: MF-127.
<!-- SECTION:DESCRIPTION:END -->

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
