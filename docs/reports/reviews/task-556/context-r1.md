# Review context for task-556 (no plan id) written 2026-12-21 by backlog-brief.mjs (round 1)

## Task
task-556 McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222)
status: LATER · milestone: m-8 · assignee: none · labels: LANE-REPORT, McFrontend, 6c, R09

## Description
Full title: McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222). Since RR-1255 the card is the phone report only: the web report draws nothing for the house details section, and no web form is built.

What it builds: what a user sees of the house details, on the phone report, and the report's data read turned on for the phone.

Before details, the report shows the heading Existing house in place of the six renovation options, the prompt "Add house details to calculate" and a form headed "Add house details to unlock". The form has three fields: the footprint in square feet, the storeys on a stepper and the basement as none, unfinished or finished. It ends with the button "Add details".
- The server sends the allowed storeys as an ordered list with a start index; the phone holds only the selected index.
- The server sends the footprint minimum as a value.
- The form posts to the route task-555 built and shows the page's own line for each refusal or failure. After too many tries it shows "Too many attempts. Try again later." (RR-1259 item 2, in the orchestrator's reading, shown to the operator). It never re-posts after a 409 or a 429.
- On success it re-reads the page through the lookup query.

After details the six renovation options show with their stored figures, and their pictures follow the storeys entered. Expand Envelope reads one storey more (RR-1035), within the declared storey sets 2 to 4.

Two page flags set at read time decide which is shown. A partial set reads neither.

The server refuses only a wild mistake (RR-1241): a footprint more than 3 times the lot's effective area (ratio ruled, RR-1259 item 1), with its own code. The ratio is a registered setting. Migration 348 adds it and rewrites two setting descriptions, and the footprint bounds no longer meet.

The report's data read is split from the web switch (RR-1259 item 3, scoped by the route grounder's ruling): the new MAXBLD_REPORT_DATA_LIVE, true, gates the report read, the compute and Tracked Lots. MAXBLD_WEB_LIVE stays false for the web search page and the public web report page (RR-0438).

Nothing is blurred. The form asks no lawfully-existing question. It uses existing controls only.

Not on this card:
- the web form, web island submit, web form tests and a host-policy row (RR-1255);
- the route's other checks and the stored entry (task-555);
- the six sections and their views (task-138, task-554);
- the renovation loader and the Unlocked closing (task-537);
- chips, counts and the lock flag (Card B, RR-1254);
- the layout (Card D);
- any ad producer;
- turning MAXBLD_WEB_LIVE on (RR-0438);
- applying migration 337, which is its own DB job and a close condition of this card.

Design source: the phone mock v28, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html: the form :6206-6211, the stepper :6783, the submit rule :6801, start :5929, the group row :6043, the prompt :6235 and :6731, Expand Envelope :4885. v29 does not change the form.

Database:
- Migration 348 is written, not applied, by the lane. It inserts one setting row and rewrites two descriptions; no table. The orchestrator's DB job MF144-348 rehearses it, and the dev apply is the operator's typed GO.
- Migration 337 (parcel_report_records) is applied on dev by its own DB job with the operator's typed GO before this card's fold. With the data switch on and no table, every phone lot lookup would answer 500.
- The value change of house_details_entry_enabled is a later migration, claimed at C3.

Queue: the orchestrator writes row MF-144, naming migration 348, before launch. The lane does not edit the queue.

Files: backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json, docs/reports/panels/MF-144.json, docs/reports/red-evidence/MF-144/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-v2.rulings.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/report-page-capture.ts, scripts/seeds/logic_variables.json, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, scripts/analysis/rule-lists.json, migrations/348_house_details_lot_ratio.sql, src/lib/surfaces/report/core.ts, src/lib/surfaces/maxbld-web.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/tracked.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/house-details-entry.ts, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useHouseDetails.ts, mobile/src/lib/apiClient.ts, mobile/src/lib/errors.ts, mobile/src/lib/schemas.ts, src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/report-house-details-flags.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/parcels-house-details-route.infra.test.ts, src/tests/property/house-details.property.test.ts, src/tests/migration-348-house-details-lot-ratio.infra.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/control-panel.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-pictures.property.test.ts, src/tests/maxbld-web-pages.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/report-record.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/report-compute-owner-input.logic.test.ts, src/tests/report-compute-phases.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/useHouseDetails.test.ts, mobile/__tests__/apiClient.test.ts, mobile/__tests__/schemas.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/report_house_details_entry/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Size: expected about 320,000 bytes (size ruling, RR-1238; plan count about 314,600 with C3 and the switch split); stop bound 494,000 bytes; goldens and exempt paths not counted.

Order:
- C0: records alone (prereg-MF-144-1 round 284, the panel record, the card).
- C1: tests red, including the switch split's.
- C2: the work, the switch split and the too-many-attempts line, with the register row FE-74, its test and its red evidence in one commit (RR-1235).
- C2b: the 29 step reports after migration 348.
- The close condition: migration 337 applied on dev by its DB job and the operator's typed GO, before the fold.
- The planned stop, released by the orchestrator and the operator when five conditions are recorded with evidence:
1. the admin revert is built and folded (task-213);
2. migrations 337, 347 and 348 are applied on dev by the operator's typed GO;
3. this page is built;
4. the task-276 states are settled;
5. the footprint-against-lot limit is built (RR-1241).
- C3: the turn-on migration, its number claimed then, and the seed max bound of house_details_entry_enabled raised from 0 to 1 in the same commit.
- C3b: the 29 step reports again.

## Acceptance criteria
- #1 The page flags house_details_open and house_details_entered are declared in the page table and set by the server from the lot's active parcel_owner_inputs rows and the entry switch; the function is total (open only when the switch is on and none of the three keys is stored, entered only when all three are stored, both false for any partial set) and is pinned over sixteen rows, the switch off and on against no key, each single key, each pair and all three, with a planted twin.
- #2 While the switch is off and nothing is stored both flags are false and the report is exactly as task-554 leaves it: no prompt and no form.
- #3 With the switch on and nothing stored the six renovation options and their Sponsored slot are not listed, and the report shows Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" with the button "Add details".
- #4 After an entry the form is gone and the six renovation options show with their stored figures; nothing is blurred in either state (RR-1218, RR-1222 item 5).
- #5 The form has three fields only: the footprint in square feet, the storeys on a stepper in half steps, and the basement as None, Unfinished or Finished; it asks no lawfully-existing question (RR-1222 item 4).
- #6 No limit, step or conversion lives in the client: the server sends the allowed storeys as an ordered list with the start index and the phone holds only the selected index, with the ends disabled by index; the server sends the footprint minimum as a value, so no literal 100 or 0.5 is on the phone; the footprint is sent in square feet and the server converts it (fe.05; the tunables-are-data rule).
- #7 The form is drawn on the phone only, with existing controls of the shared renderer (Input, Button, Text and View) and no new component; every control is 44 px or more and labelled, the choices carry their selected state, and the storeys label and the error line are polite live regions.
- #8 A refused or failed submit shows the page's own line for that answer, never the server's text, for the footprint and basement refusals, the wild-mistake refusal, already entered, signed out, offline, too many attempts (Too many attempts. Try again later., the orchestrator's reading of RR-1259 item 2) and a server failure; the typed values are kept, nothing is written locally, the form never re-posts after a 409 or a 429, and a successful submit re-reads the page through the lookup query.
- #9 The picture set of Back/Up, Expand Envelope, Gut Job and the two basement options reads the entered storeys once details are stored (a half step reads the next whole storey); Expand Envelope reads one storey more (RR-1035); every picture stays within the declared storey sets 2 to 4, pinned at 1, 2, 3.5 and 4 storeys entered; Addition Back keeps its fitted storeys.
- #10 Phone totality: every part of the house_details section is placed or marked in the closed and open trees; the new phone golden state page_house_details_open exists in the props goldens and PAGE_STATES stays at ten; phone parity passes, and the web, admin and PDF goldens move only by their fingerprints.
- #11 The R+24 owed entry closes and task-556 leaves PINNED_OWNERS in the same commit; every pin of the shared pin table's "After C" column is re-pinned with the prior pin in a dated comment.
- #12 The landing sample keeps its six renovation options (its flags fill reads entered).
- #13 Every writer's --check passes in the plan's order: seed-report-v2, report-schema, report-capture, report-page-capture, the phone golden with its props written, the descriptor emit, the F02 web goldens by buildGoldens, emit-mobile-surfaces, tracked-golden-capture, the logic-variable docs and groups, report-fields, generate-surface-registry, src-sql-ledger, consumer-registry, rule-lists page, the surface handbook generator and the system map.
- #14 Spec records: a new Spec 135 row records the two flags, the section, the entered storeys for pictures and the wild-mistake refusal; Spec 126 gains its dated notes, including one for the report-data switch; Spec 136 and the rule map are regenerated.
- #15 The operator looks at the house question and the form on the phone at 360, 375 and the tablet, and at the six options after an entry.
- #16 The owed rows of PLAN-556-v4 section 9 are each on an existing card before close (RR-1018).
- #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-144, the prereg and the panel record; the plan review and the output review run as for any regular card.
- #18 The route refuses a footprint more than 3 times the lot's effective area (verified, then user, then City; ratio ruled by RR-1259 item 1) with its own code FOOTPRINT_EXCEEDS_LOT, status 400, details max_sqft and the mock sentence; with no lot area known there is no check; the refusal counts against the daily tries; the ratio is the registered setting house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, read with the other five settings, and the boundary is pinned with its arithmetic and a planted twin.
- #19 Migration 348 inserts the ratio setting and rewrites the descriptions of house_details_footprint_min_sqft and house_details_footprint_max_sqft to match the seed, in one transaction with a commented DOWN, written and not applied, with its own test, and does not touch house_details_entry_enabled; the migration 347 test is amended for the two rewritten descriptions, and the 29 step reports are refreshed in their own commit.
- #20 The footprint bounds no longer meet: the seed maximum bound of house_details_footprint_min_sqft is 999, below the minimum bound 1000 of house_details_footprint_max_sqft, pinned by a test.
- #21 The web report draws nothing for the house_details section and lists no renovation option while nothing is stored; a web test renders the page with house_details_open true and false and finds no form control and the same page both ways; no web report file changes.
- #22 The report's data read has its own switch, MAXBLD_REPORT_DATA_LIVE, true in src/lib/surfaces/maxbld-web.ts, read by the report read, the compute and Tracked Lots (report-record.ts, report-page.ts, report-compute.ts and tracked.ts); MAXBLD_WEB_LIVE stays false and still gates the web search page and the public web report page (RR-0438), with its pin kept, a new pin for the data switch, the host-policy file and test untouched, and the off state pinned by the tests that mock the new constant false.
- #23 Migration 337 is applied on dev by its DB job and the operator's typed GO before this card's fold, because with the data switch on a missing parcel_report_records table makes every phone lot lookup answer 500; the form's own tests plant nothing for the read.
- #24 C3 is a planned stop on this card, released by the orchestrator and the operator only when five conditions are recorded with evidence: the admin revert is built and folded (task-213), migrations 337, 347 and 348 are applied on dev by the operator's typed GO, this page is built, the task-276 states are settled, and the footprint-against-lot limit is built; then one later migration sets house_details_entry_enabled to 1 and the seed maximum bound rises from 0 to 1 in the same commit.
- #25 The too-many-attempts line is a page text of the report page table and a new rate_limited state of the declared F02 surface (its content line, census state, re-emitted descriptor and one new web golden), with the admin-media golden count re-pinned from 99 to 100.
- #26 The plan carries the checklist stages B to F, item by item, with the plan section that meets each (RR-1242).

