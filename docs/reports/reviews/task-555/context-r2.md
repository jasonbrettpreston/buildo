# Review context for task-555 (no plan id) written 2026-12-21 by backlog-brief.mjs (round 2)

## Task
task-555 McReport card: the house-details entry, server side: POST /api/parcels/house-details, its checks, the stored entry and stamp, its settings, contract and descriptors (card three of four with task-138; RR-1226, RR-1222)
status: LATER · milestone: m-8 · assignee: none · labels: LANE-REPORT, McFrontend, 6c, R09

## Description
Full title: McReport card: the house-details entry, server side: POST /api/parcels/house-details, its checks, the stored entry and stamp, its settings, contract and descriptors (card three of four with task-138; RR-1226, RR-1222)

What it builds: the write side of the house details the renovation options read. A signed-in user with the parcel tool sends the existing house of one lot once: the footprint in square feet, the storeys in half steps and the basement (none, unfinished or finished). The route checks, in order, the user, the entry switch, the entitlement, each field and the rate limit; converts the footprint to square metres on the server; writes the three rows of parcel_owner_inputs (migration 342) in one statement and one transaction with who and when; and makes the lot's record current. A second entry answers with the stored one and writes nothing. The limits, the rate and the switch are five registered settings (migration 347, settings only, no table; the switch seeded off with seed bounds 0 to 0). The input contract file, the contract descriptor and the form's declared surface (content and six web goldens) are added through their census entries, with every generated copy. The body takes no lawfully-existing answer (RR-1222 item 4).

Not on this card: the form a user sees, the page flags and the before-details state (task-556); the admin revert of an entry (task-213), the dev apply of migration 347 and the switch flip (owed rows on existing cards, plan section 9). The switch is not flipped, and its seed max bound is not raised, until the admin revert is built and folded, migration 347 is applied on dev by the operator's own typed GO, and task-556 is built. No report page file changes and no page golden moves; nothing a user sees changes.

Design source: the route follows src/app/api/parcels/lot-size/route.ts; the field ranges and the words are the phone mock's form, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v27.html :6141, :6708, :6726 and :3021 (the newest mock; the same values as v24 :5859, :6426, :6444 and v26 :6012, :6579, :6597), as seed values of settings and as content.

Database: migration 347 is written, not applied, by the lane. The orchestrator's DB job MF143-347 rehearses it on the test stack before the output review; the dev apply is the operator's typed GO.

Size: estimated at about 250,000 bytes (GUESS); realistic upper about 425,000; stop bound 480,000 bytes, goldens exempt, notice only, a size-stop grounder above it.

Files: backlog/tasks/task-555 - McReport-card-the-house-details-entry-server-side-POST-api-parcels-house-details-its-checks-the-stored-entry-and-stamp-its-settings-contract-and-descriptors-card-three-of-four-with-task-138-RR-1226-RR-1222.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json, docs/reports/panels/MF-143.json, docs/reports/red-evidence/MF-143/, migrations/347_house_details_entry_settings.sql, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/report_house_details_entry/, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, src/lib/parcels/house-details-entry.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, scripts/analysis/rule-lists.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/tests/parcels-house-details-route.infra.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/db/parcel-owner-inputs.db.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcel-tool-gate.logic.test.ts, src/tests/control-panel.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts

