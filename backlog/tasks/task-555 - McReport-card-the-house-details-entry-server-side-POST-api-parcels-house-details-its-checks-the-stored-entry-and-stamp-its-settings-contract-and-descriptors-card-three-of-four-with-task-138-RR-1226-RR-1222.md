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
updated_date: '2026-12-21T13:39:00Z'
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

What it builds: the write side of the house details the renovation options read. A signed-in user with the parcel tool sends the existing house of one lot once: the footprint in square feet, the storeys in half steps and the basement (none, unfinished or finished). The route checks, in order, the user, the entry switch, the entitlement, each field and the rate limit; converts the footprint to square metres on the server; writes the three rows of parcel_owner_inputs (migration 342) in one statement and one transaction with who and when; and makes the lot's record current. A second entry answers with the stored one and writes nothing. The limits, the rate and the switch are five registered settings (migration 347, settings only, no table; the switch seeded off with seed bounds 0 to 0). The input contract file, the contract descriptor and the form's declared surface (content and six web goldens) are added through their census entries, with every generated copy. The body takes no lawfully-existing answer (RR-1222 item 4).

Not on this card: the form a user sees, the page flags and the before-details state (task-556); the admin revert of an entry (task-213), the dev apply of migration 347 and the switch flip (owed rows on existing cards, plan section 9). The switch is not flipped, and its seed max bound is not raised, until the admin revert is built and folded, migration 347 is applied on dev by the operator's own typed GO, and task-556 is built. No report page file changes and no page golden moves; nothing a user sees changes.

Design source: the route follows src/app/api/parcels/lot-size/route.ts; the field ranges and the words are the phone mock's form, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html :6141, :6708, :6726 and :3021 (the newest mock; the same values as v24 :5859, :6426, :6444 and v26 :6012, :6579, :6597), as seed values of settings and as content.

Database: migration 347 is written, not applied, by the lane. The orchestrator's DB job MF143-347 rehearses it on the test stack before the output review; the dev apply is the operator's typed GO.

Size: estimated at about 250,000 bytes (GUESS); realistic upper about 425,000; stop bound 480,000 bytes, goldens exempt, notice only, a size-stop grounder above it.

Files: backlog/tasks/task-555 - McReport-card-the-house-details-entry-server-side-POST-api-parcels-house-details-its-checks-the-stored-entry-and-stamp-its-settings-contract-and-descriptors-card-three-of-four-with-task-138-RR-1226-RR-1222.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json, docs/reports/panels/MF-143.json, docs/reports/red-evidence/MF-143/, migrations/347_house_details_entry_settings.sql, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/report_house_details_entry/, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, src/lib/parcels/house-details-entry.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, scripts/analysis/rule-lists.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/tests/parcels-house-details-route.infra.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcel-tool-gate.logic.test.ts, src/tests/control-panel.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/parcels/house-details runs in the lot-size route's order: the user first (401, no query and no rate-limit call), the switch (403 ENTRY_OFF before any other read or write and before the body), the parcel tool entitlement through the shared gate (403), one strict parse and the field checks (400), the rate limit (429), one transaction, then ensureLotRecord with owner_input.
- [ ] #2 The body is parcel_id, footprint_sqft, storeys and basement only; an extra key (lawfully_existing_status, empty_lot, entered_by, a uid) is refused 400 (RR-1222 item 4).
- [ ] #3 The footprint is checked in square feet against two registered settings seeded from the mock (100 and 9,999 both pass), refused with the mock's sentence and the bounds as data, converted on the server with the pinned factor and stored as footprint_m2 to two decimals (1,020 sq ft stores 94.76).
- [ ] #4 Storeys are accepted in half steps from 0.5 to the registered maximum and refused otherwise with their own code; the basement is one of none, unfinished or finished and is refused with the mock's sentence; the refusal order is footprint, then basement; each field has tests for accepted and refused values.
- [ ] #5 The three rows are written by one statement in one transaction with entered_by the session uid, the database clock and source user; a failure on any row leaves none, proven by a planted twin in the route test and by part (g) of the database test on the test stack.
- [ ] #6 A second entry for a lot answers 409 with the stored entry and writes nothing; a partial stored set is also 409; the same body sent twice writes once; a concurrent second submit (23505) answers the same 409, never 500.
- [ ] #7 After the commit the lot's record is made current through ensureLotRecord; its failure is logged and the POST still answers 200; it is not called on the closed switch or on any refusal.
- [ ] #8 No typed value appears in any log line; the response is the strict stored-entry view and never carries entered_by; a database failure is a 500 with no raw error text.
- [ ] #9 Migration 347 adds five logic variables and no table (the switch seeded 0 with seed bounds 0 to 0 and hidden, two footprint bounds in square feet, the storeys maximum, the entries a day, the four in the admin group MaxBLD Report); a missing or out-of-bounds setting while the switch is on is a sanitised 500 with nothing written.
- [ ] #10 Migration 347 is written, not applied, by the lane; the orchestrator's DB job rehearses it on the test stack and REHEARSAL.pass names its sha256 before the review diff is run; any later edit of the file has a new rehearsal; the dev apply waits for the operator's typed GO.
- [ ] #11 The input contract file, the contract descriptor and the FORM surface descriptor with its 19 content keys and six web goldens are current, emitted from their census entries; both descriptors declare the auth class parity check; the pins read 184 descriptors, 41 examined and 27 converted, 154 goldens, 734 strings and 99 web goldens.
- [ ] #12 The row surface-contract-routes of the rule-list table names the new route and equals the census; the SQL ledger, the consumer registry (exactly two new rows), the Target Files block of Spec 55, the settings registry page, the field inventory, the groups file, the two surface registry pages and the rule-lists page are current, and every writer's check form passes.
- [ ] #13 No report page file changes and no page golden moves; the system map, the generated surface types, the variable-effect file and the phone's generated files do not move; with the switch off nothing a user sees changes.
- [ ] #14 Spec records: a new Spec 135 row records the entry contract with its lock and red evidence; Spec 126 gains its two dated notes; Spec 136 and the rule map are regenerated.
- [ ] #15 The owed rows of PLAN-555-v3 section 9 are each on an existing card before launch (RR-1018), and the notes on task-213 and task-556 carry the rule that the switch is not flipped and its seed max bound is not raised until the revert is built and folded, migration 347 is applied on dev by the operator's typed GO, and task-556 is built.
- [ ] #16 The review diff is at or under 480,000 bytes (notice, RR-1229; estimate about 250,000 GUESS, realistic upper about 425,000), goldens exempt; above it the lane stops once and a size-stop grounder rules the new bound with notice and no question, nothing cut.
- [ ] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-143, prereg-MF-143-1 and the panel record; the plan review and the output review run as for any regular card.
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-555-v3: task-555, the house-details entry, server side (MF-143, lane mchouseapi555)

0. Head, order, ids
- Head read: 3db4254a85e7884c0eb80b8ff3d9694967778d85 ("docs(137_mcqueue): queue row MF-142 to BUILT after the fold of task-554"), re-confirmed for v3. Every code cite below was read at this head. The builder re-reads each at the lane base and states the head (trap 4). No other lane is running on a file cited here as far as the board shows; task-556 is LATER.
- Pre-ruling: the nine open points of v2 were ruled by Sonnet-Pre-555 in ~/Buildo-scratch/plan-phone-adoption-20261216/task555/PRE-RULING-555.txt (2026-12-20). Its ruled texts are pasted in this plan where each belongs (3.3, 3.5, 3.8, 3.9, section 7, section 8, section 10, this section).
- Order: card three of four. task-138 folded at 251d42263, task-554 at 6d58ade9c. This card is built before task-556. Dependencies TASK-97 (BUILT) and TASK-100 (BUILT): migration 342 (parcel_owner_inputs) and its reader exist.
- Ids: MF-143 (.cursor/MCFRONTEND-QUEUE.md:5 "Next free id: **MF-143**"), FE-73 (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17 "**Next free id:** `FE-73`"; it becomes FE-74), migration 347 (~/Buildo-scratch/ids/mig-347; migrations/ ends at 344, 345 and 346 are claimed by task-546 and task-543), prereg-MF-143-1.json with loop round 283 (~/Buildo-scratch/ids/round-283), surface ref S-103 (~/Buildo-scratch/ids/S-103). The contract ref is the next after C-074, the highest ref in scripts/surfaces/_schema/census/contracts.json at this head; it has no ledger file and the registry generator refuses a repeat. The loop round is written once, last (trap 11).
- Mock (ruled, point 9): The mock is the newest, report-phone-v27.html; the registered card names v24, and the three values (footprint min 100, max 9999; storeys 0.5 to 4 in half steps; the two sentences) are the same in v24, v26 and v27 at the lines of section 0, so the choice does not change a value. The Description of the card is updated to name v27 with the others in the fold; if a later mock changes a value, the settings are re-seeded on a new card.
- Mock lines: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html, the form at :6141-6144, the stepper rule at :6708, the submit rule at :6726, the label table at :3021. The same three values are in v24 at :5859, :6426, :6444 and v26 at :6012, :6579, :6597.