## Implementation Plan
PLAN-556-v4 (phone only) · task-556 · McFrontend · lane mchousepage556 · board wf2/board, read at e47fd1943 (v3 records on the card; code as at 80828ab1e)

0. HEAD, ORDER, IDS

Card: the house details form at the top of the renovation group, and the six renovation options locked until the details are entered, on the phone report only. RR-1244, RR-1245, RR-1246 and RR-1255 cut the web build.

The card also turns the report's data read on for the phone (RR-1259 item 3), by splitting the live switch. MAXBLD_REPORT_DATA_LIVE (new, true) gates the four report-data reads. MAXBLD_WEB_LIVE stays false and keeps the web search page and the public web report page off (RR-0438).

Design source: mock report-phone-v28.html. v29 does not change the form.

What the lane builds and closes on this card:
- C0, records.
- C1, tests red, including the split's.
- C2, the work, including the split and the too-many-attempts line, with the register row FE-74, its test and its red evidence.
- C2b, the step reports after migration 348.

The card closes BUILT for those four, and only after the close condition in section 8: migration 337 applied on dev. With the data switch on and no parcel_report_records table, every phone lot lookup answers 500 (3.3).

C3, the house-details entry turned on, stays on this card as the last step (RR-1221). It is a planned stop, released by the orchestrator and the operator when five conditions are recorded (section 8), in the form task-555 used for its dev apply: a DB job folder, an orchestrator rehearsal, the operator's typed commands and GO, the closed job log, then the lane commit.

Migrations:
- 348 is needed. It inserts the ratio setting and rewrites two setting descriptions. The seed loader inserts only, and the ratio is read while the switch is on.
- A second migration, claimed at C3, sets house_details_entry_enabled to 1.
- Each migration brings its own 29 step report refresh (C2b, C3b).
- 337 is not this card's migration. It is applied by its own DB job before the fold (section 8).

Order: C0, C1, C2, C2b, the close condition (337 on dev), the planned stop, C3, C3b.

Ids:
- MF-144, FE-74 and round-284 are claimed for lane mchousepage556.
- mig-348 is claimed (~/Buildo-scratch/ids/mig-348/owner, lane mchousepage556). Its task line still reads "lot ratio and switch" and needs re-wording to "lot ratio and descriptions".
- The C3 migration number is claimed at C3.
- Card B holds FE-75, MF-145 and round-286. round-285 is task-555's.

1. RULES QUOTED

Only RULED ids are cited. Each status cell was re-read at head: it begins RULED and carries no "OWED:" or "OWED ->". The parser (scripts/analysis/mcbylaws/cite-parse.mjs) reads the leading word.

- Ruling: RR-1255 "Let's stick with the phone report."
- Ruling: RR-1241 "the user detail is always correct - unless they make a wild mistake"
- Ruling: RR-1035 "3 Stories: Expand the Envelope should 4 stories not 3"
- Ruling: RR-1259 "1 yes 2 password - whatever is standard 3. it should always be on - we have no users"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html "const RENO_M = (N) => N + 1;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html "err = !(fp >= 100) ? L('report.enter_footprint_square_feet')"

Each marked quote was checked with the checker's quoteErrors, which returned [].

Other rulings, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-1244 (:6773), RR-1245 (:6778) and RR-1246 (:6785): phone only. No web form, no web form tests, no host row.
- RR-1228 (:6664): the house details are required before any renovation option shows.
- RR-1227 (:6656): the landing sample reflects the actual report.
- RR-1254 (:6829): the Renovate chip shows 6 with a lock. That is Card B's.
- RR-1240 (:6751) and RR-1241 (:6756): the server refuses only a wild mistake.
- RR-1259 (:6854):
- Item 1 rules the ratio 3.
- Item 2 rules "whatever is standard, as for a password". The orchestrator's reading, shown to the operator, is the wording "Too many attempts. Try again later."; that wording is the orchestrator's, not the operator's.
- Item 3 rules "it should always be on". The route grounder's ruling of 2026-12-21 (a grounder's ruling, not the operator's) scopes it as the switch split.
- RR-0438 (:2254): the public web report page is wired later, at launch.
- RR-1242 (:6761): the checklist stages go in the plan.
- RR-1220 (:6615), RR-1221 (:6620) and RR-1238 (:6741): nothing cut, no split. Size about 320,000 expected, stop 494,000.
- RR-1235 (:6718): the register row, its test and its red evidence go in one commit whose message names the rule in words.

Mock lines (v28):
- :6206-6211, the form: "Add house details to unlock"; Footprint with placeholder 1,020, aria "Footprint in square feet", unit sq ft; Storeys with Fewer storeys and More storeys; Basement None, Unfinished, Finished; a polite error line; "Add details".
- :6783, the stepper. :5929, start 2.
- :6043, "Existing house".
- :6235 and :6731, "Add house details to calculate".
- :6717, the question comes first.

Spec 135 rules, all RULED at head:
- FE-05: no maths in the UI.
- FE-07: same declaration everywhere.
- FE-15: proof canaries.
- FE-18: binding rule.
- FE-19: user inputs shared.
- FE-20: conflict rule.
- FE-32: contract binding.
- FE-34: one page contract.
- FE-54: a visible state for every failure.
- FE-71: the six renovation sections.
- FE-73: the house details input.

OWED, named in words only and kept out of the prereg list: the units rule, the client-is-glass rule, the libraries rule, the tunables-are-data rule and the accessibility rule.

2. SCOPE

In:
- The page table: one kind, one section, its parts, two flags.
- The response key house.
- The read-time flags and the house value.
- The house read on the customer paths.
- The house key in the lookup view.
- The phone section, actions, device state, POST hook and refusal mapping.
- The wild-mistake refusal and its setting.
- Migration 348 and its 29 step reports.
- The pictures storeys read.
- The too-many-attempts line (page text and F02 content state).
- The report-data switch split.
- Goldens, pins, generated outputs and records.
- C3 as a planned stop.

Out:
- The web form, web island submit, web form tests and host-policy row. The phone calls buildo.app (apiClient.ts:14).
- A web page state.
- A phone FORM descriptor.
- The Renovate chip.
- Any ad producer.
- The renovation loader (task-537).
- Turning MAXBLD_WEB_LIVE on (RR-0438).
- Applying migration 337. That is its own DB job; this card only names it as a close condition.

3. WHAT IS BUILT

3.1 Page table

Files: scripts/surfaces/_schema/report-page.json and report-page.schema.json.
- flags: add house_details_open and house_details_entered (103 to 105).
- Kind enum: add house_details (12 to 13), with a kinds role list (core.ts:709 refuses a kind without one).
- New section: id house_details, kind house_details, when house_details_open, placed before o7.
- Parts, all in mock words: Existing house, the prompt, the form heading, footprint label, unit, placeholder and input label, storeys label, Fewer, More, basement label and its three choices, Add details, the two error lines, the failure lines (3.7).
- report-v2-seed/page-text.json gains the new strings. "Footprint", "Storeys" and "Basement" are reused from report-presentation.json `page`.
- Owed R+24 is removed (39 to 38).
- ad_reno is untouched: no producer sends an ad slot value. Its absence is pinned on the new state.

3.2 Flags at read time (src/lib/report-projection/project.ts; not under the no-maths DIRS, lock :28)

houseDetailsPageFlags(owner, enabled):
- open: the switch is on and none of footprint_m2, storeys and basement is stored.
- entered: all three are stored.
- Any other case: both false.

A partial set can exist. house-details-entry.ts:175 reports present keys, and the task-213 revert can leave one or two keys. The six options stay hidden either way (project.ts:632).

ProjectInput gains optional house: { enabled, owner, storeys_max, footprint_min_sqft }. When absent: both flags false and no house key.

Response key house (PAGE_RESPONSE_KEYS at core.ts:449, 11 to 12):
- sent only while open;
- closed shape: { storeys: [{ value, label }], start: index, footprint_min_sqft };
- core refuses a stray key.
This follows the sides and concepts precedent.

3.3 The report-data switch split, and the callers

Today one constant, MAXBLD_WEB_LIVE = false (src/lib/surfaces/maxbld-web.ts:22), gates six sites. Read by git grep over src, mobile and scripts; mobile has none:
- the phone report read: report-record.ts:148 (readOrComputeLot), report-page.ts:62 (readCustomerRecord), report-compute.ts:107 (computeLot);
- Tracked Lots: tracked.ts:213, :216, :227, :257;
- the web search page: SearchPageClient.tsx:17;
- the public web report page: (maxbld)/parcel-tool/[parcelId]/page.tsx:18.

Flipping the one constant would start web lookups that charge a report, and would make the web page throw its MF-44 error for entitled visitors (page.tsx:18-20).

The split:
- maxbld-web.ts gains `export const MAXBLD_REPORT_DATA_LIVE: boolean = true;`. It is typed boolean, like its sibling, so the guarded branches stay reachable. Its comment cites RR-1259 item 3 and the route grounder's ruling.
- A dated line on MAXBLD_WEB_LIVE's comment says the report data now has its own switch.
- These read the new constant, with the import and the guard lines changed: report-record.ts:32 and :148; report-page.ts:28 and :62 (plus the header comment at :10); report-compute.ts:37 and :107; tracked.ts:52, :213, :216, :227 and :257.
- MAXBLD_WEB_LIVE stays false and is read only by SearchPageClient.tsx and page.tsx.

Not touched:
- src/lib/auth/host-policy.ts. Its :136 is a comment and still true.
- src/tests/host-policy.logic.test.ts:392. It reads MAXBLD_WEB_LIVE, which stays false.
- The census and descriptor texts naming "MAXBLD_WEB_LIVE (web target only)": census/mobile-product.json:7878, contracts.json:23363, F01 mobile_parcel_search.descriptor.json:231, F02 contract_parcels_entitlement.descriptor.json:362. They stay true, and no check hashes a changed text, since none changes.
- src/tests/spec-notes-1b.logic.test.ts:98. It needs the existing Spec 126 §11a.7 note to name MAXBLD_WEB_LIVE; that note is kept, and the new dated note names both constants.

