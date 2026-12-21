---
id: TASK-556
title: >-
  McReport card: the house-details page: the existing house, the prompt and the
  form before details, the six renovation options after, on the phone and the
  web (card four of four with task-138; RR-1226, RR-1222)
status: LATER
assignee: []
created_date: '2026-12-20T16:58:00Z'
updated_date: '2026-12-21T19:04:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
milestone: m-8
dependencies:
  - TASK-138
  - TASK-554
  - TASK-555
  - TASK-213
priority: high
type: build
ordinal: 227210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The page flags house_details_open and house_details_entered are declared in the page table and set by the server from the lot's active parcel_owner_inputs rows and the entry switch; the function is total (open only when the switch is on and none of the three keys is stored, entered only when all three are stored, both false for any partial set) and is pinned over sixteen rows, the switch off and on against no key, each single key, each pair and all three, with a planted twin.
- [ ] #2 While the switch is off and nothing is stored both flags are false and the report is exactly as task-554 leaves it: no prompt and no form.
- [ ] #3 With the switch on and nothing stored the six renovation options and their Sponsored slot are not listed, and the report shows Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" with the button "Add details".
- [ ] #4 After an entry the form is gone and the six renovation options show with their stored figures; nothing is blurred in either state (RR-1218, RR-1222 item 5).
- [ ] #5 The form has three fields only: the footprint in square feet, the storeys on a stepper in half steps, and the basement as None, Unfinished or Finished; it asks no lawfully-existing question (RR-1222 item 4).
- [ ] #6 No limit, step or conversion lives in the client: the server sends the allowed storeys as an ordered list with the start index and the phone holds only the selected index, with the ends disabled by index; the server sends the footprint minimum as a value, so no literal 100 or 0.5 is on the phone; the footprint is sent in square feet and the server converts it (fe.05; the tunables-are-data rule).
- [ ] #7 The form is drawn on the phone only, with existing controls of the shared renderer (Input, Button, Text and View) and no new component; every control is 44 px or more and labelled, the choices carry their selected state, and the storeys label and the error line are polite live regions.
- [ ] #8 A refused or failed submit shows the page's own line for that answer, never the server's text, for the footprint and basement refusals, the wild-mistake refusal, already entered, signed out, offline, too many attempts (Too many attempts. Try again later., the orchestrator's reading of RR-1259 item 2) and a server failure; the typed values are kept, nothing is written locally, the form never re-posts after a 409 or a 429, and a successful submit re-reads the page through the lookup query.
- [ ] #9 The picture set of Back/Up, Expand Envelope, Gut Job and the two basement options reads the entered storeys once details are stored (a half step reads the next whole storey); Expand Envelope reads one storey more (RR-1035); every picture stays within the declared storey sets 2 to 4, pinned at 1, 2, 3.5 and 4 storeys entered; Addition Back keeps its fitted storeys.
- [ ] #10 Phone totality: every part of the house_details section is placed or marked in the closed and open trees; the new phone golden state page_house_details_open exists in the props goldens and PAGE_STATES stays at ten; phone parity passes, and the web, admin and PDF goldens move only by their fingerprints.
- [ ] #11 The R+24 owed entry closes and task-556 leaves PINNED_OWNERS in the same commit; every pin of the shared pin table's "After C" column is re-pinned with the prior pin in a dated comment.
- [ ] #12 The landing sample keeps its six renovation options (its flags fill reads entered).
- [ ] #13 Every writer's --check passes in the plan's order: seed-report-v2, report-schema, report-capture, report-page-capture, the phone golden with its props written, the descriptor emit, the F02 web goldens by buildGoldens, emit-mobile-surfaces, tracked-golden-capture, the logic-variable docs and groups, report-fields, generate-surface-registry, src-sql-ledger, consumer-registry, rule-lists page, the surface handbook generator and the system map.
- [ ] #14 Spec records: a new Spec 135 row records the two flags, the section, the entered storeys for pictures and the wild-mistake refusal; Spec 126 gains its dated notes, including one for the report-data switch; Spec 136 and the rule map are regenerated.
- [ ] #15 The operator looks at the house question and the form on the phone at 360, 375 and the tablet, and at the six options after an entry.
- [ ] #16 The owed rows of PLAN-556-v4 section 9 are each on an existing card before close (RR-1018).
- [ ] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-144, the prereg and the panel record; the plan review and the output review run as for any regular card.
- [ ] #18 The route refuses a footprint more than 3 times the lot's effective area (verified, then user, then City; ratio ruled by RR-1259 item 1) with its own code FOOTPRINT_EXCEEDS_LOT, status 400, details max_sqft and the mock sentence; with no lot area known there is no check; the refusal counts against the daily tries; the ratio is the registered setting house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, read with the other five settings, and the boundary is pinned with its arithmetic and a planted twin.
- [ ] #19 Migration 348 inserts the ratio setting and rewrites the descriptions of house_details_footprint_min_sqft and house_details_footprint_max_sqft to match the seed, in one transaction with a commented DOWN, written and not applied, with its own test, and does not touch house_details_entry_enabled; the migration 347 test is amended for the two rewritten descriptions, and the 29 step reports are refreshed in their own commit.
- [ ] #20 The footprint bounds no longer meet: the seed maximum bound of house_details_footprint_min_sqft is 999, below the minimum bound 1000 of house_details_footprint_max_sqft, pinned by a test.
- [ ] #21 The web report draws nothing for the house_details section and lists no renovation option while nothing is stored; a web test renders the page with house_details_open true and false and finds no form control and the same page both ways; no web report file changes.
- [ ] #22 The report's data read has its own switch, MAXBLD_REPORT_DATA_LIVE, true in src/lib/surfaces/maxbld-web.ts, read by the report read, the compute and Tracked Lots (report-record.ts, report-page.ts, report-compute.ts and tracked.ts); MAXBLD_WEB_LIVE stays false and still gates the web search page and the public web report page (RR-0438), with its pin kept, a new pin for the data switch, the host-policy file and test untouched, and the off state pinned by the tests that mock the new constant false.
- [ ] #23 Migration 337 is applied on dev by its DB job and the operator's typed GO before this card's fold, because with the data switch on a missing parcel_report_records table makes every phone lot lookup answer 500; the form's own tests plant nothing for the read.
- [ ] #24 C3 is a planned stop on this card, released by the orchestrator and the operator only when five conditions are recorded with evidence: the admin revert is built and folded (task-213), migrations 337, 347 and 348 are applied on dev by the operator's typed GO, this page is built, the task-276 states are settled, and the footprint-against-lot limit is built; then one later migration sets house_details_entry_enabled to 1 and the seed maximum bound rises from 0 to 1 in the same commit.
- [ ] #25 The too-many-attempts line is a page text of the report page table and a new rate_limited state of the declared F02 surface (its content line, census state, re-emitted descriptor and one new web golden), with the admin-media golden count re-pinned from 99 to 100.
- [ ] #26 The plan carries the checklist stages B to F, item by item, with the plan section that meets each (RR-1242).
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card four of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), task-555 (the house-details server side) and this card (the house-details page). This card builds what a user sees of the house details: the page flags house_details_open and house_details_entered, set by the server from the stored entry and the entry switch; the before-details state, which shows the heading Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" in place of the six renovation options; the form itself on the phone and the web (footprint in square feet, storeys in half steps, basement none, unfinished or finished, the button "Add details"), posting to task-555's route; the six options after an entry; and the entered storeys for the renovation picture sets (RR-1049). The form does not ask the lawfully-existing question (RR-1222 item 4). The R+24 entry task-138 retagged to this card closes here. While the switch is off and nothing is stored the report is unchanged. The renovation loader, the Unlocked closing and the existing-house picture are task-537's; the chips, the counts and the lock flag are Card B's. It depends on TASK-138, task-554 and task-555. The design source is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question). The plan is PLAN-556-v1.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1226; RR-1228; PLAN-555-v3 sections 3.12 and 9.1; PRE-RULING-555.txt points 1 and 2): what task-555 gives this card to bind to. Route: POST /api/parcels/house-details. Body: parcel_id (the City parcel id), footprint_sqft (number, square feet as typed; the server converts and stores footprint_m2), storeys (number, half steps), basement (none, unfinished, finished); no other key is accepted. Answers: 200 with { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; 400 FOOTPRINT_NOT_ALLOWED with the message "Enter the footprint in square feet." and details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED with the message "Choose the basement."; 400 STOREYS_NOT_ALLOWED with details { step, max }; 400 for any other shape fault; 401; 403 ENTRY_OFF while the switch is off; 403 for no parcel tool plan; 404 PARCEL_NOT_FOUND; 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored entry in details; 429; 500. The response carries stored values only; the page shows the entry through the report's own rows after it re-reads. Library exports in src/lib/parcels/house-details-entry.ts: HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the stored-entry reader; the step 0.5 and the form schema entry_request are in scripts/surfaces/_schema/house-details-entry-contract.json. The switch house_details_entry_enabled is seeded 0 with seed bounds 0 to 0, so it reads off on every database: this card's flags read false until a later change raises the seed max and sets the row. Twelve strings of task-555 are not in the mock and follow the sibling form (report_lot_size_entry.content.json and the lot-size route's ENTRY_OFF text) or are lane-written; this card re-checks each one that can reach a user against the mock's words before the flip: the content keys errors.required, errors.type, errors.const, errors.minimum, errors.maximum, errors.additional_properties, state.error, state.hit, state.unauthorized and state.offline of report_house_details_entry.content.json, the API message of STOREYS_NOT_ALLOWED, and the API message of ENTRY_OFF ("House details entry is not open yet"). Rule (PLAN-555-v3 section 3.9): the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO (the orchestrator's DB job MF143-347) AND task-556 is built; the card that raises the bound quotes this rule in its plan; the decision to flip is the operator's, taken on that card, with his typed GO for every dev step (RR-0709). Migration 347 is applied on dev before any walk of this page on dev. No binding source for the entry is added by task-555; if this card binds a stored member it adds the source itself.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, integration#2, integration#4, plan-ux#1, plan-ux#3, plan-ux#4, plan-error-paths#2, plan-error-paths#4, reality-check#3, reality-check#16, regression#3, regression#7, regression#11; PLAN-555-v4 sections 3.3, 3.4, 3.6, 3.9, 3.12 and 9.1): the contract of task-555 as it now stands, and what this card owns. Body: parcel_id, footprint_sqft (square feet, at most two decimals), storeys (exact half steps), basement (the lowercase words none, unfinished, finished; the mock's labels "None", "Unfinished", "Finished" are not accepted as values). Field answers, in the fixed order footprint, then basement, then storeys: 400 FOOTPRINT_NOT_ALLOWED "Enter the footprint in square feet." with details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED "Choose the basement."; 400 STOREYS_NOT_ALLOWED "Storeys must be in half steps up to the allowed maximum" with details { step, max }; an extra key, a bad parcel_id or a non-object body answers the generic validation 400 and wins over a field answer. Other answers: 404 PARCEL_NOT_FOUND "No lot has that parcel id"; 409 HOUSE_DETAILS_ALREADY_ENTERED "House details are already entered for this lot" with details { house_details: view } for a full stored set, or house_details null and present (the list of stored keys) for a partial set; 403 ENTRY_OFF "House details entry is not open yet". The 200 data is { house_details: view }; the view is { footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source: 'user' }, where footprint_display is the stored value in whole square feet formatted by the server ("1,020 sq ft") and entered_at_display is "9 Dec 2026" style; the page shows footprint_display and never converts (fe.05; RR-1228). The contract's settings map short names to seed keys (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day). Strings this card re-checks against the mock before the flip: the ten content keys of the earlier note and the five API messages above that are not mock sentences (ENTRY_OFF, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND and the generic validation text). The declared surface of task-555 is web only: a phone form adds the mobile platform here and re-pins the surface counts. Owned by this card: the footprint step of 10, the storeys stepper and its button names, from the mock (the descriptor vocabulary has no step keyword); the form never re-posts after a 409 or in the hit state, because each valid-shaped request spends one token of the day (default five); the web form on maxbld.ca needs a MAXBLD_ROUTES row for /api/parcels/house-details in src/lib/auth/host-policy.ts with its host-table test, and that path goes on this card's Files line through the card tool; the form is offered on the renovation cards only. The flip is this card's: it raises the seed max bound of house_details_entry_enabled and turns the switch on, as its last step, only when (1) the admin revert is built and folded (task-213, now a dependency of this card), (2) migration 347 is applied on dev by the operator's own typed GO, (3) this card's page is built, (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and (5) the operator has decided the footprint-against-lot limit: task-555 builds no check of the footprint against the City lot area, and a stored entry makes the one-lot compute run with owner input and fail closed on a nonzero census close count (src/lib/parcels/report-compute.ts:144-150), so an implausible entry can leave a lot's record failing until it is reverted.

