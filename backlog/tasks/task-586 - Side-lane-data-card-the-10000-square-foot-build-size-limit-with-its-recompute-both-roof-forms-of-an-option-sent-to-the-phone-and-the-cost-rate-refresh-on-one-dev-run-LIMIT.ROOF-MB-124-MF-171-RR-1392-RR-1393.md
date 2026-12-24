---
id: TASK-586
title: >-
  Side-lane data card: the 10,000 square foot build size limit with its
  recompute, both roof forms of an option sent to the phone, and the cost-rate
  refresh, on one dev run (LIMIT.ROOF; MB-124, MF-171; RR-1392, RR-1393)
status: LATER
assignee: []
created_date: '2026-12-24T19:16:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 257210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the engine sizes a building to whatever the lot allows, so very large lots get buildings no one would build (a houseplex 79 m wide on a two-hectare lot; 114 houseplex, 23 suite-house and 18 detached-house lots of 1,910 are over 929 m2 of floor area in the dev recompute of 2026-12-24). The phone is sent one roof form per option although the stored rows hold both forms on most lots (o3 on 1,700 lots, o4 on 1,899, Seat-Reality-J2 on task-578), so the roof toggle the mock draws cannot go live. Cost rates are past their stale months (MB-90, task-146).

What, in three separately committed parts on one side-lane card:
Part A, both roof forms to the phone (server only, additive): one optional page key roof_forms by option id, for every option whose page-table section has two roof forms; per form: stored (true when that form's fitted rows are computed), the option section built for that form with its own title and size, the scene for that form, and its main picture or null; and which form is shown. Derived from the stored rows by the projection; no new SQL; no page-table, presentation, declaration or contract-whitelist change; no phone file. The current phone draws exactly what it draws today.
Part B, the build size limit: total floor area of the building the engine sizes is limited to 10,000 square feet (929.0304 m2), one setting for house, suite house and houseplex, read through the settings store with a switchboard reading row (our assumption, not a by-law limit; confidence low). The limit binds through the footprint (footprint = the lesser of today's footprint and the limit over the storeys), the depth shrinks by the same proportion as the width, so wall width, roof span, the flat and pitched arms and the fit rows all follow; the headline row keeps exactly one headline word. A closed flag word marks a lot the limit binds. The renovation seam is not limited; garden suites inherit the limited principal. Migration 351. Then ONE recompute of the 1,921 stored lots: rehearsed on the test stack with the real hooks, then run on dev only on the operator's typed GO (job folder in the form of ~/Buildo-scratch/dbjobs/MB123-GO).
Part C, the cost-rate refresh of task-146 (MB-90) as its own commit: migration 352, its test and the Spec 88 note, applied in the same dev GO. If the index figure is not confirmed by the operator before the rehearsal, Part C stays on task-146 and this card closes without it.

Ruling: RR-1392, operator, verbatim: "With a lot that large - that is way too big for even a mansion - we need a upper limit - anythign beyond 7000 sq feet - your thoughts?" and "1. We just need to include a note - this is our max build size (can potentialy build larger". RR-1393, operator, verbatim: "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible" and "Let's create the task if the grounder agrees." RR-1350 (the roof chips change the picture and the page). RR-0544 (larger cards).

Not in scope: any phone file (the phone read of roof_forms and the pressable roof chip are an owed row on task-575; the limit note in the size sheet notes list is an owed row on task-579, drawn only where the flag is set, wording from RR-1392); the page table, presentation, declaration, page text and report goldens (task-578 holds them); per-form unit area and per-form by-law list (need a record-shape change; named for a later card); a sixplex type (the engine has none); concept and side pictures per form.

Size at registration (RR-1238, Scope-Grounder-E3, estimate): Part A about 150,000 bytes, Part B about 130,000, Part C about 25,000; about 305,000 against a stop of 350,000. The lane reports size at each part; over the stop a grounder rules (Part C is the first to return to task-146).

Shares no file with task-578 (Scope-Grounder-E3 compared the draft list with its 64 Files entries); the plan repeats that check with plan-readers before the planner starts, generated files included.

Operator-only: the typed GO for the one dev run (migrations 351, 352, then the recompute); the cost index figure for Part C; whether the 10,000 square feet counts above-grade floor area only (default, as built: yes, the gfa_max_m2 row; the basement row is apart); the order of pushes if the roof forms are to be on dev before the recompute (Part A alone moves no stored-record stamp).

Ids: MB-124, MF-171, M-522, mig-351, mig-352, round-314 (claimed). Queues: McBylaws primary, with a McFrontend row for Part A; rows written at launch. Scope reports: ~/Buildo-scratch/mcbylaws/roof-q8/SCOPE-GROUNDER-C7.txt and SCOPE-GROUNDER-E3.txt. Files line: set by the plan.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Tests first, proven red then green: report-roof-forms (two forms per roof option; stored flags; a form's section carries that form's title and size; flat-stored, pitched-stored, both and none lots; an unrelated option untouched) and max-build-cap (limit off gives today's numbers; with it on, gfa_max_m2, gfa_flat_m2 and gfa_pitched_m2 are at or below 929.0304 m2 on all three building types; proportions kept; exactly one headline word on every limited row; the flag word on limited lots only; renovation seam not limited; garden suites inherit).
- [ ] #2 Part A: the page response carries roof_forms for every option with two roof forms, validated by a closed server schema; with the key removed the response is byte-identical to today's; no file on task-578's Files line is changed, generated files included; the 40 report-page goldens and 32 surface goldens do not move.
- [ ] #3 Part B: the limit is one setting read through the settings store, registered by migration 351, the seed, the catalogue settings list and the generated registry, with a switchboard reading row carrying confidence and evidence and a register row M-522; no literal in a catalogue expression; turning the reading off restores today's figures.
- [ ] #4 Part B: the five wide houseplex lots (parcels 105495, 128258, 370720, 370721, 373411) come out at or below the limit with a wall width and depth in the lot's proportions, shown before and after in the rehearsal record; lots under the limit keep their figures.
- [ ] #5 The recompute of the 1,921 stored lots is rehearsed on the test stack with the real hooks (job and data check PASS on record) before the operator is asked for the dev GO; the dev run is started only by the operator's typed GO; no lane connects to dev before it; the saved data check after the run is PASS.
- [ ] #6 Part C: migration 352 and its test as task-146 scopes them, in its own commit, applied in the same dev GO; or, if the index figure is not confirmed before the rehearsal, a line saying Part C stays on task-146.
- [ ] #7 Owed rows are written on existing cards in the registering or closing commit: task-575 (the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture; a fixture with both forms stored draws it pressable) and task-579 (the limit note in the size sheet notes list, drawn only where the flag is set, count pin conditional).
- [ ] #8 The checklist stages A to F are in the plan (RR-1242); the lane reports size at each part against the 350,000 stop.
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