What the phone gets with the data switch on:
- Lookup by parcel id: readOrComputeLot, then readCustomerRecord, then readCurrentSettingsSha, then readStoredRecord. That runs RECORD_SQL on parcel_report_records (read-stored.ts:84-86) with no to_regclass guard; the only to_regclass guard, :78, is for parcel_maxbld_scenarios.
- If 337 is absent, the query throws. readCustomerRecord lets it propagate (report-page.ts:55-58). The lookup route's catch answers 500 (lookup/route.ts:103-104). The q search (findOnly) and a held semi lot skip the read and are unaffected.
- No fallback exists in the code, and none is invented. 337 is applied on dev before the fold (section 8).
- With 337 applied: a stored hit gives the page. A miss gives a compute, then a page, or page null for a lot with no Layer 2 stamp. Writes log and return 'failed' and never throw (report-record.ts:189-205).
- Tracked Lots shows stored sizes, and a track stores a record. Each lot's read failure is caught (tracked.ts:224-230); readCountedParcelRefs at :213 is not caught.
- The lot-size and house-details routes call ensureLotRecord after an entry, and it never throws.

Migrations held on dev (MF143-347 dev job.log:29): 279, 288, 291 and 337. None of 279 (gate_v3_hard_gate_enabled), 288 (assert_lifecycle_phase_distribution keys) or 291 (classify_permit_phase keys) is read by the report paths: grep over src/lib, scripts/lib and the compute descriptor finds those keys only in scripts/lib/compute/classify-permit-phase.js. 342, 322 and 305 are not in the held list, so they are applied by that log's reading.

The house read:
- read-stored.ts readStoredRecord (:338) gains opts.house. Only report-page.ts:66 passes it; tracked.ts:202 passes none.
- It already reads readRecordInputs owner_input (:102-103).
- When house is true it calls readHouseDetailsSettings once. A throw is logged and read as closed (no form).
- report-compute.ts computeLot (:162): the same.
- readStoredPage (admin, :308) passes none, so the admin key pin at admin-report-preview-live.logic.test.ts:553 holds.
- lookup-flow.ts copies house into the view beside concepts and sides (:179-183). lookup/types.ts:211 and mobile/src/lib/schemas.ts:435 gain house, optional and strict.
- A POST moves the owner input stamp (read-stored.ts:89-97). The record goes stale and the lookup recomputes.

Tests:
- With the data switch true in committed code, the form's tests plant nothing for the read.
- The off state is pinned by the tests that mock MAXBLD_REPORT_DATA_LIVE false through the getter (TC10).

3.4 Wild mistake (RR-1241; ratio ruled by RR-1259 item 1)

The check:
- Refuse when footprint_m2 > 3 × the effective lot area.
- The lot area is effectiveLotSize in the order verified, then user, then City (lot-size-entry.ts:234 "FE-20: a verified source > the active user entry > the City value").
- It is read by readLotSizeRead (:213) on the transaction client, inside insertHouseDetailsEntry after the 404 and 409 checks and before the INSERT. No lot area means no check.
- The check runs after the rate limit (route.ts:91), so a wild refusal uses one of the day's tries.

The setting: house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, group MaxBLD Report.

The refusal:
- code FOOTPRINT_EXCEEDS_LOT, status 400, details { max_sqft }, where max_sqft = floor(3 × lot_m2 / 0.09290304);
- the mock sentence, as FOOTPRINT_NOT_ALLOWED uses at house-details-entry.ts:128.

The key joins HOUSE_DETAILS_SETTING_KEYS (5 to 6), the contract settings, the route OUTCOME map at route.ts:33, the census contracts entry, the contract descriptor and the 127 pages.

Bounds and descriptions:
- house_details_footprint_min_sqft narrows its seed max bound from 1000 to 999, and its description says "Bounds 1 to 999".
- house_details_footprint_max_sqft's description ("No check against the City lot area is made …") is rewritten to name the ratio check.
- Migration 348 updates both descriptions, guarded with IS DISTINCT FROM.
- The 347 test (src/tests/migration-347-house-details-settings.infra.test.ts:17 reads the seed, :36 compares descriptions byte for byte) is amended. For the two keys it asserts that 347's text differs from the seed, and the 348 test asserts that 348 carries the seed text.
- Migration 347 itself is not edited.
- At the defaults (100 and 9999) the read does not throw today. The narrowing removes the case of an admin setting both to 1000.

3.5 Stepper: the server lists, the phone indexes

The projection builds house.storeys from the contract's storeys_step (0.5) and the live storeys_max (4), each item with a server label. house.start is the index of 2; storeys_start joins the contract.

The phone holds only an index:
- Fewer and More move to the previous and next item.
- The ends disable by comparing with 0 and the last index.
- The POST sends the item's value.

No literal 0.5, 4 or 100 is on the phone. The no-maths lock scans ReportBinding.tsx, ReportPageHost.tsx and SurfaceRenderer.tsx (bindings.json modules; allowed numbers 0 and 1, lock :39).

3.6 Phone renderer
- ReportBinding.tsx: case 'house_details' before the default at :786, with every part placed (:181).
- Touch targets: Button min-h-[48px], Input min-h-[44px].
- Labels from the mock; choices carry accessibilityState selected.
- The storeys label and the error line are polite live regions.
- SurfaceRenderer.tsx: five ReportActions (type :75-96) with cases in the closed switch: house_footprint, house_fewer, house_more, house_basement { value }, house_submit. Only ReportPageHost builds ReportActions (grep).
- ReportPageHost.tsx holds the device state through the hook: typed text, index, basement, busy and the failure kind.

3.7 Phone POST and failures

New file mobile/src/hooks/useHouseDetails.ts:
- useMutation, fetchWithAuth POST /api/parcels/house-details;
- on 200, invalidate ['parcel-lookup', parcelId] (useParcelLookup.ts:118);
- never re-post after a 409 or a 429;
- Number() of the typed text happens here only, and the minimum check compares with house.footprint_min_sqft.
- mobile/src/hooks is outside the chk3 globs.

Errors:
- A 429 is the existing RateLimitError (apiClient.ts:42-44).
- Offline is NetworkError (errors.ts:68).
- For 400, 404 and 409, a new HouseDetailsRefusalError(status, code) is parsed for the route's codes: FOOTPRINT_NOT_ALLOWED, BASEMENT_REQUIRED, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND (route.ts:33-38), plus FOOTPRINT_EXCEEDS_LOT.
- Server text is never shown.

Lines:
- footprint: "Enter the footprint in square feet."
- basement: "Choose the basement."
- 409: state.hit.
- 401 and 403: "Sign in again to add the house details."
- offline: "You are offline. Add the house details when the connection returns."
- 404 and 500: the error line.
- 429: "Too many attempts. Try again later." This is the orchestrator's reading of RR-1259 item 2, shown to the operator.

What the too-many-attempts line adds, traced:
(a) page-text.json gains it as a page part; the phone renders that part.
(b) report_house_details_entry.content.json gains report_house_details_entry.state.rate_limited. A content key no state uses is an orphan finding (scripts/surfaces/screen-checks.mjs:404).
(c) So the F02 census entry in census/web-product.json gains the state { name: rate_limited, golden: rate_limited } and an errors class 429. rate_limited is a declared state value (surface.schema.json:2047). Whether the FORM archetype accepts it is UNVERIFIED, and surface-validate decides at C1.
(d) The descriptor is re-emitted from census (generate-surface-registry.mjs --emit-descriptors, main :1596).
(e) A new web golden, src/tests/fixtures/surfaces/report_house_details_entry/rate_limited.web.json, is written by buildGoldens (src/tests/surfaces/surface-goldens.ts:103, rewritten by a one-line npx tsx caller per :8-9).
(f) src/tests/surfaces/admin-media.golden.test.ts:45 moves from 99 to 100.
(g) The 127 pages are regenerated.

This web golden is a declaration golden of the existing web-only F02 surface, not a web form build.

mobile/src/lib/schemas.ts gains the 200 schema.

3.8 Pictures (src/lib/report-projection/pictures.ts; caller project.ts:858)
- Today o9 to o13 carry no side.storeys binding, so their picture storeys are null.
- When entered: o9, o11, o12 and o13 read the entered storeys rounded up; o10 (Expand Envelope) reads that plus 1; o7 keeps reno_back_storeys.
- The clamp: STOREY_SETS = report-images.json storey_sets [2, 3, 4] (:29), clampStoreys (:36-43).
- Pinned o10 cases: 3.5 gives 5, clamped to 4; 4 gives 5, clamped to 4; 1 gives 2; 2 gives 3.

3.9 Landing sample

The flags fill gains house_details_entered true and house_details_open false (47 to 49). The six options draw as today (RR-1227).

3.10 Web: unchanged, traced and pinned
- ReportPage.tsx :719 switch, with :844 default returning null.
- With the form hidden and nothing stored, the six options are hidden (project.ts:632). The public web page stays off (page.tsx:18, MAXBLD_WEB_LIVE false).
- TC9 renders the web page with house_details_open true and false: no form control, the same page both ways.

3.11 Goldens

PAGE_STATES stays at 10. MOBILE_PAGE_STATES (report-page-capture.ts:184) and reportScreens.golden.test.ts:28 gain page_house_details_open (7 to 8).

3.12 C3, the entry turned on (planned stop)
- One later migration sets house_details_entry_enabled to 1, guarded with IS DISTINCT FROM. In the same commit the seed max bound goes from 0 to 1.
- The switch reads on only at value 1 inside the seed bounds (house-details-entry.ts:78). The control-panel configs route holds no bound comparison, and parcel-lookup.ts:150 checks its own keys only.
- 347's comment (:4) promises a seed max raise under five conditions. It now takes a migration too; the Spec 126 note records this.
- Operator question: does "always on" (RR-1259 item 3) also mean the entry turns on as soon as conditions 1 to 5 are met? If yes, the release needs no further word from him beyond the typed GO for the C3 dev job. C3 stays a planned stop either way.

4. PER-FILE CHANGES

