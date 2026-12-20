---
id: TASK-555
title: >-
  McReport card: the house-details entry, server side: POST
  /api/parcels/house-details, its checks, the stored entry and stamp, its
  settings, contract and descriptors (card three of four with task-138; RR-1226,
  RR-1222)
status: LATER
assignee: []
created_date: '2026-12-20T16:58:00Z'
updated_date: '2026-12-20T16:58:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
milestone: m-8
dependencies:
  - TASK-97
  - TASK-100
priority: high
type: build
ordinal: 226210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the house-details entry, server side: POST /api/parcels/house-details, its checks, the stored entry and stamp, its settings, contract and descriptors (card three of four with task-138; RR-1226, RR-1222)

What it builds: the write side of the house details the renovation options read. A signed-in user with the parcel tool sends the existing house of one lot once: the footprint in square feet, the storeys in half steps and the basement (none, unfinished or finished). The route checks, in order, the user, the entry switch, the entitlement, each field and the rate limit; converts the footprint to square metres on the server; writes the three rows of parcel_owner_inputs (migration 342) in one transaction with who and when; and makes the lot's record current. A second entry answers with the stored one and writes nothing. The limits, the rate and the switch are registered settings (migration 347, settings only, switch seeded off). The input contract, the contract descriptor and the form's declared surface are added with their census copies. The body takes no lawfully-existing answer (RR-1222 item 4).

Not on this card: the form a user sees, the page flags and the before-details state (task-556); an admin revert (owed row). No report page file changes; nothing a user sees changes.

Design source: the route follows src/app/api/parcels/lot-size/route.ts; the field ranges are the phone mock v24's form, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html, as seed values of settings.

Files: backlog/tasks/task-555 - McReport-card-the-house-details-entry-server-side-POST-api-parcels-house-details-its-checks-the-stored-entry-and-stamp-its-settings-contract-and-descriptors-card-three-of-four-with-task-138-RR-1226-RR-1222.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json, docs/reports/panels/MF-143.json, docs/reports/red-evidence/MF-143/, migrations/347_house_details_entry_settings.sql, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/binding-sources.json, scripts/surfaces/_schema/auth-class-parity-exceptions.json, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, src/lib/surfaces/generated/, docs/specs/00-architecture/00_system_map.md, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, src/lib/parcels/house-details-entry.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/parcels-house-details-route.infra.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcels-entitlement.infra.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/error-class-409.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/user-input-provenance.logic.test.ts, src/tests/fixtures/surfaces/report_house_details_entry/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/parcels/house-details runs in the lot-size route's order: the user first (401), the switch (403 ENTRY_OFF before any other read or write), the parcel tool entitlement (403), one strict parse (400), the rate limit (429), one transaction, then ensureLotRecord with owner_input.
- [ ] #2 The body is parcel_id, footprint_sqft, storeys and basement only; an extra key (lawfully_existing_status, empty_lot, entered_by) is refused (RR-1222 item 4).
- [ ] #3 The server converts the footprint to square metres with the pinned factor and stores footprint_m2; the range is checked from registered settings and the refusal text is sent in square feet (fe.05, fe.47).
- [ ] #4 Storeys are accepted in half steps from 0.5 to the registered maximum and refused otherwise with their own code; the basement is one of none, unfinished or finished; each field has tests for its accepted and refused values.
- [ ] #5 The three rows are written in one transaction with entered_by, the DB clock and source user; a failure on any row leaves none, proven by a planted twin.
- [ ] #6 A second entry for a lot answers 409 with the stored entry and writes nothing; the same body sent twice writes once; a concurrent second submit answers the same 409.
- [ ] #7 After the commit the lot's record is made current through ensureLotRecord; its failure is logged and the POST still answers; it is not called on any refusal.
- [ ] #8 No typed value appears in any log line; the response is the strict stored-entry projection and never carries entered_by.
- [ ] #9 Migration 347 adds five logic variables and no table (the switch seeded off, two footprint bounds, the storeys maximum, the entries a day); it is rehearsed on the test stack before the output review and applied on dev only on the operator's GO.
- [ ] #10 The input contract, the contract descriptor, the FORM surface descriptor with its content and six state goldens, and their census copies are current; the descriptor count pin reads 184.
- [ ] #11 The SQL ledger, the consumer registry, the generated surface registry and the system map are current, and every writer's --check passes.
- [ ] #12 No report page file changes and no page golden moves; with the switch off nothing a user sees changes.
- [ ] #13 Spec records: a new Spec 135 row records the entry contract; Spec 126 gains its dated notes; Spec 136 and the rule map are regenerated.
- [ ] #14 The owed rows of PLAN-555-v1 section 9 are each on an existing card before close (RR-1018).
- [ ] #15 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-143, the prereg and the panel record; the plan review and the output review run as for any regular card.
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
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1221, RR-1223; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card three of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), this card (the house-details server side) and task-556 (the house-details page). This card builds POST /api/parcels/house-details on the model of the lot-size entry route: the user, the switch, the entitlement, the checks of footprint, storeys in half steps and basement, the rate limit, the three rows of parcel_owner_inputs (migration 342) written in one transaction with who and when, and the record made current. It adds migration 347 (five settings, no table; the switch is seeded off), the input contract, the contract descriptor, the form's declared surface and their census copies. The body takes no lawfully-existing answer (RR-1222 item 4); the stored key and its unanswered behaviour stay. The reader of the stored entry exists already (read-stored.ts); only the writer was missing. No page file changes and nothing a user sees changes until task-556. It depends on TASK-97 and TASK-100; it runs after task-554 because the four cards share count pins and the register's next-id line. The plan is PLAN-555-v1.
<!-- SECTION:NOTES:END -->
