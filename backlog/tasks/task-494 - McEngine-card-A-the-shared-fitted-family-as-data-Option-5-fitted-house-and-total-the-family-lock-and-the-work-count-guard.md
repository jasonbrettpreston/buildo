---
id: TASK-494
title: >-
  McEngine card A: the shared fitted family as data, Option 5 fitted house and
  total, the family lock and the work-count guard
status: LATER
assignee: []
created_date: '2026-12-03T14:51:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 187210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: one shared fitted family of rows that every report option reuses, proven first on Option 5 (garden suite plus detached house). The report gets Option 5's fitted house (storeys, footprint, depth, height, rear yard, wall storeys, main wall height) and its house-plus-suite total. A lock test keeps every copy of the family equal to the flat formulas with only its declared inputs swapped. A work-count guard fails if an added option multiplies the compute work, so the report stays ready inside the 40 second loading animation as options are added.

type: build

Files: (set at the plan stage)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0707 "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds.  How can we better optimize this card for all the future options - we build with this in mind - I'm not sure if we approach 1 option every time or attempt all of them at once.  Let's resolve this before adding a new card." RR-0708 "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan" (item 4: card A first, then card B, Options 6 to 8 on their own increment cards).

The study the plan must use: ~/Buildo-scratch/lanes-20261203/fitted-all/STUDY.md (sections A, B, C and E, card A).

Scope:
1. The fitted family declared as data: the row ids and, per run, the substitution table (which input each copy reads). Tagged copies in scripts/seeds/bylaw/layer3-catalogue.json in the existing per-run pattern; no new engine path.
2. The family lock test, written first: every copy equals the flat row after its declared substitutions only.
3. Option 5: the fitted rows on the three garden-suite types, reading the split's chosen depth and the main floor area with the suite, read once at the chosen candidate (never inside the per-candidate search).
4. Option 5 total: the house plus suite row (MF-107 names it as the missing stored total).
5. split.js emits its output list from the declared list in building-types.json (split.outputs) instead of the six hard-coded fields.
6. The work-count guard, in the form of the task-82 count tests: per lot, the split's evaluated count and rows times runs stay within a declared bound. No wall clock.
7. Each new stored row: its switchboard reading row with confidence, its McProof answer key lines on the golden lots, and its label.

Two checks the operator named (RR-0708), carried by the plan and by both review stages:
- Reality check: each new figure is accurate and corresponds to its option (worked on real golden lots, next to the existing Option 2 figures and the split's own outputs).
- Report-line check: a table naming, for each new row, exactly which report option and line will read it (scenario, report-page.json part, brief), and which lines read each existing fitted row today; any line whose headline and fitted rows come from different roofs or options is named (the Options 3 and 4 case in the study).

Not in scope: the pitched rows (card B); the report page bindings (the page cards bind after the dev re-run); the laneway suite, the six-unit houseplex and renovation (their own increment cards add their family rows); any migration; the dev re-run itself (its own database step: rehearsal, then the operator's typed GO).

Queue row: MB-115 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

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