Dated note 2026-12-21 (orchestrator; RR-1242, operator, verbatim: "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"; RR-1240, operator, verbatim: "yes"; RR-1241, operator, verbatim: "if this references the use - then I want to correct that - the user detail is always correct - unless they make a wild mistake"): two things for this card's planner. (1) The plan carries the checklist A to F as its own section, step by step, each step with a place for its result line, the orchestrator's steps included: A before the plan (size by file from git with tests counted separately and the split decision made at registration, RR-1238; every file and reader gathered by search; ids claimed and free; open choices settled; the Spec 137 section 7.6 texts of task-542 landed before the plan or after the launch, never between); B in the plan (every not-changed line traced by reading the file; generators with run order, flags and every file written; the row, its test and its red evidence in one commit with the id left out of the message, RR-1235; size by group and the stop figure; database steps scheduled; no cite of a queue or card file); C plan review (lens prompt measured before the first run; dry runs before real runs; the grounder rules before any fold with the cite rules in its brief; one fold replacing text; the post step again after any plan edit); D before launch in this order (queue row and any card note, then the fold check and re-issue, then the read-only name scan, then the launch dry run, the launch and one lane); E build and close (the lane ticks the plan checklist in order; wide test run at the first edit; stops to a grounder; station before review; reviewer file saved before any fix; no board write after a push line is given); F reporting (counts from files, results from result lines, unverified marked). The plan grounder's fold check does not pass a plan without them. (2) Condition 5 of the five conditions before the entry is turned on is decided: the user's entered detail is taken as correct and wins over the City's figure; the server does not refuse a footprint only because it is larger than the City's lot area; a refusal is built on this card for a wild mistake only, with its own code, sentence and tests, before this card raises the seed bound. What counts as wild is proposed by the planner, ruled by a grounder and shown to the operator with the plan.