4.1 Hand-edited
- scripts/surfaces/_schema/report-page.json
- scripts/surfaces/_schema/report-page.schema.json
- scripts/surfaces/_schema/report-v2-seed/page-text.json
- scripts/surfaces/_schema/house-details-entry-contract.json
- scripts/seeds/logic_variables.json
- migrations/348_house_details_lot_ratio.sql
- src/lib/surfaces/report/core.ts
- src/lib/surfaces/maxbld-web.ts
- src/lib/report-projection/project.ts
- src/lib/report-projection/pictures.ts
- src/lib/report-projection/read-stored.ts
- src/lib/parcels/report-page.ts
- src/lib/parcels/report-compute.ts
- src/lib/parcels/report-record.ts
- src/lib/parcels/tracked.ts
- src/lib/parcels/lookup-flow.ts
- src/app/api/parcels/lookup/types.ts
- src/lib/parcels/house-details-entry.ts
- src/app/api/parcels/house-details/route.ts
- src/app/api/parcels/house-details/types.ts
- mobile/src/components/surfaces/ReportBinding.tsx
- mobile/src/components/surfaces/SurfaceRenderer.tsx
- mobile/src/components/surfaces/ReportPageHost.tsx
- mobile/src/hooks/useHouseDetails.ts
- mobile/src/lib/apiClient.ts
- mobile/src/lib/errors.ts
- mobile/src/lib/schemas.ts
- scripts/surfaces/report-page-capture.ts
- scripts/surfaces/_schema/census/contracts.json
- scripts/surfaces/_schema/census/web-product.json
- scripts/surfaces/_schema/converted-surfaces.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json
- Records: Spec 126 dated notes (§11a.9 at :903; §11a.7 for the split), Spec 135 row FE-74, Spec 55.

4.2 Regeneration order (flags; every file written)
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write: writes report-v2.decl.json, report-v2.rulings.json, report-v2-seed/catalogue-fields.json and report-presentation.json. Then --check.
2. node scripts/analysis/report-schema.mjs --write: writes docs/reference/maxbld-report-v2-schema.md, maxbld-report-v2.schema.json, maxbld-report-v2.types.ts and maxbld-report-v2.sample.json. Then --check.
3. npx tsx scripts/surfaces/report-capture.ts: writes src/tests/fixtures/surfaces/report/ (FP_FILES includes report-presentation.json, report-checks.mjs:22-25). Then --check.
4. npx tsx scripts/surfaces/report-page-capture.ts: writes src/tests/fixtures/report-page/ and web_landing.sample.json. Then --check.
5. mobile/__tests__/reportScreens.golden.test.ts with REPORT_PROPS_WRITE=1 (:32): writes the 8 props page goldens. Then again without the variable.
6. node scripts/violations/generate-surface-registry.mjs --emit-descriptors: writes the F02 contract and surface descriptors from census.
7. buildGoldens through the one-line npx tsx caller (surface-goldens.ts:8-9): writes src/tests/fixtures/surfaces/report_house_details_entry/rate_limited.web.json and leaves the other goldens byte-equal. admin-media.golden then checks.
8. node scripts/surfaces/emit-mobile-surfaces.mjs --check: check only.
9. node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check: check only.
10. node scripts/generate-logic-vars-docs.mjs: writes docs/reference/logic-variables-registry.md. Then --check.
11. node scripts/generate-logic-variable-groups.mjs: writes src/features/admin-controls/generated/logic-variable-groups.json. Then --check.
12. node scripts/analysis/report-fields.mjs --write: writes docs/reference/maxbld-report-field-inventory.md and .json. Then --check.
13. node scripts/violations/generate-surface-registry.mjs: writes docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md. Then --check.
14. node scripts/analysis/src-sql-ledger.mjs --write: writes scripts/steps/_schema/src-sql-ledger.json. Then --check.
15. node scripts/analysis/gates/consumer-registry.mjs --write: writes scripts/steps/_schema/consumer-registry.json.
16. node scripts/analysis/rule-lists.mjs page --write: writes docs/reports/generated/rule-lists-by-kind.md. Then page --check.
17. node scripts/surfaces/generate-surface-handbook.mjs --write: writes surface-rule-map.json and the Spec 136 handbook. Then --check.
18. npm run system-map: writes docs/specs/00-architecture/00_system_map.md.

4.3 Step report refresh (C2b; C3b the same)
- Each report runs alone: step-validate --step=<slug> --fast --write, no --all, no database.
- Row 1 (migrations count) moves 327 to 328, then 328 to 329.
- Row 52, the PRECOMMIT-BUDGET row, moves on every regenerated report (task-555 triage item 3, docs/reports/lanes/2026-12-21/mchouseapi555/TRIAGE.md:3).
- The 29 paths are in section 13.

4.4 Must not move (traced)
- ReportPage.tsx and ReportPageToggles.tsx.
- host-policy.ts and its test.
- SearchPageClient.tsx and the web report page, which stay on MAXBLD_WEB_LIVE.
- PAGE_STATES 10 (report-gallery.logic.test.ts:112).
- migrations/347, except its test as stated in 3.4.
- S-072.
- user_lot_size_entry_enabled.
- The admin preview response keys.
- The census texts naming MAXBLD_WEB_LIVE.

4.5 Card traps
1. The seed loader inserts only. A description or value change needs a migration (§3.4, §8).
2. The entry switch reads off outside its seed bounds (house-details-entry.ts:78). The C3 value and bound move together (§3.12).
3. The data switch on with 337 absent is a 500 on every phone lot lookup. 337 is applied on dev before the fold (§3.3, §8).
4. picker().done() throws on an unplaced part (ReportBinding.tsx:181) (§3.6).
5. The renderer's action switch is closed: five new cases, and only ReportPageHost builds ReportActions (§3.6).
6. The no-maths lock scans the binding modules. The phone holds only an index (§3.5).
7. The props goldens are written with REPORT_PROPS_WRITE=1, then checked without it (§4.2 step 5).
8. Fingerprints: the landing covers report-page.json, and every report golden covers report-presentation.json (§4.2 steps 3 and 4).
9. An ad section takes no `when`. ad_reno's absence is pinned (§3.1).
10. A content key with no state is an orphan (screen-checks.mjs:404). The too-many-attempts content line brings a state, a golden and a pin (§3.7).
11. Getter mocks spread the original module. A lib reading the new constant ignores a getter for the old one, so every getter is renamed (§5 TC10).
12. The queue check needs migration 348 named in row MF-144 (§8).
13. The 29 step reports run singly, with no database (§4.3).
14. Guarded step names are never written whole.

5. TESTS FIRST, AND THE PIN TABLE

TC1. src/tests/report-house-details-flags.logic.test.ts (new): houseDetailsPageFlags over switch {off, on} × {none, each single key, each pair, all three}, 16 rows.
- Off: false everywhere.
- On: none gives open; a single key or a pair gives both false; all three gives entered.
- Twin: a planted "two of three opens" goes red.

TC2. src/tests/customer-report-read.logic.test.ts and src/tests/customer-report-compute.logic.test.ts:
- with house true and the switch on with nothing stored: open plus the house value;
- a settings throw: logged, both false, page served;
- tracked with no opts: false and false.
- src/tests/admin-report-preview-live.logic.test.ts: the admin read gives false and false, and the keys at :553.

TC3. src/tests/house-details-entry.logic.test.ts and src/tests/parcels-house-details-route.infra.test.ts:
- Lot 300 m²: 3 × 300 = 900 m²; 900 / 0.09290304 = 9687.6, so max_sqft is 9687.
- 9688 sq ft = 900.06 m²: refused.
- 9687 sq ft = 899.97 m²: accepted.
- No lot area: accepted.
- Verified outranks user, and user outranks an unverified City value.
- A refusal counts against the day: the sixth call gives 429.
- Transaction client.
- Twin: a planted ratio 2 gives 600 / 0.09290304 = 6458.3, so 6458.
- src/tests/property/house-details.property.test.ts: below the ratio is never refused.

TC4. Settings and migrations:
- src/tests/migration-348-house-details-lot-ratio.infra.test.ts (new): one INSERT of the ratio key with ON CONFLICT DO NOTHING and the seed value and description; exactly two description UPDATEs, guarded and seed-equal; no UPDATE of house_details_entry_enabled; one transaction; a commented DOWN; WRITTEN, NOT APPLIED; RED twins.
- The 347 test amendment, with a twin.
- src/tests/control-panel.logic.test.ts:286 gains the key.
- The six keys equal the contract; 999 is below 1000.

TC5. mobile/__tests__/reportPage.behaviour.test.tsx on page_house_details_open:
- parts placed;
- the 44/48 floors;
- Fewer disabled at index 0, More at the last;
- start shows 2;
- an empty footprint, or one below house.footprint_min_sqft, shows the sentence with no POST;
- selected states.

TC6. mobile/__tests__/useHouseDetails.test.ts (new), mobile/__tests__/apiClient.test.ts and mobile/__tests__/schemas.test.ts:
- 200 invalidates the lookup;
- 400 FOOTPRINT_EXCEEDS_LOT shows the page line;
- 409 and RateLimitError disable resubmit;
- RateLimitError shows "Too many attempts. Try again later.";
- 401 shows sign-in;
- NetworkError shows offline;
- 500 shows the error line;
- house parses strictly.

TC7. src/tests/surfaces/report-page.logic.test.ts and src/tests/surfaces/web-landing.logic.test.ts: R+24 gone, section before o7, ad_reno absent, landing flags.

TC8. src/tests/report-pictures.logic.test.ts and src/tests/report-pictures.property.test.ts: the 3.8 cases.

TC9. src/tests/surfaces/report-page.ui.test.tsx: the web page with the flag both ways.

TC10. The split, red in C1 and green in C2:
- src/tests/maxbld-web-pages.logic.test.ts: :163 stays (MAXBLD_WEB_LIVE false), and a new pin expects MAXBLD_REPORT_DATA_LIVE true.
- src/tests/customer-report-read.logic.test.ts: getter :32 renamed to MAXBLD_REPORT_DATA_LIVE; :272 regex becomes `if (!MAXBLD_REPORT_DATA_LIVE) return null;`; the T1 title at :262 names the new constant.
- src/tests/customer-report-compute.logic.test.ts: getter :38; :154 regex; :156 token list becomes ['MAXBLD_REPORT_DATA_LIVE', 'MAXBLD_REPORT_DATA_LIVE'], the import plus the guard; :161.
- src/tests/report-record.infra.test.ts: getter :27; :326 regex becomes `if (!MAXBLD_REPORT_DATA_LIVE) return NOTHING;`.
- Getter renames: src/tests/report-record.logic.test.ts:19, src/tests/parcels-tracked.infra.test.ts:49, src/tests/report-compute-owner-input.logic.test.ts:41, src/tests/report-compute-phases.logic.test.ts:27.
- The off state stays pinned by each of these with live.on false.
- src/tests/db/user-tracked-lots.db.test.ts:160: the comment "the live switch is off in committed code: no size" is re-worded to "no record row: no size". The assertion holds, because its lots have no record (UNVERIFIED: a DB test, not run here).