1. Rules, quoted first
- "## RR-1226 (2026-12-20; operator, in session)" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6648). Operator, verbatim: "great! splitting it is fine.. but you should just do it now"
- "## RR-1222 (2026-12-20, early morning; operator, in session; answers the five questions on the renovation cards)" (:6626). Asked item 4: "Does the form ask the lawfully-existing yes/no question, which is not in the mock?" Operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."
- "## RR-1228" (:6664). Operator, verbatim: "The sample will show the report - as a user experiences it - on the phone.. what is the issue with see details - the input are required to see any renovation option as per the mock - the see details always have the inputted data"
- "## RR-1220" (:6615). Operator, verbatim: "My preference is getting through the process with the highest quality code and the least amount of failures and re-starts.  My preference is preplanned checklists and gathering all the files in advance to get the process right."
- "## RR-1221" (:6620). Operator, verbatim: "This is wrong we need to work all this work - I just want the plan to include all the things that you nomally fail on - it doesnt matter the taks- following the protocil step by step to avoid continual failures is what I waht but all the tasks need to be done"
- "## RR-1229" (:6669). Operator, verbatim: "yes and stop asking - just move forward and if there is an issue let me know.. the practice is if the review is done then we dont want to move to another cards because then we need to re do the plan work"
- "## RR-1018 (2026-12-09)" (:5409). Operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all - im unclear what a badge card is and where it is on the mock report.  please explain"
- "## RR-1234" (:6710). Operator, verbatim (the option he chose): "Yes, words form (Recommended)". It was put to him for one commit of task-554.
- "## RR-0672 (2026-12-01, operator)" (:3440). Operator, verbatim: "1 yes as long as these dont circumvent the interntion of the rules 2. yes - push complete" (item 2: rows described in words without ids).
- "## RR-0716 (2026-12-03)" (heading at :3689; re-read for v3). Operator, verbatim, at :3690: "yes to all", with item 5 of the pasted list "5. 200,000 as the size-flag ceiling? Recommended yes".
- "## RR-1060 (2026-12-09)" (:5660): a migration is rehearsed on the test stack before the output review (scripts/hooks/check-lane-close.mjs:1694-1716 refuses the review diff without a matching REHEARSAL.pass).
- "## RR-0709 (2026-12-03)" (:3654) and "## RR-0763 (2026-12-04)" (:3974), as quoted by the pre-ruling (point 8): test-stack rehearsals may run; dev only on the operator's own typed GO; one typed GO may cover two migrations ready together. "## RR-1199 (2026-12-19)" (:6505): a size overrun on a reviewed plan is a grounder ruling with notice.
- RR-0464 (:2400, no heading of the later form): the validating grounder reads changed sensitive files for exploit paths.
- Spec 126, docs/specs/02-web-admin/126_maxbld_surface_standard.md:903 "### 11a.9 User-input fields (shared, not private)"; :907 "Flow: form (declared in the descriptor, `source: user_input`, bound to the input contract) -> input contract -> McBylaws re-evaluates -> stored, shared results with provenance and confidence by source"; :909 "Each entered fact keeps provenance: `source: user`, `entered_at`."; :911 "the newest user entry is shown; earlier entries are kept in history, so a bad entry can be reverted."
- Spec 136, docs/specs/02-web-admin/136_mcfrontend_handbook.md:46 fe.05 "the front end may show more, never derive differently; every number from McBylaws; no maths in the UI."; :172 fe.47 "Tunables are data."; :124 fe.31 (a converted surface is descriptor, content and goldens); :127 fe.32 (contract is a binding kind).
- docs/specs/00_engineering_standards.md:42 (2.2 every API route has one overarching try-catch; "Never expose `err.message` to clients."), :37-39 (2.1 unhappy paths forced in the deepest layer), :46 (2.3 no non-null assertion without a guarantee), :64 (3.2 UP and DOWN), :77-78 (4.2 parameterised SQL), :83 (4.3 "API routes must return only the fields the UI needs"), :89 (4.4 the envelope data, error, meta), :139 (6.1 logError).
- The model, re-read whole for v3: src/app/api/parcels/lot-size/route.ts (:7-17 the order comment; :46-47 the session call and 401; :54 the one settings read; :57 the refusal err('ENTRY_OFF', 'Lot size entry is not open yet', 403); :61-63 the gate; :67-73 the JSON catch; :74-78 the parse; :82-86 the rate limit; :90 the transaction; :92 ensureLotRecord; :96-99 the refusal mapping; :103 internalError), src/app/api/parcels/lot-size/types.ts, src/lib/parcels/lot-size-entry.ts.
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
- Built: POST /api/parcels/house-details; its library (settings read, field checks, the one write, the stored view); its route types; the input contract file; five registered settings with migration 347 (settings only); the CONTRACT descriptor and the FORM surface descriptor with content and six web goldens, through their census entries; the generated copies; the tests; the Spec 135 row, the Spec 126 notes, Spec 136 and the rule map.
- Not built, each on an existing card (section 9): the form a user sees, the page flags and the before-details state (task-556); the admin revert (task-213); the dev apply of 347 and the switch flip; the renovation loader (task-537).
- Nothing a user sees changes: the switch is seeded 0 with seed bounds 0 to 0, no page file changes, no page golden moves, and the new surface has no mount.

