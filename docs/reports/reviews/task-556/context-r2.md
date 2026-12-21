# Review context for task-556 (no plan id) written 2026-12-21 by backlog-brief.mjs (round 2)

## Task
task-556 McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222)
status: RUNNING · milestone: m-8 · assignee: @lane-mchousepage556 · labels: LANE-REPORT, McFrontend, 6c, R09

## Description
Full title: McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222). Since RR-1255 the card is the phone report only. The web report draws nothing for the house details section, and no web form is built.

What it builds: what a user sees of the house details on the phone report, and the report's data read turned on for the phone.

Before details:
- The report shows the heading Existing house in place of the six renovation options, with the prompt "Add house details to calculate".
- Below it is a form headed "Add house details to unlock" with three fields: the footprint in square feet, the storeys on a stepper, and the basement as none, unfinished or finished. It ends with the button "Add details".
- The server sends the allowed storeys as an ordered list with a start index. The phone holds only the selected index.
- The server sends the footprint minimum as a value. The phone carries no step of 10.
- The form posts to the route task-555 built, and shows the page's own line for each refusal or failure:
- "That footprint looks too large for this lot." for a wild footprint (the orchestrator's wording, pending the operator);
- "Too many attempts. Try again later." after too many tries (RR-1259 item 2, in the orchestrator's reading).
- It never re-posts after a 409 or a 429.
- On a 200 or a 409 it re-reads the page through the lookup query, logged.

After details:
- The six renovation options show with their stored figures.
- Their pictures follow the storeys entered: 1.5 reads 2 and 2.5 reads 3 (RR-1039). Expand Envelope reads one storey more (RR-1035), within the storey sets 2 to 4. At 3.5 and 4 storeys it shows 4, pending the operator.
- Two page flags set at read time decide which state is shown.

The server refuses only a wild mistake (RR-1241): a footprint more than 3 times the lot's effective area (RR-1259 item 1).
- It has its own code and no details.
- There is no check when the lot is below the implausible minimum.
- Migration 348 adds the ratio setting and rewrites two setting descriptions. The footprint bounds no longer meet.

The report's data read is split from the web switch (RR-1259 item 3, scoped by the route grounder):
- The new MAXBLD_REPORT_DATA_LIVE (true) gates the report read, the compute and Tracked Lots.
- MAXBLD_WEB_LIVE stays false for the web search page and the public web report page (RR-0438).
- RR-1259 item 3 is read as lifting FE-39 and the task-325 ruling 2 for the phone, pending the operator.

The F02 house-details surface gains the mobile platform and a rate_limited state (FE-07); if surface-validate refuses the state at C1, the 429 line stays a page part only.

Nothing is blurred. The form asks no lawfully-existing question. It uses existing controls only.

Not on this card:
- the web form, the web island submit, the web form tests and a host-policy row (RR-1255);
- the route's other checks and the stored entry (task-555);
- the six sections and their views (task-138, task-554);
- the renovation loader and the Unlocked closing (task-537);
- chips, counts and the lock flag (Card B, RR-1254);
- the layout (Card D);
- any ad producer;
- turning MAXBLD_WEB_LIVE on (RR-0438);
- applying migration 337, which is its own DB job at stop S1.

Design source: the phone mock v28, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html:
- the form, :6206-6211;
- the stepper, :6783;
- the submit rule, :6801;
- the start, :5929;
- the group row, :6043;
- the prompt, :6235 and :6731;
- Expand Envelope, :4885.
v29 does not change the form.

Database:
- Migration 348 is written by the lane, not applied. It inserts one setting row and rewrites two descriptions; it adds no table. The orchestrator's DB job MF144-348 rehearses it, and the dev apply is the operator's typed GO.
- Migration 337 (parcel_report_records) is applied at planned stop S1. After C2b the lane makes no close commit. The orchestrator builds and rehearses the 337 dev job, the operator types the GO, and the orchestrator writes the closed job log into the lane folder and releases the lane.
- The value change of house_details_entry_enabled is a later migration, claimed at C3.

Queue: the orchestrator writes row MF-144, naming migration 348, before launch. The lane does not edit the queue.

Files: backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json, docs/reports/panels/MF-144.json, docs/reports/red-evidence/MF-144/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-v2.rulings.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/report-page-capture.ts, scripts/seeds/logic_variables.json, scripts/generate-logic-variable-groups.mjs, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, migrations/348_house_details_lot_ratio.sql, src/lib/surfaces/report/core.ts, src/lib/surfaces/maxbld-web.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/tracked.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/house-details-entry.ts, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useHouseDetails.ts, mobile/src/lib/apiClient.ts, mobile/src/lib/errors.ts, mobile/src/lib/schemas.ts, mobile/src/generated/surfaces/report_house_details_entry.json, mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json, src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, src/tests/report-house-details-flags.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/parcels-house-details-route.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/property/house-details.property.test.ts, src/tests/migration-348-house-details-lot-ratio.infra.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/control-panel.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-pictures.property.test.ts, src/tests/maxbld-web-pages.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/report-record.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/report-compute-owner-input.logic.test.ts, src/tests/report-compute-phases.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/useHouseDetails.test.ts, mobile/__tests__/apiClient.test.ts, mobile/__tests__/schemas.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/report_house_details_entry/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Size: expected about 320,000 bytes (size ruling, RR-1238). The plan count is about 336,700 with C3, the switch split and the review additions. The stop bound is 494,000 bytes. Goldens and exempt paths are not counted.

Order:
1. C0: records alone (prereg-MF-144-1 round 284, the panel record, the card).
2. C1: only the new red tests.
3. C2: the work, the switch split, the page lines, the F02 mobile platform and the R+24 removal with its re-pins, with the register row FE-74, its test and its red evidence in one commit (RR-1235).
4. C2b: the 29 step reports after migration 348.
5. Planned stop S1: the migration 337 dev job, before any close commit.
6. The close.
7. The later planned stop, released by the orchestrator and the operator when five conditions are recorded with evidence:
 - the admin revert is built and folded, reverting the three rows together (task-213);
 - migrations 337, 347 and 348 are applied on dev by the operator's typed GO;
 - this page is built, and its F02 strings have been re-read against the mock;
 - the task-276 states are settled;
 - the footprint-against-lot limit is built (RR-1241).
8. C3: the turn-on migration, its number claimed then, with the seed max bound of house_details_entry_enabled raised from 0 to 1 in the same commit.
9. C3b: the 29 step reports again.

## Acceptance criteria
- #1 The page flags house_details_open and house_details_entered are declared in the page table and set by the server from the lot's active parcel_owner_inputs rows and the entry switch: open only when the switch is on and none of the three keys is stored, entered whenever all three are stored whatever the switch says, both false for any partial set, which is logged; the function is pinned over sixteen rows with a planted twin.
- #2 While the switch is off and nothing is stored both flags are false and the report is exactly as task-554 leaves it, with no prompt and no form.
- #3 With the switch on and nothing stored the six renovation options and their Sponsored slot are not listed, and the report shows Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" with the button "Add details".
- #4 After an entry the form is gone and the six renovation options show with their stored figures; nothing is blurred in either state (RR-1218, RR-1222 item 5).
- #5 The form has three fields only, the footprint in square feet, the storeys on a stepper in half steps and the basement as None, Unfinished or Finished, and asks no lawfully-existing question (RR-1222 item 4).
- #6 No limit, step or conversion lives in the client: the server sends the allowed storeys as an ordered list with server-formatted labels and the start index, the phone holds only the selected index with the ends disabled by index, the server sends the footprint minimum as a value, the phone carries no literal 100, 0.5 or 10 and no multiple-of-10 refusal, and the footprint is sent in square feet for the server to convert (fe.05; the tunables-are-data rule).
- #7 The form is drawn on the phone only, with existing controls of the shared renderer and no new component; every control is at least 44 px high and 44 px wide and labelled, Fewer storeys and More storeys carry those accessibility labels, the choices carry their selected state, a repeat tap on the selected basement changes nothing, and the storeys label and the error line are polite live regions.
- #8 A refused or failed submit shows the page's own line for that answer, never the server's text: the footprint and basement refusals, the wild-mistake refusal (That footprint looks too large for this lot., pending the operator), already entered, signed out, the entry off, offline, too many attempts (Too many attempts. Try again later., the orchestrator's reading of RR-1259 item 2) and a server failure; the typed values are kept in screen state, nothing is written locally, Add details is busy while a request runs so two taps send one POST, the form never re-posts after a 409 or a 429, a 200 or a 409 re-reads the page through the logged lookup invalidation, and success and failure use the shared haptics.
- #9 The picture set of Back/Up, Gut Job and the two basement options reads the entered storeys rounded up (RR-1039) once details are stored, and Expand Envelope reads one storey more (RR-1035), every picture within the declared storey sets 2 to 4 and pinned for all five options at every half step from 0.5 to 4, with 3.5 and 4 showing the 4-storey Expand Envelope pending the operator; Addition Back keeps its fitted storeys.
- #10 Phone totality: every part of the house_details section is placed or marked in the closed and open trees; the new phone golden state page_house_details_open exists in the props goldens and PAGE_STATES stays at ten; phone parity passes, and the web, admin and PDF goldens move only by their fingerprints.
- #11 The R+24 owed entry closes, and task-556 leaves PINNED_OWNERS, PINNED o7 moves from 4 to 3 and the owed count from 39 to 38, all in the work commit, each re-pin with its prior value and any changed title in a dated comment.
- #12 The landing sample keeps its six renovation options, because its flags fill reads entered.
- #13 Every writer's --check passes in the plan's order: seed-report-v2, report-schema, report-capture, report-page-capture, the phone golden with its props written, the descriptor emit, the F02 goldens by buildGoldens, emit-mobile-surfaces, tracked-golden-capture, the logic-variable docs and groups, report-fields, generate-surface-registry, src-sql-ledger, consumer-registry, rule-lists page, the surface handbook generator and the system map.
- #14 Spec records: a new Spec 135 row records the two flags, the section, the entered storeys for pictures and the wild-mistake refusal; Spec 126 gains its dated notes, including one for the report-data switch and one for the offline exception; Spec 99, Spec 100 and Spec 90 gain their dated notes; Spec 136 and the rule map are regenerated.
- #15 After C3 the operator looks on dev at the house question and the form at 360, 375 and the tablet, and at the six options after an entry, with a result line; before launch the layout is checked on the page_house_details_open golden at the same widths.
- #16 The owed rows of PLAN-556-v5 section 9 are each on an existing card before close (RR-1018); the ad_reno note, for which no open card exists, is written on this card as a recorded close condition by the plan grounder's ruling.
- #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-144, the prereg and the panel record; the plan review and the output review run as for any regular card.
- #18 The route refuses a footprint more than 3 times the lot's effective area (verified, then user, then City; ratio ruled by RR-1259 item 1), with its own code FOOTPRINT_EXCEEDS_LOT, status 400, no details and the mock sentence; there is no check when no lot area is known or when the effective area is below the pinned implausible minimum; the check runs inside the transaction after the 404 and 409 and after the field guard, so a field refusal outranks it; the refusal counts against the daily tries; the ratio is the registered setting house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, in the MaxBLD Report group; the boundary is pinned with the code's pinned factor (9687 sq ft is 899.95 m2 and is accepted, 9688 sq ft is 900.05 m2 and is refused on a 300 m2 lot) and a planted twin.
- #19 Migration 348 inserts the ratio setting and rewrites the descriptions of house_details_footprint_min_sqft and house_details_footprint_max_sqft to match the seed, in one transaction with a commented DOWN, written and not applied, with its own test, and does not touch house_details_entry_enabled; the migration 347 test pins the old texts as frozen literals and its bounds line moves to 999; the 29 step reports are refreshed in their own commit.
- #20 The footprint bounds no longer meet: the seed maximum bound of house_details_footprint_min_sqft is 999, below the minimum bound 1000 of house_details_footprint_max_sqft, pinned by a test.
- #21 The web report draws nothing for the house_details section and lists no renovation option while nothing is stored; a web test renders the page with house_details_open true and false, finds no form control and the same page both ways, and no web report file changes.
- #22 The report's data read has its own switch, MAXBLD_REPORT_DATA_LIVE, true in src/lib/surfaces/maxbld-web.ts, read by the report read, the compute and Tracked Lots; MAXBLD_WEB_LIVE stays false and still gates the web search page and the public web report page (RR-0438), with its pin kept and a new pin for the data switch; the host-policy file and test are untouched; the off state is pinned by the tests that mock the new constant false; the report-compute header and a Spec 100 note record RR-1259 item 3 as lifting FE-39 and the task-325 ruling for the phone, pending the operator.
- #23 After C2b the lane stops at planned stop S1 and makes no close commit until the orchestrator has built and rehearsed the migration 337 dev job, the operator has typed the GO, and the closed job log is in the lane folder, because with the data switch on a missing parcel_report_records table makes every phone lot lookup answer 500; the form's own tests plant nothing for the read.
- #24 C3 is the later planned stop on this card, released by the orchestrator and the operator only when five conditions are recorded with evidence: the admin revert is built and folded, reverting the three rows together (task-213); migrations 337, 347 and 348 are applied on dev by the operator's typed GO; this page is built and its F02 strings are re-read against the mock; the task-276 states are settled; and the footprint-against-lot limit is built. Then one later migration sets house_details_entry_enabled to 1, and the seed maximum bound rises from 0 to 1 in the same commit with its two pins re-pinned.
- #25 The F02 report_house_details_entry surface gains the mobile platform and a rate_limited state (if surface-validate refuses the state at C1, the 429 line stays a page part only, plan 3.7 c), with its content line, census entry, re-emitted descriptor, web and mobile goldens and emitted mobile files; the admin-media, surface-conformance and surface-validate counts are re-pinned from the C1 measure with their prior values.
- #26 The plan carries the checklist A to F of the pre-plan checklist, every item, with the plan section that meets each and a result line for each (RR-1242).

## Implementation Plan
PLAN-556-v5 (phone only) · task-556 · McFrontend · lane mchousepage556 · board wf2/board at 681a58535 (the v4 records on the card); code read at 681a58535

0. HEAD, ORDER, IDS

This card builds two things on the phone report only:
- The house details form at the top of the renovation group, and the six renovation options locked until the details are entered. RR-1244, RR-1245, RR-1246 and RR-1255 cut the web build.
- The report's data read turned on for the phone (RR-1259 item 3), by splitting the live switch. The new constant MAXBLD_REPORT_DATA_LIVE (true) gates the four report-data reads. MAXBLD_WEB_LIVE stays false and keeps the web search page and the public web report page off (RR-0438). Section 1 records how RR-1259 item 3 is read against FE-39. That reading is pending the operator.

Design source: mock report-phone-v28.html. v29 does not change the form.

What the lane does, in order:
- C0: records.
- C1: tests red, including the split's and the new pins' red proofs.
- C2: the work. It includes the split, the page lines, the F02 mobile platform, the R+24 removal with its re-pins, and the register row FE-74 with its test and red evidence.
- C2b: the 29 step reports after migration 348.
- After C2b the lane stops at planned stop S1, in the form task-555 used for its dev apply, and makes no close commit. At S1:
- the orchestrator builds and rehearses the migration 337 dev job;
- the operator types the GO;
- the orchestrator writes the closed 337 job.log (applied) into the lane folder and releases the lane.
- The lane runs its close only after that. A held close holds the fold. No code guard is added.

Why S1 sits before the close:
- With the data switch on and no parcel_report_records table, every phone lot lookup answers 500 (3.3).
- The fold tool folds a closed lane by itself, and no tool reads a dev job.log.

C3, the house-details entry turned on, follows as the later planned stop on this card (RR-1221). It is released by the orchestrator and the operator when five conditions are recorded (section 8), in the same DB job form. C3b follows it.

Migrations:
- 348 is this card's. It inserts the ratio setting and rewrites two setting descriptions. A migration is needed because the seed loader inserts only and the ratio is read while the switch is on.
- A second migration, claimed at C3, sets house_details_entry_enabled to 1.
- Each migration brings its own refresh of the 29 step reports (C2b, C3b).
- 337 is not this card's migration. It is applied at S1 by its own DB job.

Order: C0, C1, C2, C2b, S1, close; then the later planned stop, C3, C3b.

Ids:
- MF-144, FE-74 and round-284 are claimed for lane mchousepage556.
- mig-348 is claimed (~/Buildo-scratch/ids/mig-348/owner, lane mchousepage556). Its task line still reads "lot ratio and switch" and should be re-worded to "lot ratio and descriptions".
- The C3 migration number is claimed at C3.
- Card B holds FE-75, MF-145 and round-286. round-285 is task-555's.

1. RULES QUOTED

Only RULED ids are cited. Each status cell was re-read at head: it begins RULED and carries no "OWED:" or "OWED ->". The parser is scripts/analysis/mcbylaws/cite-parse.mjs.

- Ruling: RR-1255 "Let's stick with the phone report."
- Ruling: RR-1241 "the user detail is always correct - unless they make a wild mistake"
- Ruling: RR-1035 "3 Stories: Expand the Envelope should 4 stories not 3"
- Ruling: RR-1259 "1 yes 2 password - whatever is standard 3. it should always be on - we have no users"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html "const RENO_M = (N) => N + 1;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html "err = !(fp >= 100) ? L('report.enter_footprint_square_feet')"

Each marked quote was checked by the checker's quoteErrors, which returned [] (on the v4 text, unchanged here).

Other rulings, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-1244 (:6773), RR-1245 (:6778), RR-1246 (:6785): phone only. No web form, no web form tests, no host row.
- RR-1228 (:6664): the house details are required before any renovation option shows.
- RR-1227 (:6656): the landing sample reflects the actual report.
- RR-1254 (:6829): the Renovate chip shows 6 with a lock. This is Card B's.
- RR-1240 (:6751) and RR-1241 (:6756): the server refuses only a wild mistake.
- RR-1039 (:5535): 1.5 storeys picks the 2-storey version, 2.5 picks the 3-storey version, and 4 or more picks the 3-storey version for now (the operator's words, 4 or more - pick 3 for now; a ruling on the renovation loader's versions, not on the report pictures).
- RR-1259 (:6854):
- Item 1 rules the ratio 3.
- Item 2 rules "whatever is standard, as for a password". The wording "Too many attempts. Try again later." is the orchestrator's reading, shown to the operator.
- Item 3 rules "it should always be on". The route grounder's ruling of 2026-12-21 scopes it as the switch split.
- RR-0438 (:2254): the public web report page is wired later, at launch.
- RR-1242 (:6761): the checklist stages go in the plan.
- RR-1220 (:6615), RR-1221 (:6620), RR-1238 (:6741): nothing cut, no split.
- RR-1235 (:6718): the register row, its test and its red evidence go in one commit, whose message names the rule in words.

Engine numbers before MB-38 (pending that item):
- FE-39 (Spec 135:61) keeps engine values out of customer view before MB-38. They show only in the admin preview and a tester-only preview.
- The task-325 ruling 2 (MORNING-DECISIONS:1063) keeps the LOAD.1 numbers inside the tester and admin gate until the MB-38 shadow passes.
- The open conflict C5 (:1333) and decision D-1 (report-compute.ts:10-12, "not ruled") record the same.
- RR-1259 item 3 is later and explicit. This plan reads it as lifting FE-39, the task-325 ruling 2 and D-1 for the phone report, with counted metering as built. That reading is pending the operator.
- If he says no, MAXBLD_REPORT_DATA_LIVE is committed false, the phone report waits, and S1 is not needed.

Mock lines (v28):
- :6206-6211, the form: "Add house details to unlock"; Footprint with placeholder 1,020, aria "Footprint in square feet", unit sq ft; Storeys with the buttons Fewer storeys and More storeys; Basement None, Unfinished, Finished; a polite error line; "Add details".
- :6783, the stepper.
- :5929, start 2.
- :6043, "Existing house".
- :6235 and :6731, "Add house details to calculate".
- :6717, the question comes first.

Spec 135 rules, all RULED at head:
- FE-05: no maths in the UI.
- FE-07: the same declaration everywhere.
- FE-15: proof canaries.
- FE-18: the binding rule.
- FE-19: user inputs shared.
- FE-20: the conflict rule.
- FE-32: contract binding.
- FE-34: one page contract.
- FE-54: a visible state for every failure.
- FE-71: the six renovation sections.
- FE-73: the house details input.

FE-39 is cited above for the reading only; it is not in the prereg list.

OWED rules, named in words only and kept out of the prereg list: the units rule, the client-is-glass rule, the libraries rule, the tunables-are-data rule and the accessibility rule.

2. SCOPE

In:
- The page table: one kind, one section, its parts and two flags.
- The response key house.
- The read-time flags and the house value.
- The house read on the customer paths.
- The house key in the lookup view.
- On the phone: the section, the actions, the device state, the POST hook and the refusal mapping.
- The wild-mistake refusal, its setting and its page line.
- Migration 348 and its 29 step reports.
- The pictures storeys read.
- The too-many-attempts line: the page text and the F02 content state.
- The report-data switch split, with the report-compute.ts header and the Spec 100 note.
- The mobile platform on the F02 report_house_details_entry census entry, as a FORM profile with contract_ref, rollback and state.fields carrying the Spec 99 row as data. Its mobile goldens, the two emitted mobile files and the surface-count re-pins come with it, measured by surface-validate --check at C1 (FE-07; RR-1255 cuts only the web form).
- The dated notes in Spec 99 and Spec 90.
- Goldens, pins, generated outputs and records.
- Stop S1.
- C3 as the later planned stop.

Out:
- The web form, the web island submit, the web form tests and the host-policy row. The phone calls buildo.app (apiClient.ts:14).
- A web page state.
- The Renovate chip.
- Any ad producer.
- The renovation loader (task-537).
- R+25, the lawfully-existing question.
- Turning MAXBLD_WEB_LIVE on (RR-0438).
- Applying migration 337. That is its own DB job at S1.

3. WHAT IS BUILT

3.1 Page table

Files: scripts/surfaces/_schema/report-page.json and report-page.schema.json.
- Flags: add house_details_open and house_details_entered (103 to 105).
- Kind enum: add house_details (12 to 13), with a role list in kinds; core.ts:709 refuses a kind without one.
- New section: id house_details, kind house_details, when house_details_open, placed before o7.
- Parts, all in the mock's words:
- Existing house; the prompt; the form heading;
- the footprint label, unit, placeholder and input label;
- the storeys label;
- Fewer storeys and More storeys, the accessibility labels of the two buttons;
- the basement label and its three choices;
- Add details;
- the two error lines and the failure lines (3.7), including the footprint-too-large line.
- report-v2-seed/page-text.json gains the new strings. "Footprint", "Storeys" and "Basement" are reused from report-presentation.json `page`.
- The footprint input is a numeric-keypad TextInput. The mock's step of 10 is the web spinner step of a novalidate form and refuses no value. So the phone carries no step literal and no multiple-of-10 refusal (RR-1241: only a wild mistake is refused). This is pending the planner's confirmation with the operator at C1.
- The owed entry R+24 is removed (39 to 38). It moves in C2 with its re-pins.
- ad_reno is untouched, since no producer sends an ad slot value. Its absence is pinned on the new state.

3.2 Flags at read time (src/lib/report-projection/project.ts; outside the no-maths DIRS, lock :28)

houseDetailsPageFlags(owner, enabled):
- open: the switch is on and none of footprint_m2, storeys and basement is stored. A thrown settings read sets open false only.
- entered: all three are stored, whatever the entry switch says.
- Any other case: both false.

So with the entry switch off and all three stored, the six options show (RR-1228).

A partial set cannot be reached. The route writes the three rows in one INSERT, and the task-213 revert takes the three rows together. If one is found anyway, it reads both flags false, is logged once with logWarn('report-house-details', 'partial house set', { parcel_id }), and has no screen by design. The six options stay hidden (project.ts:632).

ProjectInput gains an optional field house: { enabled, owner, storeys_max, footprint_min_sqft }. When it is absent, both flags are false and no house key is sent.

The response key house (PAGE_RESPONSE_KEYS, core.ts:449; 11 to 12):
- It is sent only while the form is open.
- Its shape is closed: { storeys: [{ value, label }], start: index, footprint_min_sqft }. core refuses a stray key.
- This follows the precedent of sides and concepts.

3.3 The report-data switch split, and its callers

Today one constant gates six sites: MAXBLD_WEB_LIVE = false (src/lib/surfaces/maxbld-web.ts:22). Found by git grep over src, mobile and scripts; mobile has none.
- The phone report read: report-record.ts:148 (readOrComputeLot), report-page.ts:62 (readCustomerRecord), report-compute.ts:107 (computeLot).
- Tracked Lots: tracked.ts:213, :216, :227 and :257.
- The web search page: SearchPageClient.tsx:17.
- The public web report page: (maxbld)/parcel-tool/[parcelId]/page.tsx:18.

Flipping the one constant would start web lookups that charge a report, and would make the web page throw its MF-44 error (page.tsx:18-20).

The split:
- maxbld-web.ts gains `export const MAXBLD_REPORT_DATA_LIVE: boolean = true;`. It is typed boolean, like its sibling, so the guarded branches stay reachable. Its comment cites RR-1259 item 3 and the route grounder's ruling. A dated line on MAXBLD_WEB_LIVE's comment says the report data now has its own switch.
- These lines move to the new constant (each import and guard): report-record.ts:32 and :148; report-page.ts:28 and :62, plus the header comment at :10; report-compute.ts:37 and :107; tracked.ts:52, :213, :216, :227 and :257.
- MAXBLD_WEB_LIVE stays false and is read only by SearchPageClient.tsx and page.tsx.

The report-compute.ts header (:10-13) is rewritten (pending the FE-39 reading in section 1):
- New text: "the gate is the report-data switch alone, the first statement of the entry; RR-1259 item 3 (2026-12-21) is read as settling decision D-1 for the phone; no session gate and no admin condition".
- It names no constant. The test at customer-report-compute.logic.test.ts:155-156 refuses the token MAXBLD_ outside the import and the guard. It also refuses the words sessionGate, isProfileAdmin, is_admin, getCurrentUserContext and tester, case-insensitive.
- The header keeps its prior text in a dated note.
- Spec 100 gains a dated note after the LOAD.1 notes (:128, :130) recording the same reading.

Not touched:
- src/lib/auth/host-policy.ts. Its :136 is a comment and still true.
- src/tests/host-policy.logic.test.ts:392. It reads MAXBLD_WEB_LIVE, which stays false.
- The census and descriptor texts that read "MAXBLD_WEB_LIVE (web target only)": census/mobile-product.json:7878, contracts.json:23363, F01 mobile_parcel_search.descriptor.json:231 and F02 contract_parcels_entitlement.descriptor.json:362.
- src/tests/spec-notes-1b.logic.test.ts:98. It needs the existing Spec 126 §11a.7 note to name MAXBLD_WEB_LIVE; that note is kept.

What the phone gets with the data switch on:
- Lookup by parcel id: readOrComputeLot, then readCustomerRecord, then readStoredRecord. That runs RECORD_SQL on parcel_report_records (read-stored.ts:84-86), which has no to_regclass guard. The one guard, at :78, is for parcel_maxbld_scenarios.
- If 337 is absent, the query throws. readCustomerRecord lets it propagate (report-page.ts:55-58), and the lookup route's catch answers 500 (lookup/route.ts:180-181).
- The q search (findOnly) and a held semi lot skip the read.
- No fallback exists and none is invented. 337 is applied at S1, before the close.
- With 337 applied: a stored hit gives the page. A miss computes and gives the page, or page null for a lot with no Layer 2 stamp.
- Writes log and return 'failed'; they never throw (report-record.ts:189-205).
- A page that reads null after a 200 shows the host's existing no-report state. The entry stays stored, and the admin revert (task-213) is the way back.
- Tracked Lots shows stored sizes, and a track stores a record. Each lot's read failure is caught (tracked.ts:224-230).
- The lot-size and house-details routes call ensureLotRecord after an entry, and it never throws.

Migrations held on dev (MF143-347 dev job.log:29): 279, 288, 291 and 337. The report paths read none of 279, 288 or 291: grep finds their keys only in scripts/lib/compute/classify-permit-phase.js. 342, 322 and 305 are applied.

The house read:
- read-stored.ts readStoredRecord (:338) gains opts.house. Only report-page.ts:66 passes it; tracked.ts:202 passes none.
- When house is true it calls readHouseDetailsSettings once. A throw is logged with logError(tag, err, context) and read as closed (no form).
- report-compute.ts computeLot (:162) does the same.
- readStoredPage (admin, :308) passes none, so the admin key pin at admin-report-preview-live.logic.test.ts:553 holds.
- lookup-flow.ts copies house into the view beside concepts and sides (:179-183).
- lookup/types.ts:211 gains house.
- mobile/src/lib/schemas.ts:435 gains house, optional and plain. A house that fails to parse is dropped (no form) and the lookup is kept, as ReportSidesSchema drops a bad side at :431-434 and in the plain rule at :366-370.
- A build older than this card throws on the new section kind (ReportBinding.tsx:786). That is accepted: there are no users (RR-1259).
- A POST moves the owner input stamp (read-stored.ts:89-97). The record goes stale and the next lookup recomputes.

Tests:
- With the data switch true in committed code, the form's own tests plant nothing for the read.
- The off state is pinned by the tests that mock MAXBLD_REPORT_DATA_LIVE false through a getter (TC10).

3.4 The wild-mistake check (RR-1241; ratio ruled by RR-1259 item 1)

The check refuses when the stored footprint_m2 exceeds 3 × the effective lot area.
- The stored value is toFootprintM2: round2 of square feet / 10.7639, the pinned parcels_sqm_to_sqft (house-details-entry.ts:105).
- The effective lot area is effectiveLotSize: verified, then user, then City (lot-size-entry.ts:234).
- It is read by readLotSizeRead (:213) on the transaction client.
- No lot area: no check.
- No check either when the effective lot area is below maxbld_report_lot_size_implausible_min_sqm (50, pinned min = max, logic_variables.json:8200). It is read by the same pinned reader as LOT_SIZE_PLAUSIBLE_M2 (project.ts:135). A lot the system already calls implausible must not make a true entry look wild.

The order follows the route header (route.ts:4-9):
1. session 401;
2. switch 403 ENTRY_OFF;
3. entitlement 403;
4. body: INVALID_JSON, the generic VALIDATION_FAILED, then the field guard;
5. the rate limit;
6. in the one transaction: 404, 409, the ratio check, then the INSERT.

So FOOTPRINT_NOT_ALLOWED outranks FOOTPRINT_EXCEEDS_LOT. A wild refusal comes after the rate limit and so uses one of the day's tries.

The setting: house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, group MaxBLD Report. It joins the MaxBLD Report list of the GROUP_ORDER in scripts/generate-logic-variable-groups.mjs (:1320). Without that, the generator throws (:1414).

The refusal:
- code FOOTPRINT_EXCEEDS_LOT, status 400, message the mock sentence, no details.
- No details because the field refusal FOOTPRINT_NOT_ALLOWED already carries the settings max_sqft under that name (house-details-entry.ts:128). A lot-derived value would collide with it and would reveal the lot area.

The key joins:
- HOUSE_DETAILS_SETTING_KEYS (5 to 6) and the contract settings;
- the route OUTCOME map at route.ts:33;
- the census contracts entry and the contract descriptor;
- the 127 pages.
A missing ratio row fails closed (500), as a missing limit key does.

Bounds and descriptions:
- house_details_footprint_min_sqft's seed max bound narrows from 1000 to 999, and its description says "Bounds 1 to 999".
- house_details_footprint_max_sqft's description ("No check against the City lot area is made …") is rewritten to name the ratio check.
- Migration 348 updates both descriptions, guarded with IS DISTINCT FROM.
- The 347 test is amended (TC4). Migration 347 itself is not edited.

3.5 Stepper: the server lists, the phone indexes

The projection builds house.storeys from the contract's storeys_step (0.5) and the live storeys_max (4).
- Each label is the server's own number formatting of the value (0.5, 1, 1.5 … 4). It needs no content key.
- house.start is the index of 2, or else the last index; storeys_max may be 1.
- storeys_start joins the contract.

The phone holds only an index:
- Fewer storeys and More storeys move to the previous or next item.
- The ends disable by comparison with 0 and the last index.
- The POST sends the item's value.

No literal 0.5, 4, 10 or 100 is on the phone. The no-maths lock scans ReportBinding.tsx, ReportPageHost.tsx and SurfaceRenderer.tsx (bindings.json modules; allowed 0 and 1, lock :39).

3.6 The phone renderer
- ReportBinding.tsx gets case 'house_details' before the default at :786, with every part placed (:181).
- Touch targets:
- Button min-h-[48px] min-w-[44px];
- Input min-h-[44px];
- Fewer storeys, More storeys and the three basement choices min-h-[44px] min-w-[44px].
- Labels come from the mock. The choices carry accessibilityState selected. The storeys label and the error line are polite live regions.
- SurfaceRenderer.tsx gets five ReportActions (type :75-96), with cases in the closed switch: house_footprint, house_fewer, house_more, house_basement { value } and house_submit.
- house_basement with the value already selected bails with no state change.
- Only ReportPageHost builds ReportActions (grep).
- ReportPageHost.tsx holds the device state: typed text, index, basement, busy and the failure kind. The typed values live in ReportPageHost state only, never in MMKV or a store.
- Add details is disabled and shows the busy state while the request is in flight, so two taps send one POST.

3.7 Phone POST and failures

New file mobile/src/hooks/useHouseDetails.ts:
- useMutation with retry 0 and networkMode 'always' (the buildAnswerParcelLookupOptions form, useParcelLookup.ts:328), using fetchWithAuth POST /api/parcels/house-details.
- On 200 and on 409, it calls logQueryInvalidate with parcel-lookup, then invalidates ['parcel-lookup', parcelId] (useParcelLookup.ts:118; the useTrackedLots.ts:114 form).
- The 409 invalidate is a read, not a re-post. The 400, 401, 403, 404, 429 and offline cases invalidate nothing.
- It never re-posts after a 409 or a 429.
- Commas and spaces are removed from the typed text before Number() runs on it; that happens here only. The minimum check compares with house.footprint_min_sqft.
- On 200 it calls successNotification, and on each refusal or failure line errorNotification, both from mobile/src/lib/haptics.ts (no raw expo-haptics call).
- mobile/src/hooks is outside the chk3 globs.

Offline (pending that item): the submit sends nothing and shows the offline line. This is a dated exception to the Spec 90 §7 offline mutation queue, in the Spec 90 and Spec 126 records. Reason: a queued entry could land after the user left and spend one of the day's tries. If the operator says no, the submit joins the offline mutation cache and the offline line is dropped.

Errors:
- A 429 is the existing RateLimitError (apiClient.ts:42-44).
- Offline is NetworkError (errors.ts:68).
- apiClient.ts keeps 403 ENTRY_OFF as its own ApiError subclass, EntryOffError, in the SEARCHFIX.4 form (:66-71). Today any other 403 becomes a plain ApiError (:73).
- For 400, 403 ENTRY_OFF, 404 and 409, a new HouseDetailsRefusalError(status, code) is parsed for the route's codes: INVALID_JSON, VALIDATION_FAILED, FOOTPRINT_NOT_ALLOWED, BASEMENT_REQUIRED, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND (route.ts:33-38, :74, error-mapping.ts:51), plus FOOTPRINT_EXCEEDS_LOT.
- Server text is never shown.

Lines:
- FOOTPRINT_NOT_ALLOWED: "Enter the footprint in square feet."
- BASEMENT_REQUIRED: "Choose the basement."
- Footprint too large, FOOTPRINT_EXCEEDS_LOT: "That footprint looks too large for this lot." This is the orchestrator's wording shown to the operator, built pending his word. If he says no, the part holds the mock sentence.
- 409: state.hit.
- 401 alone: "Sign in again to add the house details."
- Offline: "You are offline. Add the house details when the connection returns."
- INVALID_JSON, VALIDATION_FAILED, STOREYS_NOT_ALLOWED, 403 ENTRY_OFF, every other 403, 404 and 500: the error line.
- 429: "Too many attempts. Try again later." (the orchestrator's reading of RR-1259 item 2).

What the too-many-attempts line adds, traced:
- (a) page-text.json gains it as a page part.
- (b) report_house_details_entry.content.json gains report_house_details_entry.state.rate_limited. A content key no state uses is an orphan (screen-checks.mjs:404).
- (c) rate_limited is a value of the global state enum (surface.schema.json:2047), and the FORM profile (:4012-4075) restricts no state name. So the F02 census entry in census/web-product.json gains the state { name: rate_limited, golden: rate_limited } and an errors class 429. surface-validate measures the new counts at C1. If it still refuses, the 429 line stays a page part only, and steps (d) to (g) drop with their pins.
- (d) The descriptor is re-emitted from census by generate-surface-registry.mjs --emit-descriptors (main :1596).
- (e) A new web golden, rate_limited.web.json, is written by buildGoldens.
- (f) Pins move: admin-media.golden.test.ts:45 goes 99 to 100; surface-conformance.logic.test.ts:346 and surface-validate.logic.test.ts:115 go 154 to 155 goldens and 734 to 735 strings, before the mobile platform's own moves.
- (g) The 127 pages are regenerated.

The mobile platform on F02 (FE-07):
- The census entry declares the mobile platform.
- buildGoldens writes its *.mobile.json goldens.
- emit-mobile-surfaces --write writes mobile/src/generated/surfaces/report_house_details_entry.json and mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json.
- The phone form renders the report page-table parts. A TC11 pin holds each page part equal to its F02 content line.
- The footprint-too-large line is a page part only and adds no content key.

mobile/src/lib/schemas.ts gains the 200 schema.

3.8 Pictures (src/lib/report-projection/pictures.ts; caller project.ts:858)

Today o9 to o13 carry no side.storeys binding, and pictureFactsOf reads storeys through wholeOrNull (:51, :67), which drops every non-whole value. For these bindings pictureFactsOf stops using wholeOrNull:
- When details are entered, o9, o11, o12 and o13 read the entered storeys rounded up to the next whole storey (RR-1039).
- o10, Expand Envelope, reads that number plus 1 (RR-1035).
- Both are clamped to the declared storey sets [2, 3, 4] (report-images.json :29; clampStoreys :36-43).
- o7 keeps reno_back_storeys.

Picture storeys by entered storeys:

| entered | o9, o11, o12, o13 | o10 Expand Envelope |
|---|---|---|
| 0.5 | 2 | 2 |
| 1 | 2 | 2 |
| 1.5 | 2 | 3 |
| 2 | 2 | 3 |
| 2.5 | 3 | 4 |
| 3 | 3 | 4 |
| 3.5 | 3 | 4 |
| 4 | 3 | 4 |

The rows 3.5 and 4 are pending the operator: the base pictures follow RR-1039 (4 or more picks the 3-storey version for now) and Expand Envelope shows 4 (RR-1035 on the 3-storey version), until a 5-storey picture exists. If he says the base pictures should be the 4-storey ones, only the base pictures at 3.5 and 4 change (4 instead of 3). The 0.5 row and the 3.5 reading are readings, not rulings.

3.9 Landing sample

The flags fill gains house_details_entered true and house_details_open false (47 to 49). The six options draw as today (RR-1227).

3.10 Web: unchanged, traced and pinned
- ReportPage.tsx has its switch at :719 and a default returning null at :844.
- While nothing is stored, the six options are hidden on the web too.
- The public web page stays off (page.tsx:18, MAXBLD_WEB_LIVE false).
- TC9 renders the web page with house_details_open true and false: no form control, and the same page both ways.

3.11 Goldens

PAGE_STATES stays at 10. MOBILE_PAGE_STATES (report-page-capture.ts:184) and reportScreens.golden.test.ts:28 gain page_house_details_open (7 to 8).

3.12 C3, the entry turned on (the later planned stop)
- One later migration sets house_details_entry_enabled to 1, guarded with IS DISTINCT FROM. In the same commit, the seed max bound goes from 0 to 1.
- The switch reads on only at value 1 inside the seed bounds (house-details-entry.ts:78).
- In that commit the pin at parcels-house-details-route.infra.test.ts:135 and the 347 test line 50 entry become default 0, bounds 0 to 1, hidden. The :141 twin stays.
- Before C3, the ten content keys of report_house_details_entry.content.json and the five API messages are re-read against mock v28, with one result line each.
- 347's comment (:4) promises a seed max raise under conditions. It now takes a migration too, and the Spec 126 note records that.
- Operator question: does "always on" also mean the entry turns on as soon as conditions 1 to 5 hold? If yes, the release needs no further word from him beyond the typed GO for the C3 dev job. C3 stays a planned stop either way.

4. PER-FILE CHANGES

4.1 Hand-edited files

Page table and data:
- scripts/surfaces/_schema/report-page.json
- scripts/surfaces/_schema/report-page.schema.json
- scripts/surfaces/_schema/report-v2-seed/page-text.json
- scripts/surfaces/_schema/house-details-entry-contract.json
- scripts/seeds/logic_variables.json
- scripts/generate-logic-variable-groups.mjs (the ratio key joins the MaxBLD Report list)
- migrations/348_house_details_lot_ratio.sql

Server code:
- src/lib/surfaces/report/core.ts
- src/lib/surfaces/maxbld-web.ts
- src/lib/report-projection/project.ts
- src/lib/report-projection/pictures.ts
- src/lib/report-projection/read-stored.ts
- src/lib/parcels/report-page.ts
- src/lib/parcels/report-compute.ts (the guard and the header)
- src/lib/parcels/report-record.ts
- src/lib/parcels/tracked.ts
- src/lib/parcels/lookup-flow.ts
- src/app/api/parcels/lookup/types.ts
- src/lib/parcels/house-details-entry.ts
- src/app/api/parcels/house-details/route.ts
- src/app/api/parcels/house-details/types.ts

Phone code:
- mobile/src/components/surfaces/ReportBinding.tsx
- mobile/src/components/surfaces/SurfaceRenderer.tsx
- mobile/src/components/surfaces/ReportPageHost.tsx
- mobile/src/hooks/useHouseDetails.ts
- mobile/src/lib/apiClient.ts
- mobile/src/lib/errors.ts
- mobile/src/lib/schemas.ts

Capture and surface declarations:
- scripts/surfaces/report-page-capture.ts
- scripts/surfaces/_schema/census/contracts.json
- scripts/surfaces/_schema/census/web-product.json (the F02 rate_limited state and the mobile platform)
- scripts/surfaces/_schema/converted-surfaces.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json

Records:
- Spec 126 dated notes (§11a.9 at :903; §11a.7 for the split; the Spec 90 exception).
- Spec 135 row FE-74.
- Spec 55.
- Spec 100 dated note (the FE-39 reading).
- Spec 99 dated note: the house response key in the parcel-lookup query; the typed text, index, basement, busy and failure kind are component state of ReportPageHost.
- Spec 90 dated exception for the house submit (pending).

4.2 Regeneration order (flags, and every file written)
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write writes report-v2.decl.json, report-v2.rulings.json, report-v2-seed/catalogue-fields.json and report-presentation.json. Then --check.
2. node scripts/analysis/report-schema.mjs --write writes the four docs/reference/maxbld-report-v2 files. Then --check.
3. npx tsx scripts/surfaces/report-capture.ts writes src/tests/fixtures/surfaces/report/. Then --check.
4. npx tsx scripts/surfaces/report-page-capture.ts writes src/tests/fixtures/report-page/ and web_landing.sample.json. Then --check.
5. mobile/__tests__/reportScreens.golden.test.ts with REPORT_PROPS_WRITE=1 (:32) writes the 8 props page goldens. Then run it again without the variable.
6. node scripts/violations/generate-surface-registry.mjs --emit-descriptors writes the F02 contract and surface descriptors from census.
7. buildGoldens, through the one-line npx tsx caller (surface-goldens.ts:8-9), writes rate_limited.web.json and the F02 *.mobile.json goldens. It leaves the other goldens byte-equal.
8. node scripts/surfaces/emit-mobile-surfaces.mjs --write writes mobile/src/generated/surfaces/report_house_details_entry.json and mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json. Then --check.
9. node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check (check only).
10. node scripts/generate-logic-vars-docs.mjs writes docs/reference/logic-variables-registry.md. Then --check.
11. node scripts/generate-logic-variable-groups.mjs writes src/features/admin-controls/generated/logic-variable-groups.json. Then --check.
12. node scripts/analysis/report-fields.mjs --write writes the two field inventory files. Then --check.
13. node scripts/violations/generate-surface-registry.mjs writes 127-surface-registry.md and 127-surface-review-queue.md. Then --check.
14. node scripts/analysis/src-sql-ledger.mjs --write writes scripts/steps/_schema/src-sql-ledger.json. Then --check.
15. node scripts/analysis/gates/consumer-registry.mjs --write writes scripts/steps/_schema/consumer-registry.json.
16. node scripts/analysis/rule-lists.mjs page --write writes docs/reports/generated/rule-lists-by-kind.md only (rule-lists.mjs:1813). Then page --check.
17. node scripts/surfaces/generate-surface-handbook.mjs --write writes surface-rule-map.json and the Spec 136 handbook. Then --check.
18. npm run system-map writes docs/specs/00-architecture/00_system_map.md.

4.3 Step report refresh (C2b; C3b is the same)
- Each report runs alone: step-validate --step=<slug> --fast --write, with no --all and no database.
- Row 1 (migrations count) moves from 327 to 328, then from 328 to 329.
- Row 52, the PRECOMMIT-BUDGET row, moves on every regenerated report (task-555 triage item 3).
- The 29 paths are in section 13.

4.4 Must not move (traced)
- ReportPage.tsx and ReportPageToggles.tsx.
- host-policy.ts and its test.
- SearchPageClient.tsx and the web report page.
- PAGE_STATES 10 (report-gallery.logic.test.ts:112).
- migrations/347.
- S-072.
- user_lot_size_entry_enabled.
- The admin preview response keys.
- The census texts that name MAXBLD_WEB_LIVE.
- scripts/analysis/rule-lists.json: the new web and mobile goldens already match its exempt globs (:11).

4.5 Card traps
1. The seed loader inserts only, so a description or value change needs a migration (§3.4, §8).
2. The entry switch reads off outside its seed bounds (house-details-entry.ts:78), so the C3 value and its bound move together (§3.12).
3. The data switch on with 337 absent is a 500 on every phone lot lookup. Stop S1 sits before the close (§0, §8).
4. picker().done() throws on an unplaced part (ReportBinding.tsx:181) (§3.6).
5. The renderer's action switch is closed: five new cases, and only ReportPageHost builds ReportActions (§3.6).
6. The no-maths lock scans the binding modules, so the phone holds only an index. A TC6 source pin covers the hook (§3.5).
7. The props goldens are written with REPORT_PROPS_WRITE=1, then checked without it (§4.2 step 5).
8. Fingerprints: the landing covers report-page.json, and every report golden covers report-presentation.json (§4.2 steps 3 and 4).
9. An ad section takes no `when`. ad_reno's absence is pinned (§3.1).
10. A content key with no state is an orphan (screen-checks.mjs:404) (§3.7).
11. The getter mocks spread the original module, so every getter is renamed (§5 TC10).
12. A seed key with an admin.group missing from GROUP_ORDER throws in the groups generator (:1414) (§3.4).
13. The report-compute.ts header must avoid the tokens the compute test refuses (§3.3).
14. Guarded step names are never written whole.

5. TESTS FIRST, AND THE PIN TABLE

TC1. src/tests/report-house-details-flags.logic.test.ts (new): houseDetailsPageFlags over the switch {off, on} × {none, each single key, each pair, all three}, 16 rows.
- Off: open is false everywhere; entered is true on the three-key rows and false on every other row.
- On: none gives open; all three gives entered; a single key or a pair gives both false.
- Partial set: logged, both false.
- Twin: a planted "two of three opens" goes red.

TC2. src/tests/customer-report-read.logic.test.ts and src/tests/customer-report-compute.logic.test.ts:
- with house true, the switch on and nothing stored: open plus the house value;
- a settings throw: logError, both false, page served;
- tracked with no opts: false and false.
- src/tests/admin-report-preview-live.logic.test.ts: false and false, with the keys at :553.

TC3. src/tests/house-details-entry.logic.test.ts, src/tests/parcels-house-details-route.infra.test.ts and src/tests/parcel-routes.security.test.ts:
- A lot of 300 m² allows 3 × 300 = 900 m².
- 9688 sq ft = 900.05 m² (round2 of 9688 / 10.7639): refused, with code FOOTPRINT_EXCEEDS_LOT and no details.
- 9687 sq ft = 899.95 m²: accepted.
- No lot area: accepted.
- A 20 m² City lot accepts 1,020 sq ft, since it is below the implausible minimum.
- Verified outranks user, and user outranks an unverified City value.
- An out-of-range footprint on a small lot gives FOOTPRINT_NOT_ALLOWED, which outranks FOOTPRINT_EXCEEDS_LOT.
- A ratio refusal counts against the day: the sixth call gives 429. It runs on the transaction client.
- Forced deep failures: the lot-size read throws, and separately the INSERT throws. Each gives a sanitised 500 whose body lacks the thrown message.
- Twin: a planted ratio 2 (600 m²) accepts 6458 sq ft and refuses 6459.
- The parcel-routes.security.test.ts fixture (:84-91) gains a ratio row with value 3. A missing ratio row fails closed (500), pinned.
- src/tests/property/house-details.property.test.ts: an entry below the ratio is never refused.

TC4. Settings and migrations.
- src/tests/migration-348-house-details-lot-ratio.infra.test.ts (new):
- one INSERT of the ratio key with ON CONFLICT DO NOTHING, and the seed value and description;
- exactly two description UPDATEs, guarded and equal to the seed;
- no UPDATE of house_details_entry_enabled;
- one transaction, a commented DOWN, WRITTEN, NOT APPLIED;
- RED twins.
- src/tests/migration-347-house-details-settings.infra.test.ts: for the two keys, 347's text equals a frozen literal of the old seed text (git show 97694499c) and differs from the new seed. Line 50 becomes [100, 1, 999]. At C3 its [0, 0, 0] entry becomes [0, 0, 1].
- src/tests/control-panel.logic.test.ts:286 gains the key.
- The six keys equal the contract; 999 is below 1000.

TC5. mobile/__tests__/reportPage.behaviour.test.tsx, on page_house_details_open:
- every part is placed;
- the 44 and 48 height floors and the 44 width floor;
- Fewer storeys is disabled at index 0, and More storeys at the last index;
- the start shows 2;
- an empty footprint, or one below house.footprint_min_sqft, shows the sentence and sends no POST;
- 1025 posts as 1025, and 1,020 is read as 1020;
- a repeat tap on the selected basement choice changes nothing;
- the selected states.

TC6. mobile/__tests__/useHouseDetails.test.ts (new), mobile/__tests__/apiClient.test.ts and mobile/__tests__/schemas.test.ts:
- 200: logQueryInvalidate, then one invalidate, then successNotification.
- 409: logQueryInvalidate and one invalidate, with resubmit disabled.
- 429: no invalidate, resubmit disabled, and "Too many attempts. Try again later.".
- 400 FOOTPRINT_EXCEEDS_LOT shows "That footprint looks too large for this lot.".
- INVALID_JSON, VALIDATION_FAILED, 403 ENTRY_OFF, another 403, 404 and 500 each show the error line.
- 401 shows sign-in. NetworkError shows offline and sends nothing.
- errorNotification on each failure line.
- After a 400 and after a 429, the typed footprint text, storeys index and basement are unchanged, and nothing is written to MMKV or a store.
- A failed submit leaves the lookup cache untouched. A repeat 200 or 409 invalidates once and stacks no state.
- Two rapid taps send one POST.
- 1.5.2 is refused locally.
- house parses as optional and plain; a house that fails to parse is dropped and the lookup kept.
- A source pin: useHouseDetails.ts holds no numeric literal other than 0 and 1, and no 100, 0.5 or 10.

TC7. src/tests/surfaces/report-page.logic.test.ts and src/tests/surfaces/web-landing.logic.test.ts:
- R+24 gone (the C1 red proof);
- the section before o7;
- ad_reno absent;
- the landing flags;
- the eight stepper labels at storeys_max 4.

TC8. src/tests/report-pictures.logic.test.ts and src/tests/report-pictures.property.test.ts: all five options at every row of the 3.8 table.

TC9. src/tests/surfaces/report-page.ui.test.tsx: the web page with the flag both ways.

TC10. The split, red in C1 and green in C2.
- src/tests/maxbld-web-pages.logic.test.ts: :163 stays (MAXBLD_WEB_LIVE false); a new pin expects MAXBLD_REPORT_DATA_LIVE true.
- src/tests/customer-report-read.logic.test.ts: the getter at :32 is renamed; the :272 regex becomes `if (!MAXBLD_REPORT_DATA_LIVE) return null;`; the T1 title at :262 names the new constant.
- src/tests/customer-report-compute.logic.test.ts:
- getter :38;
- the :151 title is reworded to "the report-data switch alone";
- the :154 regex;
- the :156 token list becomes ['MAXBLD_REPORT_DATA_LIVE', 'MAXBLD_REPORT_DATA_LIVE'];
- :161;
- :155 stays and checks the new header.
- src/tests/report-record.infra.test.ts: getter :27; the :326 regex becomes `if (!MAXBLD_REPORT_DATA_LIVE) return NOTHING;`.
- Getter renames in src/tests/report-record.logic.test.ts:19, src/tests/parcels-tracked.infra.test.ts:49, src/tests/report-compute-owner-input.logic.test.ts:41 and src/tests/report-compute-phases.logic.test.ts:27.
- src/tests/parcels-lookup-page.logic.test.ts:
- the default mock at :35-38 returns NOTHING (the parcel-routes.security.test.ts:45 form);
- the titles and comments naming the web switch (:275, :313) are reworded;
- the asked-once assertion at :100 is kept.
- src/tests/parcel-routes.security.test.ts:
- the data switch is mocked false through a getter for the committed-state cases, and the :290 assertion is kept;
- the :290 title and the :106 comment are reworded.
- src/tests/db/user-tracked-lots.db.test.ts:160: the comment is reworded to "no record row: no size". The assertion holds only where migration 337 is applied on the test database, and the C1 red run records it.

TC11. The F02 states:
- the rate_limited state and the mobile platform pass surface-validate and surface-conformance;
- each page part equals its F02 content line;
- the pins below.

Pin table (file:line, prior to new, arithmetic or source). Every re-pin lands in the same commit with a dated comment holding the prior value. Every test title that states a changed count is rewritten, with the prior title in that comment.

| file:line | prior → new | arithmetic or source | commit |
|---|---|---|---|
| report-page.logic.test.ts:227 PINNED_OWNERS | 7 → 6 | drop task-556 | C2 |
| report-page.logic.test.ts:232 title "exactly the pinned 7" | 7 → 6 | | C2 |
| report-page.logic.test.ts:347 PINNED o7 | 4 → 3 | R+24 removed | C2 |
| report-page.logic.test.ts:348 and :350 | 39 → 38 | 39 − R+24 | C2 |
| report-page.logic.test.ts:67 BRIEF_IDS | drops R+24 | | C2 |
| report-page.logic.test.ts:76 SCREEN_ORDER (asserted at :121) | gains house_details | before the o7 option | C2 |
| report-page.logic.test.ts:1460 | 47 → 48 | 40 page goldens + page_ props 7 → 8 | C2 |
| flags | 103 → 105 | | C2 |
| kind enum | 12 → 13 | | C2 |
| core.ts:449 PAGE_RESPONSE_KEYS | 11 → 12 | no test pins its length | C2 |
| report-page-capture.ts:184 and reportScreens.golden.test.ts:28 | 7 → 8 | | C2 |
| HOUSE_DETAILS_SETTING_KEYS and contract settings | 5 → 6 | | C2 |
| control-panel.logic.test.ts:286 | +1 key | | C2 |
| migration-347 test :50 | [100, 1, 1000] → [100, 1, 999] | | C2 |
| migration-347 test :50, at C3 | [0, 0, 0] → [0, 0, 1] | | C3 |
| parcels-house-details-route.infra.test.ts:135, at C3 | [0, 0, 0, hidden] → [0, 0, 1, hidden]; :141 stays | | C3 |
| landing fill | 47 → 49 | | C2 |
| admin-media.golden.test.ts:45 | 99 → 100 | + rate_limited.web.json; mobile goldens measured at C1 | C2 |
| surface-conformance.logic.test.ts:346 and surface-validate.logic.test.ts:115 | 154 → 155 goldens, 734 → 735 strings | then + the F02 mobile goldens and the "18 states x 4" figure, written from surface-validate --check at C1 | C2 |
| customer-report-compute.logic.test.ts:156 | token list renamed, length 2 | | C2 |
| maxbld-web-pages.logic.test.ts | +1 pin | | C2 |
| Spec 135 next free id | FE-74 → FE-75 | | C2 |
| Queue next free id | MF-144 → MF-145 | | C2 |
| Step reports row 1 | 327 → 328 → 329 | C2b and C3b | C2b, C3b |

Every other row of the task-138 shared pin table marked SHARED is read from the C1 red run and re-pinned with its prior pin in a dated comment.

6. LOCKS STRICTER THAN THE OPERATOR'S WORDS
- A partial set reads neither open nor entered.
- Page texts only, never server text.
- No re-post after a 409 or a 429.
- The footprint minimum is sent as a value and the storeys as a list.
- The data switch turns on the phone read only; the web stays off.

7. COMMITS

C0, records alone:
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json (round 284; rules FE-05, FE-07, FE-15, FE-18, FE-19, FE-20, FE-32, FE-34, FE-54, FE-71, FE-73);
- docs/reports/panels/MF-144.json;
- the card, by the card tool.

C1: only the new red tests (TC1 to TC11), with docs/reports/red-evidence/MF-144/c1-red.txt.

C2, in one commit (RR-1235):
- everything in 4.1 and 4.2, including the R+24 removal from report-page.json, PINNED_OWNERS 7 to 6, PINNED o7 4 to 3 and the 39 to 38 re-pins;
- the register row FE-74, its test, and docs/reports/red-evidence/MF-144/c2-red.txt.

Message: "feat(126_maxbld_surface_standard): MF-144 C2, the house details form on the phone report, with the rule that the six renovation options stay locked until the house details are entered and the server refuses only a footprint more than three times the lot's area, and the report's data read on for the phone by its own switch while the web pages stay off (task-556)", with the trailers Task and McFrontend-Task.

C2b: "docs(124a_step_standard_policy_appendix): task-556 step report refresh after migration 348: 29 step reports, rows 1 and 52, generated", with the trailers Spec-diff N-A, Task and McFrontend-Task.

S1, then the close. The later planned stop, C3, C3b.

A refused hook means stop and report; never bypass.

8. DATABASE SCHEDULE AND HAND-OFFS

Migration 348 is written in the 347 form: WRITTEN, NOT APPLIED, one transaction, DOWN commented.

DB job ~/Buildo-scratch/dbjobs/MF144-348, in the MF143-347 form:
- blocks c1 to c4;
- an orchestrator rehearsal;
- the operator's typed GO;
- then the lane commit.
The lane writes the job constants, with NEED_APPLIED holding only what 348 needs. Queue row MF-144 names 348.

Planned stop S1 (before the close): after C2b the lane makes no close commit.
- The orchestrator builds the migration 337 (parcel_report_records) dev job; the folder name is the orchestrator's, and none exists today.
- The orchestrator rehearses it, and the operator types the GO.
- The orchestrator writes the closed 337 job.log (applied) into the lane folder and releases the lane.
- The lane then runs its close. A held close holds the fold.

C3 release, on five conditions recorded with evidence:
1. task-213, the admin revert, is built and folded; it reverts the three house rows together, or none. It is LATER at head.
2. Migrations 337, 347 and 348 are applied on dev. 347 is applied (MF143-347 dev job.log closed 2026-12-21 13:11:22). 337 is applied at S1.
3. This page is built, and the ten content keys and five API messages have been re-read against mock v28.
4. The task-276 states are settled (WAITS at head).
5. The footprint-against-lot limit is built (C2).

The old condition 6, the report read live, is met by this card's split and leaves the wait list. The operator's answer to §3.12 says whether the release needs only the typed GO.

9. OWED ROWS
- Removed: R+24.
- R+25 is not built here: RR-1222 item 4 rules the form asks no lawfully-existing question. Its doc-9 row names 6c.7 as deliverer, and that card (task-98) is DROPPED at head. R+25 is not an owed entry of the page table, so this card adds no owed row for it.
- ad_reno, null on the form state, needs an owed note on an open card (RR-1018). No open card can take it.
- The only card on the ad slots is task-216 (LINK.MF-61, serve offers into the reports' ad slots D1 and D2, waiting on the MF-40 DB job). It is LATER, but it carries the dead label, which the page table's owner rule refuses (report-page.logic.test.ts:181-199).
- The Spec 126 D3 row (:1133) names MF-40, which no card file carries as its own.
- By the plan grounder's ruling on this finding, with no open card the note goes on this card as a recorded close condition: the lane writes the ad_reno owed note into this card before close, and AC 16 is met by it.

10. READERS

These are the readers the tool finds for the section 13 Files line that are not on it, each traced by reading. The v4 block left 0 with unexplainedReaders. The v5 additions (the groups generator, the security test, Specs 90, 99 and 100, and the two emitted mobile files) were traced by git grep. The tool is to be re-run by the orchestrator at C2 (UNVERIFIED until then). ADD TO FILES: none beyond section 13.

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
.husky/pre-commit-checks.sh: not changed, runs the logic-variable groups generator by name in check mode; its flags stay
package.json: not changed, names the logic-variable groups generator in a script entry whose command stays
docs/specs/01-pipeline/122_split_manifest.json: not changed, lists spec files by path for the split; no spec path is added or renamed
scripts/analysis/cutover-generators.json: not changed, lists the logic-variable groups generator by path; its path and flags stay
scripts/codemods/seed-admin-declarations.mjs: not changed, a one-off codemod naming the groups generator in its text; it is not run
scripts/steps/_schema/admin-unclassified-high-water-mark.json: not changed, counts unclassified admin keys; the new key declares its group, so the count stays
scripts/steps/_schema/programme-items.json: not changed, names the groups generator as a programme item by path; its entry stays
scripts/analysis/bylaw-validation/coa-expected/prereg-MB-38-1.json: not changed, a closed prereg record naming the security test as text
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json: not changed, a closed prereg record naming the security test as text
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-2.json: not changed, a closed prereg record naming the security test as text
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json: not changed, a closed prereg record naming the security test as text
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-1.json: not changed, a closed prereg record naming the security test as text
scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json: not changed, names the security test as its proof file by path; the path stays
scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json: not changed, names the security test as its proof file by path; the path stays
scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json: not changed, names the security test as its proof file by path; the path stays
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
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, reads the converted-surfaces list and descriptors as data; it emits the F02 slice by its existing rule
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
src/app/api/parcels/lookup/route.ts: not changed, calls the lookup flow, whose signature stays; its catch at :180-181 answers 500 on a thrown read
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
mobile/__tests__/: not changed, beyond the tests on the Files line these read exports whose shapes stay or name specs only in a SPEC LINK header; moved goldens are regenerated
scripts/steps/: not changed, these snapshots read the seed by step key; none reads the new key or the edited descriptions
src/tests/: not changed, beyond the tests on the Files line these read shapes this card keeps or name specs and generators only as text
tests/e2e/: not changed, they import lookup types by name or maxbld-web exports that keep their values

11. SIZE BY GROUP

Exempt paths (rule-lists.json `exempt`) are not counted. All figures are PROPOSED.

| group | bytes |
|---|---|
| v4 total (its rows already include the split's 9,300 and the 429 line's 1,900) | 314,600 |
| Spec 99, Spec 100 and Spec 90 dated notes, about 2,000 each | 6,000 |
| report-compute.ts header rewrite | 1,200 |
| groups generator line | 100 |
| parcel-routes.security.test.ts (ratio row, getter, titles, two cases) | 1,500 |
| parcels-lookup-page.logic.test.ts | 800 |
| new pin rows and TC additions in existing tests | 4,000 |
| hook, apiClient and errors additions (EntryOffError, haptics, 409 invalidate, busy, comma strip) | 1,500 |
| pictures.ts wholeOrNull replacement | 600 |
| implausible-lot skip | 400 |
| F02 mobile platform (census entry, descriptor, generated slice, goldens copy file) | 6,000 |
| Total | about 336,700 |

The F02 *.mobile.json goldens are exempt. Against the ruled 320,000 expected, this is about 16,700 over. Against the 494,000 stop, it is about 157,300 under. RR-1238 rules no split. The count runs at C2.

12. CHECKLIST (PRE-PLAN-CHECKLIST.txt, every item, in its own letters)

Each row: item; satisfied by; Result line (filled when the step runs).

Stage A, by the orchestrator:

| item | satisfied by | Result |
|---|---|---|
| A1 size at registration | the orchestrator's registration figures; §11 | |
| A2 files and readers gathered first | READERS-PLAN.md; §10 | |
| A3 ids claimed and free | MF-144, FE-74, round-284, mig-348 (§0) | |
| A4 operator choices settled first | RR-1259 items 1 to 3; the pending items Q1 to Q5 and the open point in §14 | |
| A5 the task-542 Spec 137 texts landed outside this window | the Known traps line hash | |

Stage B, in the plan:

| item | satisfied by | Result |
|---|---|---|
| B1 every not-changed line traced by reading | §10 | |
| B2 generators: order, flags, written files | §4.2 | |
| B3 Files line: plain paths, generated outputs, system map, no queue file | §13 | |
| B4 id row, its test and its red evidence in one commit, id left out of the message | §7 C2 | |
| B5 size by group, with the stop | §11 | |
| B6 database steps scheduled | §8 (MF144-348, S1, C3) | |
| B7 Known traps and the failure-path block in the tool's form | the tail | |
| B8 no cite of the queue file or a card file | the whole plan | |
| B9 prereg ids RULED | §1, §7 C0 | |
| B10 the 29 step reports, their paths and the DB job constants | §4.3, §8, §13 | |
| ADDED, bound overlap | §3.4 (999 below 1000) | |

Stage C, plan review:

| item | satisfied by | Result |
|---|---|---|
| C1 lens prompt measured, bound set once | the orchestrator | |
| C2 plan-readers and the plan-prep dry run | the orchestrator | |
| C3 the integration seat asked for every reader | seat-integration-1.md | |
| C4 the grounder rules every finding before the fold | GROUNDER-PLAN.md | |
| C5 one planner fold, replacing text, length stated | this v5 | |
| C6 post step run again after the edit | the orchestrator | |

Stage D, before launch:

| item | satisfied by | Result |
|---|---|---|
| D1 queue row MF-144, naming 348, committed before the final re-issue | the orchestrator | |
| D2 card note before the fold check | the orchestrator | |
| D3 fold check and re-issue; save; plan-prep commit | the orchestrator | |
| D4 name scan of the brief | the orchestrator | |
| D4a layout check at 360, 375 and the tablet on the page_house_details_open golden, within the 430 px column (reportPage.ts:66) | the lane, before launch | |
| D5 launch dry run, launch, one Agent call | the orchestrator | |

Stage E, build and close:

| item | satisfied by | Result |
|---|---|---|
| E1 the checklist in NEXT.md; wide related run at the first edit | the lane | |
| E2 an off-list path, size or contradiction goes to the grounder | the lane | |
| E3 station before the output review; reviewer file committed first | STATION.pass | |
| E4 reviewer brief with the close rules; Fixed lines from git | FIX-CHECK.md, TRIAGE.md | |
| S1 the 337 dev job before the close | §8 | |
| E5 close, fold dry run, fold by the tool, queue row BUILT, station, push check, push line | after S1 | |
| E6 no board write until he has pushed | the orchestrator | |

Stage F, reporting:

| item | satisfied by | Result |
|---|---|---|
| F1 counts from the file; no step done without its result line; unverified marked | the whole plan | |
| F1b the operator's look on dev at 360, 375 and the tablet, the form and then the six options after an entry | after C3 | |

13. FILES LINE

Card and records:
- backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json
- docs/reports/panels/MF-144.json
- docs/reports/red-evidence/MF-144/

Surface schema and declarations:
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

Seed, generators, ledgers and migration:
- scripts/seeds/logic_variables.json
- scripts/generate-logic-variable-groups.mjs
- scripts/steps/_schema/src-sql-ledger.json
- scripts/steps/_schema/consumer-registry.json
- migrations/348_house_details_lot_ratio.sql

Server code:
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

Phone code and emitted files:
- mobile/src/components/surfaces/ReportBinding.tsx
- mobile/src/components/surfaces/SurfaceRenderer.tsx
- mobile/src/components/surfaces/ReportPageHost.tsx
- mobile/src/hooks/useHouseDetails.ts
- mobile/src/lib/apiClient.ts
- mobile/src/lib/errors.ts
- mobile/src/lib/schemas.ts
- mobile/src/generated/surfaces/report_house_details_entry.json
- mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json

Generated docs:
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

Specs:
- docs/specs/01-pipeline/55_source_parcels.md
- docs/specs/02-web-admin/126_maxbld_surface_standard.md
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
- docs/specs/02-web-admin/136_mcfrontend_handbook.md
- docs/specs/03-mobile/90_mobile_engineering_protocol.md
- docs/specs/03-mobile/99_mobile_state_architecture.md
- docs/specs/03-mobile/100_mobile_parcel_cost_tool.md

Web tests:
- src/tests/report-house-details-flags.logic.test.ts
- src/tests/customer-report-read.logic.test.ts
- src/tests/customer-report-compute.logic.test.ts
- src/tests/admin-report-preview-live.logic.test.ts
- src/tests/house-details-entry.logic.test.ts
- src/tests/parcels-house-details-route.infra.test.ts
- src/tests/parcel-routes.security.test.ts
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

Phone tests:
- mobile/__tests__/reportPage.behaviour.test.tsx
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx
- mobile/__tests__/useHouseDetails.test.ts
- mobile/__tests__/apiClient.test.ts
- mobile/__tests__/schemas.test.ts
- mobile/__tests__/reportScreens.golden.test.ts

Fixture folders:
- src/tests/fixtures/report-page/
- src/tests/fixtures/surfaces/report/
- src/tests/fixtures/surfaces/report_house_details_entry/

The 29 step reports:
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

Ruled:
- P1, the ratio 3: ruled by RR-1259 item 1.
- P2, the too-many-attempts wording: RR-1259 item 2, in the orchestrator's reading, shown to the operator.
- P3, the data read always on: RR-1259 item 3, scoped by the route grounder as the split.

Pending items. Each is built on its default.
- Q1, FE-39: is RR-1259 item 3 meant to lift FE-39 and the task-325 ruling 2 for the phone, with every signed-in plan holder seeing the numbers, counted against the limit? Recommended yes. A no keeps MAXBLD_REPORT_DATA_LIVE false.
- Q2, 3.5 and 4 storeys: RR-1039 says 4 or more picks the 3-storey version for now, so the base pictures use the 3-storey version and Expand Envelope shows 4. Recommended yes. A no (4-storey base pictures) changes the 3.5 and 4 rows of 3.8 only.
- Q3, the footprint-too-large line: "That footprint looks too large for this lot." Recommended yes. A no restores the mock sentence.
- Q4, the Spec 90 exception for the offline submit. Recommended yes. A no queues the submit offline.
- Q5, the footprint step of 10: none on the phone. To be confirmed at C1.
- Open: does the entry turn on as soon as conditions 1 to 5 hold (§3.12)? Recommended yes.

Failure-path block:
null: applies, §3.3 and §3.2. A compute miss or a lot with no Layer 2 stamp gives page null and the host's no-report state; with no house input both flags are false and no house key is sent.
link expired: applies, §3.7 and TC6. A submit after the session lapses answers 401: the sign-in line, no local write; this card adds no signed links.
request fails: applies, §3.7 and TC6. NetworkError shows the offline line and sends nothing (pending the Spec 90 item); a 500 shows the error line; a lot-size read or INSERT throw is a sanitised 500.
row absent: applies, §3.7, §3.2 and §8. 404 PARCEL_NOT_FOUND shows the error line; no house rows open the form; an absent parcel_report_records table is guarded by stop S1 before the close.
user not entitled: applies, §3.7. 403 SUBSCRIPTION_REQUIRED and REPORT_LIMIT_REACHED take the existing apiClient parse; 403 ENTRY_OFF and any other 403 show the error line.
Reduce Motion: not applicable, this card adds no animation: the stepper and the choices change state without motion, and the renovation loader after an entry is task-537's (§2).
read error: applies, §3.3 and §3.7. A thrown house settings read is logged with logError and read as closed; a thrown stored read is a 500 through the lookup catch at :180-181; a tracked lot's failed read costs only its size.

Database: adds no table, migration 348 inserts one logic_variables setting row and rewrites two setting descriptions, and the C3 migration updates one setting value

Ids claimed: MF-144, FE-74, migration 348

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c
1: applies, §5 pin table. Row 1 of the step reports moves in two commits, 327 to 328 at C2b and 328 to 329 at C3b; both re-pins are planned, and row 52 moves each time; the 347 test line 50 and the route infra :135 move again at C3.
2: applies, §4.2 and §13. Every generated output, including the two emitted mobile files, is listed with its generator, flags and order, and is on the Files line.
3: applies, §7. The messages name the rules in words, with only MF-144 as an id and no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, the plan heading and §3.3. Every line cite was re-read at 681a58535; Card B is registered only and changes no cited file; the orchestrator re-checks at launch.
5: applies, §3.1, §3.9, §3.11 and §4.2 steps 3 to 5. The two flags and the house key reach every response fixture, page golden and props golden through the captures, and the landing fill gains both flags.
6: not applicable, the one new client file mobile/src/hooks/useHouseDetails.ts lies outside the chk3 component globs of docs/reports/policy/policy-config.json; a TC6 source pin keeps literals out of it.
7: applies, §5 and §10. Every exact-list, count or source-regex pin found by grep is re-pinned on the Files line, with each other SHARED task-138 row read from the C1 red run.
8: applies, §3.2 and §3.3. The flags read the active parcel_owner_inputs rows and the house_details_entry_enabled setting at read time, on the customer read only, while MAXBLD_REPORT_DATA_LIVE is true; the admin preview and Tracked Lots read false.
9: applies, §4.2 steps 5, 7 and 8. The props member is written by reportScreens.golden with REPORT_PROPS_WRITE=1, the F02 web and mobile goldens by buildGoldens, and the copies by emit-mobile-surfaces.
10: applies, §13. The Files list is written once, in the card's Description, by the card tool; section 13 is the copy it was made from.
11: applies, §7 C0. prereg-MF-144-1 (round 284) is written once, last of its round; a second takes MF-144-2 and the next round.
12: applies, §12 D4a and F1b. The layout is stated and checked at 360, 375 and the tablet on the golden before launch, and looked at on dev by the operator after C3.
13: applies, §3.1 and §3.7. The placeholder 1,020 and the form words come from mock v28 :6206-6211, the failure lines from the F02 content file; the 429 and footprint-too-large lines are the orchestrator's wording shown to the operator.
14: applies, §3.4, §3.12 and §8. task-555's fold carried the footprint bounds settled before the turn-on, the turn-on conditions and the footprint-against-lot limit; all three are in the plan.

Plan review round 1: 54 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-556/GROUNDER-PLAN.md; triage docs/reports/reviews/task-556/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded entered: all three a
plan-compliance-agents-s5-1to3#2 MED folded Every re-pin lands i
plan-compliance-agents-s5-1to3#3 MED folded with no open card th
plan-compliance-agents-s5-1to3#5 MED folded and the FORM profile
plan-compliance-agents-s7-s11#2 HIGH folded F1b the operator's l
plan-compliance-inc-6c#1 MED folded Every other row of t
plan-compliance-inc-6c#2 MED folded Before C3, the ten c
plan-compliance-inc-6c#5 HIGH folded The mobile platform
plan-compliance-mobile-90#1 MED folded This is a dated exce
plan-compliance-mobile-99-p1#1 MED folded Spec 99 dated note:
plan-compliance-mobile-99-p1#2 HIGH folded The mock's step of 1
plan-compliance-mobile-99-p2#1 HIGH folded 12. CHECKLIST (PRE-P
plan-compliance-mobile-99-p2#2 HIGH folded On 200 and on 409, i
plan-compliance-mobile-99-p2#5 MED folded everything in 4.1 an
plan-compliance-step-132#6 MED folded TC8. src/tests/repor
plan-compliance-surface-136#1 HIGH folded apiClient.ts keeps 4
plan-engineering-eng-all#2 HIGH folded On 200 it calls succ
plan-engineering-eng-all#3 MED folded Fewer storeys, More
plan-error-paths#2 HIGH folded The 409 invalidate i
plan-error-paths#7 MED folded Add details is disab
plan-ux#1 HIGH folded That footprint looks
plan-ux#3 MED folded Commas and spaces ar
plan-ux#4 MED folded A partial set cannot
integration#1 HIGH folded It joins the MaxBLD
integration#2 HIGH folded The parcel-routes.se
integration#3 MED folded the data switch is m
integration#4 MED folded report-page.logic.te
integration#5 MED folded surface-conformance.
reality-check#1 HIGH folded Planned stop S1 (bef
reality-check#2 MED folded For these bindings p
reality-check#3 MED folded Partial set: logged,
reality-check#4 MED folded This is the orchestr
regression#1 HIGH folded This plan reads it a
regression#2 MED folded the default mock at
regression#3 MED folded 347's text equals a
regression#4 MED folded In that commit the p
regression#5 MED folded No check either when
regression#6 MED folded mobile/src/lib/schem

## Implementation Notes
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card four of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), task-555 (the house-details server side) and this card (the house-details page). This card builds what a user sees of the house details: the page flags house_details_open and house_details_entered, set by the server from the stored entry and the entry switch; the before-details state, which shows the heading Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" in place of the six renovation options; the form itself on the phone and the web (footprint in square feet, storeys in half steps, basement none, unfinished or finished, the button "Add details"), posting to task-555's route; the six options after an entry; and the entered storeys for the renovation picture sets (RR-1049). The form does not ask the lawfully-existing question (RR-1222 item 4). The R+24 entry task-138 retagged to this card closes here. While the switch is off and nothing is stored the report is unchanged. The renovation loader, the Unlocked closing and the existing-house picture are task-537's; the chips, the counts and the lock flag are Card B's. It depends on TASK-138, task-554 and task-555. The design source is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question). The plan is PLAN-556-v1.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1226; RR-1228; PLAN-555-v3 sections 3.12 and 9.1; PRE-RULING-555.txt points 1 and 2): what task-555 gives this card to bind to. Route: POST /api/parcels/house-details. Body: parcel_id (the City parcel id), footprint_sqft (number, square feet as typed; the server converts and stores footprint_m2), storeys (number, half steps), basement (none, unfinished, finished); no other key is accepted. Answers: 200 with { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; 400 FOOTPRINT_NOT_ALLOWED with the message "Enter the footprint in square feet." and details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED with the message "Choose the basement."; 400 STOREYS_NOT_ALLOWED with details { step, max }; 400 for any other shape fault; 401; 403 ENTRY_OFF while the switch is off; 403 for no parcel tool plan; 404 PARCEL_NOT_FOUND; 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored entry in details; 429; 500. The response carries stored values only; the page shows the entry through the report's own rows after it re-reads. Library exports in src/lib/parcels/house-details-entry.ts: HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the stored-entry reader; the step 0.5 and the form schema entry_request are in scripts/surfaces/_schema/house-details-entry-contract.json. The switch house_details_entry_enabled is seeded 0 with seed bounds 0 to 0, so it reads off on every database: this card's flags read false until a later change raises the seed max and sets the row. Twelve strings of task-555 are not in the mock and follow the sibling form (report_lot_size_entry.content.json and the lot-size route's ENTRY_OFF text) or are lane-written; this card re-checks each one that can reach a user against the mock's words before the flip: the content keys errors.required, errors.type, errors.const, errors.minimum, errors.maximum, errors.additional_properties, state.error, state.hit, state.unauthorized and state.offline of report_house_details_entry.content.json, the API message of STOREYS_NOT_ALLOWED, and the API message of ENTRY_OFF ("House details entry is not open yet"). Rule (PLAN-555-v3 section 3.9): the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO (the orchestrator's DB job MF143-347) AND task-556 is built; the card that raises the bound quotes this rule in its plan; the decision to flip is the operator's, taken on that card, with his typed GO for every dev step (RR-0709). Migration 347 is applied on dev before any walk of this page on dev. No binding source for the entry is added by task-555; if this card binds a stored member it adds the source itself.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, integration#2, integration#4, plan-ux#1, plan-ux#3, plan-ux#4, plan-error-paths#2, plan-error-paths#4, reality-check#3, reality-check#16, regression#3, regression#7, regression#11; PLAN-555-v4 sections 3.3, 3.4, 3.6, 3.9, 3.12 and 9.1): the contract of task-555 as it now stands, and what this card owns. Body: parcel_id, footprint_sqft (square feet, at most two decimals), storeys (exact half steps), basement (the lowercase words none, unfinished, finished; the mock's labels "None", "Unfinished", "Finished" are not accepted as values). Field answers, in the fixed order footprint, then basement, then storeys: 400 FOOTPRINT_NOT_ALLOWED "Enter the footprint in square feet." with details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED "Choose the basement."; 400 STOREYS_NOT_ALLOWED "Storeys must be in half steps up to the allowed maximum" with details { step, max }; an extra key, a bad parcel_id or a non-object body answers the generic validation 400 and wins over a field answer. Other answers: 404 PARCEL_NOT_FOUND "No lot has that parcel id"; 409 HOUSE_DETAILS_ALREADY_ENTERED "House details are already entered for this lot" with details { house_details: view } for a full stored set, or house_details null and present (the list of stored keys) for a partial set; 403 ENTRY_OFF "House details entry is not open yet". The 200 data is { house_details: view }; the view is { footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source: 'user' }, where footprint_display is the stored value in whole square feet formatted by the server ("1,020 sq ft") and entered_at_display is "9 Dec 2026" style; the page shows footprint_display and never converts (fe.05; RR-1228). The contract's settings map short names to seed keys (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day). Strings this card re-checks against the mock before the flip: the ten content keys of the earlier note and the five API messages above that are not mock sentences (ENTRY_OFF, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND and the generic validation text). The declared surface of task-555 is web only: a phone form adds the mobile platform here and re-pins the surface counts. Owned by this card: the footprint step of 10, the storeys stepper and its button names, from the mock (the descriptor vocabulary has no step keyword); the form never re-posts after a 409 or in the hit state, because each valid-shaped request spends one token of the day (default five); the web form on maxbld.ca needs a MAXBLD_ROUTES row for /api/parcels/house-details in src/lib/auth/host-policy.ts with its host-table test, and that path goes on this card's Files line through the card tool; the form is offered on the renovation cards only. The flip is this card's: it raises the seed max bound of house_details_entry_enabled and turns the switch on, as its last step, only when (1) the admin revert is built and folded (task-213, now a dependency of this card), (2) migration 347 is applied on dev by the operator's own typed GO, (3) this card's page is built, (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and (5) the operator has decided the footprint-against-lot limit: task-555 builds no check of the footprint against the City lot area, and a stored entry makes the one-lot compute run with owner input and fail closed on a nonzero census close count (src/lib/parcels/report-compute.ts:144-150), so an implausible entry can leave a lot's record failing until it is reverted.

Dated note 2026-12-21 (orchestrator; RR-1242, operator, verbatim: "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"; RR-1240, operator, verbatim: "yes"; RR-1241, operator, verbatim: "if this references the use - then I want to correct that - the user detail is always correct - unless they make a wild mistake"): two things for this card's planner. (1) The plan carries the checklist A to F as its own section, step by step, each step with a place for its result line, the orchestrator's steps included: A before the plan (size by file from git with tests counted separately and the split decision made at registration, RR-1238; every file and reader gathered by search; ids claimed and free; open choices settled; the Spec 137 section 7.6 texts of task-542 landed before the plan or after the launch, never between); B in the plan (every not-changed line traced by reading the file; generators with run order, flags and every file written; the row, its test and its red evidence in one commit with the id left out of the message, RR-1235; size by group and the stop figure; database steps scheduled; no cite of a queue or card file); C plan review (lens prompt measured before the first run; dry runs before real runs; the grounder rules before any fold with the cite rules in its brief; one fold replacing text; the post step again after any plan edit); D before launch in this order (queue row and any card note, then the fold check and re-issue, then the read-only name scan, then the launch dry run, the launch and one lane); E build and close (the lane ticks the plan checklist in order; wide test run at the first edit; stops to a grounder; station before review; reviewer file saved before any fix; no board write after a push line is given); F reporting (counts from files, results from result lines, unverified marked). The plan grounder's fold check does not pass a plan without them. (2) Condition 5 of the five conditions before the entry is turned on is decided: the user's entered detail is taken as correct and wins over the City's figure; the server does not refuse a footprint only because it is larger than the City's lot area; a refusal is built on this card for a wild mistake only, with its own code, sentence and tests, before this card raises the seed bound. What counts as wild is proposed by the planner, ruled by a grounder and shown to the operator with the plan.

Dated note 2026-12-21. Author: the orchestrator. Basis: RR-1255, RR-1241, RR-1242, RR-1259 and RR-1039, the route grounder's rulings of 2026-12-21, and the plan grounder's ruling on PLAN-556-v4. Those three are grounder rulings, not the operator's. This note replaces the earlier note.  RR-1259 item 3 is met by splitting the switch. The new MAXBLD_REPORT_DATA_LIVE (true) gates the phone report read, the compute and Tracked Lots. MAXBLD_WEB_LIVE stays false for the web search page and the public web report page (RR-0438). Item 3 is read as lifting FE-39 and the task-325 ruling 2 for the phone; that reading is pending the operator, and a no keeps the data switch false. The former sixth condition, the report read live, is met by this card and leaves the wait list.  After C2b the lane stops at planned stop S1 and makes no close commit. The orchestrator builds and rehearses the migration 337 dev job, the operator types the GO, and the orchestrator writes the closed job log into the lane folder and releases the lane. The reason: with the data switch on, a missing parcel_report_records table makes every phone lot lookup answer 500, and the fold tool cannot see a dev job.  RR-1259 item 1 rules the ratio 3 for the wild-mistake limit. The limit is skipped below the implausible lot minimum, and the refusal carries no details. RR-1259 item 2 is read by the orchestrator as the wording "Too many attempts. Try again later.". The footprint-too-large line, the 3.5- and 4-storey pictures and the Spec 90 offline exception are built on their defaults, pending the operator.  The entry turns on at C3, the later planned stop on this card. The orchestrator and the operator release it when five conditions are recorded with evidence: 1. the admin revert is built and folded, reverting the three rows together (task-213); 2. migrations 337, 347 and 348 are applied on dev by the operator's own typed GO; 3. this page is built, on the phone report only (RR-1255), and its F02 strings have been re-read against the mock; 4. the task-276 states are settled; 5. the footprint-against-lot limit is built on this card.  The turn-on is a later migration, claimed at C3. It sets house_details_entry_enabled to 1, and the same commit raises the seed maximum bound from 0 to 1. Migration 348 does not touch the switch. Whether the entry turns on as soon as those five hold, with no sign-off beyond the typed GO, is asked of the operator. The checklist A to F is carried in the plan (RR-1242).

2026-12-21 taken on the board at lane launch (lane mchousepage556, worktree /Users/brettpreston_macmini/Buildo-wt-mchousepage556, branch wf2/mchousepage556), RR-0240

## References
- docs/reports/reviews/task-556/GROUNDER-PLAN.md
- docs/reports/reviews/task-556/TRIAGE-PLAN.md
- docs/reports/reviews/task-556/seat-integration-1.md
- docs/reports/reviews/task-556/seat-reality-check-1.md
- docs/reports/reviews/task-556/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-6c backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md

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
- docs/reports/reviews/task-556/FINDINGS-PLAN.md
- docs/reports/reviews/task-556/FOLD-CHECK.md
- docs/reports/reviews/task-556/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-556/GROUNDER-PLAN.md
- docs/reports/reviews/task-556/READERS-PLAN.md
- docs/reports/reviews/task-556/TRIAGE-PLAN.md
- docs/reports/reviews/task-556/seat-integration-1.md
- docs/reports/reviews/task-556/seat-reality-check-1.md
- docs/reports/reviews/task-556/seat-regression-1.md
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