## Acceptance criteria
- #1 POST /api/parcels/house-details runs in the lot-size route's order: the user first (401, no query and no rate-limit call), the switch (403 ENTRY_OFF before any other read or write and before the body), the parcel tool entitlement through the shared gate (403), one strict parse and the field checks (400), the rate limit (429), one transaction, then ensureLotRecord with owner_input.
- #2 The body is parcel_id, footprint_sqft, storeys and basement only; an extra key (lawfully_existing_status, empty_lot, entered_by, a uid) is refused 400 (RR-1222 item 4).
- #3 The footprint is checked in square feet against two registered settings seeded from the mock (100 and 9,999 both pass), refused with the mock's sentence and the bounds as data, converted on the server with the pinned factor and stored as footprint_m2 to two decimals (1,020 sq ft stores 94.76).
- #4 Storeys are accepted in half steps from 0.5 to the registered maximum and refused otherwise with their own code; the basement is one of none, unfinished or finished and is refused with the mock's sentence; the refusal order is footprint, then basement; each field has tests for accepted and refused values.
- #5 The three rows are written by one statement in one transaction with entered_by the session uid, the database clock and source user; a failure on any row leaves none, proven by a planted twin in the route test and by part (g) of the database test on the test stack.
- #6 A second entry for a lot answers 409 with the stored entry and writes nothing; a partial stored set is also 409; the same body sent twice writes once; a concurrent second submit (23505) answers the same 409, never 500.
- #7 After the commit the lot's record is made current through ensureLotRecord; its failure is logged and the POST still answers 200; it is not called on the closed switch or on any refusal.
- #8 No typed value appears in any log line; the response is the strict stored-entry view and never carries entered_by; a database failure is a 500 with no raw error text.
- #9 Migration 347 adds five logic variables and no table (the switch seeded 0 with seed bounds 0 to 0 and hidden, two footprint bounds in square feet, the storeys maximum, the entries a day, the four in the admin group MaxBLD Report); a missing or out-of-bounds setting while the switch is on is a sanitised 500 with nothing written.
- #10 Migration 347 is written, not applied, by the lane; the orchestrator's DB job rehearses it on the test stack and REHEARSAL.pass names its sha256 before the review diff is run; any later edit of the file has a new rehearsal; the dev apply waits for the operator's typed GO.
- #11 The input contract file, the contract descriptor and the FORM surface descriptor with its 19 content keys and six web goldens are current, emitted from their census entries; both descriptors declare the auth class parity check; the pins read 184 descriptors, 41 examined and 27 converted, 154 goldens, 734 strings and 99 web goldens.
- #12 The row surface-contract-routes of the rule-list table names the new route and equals the census; the SQL ledger, the consumer registry (exactly two new rows), the Target Files block of Spec 55, the settings registry page, the field inventory, the groups file, the two surface registry pages and the rule-lists page are current, and every writer's check form passes.
- #13 No report page file changes and no page golden moves; the system map, the generated surface types, the variable-effect file and the phone's generated files do not move; with the switch off nothing a user sees changes.
- #14 Spec records: a new Spec 135 row records the entry contract with its lock and red evidence; Spec 126 gains its two dated notes; Spec 136 and the rule map are regenerated.
- #15 The owed rows of PLAN-555-v3 section 9 are each on an existing card before launch (RR-1018), and the notes on task-213 and task-556 carry the rule that the switch is not flipped and its seed max bound is not raised until the revert is built and folded, migration 347 is applied on dev by the operator's typed GO, and task-556 is built.
- #16 The review diff is at or under 480,000 bytes (notice, RR-1229; estimate about 250,000 GUESS, realistic upper about 425,000), goldens exempt; above it the lane stops once and a size-stop grounder rules the new bound with notice and no question, nothing cut.
- #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-143, prereg-MF-143-1 and the panel record; the plan review and the output review run as for any regular card.

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1221, RR-1223; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card three of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), this card (the house-details server side) and task-556 (the house-details page). This card builds POST /api/parcels/house-details on the model of the lot-size entry route: the user, the switch, the entitlement, the checks of footprint, storeys in half steps and basement, the rate limit, the three rows of parcel_owner_inputs (migration 342) written in one transaction with who and when, and the record made current. It adds migration 347 (five settings, no table; the switch is seeded off), the input contract, the contract descriptor, the form's declared surface and their census copies. The body takes no lawfully-existing answer (RR-1222 item 4); the stored key and its unanswered behaviour stay. The reader of the stored entry exists already (read-stored.ts); only the writer was missing. No page file changes and nothing a user sees changes until task-556. It depends on TASK-97 and TASK-100; it runs after task-554 because the four cards share count pins and the register's next-id line. The plan is PLAN-555-v1.

## References
- (none)

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files — "C: grounder reads instead" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2402)
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-8 Increment 6c: owner inputs [6c]

### Description

Increment 6c: owner inputs

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). "Cost lines exist for only 5 scenarios" is overtaken: task-79 added the 16 new cost lines (fold c9fbc07ea). RR-1001, asked "4. Option 7: follow the mock and show "By-law variances: Not yet available"?", operator, verbatim: "What I told you about Option 7 earlier regarding the mock - the back option is shown in the summary and the main image - but is reported in its own box as well within the report as seen in the mock" and "4. I have a question about this because we need best fit here as well - expand envelope is the same as a new build, gut job - doesnt change any bylaws, back - the max distance back needs to be calculated and a best fit made - same for back and up.  Basement and basement underpinning required no bylaw work - whatever the existing house is.  Just two back and back up and envelope mirror deaaaaatched house.  We should be able to do this."

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Owner-input one-lot re-evaluation is the 6c work (MB-89, MB-42, MB-96) (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:27) "Owner-input one-lot re-evaluation (renovation, semi): MB-89 / INC-6c"
- ST-4: rows computed on demand when the owner enters the house; none stored for a lot without that input (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "When the owner enters the house, the rows are computed on demand by the same pure core"
- The owner enters the existing house on the renovation cards, not on new-build cards (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:726) "the existing-house input belo"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: R6-CHECK: One measured page check for renovation: card bound, served, populated when an owner entry exists (ex (~/Buildo-scratch/plan-gen/out/finalplan.json:20709) "One measured page check for renovation: card bound, served, populated when an owner entry exists (ex"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- optimize-6c DECISIONS-6c.md: ~/Buildo-scratch/lanes-20261117/optimize-6c/DECISIONS-6c.md (6c sitting)
- owner-inputs REPORT.md: ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md (owner input design)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 6 list approved, 6c items included (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:623) "APPROVED: all 59 increment 6 recommendations as resolved"
- MB-90 cost-rate sub-points R-1..R-4 are not in the plan now (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:637) "LATER, no sitting now"
- Open question 9 (ONE-SITTING.md): Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:19) "Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm"
- Open question 10 (ONE-SITTING.md): O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:20) "O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l"
- Open question 11 (ONE-SITTING.md): Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:21) "Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w"
- Open question 1 (ONE-SITTING.md): AL.9 (new, integration pass): fix the one rehearsal-script defect (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:11) "AL.9 (new, integration pass): fix the one rehearsal-script defect"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Renovation rows exist only where the owner has entered the house (ST-4); on entry they are computed and stored with the stamp for that lot; no screen covers it, the card shows "updating" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0162 2026-11-18: AL.9 (rehearsal-script fix) moves from After-launch into 6c, right after push 6 and before the first rehearsal (6c.9) (ONE-1 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-1 "y""
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)

