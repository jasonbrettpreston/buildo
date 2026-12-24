---
id: TASK-587
title: >-
  Data card: the 10,000 square foot build size limit, the cost-rate refresh, and
  one recompute of the 1,921 stored lots on one dev run (LIMIT.BUILD; MB-124;
  RR-1392, RR-1393; split from task-586, RR-1394)
status: LATER
assignee: []
created_date: '2026-12-24T19:43:00Z'
updated_date: '2026-12-24T20:10:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies:
  - TASK-578
priority: high
type: build
ordinal: 258210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the engine sizes a building to whatever the lot allows, so very large lots get buildings no one would build (a houseplex 79 m wide on a two-hectare lot; 114 houseplex, 23 suite-house and 18 detached-house lots of 1,910 are over 929 m2 of floor area in the dev recompute of 2026-12-24). Cost rates are past their stale months (MB-90, task-146).

What:
Part B, the build size limit: total floor area of the building the engine sizes is limited to 10,000 square feet (929.0304 m2), one setting for house, suite house and houseplex, read through the settings store with a switchboard reading row (our assumption, not a by-law limit; confidence low). The limit binds through the footprint (the lesser of today's footprint and the limit over the storeys); the depth shrinks by the same proportion as the width, so wall width, roof span, the flat and pitched arms and the fit rows all follow; the headline row is not edited and keeps exactly one headline word. A closed flag word marks a lot the limit binds. The renovation seam reads the unlimited rows; garden suites inherit the limited principal. Migration 351. Then ONE recompute of the 1,921 stored lots: rehearsed on the test stack with the real hooks, then run on dev only on the operator's typed GO (job folder ~/Buildo-scratch/dbjobs/MB124-GO in the form of MB123-GO).
Part C, the cost-rate refresh of task-146 (MB-90) as its own commit: migration 352, its test and the Spec 88 note, applied in the same dev GO. If the index figure is not confirmed by the operator before the rehearsal, Part C stays on task-146 and this card closes without it.

Ruling: RR-1392, operator, verbatim: "With a lot that large - that is way too big for even a mansion - we need a upper limit - anythign beyond 7000 sq feet - your thoughts?" and "1. We just need to include a note - this is our max build size (can potentialy build larger". RR-1393, operator, verbatim: "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible". RR-1394 (orchestrator decision: split from task-586 before the plan).

Waits for task-578 to fold: any catalogue change regenerates the report goldens, the landing sample and the report schema document, which task-578 holds until it folds (checked against commit 0fe0227f4).

Not in scope: any phone file; the limit note in the size sheet notes list (an owed row on task-579, drawn only where the flag is set, wording from RR-1392; that row names task-586 and is read as this card); a sixplex type (the engine has none); the roof forms to the phone (task-586).

Size at registration (RR-1238, planner's measure on task-586): Part B about 300,000 to 330,000 bytes (of which the step golden recapture 92,000 to 215,000), the step-report refresh about 30,000, Part C about 25,000; about 355,000 to 385,000 against a stop of 350,000. Before the plan a grounder rules the size: the first move is Part C back to task-146, the second a split of the recapture and step-report refresh.

Operator-only: the typed GO for the one dev run; the cost index figure for Part C; whether the 10,000 square feet counts above-grade floor area only (default, as built: yes).

Ids: MB-124, M-522, mig-351, mig-352, round-314 (claimed). Queue: the McBylaws queue; the row is written at launch. The settled design (rows, revisions, switch, flag, seam repoint, generators in order, DB job blocks, red tests MC-1 to MC-8) is in ~/Buildo-scratch/mcbylaws/card586/PLANNER-REPORT-1.txt and is given whole to this card's planner. Scope reports: ~/Buildo-scratch/mcbylaws/roof-q8/SCOPE-GROUNDER-C7.txt and SCOPE-GROUNDER-E3.txt. Files line: set by the plan.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Tests first, proven red then green: max-build-cap (limit off gives today's numbers; with it on, gfa_max_m2, gfa_flat_m2 and gfa_pitched_m2 are at or below 929.0304 m2 on all three building types; proportions kept; exactly one headline word on every limited row; the flag word on limited lots only; renovation seam not limited; garden suites inherit; no literal in an expression).
- [ ] #2 The limit is one setting read through the settings store, registered by migration 351, the seed, the catalogue settings list and the generated registry, with a switchboard reading row carrying confidence and evidence and a register row M-522; turning the reading off restores today's figures.
- [ ] #3 The five wide houseplex lots (parcels 105495, 128258, 370720, 370721, 373411) come out at or below the limit with a wall width and depth in the lot's proportions, shown before and after in the rehearsal record; lots the limit does not bind keep their figures.
- [ ] #4 The recompute of the 1,921 stored lots is rehearsed on the test stack with the real hooks (job and data check PASS on record) before the operator is asked for the dev GO; the dev run is started only by the operator's typed GO; no lane connects to dev before it; the saved data check after the run is PASS.
- [ ] #5 Part C: migration 352 and its test as task-146 scopes them, in its own commit, applied in the same dev GO; or, if the index figure is not confirmed before the rehearsal, a line saying Part C stays on task-146.
- [ ] #6 Every generated output the catalogue change moves is regenerated by its generator and on the Files line (report goldens, landing sample, schema document and twins, registry, handbook, step goldens, step reports).
- [ ] #7 The checklist stages A to F are in the plan (RR-1242); the lane reports size at each part against the stop.
- [ ] #8 Owed from the task-586 plan ruling (Plan-Grounder-Q5, J2): the 10,000 square foot cap must cover gfa_max_m2, gfa_flat_m2 and gfa_pitched_m2 together and keep src/tests/report-roof-forms.logic.test.ts green, or re-pin it by name; before the recompute, explain why footprint_fit_pitched_m2 equals footprint_fit_m2 on all 3,599 o3 and o4 lots where both are computed (cap, or fault).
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
