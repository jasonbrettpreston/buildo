---
id: TASK-555
title: >-
  McReport card: the house-details entry, server side: POST
  /api/parcels/house-details, its checks, the stored entry and stamp, its
  settings, contract and descriptors (card three of four with task-138; RR-1226,
  RR-1222)
status: BUILT
assignee:
  - '@lane-mchouseapi555'
created_date: '2026-12-20T16:58:00Z'
updated_date: '2026-12-21T17:21:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
milestone: m-8
dependencies:
  - TASK-97
  - TASK-100
references:
  - docs/reports/reviews/task-555/GROUNDER-PLAN.md
  - docs/reports/reviews/task-555/TRIAGE-PLAN.md
  - docs/reports/reviews/task-555/seat-integration-1.md
  - docs/reports/reviews/task-555/seat-reality-check-1.md
  - docs/reports/reviews/task-555/seat-regression-1.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-6c backlog/docs/increments/doc-9 -
    Increment-6c-requirements.md
  - compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md
  - docs/reports/lanes/2026-12-21/mchouseapi555/REPORT.md
  - docs/reports/lanes/2026-12-21/mchouseapi555/GROUNDER.md
  - docs/reports/lanes/2026-12-21/mchouseapi555/TRIAGE.md
priority: high
type: build
ordinal: 226210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the house-details entry, server side: POST /api/parcels/house-details, its checks, the stored entry and stamp, its settings, contract and descriptors (card three of four with task-138; RR-1226, RR-1222)

What it builds: the write side of the house details the renovation options read. A signed-in user with the parcel tool sends the existing house of one lot once: the footprint in square feet, the storeys in half steps and the basement (none, unfinished or finished). The route checks, in order, the user, the entry switch, the entitlement, each field and the rate limit; converts the footprint to square metres on the server; writes the three rows of parcel_owner_inputs (migration 342) in one statement and one transaction with who and when; and makes the lot's record current. A second entry answers with the stored one and writes nothing. The stored entry is sent back with the footprint formatted on the server in whole square feet. The limits, the rate and the switch are five registered settings (migration 347, settings only, no table; the switch seeded off with seed bounds 0 to 0). The input contract file, the contract descriptor and the form's declared surface (web only; content and six web goldens) are added through their census entries, with every generated copy. The body takes no lawfully-existing answer (RR-1222 item 4).

Not on this card: the form a user sees, the page flags and the before-details state (task-556); the admin revert of an entry (task-213); the dev apply of migration 347 (the operator's typed GO). task-556 is the existing card that raises the seed max bound and turns the switch on, and only when five conditions hold: the admin revert is built and folded (task-213), migration 347 is applied on dev by the operator's own typed GO, the page of task-556 is built, the task-276 states are settled, and the operator has decided the footprint-against-lot limit. No check of the footprint against the City lot area is built on this card. No report page file changes and no page golden moves; nothing a user sees changes.

Design source: the route follows src/app/api/parcels/lot-size/route.ts; the field ranges and the words are the phone mock's form, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html :6141, :6708, :6726 and :3021 (the newest mock; the same values as v24 :5859, :6426, :6444 and v26 :6012, :6579, :6597), as seed values of settings and as content.

Database: migration 347 is written, not applied, by the lane. The orchestrator's DB job MF143-347 rehearses it on the test stack before the output review; the dev apply is the operator's typed GO.

Queue: the orchestrator writes row MF-143 on the board before launch; the lane does not edit .cursor/MCFRONTEND-QUEUE.md.

Size: estimated at about 250,000 bytes (GUESS); realistic upper about 425,000; stop bound 480,000 bytes, goldens exempt, notice only, a size-stop grounder above it.

Files: backlog/tasks/task-555 - McReport-card-the-house-details-entry-server-side-POST-api-parcels-house-details-its-checks-the-stored-entry-and-stamp-its-settings-contract-and-descriptors-card-three-of-four-with-task-138-RR-1226-RR-1222.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-2.json, docs/reports/panels/MF-143.json, docs/reports/red-evidence/MF-143/, migrations/347_house_details_entry_settings.sql, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/report_house_details_entry/, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, src/lib/parcels/house-details-entry.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/00-architecture/00_system_map.md, scripts/analysis/rule-lists.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/tests/parcels-house-details-route.infra.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/property/house-details.property.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcel-tool-gate.logic.test.ts, src/tests/control-panel.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 POST /api/parcels/house-details runs in the lot-size route's order: the user first (401, no query of this route and no rate-limit call), the switch (403 ENTRY_OFF before any other read or write of this route and before the body), the parcel tool entitlement through the shared gate (403), one strict parse and the field answers (400), the rate limit (429), one transaction, then ensureLotRecord with owner_input.
- [x] #2 The body is parcel_id, footprint_sqft, storeys and basement only; an extra key (lawfully_existing_status, empty_lot, entered_by, a uid) or a bad parcel_id answers the generic 400 (RR-1222 item 4).
- [x] #3 The footprint is checked in square feet, with at most two decimals, against two registered settings seeded from the mock (100 and 9,999 both pass), refused with the mock's sentence and the bounds as data, converted on the server with the pinned factor and stored as footprint_m2 to two decimals (1,020 sq ft stores 94.76); a fast-check property test covers the conversion.
- [x] #4 Storeys are accepted in exact half steps from 0.5 to the registered maximum and refused otherwise with their own code and text; the basement is one of the lowercase words none, unfinished or finished and is refused with the mock's sentence; the strict parse is built from the contract and its issues are mapped by path to the three field codes in the order footprint, then basement, then storeys; each field has tests for accepted and refused values.
- [x] #5 The three rows are written by one statement in one transaction with entered_by the session uid, the database clock and source user; a failure on any row leaves none, proven by a planted twin in the route test (T17) and by part (g) of the database test on the test stack.
- [x] #6 A second entry for a lot answers 409 with the stored entry under the key house_details and writes nothing; a partial stored set answers 409 with house_details null and the stored keys listed; the same body sent twice writes once; a concurrent second submit (23505 on the named constraint) answers the same 409, and any other unique violation or an empty re-read is a sanitised 500.
- [x] #7 After the commit the lot's record is made current through ensureLotRecord; its failure is logged and the POST still answers 200; it is not called on the closed switch or on any refusal.
- [x] #8 No typed value appears in the route's own log lines or log context; the log line carries user_id and duration_ms; the response is the strict stored-entry view with the footprint shown in whole square feet by the server and never carries entered_by; a database failure is a 500 with no raw error text.
- [x] #9 Migration 347 adds five logic variables and no table (the switch seeded 0 with seed bounds 0 to 0 and hidden, two footprint bounds in square feet, the storeys maximum, the entries a day, the four in the admin group MaxBLD Report); while the switch is on, a missing or out-of-bounds setting, a limit that is not whole, a footprint minimum not below the maximum or a storeys maximum off the step is a sanitised 500 with nothing written.
- [x] #10 Migration 347 is written, not applied, by the lane; the orchestrator's DB job rehearses it on the test stack and REHEARSAL.pass names its sha256 before the review diff is run; any later edit of the file has a new rehearsal; the dev apply waits for the operator's typed GO.
- [x] #11 The input contract file, the contract descriptor and the FORM surface descriptor (web only) with its 19 content keys and six web goldens are current, emitted from their census entries; both descriptors declare the auth class parity check; the pins read 184 descriptors, 41 examined and 27 converted, 154 goldens, 734 strings and 99 web goldens.
- [x] #12 The row surface-contract-routes of the rule-list table names the new route and equals the census; the SQL ledger, the consumer registry (exactly two new rows), the Target Files block of Spec 55, the system map, the settings registry page, the field inventory, the groups file, the two surface registry pages and the rule-lists page are current, and every writer's check form passes.
- [x] #13 No report page file changes and no page golden moves; scripts/steps/_schema/programme-items.json, the generated surface types, the variable-effect file and the phone's generated files do not move; with the switch off nothing a user sees changes.
- [x] #14 Spec records: a new Spec 135 row records the entry contract with its lock and red evidence; Spec 126 gains its two dated notes; Spec 136 and the rule map are regenerated.
- [x] #15 The owed rows of PLAN-555-v4 section 9 are each on an existing card before launch (RR-1018), and the notes on task-213 and task-556 carry the flip rule: task-556 raises the seed max bound and turns the switch on only when the admin revert is built and folded (task-213), migration 347 is applied on dev by the operator's typed GO, the page of task-556 is built, the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and the operator has decided the footprint-against-lot limit.
- [x] #16 The review diff is at or under 480,000 bytes (notice, RR-1229; estimate about 250,000 GUESS, realistic upper about 425,000), goldens exempt; above it the lane stops once and a size-stop grounder rules the new bound with notice and no question, nothing cut.
- [x] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-143 (written by the orchestrator before launch), prereg-MF-143-1 and the panel record; the plan review and the output review run as for any regular card.
- [x] #18 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15); e and f are database tests, not run here.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-555-v4: task-555, the house-details entry, server side (MF-143, lane mchouseapi555)

0. Head, order, ids
- Head read: 02ffbfb3acb97d19176a6d59d1196e422037bf5a. From 3db4254a8 (the head of v3) to this head nothing under src, scripts, migrations, docs/specs or .husky changed (git diff --stat is empty), so every code cite below, read at 3db4254a8 or re-read now, holds. The builder re-reads each at the lane base and states the head (trap 4). task-556 is LATER.
- Rulings on this plan: PRE-RULING-555.txt (the nine points) and the plan grounder's round 1 ruling, both in ~/Buildo-scratch/plan-phone-adoption-20261216/task555/.
- Order: card three of four. task-138 folded at 251d42263, task-554 at 6d58ade9c. Built before task-556. Dependencies TASK-97 and TASK-100 (both BUILT): migration 342 (parcel_owner_inputs) and its reader exist.
- Ids: MF-143 (.cursor/MCFRONTEND-QUEUE.md:5 "Next free id: **MF-143**"), FE-73 (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17 "**Next free id:** `FE-73`"; it becomes FE-74), migration 347 (~/Buildo-scratch/ids/mig-347; migrations/ ends at 344, 345 and 346 are claimed by task-546 and task-543), prereg-MF-143-1.json with loop round 283 (~/Buildo-scratch/ids/round-283), surface ref S-103 (~/Buildo-scratch/ids/S-103). The contract ref is the next after C-074, the highest in scripts/surfaces/_schema/census/contracts.json; a repeat is a red test (src/tests/surface-registry.infra.test.ts:326). The loop round is written once, last (trap 11).
- Mock (ruled): The mock is the newest, report-phone-v27.html; the registered card names v24, and the three values (footprint min 100, max 9999; storeys 0.5 to 4 in half steps; the two sentences) are the same in v24, v26 and v27 at the lines of section 0, so the choice does not change a value. If a later mock changes a value, the settings are re-seeded on a new card.
- Mock lines: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html, the form at :6141-6144, the stepper rule at :6708, the submit rule at :6726, the label table at :3021. The same values are in v24 at :5859, :6426, :6444 and v26 at :6012, :6579, :6597.

1. Rules, quoted first
- "## RR-1226 (2026-12-20; operator, in session)" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6648). Operator, verbatim: "great! splitting it is fine.. but you should just do it now"
- "## RR-1222" (:6626). Asked item 4: "Does the form ask the lawfully-existing yes/no question, which is not in the mock?" Operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."
- "## RR-1228" (:6664). Operator, verbatim: "The sample will show the report - as a user experiences it - on the phone.. what is the issue with see details - the input are required to see any renovation option as per the mock - the see details always have the inputted data"
- "## RR-1220" (:6615). Operator, verbatim: "My preference is getting through the process with the highest quality code and the least amount of failures and re-starts.  My preference is preplanned checklists and gathering all the files in advance to get the process right."
- "## RR-1221" (:6620). Operator, verbatim: "This is wrong we need to work all this work - I just want the plan to include all the things that you nomally fail on - it doesnt matter the taks- following the protocil step by step to avoid continual failures is what I waht but all the tasks need to be done"
- "## RR-1229" (:6669). Operator, verbatim: "yes and stop asking - just move forward and if there is an issue let me know.. the practice is if the review is done then we dont want to move to another cards because then we need to re do the plan work"
- "## RR-1238" (:6741). Ruled: a size question on a planned card is not brought to the operator; a card is never split after its plan is written.
- "## RR-1018 (2026-12-09)" (:5409). Operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all - im unclear what a badge card is and where it is on the mock report.  please explain"
- "## RR-1235" (:6718). Operator, verbatim: "How do we correct this long term - there is a good reason for id isnt there.  We can do this now - but how do we correct it going forward". Ruled: the words form may be used now. The log's reading: "now" covers the task-555 work commit; task-556 and later cards are not covered.
- "## RR-0672 (2026-12-01, operator)" (:3440). Operator, verbatim: "1 yes as long as these dont circumvent the interntion of the rules 2. yes - push complete" (item 2: rows described in words without ids).
- "## RR-0716 (2026-12-03)" (heading :3689; the words at :3690): "yes to all", with item 5 "5. 200,000 as the size-flag ceiling? Recommended yes".
- "## RR-1060 (2026-12-09)" (:5660): a migration is rehearsed on the test stack before the output review (scripts/hooks/check-lane-close.mjs:1694-1716).
- "## RR-0709" (:3654) and "## RR-0763" (:3974), as quoted by the pre-ruling: test-stack rehearsals may run; dev only on the operator's own typed GO. "## RR-1199" (:6505): a size overrun on a reviewed plan is a grounder ruling with notice. RR-0464 (:2400): the validating grounder reads changed sensitive files for exploit paths.
- Spec 126, docs/specs/02-web-admin/126_maxbld_surface_standard.md:903 "### 11a.9 User-input fields (shared, not private)"; :907 "Flow: form (declared in the descriptor, `source: user_input`, bound to the input contract) -> input contract -> McBylaws re-evaluates -> stored, shared results with provenance and confidence by source"; :909 "Each entered fact keeps provenance: `source: user`, `entered_at`."; :911 "the newest user entry is shown; earlier entries are kept in history, so a bad entry can be reverted."
- Spec 136, docs/specs/02-web-admin/136_mcfrontend_handbook.md:46 fe.05 "the front end may show more, never derive differently; every number from McBylaws; no maths in the UI."; :76 fe.15 (the proof canaries in the acceptance criteria); :172 fe.47 "Tunables are data."; :124 fe.31; :127 fe.32.
- docs/specs/00_engineering_standards.md:42 (2.2 one overarching try-catch; "Never expose `err.message` to clients."), :37-39 (2.1), :46 (2.3), :64 (3.2 UP and DOWN), :77-78 (4.2), :83 (4.3), :89 (4.4), :139 (6.1 logError), :379 (12: a unit conversion has a fast-check property test), :431 (13: one logInfo per request with user_id and duration_ms).
- The model: src/app/api/parcels/lot-size/route.ts (:7-17 the order comment; :40 the outcome map; :46-47 the session call and 401; :54 the one settings read; :57 err('ENTRY_OFF', 'Lot size entry is not open yet', 403); :61-63 the gate; :67-73 the JSON catch; :74-78 the parse; :82-86 the rate limit; :90 the transaction; :92 ensureLotRecord; :96-99 the refusal mapping; :103 internalError), src/app/api/parcels/lot-size/types.ts (:15 the two-decimal rule; :21-28 the schema built from the contract with refinements; :38-44 the parse; :47-56 the strict view and its wrapper), src/lib/parcels/lot-size-entry.ts.
Ruling: RR-1222 "3. yes 4. No 5. yes."
Ruling: RR-1228 "the input are required to see any renovation option as per the mock"
Ruling: RR-1226 "great! splitting it is fine.. but you should just do it now"
Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add"
Ruling: RR-1229 "yes and stop asking - just move forward and if there is an issue let me know"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html "min="100" max="9999" step="10""
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html "QV.sto = Math.max(0.5, Math.min(4, QV.sto + 0.5 * +b.dataset.step))"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html "Enter the footprint in square feet."
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html "Choose the basement."
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html "placeholder="1,020""

