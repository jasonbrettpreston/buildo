---
id: TASK-518
title: >-
  Finish the built report sections: the no-task gaps of the summary, lot
  information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the
  by-law list and the rest)
status: LATER
assignee: []
created_date: '2026-12-07T15:46:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-345
  - TASK-503
priority: high
type: build
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card F, approved by the operator 2026-12-07 (RR-0867 item 1, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; RR-0693 met; cut by section per RR-0864; larger card per RR-0544).

What it brings: the items of the built report sections (summary, lot information, Options 1 and 2, footer) that the approved draft v3 draws and that no card owned. Source list, grounded: ~/Buildo-scratch/lanes-20261207/mcreport345/planner-gap-list.txt as corrected by ~/Buildo-scratch/lanes-20261207/mcreport345/grounder-gap-list.txt; the operator's page https://claude.ai/artifact/TznXkoGMBfSRxz24Z9zj4L.

Items (14):
1. Neighbourhood (About this lot): data stored, parcels.neighbourhood_id joined to neighbourhoods.name (schema.ts :1004, :1137); left to "a later card" by RR-0742 item 2 (task-489 card line 76). Needs a declared field, a read in the page producer and a new member in binding-sources.json (protected: ledger row, register row and panel, Spec 126:782; the FE-64 footer date is the precedent).
2. The right-rail "This lot" box (lot size, frontage × depth, zone, All lot details): parcels.lot_size_sqm, frontage_m, depth_m, zoning_zn_string.
3. The phone "8 Possibilities" sheet.
4. "City lot record" under Lot size.
5. Heritage, Ravine and Corner rows inside the size sheet (Options 1 and 2): the parcels flags.
6. Buildable width (Options 1 and 2): front_rear_wall_width_m.
7. The "Front yard" label and the "(estimated)" marker (Options 1 and 2).
8. Sides (Options 1 and 2): the bylaw_resolution_results view (a new source kind).
9. "Calculated … · by-law data version" (Options 1 and 2): bylaw_resolution_lots.resolved_at and table_version, an existing source; needs a display rule.
10. The "By-laws that apply" list in the size sheet (Options 1 and 2): the bylaw_resolution_results view. In this card, not in the project-strip card (grounder).
11. The five notes in the size sheet: today one part bound to one field.
12. The "(18 details)" count and the "Notes (N)" heading: what to count is an open rule (open item 19).
13. "(estimate)" beside Cost to Build: ruled fixed text (open-questions.md:1087-1088).
14. "© MaxBLD" on the phone (open item 25).

Not in this card: the neighbours' project strip (its own card, RR-0867 item 2); the cost wording and cost sheet bindings and the How? steps (no page owner yet, recorded NO TASK by task-345); the Confidence row (no data stored); Backs onto a laneway (held by RR-0661 Q3, the operator's to release); the footer links (the shared footer carries them, task-332); Options 3 to 8 (task-132, task-135, task-138, task-186).

Dependencies: task-345 (the schema records these gaps and their task tags first) and task-503 (Option 1's fitted figures). Order: after the push (RR-0762 D2). task-132's plan must not collide: it owns Buildable width and "(estimated)" on Options 3 and 4 only.
Size: not measured; one card unless it measures over the stop, then split by data family (grounder). Not planned yet: the planner writes the plan and the Files line; MF queue id claimed: MF-121.

Learnings of 2026-12-07 this card carries (operator, RR-0863, RR-0866 and his words "you need to use a generaotr or you will forget or miss some"):
- Update what exists; do not build a second structure. The page schema scripts/surfaces/_schema/report-page.json is the one registry (Spec 126:371).
- Start from generated lists, not from memory: the gap table that task-345 prints on the generated schema page (before task-345 lands: ~/Buildo-scratch/lanes-20261207/mcreport345/generated-gaps.tsv).
- Check the real schema (src/lib/db/generated/schema.ts) before writing "not stored": Neighbourhood and Backs onto a laneway were both wrongly called not stored on 2026-12-07.
- The approved design is draft v3, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (RR-0794); the mock's field tags are the old import, not the design.
- Every gap this card closes removes its NO TASK or task tag in the page schema in the same commit; a gap it does not close keeps a tag.
- A data-run card (task-214) or an engine card (task-188) is the data owner only; it does not wire the page or settle the wording.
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
