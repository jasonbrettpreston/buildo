---
id: TASK-495
title: >-
  McEngine card B: the pitched fitted house for Options 1, 3 and 4, built on the
  shared fitted family
status: LATER
assignee: []
created_date: '2026-12-03T14:51:00Z'
updated_date: '2026-12-03T14:51:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
milestone: m-3
dependencies:
  - TASK-494
priority: high
type: build
ordinal: 188210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: a fitted house for the pitched roof. Option 1 (detached house, pitched roof) gets real From above and From the side figures in place of Not yet available, and Options 3 and 4 get fitted figures from the same roof as their headline size when the pitched form leads. Built as pitched copies of the shared fitted family (card A, MB-115), so nothing is re-derived.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0707 "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds. ..." RR-0708 "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan". The three readings he ruled yes (study section F, questions 1 to 3): (1) a smaller pitched house keeps its stored roof slope and lowers its peak; (2) at the fitted footprint the attic is counted by the same By-law 569-2013 10.5.40.40(1) rows as today, and storeys show as wall storeys plus the attic when it counts; (3) on lots with no floor-area limit the maximum pitched shape is itself the fitted house. These amend FD-2 (a) and condition C7 of 2026-11-12 ("pitched keeps its shape, so there is no pitched fitted row"; Spec 78).

The study and the validation the plan must use: ~/Buildo-scratch/lanes-20261203/fitted-all/STUDY.md (sections A, B, C and E, card B) and ~/Buildo-scratch/lanes-20261203/pitched-fit/VALIDATION.md.

Scope:
1. Pitched copies of the fitted family, tagged for the pitched run, reading the pitched floor area.
2. Two per-run input rows the family reads: the upper plate (flat: the set-back plate; pitched: the attic floor) and the roof allowance (flat: the parapet; pitched: the roof rise to the peak at the kept slope).
3. The attic recount at the fitted footprint, the total storeys with the attic, and the height to the peak; closed form under ruling (1).
4. Uncapped lots: the maximum shape is the fitted house, under ruling (3).
5. Each new reading: a switchboard reading row with confidence and evidence; McProof answer key lines on the golden lots; labels.
6. Spec 78 and Spec 69a dated notes amending FD-2 (a) and C7, quoting the rulings verbatim.
7. The family lock and the work-count guard of card A extended to the pitched copies.

Two checks the operator named (RR-0708), carried by the plan and by both review stages:
- Reality check: each pitched figure is a buildable pitched house on real golden lots (storeys times footprint plus counted attic reaches the pitched floor area; the peak is within the height limit; the main walls within their limit), compared with the Option 2 figures and the pitched run's own stored rows.
- Report-line check: a table naming, for each new row, exactly which report option and line reads it, and for Options 3 and 4 that the headline and the fitted rows come from the same roof on every lot.

Not in scope: the report page bindings (task-491 shows Not yet available for Option 1; a page card binds after the dev re-run); the laneway suite, the six-unit houseplex, renovation; any migration; the dev re-run itself (rehearsal, then the operator's typed GO).

Depends on: card A (the shared family, the lock test and the guard).

Queue row: MB-116 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the plan measures it; about 80,000 characters of diff per review part, two parts at most, no phases; the plan says where to cut if it is over.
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
