---
id: TASK-521
title: 'The summary section: the This-lot box and the phone options sheet'
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
priority: medium
type: build
ordinal: 1011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Card M, a summary-section card under the operator's ask RR-0864 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: "If we need multiple cards - let's build it by section - summary, lot information, section 1 etc."; the planner check of card F ruled RR-0693 met by those words, ~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2; recorded as the orchestrator's reading in RR-0871). Split out of card F (task-518), which measured too big for one card. Lane LANE-REPORT (McFrontend). Parent: task-518; this card runs after it.

What it brings: the right-rail "This lot" box (lot size, frontage × depth, zone, All lot details; shown at 1100 px and wider in draft v3, B-current.html :76, :270-272, :299) and the phone "8 Possibilities" options sheet. Data stored: parcels.lot_size_sqm, frontage_m, depth_m, zoning_zn_string. Dead task-75 (right rail, options sheet) is the old card for this; its text is carried only where draft v3 still draws it.

Not in this card: everything card F keeps; Sides and the By-laws that apply list (the by-law card); the neighbours' project strip (task-519).

Dependencies: task-518 (parent; runs first). Order: after the push, after task-345, after task-518.
Size: not measured (the planner check guessed 50,000 to 70,000 with no precedent). Not planned yet: the planner writes the plan and the Files line. MF queue id claimed: MF-126.

Learnings of 2026-12-07 this card carries:
- Update what exists; do not build a second structure. The page schema scripts/surfaces/_schema/report-page.json is the one registry (Spec 126:371).
- Start from generated lists: the gap table task-345 prints on the generated schema page.
- Check the real schema (src/lib/db/generated/schema.ts) before writing "not stored".
- The approved design is draft v3, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (RR-0794).
- Every gap this card closes removes its tag in the page schema in the same commit and re-runs report-schema.mjs --write.
- A planner result is checked by a grounder before anything goes to the operator (RR-0359); no question the rulings answer (RR-0839).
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
