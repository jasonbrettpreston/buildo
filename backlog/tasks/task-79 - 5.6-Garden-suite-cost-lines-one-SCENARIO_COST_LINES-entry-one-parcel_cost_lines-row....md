---
id: TASK-79
title: >-
  5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one
  parcel_cost_lines row...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-08T17:13:00Z'
due_date: '2026-11-26'
labels:
  - '5'
  - plan:5.6
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:RH
  - comp:GO
  - comp:ID
  - comp:STO
  - comp:AV3
  - comp:HS
  - comp:FIT
  - R11
  - LANE-RECORDS
  - COST
milestone: m-6
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.6
  - scripts/lib/parcel-cost.js#L403 sha256=a2a5146712d4
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1
    sha256=1f5e65442637
documentation:
  - backlog/docs/increments/doc-7 - Increment-5-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: 5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one parcel_cost_lines row (new migration, operator DB job, id by mkdir) per garden type, captured by the J10 run (8.29-8.31). The House-cost basis on the card is STILL OPEN (Q-5-COST)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.25 day + J10 already planned

Plan text at the snapshot: READY (code); House-cost basis waits Q-5-COST
landingPush: push 9 (8.33)
slicePart: (6)
planNote: 5: dependsOn ["6.43"] (8.31 already depends on 7.4; the code builds on the post-push-6 tip)
planNote: gaps: closes GS-HC, GS-SC (house and garden-suite cost tiles) (cost lines already planned by 5.6)
who (plan text): lane
element ids delivered: GS-HC, GS-SC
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
Dated note 2026-12-08 (M-246, prior text kept; task-79 · Backlog; rulings in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: RR-0932, RR-0934, RR-0937, RR-0938). Operator, verbatim, RR-0934: "yes - ground this and update the spec in this card with the direction P9's and update the spec itself as well.  Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions". RR-0937: "Look at the report - Draft V3 11-30 There is a box - house cost to build and a box for GArden suite cost to build - you need to validate the right field names here from the report.  The total cost of the house + Garden suite does not have a home yet on the report." RR-0938: "yes the lanesuite suite pricing in option 6 is the same - let's do them both."
What is ruled: (1) The P9 direction (McStorage policy v2 rule P9, backlog/docs/doc-16 line 38; its open point 3, line 140, is answered yes by RR-0934): a lot's cost is computed on the server at each open by Spec 88's one cost function on the lot's stored size and the current rates, and is not stored; no price per lot is stored. (2) Option 5 and Option 6 are done together: the house and the garden suite of Option 5, the house and the laneway suite of Option 6. (3) The total of house plus suite has no home on the report yet; nothing is built for it.
Field names validated against the approved report draft v3 of 2026-11-30 (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html, Option 5 boxes and the element table rows GS-HS, GS-HC, GS-SS, GS-SC): "House: Max Build Size" is main_gfa_with_suite_sqm; "Garden suite: Max Build Size" is suite_gfa_sqm; "House: Cost to Build" and "Garden suite: Cost to Build" read "no field yet" (the element table: "cost line for the house with a suite", "garden-suite cost line", not built). So the house cost prices main_gfa_with_suite_sqm and the suite cost prices suite_gfa_sqm, each under its own size box.
Not to be read by the report: the stored menu lines parcel.costMenu.menu.garden_suite.total and laneway_suite.total (scripts/surfaces/_schema/report-v2.decl.json, the cost section). They are the older stored lines of the first cost menu: priced on the earlier size fields max_garden_suite_gfa_sqm and max_laneway_suite_gfa_sqm (scripts/lib/parcel-cost.js:104-105), with the neighbourhood premium included (parcel-cost.js:237-249; the customer basis is without it, Spec 88 dated note 2026-11-12), and stored per lot. The rate table itself is the same one (archetype_cost_rates); the rate in force is the live row read at the open, never a copy or an earlier capture.
Stale in this card, kept as prior text: "captured by the J10 run" (the capture stays for the cohort only, as the sameness check) and "The House-cost basis on the card is STILL OPEN (Q-5-COST)" (settled above: computed, on main_gfa_with_suite_sqm). Still true: one SCENARIO_COST_LINES entry and one parcel_cost_lines row per line (the line definitions stay stored).
Reading (the orchestrator's, not a ruling): "update the spec in this card ... and update the spec itself" means this card carries the spec text (the dated notes drafted by grounder Sonnet-Rule-P9 for Spec 88, Spec 135 FE-39, Spec 69a P9 and the policy doc status; ~/Buildo-scratch/queues-20261113/grounder-p9-1208.txt.last); the grounder had recommended task-90 as the carrier. The plan is written next; Files line and scope are set at the plan stage. Grounders: Sonnet-Rule-C79 (~/Buildo-scratch/queues-20261113/grounder-cost79-1208.txt.last), Sonnet-Rule-P9.

Dated note 2026-12-08 (RR-0940, RR-0942; grounder Sonnet-Rule-COSTSET, ~/Buildo-scratch/queues-20261113/grounder-costset-1208.txt.last; prior text kept). Operator, verbatim, RR-0942: '1. yes' to: 'Join task-208's Option 7 lines into task-79 (same file, same lane, one larger card)?' This card now also carries the Option 7 renovation cost line definitions (joined: task-208). The spec text moved to its own record card task-526 (PLAN-79-v1 O0).
<!-- SECTION:NOTES:END -->