TC11. The too-many-attempts state:
- src/tests/surfaces/admin-media.golden.test.ts:45 (99 to 100);
- surface-validate and surface-conformance with the rate_limited state;
- the page part text.

Pin table (file:line, prior to new, arithmetic or source):

| File:line | Prior → new | Arithmetic or source |
|---|---|---|
| report-page.logic.test.ts:227 PINNED_OWNERS | 7 → 6 | drop task-556 |
| report-page.logic.test.ts:348 and :350 | 39 → 38 | 39 − R+24 |
| report-page.logic.test.ts:1460 | 47 → 48 | 40 page goldens + page_ props 7 → 8 (:1455-1456) |
| flags | 103 → 105 | |
| kind enum | 12 → 13 | |
| core.ts:449 PAGE_RESPONSE_KEYS | 11 → 12 | no test pins its length |
| report-page-capture.ts:184 and reportScreens.golden.test.ts:28 | 7 → 8 | |
| HOUSE_DETAILS_SETTING_KEYS and contract settings | 5 → 6 | |
| control-panel.logic.test.ts:286 | +1 key | |
| landing fill | 47 → 49 | |
| admin-media.golden.test.ts:45 | 99 → 100 | + rate_limited.web.json |
| customer-report-compute.logic.test.ts:156 token list | 2 → 2 | renamed |
| maxbld-web-pages.logic.test.ts | +1 pin | |
| Spec 135 next free id | FE-74 → FE-75 | |
| queue next free id | MF-144 → MF-145 | |
| step reports row 1 | 327 → 328 → 329 | |

6. LOCKS STRICTER THAN THE OPERATOR'S WORDS
- A partial set reads neither open nor entered.
- Page texts only, never server text.
- No re-post after a 409 or a 429.
- The footprint minimum is sent as a value, and the storeys as a list.
- The data switch turns on the phone read only; the web stays off.

7. COMMITS

C0, records alone:
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json (round 284; rules FE-05, FE-07, FE-15, FE-18, FE-19, FE-20, FE-32, FE-34, FE-54, FE-71, FE-73);
- docs/reports/panels/MF-144.json;
- the card, by the card tool.

C1: TC1 to TC11, red, with docs/reports/red-evidence/MF-144/c1-red.txt.

C2: everything in 4.1 and 4.2, the register row FE-74, its test and docs/reports/red-evidence/MF-144/c2-red.txt, in one commit (RR-1235). Message:
"feat(126_maxbld_surface_standard): MF-144 C2, the house details form on the phone report, with the rule that the six renovation options stay locked until the house details are entered and the server refuses only a footprint more than three times the lot's area, and the report's data read on for the phone by its own switch while the web pages stay off (task-556)"
Trailers: Task, McFrontend-Task.

C2b: "docs(124a_step_standard_policy_appendix): task-556 step report refresh after migration 348: 29 step reports, rows 1 and 52, generated", with Spec-diff N-A, Task and McFrontend-Task trailers.

Close: section 8.

C3: the turn-on migration (number claimed then), its test, the seed max bound from 0 to 1 and the regenerated logic-variable docs and groups.

C3b: the 29 reports again.

A refused hook: stop and report; never bypass.

8. DATABASE SCHEDULE AND HAND-OFFS

Migration 348 is written in the 347 form: WRITTEN, NOT APPLIED, one transaction, DOWN commented.

DB job ~/Buildo-scratch/dbjobs/MF144-348 (the MF143-347 form):
- blocks c1 to c4;
- an orchestrator rehearsal;
- the operator's typed GO;
- then the lane commit.
The lane writes the job constants with NEED_APPLIED, holding only what 348 needs. Queue row MF-144 names 348.

Close condition (before the fold): migration 337 (parcel_report_records) applied on dev. The orchestrator builds its DB job (folder name by the orchestrator; none exists today), rehearses it, and the operator types the GO. Without it the folded tree answers 500 on every phone lot lookup (§3.3).

C3 release, on five conditions recorded with evidence:
1. task-213, the admin revert, built and folded (LATER at head).
2. Migrations 337, 347 and 348 applied on dev. 347 is applied (MF143-347 dev job.log closed 2026-12-21 13:11:22); 337 is the close condition above.
3. This page built.
4. task-276 states settled (WAITS at head).
5. The footprint-against-lot limit built (C2).

The old condition 6, the report read live, is met by this card's split and leaves the wait list. The operator's answer to §3.12 says whether the release needs only the typed GO.

9. OWED ROWS
- Removed: R+24.
- Added: an owed note to the first ad-producer card (ad_reno null on the form state; that card is unresolved).

10. READERS

These are the readers the tool finds for the Files line of section 13 that are not on it. Each is traced by reading. Checked in memory with unexplainedReaders: 0 left. ADD TO FILES: none beyond section 13.

mobile/app/_layout.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(app)/[flight-job].tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/app/(app)/flight-board.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/app/(app)/index.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/app/(app)/map.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, mounts ReportPageHost with the props it passes today
mobile/app/(app)/parcel-tool/account.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/parcel-tool/index.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/parcel-tool/tracked.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/app/(app)/settings.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(onboarding)/address.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(onboarding)/complete.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(onboarding)/profession.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(onboarding)/supplier.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/app/(onboarding)/terms.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/components/feed/FlightCard.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/components/feed/LeadCard.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/components/feed/LeadMapPane.tsx: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/components/feed/SearchPermitsSheet.tsx: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/src/hooks/useFlightBoard.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useFlightJobDetail.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useKeepAccount.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useLeadDetail.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useLeadFeed.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useParcelLookup.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/usePatchProfile.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/usePortalSession.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useRemoveFromBoard.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useSaveLead.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useSearchPermits.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useSubscribeCheckout.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useTrackedLots.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useUserProfile.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/hooks/useWallState.ts: not changed, renders through SurfaceRenderer; only ReportPageHost builds ReportActions (grep)
mobile/src/lib/auth/decideAuthGateRoute.ts: not changed, imports existing error classes; their shape stays and one class is added
mobile/src/lib/lotForm.ts: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/lib/lotMap.ts: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/lib/parcelCostFormat.ts: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/lib/parcelSearchMatch.ts: not changed, imports existing schemas; only an optional house view key and new schemas are added
mobile/src/lib/pushTokens.ts: not changed, imports fetchWithAuth or API helpers; their signatures stay, one route parse is added
mobile/src/lib/semiQuestion.ts: not changed, imports existing schemas; only an optional house view key and new schemas are added
scripts/analysis/backlog-fold.mjs: not changed, reads the rule-list table at run time; the table keeps its shape
scripts/analysis/backlog-lane.mjs: not changed, reads the rule-list table at run time; the table keeps its shape
scripts/analysis/bylaw-validation/coa-scorecard.mjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/bylaw/code-link.mjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/cloud-pre-dispatch.mjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/enrich-centreline-cohort-differential.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/gates/closed-bounds.mjs: not changed, reads every seed bound generically; the new key (1 to 10) and the narrowed key (1 to 999) are closed bounds
scripts/analysis/gates/consumer-registry.mjs: not changed, reads the consumer registry, regenerated by its --write; code unchanged
scripts/analysis/gates/rule-map.mjs: not changed, reads the regenerated rule map and handbook as text; code unchanged
scripts/analysis/gates/step-registry.mjs: not changed, reads the consumer registry, regenerated by its --write; code unchanged
scripts/analysis/gates/variable-effect.mjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/gates/variables.cjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, reads Spec 135 rows as text; FE-74 keeps the row form
scripts/analysis/report-schema.mjs: not changed, reads the regenerated declaration by its schema; code unchanged
scripts/analysis/rule-lists.mjs: not changed, the page generator reading its own regenerated output; code unchanged
scripts/analysis/src-sql-ledger.mjs: not changed, the ledger generator reading its own regenerated output; code unchanged
scripts/analysis/step-validate.mjs: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/hooks/check-lane-close.mjs: not changed, reads the rule-list table at run time; the table keeps its shape
scripts/lib/compute/compute-maxbld-scenarios.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/lib/config-loader.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/lib/step/config.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/one-time/measure-assert-parcel-sanity-distribution.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/reconcile-runs.js: not changed, reads seed rows by its own keys or generically; no key it reads changes
scripts/seeds/apply-logic-variables.js: not changed, applies the whole seed insert-only; the new key joins the same loop, the descriptions reach the DB through 348
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, reads the converted-surfaces list as data; its form stays
scripts/surfaces/generate-surface-handbook.mjs: not changed, reads Spec 135 rows as text; FE-74 keeps the row form
scripts/surfaces/lotmap-golden-capture.ts: not changed, imports existing error classes; their shape stays and one class is added
scripts/surfaces/report-capture.ts: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
scripts/surfaces/semi-question-golden-capture.ts: not changed, imports existing error classes; their shape stays and one class is added
scripts/violations/generate-surface-registry.mjs: not changed, the registry generator reading its own regenerated output; code unchanged
src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, imports lookup schemas by name and MAXBLD_WEB_LIVE, which stays false
src/app/(maxbld)/parcel-tool/error.tsx: not changed, imports other exports of maxbld-web; their values stay and only a new constant is added
src/app/(maxbld)/parcel-tool/not-found.tsx: not changed, imports other exports of maxbld-web; their values stay and only a new constant is added
src/app/(maxbld)/parcel-tool/page.tsx: not changed, imports other exports of maxbld-web; their values stay and only a new constant is added
src/app/(maxbld)/parcel-tool/SearchPageClient.tsx: not changed, reads MAXBLD_WEB_LIVE, which stays false, so the web search sends no lookup (RR-0438)
src/app/admin/placements-preview/page.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/app/admin/report-preview/goldens.ts: not changed, imports report goldens whose rendered trees stay; only fingerprints move
src/app/admin/report-preview/page.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/app/api/parcels/lookup/route.ts: not changed, calls the lookup flow, whose signature stays; its catch answers 500 on a thrown read
src/app/api/parcels/lot-size/route.ts: not changed, calls ensureLotRecord, which never throws; with the data switch on it computes and stores, a failure is logged
src/app/api/parcels/tracked/route.ts: not changed, calls tracked functions whose signatures stay; the data switch only lets sizes and records through
src/components/report/ReportPage.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/components/report/ReportView.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/components/surfaces/web/sampleScene.ts: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/components/surfaces/web/StaticBinding.tsx: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/features/admin-controls/components/GlobalConfigCard.tsx: not changed, renders the regenerated groups generically; code unchanged
src/lib/admin/control-panel.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/admin/parcel-lookup.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/admin/report-preview-live/stored-page.ts: not changed, calls the projection; ProjectInput gains an optional field it does not pass
src/lib/entitlements/index.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/media/contract.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/parcels/consumer-lookup.ts: not changed, imports lookup schemas by name; one optional view key is added
src/lib/parcels/geometry.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/parcels/lot-form.ts: not changed, imports lookup schemas by name; one optional view key is added
src/lib/parcels/lot-map.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/parcels/lot-size-entry.ts: not changed, reads presentation keys by name; the house check calls its readLotSizeRead and effectiveLotSize unchanged
src/lib/parcels/lot-view-rule.ts: not changed, reads the page table by ids the new section does not touch
src/lib/parcels/lot-view.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/parcels/what-we-checked.ts: not changed, calls the projection; ProjectInput gains an optional field it does not pass
src/lib/placements/contract.ts: not changed, reads presentation keys by name; no key it reads moves
src/lib/placements/preview.ts: not changed, imports core; the one new optional response key, house, is sent by no web, admin or PDF producer
src/lib/stripe/parcel-checkout.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/surfaces/maxbld-account.ts: not changed, calls countTrackedLots, which reads no switch; its count is unchanged by the split
src/lib/surfaces/maxbld-landing.ts: not changed, reads the landing sample; the six options draw as today
src/lib/surfaces/maxbld-subscribe.ts: not changed, reads seed rows by its own keys or generically; no key it reads changes
src/lib/surfaces/report/data.ts: not changed, reads the regenerated declaration by its schema; code unchanged
src/tests/host-policy.logic.test.ts: not changed, reads MAXBLD_WEB_LIVE, which stays false, so the post-login pin holds
docs/reports/golden/: not changed, step goldens read the seed by their own step keys; none reads the new key or the edited descriptions
mobile/__tests__/: not changed, beyond the tests on the Files line these read exports whose shapes stay; moved props goldens are regenerated
scripts/steps/: not changed, these snapshots read the seed by step key; none reads the new key or the edited descriptions
src/tests/: not changed, beyond the tests on the Files line these read shapes this card keeps; tasks 554 and 555 moved the same inputs with only Files-line tests
tests/e2e/: not changed, they import lookup types by name or maxbld-web exports that keep their values