2. Scope
- Built: POST /api/parcels/house-details; its library (settings read, field checks, the one write, the stored view); its route types; the input contract file; five registered settings with migration 347 (settings only); the CONTRACT descriptor and the FORM surface descriptor with content and six web goldens, through their census entries; the generated copies, the system map among them; the tests; the Spec 135 row, the Spec 126 notes, Spec 136 and the rule map.
- Not built, each on an existing card (section 9): the form a user sees, the page flags, the before-details state, the seed bound raise and the switch flip (task-556); the admin revert (task-213); the dev apply of 347; the renovation loader (task-537).
- Nothing a user sees changes: the switch is seeded 0 with seed bounds 0 to 0, no page file changes, no page golden moves, and the new surface has no mount.

3. What is built
3.1 The route, in the lot-size order (route.ts:7-17), with the sibling's helpers as the sibling calls them: getCurrentUserContext(request, pool, { needsTrade: false }) from @/lib/auth/get-user-context; unauthorized(), forbiddenSubscription(), badRequestZod(zodError), rateLimited(remaining, retryAfterSec), internalError(cause, context) from @/features/leads/api/error-mapping (:13, :28, :51, :46, :80); ok(data) and err(code, message, status, details?) from @/features/leads/api/envelope (:43, :56); withRateLimit(request, { key, limit, windowSec }) from @/lib/auth/rate-limit (:98), read as rl.allowed and rl.remaining; parcelToolAccess(db, ctx) from @/lib/parcels/tool-gate (:12; any non-null answer passes, a thrown read propagates); pool and withTransaction(fn(client)) from @/lib/db/client (:129); ensureLotRecord(parcelRef, 'owner_input') from @/lib/parcels/report-record (:196; it never throws and answers 'failed' on a failed store); withApiEnvelope; logInfo.
(1) The session call; null answers unauthorized() 401 with no pool query of this route and no rate-limit call. (2) readHouseDetailsSettings(pool), one read: the switch off answers err('ENTRY_OFF', 'House details entry is not open yet', 403) before any other read or write of this route and before the body (the session call itself reads the lead_gen entitlement first, get-user-context.ts:106-111). (3) (await parcelToolAccess(pool, ctx)) === null answers forbiddenSubscription() 403 before the body and the bucket; the route holds no status set of its own. (4) request.json() in its own catch: err('INVALID_JSON', 'Request body is not valid JSON', 400). (5) the one strict parse and the field answers of 3.3 (400). (6) withRateLimit(request, { key: `parcels-house-details:${ctx.uid}`, limit: settings.per_day, windowSec: 86_400 }); not allowed answers rateLimited(rl.remaining, 86_400) 429. (7) withTransaction((client) => insertHouseDetailsEntry(client, body, ctx.uid, settings)). (8) after the commit, ensureLotRecord(body.parcel_id, 'owner_input'); its outcome joins the log line and the POST answers 200 whatever it returns; it is not called on any refusal. (9) ok({ house_details: view }). A HouseDetailsRefusal (the form of LotSizeRefusal, lot-size-entry.ts:270-275, fixed message texts only) maps to err(code, message, status, details); the outer catch is internalError(cause, { route, user_id }); the export is wrapped in withApiEnvelope. One logInfo line per request with user_id, outcome, parcel_id, duration_ms and the record outcome; each refusal code has its own outcome word in one OUTCOME map (the form of route.ts:40); never a typed value and never the body.
3.2 The body (the contract's route_request): parcel_id (string, pattern ^[A-Za-z0-9_-]{1,20}$), footprint_sqft (number, minimum 1, maximum 100000: the outer seed bounds), storeys (number, minimum 0.5, maximum 10), basement (one of the lowercase words none, unfinished, finished); all four required; additionalProperties false. The form schema (entry_request) is the same without parcel_id; a test pins route_request = entry_request + parcel_id. The schema stays in the keyword subset of scripts/surfaces/screen-checks.mjs:30 (no multipleOf, no step keyword), so the half step and the two decimals are refinements in types.ts, as the sibling adds its own (types.ts:23-28).
3.3 The parse and the field answers. types.ts builds one zod schema from the contract's route_request (z.fromJSONSchema, as types.ts:21) and adds two refinements: at most two decimals on footprint_sqft (the sibling's atMostTwoDecimals, :15) and an exact half step on storeys (Number.isInteger(storeys / step), the step read from the contract; exact for halves in binary floating point, so 2.5000001 and 2.504 are refused and 1e0 is accepted). parseHouseDetailsBody(raw) runs that one strict parse. When it fails, its issues are mapped by path to the three field codes: an issue whose path does not start at footprint_sqft, basement or storeys (an extra key, parcel_id, a body that is not an object) keeps the generic answer badRequestZod 400 and wins over any field answer; otherwise the route answers for the first field, in the fixed order below, that has a schema issue or, having none, fails its settings range. The order is footprint, then basement, then storeys (the mock's submit rule :6726 gives the first two; storeys is last because the mock's stepper cannot send a bad value).
- footprint_sqft (missing, null, a string, more than two decimals, under the schema minimum, over the schema maximum, or outside [house_details_footprint_min_sqft, house_details_footprint_max_sqft]): 400 FOOTPRINT_NOT_ALLOWED, message the mock's "Enter the footprint in square feet.", details { min_sqft, max_sqft }.
- Unit (ruled): The footprint settings house_details_footprint_min_sqft and house_details_footprint_max_sqft are kept in square feet, the unit the user types and the mock's inputs use (min 100, max 9999). The range is checked on the typed value before the conversion, so the mock's 100 and 9,999 pass exactly; the conversion to square metres (two decimals) is only for storage.
- basement (missing or not one of the three lowercase words): 400 BASEMENT_REQUIRED, message the mock's "Choose the basement."
- storeys (missing, not a number, not a half step, under the step, over the schema maximum or over house_details_storeys_max): 400 STOREYS_NOT_ALLOWED, message "Storeys must be in half steps up to the allowed maximum", details { step, max }. A typed 4.5 reaches this answer by design: the schema allows the outer bound 10, the setting refuses above 4.
- conversion: footprint_m2 = footprint_sqft / SQM_TO_SQFT (src/lib/parcels/geometry.ts, the pinned 10.7639), rounded to two decimals (NUMERIC(12,2), migrations/342_parcel_owner_inputs.sql:31). Hand values: 1,020 sq ft is 94.76 m2; 100 is 9.29; 9,999 is 928.94.
- the step 0.5 is not a tunable: it is the stored form (342:41; scripts/lib/compute/maxbld/renovation.js:137). The contract file carries it as storeys_step, the code reads it from there, and a test pins it against both texts.
3.4 The stored entry and stamp (insertHouseDetailsEntry, inside the route's one transaction, static parameterised SQL only):
- lot: SELECT p.id AS parcel_pk FROM parcels p WHERE p.parcel_id = $1; none answers 404 PARCEL_NOT_FOUND, message 'No lot has that parcel id' (the sibling's text, lot-size-entry.ts:303), nothing written.
- entered once: a read of the lot's active rows for the three keys. All three found: 409 HOUSE_DETAILS_ALREADY_ENTERED, message "House details are already entered for this lot", details { house_details: view }, nothing written. One or two found (a partial set): the same code and message with house_details null and present, the list of the stored keys, in details; no view is built and the route never overwrites.
- the write: one statement, INSERT INTO parcel_owner_inputs (parcel_id, input_key, value_num, value_word, entered_by) VALUES ($1, 'footprint_m2', $2, NULL, $5), ($1, 'storeys', $3, NULL, $5), ($1, 'basement', NULL, $4, $5) RETURNING input_key, entered_at; entered_by is the session uid; source and entered_at are the column defaults (one clock value). One statement in one transaction, so a failure on any row leaves none (342:40-42).
- a lost race: only a 23505 whose constraint is the constraint name uq_parcel_owner_inputs_active is read as a race (the sibling matches the code alone, lot-size-entry.ts:286; any other unique violation propagates to the 500). After the rollback the route reads the stored rows through the pool: three rows answer the 409 with the view, one or two the partial 409, none a sanitised 500.
- empty_lot and lawfully_existing_status are not written. Unanswered lawfully_existing_status reads as holding (renovation.js:43); an absent empty_lot is not true (:130).
- the stamp: RECORD_INPUT_SQL (src/lib/report-projection/read-stored.ts:93-103) takes the greatest entered_at and reverted_at over both input tables as input_stamp, so the lot's record goes stale on the insert and ensureLotRecord makes it current.
3.5 The settings (trap 8: each is a row of logic_variables read by readHouseDetailsSettings in one SELECT ... WHERE variable_key = ANY($1::text[]); the seed is the bound authority):
- house_details_entry_enabled: default 0, min 0, max 0, admin { hidden: 'internal' }. On only when the row value is exactly 1 and 1 is inside the seed bounds; with bounds 0 to 0 it reads off on every database until a later card raises the seed max. Before migration 347 is applied the row is absent and the reader answers off.
- house_details_footprint_min_sqft: default 100, bounds 1 to 1000; house_details_footprint_max_sqft: default 9999, bounds 1000 to 100000; house_details_storeys_max: default 4, bounds 1 to 10; house_details_entries_per_day: default 5, bounds 1 to 100.
- Group (ruled): The four shown settings go in the existing group MaxBLD Report, appended at the end of its key list; the switch is hidden (hidden: internal). MaxBLD Lot Size is not used.
- Posture per key: the switch reads off on any other value and the other four fail closed while it is on: a missing row, a value outside its seed bounds, a footprint minimum not below the maximum, a storeys maximum that is not a multiple of the step, or a limit that is not whole (house_details_entries_per_day must be an integer, as lot-size-entry.ts:99) throws, a sanitised 500 with nothing written. While the switch is off the four are not validated. The contract descriptor declares on_invalid fail for all five, as the sibling descriptor does.
- descriptions: the switch and the three limits end "CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings)"; house_details_entries_per_day ends "CONSUMED by the house-details entry route (src/app/api/parcels/house-details/route.ts)", as the sibling's per-day key names its route. step-conformance.infra.test.ts:1119 matches neither to a step.
- the schema maxima equal the seed max bounds (10 and 100000); a test pins both.
- the seed keys and the code that reads them land in one commit: a seed key no live code reads needs a badge entry in src/features/admin-controls/generated/logic-variable-effect.json (invariant 53), which is off the Files line.
3.6 The view (strict; never entered_by, never the typed value): { footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source: 'user' }. footprint_display, the stored value in whole square feet, is formatted on the server from footprint_m2 and the pinned factor in the sibling's form (lot-size-entry.ts:108, :111): 94.76 gives "1,020 sq ft", 9.29 gives "100 sq ft", 928.94 gives "9,999 sq ft"; the page never converts (fe.05). entered_at is an ISO string; entered_at_display is by formatDateDmyFixed (src/lib/parcels/lot-size-entry.ts:121-125; "9 Dec 2026", "Sep" in September, Toronto time), the formatter src/lib/parcels/tracked.ts:43 imports; the new library imports that one function from the sibling library and nothing else. The 200 data is { house_details: view }; the 409 details are as 3.4.
3.7 The contract file scripts/surfaces/_schema/house-details-entry-contract.json: $comment, members (footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source), settings, storeys_step 0.5, entry_request, route_request, response. The contract's settings member maps each short name to its full seed key: enabled to house_details_entry_enabled, footprint_min_sqft to house_details_footprint_min_sqft, footprint_max_sqft to house_details_footprint_max_sqft, storeys_max to house_details_storeys_max, per_day to house_details_entries_per_day. The library spells the same map out as HOUSE_DETAILS_SETTING_KEYS and throws at load when the two differ (the form of lot-size-entry.ts:30-41). types.ts builds its schemas from this file only and never imports the library (a test pins it).
3.8 The descriptors. The census is the source of record: scripts/violations/generate-surface-registry.mjs emits each descriptor from its census entry.
- contract_parcels_house_details_entry (kind CONTRACT, archetype MUTATION, scope parcel_product, feature F02, the next contract ref): guards.session authenticated with the evidence lines of the new route; entitlement parcel_tool, on_missing 403; rls_class B (parcel_owner_inputs: RLS on, no policy, 342); errors.classes 401, 403, 400, 404, 409, 429, 500; config.logic_variables the five keys with min, max and on_invalid fail; outputs.tables parcel_owner_inputs and parcel_report_records; evidence.files naming the route; checks: the switch-off no-write check, the error envelope, the field whitelist parity and an auth_class_parity check at severity FAIL (the form of contract_parcels_tracked_favourite), so no exception row is needed.
- report_house_details_entry (kind SURFACE, archetype FORM, platforms web only, ref S-103, scope parcel_product, feature F02): render.form.schema_ref the contract file's entry_request; fields footprint_sqft (number, label, placeholder), storeys (number, label), basement (select, label); submit; six states static, loading, error, hit, unauthorized, offline; inputs and outputs contract_ref the new contract; inputs.answer contract with an error state and an errors answer; an auth_class_parity check. The descriptor vocabulary has no step keyword and the form renderer has no stepper, so the mock's step of 10 and the storeys stepper are not declared here (9.1).
- The list (ruled): converted is the right list: report_house_details_entry is a declared FORM surface rendered from its descriptor, listed converted with no mount of its own exactly as report_lot_size_entry is; task-556 builds the form a user sees.
- content, 19 keys, hand-derived from formTree (src/components/surfaces/web/FormBinding.tsx:43-75): 3 labels, 1 placeholder, 3 basement options, 1 submit, 7 errors (required, type, enum, const, minimum, maximum, additional_properties), 4 states (error, hit, unauthorized, offline). From the mock's label table (:3021): "Footprint", "Storeys", "Basement", "None", "Unfinished", "Finished", "Add details", the placeholder "1,020" (:6141), errors.enum "Choose the basement.".
- The other words (ruled): the ten content strings the mock does not give follow the sibling file report_lot_size_entry.content.json line for line where the text is generic, and are lane-written where it is not; the API messages of ENTRY_OFF, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED and PARCEL_NOT_FOUND are the texts of 3.1, 3.3 and 3.4. No user reaches any of them on this card; task-556 re-checks each one that can reach a user against the mock before the flip (9.1).
- 375 px and tablet: nothing is drawn by this card; the descriptor declares breakpoints mobile_first as its sibling does.
3.9 Security duties (Spec 00 section 4; RR-0464; each has a test in section 5):
- auth: the session call is the first await; 401 before any query of this route. The class of /api/parcels is authenticated (src/lib/auth/route-guard.ts:127).
- entitlement: the shared gate, 403 before the body and the bucket.
- identity: entered_by is the session uid only; a ?uid= parameter is ignored and a body uid is refused.
- input: one strict parse, closed key set, numeric bounds from settings, closed word set, a pattern on parcel_id; static SQL with parameters; the closed interpolated set of src/tests/src-sql-ledger.logic.test.ts:237 stays 30.
- rate: a per-user daily bucket from a setting. Exploit reading: as in the sibling, a refused body is not counted (route.ts:13-14), so a caller with a plan can send refused bodies at the cost of three reads and, for a trial account, a possible write each (the session call's entitlement read with its trial expiry, the settings read, the gate's read). Accepted on this card because the sibling does the same and AC1 fixes the order; the output grounder reads it again under RR-0464. A repeat submit for an entered lot spends one token of the day before its 409 (9.1).
- Shared data and the flip: the entry is per lot, shared and entered once (Spec 126:903-911), and no route reverts an owner input, so this card ships the route with the switch seeded 0, seed bounds 0 to 0 and hidden: it cannot write on any database. task-556 is the existing card that raises the seed max bound and turns the switch on, as its last step, and it may do so only when all five hold: (1) the admin revert of a house-details entry is built and folded (task-213, a dependency of task-556 through the card tool); (2) migration 347 is applied on dev by the operator's own typed GO; (3) the page of task-556 is built; (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, and the two See details sentences); (5) the operator has decided the footprint-against-lot limit of section 6. Nobody flips the switch on this card; each dev step is the operator's typed GO (RR-0709).
- What a stored entry does to the compute: once a lot has an entry, the one-lot compute runs with owner_input and fails closed on any nonzero census close count (src/lib/parcels/report-compute.ts:144-150), so an implausible entry can leave that lot's record failing (ensureLotRecord answers 'failed', the POST still answers 200) until the entry is reverted. Reachable only after the flip; it is why conditions 1 and 5 exist.
- personal data: entered_by is stored (FK to auth.users, ON DELETE SET NULL) and never sent; the route's own log lines and contexts carry no typed value; the 409 sends the stored values, which are shared by rule, without the author. The shared helper internalError logs the thrown error object itself (error-mapping.ts:82), as for every route.
- error bodies: the envelope only; a database failure is a 500 with no raw text (src/tests/api.infra.test.ts:707-720 scans every route file).
- no meter: the route imports no openReport (src/tests/parcel-tool-meter.logic.test.ts T13) and writes no usage row.
3.10 Database work. Migration 347 is settings only: one INSERT of the five keys into logic_variables (variable_key, variable_value, variable_value_json NULL, description) ON CONFLICT (variable_key) DO NOTHING, in one transaction, each value the seed default, each description byte-identical to the seed, the reversing DELETE as commented lines in its DOWN block, the header "WRITTEN, NOT APPLIED" (the form of migrations/338_nearby_coa_reach_settings.sql). No table, no column. The lane makes no database connection. The migration is frozen from the work commit; any later edit of it, or of a seed description or bound it copies, needs a new rehearsal. Section 8 has who and when.
3.11 Engine hand-off (RR-1228). Nothing in renovation.js or the reader changes. After the insert the lot's active rows are read by RECORD_INPUT_SQL as one map, typed by ownerInputOf (read-stored.ts:201-235), passed as owner_input (report-compute.ts:138); renovationApplies (renovation.js:16-20) then holds, missingFields (:27-35) is empty, and the step and word checks (:137-138) pass because the route enforces the same rules, exactly, before the write.
3.12 What task-556 binds to: the route path and verb; the body of 3.2 (footprint in square feet with at most two decimals, the lowercase basement words); the codes, messages and details of 3.3 and 3.4 in the order of 3.3; the 200 data and the two 409 forms with the wrapper key house_details; the view of 3.6 with footprint_display; the library exports HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day) and the stored view reader; the contract file's entry_request and storeys_step. The declared surface is web only: a phone form adds the mobile platform on its own card and re-pins pins 1 to 5.

4. Per-file changes, then the regeneration order
The lane does not edit .cursor/MCFRONTEND-QUEUE.md: the orchestrator writes row MF-143 on the board before launch (section 12), and the path stays on the Files line only because the launch merge carries it (scripts/hooks/check-task-files.mjs:83 refuses a staged path outside the line and nothing else, so a listed path may go unchanged).
Written by hand:
- scripts/seeds/logic_variables.json: five entries (3.5).
- migrations/347_house_details_entry_settings.sql (3.10).
- scripts/generate-logic-variable-groups.mjs: four keys at the end of the "MaxBLD Report" key list.
- scripts/surfaces/_schema/house-details-entry-contract.json (3.7).
- scripts/surfaces/_schema/census/contracts.json and census/web-product.json: one entry each (3.8), modelled on the lot-size entries.
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json (19 keys).
- scripts/surfaces/_schema/converted-surfaces.json: scope.expected_count 40 to 41 (:5); 'report_house_details_entry' appended at the end of converted (:7).
- scripts/analysis/rule-lists.json: row surface-contract-routes (:136) gains "src/app/api/parcels/house-details/route.ts" in sorted place. A protected path: the row edit lands in the work commit, which moves no task to a finished status; none of base_ref, finished_statuses, protected_paths, exempt changes.
- src/app/api/parcels/house-details/route.ts, types.ts; src/lib/parcels/house-details-entry.ts. No non-null assertion in any of the three.
- the tests of section 5.
- Spec 135: the new row (status RULED, lock `src/tests/parcels-house-details-route.infra.test.ts`, red evidence docs/reports/red-evidence/MF-143/c1-red.txt) and the dated note on line 17; Spec 126: one dated note under 11a.9 (the input contract, entered once, shared, no lawfully-existing question by RR-1222 item 4, the revert owed on task-213, the five conditions before the flip on task-556) and one under 11b (the two descriptors, the surface converted with no mount, the five settings), naming the route and the library in backticks.
Generated, in this order, each then checked:
1. node scripts/violations/generate-surface-registry.mjs writes the two descriptors and the two 127 pages; check: the same with --check; then --self-test.
2. the six goldens under src/tests/fixtures/surfaces/report_house_details_entry/ by buildGoldens (src/tests/surfaces/surface-goldens.ts) through npx tsx of a one-line caller; check: admin-media.golden.test.ts T7. Every golden is new and has this one writer (trap 9).
3. node scripts/generate-logic-variable-groups.mjs (the write form is the only writer of the groups file, :1428), then at once git checkout -- scripts/steps/_schema/programme-items.json: the same pass rewrites that file's ADMIN-1 count (:1455-1472; it reads 1097 at the head) and the path is off the Files line; check --check, which writes nothing.
4. npm run logic-vars-docs; check node scripts/generate-logic-vars-docs.mjs --check.
5. node scripts/analysis/report-fields.mjs --write (the seed sha line of both inventory files); check --check.
6. node scripts/analysis/src-sql-ledger.mjs --write; check --check.
7. node scripts/analysis/gates/consumer-registry.mjs --write; check --check. The lane reads the result by git diff: exactly two new src_sql rows (parcels.id and parcels.parcel_id read by the new library) and no other change; any other result is a STOP with a route ruling.
8. npm run target-files (the consumers line of the generated block in docs/specs/01-pipeline/55_source_parcels.md gains the library); check node scripts/analysis/generate-target-files.mjs --check.
9. node scripts/surfaces/generate-surface-handbook.mjs --write (Spec 136 and the rule map); check --check.
10. npm run system-map, after the Spec 126, 135 and 136 edits: the generator takes the test and source lists of Specs 126 and 135 from the whole spec text (scripts/generate-system-map.mjs:90-103), so their rows gain the new lock, route and library; check: src/tests/system-map.infra.test.ts, as .husky/pre-commit-checks.sh:40 runs it.
11. node scripts/analysis/rule-lists.mjs page --write; check page --check.
Must not move (a move is a STOP with a route ruling, the path is off the Files line): scripts/steps/_schema/programme-items.json (restored at step 3), src/lib/surfaces/generated/, src/features/admin-controls/generated/logic-variable-effect.json, mobile/src/generated/surfaces/ and mobile/__tests__/fixtures/ (node scripts/surfaces/emit-mobile-surfaces.mjs --check), docs/reference/maxbld-report-v2-schema.md and scripts/surfaces/_schema/binding-sources.json (node scripts/analysis/report-schema.mjs --check), any other spec's generated Target Files block, any golden of another surface.

5. Tests first, and the pin table
Written before the code and shown red in docs/reports/red-evidence/MF-143/c1-red.txt (a saved run; the work commit lands them green with c1-green.txt).
New files:
- src/tests/parcels-house-details-route.infra.test.ts (the mocked-route harness of parcels-lot-size-route.infra.test.ts, the seed Proxy lifting the switch's max): T1 the lock, no write path is reachable while the switch is off, and the committed seed keeps it 0, 0 to 0, hidden; T2 the trade-less context; T3 no session 401 before the switch is read; T4 the gate: an active parcel_tool passes, a lapsed one is 403 before the body and the bucket; T5 invalid JSON 400; T6 each extra key (lawfully_existing_status, empty_lot, entered_by, uid), a bad parcel_id and a non-object body answer the generic 400, also when a field is faulty too; T7 footprint: 100, 9,999 and 1020.25 pass; missing, null, a string, 0, -5, 100001, 99.99, 10,000 and 1020.125 each answer FOOTPRINT_NOT_ALLOWED with the mock sentence and the bounds in details; T8 storeys: 0.5, 1, 2.5, 4 and 1e0 pass, and 4.5 passes under a lifted maximum of 10; missing, a string, 0, -1, 0.25, 1.3, 4.5, 11, 2.5000001 and 2.504 answer STOREYS_NOT_ALLOWED with its text and { step, max }; T9 basement: the three lowercase words pass; a fourth word, "None" and a missing key answer BASEMENT_REQUIRED with the mock sentence; T10 the order: footprint, basement and storeys all faulty answers FOOTPRINT_NOT_ALLOWED; basement and storeys faulty answers BASEMENT_REQUIRED; storeys alone faulty answers STOREYS_NOT_ALLOWED; T11 429 on the parcels-house-details:{uid} bucket with the setting as limit and 86_400 as window, nothing read past it or written; T12 404 with its text; T13 409 with { house_details: view } for a full set and with house_details null and the present keys for a partial set, nothing written; T14 a 23505 on uq_parcel_owner_inputs_active is the same 409, a 23505 on another constraint is a 500, and a race whose re-read finds no row is a 500; T15 the same body twice writes once; T16 the insert: one statement, three rows, the session uid, 1,020 sq ft stored as 94.76, no empty_lot and no lawfully row; T17 the one INSERT carries all three rows and the pool receives no write (planted twin: a copy that writes through the pool fails); T18 the 200 data is { house_details: view }, strict, with footprint_display "1,020 sq ft" and never entered_by or the typed value; T19 a 23:30 Toronto entry on 30 September shows "30 Sep" and the Toronto day; T20 settings fail closed while on: a missing row, a value outside its bounds, a limit of 2.5, a footprint minimum equal to the maximum and a storeys maximum of 3.7 each answer a sanitised 500 with nothing written; T21 the log line carries user_id, duration_ms and the outcome word of each refusal code, and the context is a whitelist; T22 a database failure in the deepest call, thrown with a detail that holds the typed value, is a 500 whose body, and whose route-own log line and context, do not carry it (the thrown error object itself is logged by internalError, 3.9, and is not asserted); T23 ensureLotRecord is called once after the transaction with the lot and owner_input, a store that answers 'failed' still answers 200, and it is not called on the closed switch or on any refusal; T24 the route reads the switch before any other DB call of its own and before the body (text order pin); T25 route_request = entry_request + parcel_id, the types never import the library, the schema maxima equal the seed max bounds, the step equals 342:41 and renovation.js:137, the settings map equals the library's, and the issue-to-code mapping of 3.3 is the only source of the three field codes; T26 a refused body does not call the rate limiter.
- src/tests/house-details-entry.logic.test.ts: the conversion (the three hand values), the display, the settings reader's states, the stored view from rows. Each with a planted twin.
- src/tests/property/house-details.property.test.ts: a fast-check property test of the conversion (Spec 00:379): for any typed value in the outer bounds with at most two decimals the stored value has two decimals, converts back to within half of the last stored digit (0.005 m2 times the factor), and is monotonic.
- src/tests/migration-347-house-details-settings.infra.test.ts (the form of migration-338-nearby-coa-reach.infra.test.ts): one INSERT of the five keys in order, each value the seed default, each description byte-identical, variable_value_json NULL, ON CONFLICT DO NOTHING, no UPDATE, one transaction, a comment-only DOWN; the seed rows' bounds, group and hidden values.
Changed files:
- src/tests/db/parcel-owner-inputs.db.test.ts: part (g), WRITTEN, NOT RUN in the lane: insertHouseDetailsEntry on the real table writes three active rows with one entered_at; a bad basement word planted by a direct statement is refused (23514) and leaves no row; a second entry is 23505 on the named constraint; readRecordInputs then returns the typed owner_input and a moved stamp.
Pin table (file:line, prior, new, the twin that bites; every red is recorded in docs/reports/red-evidence/MF-143/c1-red.txt):
1. src/tests/surfaces/surface-conformance.logic.test.ts:311. Prior 'S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4)'. New 'S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4)'. Twin: expected_count left at 40 gives the SV-DESC scope finding (screen-checks.mjs:197).
2. :344. Prior 'S-screen ok (26 surfaces, 148 goldens)' and 'S-sbind ok (26 surfaces, 715 strings)'. New '(27 surfaces, 154 goldens)' (six web states) and '(27 surfaces, 734 strings)' (19 keys). Twin: a twentieth key in a temp copy is an orphan content key finding.
3. :597. Prior 182. New 184 (one CONTRACT and one SURFACE descriptor). Twin: the tree before the generator run reads 182.
4. src/tests/surfaces/surface-validate.logic.test.ts:114. Prior, the whole expected string: 'surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4) · S-screen ok (26 surfaces, 148 goldens) · S-sbind ok (26 surfaces, 715 strings) · S-page ok (4 of 4 screens)\n'. New: the same string with 'examined 41', 'converted 27', '(27 surfaces, 154 goldens)' and '(27 surfaces, 734 strings)'; every other clause unchanged. :115, the startsWith prefix, is unchanged. :116 'S-desc ok (examined 40 in scope:' becomes 'examined 41'. Twin: the manifest edited with no goldens prints a finding.
5. src/tests/surfaces/admin-media.golden.test.ts:43. Prior 93. New 99. :72 the exact list gains 'report_house_details_entry' last.
6. src/tests/control-panel.logic.test.ts:72 (EXPECTED_LOGIC_VAR_KEYS; the lot-size keys sit at :276-283) gains the five keys. The case 'has no extra keys beyond the expected set' (:884-888) is red on the new seed before the re-pin; 'contains all expected logic variable keys' (:877-882) is red on the re-pin without the seed. :955 and :961 read the same list.
7. src/tests/parcel-routes.security.test.ts: the ROUTES table (:118-127, seven rows; the lot-size row is ROUTES[2], used by index at :164) gains the POST as its eighth row; :128 const TRACKED = ROUTES.slice(3) becomes ROUTES.slice(3, 7); the seed Proxy (:48-51) also lifts house_details_entry_enabled; db() gains a branch for the new settings read beside the lot-size branch at :85 and before the general branch at :100, and the transaction mock (the insert branch at :108) answers the lot read, the active-rows read and the INSERT INTO parcel_owner_inputs. New case: the insert carries the session uid, never the ?uid value. Twin: without the slice bound the Tracked cases run on the new row and fail.
8. src/tests/parcel-tool-gate.logic.test.ts:48-52 (G6) gains expect(usesSharedGate(read('src/app/api/parcels/house-details/route.ts'))).toBe(true). Twin: a route copy holding its own status set fails usesSharedGate (:46).
9. scripts/analysis/rule-lists.json:136 (read by src/tests/backlog/rule-lists-table.logic.test.ts:102-111, not edited): with the census entry and without the glob, routeDrift reads the new route as missing; with both, none. EXPECTED_UNROUTED (:130) does not change.
10. scripts/surfaces/_schema/converted-surfaces.json:5 expected_count 40 to 41.
11. docs/reference/logic-variables-registry.md, its last line "Generated from 1111 seed vars": 1116, by its generator.
12. docs/specs/00-architecture/00_system_map.md: the rows of Specs 126 and 135 gain the new paths, by its generator (system-map.infra.test.ts:28 compares bytes).
Not moved, checked by grep: surface-conformance :482 [19, 8, 37]; render-smoke.logic.test.ts:78 17; api.infra.test.ts:571 18; src-sql-ledger.logic.test.ts:237 30; the non-null map; METER_CALLERS.
Each count is moved by the one work commit only; a fix commit that moves one re-pins it with its own red file (trap 1).

6. Locks stricter than the operator's words, and one accepted limit
- The storeys and footprint limits are settings with seed bounds; the mock values are the seed defaults. The mock's script checks only the minimum (:6726); its 9999 is the input's max attribute, so the server's upper bound is stricter.
- At most two decimals on the typed footprint: 1020.25 passes and 1020.125 is refused with the footprint answer. Basis: the sibling's rule (types.ts:15, :24-27) and the two-decimal column (342:31). The mock's step of 10 is not a server rule.
- The half step is exact, not tolerant: the table would round 2.504 to 2.50 and store a value nobody typed.
- The day window of the rate limit (86_400 seconds) is the unit of house_details_entries_per_day, a constant in the route as in the sibling (route.ts:41), not a sixth setting; T11 pins it.
- The schema maxima are pinned to the seed max bounds. A partial stored set is refused as entered. The refusal order is pinned for all three fields. The switch reader treats anything but 1 inside the seed bounds as off. Both descriptors declare the auth class parity check. The footprint settings are in square feet.
- The log key is user_id (Spec 00:431); the sibling logs uid.
- Accepted limit, named: No check of the footprint against the City lot area is built on this card. A 9,999 sq ft footprint is accepted on a small lot. No rule or ruling settles it: the mock checks only the minimum, the City area can itself be wrong (the lot-size entry exists to correct it), and a hard refusal would block a true entry. The operator decides before the switch is turned on (3.9, condition 5); the orchestrator tells him. This item is pending his answer, and the plan builds the recommended default (no check). If he asks for a refusal, task-556 adds it before it raises the seed bound, with its own code, sentence and tests; nothing on this card changes.

7. Commits
- Commit shape (ruled): one work commit C1 after C0. The migration is in C1 because the seed keys, their reader, the census entry, the route file, the table row, the register row and its lock depend on each other at the commit gates. The rehearsal starts after C1, as RR-1060 asks only that it come before the review diff.
- C0, records only: prereg-MF-143-1.json (round 283) alone with the card file and the panel record docs/reports/panels/MF-143.json, before any surface path moves. Message form: "docs(137_mcqueue): task-555 commit 0, prereg-MF-143-1 (round 283) alone with the card file and the panel record". The prereg's rules[] lists the RULED rows the card rests on (FE-05, FE-15, FE-18, FE-20, FE-31, FE-32, FE-47); expected_moves empty; every CoA total copied by script from prereg-MF-142-1.json.
- C1, the one work commit: everything of section 4 with c1-red.txt and c1-green.txt. Message form: "feat(126_maxbld_surface_standard): MF-143 C1, the house-details entry, server side: POST /api/parcels/house-details behind its switch (off), its checks, the stored entry and stamp, five settings (migration 347, written, not applied), the input contract and the two descriptors (task-555)", a body by group, then Operator-Ruling: (RR-1226, RR-1222, RR-1228, each with date, log path and words), Spec-diff:, Task: task-555, McFrontend-Task: MF-143. C1 leaves the card RUNNING.
- Permission: RR-1235 rules that the words form may be used now for this card's row-adding commit: the message names the new register row in words, with no new-row id and no token of the forms M-n, LC-n, R-XX, INV-n or BOOT-1 (the parity check is named in words too) (trap 3; RR-0672 item 2). The lane sends the orchestrator the full message text, then makes the commit through the real hooks once in that form. Fallback only: if the permission system still denies it, the lane does not retry, reword, bypass a hook, or add a second pre-registration; it reports the denial text with the tree staged, stops, and does no step that needs the commit hash.
- Before the wide run in C1: the related-tests command of CLAUDE.md Allowed Commands on the three new source files; then the wide related run; a red outside the pin table is a STOP with a route ruling, not a re-pin.
- After C1: section 8, the measured size, the station, then the review diff once REHEARSAL.pass exists. Every later commit that narrows or re-pins a lock has its own cN-red.txt first.

8. Database schedule and hand-offs (ruled; the lane makes no database connection)
0. Orchestrator, before launch: the queue commit of section 12 item 8, and it parse-tests the three-row INSERT on the test stack, where 342 is applied (the statement of 3.4 inside BEGIN and ROLLBACK), and records the run in the job folder. Part (g) is then the first run of the library's own code.
1. Lane, after C1: sends the orchestrator the sha256 of migrations/347_house_details_entry_settings.sql and the commit hash.
2. Orchestrator, no operator needed (RR-0709): builds the DB job MF143-347 on the MF110-338 form, has the separate idempotency-lens seat read it, runs the test-stack rehearsal (rehearse.zsh), and writes REHEARSAL.pass with target=127.0.0.1:55322/... and migration=347_house_details_entry_settings.sql sha256=<64 hex>; runs src/tests/db/parcel-owner-inputs.db.test.ts under npm run test:db with zero skipped. The lane runs the station meanwhile.
3. Lane: runs check-lane-close.mjs --review-diff only after REHEARSAL.pass names the file and its sha256.
4. OPERATOR ONLY: the dev apply (export JOB_TARGET=dev GO='OPERATOR-GO MF143-347', then c1 to c4 typed in his terminal). Not needed to build, review or fold this card. Per RR-0763 one typed GO may cover 347 with another migration that is rehearsed and ready at the same time.
- Planned stops, and no others: a permission denial at C1, a must-not-move file moving, a registry result other than two new rows, a red outside the pin table, and the size bound.

9. Owed rows (RR-1018). The texts are the dated notes of 2026-12-20 already on the six cards, and the correcting notes of 2026-12-21 the orchestrator writes before launch from the round 1 ruling; the card files stay off this card's Files line.
9.1 task-556: the contract of 3.12 with the texts, the wrapper key, footprint_display and the lowercase basement words; it raises the seed bound and flips under the five conditions of 3.9; its form never re-posts after a 409 or in the hit state (a repeat spends a token of the day); the footprint step of 10, the storeys stepper and its button names come from the mock on that card; the web form on maxbld.ca needs a MAXBLD_ROUTES row in src/lib/auth/host-policy.ts (:66-72 list only lookup and entitlement) with its host-table test, the path put on its Files line through the card tool.
9.2 task-537: its body already rules the storeys picks (0.5 and 1 pick one storey, 1.5 and 2 two, 2.5 and 3 three, 4 or more three), so only 3.5 storeys is open on task-537; its Option 7 cell question is not answered here.
9.3 task-213: the admin revert of a house-details entry, added to that card's scope: the revert is key-scoped and reverts the three house rows together (the table will also hold the Semi keys, and a partial revert would block re-entry for good); five a day is the seed default of a setting, and the bucket counts every valid-shaped request.
9.4 task-282: its live-database arm is part (g); the whole-path proof of task-282 runs after the flip, or on a test copy of the seed as the route tests lift the bound, with no repo change by that card.
9.5 task-276: its states are condition 4 of the flip.
9.6 task-126: the media-row read of task-554 plan 3.7 is still owed; the dev read of task-126 needs the operator's typed GO in his terminal and a read block of its own (job MF143-347 is a settings insert and holds no such read).

10. Readers, one path per line (node scripts/analysis/plan-readers.mjs --files with the Files line of the Description)
How the seed readers were sorted: the files that name the settings seed were scanned by script at 3db4254a8 for a loop over the whole seed; each file with a loop was read at the cited line and has its own reason; the others read named keys and were not each read by eye. The builder's re-run of the readers tool and the wide related run of C1 are the second check; a red there outside the pin table is a STOP with a route ruling.
Tools and sources:
- .husky/pre-commit-checks.sh: not changed, :21 runs the groups generator's check form and :40 the system map test; both stay green after regeneration
- scripts/analysis/backlog-fold.mjs: not changed, :421 reads the table's lists and generated_by keys; the row edit adds one glob and no key it reads
- scripts/analysis/backlog-lane.mjs: not changed, :158 resolves a task's lists from the table; one added glob changes no existing path's result
- scripts/analysis/gates/consumer-registry.mjs: not changed, :161 is the registry's own writer; it is run in write form and its code is unchanged
- scripts/analysis/gates/rule-map.mjs: not changed, :24-25 name the rule map and handbook as outputs; both are regenerated by the unchanged CLI
- scripts/analysis/gates/step-registry.mjs: not changed, :38 reads registry rows to render step entries; two more src_sql rows are data it already renders
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, :22, :25 and :321-323 read the next-id lines, the rows and the line naming a new migration; the orchestrator's row MF-143 names migration 347
- scripts/analysis/rule-lists.mjs: not changed, :898 writes the rule-lists page; it is run in its page write form with its code unchanged
- scripts/analysis/src-sql-ledger.mjs: not changed, :65 is the ledger's writer; it regenerates the ledger with the new library, code unchanged
- scripts/generate-system-map.mjs: not changed, :90-103 take a spec's files from its whole text; it is run to write the map, its code is unchanged
- scripts/hooks/check-lane-close.mjs: not changed, :1221 and :1283 read the deciding keys from the board's table; the row edit touches none of them
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, :19 reads converted for mobile targets and :33 eight named page settings; the new surface is web only
- scripts/surfaces/generate-surface-handbook.mjs: not changed, :35 reads the register rows; it is run in write form with its code unchanged
- scripts/violations/generate-surface-registry.mjs: not changed, :74 and :86 name its two pages; it is run to emit, its code is unchanged
- src/features/admin-controls/components/GlobalConfigCard.tsx: not changed, :27 renders each key of the generated groups; four more keys in an existing group use the same code
- scripts/analysis/bylaw-validation/coa-scorecard.mjs: not changed, :72 reads named seed keys only, none of the five added
- scripts/analysis/bylaw/code-link.mjs: not changed, :32 reads named seed keys only, none of the five added
- scripts/analysis/cloud-pre-dispatch.mjs: not changed, :321 reads named seed keys only, none of the five added
- scripts/analysis/enrich-centreline-cohort-differential.js: not changed, :71 reads enrich_centreline keys only, none of the five added
- scripts/analysis/gates/closed-bounds.mjs: not changed, :196 checks bounds of its closed list of shared keys; the five added keys are not on that list
- scripts/analysis/gates/variable-effect.mjs: not changed, :43 derives unread seed keys; the five keys are spelled whole in the new library, so no badge is derived
- scripts/analysis/gates/variables.cjs: not changed, :24 serves keys with the gate_ and tooling_ prefixes only; the five keys start house_details_
- scripts/analysis/step-validate.mjs: not changed, :335 reads the seed for step checks; no step descriptor declares any of the five added keys
- scripts/lib/compute/compute-maxbld-scenarios.js: not changed, :45 reads the step's own named settings; the five added keys are not step settings
- scripts/lib/config-loader.js: not changed, :63-65 builds its fallback map from every seed default; five more entries join it and no step reads them
- scripts/lib/step/config.js: not changed, :131 resolves a step's declared keys from the seed; no step declares any of the five added keys
- scripts/one-time/measure-assert-parcel-sanity-distribution.js: not changed, :23 reads parcel_sanity keys only; a one-time script not run here
- scripts/reconcile-runs.js: not changed, :106 reads its own named run settings only, none of the five added
- scripts/seeds/apply-logic-variables.js: not changed, :40 applies seed rows on an operator's command; it is not run by this card
- src/lib/admin/control-panel.ts: not changed, :17 and :351-363 build the defaults map from every seed key; its code is unchanged and its test's key list is re-pinned (pin 6)
- src/lib/admin/parcel-lookup.ts: not changed, :16 reads named lookup settings only, none of the five added
- src/lib/entitlements/index.ts: not changed, :29 reads the report limit keys only, none of the five added
- src/lib/media/contract.ts: not changed, :16 reads the Admin Media keys only, none of the five added
- src/lib/parcels/geometry.ts: not changed, :1 reads parcels_sqm_to_sqft only; the new library imports its constant and changes nothing in it
- src/lib/parcels/lot-map.ts: not changed, :13 reads the lot map settings only, none of the five added
- src/lib/parcels/lot-size-entry.ts: not changed, :24 reads the seven user_lot_size keys only; the new library imports formatDateDmyFixed (:121) and nothing else from it
- src/lib/parcels/lot-view.ts: not changed, :16 reads the lotview_ keys only, none of the five added
- src/lib/parcels/report-record.ts: not changed, :33 reads one timeout key; ensureLotRecord (:196) and its owner_input trigger (:82) are called as they are
- src/lib/placements/contract.ts: not changed, :15 reads the Admin Placements keys only, none of the five added
- src/lib/report-projection/project.ts: not changed, :35 reads named projection settings only; the projection is not touched
- src/lib/report-projection/read-stored.ts: not changed, :24 reads one timeout key; RECORD_INPUT_SQL (:93-103) and ownerInputOf already read the rows this card writes
- src/lib/stripe/parcel-checkout.ts: not changed, :31 reads the checkout settings only, none of the five added
- src/lib/surfaces/maxbld-subscribe.ts: not changed, :29 reads the plan display settings only, none of the five added
Tests that read the table, the pages, the queue, the specs, the census, the manifest or a generated copy:
- src/tests/backlog/backlog-fold.logic.test.ts: not changed, :31 and :493 read the generated set's keys or build a table in a temp tree; no glob of the routes row is pinned
- src/tests/backlog/backlog-lane.logic.test.ts: not changed, :734, :1421 and :2267 run the lane tool on temp tables; the real row's globs are not pinned
- src/tests/backlog/check-lane-close.logic.test.ts: not changed, its cases build tables, pages and queue text in fixtures; no line pins the real routes row
- src/tests/backlog/plan-readers.logic.test.ts: not changed, :59 names the rule-lists page as an example of a generated output only
- src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :102-111 compares the routes row to the census and stays green when both gain the route (pin 9)
- src/tests/backlog/rule-lists.logic.test.ts: not changed, :59 resolves an existing path and :382-388 name generators; one added glob changes no existing path's lists
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, :139 compares the lookup contract's census entry with its descriptor; that entry is not touched
- src/tests/gate-consumer-registry.infra.test.ts: not changed, T3 (:153) asserts the registry is fresh, which section 4 step 7 keeps true
- src/tests/gate-spec-diff.infra.test.ts: not changed, :105-118 use the Spec 55 path as a string in decision fixtures and never read the file
- src/tests/generate-target-files.infra.test.ts: not changed, :272 asserts Spec 55 holds the live declared body, true after section 4 step 8
- src/tests/hooks-composition.infra.test.ts: not changed, :331 pins the pre-commit list and :712 the pin table; neither list is edited by this card
- src/tests/system-map.infra.test.ts: not changed, :28 compares the committed map with a fresh generation; green after section 4 step 10
- src/tests/variable-effect.infra.test.ts: not changed, it compares the committed badge file with the gate's derivation; the five keys are read by live code, so neither side moves
- src/tests/logic-variable-groups.infra.test.ts: not changed, it runs the groups generator's check form on the real seed; green after section 4 step 3
- src/tests/logic-vars-registry.infra.test.ts: not changed, it runs the registry page's check form; green after section 4 step 4
- src/tests/control-panel.ui.test.tsx: not changed, :161-191 render every key of the groups file and count the 220 seq-band keys; four more keys of another kind leave that count
- src/tests/global-config-card-stepfor.logic.test.ts: not changed, it tests decimalPlaces and stepFor on literal values and reads neither the seed nor the groups file
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it classifies paths and parses register rows from fixtures; no count of real rows is pinned
- src/tests/mcbylaws-gate.logic.test.ts: not changed, :566 and :976 name the register and the seed in gate fixtures; no real row or key is pinned
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, :16 names the queue path; every case builds its queue text in memory
- src/tests/migration-303-parcel-tool.infra.test.ts: not changed, :112 pins the first keys of the group MaxBLD Plan, which is not edited
- src/tests/migration-307-parcel-map.infra.test.ts: not changed, :36 pins the first keys of the group Parcel Lookup, which is not edited
- src/tests/migration-maxbld-plan-display-prices.infra.test.ts: not changed, :58-59 read named rows of the registry page; those rows do not move
- src/tests/spec-notes-1b.logic.test.ts: not changed, it reads the task-376 notes by their marker and two named contracts' census entries; none is touched
- src/tests/surface-registry.infra.test.ts: not changed, :27-28 assert the two generated pages current and :326 unique refs; true after section 4 step 1
- src/tests/surfaces/auth-class-parity.infra.test.ts: not changed, both new descriptors declare the check, so no finding and no exception row is added (:100)
- src/tests/surfaces/contract-binding.logic.test.ts: not changed, it pins the row and resolver of its own register row (:32, :148) and no count of contracts
- src/tests/surfaces/failure-state-declared.logic.test.ts: not changed, the new surface reads a contract and declares an error state and an errors answer
- src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, :490-491 assert the generated pair current, true after section 4 step 9
- src/tests/surfaces/lot-map-help-link.logic.test.ts: not changed, :144 reads one named queue row of its own task; that row is not touched
- src/tests/surfaces/mcfrontend-queue.infra.test.ts: not changed, it judges where queue headings sit; the lane writes no queue line (the orchestrator's row)
- src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Spec 126 status block and its 11b.3 pointer; the two dated notes leave both
- src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, canaries a to d copy the live tree and run the shipped checkers; green with no edit
- src/tests/surfaces/nav-tab-switch.logic.test.ts: not changed, :31 reads the manifest for mobile tab surfaces; the added surface is web only
- src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, the new RULED row names a lock file that exists in the same commit
- src/tests/surfaces/render-smoke.logic.test.ts: not changed, :78 counts the states of three media surfaces (17); the new surface is not among them
- src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, it reads five named notes of Specs 126, 100 and 135; none is edited
- src/tests/surfaces/scope-fence.logic.test.ts: not changed, :27 reads the manifest's scopes; the new descriptors name no lead table, screen or route
- src/tests/surfaces/screen-checks.logic.test.ts: not changed, :188 edits a fixture copy of the manifest in a temp tree; the real file is not pinned
- src/tests/surfaces/screen-fixture.ts: not changed, :48 and :143 copy Spec 126 and the queue into fixture trees as text; no content is pinned
- src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, :123 and :227 read named queue rows of its own task; those rows are not touched
- src/tests/surfaces/search-reports-left.logic.test.ts: not changed, :145 compares the entitlement contract's census entry with its descriptor; not touched
- src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13-14 check where Specs 135 and 136 sit in the tree; neither file moves folder
- src/tests/surfaces/static-page.logic.test.ts: not changed, :36 reads the manifest for the static pages of F06; the added surface is a FORM in F02
Tests with a loop over the whole seed (each read at the cited line):
- src/tests/admin-placements-seed.logic.test.ts: not changed, :109 filters the seed by the group Admin Placements; the five keys are in another group or hidden
- src/tests/admin-step-registration.logic.test.ts: not changed, :193 uses the seed's key set to check badge variables are registered; more keys cannot fail it
- src/tests/assert-lifecycle-phase-distribution.infra.test.ts: not changed, :342 filters the seed to lifecycle_seq_band_ keys with a null default; no new key matches
- src/tests/assert-schema-ledger-locks.logic.test.ts: not changed, :48 maps every seed key to a mock settings row; five more rows no step reads
- src/tests/db/admin-placements.db.test.ts: not changed, :35 filters the seed by the group Admin Placements; the five keys are not in it
- src/tests/db/media-assets.db.test.ts: not changed, :28 filters the seed by the group Admin Media; the five keys are not in it
- src/tests/db/migration-174-centreline-enrich.db.test.ts: not changed, :29 filters the seed by the prefix enrich_centreline_; no new key has it
- src/tests/enrich-centreline.infra.test.ts: not changed, :26 filters the seed by the prefix enrich_centreline_; no new key has it
- src/tests/enrich-centreline.logic.test.ts: not changed, :27 filters the seed by the prefix enrich_centreline_; no new key has it
- src/tests/enrich-parcels-accessory.logic.test.ts: not changed, :24 filters the seed by the prefix enrich_centreline_; no new key has it
- src/tests/gate-estate-literals.infra.test.ts: not changed, :97 filters the seed by the gate_ and tooling_ prefixes; no new key has either
- src/tests/migration-339-houseplex-min-units.infra.test.ts: not changed, :55 asserts one retired key is absent from the seed; it stays absent
- src/tests/parcel-lot-view.logic.test.ts: not changed, :167 pins the keys with the prefix lotview_; no new key has it
- src/tests/report-neighbours.logic.test.ts: not changed, :309 filters the seed by the prefix nearby_coa_; no new key has it
- src/tests/zoning.logic.test.ts: not changed, :152 maps every seed key to a mock settings row; five more rows the zoning code never reads
- src/tests/step-conformance.infra.test.ts: not changed, :1606 needs every seed key in the registry page (regenerated) and :1119 matches CONSUMED by text to steps only
- src/tests/logic-var-admin-declarations.logic.test.ts: not changed, :76 needs one of group or hidden, a known group and a consumer per key; each new key has all three
- src/tests/steps/assert_lifecycle_phase_distribution/compute.logic.test.ts: not changed, :143 matches lifecycle_seq_band keys only; no new key matches
- src/tests/steps/resolve_bylaws/migration.logic.test.ts: not changed, :95 and :236 filter the seed by the prefix resolve_bylaws_; no new key has it
The step tests, by folder, with the three files that read a generated copy or list the seed:
- src/tests/steps/: not changed, no file under it is edited: each test reads its own step's named seed keys or plants its own inputs, and each fixtures folder is those tests' own
- src/tests/steps/compute_maxbld_scenarios/increment6-settings.logic.test.ts: not changed, :22 reads named renovation settings in the groups file; none moves
- src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts: not changed, it compares the step's declared settings with the seed; none of the five is a step setting
- src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts: not changed, :22 lists the seed among SEED_FILES but PINNED_SHA (:32) holds the catalogue, switchboard and building types only
Tests that read named seed keys (sorted by the script scan):
- src/tests/admin-report-preview-live.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/assert-coa-freshness.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/assert-schema-config-parity.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-code-link.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-front-setback-fsb1.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-front-setback-fsb2.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-front-setback-reliability.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-inc5-corner-floor.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-inc5-layer2.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-inc5-through-floor.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-m435-blank-wall-emit.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-m435-blank-wall-reach.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-m72-forms.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-mb18l.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-mb27l2-mech-attic.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/bylaw-switchboard-confidence.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/chat-rulings-register.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/compute-trade-forecasts-gate-policy.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/config-loader.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/contracts.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/customer-report-compute.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/db/238_calibration_thresholds.db.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/db/nearby-coa-reach-settings.db.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/db/parcel-tool-meter.db.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/db/parcel-user-inputs.db.test.ts: not changed, reads the user_lot_size keys only, none of the five added
- src/tests/execution-budget-disposition.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/fix-tune.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/fleet2-soft-retire-descriptor.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/fleet2-soft-retire-runner.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/helpers/runner-variables.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0fs-fullrun.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0fs-runner.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0w-runner.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0x-counters.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0x-fullrun.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0x-idempotency.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0x-runner.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0y-fullrun.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/ingest-prereq-0y-gate.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/mctest/seed.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/media-contract.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/migration-306-report-check.infra.test.ts: not changed, reads its own two keys and their group only; neither moves
- src/tests/migration-312-report-check-sequence.infra.test.ts: not changed, reads its own three keys and their group only; none moves
- src/tests/migration-322-plan-checkout.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/migration-338-nearby-coa-reach.infra.test.ts: not changed, reads its own seven keys and their group only; none moves
- src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/migration-341-media-assets-picture-role.infra.test.ts: not changed, reads its own five keys and their group only; none moves
- src/tests/migration-344-precommit-budget.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/parcel-lookup-resolution.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/parcel-tool-meter.logic.test.ts: not changed, reads one meter key, and T13 (:215) holds because the new route imports no openReport
- src/tests/parcel-trial-end.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/parcel-user-inputs-324.logic.test.ts: not changed, reads the user_lot_size keys and migration 324 only; none moves
- src/tests/parcels-lot-size-route.infra.test.ts: not changed, its Proxy lifts the lot-size switch only and it reads the lot-size route; neither is touched
- src/tests/placements-contract.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/proof-slice.db.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/property/reno-best-fit.property.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/quality.infra.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/report-checked-producer.logic.test.ts: not changed, reads its own three keys and their group only; none moves
- src/tests/report-compute-owner-input.logic.test.ts: not changed, reads named seed keys and plants owner inputs by factory; the reader is not touched
- src/tests/report-compute-phases.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/report-projection-settings.logic.test.ts: not changed, reads the projection's named keys and their group only; none moves
- src/tests/step-library.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/string-logic-variable.logic.test.ts: not changed, reads the string-typed seed keys only; the five added keys are numbers
- src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, reads the nearby_coa keys only, none of the five added
- src/tests/v3-label-enforcement.logic.test.ts: not changed, reads named seed keys only, none of the five added
- src/tests/zoning-bylaw-areas.regression.test.ts: not changed, reads named seed keys only, none of the five added
Tests off the tool's list that walk the tree or the route, each traced:
- src/tests/api.infra.test.ts: not changed, :707-720 scans every route file for a raw err.message in a response; the new route sends the envelope only; :571 is a fixed list of 18
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, :83 is a per-file map of counted assertions; the three new files hold none
- src/tests/src-sql-ledger.logic.test.ts: not changed, :237 pins 30 interpolated files and :383 the uncatalogued list, which already holds parcel_owner_inputs
- src/tests/surfaces/user-entry-precedence.logic.test.ts: not changed, :66 walks src for a DELETE FROM parcel_user_inputs; the new library deletes nothing
- src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, it reads migration 305, the lot-size library and the user_input binding source; none is touched
- src/tests/account-deletion.infra.test.ts: not changed, :129 walks src for a client file importing the deletion module; the three new files are server files
- src/tests/placements-serving-tripwire.logic.test.ts: not changed, :25 walks src and scripts for SQL reading the offers tables; the new library reads none
- src/tests/surfaces/error-class-409.logic.test.ts: not changed, it reads two admin contracts and plants classes on them; the new contract is not one of them
- src/tests/parcels-entitlement.infra.test.ts: not changed, it reads the entitlement route only and imports one date formatter; the new route is not in any list of it
- src/tests/parcel-reset-label.logic.test.ts: not changed, :78 pins the output of formatDateDmy, which this card neither edits nor uses
Fixture and golden folders, none touched and none rewritten by a writer this card runs:
- src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, another surface's goldens; its descriptor, content and form schema do not move
- src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, another surface's goldens; its descriptor, content and form schema do not move
- src/tests/fixtures/surfaces/admin_media/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/admin_media_delete/: not changed, another surface's goldens; its descriptor, content and form schema do not move
- src/tests/fixtures/surfaces/admin_media_upload/: not changed, another surface's goldens; its descriptor, content and form schema do not move
- src/tests/fixtures/surfaces/admin_offers/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/admin_placements/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, the search surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, a phone surface's goldens written by its own capture; nothing of it moves
- src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, the sibling form's goldens; its descriptor, content and contract file do not move
- src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, the sibling form's goldens; its descriptor, content and contract file do not move
- src/tests/fixtures/surfaces/report/: not changed, the report goldens; no report table, text, schema or projection file is touched
- src/tests/fixtures/surfaces/web_account/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_account_delete/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_checkout_success/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_help/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_landing/: not changed, another surface's goldens; the landing sample and its content do not move
- src/tests/fixtures/surfaces/web_maxbld_error/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_plans/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_privacy/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/surfaces/web_terms/: not changed, another surface's goldens; its descriptor and content do not move
- src/tests/fixtures/report-page/: not changed, the page goldens and props; no page table key, page text or projection moves on this card
- src/tests/fixtures/layer3/: not changed, engine fixtures of the scenario step tests; no engine file or step setting moves
- src/tests/fixtures/csv-acquire/: not changed, loader fixtures of step tests that read named seed keys; no value they read moves
- src/tests/fixtures/mcbylaws-gate/: not changed, register and queue text fixtures of the gate tests; the real register is not copied into them
- src/tests/fixtures/parcel-cost-lines.seed.json: not changed, a cost fixture of a step test that reads named seed keys; no value moves
- mobile/__tests__/fixtures/: not changed, phone situations and golden copies; the new surface is web only and the phone emitter writes nothing
- docs/reports/golden/: not changed, step goldens of step tests that read their own step's named seed keys; no step value moves
- scripts/steps/_schema/fixtures/: not changed, descriptor shape fixtures of the step library test; no step schema or setting moves
Generated outputs the tool names (docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json) are on the Files line with their writers (section 4).

11. Size, by group (bytes of the review diff; the exempt paths are those of the exempt row of scripts/analysis/rule-lists.json:264)
- Surfaces data: the contract's census entry 16,000 and its emitted descriptor 16,000 (the sibling descriptor is 15,096 bytes, MEASURED); the surface's census entry 15,000 and descriptor 15,000 (sibling 14,619, MEASURED); content 1,400; the contract file 3,500; the manifest 1,400; + 5 % = 71,700.
- Settings: migration 6,500; seed 5,500; registry page 5,900; inventory 600; groups 600 = 19,100.
- Code: library 20,000 (sibling 23,065); route 6,800 (sibling 6,776); types 3,500 = 30,300.
- Generated ledgers and the table: 4,500.
- Tests: route test 28,000 (sibling 40,489); logic 12,000; migration 6,500; db part 5,000; security 4,000; gate 800; control panel 700; conformance 8,400; validate 3,600; media golden 1,500 = 70,500.
- Spec records: Spec 135 row 3,500 and line 17 printed twice (10,716 characters, MEASURED) with its new note 900 = 25,800; Spec 136 3,000; rule map 400; Spec 126 2,500 = 31,700.
- Records: prereg 7,500; panel 3,500; red and green evidence 8,000; card 4,000 = 23,000.
- Added since the size ruling: the property test (about 3,000, tests) and the system map (two rows of about 4,000 characters printed twice, about 16,000 at most, generated ledgers). The map rows were not measured; if they are that long the generated group grows by more than 5,000 and the estimate becomes about 270,000, still under the ruled upper and the stop bound, which are kept.
The four lines below are the ruled lines, pasted:
- Total: about 250,000 bytes. GUESS, by reading (surfaces data 71,700; settings 19,100; code 30,300; generated ledgers and table 4,500; tests 70,500; spec records 31,700; records 23,000; sum 250,800); only the reprinted lines and the sibling sizes are MEASURED; over the 200,000 flag of RR-0716, the raise read as covered by RR-1229 (not a ruling for this card).
- Realistic upper: about 425,000 bytes, a projection on task-138 measured group factors (tests 2.65: 186,800; code 1.50: 45,500; other 1.58 on settings, ledgers, records and the unmeasured part of the spec records: 30,200 + 7,100 + 36,300 + 37,700; surfaces data at 1.10: 78,900; sum 423,400); task-554 measured 1.29 of its estimate (270,126 on 210,000), which gives about 324,000 here.
- Stop bound for task-555: 480,000 bytes (wc -c of the saved review diff), goldens and the other exempt paths of scripts/analysis/rule-lists.json exempt, one reviewer, up to four reading passes of at most 150,000 cut at file boundaries; it is a grounder setting with notice, not an operator number; basis RR-1229, RR-1199, RR-1221 and RR-1238; above 480,000 the lane stops once, a separate size-stop grounder rules the new N, the orchestrator logs it and tells the operator without asking, and nothing is cut or moved.
- Notice for the card note, no question: task-555 is estimated at about 250,000 bytes (GUESS); realistic upper about 425,000; stop bound 480,000 bytes, goldens exempt, notice only, a size-stop grounder above it.

12. Checklists
Before launch:
1. Re-read every cite at the lane base; state the head.
2. Re-run the readers tool on the Files line; any new reader gets a line or a place on the Files line.
3. The owed notes of section 9, with the correcting notes of 2026-12-21, are on their cards, and task-556 depends on task-213 through the card tool.
4. The size estimate, the upper figure and the ruled bound of 480,000 bytes with its notice are on the card.
5. The ids MF-143, FE-73, migration 347, round 283 and S-103 are still this card's in the ledger; the contract ref after C-074 is still free in the census.
6. The DB job folder name MF143-347 is agreed, the test stack holds migration 342, and the orchestrator has run the parse test of section 8 step 0.
7. The nine pre-ruled points and the round 1 ruling are folded; the lane's brief quotes RR-1235.
8. The queue: the orchestrator writes row MF-143 on the board before the launch commit, naming migration 347, and moves the Next free id line to MF-144, so the lane's base holds both (scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:321-323 refuses an added migration no queue line names).
9. By a dated note through the card tool, the card note that names the plan reads PLAN-555-v4.
Build:
0. Before the wide run: the 5 to 10 item self-skeptical checklist from Spec 126 11a.9, Spec 136 fe.05, fe.15, fe.31, fe.32, fe.47 and Spec 00 sections 2, 4, 12 and 13, PASS or FAIL per item against the diff.
1. C0 alone. Then tests first; c1-red.txt before any source file is staged.
2. Hand files in the order of section 4; the spec edits before steps 9 and 10.
3. Regenerate in the order of section 4, then each check form; restore programme-items.json at step 3; read the registry diff at step 7; then the must-not-move list by git status.
4. Each re-pin carries a dated comment with the prior pin and the ruling; each planted twin is shown red.
5. No non-null assertion, no interpolated SQL, no openReport import, no status set in the route, no err.message in a response.
6. Send the commit message to the orchestrator; commit C1 through the real hooks once in the words form (RR-1235); on a permission denial the fallback of section 7.
7. The McFrontend gate: node scripts/analysis/mcbylaws/gate.mjs --staged runs in the pre-commit hook at C0 and C1 (.husky/pre-commit-checks.sh:12), and the station runs the pre-push form; a refusal is reported with its text, not worked around.
8. Send the migration's sha256 and the commit hash; measure the review diff by file (above 480,000 bytes is a STOP, once); run the station.
9. Run the review diff only when REHEARSAL.pass names this file and its sha256.
10. The loop round record is written once, last.

Failure-path block:
null: applies, section 3.3 (a null or missing field answers its field code) and 3.5 (an absent settings row reads off, or fails closed while on)
link expired: not applicable, this card adds no link, signed address or cached address of any kind that could lapse later
request fails: applies, section 3.9 and tests T22 and T23 (a database failure is a sanitised 500; a failed record store still answers 200)
row absent: applies, section 3.4 (an unknown lot is 404; no stored entry means the insert runs; a race re-read with no row is a 500) and 3.5
user not entitled: applies, section 3.1 step 3 and test T4 (403 before the body and the bucket)
Reduce Motion: not applicable, no motion or animation is added; this card draws nothing on any screen
read error: applies, section 3.5 and tests T20 and T22 (a failed settings or stored-entry read is a sanitised 500 with nothing written)

Database: adds no table, migration 347 only inserts five rows into the existing logic_variables table (ON CONFLICT DO NOTHING) and creates no table, column, index or policy; the entry is written to parcel_owner_inputs, which migration 342 created with RLS on and the anon and authenticated grants revoked
Ids claimed: MF-143, FE-73, migration 347

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
Known traps block:
1: applies, section 5 (each count is moved by the one work commit) and section 7 (a fix commit re-pins with its own red)
2: applies, section 4 (eleven generated outputs with their generators, check forms and order)
3: applies, section 7 (the message names the new register row and the parity check in words)
4: applies, section 0 and checklist step 1 before launch
5: not applicable, no page-table key is added or removed; the page table and its fixtures are not touched
6: not applicable, no file is added under a component folder; the three new source files are a route, its types and a library
7: applies, section 5 (the pin table and the greps of the not-moved pins) and section 10
8: applies, section 3.5 (the row each setting reads and when the switch holds a value)
9: applies, section 4 step 2 (all six goldens are new and written by buildGoldens; none is carried over)
10: applies, the Description block
11: applies, section 0 and build step 10 (the loop round is written once, last)
12: not applicable, nothing is drawn at any width by this card; the declared form has no mount (section 3.8)
13: applies, section 3.3 and 3.8 (mock words where the mock has them, the sibling file or the texts of 3.3 and 3.4 for the rest)
14: applies, section 9 (the items task-138's and task-554's folds carried)

Plan review round 1: 54 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-555/GROUNDER-PLAN.md; triage docs/reports/reviews/task-555/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#2 MED folded the orchestrator wri
plan-engineering-eng-all#5 MED folded a fast-check propert
plan-error-paths#2 MED folded house_details null a
plan-ux#3 MED folded footprint_display, t
integration#1 HIGH folded git checkout -- scri
integration#2 HIGH folded its issues are mappe
integration#3 MED folded The lane does not ed
integration#4 MED folded The contract's setti
reality-check#1 MED folded missing, null, a str
reality-check#2 MED folded The 200 data is { ho
reality-check#3 MED folded No check of the foot
reality-check#4 MED folded is formatted on the
regression#1 HIGH folded npm run system-map,
regression#2 HIGH folded scripts/steps/_schem
regression#3 MED folded task-556 is the exis
regression#4 MED folded the whole-path proof
regression#9 HIGH folded parseHouseDetailsBod
regression#11 MED folded once a lot has an en
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1221, RR-1223; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card three of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), this card (the house-details server side) and task-556 (the house-details page). This card builds POST /api/parcels/house-details on the model of the lot-size entry route: the user, the switch, the entitlement, the checks of footprint, storeys in half steps and basement, the rate limit, the three rows of parcel_owner_inputs (migration 342) written in one transaction with who and when, and the record made current. It adds migration 347 (five settings, no table; the switch is seeded off), the input contract, the contract descriptor, the form's declared surface and their census copies. The body takes no lawfully-existing answer (RR-1222 item 4); the stored key and its unanswered behaviour stay. The reader of the stored entry exists already (read-stored.ts); only the writer was missing. No page file changes and nothing a user sees changes until task-556. It depends on TASK-97 and TASK-100; it runs after task-554 because the four cards share count pins and the register's next-id line. The plan is PLAN-555-v1.

Dated note 2026-12-21 (orchestrator; plan review round 1, docs/reports/reviews/task-555/; RR-1238, RR-1235): the plan on this card is PLAN-555-v4, the one fold of the plan grounder's round 1 ruling (81 findings: 52 confirmed, 27 rejected, 2 conflict); the earlier note that names PLAN-555-v1 is of its day. Size, notice only: estimate about 250,000 bytes (GUESS), realistic upper about 425,000, review stop 480,000 bytes, a size-stop grounder above it, nothing cut and the card not split (RR-1238). The row-adding work commit names its new register row in words (RR-1235).

2026-12-21 taken on the board at lane launch (lane mchouseapi555, worktree /Users/brettpreston_macmini/Buildo-wt-mchouseapi555, branch wf2/mchouseapi555), RR-0240

2026-12-21 session 1 (lane mchouseapi555): launched on plan PLAN-555-v4 at head ba1d1f666; from the plan head 02ffbfb3a to this head nothing under src, scripts, migrations, docs/specs or .husky changed (git diff --stat empty), so the plan's cites hold. Commit 0 registers prereg-MF-143-1 (round 283, claimed in ~/Buildo-scratch/ids/round-283 by the orchestrator) and the panel record MF-143.json, with the launch review context docs/reports/reviews/task-555/context-r5.md; no surface path moves; no database touched. The MF-143 queue row naming migration 347 is in this base (6dd2053c5); the orchestrator's parse test of the three-row insert on the test stack passed and rolled back (~/Buildo-scratch/dbjobs/MF143-347/prelaunch/parse-test.out).

2026-12-21 session 1: the tests of PLAN-555-v4 section 5 are written first (four new files, part (g) of the database test and pins 1 to 8 re-pinned with dated comments); the red attempt stages them with this card only (docs/reports/red-evidence/MF-143/c1-red.txt).

Dated note 2026-12-21 (lane mchouseapi555; orchestrator decision of 2026-12-21, not a ruling, basis RR-0570, form of 29b5ba5cb, precedent 5098d8863, RR-1229 "yes and stop asking - just move forward and if there is an issue let me know", logged at the end of ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; route ruling ~/Buildo-scratch/lanes-20261221/mchouseapi555/ROUTE-RULING-C1.txt): the second C1 attempt passed the related run (326 tests passed) and was refused by the commit gate, FAIL:C:not-ruled:FE-47: the Spec 135 row of the tunables-are-data rule is OWED, not RULED, and rules[] holds RULED rows only (cite-arms.mjs:161). Commit 0b lands prereg-MF-143-2.json (round 285, claimed in ~/Buildo-scratch/ids/round-285 by the lane by mkdir): prereg 1 without that rule, one rulings line added, every CoA total unchanged; prereg-MF-143-1.json is not edited. The five registered settings of migration 347 still apply the registered-tunables rule in substance. The Files line gains the prereg 2 path through the backlog CLI.

2026-12-21 lane mchouseapi555 C1: the work commit, after commit 0b (prereg 2). The related run of the second attempt was green (10 files passed, 326 tests passed, 7 skipped); the card stays RUNNING for the green proof, the DB job MF143-347 rehearsal, the station and the output review.

2026-12-21 lane mchouseapi555: C1 green proof docs/reports/red-evidence/MF-143/c1-green.txt (records only); C1 97694499c. Review diff measured by the tool's form (rule-lists DIFF_ARGS, base to HEAD, the board's exempt paths): 343,606 bytes over 41 files, under the 480,000 bound.

Dated note 2026-12-21 (lane mchouseapi555; orchestrator decision of 2026-12-21, not a ruling, basis RR-0570, form of 29b5ba5cb, precedents 58715c9e3 and ee37b9e96, RR-1229, logged at the end of ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): the station suite on b3058156e failed 29 tests of src/tests/step-conformance.infra.test.ts, rule R-R / Rule 13 (the generated scorecard block is not stale): each of 29 step reports prints the migrations count, 326 before migration 347 and 327 after. PLAN-555-v4 section 4 had no step-report refresh step. Each report is run alone with step-validate --step=<slug> --fast --write with no database target (12 runs refuse to connect, as in the precedent); every report moves two lines (row 1, the migrations count 326 -> 327; registry row 52, the pre-commit budget as re-measured on the tip). The 29 paths join the Files line through the backlog CLI.

Correction 2026-12-21 (lane mchouseapi555) to the note above: 17 of the 29 runs refused to connect for want of a database target and 12 have no data validator (counted from the run outputs in the lane folder stepreports/), not 12 refusing.

2026-12-21 lane mchouseapi555: STATION PASS on 83aa24a3c (~/Buildo-scratch/push-station/pass/83aa24a3c5fc7491073e338493407c27aa83c8b2.pass); the MF143-347 rehearsal passed (~/Buildo-scratch/dbjobs/MF143-347/REHEARSAL.pass, sha256 d1a1cc945110); the single-form review diff (check-lane-close.mjs --review-diff task-555 at 83aa24a3c, 411,565 bytes / 410,973 characters over 71 files, under the 480,000 bound, goldens exempt, nothing cut) is saved as docs/reports/lanes/2026-12-21/mchouseapi555/in-out-single.txt beside the TASK file.

2026-12-21 lane mchouseapi555: the output review round 1 grounder file (Sonnet-Reviewer-555) is saved unedited by save-report as docs/reports/lanes/2026-12-21/mchouseapi555/GROUNDER.md (3081 bytes, byte-identical): 3 findings (review#1 and review#2 LOW, review#3 NIT, all CONFIRMED), 2 dropped after verifying; committed before any fix.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-555 (MF-143), lane mchouseapi555, the house-details entry, server side: POST /api/parcels/house-details behind its switch (seeded off, seed bounds 0 to 0), its checks, the one-statement write of the three parcel_owner_inputs rows with the record made current, five settings (migration 347, written, rehearsed on the test stack, not applied on dev), the input contract and the CONTRACT and FORM descriptors, built on PLAN-555-v4 with route ruling Sonnet-Route-555-C1. Commit 0b 961275052 (prereg 2), work commit 97694499c (related run 10 files, 326 tests; GATE OK), green proof b3058156e, step reports 83aa24a3c; STATION PASS on 83aa24a3c; MF143-347 REHEARSAL.pass (sha256 d1a1cc945110, the database test 7 of 7). Review in the single form (Sonnet-Reviewer-555): 2 LOW and 1 NIT confirmed, all piled, 2 dropped. Evidence: docs/reports/red-evidence/MF-143/ (c1-red, c1-green).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-21/mchouseapi555/GROUNDER.md; triage docs/reports/lanes/2026-12-21/mchouseapi555/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
