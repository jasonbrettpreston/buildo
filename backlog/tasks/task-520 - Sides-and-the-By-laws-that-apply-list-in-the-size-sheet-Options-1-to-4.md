---
id: TASK-520
title: Sides and the By-laws that apply list in the size sheet (Options 1 to 4)
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
priority: high
type: build
ordinal: 1009
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Card B, asked by the operator 2026-12-07 (RR-0871, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task"; RR-0693 met by his ask). Split out of card F (task-518), which measured too big for one card (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). It is the card task-132 line 179 waits for (B9.22). Lane LANE-REPORT (McFrontend). Parent: task-518; this card runs after it.

What it brings: in the size sheet of Options 1 to 4, the Sides row and the "By-laws that apply" list that the approved draft v3 draws (B-current.html :1811 "By-laws (29)"). Data stored: the bylaw_resolution_results view (one row per lot, class and target; schema.ts:3690). Needs a new source kind for that view (binding-sources.json is protected: ledger row, register row and panel, Spec 126:782).

Not in this card: everything card F keeps (Neighbourhood, the lot rows, the version line, the notes and counts); the summary box and the phone options sheet (the summary-section card); the neighbours' project strip (task-519); the "Can you build bigger?" answer (task-188 data).

Dependencies: task-518 (parent; runs first). Options 3 and 4: task-132 builds those sections; the planner states how this card's Options 3 and 4 parts stand on task-132 so the two do not collide. Order: after the push, after task-345, after task-518.
Size: not measured (the planner check guessed 120,000 to 170,000 for this group, by the task-506 precedent). Not planned yet: the planner writes the plan and the Files line. MF queue id claimed: MF-125. Register id: the next free after task-518 and task-519 take theirs (re-read Spec 135 "Next free id" at launch).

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
