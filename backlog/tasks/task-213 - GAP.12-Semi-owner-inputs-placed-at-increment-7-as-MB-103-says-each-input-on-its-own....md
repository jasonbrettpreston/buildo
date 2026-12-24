---
id: TASK-213
title: >-
  GAP.12 Semi owner inputs, placed at increment 7 as MB-103 says (each input on
  its own...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T13:36:00Z'
due_date: '2026-11-26'
labels:
  - '7'
  - plan:GAP.12
  - evidence:planned
  - unverified
  - McAdopt-SwitchOn
milestone: m-9
dependencies:
  - TASK-97
  - TASK-209
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#7/GAP.12
  - ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md#L125 sha256=e7085c22befd
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
documentation:
  - backlog/docs/increments/doc-10 - Increment-7-requirements.md
priority: medium
type: build
project: McIncrement
ordinal: 10030
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: GAP.12 Semi owner inputs, placed at increment 7 as MB-103 says (each input on its own increment): store the owner's lot-form answer so a reopened lot does not ask again, and the distance from the wall to the shared line (ex_wall_distance_m: schema field, unit, bounds, assumed default 0), in the app owner-entry store (the pipeline never reads or stores lot_form_user_override, O-12); the page input and override control stay MF-89; MB-103 / APP-RENO own the key list and are cited, not redone

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day plus one DB job window

Plan text at the snapshot: PLANNED
landingPush: push 8 (inc 7) with 7.25; one DB job only if a column is needed (rehearse, operator GO, id by mkdir)
slicePart: (3) binding (owner entry)
who (plan text): lane (owner-entry schema; DB job rehearsed, operator GO)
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
Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; a plan finding from PLAN-97-v4 on the task-97 card, not a ruling; prior text kept): the task-97 plan leaves the semi keys to this card. PLAN-97-v4 section 2: "The semi keys (wall distance, semi/detached answer) are not admitted. They are task-213's, at increment 7, with its own migration (§11)." Section 11: "the semi wall distance and the semi/detached answer (INC-7 B1 and B2): task-213 at increment 7, by its own migration, with its TypeScript key map in the same commit (MB-42 note :768);" The same plan keeps only the semi-only disclosures of the nine half_lot examples for this card. Nothing of this card is built by task-97.

Dated note 2026-12-20 (orchestrator; RR-1018; Spec 126:911 "earlier entries are kept in history, so a bad entry can be reverted"; PLAN-555-v3 sections 3.9 and 9.3; PRE-RULING-555.txt point 1): added to this card's scope under RR-1018, the audited admin revert of a house-details entry. This card is the owner-entry store card (the Semi owner inputs), and it is the only open card on that store, so the house-details revert is added here; when this card is planned, its Files line takes the revert route's paths through the card tool. task-555 builds the entry route only. The table parcel_owner_inputs (migration 342) keeps history and a reverted status, and the stamp moves on a revert (read-stored.ts RECORD_INPUT_SQL), but no route reverts an owner input. The entry is shared, entered once per lot and limited to five lots a user a day, so a wrong or hostile entry stays until a revert exists. The model is the lot-size revert route, PUT /api/admin/parcels/lot-size/revert (src/app/api/admin/parcels/lot-size/revert/route.ts: one UPDATE to reverted of the active rows, one admin_audit_log row, one transaction, not gated by the entry switch), and its surface admin_lot_size_revert. Rule: the switch house_details_entry_enabled is not flipped, and its seed max bound is not raised, until (1) this admin revert is built and folded, AND (2) migration 347 is applied on dev by the operator's own typed GO, AND (3) task-556 is built; the card that raises the bound quotes this rule in its plan. The decision to flip is the operator's, taken on the card that raises the bound, with his typed GO for every dev step (RR-0709).

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, regression#3 and regression#10; PLAN-555-v4 sections 3.9 and 9.3): three corrections to the house-details revert added to this card's scope. (a) The revert is key-scoped and reverts the three house rows together (footprint_m2, storeys, basement) in one statement and one transaction with one admin_audit_log row: the lot-size model reverts by entry id (src/lib/parcels/lot-size-entry.ts:340), but parcel_owner_inputs will also hold the Semi keys of this card, so a lot-wide revert would wipe Semi answers, and a revert of only one or two of the three rows would leave a partial set that the entry route answers 409 for ever. (b) The earlier note said "limited to five lots a user a day"; five is only the seed default of the setting house_details_entries_per_day (bounds 1 to 100), and the bucket counts every valid-shaped request, 404 and 409 answers included. (c) The flip rule now names its card and has five conditions: task-556 raises the seed max bound of house_details_entry_enabled and turns the switch on, as its last step, only when (1) this admin revert is built and folded, (2) migration 347 is applied on dev by the operator's own typed GO, (3) the page of task-556 is built, (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and (5) the operator has decided the footprint-against-lot limit (task-555 builds no check of the footprint against the City lot area). task-556 depends on this card through the card tool.
<!-- SECTION:NOTES:END -->