### Documents
- Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md#L15) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#6c
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L113-L113 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#6c

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files (names RR-0464) — "C: grounder reads instead" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2402)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)

## Prior reviews and lane reports
### task-555 (this task)
- docs/reports/reviews/task-555/READERS-PLAN.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-555)
### task-97 (dependency)
- docs/reports/reviews/task-97/FINDINGS-PLAN.md
- docs/reports/reviews/task-97/FOLD-CHECK.md
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcdb100/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcengine97/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-10/mcreport485/REPORT.md (lane report naming task-97)
### task-100 (dependency)
- docs/reports/lanes/2026-12-09/mcdb100/REPORT.md (lane report naming task-100)

## Dependencies
- task-97 6c.6 INC-6c owner inputs and one-lot re-evaluation · status: BUILT
  final summary: task-97 (MB-42, MF-129, joined task-98), lane mcengine97. Commit A b23849dd4 (prereg-MF-129-1 and the MF-129 panel record) and B 6dd806cd0 (prereg-MB-42-1, round 261); build commit C 0397d6e7b: migration 342 parcel_owner_inputs (written, not applied; J6 task-100 rehearsed it, task-163 applies it on dev after the fold, RR-1024), the record read of the owner entries and the active lot area, the one-lot run hands them to the core and fails closed on the census, renovation rows from the catalogue (reno_fsi_room_m2 reads l2(fsi) x lot_area_m2), the MB42-RECAP capture (task-97 and task-188's 46,104 rows) and the P7 re-pin; board merge 05d5e8dfb (queue row of 342); E 282a58d58 (29 scorecards, row 1 325); round 1 fix G 15af5a2b7 (the census close with no counts, the owner word sets, the lot area guard); J6 schema fix dfea56381 (the parcelOwnerInputs blocks verbatim from the J6 introspect; 342 rehearsal 3 PASS at that pin). Loop round 94: no scorer move (1194 cases). Station PASS on the last work commit dfea56381 (STATION.pass) and on the closing tip.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/GROUNDER-round1-as-committed-2f4c18cb3.md (round 1 as ruled, Sonnet-Rule-O97, outputs at ec75a5e54, re-cited at 15af5a2b7); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/TRIAGE-round1-as-committed-2f4c18cb3.md

Review round 2: 0 fixed, 0 task, 1 ruling, 0 wontfix, 10 pile; grounder docs/reports/lanes/2026-12-09/mcengine97/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcengine97/TRIAGE.md
out-code-review-p4#1 MED ruling RR-0385
- task-100 6c.9 Rehearse J6: MB-89 one-lot run with MB-42 on test stack · status: BUILT
  final summary: MB42-342 job files written by lane mcdb100 in the lane folder MB42-342/gen/, placed by the orchestrator at ~/Buildo-scratch/dbjobs/MB42-342 (77815d4e6, ce62edfde, d87a6dfb2); pin dfea5638149cbc996566c1c876f547a8cbdc05ab (station pass RESULT PASS 2026-12-09T18:38:31Z), digest 03f73ab4cfb5; separate seat IDEMPOTENCY-LENS.md (0 CRITICAL, 0 HIGH, 3 MED) ruled in GROUNDER-LENS.md, LENS-2 and LENS-3 re-reads, IDEM3#2 ruled an environment hold by the output grounder; rehearsal PASS on the test stack 2026-12-09T18:39:33Z (REHEARSAL.pass sha256 fcf86a83374b: hooks_rc 0, T3 passed 6 skipped 0, DB tests rc 0, schema and relations blocks equal, size leg 8192 heap, 24576 index, 32768 total bytes for five rolled-back entries on one lot, r-restore PASS), evidence cc6e86531. Acceptance #4: the measured rolled-back write is enough, no exact G-STOR figure for this job (RR-1096, decision-369). Close released by RR-1098 (task-100 only). Nothing on dev: that is task-163. Output review round 1 (compliance on the plan-protocol, inc-6c and ms-6c lists): 13 findings; the grounder Sonnet-Out-G100 (16fe90592) ruled 7 CONFIRMED (LOW 6, NIT 1), fixed in the records by 6bc0aa2db; 3 CONFLICT (MED), ruled RR-1096 (f848b6445); 3 REJECTED.

Review round 1: 7 fixed, 0 task, 3 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-09/mcdb100/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcdb100/TRIAGE.md
out-compliance-inc-6c#3 MED ruling RR-1096
out-compliance-ms-6c#2 MED ruling RR-1096
out-compliance-plan-protocol#1 MED ruling RR-1096