Dated note 2026-12-21 (orchestrator; RR-1255, RR-1241, RR-1242, RR-1259, and the route grounder's rulings of 2026-12-21 on the PLAN-556 open points and on the report switch, which are grounder's rulings, not the operator's): this note replaces the earlier note's six conditions. RR-1259 item 3 ("it should always be on - we have no users") is met on this card by splitting the switch: the new MAXBLD_REPORT_DATA_LIVE, true, gates the phone report read, the compute and Tracked Lots, while MAXBLD_WEB_LIVE stays false for the web search page and the public web report page (RR-0438). The former sixth condition, the report read live, is therefore met by this card and leaves the wait list. Migration 337 (parcel_report_records) must be applied on dev by its DB job with the operator's typed GO before this card's fold, because with the data switch on a missing table makes every phone lot lookup answer 500. RR-1259 item 1 rules the ratio 3 for the wild-mistake limit (RR-1241). RR-1259 item 2 is read by the orchestrator as the standard too-many-attempts wording, "Too many attempts. Try again later.", shown to the operator. The entry turns on at C3, a planned stop on this card released by the orchestrator and the operator when five conditions are recorded with evidence: the admin revert is built and folded (task-213); migrations 337, 347 and 348 are applied on dev by the operator's own typed GO; this page is built, on the phone report only (RR-1255); the task-276 states are settled; and the footprint-against-lot limit is built on this card. The turn-on is a later migration, claimed at C3, setting house_details_entry_enabled to 1, together with the seed maximum bound raised from 0 to 1 in the same commit. Migration 348 does not touch the switch. Whether the entry turns on as soon as those five hold, with no sign-off beyond the typed GO, is asked of the operator. The checklist stages B to F are carried in the plan (RR-1242).
<!-- SECTION:NOTES:END -->