11. SIZE BY GROUP

Exempt paths (rule-lists.json `exempt`) are not counted. Figures are PROPOSED; the split's bytes are file by file.

| Group | Bytes |
|---|---|
| Code and sample | 46,500 |
| Page-table group | 11,000 |
| Small data | 10,500 |
| Migration 348 | 4,000 |
| Spec records | 48,900 |
| Schema md | 13,500 |
| Records | 45,000 |
| C2b reports | 6,000 |
| Tests (v3 list) | 98,000 |
| C3 group | 20,000 |
| Split | 9,300 |
| Too-many-attempts line | 1,900 |
| **Total** | **about 314,600** |

Split, file by file:

| File | Bytes |
|---|---|
| maxbld-web.ts | 1,200 |
| report-record.ts | 300 |
| report-page.ts | 400 |
| report-compute.ts | 300 |
| tracked.ts | 700 |
| maxbld-web-pages test | 600 |
| customer-report-read test | 700 |
| customer-report-compute test | 700 |
| report-record.infra test | 400 |
| four getter renames | 800 |
| user-tracked-lots.db comment | 200 |
| Spec 126 split note | 3,000 |

Too-many-attempts line, file by file:

| File | Bytes |
|---|---|
| content line | 100 |
| census state and class | 600 |
| re-emitted descriptor | 600 |
| page-text | 100 |
| admin-media pin and comment | 500 |

The new web golden is exempt.

Total about 314,600 against the ruled 320,000 expected. The 494,000 stop stands; the count runs at C2.

12. CHECKLIST (PRE-PLAN-CHECKLIST.txt letters and numbers)

Stage A, stated by the orchestrator:

| Item | State |
|---|---|
| A1 | sized |
| A2 | readers gathered |
| A3 | MF-144, FE-74, round-284 and mig-348 claimed |
| A4, A5 | as in the checklist |

Stages B to F:

| Item | Satisfied by |
|---|---|
| B1 | §0, §2, §4.1 |
| B2 | §1 |
| B3 | §5 |
| B4 | §4.2 |
| B5 | §13 |
| B6 | §3.3, §3.10, §4.4 |
| B7 | §7 C2 |
| B8 | §5 pin table |
| B9 | §1 (RULED ids only) |
| B10 | §0, §4.3, §7, §8, §11, §13 (the 29 reports; the DB job constants with NEED_APPLIED by the lane) |
| ADDED, bound overlap | §3.4 |
| C1 | §7 C1 red recorded |
| C2 | §7 C2 green with every 4.2 check clean |
| C3 | phone typecheck and tests (TC5, TC6) |
| C4 | web suite green, with TC9 and TC10 the only web-side test edits |
| C5 | no-maths and chk3 clean (§3.5, §3.7) |
| C6 | size count (§11) |
| D1 | one reviewer, up to four passes |
| D2 | grounder re-execution |
| D3 | twins red |
| D4 | 360, 375, tablet (column cap 430 px, reportPage.ts:66) |
| D5 | strings against the mock |
| E1 to E6 | fold per protocol, with C2b, the MF144-348 job evidence and the 337 dev apply as the close condition (§8) |
| F1 | the C3 release on the five conditions (§3.12, §8) |

13. FILES LINE

- backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json
- docs/reports/panels/MF-144.json
- docs/reports/red-evidence/MF-144/
- scripts/surfaces/_schema/report-page.json
- scripts/surfaces/_schema/report-page.schema.json
- scripts/surfaces/_schema/report-v2-seed/page-text.json
- scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json
- scripts/surfaces/_schema/report-v2.decl.json
- scripts/surfaces/_schema/report-v2.rulings.json
- scripts/surfaces/_schema/report-presentation.json
- scripts/surfaces/_schema/house-details-entry-contract.json
- scripts/surfaces/_schema/surface-rule-map.json
- scripts/surfaces/_schema/census/contracts.json
- scripts/surfaces/_schema/census/web-product.json
- scripts/surfaces/_schema/converted-surfaces.json
- scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json
- scripts/surfaces/report-page-capture.ts
- scripts/seeds/logic_variables.json
- scripts/steps/_schema/src-sql-ledger.json
- scripts/steps/_schema/consumer-registry.json
- scripts/analysis/rule-lists.json
- migrations/348_house_details_lot_ratio.sql
- src/lib/surfaces/report/core.ts
- src/lib/surfaces/maxbld-web.ts
- src/lib/report-projection/project.ts
- src/lib/report-projection/pictures.ts
- src/lib/report-projection/read-stored.ts
- src/lib/parcels/report-page.ts
- src/lib/parcels/report-compute.ts
- src/lib/parcels/report-record.ts
- src/lib/parcels/tracked.ts
- src/lib/parcels/lookup-flow.ts
- src/lib/parcels/house-details-entry.ts
- src/app/api/parcels/lookup/types.ts
- src/app/api/parcels/house-details/route.ts
- src/app/api/parcels/house-details/types.ts
- mobile/src/components/surfaces/ReportBinding.tsx
- mobile/src/components/surfaces/SurfaceRenderer.tsx
- mobile/src/components/surfaces/ReportPageHost.tsx
- mobile/src/hooks/useHouseDetails.ts
- mobile/src/lib/apiClient.ts
- mobile/src/lib/errors.ts
- mobile/src/lib/schemas.ts
- src/features/admin-controls/generated/logic-variable-groups.json
- docs/reference/logic-variables-registry.md
- docs/reference/maxbld-report-field-inventory.json
- docs/reference/maxbld-report-field-inventory.md
- docs/reference/maxbld-report-v2-schema.md
- docs/reference/maxbld-report-v2.schema.json
- docs/reference/maxbld-report-v2.types.ts
- docs/reference/maxbld-report-v2.sample.json
- docs/reports/generated/127-surface-registry.md
- docs/reports/generated/127-surface-review-queue.md
- docs/reports/generated/rule-lists-by-kind.md
- docs/specs/00-architecture/00_system_map.md
- docs/specs/01-pipeline/55_source_parcels.md
- docs/specs/02-web-admin/126_maxbld_surface_standard.md
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
- docs/specs/02-web-admin/136_mcfrontend_handbook.md
- src/tests/report-house-details-flags.logic.test.ts
- src/tests/customer-report-read.logic.test.ts
- src/tests/customer-report-compute.logic.test.ts
- src/tests/admin-report-preview-live.logic.test.ts
- src/tests/house-details-entry.logic.test.ts
- src/tests/parcels-house-details-route.infra.test.ts
- src/tests/property/house-details.property.test.ts
- src/tests/migration-348-house-details-lot-ratio.infra.test.ts
- src/tests/migration-347-house-details-settings.infra.test.ts
- src/tests/control-panel.logic.test.ts
- src/tests/parcels-lookup-page.logic.test.ts
- src/tests/consumer-parcel-lookup.infra.test.ts
- src/tests/report-pictures.logic.test.ts
- src/tests/report-pictures.property.test.ts
- src/tests/maxbld-web-pages.logic.test.ts
- src/tests/report-record.infra.test.ts
- src/tests/report-record.logic.test.ts
- src/tests/parcels-tracked.infra.test.ts
- src/tests/report-compute-owner-input.logic.test.ts
- src/tests/report-compute-phases.logic.test.ts
- src/tests/db/user-tracked-lots.db.test.ts
- src/tests/surfaces/report-page.logic.test.ts
- src/tests/surfaces/report-page.ui.test.tsx
- src/tests/surfaces/web-landing.logic.test.ts
- src/tests/surfaces/surface-conformance.logic.test.ts
- src/tests/surfaces/surface-validate.logic.test.ts
- src/tests/surfaces/admin-media.golden.test.ts
- mobile/__tests__/reportPage.behaviour.test.tsx
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx
- mobile/__tests__/useHouseDetails.test.ts
- mobile/__tests__/apiClient.test.ts
- mobile/__tests__/schemas.test.ts
- mobile/__tests__/reportScreens.golden.test.ts
- src/tests/fixtures/report-page/
- src/tests/fixtures/surfaces/report/
- src/tests/fixtures/surfaces/report_house_details_entry/
- docs/reports/2026-08-25-pilot1-assert-schema-assessment.md
- docs/reports/2026-08-25-pilot2-load-ravines-assessment.md
- docs/reports/2026-08-27-pilot3-link-massing-assessment.md
- docs/reports/2026-08-28-pilot4-link-wsib-assessment.md
- docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md
- docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md
- docs/reports/2026-08-30-pilot7-link-parcels-assessment.md
- docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md
- docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md
- docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md
- docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md
- docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md
- docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md
- docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md
- docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md
- docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md
- docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md
- docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md
- docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md
- docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md
- docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md
- docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md
- docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md
- docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md
- docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md
- docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md
- docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md
- docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md
- docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