3. What is built
3.1 The route, in the lot-size order (route.ts:7-17). The helpers and their signatures were re-read for v3 and are used exactly as the sibling uses them:
- getCurrentUserContext(request, pool, { needsTrade: false }) from @/lib/auth/get-user-context; unauthorized(), forbiddenSubscription(), badRequestZod(zodError), rateLimited(remaining, retryAfterSec), internalError(cause, context) from @/features/leads/api/error-mapping (:13, :28, :51, :46, :80); ok(data) and err(code, message, status, details?) from @/features/leads/api/envelope (:43, :56); withRateLimit(request, { key, limit, windowSec }) from @/lib/auth/rate-limit (:98), read as rl.allowed and rl.remaining; parcelToolAccess(db, ctx) from @/lib/parcels/tool-gate (:12), which answers 'parcel_tool', 'lead_gen_transitional' or null and lets a thrown read propagate; pool and withTransaction(fn(client)) from @/lib/db/client (:129); ensureLotRecord(parcelRef, trigger) from @/lib/parcels/report-record (:196; trigger 'owner_input', :82; it never throws and answers a RecordOutcome, 'failed' on a failed store); withApiEnvelope from @/lib/api/with-api-envelope (:27); logInfo from @/lib/logger.
(1) getCurrentUserContext(request, pool, { needsTrade: false }); null answers unauthorized() 401 with no pool query and no rate-limit call. (2) readHouseDetailsSettings(pool), one read: the switch off answers err('ENTRY_OFF', 'House details entry is not open yet', 403) before any other read or write and before the body (the words follow route.ts:57; no user reaches them because task-556 hides the form while the switch is off). (3) (await parcelToolAccess(pool, ctx)) === null answers forbiddenSubscription() 403 before the body and the bucket; the route holds no status set of its own. (4) request.json() in its own catch: err('INVALID_JSON', 'Request body is not valid JSON', 400). (5) one strict parse and the field checks of 3.3 (400). (6) withRateLimit(request, { key: `parcels-house-details:${ctx.uid}`, limit: settings.per_day, windowSec: 86_400 }); not allowed answers rateLimited(rl.remaining, 86_400) 429. (7) withTransaction((client) => insertHouseDetailsEntry(client, body, ctx.uid, settings)). (8) after the commit, ensureLotRecord(body.parcel_id, 'owner_input'); its outcome joins the log line, the POST answers 200 whatever it returns; it is not called on any refusal. (9) ok(strict response view). A HouseDetailsRefusal (the form of LotSizeRefusal, lot-size-entry.ts:270) maps to err(code, message, status, details); the outer catch is internalError(cause, { route, uid }); the export is wrapped in withApiEnvelope. One logInfo line per request: uid, outcome, parcel_id, duration_ms; never a typed value and never the body.
3.2 The body (the contract's route_request): parcel_id (string, pattern ^[A-Za-z0-9_-]{1,20}$, the City parcel id as the lot-size route takes it), footprint_sqft (number), storeys (number), basement (one of none, unfinished, finished); all four required; additionalProperties false. An extra key is refused 400: lawfully_existing_status (RR-1222 item 4), empty_lot, entered_by, a uid. The form schema (entry_request) is the same without parcel_id; a test pins route_request = entry_request + parcel_id. The form schema stays in the keyword subset of scripts/surfaces/screen-checks.mjs:30, which has no multipleOf, so the half-step rule is the server's.
3.3 The checks, in the mock's order (:6726 footprint first, then basement), each with accepted and refused cases in the tests:
- footprint_sqft missing, not a finite number, more than two decimals, or outside [house_details_footprint_min_sqft, house_details_footprint_max_sqft]: 400 FOOTPRINT_NOT_ALLOWED, message the mock's "Enter the footprint in square feet.", details { min_sqft, max_sqft } (numbers as data, in the typed unit; fe.05).
- Unit (ruled, point 4): The footprint settings house_details_footprint_min_sqft and house_details_footprint_max_sqft are kept in square feet, the unit the user types and the mock's inputs use (min 100, max 9999). The range is checked on the typed value before the conversion, so the mock's 100 and 9,999 pass exactly; the conversion to square metres (two decimals) is only for storage. The lot-size settings are in square metres because that form takes two units.
- basement missing or not one of the three words: 400 BASEMENT_REQUIRED, message the mock's "Choose the basement."
- storeys missing, not a number, not a half step, under the step or over house_details_storeys_max: 400 STOREYS_NOT_ALLOWED, details { step, max }. The mock's stepper cannot send such a value, so the mock has no sentence; the message is a plain API text (3.8, the ruled text of point 2).
- any other shape fault (an extra key, a bad parcel_id, a non-object): badRequestZod, 400.
- conversion: footprint_m2 = footprint_sqft / SQM_TO_SQFT (src/lib/parcels/geometry.ts, the seed's pinned parcels_sqm_to_sqft 10.7639), rounded to two decimals (the column is NUMERIC(12,2)). Hand values for the tests: 1,020 sq ft is 94.76 m2; 100 is 9.29; 9,999 is 928.94.
- the step 0.5 is not a tunable: it is the stored form (migrations/342_parcel_owner_inputs.sql:41 value_num * 2 = trunc(value_num * 2); scripts/lib/compute/maxbld/renovation.js:137). The contract file carries it as storeys_step, the library reads it from there, and a test pins it against both texts, so src/ holds no literal (fe.47).
3.4 The stored entry and stamp (insertHouseDetailsEntry, inside the route's one transaction, static parameterised SQL only):
- lot: SELECT p.id AS parcel_pk FROM parcels p WHERE p.parcel_id = $1; none answers 404 PARCEL_NOT_FOUND, nothing written.
- entered once: a read of the lot's active rows for the three keys; any found answers 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored view in details, nothing written. A partial set (one or two of the three) is also 409: the route never overwrites.
- the write: one INSERT of three rows (footprint_m2 with value_num, storeys with value_num, basement with value_word), each with entered_by = the session uid, source by the column default 'user', entered_at by the column default (one transaction, one clock value), RETURNING input_key and entered_at. One statement in one transaction, so a failure on any row leaves none (342:40-42 refuse a bad row; the engine would refuse a partial set, renovation.js:27-35).
- a lost race (23505 on uq_parcel_owner_inputs_active) answers the same 409: after the rollback the route reads the stored entry through the pool and sends it; never a 500.
- empty_lot and lawfully_existing_status are not written. Unanswered lawfully_existing_status reads as holding (renovation.js:43); an absent empty_lot is not true (:130).
- the stamp: entered_at is the entry's stamp; RECORD_INPUT_SQL (src/lib/report-projection/read-stored.ts:93-103) already takes the greatest entered_at and reverted_at over both input tables as input_stamp, so the lot's record goes stale on the insert and ensureLotRecord makes it current.
3.5 The settings (trap 8: each is a row of logic_variables read by readHouseDetailsSettings in one SELECT ... WHERE variable_key = ANY($1::text[]); the seed in scripts/seeds/logic_variables.json is the bound authority):
- house_details_entry_enabled: default 0, min 0, max 0, admin { hidden: 'internal' }. On only when the row value is exactly 1 and 1 is inside the seed bounds; with bounds 0 to 0 it reads off on every database, a row value of 1 included, until a later card raises the seed max. It holds a value from the day migration 347 is applied; before that the row is absent and the reader answers off.
- house_details_footprint_min_sqft: default 100 (mock min), bounds 1 to 1000; house_details_footprint_max_sqft: default 9999 (mock max), bounds 1000 to 100000; house_details_storeys_max: default 4 (mock :6708), bounds 1 to 10; house_details_entries_per_day: default 5 (the lot-size value), bounds 1 to 100.
- Group (ruled, point 5): The four shown settings go in the existing group MaxBLD Report, appended at the end of its key list; the switch is hidden (hidden: internal). MaxBLD Lot Size is not used: it holds the lot-size keys, and a new group would add label plumbing the card does not name.
- while the switch is on, a missing row or a value outside its seed bounds throws: a sanitised 500, nothing written (fail closed). While it is off the other four are not validated.
- each description ends "CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings)", the lot-size form, which step-conformance.infra.test.ts:1119 does not match to any step.
- the form schema's maximum for storeys equals the seed max bound of house_details_storeys_max (10) and for footprint the seed max bound (100000); a test pins both, so no admin value can exceed the schema.
- the seed keys and the code that reads them land in one commit: a seed key no live code reads needs a badge entry in src/features/admin-controls/generated/logic-variable-effect.json (scripts/analysis/gates/variable-effect.mjs, invariant 53), which is off the Files line. A move of that file is a STOP with a route ruling (section 4, must not move).
3.6 The response (strict, projected; never entered_by, never the typed square feet): { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; entered_at as an ISO string and entered_at_display by formatDateDmy (src/lib/parcels/lot-size-entry.ts:113-117, "10 Nov 2026", Toronto time), the formatter the sibling's entryView uses (:278-284); the new library imports that one function from the sibling library, as src/lib/parcels/tracked.ts:43 imports its neighbour. The 409 details carry the same view of the stored entry.
3.7 The contract file scripts/surfaces/_schema/house-details-entry-contract.json: $comment, members (footprint_m2, storeys, basement, entered_at), settings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day: the five keys), storeys_step 0.5, entry_request, route_request, response. types.ts builds its zod schemas from this file only and never imports the library (the seed stays out of any client bundle; a test pins it). The library spells the five keys out (the variable-effect scan needs whole words) and asserts at load that they equal the contract's settings.
3.8 The descriptors. The census is the source of record: scripts/violations/generate-surface-registry.mjs emits each descriptor from its census entry.
- contract_parcels_house_details_entry (kind CONTRACT, archetype MUTATION, scope parcel_product, feature F02, the next contract ref): guards.session authenticated with the evidence lines of the new route; entitlement parcel_tool, on_missing 403; rls_class B (parcel_owner_inputs: RLS on, no policy, 342); errors.classes 401, 403, 400, 404, 409, 429, 500; config.logic_variables the five keys with min, max and on_invalid fail; outputs.tables parcel_owner_inputs and parcel_report_records; evidence.files naming src/app/api/parcels/house-details/route.ts; checks: the switch-off no-write check, the error envelope, the field whitelist parity and an auth_class_parity check at severity FAIL (the form of contract_parcels_tracked_favourite), so no exception row is needed.
- report_house_details_entry (kind SURFACE, archetype FORM, platforms web, ref S-103, scope parcel_product, feature F02): render.form.schema_ref scripts/surfaces/_schema/house-details-entry-contract.json#/entry_request; fields footprint_sqft (number, label, placeholder), storeys (number, label), basement (select, label); submit; six states static, loading, error, hit, unauthorized, offline; inputs and outputs contract_ref the new contract; inputs.answer contract with an error state and an errors answer (failure-state-declared.logic.test.ts); an auth_class_parity check.
- The list (ruled, point 3): converted is the right list: report_house_details_entry is a declared FORM surface rendered from its descriptor, listed converted with no mount of its own exactly as report_lot_size_entry is; task-556 builds the form a user sees. pending_conversion is not used because no open queue row converts it.
- content, 19 keys, hand-derived from formTree (src/components/surfaces/web/FormBinding.tsx:43-75): 3 labels, 1 placeholder, 3 basement options, 1 submit, 7 errors (required, type, enum, const, minimum, maximum, additional_properties), 4 states (error, hit, unauthorized, offline). From the mock's label table (:3021): "Footprint", "Storeys", "Basement", "None", "Unfinished", "Finished", "Add details", the placeholder "1,020" (:6141), errors.enum "Choose the basement.".
- The other words (ruled, point 2): The ten content strings the mock does not give (errors required, type, const, minimum, maximum, additional_properties; states error, hit, unauthorized, offline) and the two API messages STOREYS_NOT_ALLOWED and ENTRY_OFF follow the sibling file report_lot_size_entry.content.json and route.ts:57 line for line where the text is generic, and are lane-written where it is not. No user reaches any of them on this card. The note on task-556 (9.1) carries the list of the twelve strings, and task-556 re-checks each one that can reach a user against the mock's words before the flip. Nothing is put to the operator.
- 375 px and tablet: nothing is drawn by this card; the descriptor declares breakpoints mobile_first as its sibling does.
3.9 Security duties (Spec 00 section 4; RR-0464; each has a test in section 5):
- auth: the session call is the first await; 401 before any query. The class of /api/parcels is authenticated (src/lib/auth/route-guard.ts:127).
- entitlement: the shared gate, 403 before the body and the bucket; a cancelled or no-plan account never reaches a read of the lot.
- identity: entered_by is the session uid only; a ?uid= parameter and a body uid are ignored or refused.
- input: one strict parse, closed key set, numeric bounds from settings, closed word set, a pattern on parcel_id; static SQL with parameters; no interpolation (the closed interpolated set of src/tests/src-sql-ledger.logic.test.ts:237 stays 30).
- rate: a per-user daily bucket from a setting. Exploit reading: as in the sibling, a refused body is not counted (route.ts:13-14: the parse comes "BEFORE the rate limit, so a mistyped form does not burn the bucket"), so a caller with a plan can send refused bodies at the cost of two reads each (the settings read and the entitlement read). This is accepted on this card because the sibling route does the same and AC1 fixes the order; the output grounder's exploit reading under RR-0464 reads it again.
- Shared data (ruled, point 1): the entry is per lot, shared and entered once (Spec 126:903-911). No route reverts an owner input, and the rule at 126:911 says a bad entry can be reverted; this card builds the entry route only, as the registered card says, so the revert is an owed row on the existing card task-213 (9.3). The switch house_details_entry_enabled stays seeded 0 with seed bounds 0 to 0 and hidden, so the route cannot write on any database. Rule, written into the notes on task-213 and task-556: the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO AND task-556 is built; the card that raises the bound quotes this rule in its plan. Nobody flips the switch on this card; the decision to flip is the operator's, taken on the card that raises the bound, with his typed GO for every dev step (RR-0709).
- personal data: entered_by is stored (FK to auth.users, ON DELETE SET NULL; the offboarding sweep's census entry already names the table) and never sent; no typed value in any log line; the 409 sends the stored values, which are shared by rule, without the author.
- error bodies: the envelope only; a database failure is a 500 with no raw text; no err.message in any response (src/tests/api.infra.test.ts:707-720 scans every route file).
- no meter: the route imports no openReport (src/tests/parcel-tool-meter.logic.test.ts T13) and writes no usage row.
3.10 Database work. Migration 347 is settings only: one INSERT of the five keys into logic_variables (variable_key, variable_value, variable_value_json NULL, description) ON CONFLICT (variable_key) DO NOTHING, in one transaction, each value the seed default, each description byte-identical to the seed, a comment-only DOWN, the header "WRITTEN, NOT APPLIED" (the form of migrations/338_nearby_coa_reach_settings.sql). No table, no column; src/lib/db/generated/schema.ts does not move. The lane makes no database connection (standing rule 2). The migration is frozen from the work commit; any later edit needs a new rehearsal. Who does what, and when, is section 8.
3.11 Engine hand-off (RR-1228). Nothing in scripts/lib/compute/maxbld/renovation.js or the reader changes. After the insert the lot's active rows are read by RECORD_INPUT_SQL as one map, typed by ownerInputOf (read-stored.ts:201-235; NUMERIC text such as "2.50" parses to 2.5), passed as owner_input (src/lib/parcels/report-compute.ts:138); renovationApplies (renovation.js:16-20) then holds, missingFields (:27-35) is empty, the step and word checks (:137-138) pass because the route enforces the same rules before the write, and the renovation rows are stored for the six options task-138 and task-554 built.
3.12 What task-556 binds to: the route path and verb; the body of 3.2 (footprint in square feet, the server converts); the refusal codes and messages of 3.3 and 3.4 with their details; the 200 view of 3.6; the library exports HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the step from the contract file, and the stored view reader; the contract file's entry_request. The note of 9.1 carries this as text, with the twelve strings of 3.8.

4. Per-file changes, then the regeneration order
Written by hand:
- scripts/seeds/logic_variables.json: five entries (3.5).
- migrations/347_house_details_entry_settings.sql (3.10).
- scripts/generate-logic-variable-groups.mjs: four keys at the end of the "MaxBLD Report" key list (the switch is hidden and not listed).
- scripts/surfaces/_schema/house-details-entry-contract.json (3.7).
- scripts/surfaces/_schema/census/contracts.json and census/web-product.json: one entry each (3.8), modelled on the lot-size entries.
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json (19 keys).
- scripts/surfaces/_schema/converted-surfaces.json: scope.expected_count 40 to 41 (:5); 'report_house_details_entry' appended at the end of converted (:7).
- scripts/analysis/rule-lists.json: row surface-contract-routes (:136) gains "src/app/api/parcels/house-details/route.ts" in sorted place. A protected path: a row edit is allowed, it lands in the work commit, which moves no task to a finished status (check-lane-close.mjs:1320-1327); none of base_ref, finished_statuses, protected_paths, exempt changes.
- src/app/api/parcels/house-details/route.ts, types.ts; src/lib/parcels/house-details-entry.ts. No non-null assertion in any of the three (src/tests/non-null-assertion-comment.logic.test.ts:83 is a per-file map).
- the tests of section 5.
- Spec 135: the new row (status RULED, lock src/tests/parcels-house-details-route.infra.test.ts, red evidence docs/reports/red-evidence/MF-143/c1-red.txt) and the dated note on line 17 in the form of the FE-72 note; Spec 126: one dated note under 11a.9 (the house-details input contract, entered once, shared, no lawfully-existing question by RR-1222 item 4, the revert owed on task-213 and the three conditions before the flip) and one under 11b (the two descriptors, the surface converted with no mount, the five settings).
Generated, in this order, each then checked:
1. node scripts/violations/generate-surface-registry.mjs writes the two descriptors, docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md; check: the same with --check; then --self-test. Spec 126 is edited before this run (the generator reads it, :92).
2. the six goldens under src/tests/fixtures/surfaces/report_house_details_entry/ (static, loading, error, hit, unauthorized, offline .web.json) by buildGoldens (src/tests/surfaces/surface-goldens.ts) through npx tsx of a one-line caller; check: admin-media.golden.test.ts T7 (byte equality). Every golden is new and has this one writer (trap 9); no other surface's golden may move.
3. node scripts/generate-logic-variable-groups.mjs; check --check.
4. npm run logic-vars-docs; check node scripts/generate-logic-vars-docs.mjs --check.
5. node scripts/analysis/report-fields.mjs --write (the seed sha line of both inventory files); check --check.
6. node scripts/analysis/src-sql-ledger.mjs --write; check --check.
7. node scripts/analysis/gates/consumer-registry.mjs --write; check --check. The lane runs the --write and reads the result by git diff of scripts/steps/_schema/consumer-registry.json: the expected result is exactly two new src_sql rows (parcels.id and parcels.parcel_id read by src/lib/parcels/house-details-entry.ts) and no other change. More or fewer than two new rows, or a change to any existing row, is a STOP with a route ruling; the lane does not hand-edit the registry.
8. npm run target-files (the consumers line of the generated block in docs/specs/01-pipeline/55_source_parcels.md gains the library); check node scripts/analysis/generate-target-files.mjs --check.
9. node scripts/surfaces/generate-surface-handbook.mjs --write (Spec 136 and scripts/surfaces/_schema/surface-rule-map.json); check --check.
10. node scripts/analysis/rule-lists.mjs page --write; check page --check.
Must not move (a move is a STOP with a route ruling, the path is off the Files line): src/lib/surfaces/generated/ (the surface schema is not changed), docs/specs/00-architecture/00_system_map.md (no Target Files section is edited), src/features/admin-controls/generated/logic-variable-effect.json (the five keys are read by live code), mobile/src/generated/surfaces/ and mobile/__tests__/fixtures/ (the surface is web only; node scripts/surfaces/emit-mobile-surfaces.mjs --check), docs/reference/maxbld-report-v2-schema.md and scripts/surfaces/_schema/binding-sources.json (no binding source is added; node scripts/analysis/report-schema.mjs --check), any other spec's generated Target Files block, any golden of another surface.

5. Tests first, and the pin table
Written before the code and shown red in docs/reports/red-evidence/MF-143/c1-red.txt (web tests cannot be committed red: the commit's related run refuses them, so red is a saved run, then the work commit lands them green with c1-green.txt).
New files:
- src/tests/parcels-house-details-route.infra.test.ts (the mocked-route harness of parcels-lot-size-route.infra.test.ts, the seed Proxy lifting the switch's max): T1 the lock, no write path is reachable while the switch is off, and the committed seed keeps it 0, 0 to 0, hidden; T2 the trade-less context; T3 no session 401 before the switch is read; T4 the gate: an active parcel_tool passes, a lapsed one is 403 before the body and the bucket; T5 invalid JSON 400; T6 each extra key refused 400 (lawfully_existing_status, empty_lot, entered_by, uid); T7 footprint: 100 and 9,999 pass, 99.99, 10,000, a string, null and three decimals are refused with the mock sentence and the bounds in details; T8 storeys: 0.5, 1, 2.5, 4 pass, 0, 0.25, 1.3, 4.5 are refused with their own code; T9 basement: the three words pass, a fourth word and a missing key are refused with the mock sentence; T10 the refusal order footprint before basement (mock :6726); T11 429 on the parcels-house-details:{uid} bucket, the setting over one day, nothing read past it or written; T12 404; T13 409 with the stored view, nothing written, and a partial set is 409; T14 a lost race (23505) is the same 409, never 500; T15 the same body twice writes once; T16 the insert: one statement, three rows, the session uid, 1,020 sq ft stored as 94.76, no empty_lot and no lawfully row; T17 all writes go through the one transaction client and a thrown third row propagates (planted twin: a copy that writes the rows as three pool statements fails the check); T18 the 200 view is strict and never carries entered_by or the typed value; T19 a 23:30 Toronto entry shows the Toronto date; T20 settings fail closed: a missing row or a value outside its seed bounds while on is a sanitised 500, nothing written; T21 the log context is a whitelist (no body, no typed value); T22 a database failure in the deepest call is a 500 with no raw text; T23 ensureLotRecord is called once after the transaction with the lot and owner_input, a store that answers 'failed' still answers 200, and it is not called on the closed switch or on any refusal; T24 the route reads the switch before any other DB call and before the body (text order pin); T25 route_request = entry_request + parcel_id, the types never import the library, the schema maxima equal the seed max bounds, the step equals 342:41 and renovation.js:137; T26 a refused body does not call the rate limiter (the accepted order of 3.9, pinned so a change of it is seen).
- src/tests/house-details-entry.logic.test.ts: the pure checks and the conversion (the three hand values of 3.3), the settings reader's four states (row absent, 0, 1 inside 0 to 0, 1 inside a lifted bound), the keys equal the contract's settings, the stored view from rows. Each with a planted twin.
- src/tests/migration-347-house-details-settings.infra.test.ts (the form of migration-338-nearby-coa-reach.infra.test.ts): exactly one INSERT of the five keys in order, each value the seed default, each description byte-identical, variable_value_json NULL, ON CONFLICT DO NOTHING, no UPDATE, one transaction, a comment-only DOWN; the seed rows' bounds, group and hidden values; each red plant an in-memory copy.
Changed files:
- src/tests/db/parcel-owner-inputs.db.test.ts: part (g), WRITTEN, NOT RUN in the lane: insertHouseDetailsEntry on the real table writes three active rows with one entered_at; a planted bad basement word is refused (23514) and leaves no row; a second entry is 23505; readRecordInputs then returns the typed owner_input and a moved stamp.
Pin table (file:line, prior, new and how it is derived, the twin that bites; every red is recorded in docs/reports/red-evidence/MF-143/c1-red.txt; every line number below was re-read at 3db4254a8 for v3):
1. src/tests/surfaces/surface-conformance.logic.test.ts:311. Prior 'S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4)'. New 'S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4)': one more in-scope SURFACE, listed converted. Twin: expected_count left at 40 gives the SV-DESC scope finding (screen-checks.mjs:197).
2. :344. Prior 'S-screen ok (26 surfaces, 148 goldens)' and 'S-sbind ok (26 surfaces, 715 strings)'. New '(27 surfaces, 154 goldens)' (six web states) and '(27 surfaces, 734 strings)' (19 keys, 3.8). Twin: a twentieth key in a temp copy is an orphan content key finding (screen-checks.mjs sbindArm).
3. :597. Prior 182. New 184 (one CONTRACT and one SURFACE descriptor). Twin: the tree before the generator run reads 182.
4. src/tests/surfaces/surface-validate.logic.test.ts:114. Prior, the whole expected string: 'surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4) · S-screen ok (26 surfaces, 148 goldens) · S-sbind ok (26 surfaces, 715 strings) · S-page ok (4 of 4 screens)\n'. New, the whole expected string: 'surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4) · S-screen ok (27 surfaces, 154 goldens) · S-sbind ok (27 surfaces, 734 strings) · S-page ok (4 of 4 screens)\n' (the derivations of pins 1 and 2; the S-gen, S-golden, S-parity, binding, closed-status, budget and S-page clauses are unchanged). :115, the startsWith prefix ending 'budget WAITS MF-08 · ', is unchanged. :116 prior 'S-desc ok (examined 40 in scope:', new 'S-desc ok (examined 41 in scope:'. Twin: the tree with the manifest edited and no goldens prints a finding, not this line.
5. src/tests/surfaces/admin-media.golden.test.ts:43. Prior 93. New 99 (six web goldens). :72 the exact list gains 'report_house_details_entry' last, the manifest order.
6. src/tests/control-panel.logic.test.ts:72 (const EXPECTED_LOGIC_VAR_KEYS = [; the lot-size keys sit at :276-283) gains the five keys (the hidden switch too, as :276 lists 'user_lot_size_entry_enabled'). The case 'has no extra keys beyond the expected set' (:884-888, the filter at :885-887) is red on the new seed before the re-pin; the case 'contains all expected logic variable keys' (:877-882) is red on the re-pin without the seed. The second pair at :955 and :961 reads the same list.
7. src/tests/parcel-routes.security.test.ts: the ROUTES table (:118-127, seven rows; the lot-size row is ROUTES[2] at :121-122 and is used by index at :164) gains the POST as its eighth and last row; :128 const TRACKED = ROUTES.slice(3) becomes ROUTES.slice(3, 7) so the Tracked Lots cases (it.each(TRACKED) at :187, :199, :231, :237 and the indexed uses at :176-262) do not take the new row; the seed Proxy (:48-51, the get trap at :50, which lifts 'user_lot_size_entry_enabled' only) also lifts house_details_entry_enabled; db() gains a branch for the new settings read, placed with the lot-size settings branch at :85 and before the general /FROM logic_variables/ branch at :100, and the transaction mock (the insert branch at :108) answers the lot read, the active-rows read and the INSERT INTO parcel_owner_inputs. New case: the insert carries the session uid, never the ?uid value (the form of :164-166). Twin: without the slice bound the Tracked cases run on the new row and fail.
8. src/tests/parcel-tool-gate.logic.test.ts:48-52 (G6; the lookup line at :49, the lot-size line at :50) gains expect(usesSharedGate(read('src/app/api/parcels/house-details/route.ts'))).toBe(true). Twin: a route copy holding its own status set fails usesSharedGate (:46).
9. scripts/analysis/rule-lists.json:136 (a data pin read by src/tests/backlog/rule-lists-table.logic.test.ts:102-111, which is not edited): with the census entry and without the glob, routeDrift reads missing ['src/app/api/parcels/house-details/route.ts']; with both it reads none. EXPECTED_UNROUTED (:130) does not change: the new contract names a route file.
10. scripts/surfaces/_schema/converted-surfaces.json:5 expected_count 40 to 41 (the data half of pin 1).
11. docs/reference/logic-variables-registry.md, its last line "Generated from 1111 seed vars": 1116, by its generator.
Not moved, checked by grep: surface-conformance :482 [19, 8, 37] (no module, promoted entry or mount is added); render-smoke.logic.test.ts:78 17 (three media surfaces); api.infra.test.ts:571 18 (a fixed list of older routes); src-sql-ledger.logic.test.ts:237 30; the non-null map; METER_CALLERS.
Each count is moved by the one work commit only; a fix commit that moves one re-pins it with its own red file (trap 1).

6. Locks stricter than the operator's words
- The storeys and footprint limits are settings with seed bounds, not the mock's literals; the mock values are the seed defaults. The mock's script checks only that the footprint is at least 100 (:6726); its 9999 is the input's max attribute (:6141), so the server's upper bound is stricter than the mock's script.
- The form schema's maxima are pinned to the seed max bounds.
- A partial stored set is refused as entered; the route never completes or overwrites one.
- The refusal order is pinned to the mock's order.
- The switch reader treats anything but 1 inside the seed bounds as off, and the seed bounds are 0 to 0.
- Both new descriptors declare the auth class parity check instead of taking an exception row.
- The footprint settings are kept in square feet (3.3, ruled).

7. Commits
- Commit shape (ruled, point 8): one work commit C1 after C0. The migration is in C1 because the seed keys, their reader, the census entry, the route file, the table row, the register row and its lock depend on each other at the commit gates, and a split would need a badge entry in the variable-effect file, which is off the Files line. The rehearsal starts after C1, as RR-1060 asks only that it come before the review diff.
- C0, records only: prereg-MF-143-1.json (round 283) alone with the card file and the panel record docs/reports/panels/MF-143.json, before any surface path moves (the frontend judgement reads the newest prereg at the parent of every commit that touches a frontend path). Message form: "docs(137_mcqueue): task-555 commit 0, prereg-MF-143-1 (round 283) alone with the card file and the panel record". The prereg's rules[] lists the RULED rows the card rests on (FE-05, FE-18, FE-20, FE-31, FE-32, FE-47); expected_moves empty; every CoA total copied by script from prereg-MF-142-1.json. C0 names no new row and is not affected by the permission point.
- C1, the one work commit: everything of section 4 with c1-red.txt and c1-green.txt. Message form: "feat(126_maxbld_surface_standard): MF-143 C1, the house-details entry, server side: POST /api/parcels/house-details behind its switch (off), its checks, the stored entry and stamp, five settings (migration 347, written, not applied), the input contract and the two descriptors (task-555)", a body by group, then Operator-Ruling: (RR-1226, RR-1222, RR-1228, each with date, log path and words), Spec-diff:, Task: task-555, McFrontend-Task: MF-143. The message names the new register row in words and carries no new-row id, and no token of the forms M-n, LC-n, R-XX, INV-n or BOOT-1 (so the parity check is named in words too) (trap 3; RR-0672 item 2).
- Permission (ruled, point 6): RR-1234 covered one commit of task-554, and its reading says a later row-adding commit that meets the same denial is put to the operator again unless he says otherwise. The orchestrator may put the standing form to him once before launch (RR-0672 item 2). Until the orchestrator writes that yes into the lane's brief, the lane does this: it builds everything to the staged tree with c1-red.txt and c1-green.txt, sends the orchestrator the full message text with the new register row described in words (no new-row id, no token of the forms M-n, LC-n, R-XX, INV-n or BOOT-1), makes the commit through the real hooks once in that form, and if the permission system denies it the lane does not retry, reword, bypass a hook, or add a second pre-registration (the gate refuses one): it reports the denial text with the tree staged and stops. It does no step that needs the commit hash (the sha256 hand-off, the station, the review diff). The orchestrator puts the denial to the operator; his yes releases the same staged commit.
- The orchestrator is putting the standing question to the operator before launch and writes his answer into the lane's brief; the lane reads the brief for it and acts on nothing else as a yes.
- Before the wide run in C1: the related-tests command of CLAUDE.md Allowed Commands on the three new source files; then the wide related run; a red outside the pin table is a STOP with a route ruling, not a re-pin.
- After C1: section 8, the measured size, the station, then the review diff once REHEARSAL.pass exists. Every later commit that narrows or re-pins a lock has its own cN-red.txt first.

8. Database schedule and hand-offs (ruled, point 8; the lane makes no database connection)
1. Lane, after C1: sends the orchestrator the sha256 of migrations/347_house_details_entry_settings.sql and the commit hash.
2. Orchestrator, no operator needed (RR-0709): builds the DB job MF143-347 on the MF110-338 form, has the separate idempotency-lens seat read it, runs the test-stack rehearsal (rehearse.zsh), and writes REHEARSAL.pass with target=127.0.0.1:55322/... and migration=347_house_details_entry_settings.sql sha256=<64 hex>; runs src/tests/db/parcel-owner-inputs.db.test.ts under npm run test:db with zero skipped. The lane runs the station meanwhile.
3. Lane: runs check-lane-close.mjs --review-diff only after REHEARSAL.pass names the file and its sha256. Any later edit of the file needs a new rehearsal.
4. OPERATOR ONLY: the dev apply (export JOB_TARGET=dev GO='OPERATOR-GO MF143-347', then c1 to c4 typed in his terminal) and the later switch flip. Not needed to build, review or fold this card. Per RR-0763 one typed GO may cover 347 with another migration that is rehearsed and ready at the same time (345 and 346 are claimed by task-546 and task-543), if the orchestrator wants one session with him.
5. Nothing else on this card is operator-only: the rehearsal, the hash, the review and the fold run without him.
- The operator need not be present for steps 1 to 3; he must be present only for the dev apply.
- These are planned hand-offs, not stops. The only planned stops are: a permission denial at C1 (section 7), a must-not-move file moving (section 4), a registry result other than two new rows (section 4 step 7), a red outside the pin table (section 7), and the size bound (section 10).

9. Owed rows (RR-1018). The orchestrator writes these dated notes on the board before launch; the card files stay off this card's Files line. The texts are in the NOTES block.
9.1 task-556: the contract it binds to (3.12), the twelve strings to re-check against the mock before the flip, and the dev apply and the flip as conditions of its page.
9.2 task-537: what the entry stores for storeys, and that its Option 7 cell question is not answered here.
9.3 task-213: the admin revert of a house-details entry (Spec 126:911), added to that card's scope, with the three conditions before the flip.
9.4 task-556 and task-282: migration 347 on dev on the operator's typed GO (DB job MF143-347), and the proof of the entry path.
9.5 task-276: the R2c note task-554 left owed; this card changes none of its items.
9.6 task-126: the media-row read of task-554 plan 3.7, still not done.

10. Readers, one path per line (node scripts/analysis/plan-readers.mjs --files with the Files line of the Description, at 3db4254a8: importer 48, test 12, count or pin 326, generated output 3, snapshot or golden 2975)
How the seed readers were sorted: the files that name the settings seed were scanned by script at 3db4254a8 for a loop over the whole seed (Object.keys, Object.entries, Object.values, for-in or a filter over the imported seed); the 22 files with such a loop were each read at the cited line and have their own reason below; the others are listed with the reason that they read named keys, and were not each read by eye. A loop hidden behind a helper would not be seen by that scan; the builder's re-run of the readers tool and the wide related run of C1 are the second check, and a red there outside the pin table is a STOP with a route ruling.
Tools and sources:
- .husky/pre-commit-checks.sh: not changed, :21 runs the groups generator's check form; its flags and output are unchanged, only its key list grows
- scripts/analysis/backlog-fold.mjs: not changed, :421 reads the table's lists and generated_by keys; the row edit adds one glob and no key it reads
- scripts/analysis/backlog-lane.mjs: not changed, :158 resolves a task's lists from the table; one added glob changes no existing path's result
- scripts/analysis/gates/consumer-registry.mjs: not changed, :161 is the registry's own writer; it is run in write form and its code is unchanged
- scripts/analysis/gates/rule-map.mjs: not changed, :24-25 name the rule map and handbook as outputs; both are regenerated by the unchanged CLI
- scripts/analysis/gates/step-registry.mjs: not changed, :38 reads registry rows to render step entries; two more src_sql rows are data it already renders
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, :22 and :25 read the next-id lines and rows; the new rows follow the form and the lines move with them
- scripts/analysis/rule-lists.mjs: not changed, :898 writes the rule-lists page; it is run in its page write form with its code unchanged
- scripts/analysis/src-sql-ledger.mjs: not changed, :65 is the ledger's writer; it regenerates the ledger with the new library, code unchanged
- scripts/hooks/check-lane-close.mjs: not changed, :1221 and :1283 read the deciding keys from the board's table; the row edit touches none of them
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, :19 reads converted for mobile targets and :33 eight named page settings; the new surface is web only
- scripts/surfaces/generate-surface-handbook.mjs: not changed, :35 reads the register rows; it is run in write form with its code unchanged
- scripts/violations/generate-surface-registry.mjs: not changed, :74, :86 and :92 name its two pages and Spec 126; it is run to emit, its code is unchanged
- src/features/admin-controls/components/GlobalConfigCard.tsx: not changed, :27 renders each key of the generated groups; four more keys in an existing group use the same code
- scripts/analysis/bylaw-validation/coa-scorecard.mjs: not changed, :72 reads named keys of the settings seed only; none of the five added keys is among them
- scripts/analysis/bylaw/code-link.mjs: not changed, :32 reads named by-law keys of the seed only; none of the five added keys is among them
- scripts/analysis/cloud-pre-dispatch.mjs: not changed, :321 reads named dispatch keys of the seed only; none of the five added keys is among them
- scripts/analysis/enrich-centreline-cohort-differential.js: not changed, :71 reads enrich_centreline keys of the seed only; none of the five added keys is among them
- scripts/analysis/gates/closed-bounds.mjs: not changed, :196 checks bounds of its closed list of shared keys; the five added keys are not on that list
- scripts/analysis/gates/variable-effect.mjs: not changed, :43 derives unread seed keys; the five keys are spelled whole in the new library, so no badge is derived
- scripts/analysis/gates/variables.cjs: not changed, :24 serves keys with the gate_ and tooling_ prefixes only (:26); the five keys start house_details_
- scripts/analysis/step-validate.mjs: not changed, :335 reads the seed for step checks; no step descriptor declares any of the five added keys
- scripts/lib/compute/compute-maxbld-scenarios.js: not changed, :45 reads the step's own named settings; the five added keys are not step settings
- scripts/lib/config-loader.js: not changed, :63-65 builds its fallback map from every seed default; five more entries join it and no step reads them
- scripts/lib/step/config.js: not changed, :131 resolves a step's declared keys from the seed; no step declares any of the five added keys
- scripts/one-time/measure-assert-parcel-sanity-distribution.js: not changed, :23 reads parcel_sanity keys of the seed only; a one-time script not run here
- scripts/reconcile-runs.js: not changed, :106 reads its own named run settings from the seed; none of the five added keys is among them
- scripts/seeds/apply-logic-variables.js: not changed, :40 applies seed rows on an operator's command; it is not run by this card (migration 347 seeds the five)
- src/lib/admin/control-panel.ts: not changed, :17 and :351-363 build the defaults map from every seed key; its code is unchanged and its test's key list is re-pinned (pin 6)
- src/lib/admin/parcel-lookup.ts: not changed, :16 reads named lookup settings of the seed only; none of the five added keys is among them
- src/lib/entitlements/index.ts: not changed, :29 reads the report limit keys of the seed only; none of the five added keys is among them
- src/lib/media/contract.ts: not changed, :16 reads the Admin Media keys of the seed only; none of the five added keys is among them
- src/lib/parcels/geometry.ts: not changed, :1 reads parcels_sqm_to_sqft only; the new library imports its constant and changes nothing in it
- src/lib/parcels/lot-map.ts: not changed, :13 reads the lot map settings of the seed only; none of the five added keys is among them
- src/lib/parcels/lot-size-entry.ts: not changed, :24 reads the seven user_lot_size keys only; the new library imports its date formatter formatDateDmy (:113) and nothing else from it
- src/lib/parcels/lot-view.ts: not changed, :16 reads the lotview_ keys of the seed only; none of the five added keys is among them
- src/lib/parcels/report-record.ts: not changed, :33 reads one timeout key; ensureLotRecord (:196) and its owner_input trigger (:82) are called as they are
- src/lib/placements/contract.ts: not changed, :15 reads the Admin Placements keys of the seed only; none of the five added keys is among them
- src/lib/report-projection/project.ts: not changed, :35 reads named projection settings of the seed only; the projection is not touched by this card
- src/lib/report-projection/read-stored.ts: not changed, :24 reads one timeout key; RECORD_INPUT_SQL (:93-103) and ownerInputOf already read the rows this card writes
- src/lib/stripe/parcel-checkout.ts: not changed, :31 reads the checkout settings of the seed only; none of the five added keys is among them
- src/lib/surfaces/maxbld-subscribe.ts: not changed, :29 reads the plan display settings of the seed only; none of the five added keys is among them
Tests that read the table, the pages, the queue, the specs, the census or the manifest:
- src/tests/backlog/backlog-fold.logic.test.ts: not changed, :31 and :493 read the generated set's keys or build a table in a temp tree; no glob of the routes row is pinned
- src/tests/backlog/backlog-lane.logic.test.ts: not changed, :734, :1421 and :2267 run the lane tool on temp tables; the real row's globs are not pinned
- src/tests/backlog/check-lane-close.logic.test.ts: not changed, its cases build tables, pages and queue text in fixtures; no line pins the real routes row
- src/tests/backlog/plan-readers.logic.test.ts: not changed, :59 names the rule-lists page as an example of a generated output only
- src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :102-111 compares the routes row to the census and stays green when both gain the route (pin 9); :130 unchanged
- src/tests/backlog/rule-lists.logic.test.ts: not changed, :59 resolves an existing path and :382-388 name generators; one added glob changes no existing path's lists
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, :139 compares the lookup contract's census entry with its descriptor; that entry is not touched
- src/tests/gate-consumer-registry.infra.test.ts: not changed, T3 (:153) asserts the registry is fresh, which the regeneration of section 4 step 7 keeps true
- src/tests/gate-spec-diff.infra.test.ts: not changed, :105-118 use the Spec 55 path as a string in decision fixtures and never read the file
- src/tests/generate-target-files.infra.test.ts: not changed, :272 asserts Spec 55 holds the live declared body, true after section 4 step 8; :181 is a fixture run
- src/tests/hooks-composition.infra.test.ts: not changed, :331 pins the pre-commit list and :712 the pin table; neither list is edited by this card
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it classifies paths and parses register rows from fixtures; no count of real rows is pinned
- src/tests/mcbylaws-gate.logic.test.ts: not changed, :566 and :976 name the register and the seed in gate fixtures; no real row or key is pinned
- src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, :16 names the queue path; every case builds its queue text in memory
- src/tests/migration-303-parcel-tool.infra.test.ts: not changed, :112 pins the first keys of the group MaxBLD Plan, which is not edited
- src/tests/migration-307-parcel-map.infra.test.ts: not changed, :36 pins the first keys of the group Parcel Lookup, which is not edited
- src/tests/migration-maxbld-plan-display-prices.infra.test.ts: not changed, :58-59 read named rows of the registry page; those rows do not move
- src/tests/spec-notes-1b.logic.test.ts: not changed, it reads the task-376 notes by their marker and two named contracts' census entries; none is touched
- src/tests/steps/compute_maxbld_scenarios/increment6-settings.logic.test.ts: not changed, :22 reads named renovation settings in the groups file; none moves
- src/tests/surface-registry.infra.test.ts: not changed, :27-28 assert the two generated pages current and the census total; true after section 4 step 1; no count is pinned
- src/tests/surfaces/auth-class-parity.infra.test.ts: not changed, both new descriptors declare the check, so no finding and no exception row is added (:100)
- src/tests/surfaces/contract-binding.logic.test.ts: not changed, it pins the row and resolver of its own register row (:32, :148) and no count of contracts
- src/tests/surfaces/failure-state-declared.logic.test.ts: not changed, the new surface reads a contract and declares an error state and an errors answer
- src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, :490-491 assert the generated pair current, true after section 4 step 9
- src/tests/surfaces/lot-map-help-link.logic.test.ts: not changed, :144 reads one named queue row of its own task; that row is not touched
- src/tests/surfaces/mcfrontend-queue.infra.test.ts: not changed, it judges where queue headings sit; this lane writes no queue line (the orchestrator's row)
- src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Spec 126 status block and its 11b.3 pointer; the two dated notes leave both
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
Tests that loop over the whole seed (each read at the cited line), then the tests that read named keys (sorted by the script scan stated above):
- src/tests/admin-placements-seed.logic.test.ts: not changed, :109 filters the seed by the group Admin Placements; the five keys are in another group or hidden
- src/tests/admin-step-registration.logic.test.ts: not changed, :193 uses the seed's key set to check badge variables are registered; more keys cannot fail it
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
- src/tests/steps/assert_lifecycle_phase_distribution/compute.logic.test.ts: not changed, :143 matches lifecycle_seq_band keys only; no new key matches
- src/tests/steps/resolve_bylaws/migration.logic.test.ts: not changed, :95 and :236 filter the seed by the prefix resolve_bylaws_; no new key has it
- src/tests/zoning.logic.test.ts: not changed, :152 maps every seed key to a mock settings row; five more rows the zoning code never reads
- src/tests/step-conformance.infra.test.ts: not changed, :1606 needs every seed key in the registry page (regenerated) and :1119 matches CONSUMED by text to steps only
- src/tests/logic-var-admin-declarations.logic.test.ts: not changed, :76 needs one of group or hidden, a known group and a consumer per key; each new key has all three
- src/tests/admin-report-preview-live.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/assert-coa-freshness.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/assert-lifecycle-phase-distribution.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/assert-schema-config-parity.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-code-link.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-front-setback-fsb1.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-front-setback-fsb2.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-front-setback-reliability.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-inc5-corner-floor.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-inc5-layer2.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-inc5-through-floor.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-m435-blank-wall-emit.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-m435-blank-wall-reach.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-m72-forms.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-mb18l.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-mb27l2-mech-attic.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/bylaw-switchboard-confidence.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/chat-rulings-register.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/compute-trade-forecasts-gate-policy.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/config-loader.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/contracts.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/customer-report-compute.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/db/238_calibration_thresholds.db.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/db/nearby-coa-reach-settings.db.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/db/parcel-tool-meter.db.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/db/parcel-user-inputs.db.test.ts: not changed, reads the user_lot_size keys only; none of the five added keys is among them
- src/tests/execution-budget-disposition.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/fix-tune.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/fleet2-soft-retire-descriptor.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/fleet2-soft-retire-runner.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/helpers/runner-variables.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0fs-fullrun.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0fs-runner.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0w-runner.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0x-counters.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0x-fullrun.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0x-idempotency.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0x-runner.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0y-fullrun.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/ingest-prereq-0y-gate.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/mctest/seed.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/media-contract.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/migration-306-report-check.infra.test.ts: not changed, reads its own two keys and their group only; neither moves
- src/tests/migration-312-report-check-sequence.infra.test.ts: not changed, reads its own three keys and their group only; none moves
- src/tests/migration-322-plan-checkout.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/migration-338-nearby-coa-reach.infra.test.ts: not changed, reads its own seven keys and their group only; none moves
- src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/migration-341-media-assets-picture-role.infra.test.ts: not changed, reads its own five keys and their group only; none moves
- src/tests/migration-344-precommit-budget.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/parcel-lookup-resolution.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/parcel-tool-meter.logic.test.ts: not changed, reads one meter key, and T13 (:215) holds because the new route imports no openReport
- src/tests/parcel-trial-end.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/parcel-user-inputs-324.logic.test.ts: not changed, reads the user_lot_size keys and migration 324 only; none moves
- src/tests/parcels-lot-size-route.infra.test.ts: not changed, its Proxy lifts the lot-size switch only and it reads the lot-size route; neither is touched
- src/tests/placements-contract.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/proof-slice.db.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/property/reno-best-fit.property.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/quality.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/report-checked-producer.logic.test.ts: not changed, reads its own three keys and their group only; none moves
- src/tests/report-compute-owner-input.logic.test.ts: not changed, reads named seed keys and plants owner inputs by factory; the reader is not touched
- src/tests/report-compute-phases.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/report-projection-settings.logic.test.ts: not changed, reads the projection's named keys and their group only; none moves
- src/tests/step-library.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/steps/address_points/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/assert_data_bounds/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/assert_engine_health/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/assert_global_coverage/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/assert_parcel_sanity/violations.test.ts: not changed, reads the step's named seed keys only (:87); none of the five added keys is among them
- src/tests/steps/assert_schema/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/classify_coa_trades/post-read-parity.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/classify_lifecycle_phase/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/classify_permit_phase/compute.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/classify_permit_phase/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/coa/ledger-locks.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/coa/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_centroids/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_coa_cost_estimates/post-read-parity.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/comparison-rounding.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/footprint-switch.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment3-reading-run.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-exception-source.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-narrow-lot.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-split-d65.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-split.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-suite-rows.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-through-lot.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-two-structure.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts: not changed, reads the step's named seed keys only and plants owner inputs itself
- src/tests/steps/compute_maxbld_scenarios/increment6-relief-frontage.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6-relief-precondition.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6-renovation-seeds.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts: not changed, reads the step's named seed keys only and plants owner inputs itself
- src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/neighbour-facts.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/not-modelled.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/retired-rows.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/ring-audit.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts: not changed, compares the step's declared settings with the seed; none of the five is a step setting
- src/tests/steps/compute_maxbld_scenarios/step-closure.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_maxbld_scenarios/zone-list-config.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/compute_parcel_cost_estimates/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_centreline/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_coa_zoning/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_heritage/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_parcels/major-street.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_parcels/sixplex.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_parcels/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_permits/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/enrich_ravines/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_coa/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_coa_to_parcels/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_massing/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_neighbourhoods/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_parcel_abutments/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_parcel_addresses/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/link_wsib/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_centreline/config-literals.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_centreline/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_coa_notices/precision-sample.infra.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_coa_notices/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_heritage/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_ravines/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_wsib/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/load_zoning/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/massing/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/parcels/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/pct-checks-evaluate.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/steps/permits/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/resolve_bylaws/d5-houseplex-option-slots.logic.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/steps/resolve_bylaws/violations.test.ts: not changed, reads the step's named seed keys only; none of the five added keys is among them
- src/tests/string-logic-variable.logic.test.ts: not changed, reads the string-typed seed keys only; the five added keys are numbers
- src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, reads the nearby_coa keys only; none of the five added keys is among them
- src/tests/v3-label-enforcement.logic.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
- src/tests/zoning-bylaw-areas.regression.test.ts: not changed, reads named seed keys only; none of the five added keys is among them
Tests off the tool's list that walk the tree or the route, each traced:
- src/tests/api.infra.test.ts: not changed, :707-720 scans every route file for a raw err.message in a response; the new route sends the envelope only; :571 is a fixed list of 18
- src/tests/parcel-tool-meter.logic.test.ts T13 is covered by its line above
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, :83 is a per-file map of counted assertions; the three new files hold none, so no entry is added
- src/tests/src-sql-ledger.logic.test.ts: not changed, :237 pins 30 interpolated files and :383 the uncatalogued list, which already holds parcel_owner_inputs; the new SQL is static
- src/tests/surfaces/user-entry-precedence.logic.test.ts: not changed, :66 walks src for a DELETE FROM parcel_user_inputs; the new library deletes nothing and names another table
- src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, it reads migration 305, the lot-size library and the user_input binding source; none is touched
- src/tests/admin-report-preview-live.logic.test.ts walk (:806-811) is covered by its line above: the new route imports no preview producer
- src/tests/customer-report-compute.logic.test.ts walk (:330) is covered by its line above: the new files do not import report-compute (the route calls ensureLotRecord of report-record)
- src/tests/account-deletion.infra.test.ts: not changed, :129 walks src for a client file importing the deletion module; the three new files are server files and do not import it
- src/tests/placements-serving-tripwire.logic.test.ts: not changed, :25 walks src and scripts for SQL reading the offers tables; the new library reads none of them
- src/tests/surfaces/error-class-409.logic.test.ts: not changed, it reads two admin contracts and plants classes on them; the new contract's 409 row is in the closed list already
- src/tests/parcels-entitlement.infra.test.ts: not changed, it reads the entitlement route only and imports one date formatter; the new route is not in any list of it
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
- docs/reports/golden/assert_data_bounds/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/assert_global_coverage/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/assert_schema/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/compute_centroids/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/enrich_parcels/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/link_massing/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/link_parcel_addresses/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/link_wsib/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/load_centreline/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- docs/reports/golden/load_ravines/: not changed, step goldens of a test that reads its step's named seed keys; no step value moves
- scripts/steps/_schema/fixtures/: not changed, descriptor shape fixtures of the step library test; no step schema or setting moves
- src/tests/steps/assert_coa_freshness/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/classify_lifecycle_phase/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/classify_permit_phase/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/enrich_centreline/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/enrich_permits/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/link_coa/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/link_coa_to_parcels/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/load_heritage/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/load_ravines/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/load_wsib/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
- src/tests/steps/load_zoning/fixtures/: not changed, a step test's fixtures; the test reads its step's named seed keys only
Generated outputs the tool names (docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json) are on the Files line with their writers (section 4).

11. Size, by group (bytes of the review diff; the goldens, the two 127 pages, the rule-lists page and the lane and review records are exempt)
- Surfaces data: the contract's census entry 16,000 and its emitted descriptor 16,000 (the sibling descriptor is 15,096 bytes, MEASURED); the surface's census entry 15,000 and descriptor 15,000 (sibling 14,619, MEASURED); content 1,400; the contract file 3,500; the manifest 1,400 (line 7 is 575 characters, printed twice); + 5 % = 71,700.
- Settings: migration 6,500; seed 5,500; registry page 5,900; inventory 600; groups 600 = 19,100.
- Code: library 20,000 (sibling 23,065 with three paths); route 6,800 (sibling 6,776); types 3,500 = 30,300.
- Generated ledgers and the table: 4,500 (Spec 55 line 596 and the table line 504 characters, each printed twice).
- Tests: route test 28,000 (sibling 40,489); logic 12,000; migration 6,500 (sibling 6,722); db part 5,000; security 4,000; gate 800; control panel 700; conformance 8,400 (lines of 248, 2,396 and 1,103 characters, each printed twice); validate 3,600 (1,295 and 297); media golden 1,500 = 70,500.
- Spec records: Spec 135 row 3,500 and line 17 printed twice (10,716 characters, MEASURED) with its new note 900 = 25,800; Spec 136 3,000; rule map 400; Spec 126 2,500 = 31,700.
- Records: prereg 7,500; panel 3,500; red and green evidence 8,000; card 4,000 = 23,000.
The four lines below are the ruled replacement lines of the pre-ruling (point 7), pasted:
- Total: about 250,000 bytes. GUESS, by reading (surfaces data 71,700; settings 19,100; code 30,300; generated ledgers and table 4,500; tests 70,500; spec records 31,700; records 23,000; sum 250,800); only the reprinted lines and the sibling sizes are MEASURED; over the 200,000 flag of RR-0716, the raise read as covered by RR-1229 (not a ruling for this card).
- Realistic upper: about 425,000 bytes, a projection on task-138 measured group factors (tests 2.65: 186,800; code 1.50: 45,500; other 1.58 on settings, ledgers, records and the unmeasured part of the spec records: 30,200 + 7,100 + 36,300 + 37,700; surfaces data at 1.10: 78,900; sum 423,400); task-554 measured 1.29 of its estimate (270,126 on 210,000), which gives about 324,000 here.
- Stop bound for task-555: 480,000 bytes (wc -c of the saved review diff), goldens and the other exempt paths of scripts/analysis/rule-lists.json exempt, one reviewer, up to four reading passes of at most 150,000 cut at file boundaries; it is a grounder setting with notice, not an operator number; basis RR-1229, operator, verbatim: 'yes and stop asking - just move forward and if there is an issue let me know' (his ruled yes is for task-138; read as covering this card, and if he objects he says so), RR-1199 (a size overrun on a reviewed plan is a grounder ruling with notice, no question), RR-1221 (nothing cut or deferred) and the size rulings of task-138 and task-554 (notice only); Spec 137 7.1: a size ruling is made once per card, and this is it; above 480,000 the lane stops once, a separate size-stop grounder rules the new N under RR-1229 and RR-1199, the orchestrator logs it and tells the operator without asking, and nothing is cut or moved.
- Notice for the card note, no question: task-555 is estimated at about 250,000 bytes (GUESS); realistic upper about 425,000; stop bound 480,000 bytes, goldens exempt, notice only, a size-stop grounder above it.

12. Checklists
Before launch:
1. Re-read every cite at the lane base; state the head.
2. Re-run the readers tool on the Files line; any new reader gets a line or a place on the Files line.
3. The owed notes of section 9 are on their cards.
4. The size estimate, the upper figure and the ruled bound of 480,000 bytes with its notice are on the card.
5. The ids MF-143, FE-73, migration 347, round 283 and S-103 are still this card's in the ledger; the contract ref after C-074 is still free in the census.
6. The DB job folder name MF143-347 is agreed with the orchestrator, and the test stack holds migration 342.
7. The nine open points of v2 are ruled (PRE-RULING-555.txt, points 1 to 9); the operator's answer to the standing commit-message question of point 6 is written in the lane's brief, or the brief says it is not yet answered and section 7 applies.
Build:
0. Before the wide run: the 5 to 10 item self-skeptical checklist from Spec 126 11a.9, Spec 136 fe.05, fe.31, fe.32, fe.47 and Spec 00 sections 2 and 4, PASS or FAIL per item against the diff.
1. C0 alone. Then tests first; c1-red.txt before any source file is staged.
2. Hand files in the order of section 4; Spec 126 before the registry generator.
3. Regenerate in the order of section 4, then each check form; at step 7 read the registry diff (two new rows, else STOP); then the must-not-move list by git status.
4. Each re-pin carries a dated comment with the prior pin and the ruling; each planted twin is shown red.
5. No non-null assertion, no interpolated SQL, no openReport import, no status set in the route, no err.message in a response.
6. Send the commit message to the orchestrator; commit C1 through the real hooks once in the words form; on a permission denial: no retry, no reword, no hook bypass, no second pre-registration; report the denial text with the tree staged and stop; no step that needs the commit hash runs.
7. Send the migration's sha256 and the commit hash; measure the review diff by file (above 480,000 bytes is a STOP, once, for the size-stop grounder); run the station.
8. Run the review diff only when REHEARSAL.pass names this file and its sha256.
9. The loop round record is written once, last.

Failure-path block:
null: applies, section 3.3 (a null or missing field is refused 400) and 3.5 (an absent settings row reads off, or fails closed while on)
link expired: not applicable, this card adds no link, signed address or cached address of any kind that could lapse later
request fails: applies, section 3.9 and tests T22 and T23 (a database failure is a sanitised 500; a failed record store still answers 200)
row absent: applies, section 3.4 (an unknown lot is 404; no stored entry means the insert runs) and 3.5 (a settings row absent)
user not entitled: applies, section 3.1 step 3 and test T4 (403 before the body and the bucket)
Reduce Motion: not applicable, no motion or animation is added; this card draws nothing on any screen
read error: applies, section 3.5 and tests T20 and T22 (a failed settings or stored-entry read is a sanitised 500 with nothing written)

Database: adds no table, migration 347 only inserts five rows into the existing logic_variables table (ON CONFLICT DO NOTHING) and creates no table, column, index or policy; the entry is written to parcel_owner_inputs, which migration 342 created with RLS on and the anon and authenticated grants revoked
Ids claimed: MF-143, FE-73, migration 347

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
Known traps block:
1: applies, section 5 (each count is moved by the one work commit) and section 7 (a fix commit re-pins with its own red)
2: applies, section 4 (ten generated outputs with their generators, check forms and order)
3: applies, section 7 (the message names the new register row and the parity check in words)
4: applies, section 0 and checklist step 1 before launch
5: not applicable, no page-table key is added or removed; the page table and its fixtures are not touched
6: not applicable, no file is added under a component folder; the three new source files are a route, its types and a library
7: applies, section 5 (the pin table and the greps of the not-moved pins) and section 10
8: applies, section 3.5 (the row each setting reads and when the switch holds a value)
9: applies, section 4 step 2 (all six goldens are new and written by buildGoldens; none is carried over)
10: applies, the Description block
11: applies, section 0 and build step 9 (the loop round is written once, last)
12: not applicable, nothing is drawn at any width by this card; the declared form has no mount (section 3.8)
13: applies, section 3.3 and 3.8 (mock words where the mock has them, the sibling file for the rest, as ruled at point 2)
14: applies, section 9 (the items task-138's and task-554's folds carried)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1221, RR-1223; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card three of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), this card (the house-details server side) and task-556 (the house-details page). This card builds POST /api/parcels/house-details on the model of the lot-size entry route: the user, the switch, the entitlement, the checks of footprint, storeys in half steps and basement, the rate limit, the three rows of parcel_owner_inputs (migration 342) written in one transaction with who and when, and the record made current. It adds migration 347 (five settings, no table; the switch is seeded off), the input contract, the contract descriptor, the form's declared surface and their census copies. The body takes no lawfully-existing answer (RR-1222 item 4); the stored key and its unanswered behaviour stay. The reader of the stored entry exists already (read-stored.ts); only the writer was missing. No page file changes and nothing a user sees changes until task-556. It depends on TASK-97 and TASK-100; it runs after task-554 because the four cards share count pins and the register's next-id line. The plan is PLAN-555-v1.
<!-- SECTION:NOTES:END -->