C3 adds its migration and test paths when the number is claimed.

14. OPERATOR POINTS
- P1 is ruled by RR-1259 item 1 (3).
- P2 is ruled by RR-1259 item 2. The wording "Too many attempts. Try again later." is the orchestrator's reading, shown to him. A different wording changes one page text, one content line and the rate_limited golden.
- P3 is ruled by RR-1259 item 3, scoped by the route grounder as the split.
- Open: does the entry turn on as soon as conditions 1 to 5 hold (§3.12)? Recommended yes. A yes removes only the further sign-off at the planned stop; the typed GO for the dev job stays.

Failure-path block:
null: applies, §3.3 and §3.2. With no record and a compute miss, or a lot with no Layer 2 stamp, the page is null: no section and no form. With no house input both flags are false and no house key is sent.
link expired: applies, §3.7 and TC6. A submit after the session lapses, including a link cached and lapsing later, answers 401 or 403. The phone shows the sign-in line and writes nothing locally. This card adds no signed links.
request fails: applies, §3.7 and TC6. NetworkError shows the offline line. A 500, including a thrown stored read before 337 is applied (§3.3), shows the error line.
row absent: applies, §3.7, §3.2, §3.3 and §8. 404 PARCEL_NOT_FOUND shows the error line. No house rows open the form, and a partial set reads both flags false. An absent parcel_report_records table is guarded by the 337 close condition.
user not entitled: applies, §3.7. 403 SUBSCRIPTION_REQUIRED or REPORT_LIMIT_REACHED goes through the existing apiClient 403 parse and the lookup route's entitlement and meter, which are unchanged.
Reduce Motion: not applicable, this card adds no animation: the stepper and the choices change state without motion, and the renovation loader after an entry is task-537's (§2).
read error: applies, §3.3 and §3.7. A thrown house settings read is logged and read as closed (no form). A thrown stored read is a 500 through the lookup route's catch. A tracked lot's read failure costs only its size.

Database: adds no table, migration 348 inserts one logic_variables setting row and rewrites two setting descriptions, and the C3 migration updates one setting value

Ids claimed: MF-144, FE-74, migration 348

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
Known traps block:
1: applies, §5 pin table. The step reports' row 1 moves in two commits, 327 to 328 at C2b and 328 to 329 at C3b. Both re-pins are planned, with row 52 moving each time (task-555 triage item 3).
2: applies, §4.2 and §13. Every generated output is listed with its generator, flags and order, and is on the Files line.
3: applies, §7. The messages name the rules in words, with only MF-144 and FE-74 as ids and no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, the plan heading and §3.3. Every line cite was re-read at the stated head. Card B is registered only and changes no cited file. The orchestrator re-checks at launch.
5: applies, §3.1, §3.9, §3.11 and §4.2 steps 3 to 5. The two flags and the house key reach every response fixture, page golden and props golden through the captures, and the landing fill gains both flags.
6: not applicable, the one new client file mobile/src/hooks/useHouseDetails.ts lies outside the chk3 component globs of docs/reports/policy/policy-config.json, and nothing is added under mobile/src/components.
7: applies, §5 and §10. Every exact-list, count or source-regex pin found by grep is re-pinned on the Files line: the report-page.logic pins, the capture lists, the control-panel list, admin-media :45, and the guard regexes and getters of the split. Every other reader is named in §10.
8: applies, §3.2 and §3.3. The flags read the active parcel_owner_inputs rows (readRecordInputs owner_input) and the house_details_entry_enabled setting at read time, on the customer read only. They hold a value while MAXBLD_REPORT_DATA_LIVE is true; the admin preview and Tracked Lots read false.
9: applies, §4.2 steps 5 and 7. The props member carried by report-page-capture is written by reportScreens.golden with REPORT_PROPS_WRITE=1. The F02 web goldens are written by buildGoldens.
10: applies, §13. The Files list is written once, in the card's Description, by the card tool. Section 13 is the copy it was made from.
11: applies, §7 C0. prereg-MF-144-1 (round 284) is written once, last of its round. A second takes MF-144-2 and the next round.
12: applies, §12 D4. The layout is stated and checked at 360, 375 and the tablet, within the 430 px column (reportPage.ts:66).
13: applies, §3.1 and §3.7. The placeholder 1,020 and the form words come from mock v28 :6206-6211, and the failure lines from report_house_details_entry.content.json. The too-many-attempts line is the orchestrator's reading of RR-1259 item 2, shown to the operator.
14: applies, §3.4, §3.12 and §8. task-555's fold carried to this card the footprint bounds settled before the turn-on (triage item 1), the turn-on conditions and the footprint-against-lot limit. All three are in the plan.

## Implementation Notes
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card four of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), task-555 (the house-details server side) and this card (the house-details page). This card builds what a user sees of the house details: the page flags house_details_open and house_details_entered, set by the server from the stored entry and the entry switch; the before-details state, which shows the heading Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" in place of the six renovation options; the form itself on the phone and the web (footprint in square feet, storeys in half steps, basement none, unfinished or finished, the button "Add details"), posting to task-555's route; the six options after an entry; and the entered storeys for the renovation picture sets (RR-1049). The form does not ask the lawfully-existing question (RR-1222 item 4). The R+24 entry task-138 retagged to this card closes here. While the switch is off and nothing is stored the report is unchanged. The renovation loader, the Unlocked closing and the existing-house picture are task-537's; the chips, the counts and the lock flag are Card B's. It depends on TASK-138, task-554 and task-555. The design source is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question). The plan is PLAN-556-v1.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1226; RR-1228; PLAN-555-v3 sections 3.12 and 9.1; PRE-RULING-555.txt points 1 and 2): what task-555 gives this card to bind to. Route: POST /api/parcels/house-details. Body: parcel_id (the City parcel id), footprint_sqft (number, square feet as typed; the server converts and stores footprint_m2), storeys (number, half steps), basement (none, unfinished, finished); no other key is accepted. Answers: 200 with { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; 400 FOOTPRINT_NOT_ALLOWED with the message "Enter the footprint in square feet." and details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED with the message "Choose the basement."; 400 STOREYS_NOT_ALLOWED with details { step, max }; 400 for any other shape fault; 401; 403 ENTRY_OFF while the switch is off; 403 for no parcel tool plan; 404 PARCEL_NOT_FOUND; 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored entry in details; 429; 500. The response carries stored values only; the page shows the entry through the report's own rows after it re-reads. Library exports in src/lib/parcels/house-details-entry.ts: HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the stored-entry reader; the step 0.5 and the form schema entry_request are in scripts/surfaces/_schema/house-details-entry-contract.json. The switch house_details_entry_enabled is seeded 0 with seed bounds 0 to 0, so it reads off on every database: this card's flags read false until a later change raises the seed max and sets the row. Twelve strings of task-555 are not in the mock and follow the sibling form (report_lot_size_entry.content.json and the lot-size route's ENTRY_OFF text) or are lane-written; this card re-checks each one that can reach a user against the mock's words before the flip: the content keys errors.required, errors.type, errors.const, errors.minimum, errors.maximum, errors.additional_properties, state.error, state.hit, state.unauthorized and state.offline of report_house_details_entry.content.json, the API message of STOREYS_NOT_ALLOWED, and the API message of ENTRY_OFF ("House details entry is not open yet"). Rule (PLAN-555-v3 section 3.9): the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO (the orchestrator's DB job MF143-347) AND task-556 is built; the card that raises the bound quotes this rule in its plan; the decision to flip is the operator's, taken on that card, with his typed GO for every dev step (RR-0709). Migration 347 is applied on dev before any walk of this page on dev. No binding source for the entry is added by task-555; if this card binds a stored member it adds the source itself.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, integration#2, integration#4, plan-ux#1, plan-ux#3, plan-ux#4, plan-error-paths#2, plan-error-paths#4, reality-check#3, reality-check#16, regression#3, regression#7, regression#11; PLAN-555-v4 sections 3.3, 3.4, 3.6, 3.9, 3.12 and 9.1): the contract of task-555 as it now stands, and what this card owns. Body: parcel_id, footprint_sqft (square feet, at most two decimals), storeys (exact half steps), basement (the lowercase words none, unfinished, finished; the mock's labels "None", "Unfinished", "Finished" are not accepted as values). Field answers, in the fixed order footprint, then basement, then storeys: 400 FOOTPRINT_NOT_ALLOWED "Enter the footprint in square feet." with details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED "Choose the basement."; 400 STOREYS_NOT_ALLOWED "Storeys must be in half steps up to the allowed maximum" with details { step, max }; an extra key, a bad parcel_id or a non-object body answers the generic validation 400 and wins over a field answer. Other answers: 404 PARCEL_NOT_FOUND "No lot has that parcel id"; 409 HOUSE_DETAILS_ALREADY_ENTERED "House details are already entered for this lot" with details { house_details: view } for a full stored set, or house_details null and present (the list of stored keys) for a partial set; 403 ENTRY_OFF "House details entry is not open yet". The 200 data is { house_details: view }; the view is { footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source: 'user' }, where footprint_display is the stored value in whole square feet formatted by the server ("1,020 sq ft") and entered_at_display is "9 Dec 2026" style; the page shows footprint_display and never converts (fe.05; RR-1228). The contract's settings map short names to seed keys (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day). Strings this card re-checks against the mock before the flip: the ten content keys of the earlier note and the five API messages above that are not mock sentences (ENTRY_OFF, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND and the generic validation text). The declared surface of task-555 is web only: a phone form adds the mobile platform here and re-pins the surface counts. Owned by this card: the footprint step of 10, the storeys stepper and its button names, from the mock (the descriptor vocabulary has no step keyword); the form never re-posts after a 409 or in the hit state, because each valid-shaped request spends one token of the day (default five); the web form on maxbld.ca needs a MAXBLD_ROUTES row for /api/parcels/house-details in src/lib/auth/host-policy.ts with its host-table test, and that path goes on this card's Files line through the card tool; the form is offered on the renovation cards only. The flip is this card's: it raises the seed max bound of house_details_entry_enabled and turns the switch on, as its last step, only when (1) the admin revert is built and folded (task-213, now a dependency of this card), (2) migration 347 is applied on dev by the operator's own typed GO, (3) this card's page is built, (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and (5) the operator has decided the footprint-against-lot limit: task-555 builds no check of the footprint against the City lot area, and a stored entry makes the one-lot compute run with owner input and fail closed on a nonzero census close count (src/lib/parcels/report-compute.ts:144-150), so an implausible entry can leave a lot's record failing until it is reverted.

Dated note 2026-12-21 (orchestrator; RR-1242, operator, verbatim: "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"; RR-1240, operator, verbatim: "yes"; RR-1241, operator, verbatim: "if this references the use - then I want to correct that - the user detail is always correct - unless they make a wild mistake"): two things for this card's planner. (1) The plan carries the checklist A to F as its own section, step by step, each step with a place for its result line, the orchestrator's steps included: A before the plan (size by file from git with tests counted separately and the split decision made at registration, RR-1238; every file and reader gathered by search; ids claimed and free; open choices settled; the Spec 137 section 7.6 texts of task-542 landed before the plan or after the launch, never between); B in the plan (every not-changed line traced by reading the file; generators with run order, flags and every file written; the row, its test and its red evidence in one commit with the id left out of the message, RR-1235; size by group and the stop figure; database steps scheduled; no cite of a queue or card file); C plan review (lens prompt measured before the first run; dry runs before real runs; the grounder rules before any fold with the cite rules in its brief; one fold replacing text; the post step again after any plan edit); D before launch in this order (queue row and any card note, then the fold check and re-issue, then the read-only name scan, then the launch dry run, the launch and one lane); E build and close (the lane ticks the plan checklist in order; wide test run at the first edit; stops to a grounder; station before review; reviewer file saved before any fix; no board write after a push line is given); F reporting (counts from files, results from result lines, unverified marked). The plan grounder's fold check does not pass a plan without them. (2) Condition 5 of the five conditions before the entry is turned on is decided: the user's entered detail is taken as correct and wins over the City's figure; the server does not refuse a footprint only because it is larger than the City's lot area; a refusal is built on this card for a wild mistake only, with its own code, sentence and tests, before this card raises the seed bound. What counts as wild is proposed by the planner, ruled by a grounder and shown to the operator with the plan.

Dated note 2026-12-21 (orchestrator; RR-1255, RR-1241, RR-1242, RR-1259, and the route grounder's rulings of 2026-12-21 on the PLAN-556 open points and on the report switch, which are grounder's rulings, not the operator's): this note replaces the earlier note's six conditions. RR-1259 item 3 ("it should always be on - we have no users") is met on this card by splitting the switch: the new MAXBLD_REPORT_DATA_LIVE, true, gates the phone report read, the compute and Tracked Lots, while MAXBLD_WEB_LIVE stays false for the web search page and the public web report page (RR-0438). The former sixth condition, the report read live, is therefore met by this card and leaves the wait list. Migration 337 (parcel_report_records) must be applied on dev by its DB job with the operator's typed GO before this card's fold, because with the data switch on a missing table makes every phone lot lookup answer 500. RR-1259 item 1 rules the ratio 3 for the wild-mistake limit (RR-1241). RR-1259 item 2 is read by the orchestrator as the standard too-many-attempts wording, "Too many attempts. Try again later.", shown to the operator. The entry turns on at C3, a planned stop on this card released by the orchestrator and the operator when five conditions are recorded with evidence: the admin revert is built and folded (task-213); migrations 337, 347 and 348 are applied on dev by the operator's own typed GO; this page is built, on the phone report only (RR-1255); the task-276 states are settled; and the footprint-against-lot limit is built on this card. The turn-on is a later migration, claimed at C3, setting house_details_entry_enabled to 1, together with the seed maximum bound raised from 0 to 1 in the same commit. Migration 348 does not touch the switch. Whether the entry turns on as soon as those five hold, with no sign-off beyond the typed GO, is asked of the operator. The checklist stages B to F are carried in the plan (RR-1242).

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
- RR-0438 Task 349 D3: the public web report page is wired at launch — "okay great! We have answer - later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2253)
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
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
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
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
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
- RR-0438 Task 349 D3: the public web report page is wired at launch (names RR-0438) — "okay great! We have answer - later" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2253)

## Prior reviews and lane reports
### task-556 (this task)
- docs/reports/reviews/task-556/READERS-PLAN.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-556)
- docs/reports/lanes/2026-12-21/mchouseapi555/REPORT.md (lane report naming task-556)
### task-138 (dependency)
- docs/reports/reviews/task-138/FINDINGS-PLAN.md
- docs/reports/reviews/task-138/FOLD-CHECK.md
- docs/reports/reviews/task-138/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-138/GROUNDER-PLAN.md
- docs/reports/reviews/task-138/READERS-PLAN.md
- docs/reports/reviews/task-138/TRIAGE-PLAN.md
- docs/reports/reviews/task-138/seat-integration-1.md
- docs/reports/reviews/task-138/seat-reality-check-1.md
- docs/reports/reviews/task-138/seat-regression-1.md
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-138)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-138)
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-138)
### task-554 (dependency)
- docs/reports/reviews/task-554/FINDINGS-PLAN.md
- docs/reports/reviews/task-554/FOLD-CHECK.md
- docs/reports/reviews/task-554/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-554/GROUNDER-PLAN.md
- docs/reports/reviews/task-554/READERS-PLAN.md
- docs/reports/reviews/task-554/TRIAGE-PLAN.md
- docs/reports/reviews/task-554/seat-integration-1.md
- docs/reports/reviews/task-554/seat-reality-check-1.md
- docs/reports/reviews/task-554/seat-regression-1.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-554)
- docs/reports/lanes/2026-12-20/mcreno554/REPORT.md (lane report naming task-554)
### task-555 (dependency)
- docs/reports/reviews/task-555/FINDINGS-PLAN.md
- docs/reports/reviews/task-555/FOLD-CHECK.md
- docs/reports/reviews/task-555/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-555/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-555/GROUNDER-PLAN.md
- docs/reports/reviews/task-555/READERS-PLAN.md
- docs/reports/reviews/task-555/TRIAGE-PLAN.md
- docs/reports/reviews/task-555/seat-integration-1.md
- docs/reports/reviews/task-555/seat-reality-check-1.md
- docs/reports/reviews/task-555/seat-regression-1.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-555)
- docs/reports/lanes/2026-12-21/mchouseapi555/REPORT.md (lane report naming task-555)
### task-213 (dependency)
- docs/reports/lanes/2026-11-19/BL-METER2/REPORT.md (lane report naming task-213)
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-213)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-213)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-213)

## Dependencies
- task-138 R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed element... · status: BUILT
  final summary: task-138 (MF-141), lane mcreno138, the six renovation options on the phone and the web (Addition Back and o9 to o13 before Option 8 in the standard option form, no number, shown only from a stored row of their own size field), built on PLAN-138-v2 with route rulings Sonnet-Route-138-C2, Sonnet-Route-138-C3 and Sonnet-Route-138-C4 and size rulings Sonnet-Size-138 and Sonnet-Size-138-2. Commits: C0 bd0bc6f4f; C1 f6da8333f (phone tests red by a run; web locks red by a refused attempt, 22 failing; c1-red.txt); C2 7adbb28c2 (the work: tables, texts, code, goldens, re-pins, the Spec 135 row, a Spec 126 note, Spec 136; related run 2394 passed); C3 04b9449eb (B1 floor 71, c2-green.txt); C4 f8e3855d0 (loader rows by option id, W4 and W4b); C5 490e1f3e8 (picture place and K2 locks narrowed, gap sentence; STATION PASS); inputs 7a95a329b (560,147 bytes within N 570,000); GROUNDER.md 6a1262ae0; fix a4d87f9f5 (review#1 to review#3; STATION PASS, STATION.pass d35349f99); FIX-CHECK.md 32d395dfb signed by the reviewer. Acceptance 11 (the operator's look) stays open at BUILT. Hooks real throughout; nothing pushed; no database touched.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreno138/GROUNDER.md; triage docs/reports/lanes/2026-12-20/mcreno138/TRIAGE.md
- task-554 McReport card: the From above and From the side views on the six renovation options and the Back figures on Addition Back, phone and web (card two of four with task-138; RR-1226, RR-1224, RR-1225) · status: BUILT
  final summary: task-554 (MF-142), lane mcreno554, the From above and From the side views on the six renovation options and the seven Back figures on Addition Back, phone and web, built on PLAN-554-v4 with route rulings Sonnet-Route-554-C1, Sonnet-Route-554-C2 (operator RR-1234) and Sonnet-Route-554-C3. Work commit c2783656e (related run 44 files, 1722 tests; GATE OK), C3 74bd24127, fix round 6a3eede81; STATION PASS on 6a3eede81 (STATION.pass 7fc6d3d07). Review in the single form (Sonnet-Review-554): 4 LOW confirmed, all fixed in 6a3eede81, 3 dropped; FIX-CHECK.md signed by the reviewer (8d52edd01). Evidence: docs/reports/red-evidence/MF-142/ (c1-red, c2-red, c2-green, c3-red, fix1-red). AC15 read on the board: the dated notes are on task-276 (two, the placeholder note included), task-126 and task-288. Owed: the media-row read of plan 3.7 (no database from the lane), operator item 1 (rows of o10 to o13; default seven waiting rows built), the operator's look item with the sample figures, the R2c note for task-276.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreno554/GROUNDER.md; triage docs/reports/lanes/2026-12-20/mcreno554/TRIAGE.md
- task-555 McReport card: the house-details entry, server side: POST /api/parcels/house-details, its checks, the stored entry and stamp, its settings, contract and descriptors (card three of four with task-138; RR-1226, RR-1222) · status: BUILT
  final summary: task-555 (MF-143), lane mchouseapi555, the house-details entry, server side: POST /api/parcels/house-details behind its switch (seeded off, seed bounds 0 to 0), its checks, the one-statement write of the three parcel_owner_inputs rows with the record made current, five settings (migration 347, written, rehearsed on the test stack, not applied on dev), the input contract and the CONTRACT and FORM descriptors, built on PLAN-555-v4 with route ruling Sonnet-Route-555-C1. Commit 0b 961275052 (prereg 2), work commit 97694499c (related run 10 files, 326 tests; GATE OK), green proof b3058156e, step reports 83aa24a3c; STATION PASS on 83aa24a3c; MF143-347 REHEARSAL.pass (sha256 d1a1cc945110, the database test 7 of 7). Review in the single form (Sonnet-Reviewer-555): 2 LOW and 1 NIT confirmed, all piled, 2 dropped. Evidence: docs/reports/red-evidence/MF-143/ (c1-red, c1-green).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-21/mchouseapi555/GROUNDER.md; triage docs/reports/lanes/2026-12-21/mchouseapi555/TRIAGE.md
- task-213 GAP.12 Semi owner inputs, placed at increment 7 as MB-103 says (each input on its own... · status: LATER
  final summary: (none yet)
