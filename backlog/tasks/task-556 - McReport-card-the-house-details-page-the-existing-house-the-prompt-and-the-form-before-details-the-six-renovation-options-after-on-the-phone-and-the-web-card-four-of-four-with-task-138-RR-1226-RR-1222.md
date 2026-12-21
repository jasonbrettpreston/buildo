---
id: TASK-556
title: >-
  McReport card: the house-details page: the existing house, the prompt and the
  form before details, the six renovation options after, on the phone and the
  web (card four of four with task-138; RR-1226, RR-1222)
status: LATER
assignee: []
created_date: '2026-12-20T16:58:00Z'
updated_date: '2026-12-21T18:46:00Z'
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

What it builds: what a user sees of the house details, on the phone report. Before details, the report shows the heading Existing house in place of the six renovation options, then the prompt "Add house details to calculate" and a form headed "Add house details to unlock". The form has three fields: the footprint in square feet, the storeys on a stepper and the basement as none, unfinished or finished. It ends with the button "Add details". Behind the form:
- The server sends the allowed storeys as an ordered list with a start index; the phone holds only the selected index.
- The server sends the footprint minimum as a value; the phone holds no limit and no literal.
- The form posts to the route task-555 built and shows the page's own line for each refusal or failure. It never re-posts after a 409 or a 429. On success it re-reads the page through the lookup query.
- After details the six renovation options show with their stored figures, and each one's picture follows the storeys entered. Expand Envelope reads one storey more (RR-1035), and pictures stay within the declared storey sets 2 to 4.
- Two page flags, set by the server at read time, decide which is shown. They are pinned over the switch on and off against 0, 1, 2 and 3 stored keys; a partial set reads neither.
- One page response key, house, carries the storeys list, the start index and the footprint minimum, only while the form is open.

On the route, the server refuses only a wild mistake (RR-1240, RR-1241): a footprint more than the set number of times the lot's area. The lot area comes from effectiveLotSize: verified, then user, then City. The refusal reuses the mock sentence under its own code, FOOTPRINT_EXCEEDS_LOT. The ratio is a new registered setting, house_details_footprint_lot_ratio_max, default 3. Migration 348 adds it and rewrites the descriptions of the two footprint settings, and the minimum's seed bound narrows to 999 so the bounds no longer meet.

While the entry switch is off, or the report read is off, the report is exactly as the earlier cards leave it. Nothing is blurred (RR-1218, RR-1222 item 5). The form asks no lawfully-existing question (RR-1222 item 4). It uses existing controls only, with no new component.

Not on this card:
- the web form, the web island submit, the web form tests and a host-policy row (RR-1255);
- the route's other checks and the stored entry (task-555);
- the six sections and their views (task-138, task-554);
- the renovation loader and the Unlocked closing (task-537);
- chips, counts and the lock flag (Card B, RR-1254);
- the layout (Card D);
- any ad producer;
- turning the report read on (MAXBLD_WEB_LIVE, the launch card that lands the live report data).

Design source: the phone mock v28, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html: the house question and its form :6206-6211, the stepper :6783, the submit rule :6801, the start value :5929, the group row :6043, the prompt :6235 and :6731, and Expand Envelope :4885. v29 does not change the form.

Database: migration 348 is written, not applied, by the lane. It inserts one setting row and rewrites two setting descriptions; no table. The orchestrator's DB job MF144-348 rehearses it on the test stack. The dev apply is the operator's typed GO. The value change of house_details_entry_enabled is a second migration, claimed at C3.

Queue: the orchestrator writes row MF-144, naming migration 348, on the board before launch. The lane does not edit the queue.

Files: backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json, docs/reports/panels/MF-144.json, docs/reports/red-evidence/MF-144/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-v2.rulings.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/house-details-entry-contract.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/report-page-capture.ts, scripts/seeds/logic_variables.json, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, scripts/analysis/rule-lists.json, migrations/348_house_details_lot_ratio.sql, src/lib/surfaces/report/core.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/house-details-entry.ts, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/house-details/route.ts, src/app/api/parcels/house-details/types.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useHouseDetails.ts, mobile/src/lib/apiClient.ts, mobile/src/lib/errors.ts, mobile/src/lib/schemas.ts, src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/report-house-details-flags.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/house-details-entry.logic.test.ts, src/tests/parcels-house-details-route.infra.test.ts, src/tests/property/house-details.property.test.ts, src/tests/migration-348-house-details-lot-ratio.infra.test.ts, src/tests/migration-347-house-details-settings.infra.test.ts, src/tests/control-panel.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-pictures.property.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/useHouseDetails.test.ts, mobile/__tests__/apiClient.test.ts, mobile/__tests__/schemas.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Size: expected about 320,000 bytes (size ruling, RR-1238; the plan's own count is about 303,400 with C3); stop bound 494,000 bytes. Goldens and the other exempt paths are not counted.

Order: C0, C1, C2, C2b, a planned stop, C3, C3b.
- C0: records alone (prereg-MF-144-1 round 284, the panel record, the card).
- C1: tests red.
- C2: the work and every generated output, with the register row FE-74, its test and its red evidence in one commit (RR-1235).
- C2b: the 29 step reports after migration 348.
- The planned stop, released by the orchestrator and the operator when six conditions are recorded with evidence:
  1. the admin revert is built and folded (task-213);
  2. migrations 347 and 348 are applied on dev by the operator's typed GO;
  3. this page is built;
  4. the task-276 states are settled;
  5. the footprint-against-lot limit is built (RR-1241);
  6. the report read is live (MAXBLD_WEB_LIVE true).
- C3: the turn-on migration, its number claimed then, with its test and the seed max bound of house_details_entry_enabled raised from 0 to 1 in the same commit.
- C3b: the 29 step reports again.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The page flags house_details_open and house_details_entered are declared in the page table and set by the server from the lot's active parcel_owner_inputs rows and the entry switch. The function is total: open only when the switch is on and none of the three keys is stored, entered only when all three are stored, and both false for any partial set. It is pinned over sixteen rows (switch off and on, against no key, each single key, each pair and all three) with a planted twin.
- [ ] #2 While the switch is off and nothing is stored both flags are false and the report is exactly as task-554 leaves it: no prompt and no form.
- [ ] #3 With the switch on and nothing stored the six renovation options and their Sponsored slot are not listed, and the report shows Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" with the button "Add details".
- [ ] #4 After an entry the form is gone and the six renovation options show with their stored figures; nothing is blurred in either state (RR-1218, RR-1222 item 5).
- [ ] #5 The form has three fields only: the footprint in square feet, the storeys on a stepper in half steps, and the basement as None, Unfinished or Finished; it asks no lawfully-existing question (RR-1222 item 4).
- [ ] #6 No limit, step or conversion lives in the client. The server sends the allowed storeys as an ordered list with the start index, and the phone holds only the selected index; the ends disable by index. The server sends the footprint minimum as a value, so there is no literal 100 or 0.5 on the phone. The footprint is sent in square feet and the server converts it (fe.05; the tunables-are-data rule).
- [ ] #7 The form is drawn on the phone only, with existing controls of the shared renderer (Input, Button, Text and View) and no new component. Every control is 44 px or more and labelled. The choices carry their selected state, and the storeys label and the error line are polite live regions.
- [ ] #8 A refused or failed submit shows the page's own line for that answer, never the server's text. The answers are the footprint and basement refusals, the wild-mistake refusal, already entered, signed out, offline, too many tries and a server failure. The typed values are kept and nothing is written locally. The form never re-posts after a 409 or a 429. A successful submit re-reads the page through the lookup query.
- [ ] #9 The picture set of Back/Up, Expand Envelope, Gut Job and the two basement options reads the entered storeys once details are stored (a half step reads the next whole storey). Expand Envelope reads one storey more (RR-1035). Every picture stays within the declared storey sets 2 to 4, pinned at 1, 2, 3.5 and 4 storeys entered. Addition Back keeps its fitted storeys.
- [ ] #10 Phone totality: every part of the house_details section is placed or marked in the closed and open trees. The new phone golden state page_house_details_open exists in the props goldens, and PAGE_STATES stays at ten. Phone parity passes, and the web, admin and PDF goldens move only by their fingerprints.
- [ ] #11 The R+24 owed entry closes and task-556 leaves PINNED_OWNERS in the same commit; every pin of the shared pin table's "After C" column is re-pinned with the prior pin in a dated comment.
- [ ] #12 The landing sample keeps its six renovation options (its flags fill reads entered).
- [ ] #13 Every writer's --check passes, in the plan's order: seed-report-v2, report-schema, report-capture and report-page-capture; the phone golden with its props written, emit-mobile-surfaces and tracked-golden-capture; the logic-variable docs and groups, report-fields, generate-surface-registry, src-sql-ledger, consumer-registry and rule-lists page; the surface handbook generator and the system map.
- [ ] #14 Spec records: a new Spec 135 row records the two flags, the section, the entered storeys for pictures and the wild-mistake refusal; Spec 126 gains its dated notes; Spec 136 and the rule map are regenerated.
- [ ] #15 The operator looks at the house question and the form on the phone at 360, 375 and the tablet, and at the six options after an entry.
- [ ] #16 The owed rows of PLAN-556-v3 section 9 are each on an existing card before close (RR-1018).
- [ ] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-144, the prereg and the panel record; the plan review and the output review run as for any regular card.
- [ ] #18 The route refuses a footprint more than the set number of times the lot's effective area (verified, then user, then City) with its own code FOOTPRINT_EXCEEDS_LOT, status 400, details max_sqft and the mock sentence. With no lot area known there is no check. The refusal counts against the daily tries. The ratio is the registered setting house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, read with the other five settings, and the boundary is pinned with its arithmetic and a planted twin.
- [ ] #19 Migration 348 inserts the ratio setting and rewrites the descriptions of house_details_footprint_min_sqft and house_details_footprint_max_sqft to match the seed. It is one transaction with a commented DOWN, written and not applied, with its own test, and it does not touch house_details_entry_enabled. The migration 347 test is amended for the two rewritten descriptions, and the 29 step reports are refreshed in their own commit.
- [ ] #20 The footprint bounds no longer meet: the seed maximum bound of house_details_footprint_min_sqft is 999, below the minimum bound 1000 of house_details_footprint_max_sqft, pinned by a test.
- [ ] #21 The web report draws nothing for the house_details section and lists no renovation option while nothing is stored. A web test renders the page with house_details_open true and false and finds no form control and the same page both ways. No web report file changes.
- [ ] #22 The form's tests plant the report read on (MAXBLD_WEB_LIVE true), in the form already used by the customer read and compute tests. With it off, the read answers nothing and no query runs. The admin preview and the Tracked Lots list read both flags false.
- [ ] #23 C3 is a planned stop on this card, released by the orchestrator and the operator only when six conditions are recorded with evidence: the admin revert is built and folded (task-213); migrations 347 and 348 are applied on dev by the operator's typed GO; this page is built; the task-276 states are settled; the footprint-against-lot limit is built; the report read is live. Then one later migration sets house_details_entry_enabled to 1, and in the same commit the seed maximum bound rises from 0 to 1.
- [ ] #24 The plan carries the checklist stages B to F, item by item, with the plan section that meets each (RR-1242).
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
PLAN-556-v3 (phone only) · task-556 · McFrontend · lane mchousepage556 · board wf2/board, read at 80828ab1e

Board head: 80828ab1e. It records task-557 registered, records only, one commit past d13db4bf8, which held the task-555 fold.

0. HEAD, ORDER, IDS

Card. The house details form at the top of the renovation group, and the six renovation options locked until the details are entered, on the phone report only. The web build is cut by RR-1244, RR-1245, RR-1246 and RR-1255.

Design source. The mock report-phone-v28.html. v29 leaves the form unchanged: a diff of the form, stepper and submit lines shows no difference.

What the lane builds and closes on this card:
- C0 (records)
- C1 (tests red)
- C2 (the work, with the register row FE-74, its test and its red evidence)
- C2b (the step report refresh for migration 348)

The card closes BUILT for those four.

C3, the turn-on, stays on this card as its last step (RR-1221: nothing deferred). It is a planned stop. The orchestrator and the operator release it when six conditions are recorded (section 8), in the form task-555 used for its dev apply:
- a DB job folder;
- an orchestrator rehearsal;
- the operator types the commands and the GO;
- the job log closes;
- the lane commit follows.

Migrations.
- Migration 348 is needed. It adds the new ratio setting and rewrites two setting descriptions (3.4). Grounds:
- The seed loader inserts only. scripts/seeds/apply-logic-variables.js uses ON CONFLICT DO NOTHING, so a seed edit cannot change a description or add a live row's value.
- readHouseDetailsSettings reads the new key while the switch is on. A missing row fails closed (500).
- A second migration, claimed at C3, sets house_details_entry_enabled to 1. Each migration brings its own refresh of the 29 step reports (C2b, C3b).

Order: C0, C1, C2, C2b, then the planned stop, then C3 and C3b.

Ids:
- Claimed for lane mchousepage556: MF-144, FE-74, round-284.
- mig-348 is already claimed. ~/Buildo-scratch/ids/mig-348/owner reads "lane: mchousepage556 (planned)", "claimed 2026-12-21 by the orchestrator at plan stage". Its task line still says "lot ratio and switch"; it needs re-wording to "lot ratio and descriptions".
- The C3 migration number is claimed at C3, not now.
- Card B (mcchips557) holds FE-75, MF-145 and round-286. round-285 belongs to task-555.

1. RULES QUOTED

Rule ids: only RULED ids are cited. Each status cell was re-read at head. Every listed id's cell begins RULED, and none carries "OWED:" or "OWED ->". scripts/analysis/mcbylaws/cite-parse.mjs reads the leading word as the status.

Rulings, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-1255 (:6834) "Let's stick with the phone report." Read with RR-1244 (:6773), RR-1245 (:6778) and RR-1246 (:6785). Phone only: no web form, no web form tests, no host row. The web report and the landing sample keep passing.
- RR-1228 (:6664): the house details are required before any renovation option shows.
- RR-1227 (:6656): the landing sample reflects the actual report.
- RR-1254 (:6829): the Renovate chip shows 6 with a lock. That is Card B's. This card leaves the data ready and builds no chip.
- RR-1240 (:6751) and RR-1241 (:6756, :6757 "the user detail is always correct - unless they make a wild mistake"): the server refuses only a wild mistake (3.4).
- RR-1035 (:5512) "3 Stories: Expand the Envelope should 4 stories not 3": Expand Envelope reads N+1 (3.8).
- RR-1242 (:6761): checklist stages go in the plan (section 12).
- RR-1220 (:6615), RR-1221 (:6620), RR-1238 (:6741): nothing cut, no split. The size ruling expects about 320,000, with a stop at 494,000.
- RR-1235 (:6718): the register row, its test and its red evidence go in one commit whose message names the rule in words. The RR-1236 orchestrator log reads this as covering task-556. That is an orchestrator reading, not a ruling.

Mock lines (report-phone-v28.html):
- :6206-6211 questionHTML:
- heading "Add house details to unlock";
- "Footprint": number input, placeholder "1,020", aria-label "Footprint in square feet", unit "sq ft";
- "Storeys": buttons "Fewer storeys" and "More storeys", and a live output;
- "Basement": None, Unfinished, Finished, with aria-pressed;
- a polite live error line;
- the button "Add details".
- :6783: the stepper rule, half steps between 0.5 and 4. :5929: start 2.
- :6801:
- a footprint not at or above the minimum gives "Enter the footprint in square feet.";
- no basement gives "Choose the basement.".
- :6043: the group row "Existing house".
- :6235 and :6731: the prompt "Add house details to calculate".
- :6717: "the question comes first (RR-1154 item 4)".
- :4885: "const RENO_M = (N) => N + 1;".

Spec 135 rules, all RULED at head:
- FE-05: single source, no maths in the UI.
- FE-07: same declaration everywhere.
- FE-15: proof canaries.
- FE-18: binding rule.
- FE-19: user inputs shared.
- FE-20: conflict rule.
- FE-32: contract binding kind.
- FE-34: one page contract.
- FE-54: a visible state for every failure.
- FE-71: the six renovation sections.
- FE-73: the house details input.

OWED at head, named in words only and kept out of the prereg list:
- the units rule;
- the client-is-glass rule;
- the libraries rule;
- the tunables-are-data rule;
- the accessibility rule.

The plan follows their text anyway. Spec 128 lists five client-side exceptions and says "Anything else computed client-side is a Rule 2 violation". That quote was cited by the route grounder at docs/specs/02-web-admin/128_surface_standard_policy.md:59; I did not re-read it.

2. SCOPE

In:
- In the page table: one section kind, one section, its parts and two flags.
- One page response key, house.
- The read-time flags and the house value in the projection.
- On the customer read paths, the house read.
- The house key carried into the lookup view.
- In the phone renderer: the section, the actions, the device state (an index and the typed text), the POST hook and the refusal mapping.
- On the existing route, the wild-mistake refusal.
- Migration 348 and its 29 step reports.
- The pictures storeys read.
- Goldens, pins and generated outputs.
- Records.
- C3 as a planned stop.

Out (ruled):
- The web form, the web island submit and the web form tests.
- A host-policy row. The phone calls buildo.app (mobile/src/lib/apiClient.ts:14); src/lib/auth/host-policy.ts is not touched.
- A web page state.
- A phone FORM descriptor. bindings.json has no mobile FORM module, so the C-3 conformance gate would go red.
- The Renovate chip.
- Any ad producer.
- The renovation loader after answer() (task-537, LATER).
- Turning the report read on (MAXBLD_WEB_LIVE; 3.3).

3. WHAT IS BUILT

3.1 Page table

Files: scripts/surfaces/_schema/report-page.json, with its schema report-page.schema.json.
- flags: add house_details_open and house_details_entered (103 to 105).
- Schema kind enum: add house_details (12 to 13).
- kinds: a role list for house_details. core.ts:709 refuses a kind without one.
- New section: id house_details, kind house_details, when house_details_open, placed before o7. The FE-71 order is otherwise unchanged.
- Parts, as mock text:
- "Existing house" and the prompt "Add house details to calculate";
- "Add house details to unlock";
- "Footprint", "sq ft", "1,020" and "Footprint in square feet";
- "Storeys", "Fewer storeys" and "More storeys";
- "Basement", "None", "Unfinished" and "Finished";
- "Add details";
- the two error lines, "Enter the footprint in square feet." and "Choose the basement.";
- the failure lines (3.7).
- scripts/surfaces/_schema/report-v2-seed/page-text.json gains the new strings.
- "Footprint", "Storeys" and "Basement" already exist in report-presentation.json `page` (row.footprint, bylaw.target.height_storeys, row.basement; read) and are reused.
- Owed entry R+24 (section o7, task task-556) is removed: owed goes from 39 to 38.
- ad_reno is untouched. An ad section takes no `when`. No producer under src/lib, src/app or mobile/src sends an ad slot value (grep at head). TC7 pins its absence on the new phone state.

3.2 Flags at read time

File: src/lib/report-projection/project.ts. It is not under the no-maths DIRS (src/tests/surfaces/report-no-maths.logic.test.ts:28, read).
- New pure function houseDetailsPageFlags(owner, enabled):
- open: the switch is on and none of the three keys (footprint_m2, storeys, basement) is stored;
- entered: all three are stored;
- any other case: both false.
- A partial set can exist:
- house-details-entry.ts:175 already reports present keys on a partial set;
- the admin revert (task-213) can leave one or two keys active.
With a partial set the six options stay hidden. project.ts:632 reads "if (reno && status === null) shownAs = 'hidden';".
- ProjectInput gains an optional house field: { enabled, owner, storeys_max, footprint_min_sqft }. When it is absent, both flags are false and no house key is sent.
- Response key house (new; PAGE_RESPONSE_KEYS at core.ts:449 goes from 11 to 12):
- sent only when house_details_open is true;
- closed shape: { storeys: [{ value: number, label: string }], start: integer index, footprint_min_sqft: number };
- core checks the shape and refuses a stray key, as for the other keys.
This follows the sides and concepts precedent of task-525.

3.3 Callers, and the read switch

The report read is dark today on the phone as well as the web:
- readCustomerRecord returns null (src/lib/parcels/report-page.ts:62 "if (!MAXBLD_WEB_LIVE) return null;");
- computeLot returns null (src/lib/parcels/report-compute.ts:107);
- readOrComputeLot returns NOTHING (src/lib/parcels/report-record.ts:148);
- the phone lookup goes through readOrComputeLot (src/lib/parcels/lookup-flow.ts:160);
- MAXBLD_WEB_LIVE is false (src/lib/surfaces/maxbld-web.ts:22).

So no lot gets a report page on the phone today, and the form reaches no one until the report read is live.

Owner of the switch. The file's own note (maxbld-web.ts:12) names "row that lands the live report data (MB-44)". Who owns the switch beyond that note is UNVERIFIED. Operator point P3 (section 14).

Wiring:
- src/lib/report-projection/read-stored.ts readStoredRecord (:338). opts gains house?: boolean. Only report-page.ts:66 passes it. tracked.ts:202 passes none, so the Tracked Lots list gets both flags false.
- The function already reads readRecordInputs, whose owner_input holds the active parcel_owner_inputs map (:102-103).
- When house is true it calls readHouseDetailsSettings once. A throw is logged with logError and read as closed (no form), like neighboursOrUnavailable, so the report still serves.
- src/lib/parcels/report-compute.ts computeLot (:162): the same.
- readStoredPage (admin preview, :308) passes no house, so both flags are false. The admin pin at src/tests/admin-report-preview-live.logic.test.ts:553 (flags, hidden, not_evaluated, page, values) holds.
- src/lib/parcels/lookup-flow.ts copies house into the view beside concepts and sides (:179-183 form).
- src/app/api/parcels/lookup/types.ts ReportPageViewSchema (:211) gains house, optional and strict. So does mobile/src/lib/schemas.ts ReportPageViewSchema (:435).
- After a POST the owner input stamp moves (read-stored.ts:89-97). The stored record is then stale, and the lookup recomputes (compute true when not fast).

Tests plant the read switch true, in the getter form already used at src/tests/customer-report-read.logic.test.ts:30-32 and src/tests/customer-report-compute.logic.test.ts:36-38. vi.doMock at src/tests/maxbld-web-pages.logic.test.ts:114 is the one-off form.

3.4 Wild mistake (operator point P1; ratio 3 recommended)

The refusal:
- Refuse when footprint_m2 is greater than R × the effective lot area.
- The lot area is effectiveLotSize: verified, then user, then City (src/lib/parcels/lot-size-entry.ts:234 "FE-20: a verified source > the active user entry > the City value").
- It is read through readLotSizeRead(client, parcel_id), which takes a Queryable (:213). It runs on the transaction client inside insertHouseDetailsEntry, after the 404 and 409 checks and before the INSERT. When no lot area is known, there is no check.
- The check runs after the rate limit (route.ts:91). A wild refusal therefore uses one of the daily tries, as a 409 does.

The setting: house_details_footprint_lot_ratio_max, default 3, bounds 1 to 10, group "MaxBLD Report".
- Basis: the sibling user_lot_size_city_ratio_max already treats a true lot up to 3 times the record as plausible (seed: default 3, bounds 1.5 to 10).
- In one sentence: "A footprint more than 3 times the lot's area is refused as a mistake; below that, whatever you type is taken as right."
- A different ratio changes only the seed default, the 348 value and the TC3 boundary numbers.

The refusal reply:
- code FOOTPRINT_EXCEEDS_LOT, status 400, details { max_sqft };
- max_sqft = floor(R × lot_m2 / 0.09290304), formatted;
- message: the mock sentence "Enter the footprint in square feet.", as FOOTPRINT_NOT_ALLOWED already uses at house-details-entry.ts:128;
- the code stays distinct from FOOTPRINT_NOT_ALLOWED.

The key joins:
- HOUSE_DETAILS_SETTING_KEYS (5 to 6);
- the contract settings in scripts/surfaces/_schema/house-details-entry-contract.json;
- the route OUTCOME map at route.ts:33 (footprint_exceeds_lot);
- the census contracts entry, the contract descriptor and the 127 pages.

Bound overlap and descriptions:
- Bounds come from the seed alone (house-details-entry.ts:58 boundsOf). house_details_footprint_min_sqft narrows its max bound from 1000 to 999.
- Its description changes "Bounds 1 to 1000" to "Bounds 1 to 999".
- house_details_footprint_max_sqft's description says "No check against the City lot area is made (the operator decides that limit before the switch is turned on)". That becomes false, so it is rewritten to name the lot ratio check.
- Migration 348 carries one UPDATE per rewritten description, guarded with IS DISTINCT FROM.
- The 347 test is amended, because it compares 347's descriptions to the live seed byte for byte (src/tests/migration-347-house-details-settings.infra.test.ts:17 reads the seed, :36 compares). For the two rewritten keys it stops comparing to the seed. Instead it asserts that 347's text differs from the seed, and the 348 test asserts that 348 carries the seed text.
- Migration 347 itself is not edited (applied on dev; 3.12).
- At the defaults (100 and 9999) the settings read does not throw today. The overlap could throw only if an admin set both values to 1000. The narrowing removes that case.

3.5 Stepper (AC6): the server lists, the phone indexes
- The projection builds house.storeys from the contract's storeys_step (0.5, read) and the live house_details_storeys_max (4): 0.5, 1, 1.5, … up to the maximum, each with a server-formatted label. It also sends house.start, the index of 2 (mock :5929); 2 joins the contract as storeys_start.
- The phone holds only the selected index:
- Fewer moves to the previous item and More to the next;
- the ends disable by comparing the index with 0 and with the last index;
- the POST sends the item's value.
- There is no addition and no literal 0.5 or 4 on the phone. The no-maths lock scans ReportBinding.tsx, ReportPageHost.tsx and SurfaceRenderer.tsx, which are listed in bindings.json modules (read). Allowed numbers there are 0 and 1 only (lock :39). Index ±1 and the 0 comparison are within that.

3.6 Phone renderer
- mobile/src/components/surfaces/ReportBinding.tsx gains case 'house_details' before the throwing default (:786). It places Text, Input, Button and View.
- Every part must be placed, or picker().done() throws (:181).
- Touch targets come from bindings.json: Button min-h-[48px], Input min-h-[44px].
- The input's accessibilityLabel is "Footprint in square feet".
- The choices carry accessibilityState { selected }.
- The storeys label and the error line are polite live regions.
- mobile/src/components/surfaces/SurfaceRenderer.tsx: five ReportActions (type at :75-96), each with a case in the closed action switch:
- house_footprint (onChangeText);
- house_fewer and house_more (onPress);
- house_basement { value } (onPress);
- house_submit (onPress).
- mobile/src/components/surfaces/ReportPageHost.tsx holds the device state through the hook: typed text, storeys index, basement, busy and the failure kind.

3.7 Phone POST and failures

New file mobile/src/hooks/useHouseDetails.ts:
- useMutation and fetchWithAuth.
- POST /api/parcels/house-details with { parcel_id, footprint_sqft, storeys: the item's value, basement: lowercase word }.
- On 200, invalidate ['parcel-lookup', parcelId] (useParcelLookup.ts:118).
- Never re-post after a 409 or a 429: the button stays disabled and the line shows.
- Typed-text parsing (Number) happens here only.
- The empty-or-below-minimum check compares with house.footprint_min_sqft, a value, never the literal 100.
- mobile/src/hooks is outside the chk3 component globs (docs/reports/policy/policy-config.json, read).

mobile/src/lib/errors.ts and apiClient.ts:
- A 429 already throws RateLimitError (apiClient.ts:42-44) and maps to its line; no new type.
- Offline is the existing NetworkError (errors.ts:68).
- For 400, 404 and 409 the generic path keeps at most 120 raw characters, so it loses the code. A new HouseDetailsRefusalError(status, code) is parsed from the envelope for the route's closed code list: FOOTPRINT_NOT_ALLOWED, BASEMENT_REQUIRED, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND (route.ts:33-38, read), plus FOOTPRINT_EXCEEDS_LOT.
- Server text is never shown, only page texts.

Lines, copied from scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json:
- 400 FOOTPRINT: "Enter the footprint in square feet."
- 400 BASEMENT: "Choose the basement."
- 409: state.hit.
- 401 and 403: "Sign in again to add the house details."
- offline: "You are offline. Add the house details when the connection returns."
- 404 and 500: "The house details were not saved. Check the footprint, the storeys and the basement and try again."
- 429: operator point P2. Until ruled, the error line above. Recommended new text: "Too many tries today. Try again tomorrow." A different answer changes only one page text and its pin.

mobile/src/lib/schemas.ts gains the 200 response schema.

3.8 Pictures
- File: src/lib/report-projection/pictures.ts. pictureFactsOf is at :62 and is called from project.ts:858.
- Today o9 to o13 carry no side.storeys binding: their only storeys part is a row label (read). So storeysOf returns null for them.
- After the change, when the details are entered:
- o9, o11, o12 and o13 read the entered storeys rounded up to the whole storey (1.5 gives 2);
- o10 (Expand Envelope, renovation_expand) reads that number plus 1 (RR-1035; mock :4885);
- o7 keeps reno_back_storeys.
- The picture clamp already exists. STOREY_SETS comes from scripts/surfaces/_schema/report-images.json storey_sets = [2, 3, 4] (pictures.ts:29). clampStoreys (:36-43) maps below 2 to 2 and above 4 to 4.
- Pinned cases for o10:
- entered 3.5: 4 + 1 = 5, clamped to 4;
- entered 4: 5, clamped to 4;
- entered 1: 2, picture 2;
- entered 2: 3.
- The rounding and the +1 are on the server.

3.9 Landing sample

The flags fill gains house_details_entered true and house_details_open false (47 to 49 keys). The section is not drawn and the six options draw as today (RR-1227). It is regenerated by report-page-capture.ts; its fingerprint hashes report-page.json (PAGE_FP_FILES, scripts/surfaces/report-checks.mjs:26).

3.10 Web: unchanged, traced, and pinned
- src/components/report/ReportPage.tsx :719 switch (s.kind); the default at :844 returns null.
- With the form hidden and nothing stored, the six options are hidden (project.ts:632). Web users therefore get neither form nor options; that is not a breakage.
- The public web report is off ("(maxbld)/parcel-tool/[parcelId]/page.tsx":18).
- New test in src/tests/surfaces/report-page.ui.test.tsx: render the web page with house_details_open true and then false. Assert no form control and no o9 to o13 in either case, and that the two renders are equal.
- ReportPageToggles.tsx is not touched.

3.11 Goldens
- PAGE_STATES stays at 10 (report-page-capture.ts:34).
- MOBILE_PAGE_STATES (:184) gains page_house_details_open (7 to 8): the page_v21 transform with flag house_details_open true, a house value and renovation_section null. The same in mobile/__tests__/reportScreens.golden.test.ts:28.

3.12 C3, the turn-on (planned stop; two switches)
- "Turning the entry on" means only house_details_entry_enabled: a new migration sets its value to 1 (UPDATE guarded IS DISTINCT FROM), and in the same commit the seed max bound goes from 0 to 1. Value and bound move together.
- The switch reads on only when its value is 1 and inside the seed bounds (house-details-entry.ts:78).
- I found no other check comparing a stored value with seed bounds:
- the control-panel configs route holds no bound comparison (read);
- parcel-lookup.ts:150 checks its own keys only.
- Even after C3 the form reaches no one until the report read is live (3.3).
- Migration 347 says in its comment that task-556 "raises the seed max under its five conditions" (:4). That now needs a migration and six conditions. The Spec 126 dated note records this; 347 is applied and is not edited.

4. PER-FILE CHANGES

4.1 Hand-edited
- scripts/surfaces/_schema/report-page.json
- scripts/surfaces/_schema/report-page.schema.json
- scripts/surfaces/_schema/report-v2-seed/page-text.json
- scripts/surfaces/_schema/house-details-entry-contract.json
- scripts/seeds/logic_variables.json: the new key, the 999 bound and the two descriptions; the switch max at C3 only.
- migrations/348_house_details_lot_ratio.sql
- src/lib/surfaces/report/core.ts: PAGE_RESPONSE_KEYS and the house shape check.
- src/lib/report-projection/project.ts
- src/lib/report-projection/pictures.ts: only if the o10 +1 sits there rather than in project.ts.
- src/lib/report-projection/read-stored.ts
- src/lib/parcels/report-page.ts: opts house true.
- src/lib/parcels/report-compute.ts
- src/lib/parcels/lookup-flow.ts
- src/app/api/parcels/lookup/types.ts
- src/lib/parcels/house-details-entry.ts
- src/app/api/parcels/house-details/route.ts
- src/app/api/parcels/house-details/types.ts
- mobile/src/components/surfaces/ReportBinding.tsx
- mobile/src/components/surfaces/SurfaceRenderer.tsx
- mobile/src/components/surfaces/ReportPageHost.tsx
- mobile/src/hooks/useHouseDetails.ts (new)
- mobile/src/lib/apiClient.ts
- mobile/src/lib/errors.ts
- mobile/src/lib/schemas.ts
- scripts/surfaces/report-page-capture.ts
- scripts/surfaces/_schema/census/contracts.json
- scripts/surfaces/_schema/census/web-product.json
- scripts/surfaces/_schema/converted-surfaces.json
- scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json
- scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json: only if P2 is ruled before C2.
- Records:
- Spec 126 dated note at §11a.9 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:903);
- Spec 135 row FE-74 and the next free id;
- Spec 55 (docs/specs/01-pipeline/55_source_parcels.md).

4.2 Regeneration order (flags and every file written)
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write
 - writes scripts/surfaces/_schema/report-v2.decl.json, report-v2.rulings.json, report-v2-seed/catalogue-fields.json and report-presentation.json (outFiles :618-620, :753);
 - then --check.
2. node scripts/analysis/report-schema.mjs --write
 - writes the decl outputs: docs/reference/maxbld-report-v2-schema.md, maxbld-report-v2.schema.json, maxbld-report-v2.types.ts and maxbld-report-v2.sample.json;
 - then --check.
3. npx tsx scripts/surfaces/report-capture.ts
 - writes every golden under src/tests/fixtures/surfaces/report/: FP_FILES includes report-presentation.json, so every fingerprint moves (report-checks.mjs:22-25);
 - then --check.
4. npx tsx scripts/surfaces/report-page-capture.ts
 - writes the 40 page goldens in src/tests/fixtures/report-page/ and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json;
 - then --check.
5. The phone golden test mobile/__tests__/reportScreens.golden.test.ts with REPORT_PROPS_WRITE=1 (:32)
 - writes the 8 src/tests/fixtures/report-page/props/page_*.mobile.json;
 - then again without the variable, which must pass.
6. node scripts/surfaces/emit-mobile-surfaces.mjs --check
 - check only: no report golden is among the mobile surfaces (mobile/__tests__/fixtures/surfaces holds 7 goldens.json files, none for the report);
 - stop if it is stale.
7. node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check
 - check only.
8. node scripts/generate-logic-vars-docs.mjs (npm run logic-vars-docs)
 - writes docs/reference/logic-variables-registry.md;
 - then --check.
9. node scripts/generate-logic-variable-groups.mjs (npm run logic-var-groups)
 - writes src/features/admin-controls/generated/logic-variable-groups.json;
 - then --check.
10. node scripts/analysis/report-fields.mjs --write
  - writes docs/reference/maxbld-report-field-inventory.md and .json;
  - then --check.
11. node scripts/violations/generate-surface-registry.mjs
  - with no flag it writes docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md (main :1593, --check :1605);
  - then --check.
12. node scripts/analysis/src-sql-ledger.mjs --write
  - writes scripts/steps/_schema/src-sql-ledger.json;
  - then --check.
13. node scripts/analysis/gates/consumer-registry.mjs --write
  - writes scripts/steps/_schema/consumer-registry.json (:1091).
14. node scripts/analysis/rule-lists.mjs page --write
  - writes docs/reports/generated/rule-lists-by-kind.md;
  - then page --check;
  - scripts/analysis/rule-lists.json moves only if a row is added, as task-555 did.
15. node scripts/surfaces/generate-surface-handbook.mjs --write
  - writes scripts/surfaces/_schema/surface-rule-map.json and docs/specs/02-web-admin/136_mcfrontend_handbook.md;
  - then --check.
16. npm run system-map
  - writes docs/specs/00-architecture/00_system_map.md.

4.3 Step report refresh (C2b; C3b the same, for the C3 migration)

Form of 83aa24a3c:
- Each report is run alone: step-validate --step=<slug> --fast --write. No --all, no database.
- Row 1 (migrations count) moves 327 to 328 for 348, and 328 to 329 at C3. Row 52 moved in 83aa24a3c; that it moves again is UNVERIFIED.
- The 29 paths are listed in section 13.

4.4 Must not move (traced by reading)
- src/components/report/ReportPage.tsx and ReportPageToggles.tsx (3.10).
- src/lib/auth/host-policy.ts.
- PAGE_STATES 10: src/tests/surfaces/report-gallery.logic.test.ts:112 expects 10. backlog-fold.logic.test.ts:90 uses its own fixture of 8.
- migrations/347_house_details_entry_settings.sql. Its test changes only as stated in 3.4.
- tracked goldens (S-072).
- user_lot_size_entry_enabled.
- the admin preview response keys.

5. TESTS FIRST, AND THE PIN TABLE

TC1. src/tests/report-house-details-flags.logic.test.ts (new). houseDetailsPageFlags over switch {off, on} × stored keys:
- the empty set;
- each single key (footprint_m2, storeys, basement);
- each pair;
- all three.
That is 8 owner states × 2 = 16 rows.
- Off: all false.
- On:
- empty gives open true and entered false;
- any single key or pair gives both false;
- all three gives open false and entered true.
- Twin: a planted "two of three opens" function goes red on the pair rows.

TC2. src/tests/customer-report-read.logic.test.ts and src/tests/customer-report-compute.logic.test.ts.
- With the read switch planted true (getter form):
- house true and the entry switch on with nothing stored: open, plus the house value;
- a settings throw: logged, both flags false, page served.
- tracked.ts with no opts: false and false.
- With the read switch false: null, no query.
- src/tests/admin-report-preview-live.logic.test.ts: the admin read gives false and false and the :553 keys.

TC3. src/tests/house-details-entry.logic.test.ts and src/tests/parcels-house-details-route.infra.test.ts.
- Lot 300 m², R 3: limit 900 m². 900 / 0.09290304 = 9687.6, so max_sqft is 9687.
- 9688 sq ft = 900.06 m²: refused, FOOTPRINT_EXCEEDS_LOT.
- 9687 sq ft = 899.97 m²: accepted.
- No lot area: accepted.
- Order: a verified City area outranks a user entry; a user entry outranks an unverified City area.
- The refusal counts against the daily limit: the sixth call after five refusals gives 429.
- The reads use the transaction client.
- Twin: planted R 2 gives 600 / 0.09290304 = 6458.3, so the boundary moves to 6458.
- src/tests/property/house-details.property.test.ts: below the ratio is never refused.

TC4. Settings and migrations.
- src/tests/migration-348-house-details-lot-ratio.infra.test.ts (new):
- exactly one INSERT of the new key, ON CONFLICT DO NOTHING, value and description byte-equal to the seed;
- exactly two UPDATEs, of the descriptions of the min and max footprint keys, each IS DISTINCT FROM guarded and byte-equal to the seed;
- no UPDATE of house_details_entry_enabled;
- one transaction, DOWN comment-only, "WRITTEN, NOT APPLIED";
- RED twins for each.
- src/tests/migration-347-house-details-settings.infra.test.ts: the 3.4 amendment, with a RED twin.
- src/tests/control-panel.logic.test.ts: the key list at :286 gains the key.
- The six keys equal the contract settings. The min max bound (999) is below the max min bound (1000).

TC5. mobile/__tests__/reportPage.behaviour.test.tsx on page_house_details_open:
- every part placed, with the mock labels and placeholder;
- the 44/48 floors;
- Fewer disabled at index 0 and More at the last index;
- the start index shows "2";
- an empty footprint, or one below house.footprint_min_sqft, shows the mock sentence with no POST;
- choices carry selected state.

TC6. mobile/__tests__/useHouseDetails.test.ts (new), mobile/__tests__/apiClient.test.ts, mobile/__tests__/schemas.test.ts:
- 200 invalidates the lookup;
- 400 FOOTPRINT_EXCEEDS_LOT shows the page line, not the server text;
- 409 and RateLimitError disable resubmit;
- 401 shows the sign-in line;
- NetworkError shows the offline line;
- 500 shows the error line;
- house parses strictly.

TC7. src/tests/surfaces/report-page.logic.test.ts and src/tests/surfaces/web-landing.logic.test.ts:
- R+24 is gone;
- the section sits before o7;
- ad_reno is absent on page_house_details_open;
- the landing flags hold both keys and the six options draw.

TC8. src/tests/report-pictures.logic.test.ts and src/tests/report-pictures.property.test.ts:
- the 3.8 cases;
- o7 unchanged;
- nothing entered keeps null.

TC9. src/tests/surfaces/report-page.ui.test.tsx: the web pin of 3.10.

Pin table (file:line, prior to new, arithmetic or source):

| File:line | Prior → new | Arithmetic or source |
|---|---|---|
| src/tests/surfaces/report-page.logic.test.ts:227 PINNED_OWNERS | 7 → 6 | drop task-556; R+24 was its only owed entry |
| src/tests/surfaces/report-page.logic.test.ts:348 and :350 (owed length) | 39 → 38 | 39 − 1 |
| src/tests/surfaces/report-page.logic.test.ts:1460 | 47 → 48 | counts the 40 page goldens plus props files starting with page_ (:1455-1456): today 40 + 7 = 47; after, 40 + 8 = 48 |
| flags list | 103 → 105 | 103 + 2 |
| schema kind enum | 12 → 13 | |
| core.ts:449 PAGE_RESPONSE_KEYS | 11 → 12 | no test pins its length (grep) |
| report-page-capture.ts:184 and reportScreens.golden.test.ts:28 | 7 → 8 | |
| HOUSE_DETAILS_SETTING_KEYS and the contract settings | 5 → 6 | |
| control-panel.logic.test.ts:286 list | +1 key | |
| landing flags fill | 47 → 49 | 47 + 2 |
| Spec 135 next free id | FE-74 → FE-75 | |
| queue next free id | MF-144 → MF-145 | |
| step reports row 1 | 327 → 328 (C2b); 328 → 329 (C3b) | |

6. LOCKS STRICTER THAN THE OPERATOR'S WORDS
- A partial set reads neither open nor entered (3.2), pinned in TC1.
- The phone shows page texts, never server text.
- No re-post after a 409 or a 429.
- The footprint minimum is sent as a value (house.footprint_min_sqft). There is no literal 100 on the phone, and the storeys come as a list with no step arithmetic (3.5).

7. COMMITS

C0, records alone:
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json (round 284; rules list FE-05, FE-07, FE-15, FE-18, FE-19, FE-20, FE-32, FE-34, FE-54, FE-71, FE-73);
- docs/reports/panels/MF-144.json;
- the card change, made by the card tool.
- These are the two commit-0 paths, in the form of 826284bb2. No queue file.

C1, tests red: TC1 to TC9. Red evidence in docs/reports/red-evidence/MF-144/c1-red.txt.

C2, everything else in 4.1 and 4.2. It includes the register row FE-74 in docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, its test and docs/reports/red-evidence/MF-144/c2-red.txt, all in this one commit (RR-1235). Message:
"feat(126_maxbld_surface_standard): MF-144 C2, the house details form on the phone report, with the rule that the six renovation options stay locked until the house details are entered and the server refuses only a footprint more than the set number of times the lot's area (task-556)"
Trailers: Task: task-556 and McFrontend-Task: MF-144.

C2b:
"docs(124a_step_standard_policy_appendix): task-556 step report refresh after migration 348: 29 step reports, rows 1 and 52, generated"
Trailers: Spec-diff N-A, Task, McFrontend-Task.

Planned stop: section 8.

C3:
- the turn-on migration (number claimed at C3) and its test;
- the seed max bound of house_details_entry_enabled from 0 to 1, with its description;
- the regenerated logic-variable docs and groups.

C3b: the 29 step reports again, count 328 to 329.

Permission fallback: if a hook refuses a commit, stop and report; never bypass it.

8. DATABASE SCHEDULE AND HAND-OFFS

Migration 348 is written in the 347 form: "WRITTEN, NOT APPLIED", one transaction, DOWN commented. It holds:
- INSERT house_details_lot_ratio_max (value 3), ON CONFLICT DO NOTHING;
- two description UPDATEs, guarded with IS DISTINCT FROM.

DB job ~/Buildo-scratch/dbjobs/MF144-348, in the form of MF143-347:
- blocks c1 to c4;
- an orchestrator rehearsal;
- the operator types the commands and GO;
- job.log closes;
- then the lane's commit.
The lane writes the job constants with NEED_APPLIED, holding only what 348 needs. The orchestrator writes queue row MF-144 naming 348 (the queue check refuses an unnamed migration). Migration 347 is applied on dev: ~/Buildo-scratch/dbjobs/MF143-347/dev/job.log closed at 2026-12-21 13:11:22.

C3 release. The orchestrator records all six conditions with evidence, and the operator types GO for the C3 job:
1. task-213, the admin revert, is built and folded. LATER at head.
2. Migrations 347 and 348 are applied on dev. 347 is done; 348 follows C2b.
3. This page is built (C2 folded).
4. task-276's states are settled. WAITS at head.
5. The footprint-against-lot limit is built (C2; RR-1241).
6. The report read is live: MAXBLD_WEB_LIVE true (maxbld-web.ts:22), owner per P3.

9. OWED ROWS
- Removed: R+24 (o7, task-556).
- Added: an owed note for the first ad-producer card. ad_reno must stay null on the form state; which card that is is unresolved.
- Added: the 429 sentence, if P2 is not ruled by C2.

10. READERS (one per line)
- src/tests/customer-report-read.logic.test.ts: TC2; the switch getter at :30-32.
- src/tests/customer-report-compute.logic.test.ts: TC2.
- src/tests/admin-report-preview-live.logic.test.ts: :553 holds.
- src/tests/parcels-lookup-page.logic.test.ts, src/tests/parcel-lookup.infra.test.ts and src/tests/consumer-parcel-lookup.infra.test.ts: the house key carried through lookup-flow (UNVERIFIED whether any of them pins the view keys exactly; read at build).
- src/tests/surfaces/report-page.logic.test.ts: :227, :348, :350, :1460.
- src/tests/surfaces/report-gallery.logic.test.ts:112: unchanged.
- src/tests/surfaces/web-landing.logic.test.ts: the sample flags.
- src/tests/surfaces/report-page.ui.test.tsx: TC9, and must otherwise stay green.
- src/tests/surfaces/report-no-maths.logic.test.ts: scans the three binding modules; no arithmetic is added there.
- src/tests/report-pictures.logic.test.ts and src/tests/report-pictures.property.test.ts: TC8.
- src/tests/report-compute-owner-input.logic.test.ts and src/tests/report-compute-phases.logic.test.ts: ProjectInput gains an optional key only.
- src/tests/house-details-entry.logic.test.ts, src/tests/parcels-house-details-route.infra.test.ts, src/tests/property/house-details.property.test.ts, src/tests/control-panel.logic.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcel-tool-gate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts and src/tests/surfaces/admin-media.golden.test.ts: the sixth key and the new code (the task-555 set).
- mobile/__tests__/reportScreens.golden.test.ts: :28 and :32.
- mobile/__tests__/reportPage.behaviour.test.tsx and mobile/__tests__/semiQuestionPage.behaviour.test.tsx: ReportPageHost.
- mobile/__tests__/apiClient.test.ts and mobile/__tests__/schemas.test.ts: TC6.
- READERS-556-tool-output.txt is stale: it was run before the task-555 fold, on 169 paths. The orchestrator re-runs it on the section 13 line.

11. SIZE BY GROUP

Counting rule: paths under scripts/analysis/rule-lists.json `exempt` (all fixtures, reviews and lane records) are not counted. Figures are PROPOSED.

| Group | Estimate |
|---|---|
| Code and sample (PHONE-FIRST row) | 46,500 |
| Page-table group | 11,000 |
| Small data: seed, contract, census, descriptors, inventory | 10,500 |
| Migration 348 | 4,000 |
| Spec records | 48,900 |
| Schema md: report-v2 outputs | 13,500 |
| Records: prereg, panel, red evidence | 45,000 |
| 29 step reports (C2b) | 6,000 |
| Tests (see below) | 98,000 |
| **Counted subtotal** | **283,400** |

Tests, file by file:

| Test file | Estimate |
|---|---|
| report-house-details-flags (new) | 9,000 |
| customer-report-read | 6,000 |
| customer-report-compute | 3,000 |
| admin-report-preview-live | 1,500 |
| house-details-entry.logic | 8,000 |
| parcels-house-details-route.infra | 6,000 |
| house-details.property | 3,000 |
| migration-348 (new) | 7,000 |
| migration-347 amendment | 2,000 |
| control-panel | 500 |
| report-page.logic | 8,000 |
| web-landing.logic | 2,000 |
| report-pictures logic and property | 5,000 |
| report-page.ui | 3,000 |
| reportPage.behaviour | 12,000 |
| useHouseDetails (new) | 9,000 |
| apiClient | 2,000 |
| schemas | 1,500 |
| reportScreens.golden | 500 |
| surface-conformance and surface-validate | 1,000 |
| parcels-lookup-page | 3,000 |
| consumer-parcel-lookup | 3,000 |
| semiQuestionPage | 2,000 |

The C3 group (the C3 migration and test, the seed line, the docs regeneration, the C3b reports) is about 20,000 more.

Total about 303,400 against the ruled 320,000 expected. The ruled figure stands as the better estimate: task-555 ran over its estimate (the size ruling gave 250,000; its final count is UNVERIFIED). The 494,000 stop stands: the count is run at C2, and above 494,000 the lane stops.

12. CHECKLIST (letters and numbers as in PRE-PLAN-CHECKLIST.txt)

Stage A, stated by the orchestrator:

| Item | State |
|---|---|
| A1 | sized |
| A2 | readers gathered |
| A3 | ids MF-144, FE-74 and round-284 claimed; mig-348 claimed (section 0) |
| A4, A5 | as stated in the checklist file |

Stages B to F:

| Item | Satisfied by |
|---|---|
| B1 | §0, §2, §4.1 (card, scope, files read) |
| B2 | §1 (rules quoted with line cites) |
| B3 | §5 (tests first, pin table with arithmetic) |
| B4 | §4.2 (generators, order, flags, outputs) |
| B5 | §13 (plain real paths only) |
| B6 | §3.10, §4.4 (does-not-change traced) |
| B7 | §7 C2 (RR-1235 one commit) |
| B8 | §5 pin table |
| B9 | §1 (RULED ids only, re-read at head) |
| B10 | §0, §4.3, §7, §8, §11, §13 (a migration brings the 29 reports; DB job constants with NEED_APPLIED by the lane) |
| ADDED, bound overlap | §3.4 (999, description UPDATE, 347 test amendment) |
| C1 | §7 C1 red recorded |
| C2 | §7 C2 green with every 4.2 check clean |
| C3 | phone typecheck and phone tests (§5 TC5, TC6) |
| C4 | web suite green, with TC9 the only web test edit (§3.10) |
| C5 | no-maths and chk3 clean (§3.5, §3.7) |
| C6 | size count against 494,000 (§11) |
| D1 | one reviewer, up to four passes (size ruling) |
| D2 | the grounder re-executes every claim |
| D3 | planted twins red (§5) |
| D4 | layout at 360, 375 and tablet (column cap 430 px, reportPage.ts:66) |
| D5 | the fifteen strings re-checked against the mock (§3.1) |
| E1 to E6 | the fold per protocol, including C2b and the MF144-348 job evidence (§8) |
| F1 | the C3 release on the six conditions (§3.12, §8) |

13. FILES LINE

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
- scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json
- docs/reports/panels/MF-144.json
- migrations/348_house_details_lot_ratio.sql
- src/lib/surfaces/report/core.ts
- src/lib/report-projection/project.ts
- src/lib/report-projection/pictures.ts
- src/lib/report-projection/read-stored.ts
- src/lib/parcels/report-page.ts
- src/lib/parcels/report-compute.ts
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
- docs/reports/red-evidence/MF-144/c1-red.txt
- docs/reports/red-evidence/MF-144/c2-red.txt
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
- src/tests/surfaces/report-page.logic.test.ts
- src/tests/surfaces/report-page.ui.test.tsx
- src/tests/surfaces/web-landing.logic.test.ts
- src/tests/surfaces/surface-conformance.logic.test.ts
- src/tests/surfaces/surface-validate.logic.test.ts
- mobile/__tests__/reportPage.behaviour.test.tsx
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx
- mobile/__tests__/useHouseDetails.test.ts
- mobile/__tests__/apiClient.test.ts
- mobile/__tests__/schemas.test.ts
- mobile/__tests__/reportScreens.golden.test.ts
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
- src/tests/fixtures/report-page/entered_used.admin.json
- src/tests/fixtures/report-page/entered_used.mobile.json
- src/tests/fixtures/report-page/entered_used.pdf.json
- src/tests/fixtures/report-page/entered_used.web.json
- src/tests/fixtures/report-page/entered.admin.json
- src/tests/fixtures/report-page/entered.mobile.json
- src/tests/fixtures/report-page/entered.pdf.json
- src/tests/fixtures/report-page/entered.web.json
- src/tests/fixtures/report-page/entry_off.admin.json
- src/tests/fixtures/report-page/entry_off.mobile.json
- src/tests/fixtures/report-page/entry_off.pdf.json
- src/tests/fixtures/report-page/entry_off.web.json
- src/tests/fixtures/report-page/gallery.admin.json
- src/tests/fixtures/report-page/gallery.mobile.json
- src/tests/fixtures/report-page/gallery.pdf.json
- src/tests/fixtures/report-page/gallery.web.json
- src/tests/fixtures/report-page/lot_view_drawn.admin.json
- src/tests/fixtures/report-page/lot_view_drawn.mobile.json
- src/tests/fixtures/report-page/lot_view_drawn.pdf.json
- src/tests/fixtures/report-page/lot_view_drawn.web.json
- src/tests/fixtures/report-page/lot_view_edges.admin.json
- src/tests/fixtures/report-page/lot_view_edges.mobile.json
- src/tests/fixtures/report-page/lot_view_edges.pdf.json
- src/tests/fixtures/report-page/lot_view_edges.web.json
- src/tests/fixtures/report-page/lot_view_shape.admin.json
- src/tests/fixtures/report-page/lot_view_shape.mobile.json
- src/tests/fixtures/report-page/lot_view_shape.pdf.json
- src/tests/fixtures/report-page/lot_view_shape.web.json
- src/tests/fixtures/report-page/lot_view_unevaluated.admin.json
- src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json
- src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json
- src/tests/fixtures/report-page/lot_view_unevaluated.web.json
- src/tests/fixtures/report-page/renovation.admin.json
- src/tests/fixtures/report-page/renovation.mobile.json
- src/tests/fixtures/report-page/renovation.pdf.json
- src/tests/fixtures/report-page/renovation.web.json
- src/tests/fixtures/report-page/v21.admin.json
- src/tests/fixtures/report-page/v21.mobile.json
- src/tests/fixtures/report-page/v21.pdf.json
- src/tests/fixtures/report-page/v21.web.json
- src/tests/fixtures/report-page/props/page_all_null.mobile.json
- src/tests/fixtures/report-page/props/page_gallery.mobile.json
- src/tests/fixtures/report-page/props/page_no_ad.mobile.json
- src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json
- src/tests/fixtures/report-page/props/page_option_hidden.mobile.json
- src/tests/fixtures/report-page/props/page_renovation.mobile.json
- src/tests/fixtures/report-page/props/page_v21.mobile.json
- src/tests/fixtures/report-page/props/page_house_details_open.mobile.json
- src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json
- src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json
- src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json
- src/tests/fixtures/surfaces/report/ad_slot_absent.web.json
- src/tests/fixtures/surfaces/report/ad_slot_present.admin.json
- src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json
- src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json
- src/tests/fixtures/surfaces/report/ad_slot_present.web.json
- src/tests/fixtures/surfaces/report/at_least.admin.json
- src/tests/fixtures/surfaces/report/at_least.mobile.json
- src/tests/fixtures/surfaces/report/at_least.pdf.json
- src/tests/fixtures/surfaces/report/at_least.web.json
- src/tests/fixtures/surfaces/report/error.admin.json
- src/tests/fixtures/surfaces/report/error.mobile.json
- src/tests/fixtures/surfaces/report/error.pdf.json
- src/tests/fixtures/surfaces/report/error.web.json
- src/tests/fixtures/surfaces/report/images_empty.admin.json
- src/tests/fixtures/surfaces/report/images_empty.mobile.json
- src/tests/fixtures/surfaces/report/images_empty.pdf.json
- src/tests/fixtures/surfaces/report/images_empty.web.json
- src/tests/fixtures/surfaces/report/images_present.admin.json
- src/tests/fixtures/surfaces/report/images_present.mobile.json
- src/tests/fixtures/surfaces/report/images_present.pdf.json
- src/tests/fixtures/surfaces/report/images_present.web.json
- src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json
- src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json
- src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json
- src/tests/fixtures/surfaces/report/loading_checked_gated.web.json
- src/tests/fixtures/surfaces/report/loading_checked.admin.json
- src/tests/fixtures/surfaces/report/loading_checked.mobile.json
- src/tests/fixtures/surfaces/report/loading_checked.pdf.json
- src/tests/fixtures/surfaces/report/loading_checked.web.json
- src/tests/fixtures/surfaces/report/loading.admin.json
- src/tests/fixtures/surfaces/report/loading.mobile.json
- src/tests/fixtures/surfaces/report/loading.pdf.json
- src/tests/fixtures/surfaces/report/loading.web.json
- src/tests/fixtures/surfaces/report/miss.admin.json
- src/tests/fixtures/surfaces/report/miss.mobile.json
- src/tests/fixtures/surfaces/report/miss.pdf.json
- src/tests/fixtures/surfaces/report/miss.web.json
- src/tests/fixtures/surfaces/report/not_buildable.admin.json
- src/tests/fixtures/surfaces/report/not_buildable.mobile.json
- src/tests/fixtures/surfaces/report/not_buildable.pdf.json
- src/tests/fixtures/surfaces/report/not_buildable.web.json
- src/tests/fixtures/surfaces/report/not_evaluated.admin.json
- src/tests/fixtures/surfaces/report/not_evaluated.mobile.json
- src/tests/fixtures/surfaces/report/not_evaluated.pdf.json
- src/tests/fixtures/surfaces/report/not_evaluated.web.json
- src/tests/fixtures/surfaces/report/not_modelled.admin.json
- src/tests/fixtures/surfaces/report/not_modelled.mobile.json
- src/tests/fixtures/surfaces/report/not_modelled.pdf.json
- src/tests/fixtures/surfaces/report/not_modelled.web.json
- src/tests/fixtures/surfaces/report/not_permitted.admin.json
- src/tests/fixtures/surfaces/report/not_permitted.mobile.json
- src/tests/fixtures/surfaces/report/not_permitted.pdf.json
- src/tests/fixtures/surfaces/report/not_permitted.web.json
- src/tests/fixtures/surfaces/report/permitted.admin.json
- src/tests/fixtures/surfaces/report/permitted.mobile.json
- src/tests/fixtures/surfaces/report/permitted.pdf.json
- src/tests/fixtures/surfaces/report/permitted.web.json
- src/tests/fixtures/surfaces/report/variant_flat.admin.json
- src/tests/fixtures/surfaces/report/variant_flat.mobile.json
- src/tests/fixtures/surfaces/report/variant_flat.pdf.json
- src/tests/fixtures/surfaces/report/variant_flat.web.json
- src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json
- src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json
- src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json
- src/tests/fixtures/surfaces/report/variant_pitched_a.web.json
- src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json
- src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json
- src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json
- src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

C3 adds its own migration and test paths when the number is claimed.

14. OPERATOR POINTS (PROPOSED; the plan is built on the recommended answer)
- P1. "A footprint more than 3 times the lot's area is refused as a mistake; below that, whatever you type is taken as right. Shall 3 stand?" Recommended: yes. A different number changes the seed default, the 348 value and the TC3 boundaries only.
- P2. The line shown after more than the daily number of tries. Recommended: "Too many tries today. Try again tomorrow." Until ruled, the plan shows the existing error line. A ruling adds one page text and one pin.
- P3. Which card turns the report read on (MAXBLD_WEB_LIVE) for the phone report. Recommended: the launch card that lands the live report data (MB-44, per maxbld-web.ts:12; task-285 WAITS at head). This card's C3 waits for it. Naming a different card changes only condition 6's owner.

FAILURE-PATH BLOCK (Spec 137 §7.6 cases)
- null page (read switch off, no record, compute miss): no section, no form.
- link expired, 401 or 403: "Sign in again to add the house details."
- request fails (NetworkError): the offline line.
- 500, or a read error: the error line. A failed settings read is logged and treated as closed (no form).
- row absent (404 PARCEL_NOT_FOUND): the error line.
- user not entitled (403 SUBSCRIPTION_REQUIRED): the existing apiClient entitlement path.
- 409: the hit line, no resubmit.
- 429 (RateLimitError): the P2 line (until ruled, the error line), no resubmit.
- Reduce Motion: no animation is added; the loader is task-537's.

Database: adds no table. Migration 348 inserts one logic_variables row and rewrites two descriptions. The C3 migration updates one value.

Ids claimed: MF-144, FE-74, round-284, mig-348. The C3 migration number is to be claimed at C3.

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

Traps 1 to 14 as they apply here:
1. The seed loader inserts only.
2. The switch reads off outside its seed bounds.
3. The report read switch gates phone and web alike.
4. picker().done() throws on an unplaced part.
5. The closed action switch.
6. The no-maths lock over binding modules.
7. The props golden two-run order.
8. The landing fingerprint covers report-page.json, and the report fingerprint covers report-presentation.json.
9. An ad section takes no `when`.
10. The status parser reads the leading word.
11. The queue check needs the migration named.
12. The 29 reports run singly, with no database.
13. Guarded names are never written whole.
14. The readers output is stale.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card four of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), task-555 (the house-details server side) and this card (the house-details page). This card builds what a user sees of the house details: the page flags house_details_open and house_details_entered, set by the server from the stored entry and the entry switch; the before-details state, which shows the heading Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" in place of the six renovation options; the form itself on the phone and the web (footprint in square feet, storeys in half steps, basement none, unfinished or finished, the button "Add details"), posting to task-555's route; the six options after an entry; and the entered storeys for the renovation picture sets (RR-1049). The form does not ask the lawfully-existing question (RR-1222 item 4). The R+24 entry task-138 retagged to this card closes here. While the switch is off and nothing is stored the report is unchanged. The renovation loader, the Unlocked closing and the existing-house picture are task-537's; the chips, the counts and the lock flag are Card B's. It depends on TASK-138, task-554 and task-555. The design source is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question). The plan is PLAN-556-v1.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1226; RR-1228; PLAN-555-v3 sections 3.12 and 9.1; PRE-RULING-555.txt points 1 and 2): what task-555 gives this card to bind to. Route: POST /api/parcels/house-details. Body: parcel_id (the City parcel id), footprint_sqft (number, square feet as typed; the server converts and stores footprint_m2), storeys (number, half steps), basement (none, unfinished, finished); no other key is accepted. Answers: 200 with { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; 400 FOOTPRINT_NOT_ALLOWED with the message "Enter the footprint in square feet." and details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED with the message "Choose the basement."; 400 STOREYS_NOT_ALLOWED with details { step, max }; 400 for any other shape fault; 401; 403 ENTRY_OFF while the switch is off; 403 for no parcel tool plan; 404 PARCEL_NOT_FOUND; 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored entry in details; 429; 500. The response carries stored values only; the page shows the entry through the report's own rows after it re-reads. Library exports in src/lib/parcels/house-details-entry.ts: HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the stored-entry reader; the step 0.5 and the form schema entry_request are in scripts/surfaces/_schema/house-details-entry-contract.json. The switch house_details_entry_enabled is seeded 0 with seed bounds 0 to 0, so it reads off on every database: this card's flags read false until a later change raises the seed max and sets the row. Twelve strings of task-555 are not in the mock and follow the sibling form (report_lot_size_entry.content.json and the lot-size route's ENTRY_OFF text) or are lane-written; this card re-checks each one that can reach a user against the mock's words before the flip: the content keys errors.required, errors.type, errors.const, errors.minimum, errors.maximum, errors.additional_properties, state.error, state.hit, state.unauthorized and state.offline of report_house_details_entry.content.json, the API message of STOREYS_NOT_ALLOWED, and the API message of ENTRY_OFF ("House details entry is not open yet"). Rule (PLAN-555-v3 section 3.9): the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO (the orchestrator's DB job MF143-347) AND task-556 is built; the card that raises the bound quotes this rule in its plan; the decision to flip is the operator's, taken on that card, with his typed GO for every dev step (RR-0709). Migration 347 is applied on dev before any walk of this page on dev. No binding source for the entry is added by task-555; if this card binds a stored member it adds the source itself.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, integration#2, integration#4, plan-ux#1, plan-ux#3, plan-ux#4, plan-error-paths#2, plan-error-paths#4, reality-check#3, reality-check#16, regression#3, regression#7, regression#11; PLAN-555-v4 sections 3.3, 3.4, 3.6, 3.9, 3.12 and 9.1): the contract of task-555 as it now stands, and what this card owns. Body: parcel_id, footprint_sqft (square feet, at most two decimals), storeys (exact half steps), basement (the lowercase words none, unfinished, finished; the mock's labels "None", "Unfinished", "Finished" are not accepted as values). Field answers, in the fixed order footprint, then basement, then storeys: 400 FOOTPRINT_NOT_ALLOWED "Enter the footprint in square feet." with details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED "Choose the basement."; 400 STOREYS_NOT_ALLOWED "Storeys must be in half steps up to the allowed maximum" with details { step, max }; an extra key, a bad parcel_id or a non-object body answers the generic validation 400 and wins over a field answer. Other answers: 404 PARCEL_NOT_FOUND "No lot has that parcel id"; 409 HOUSE_DETAILS_ALREADY_ENTERED "House details are already entered for this lot" with details { house_details: view } for a full stored set, or house_details null and present (the list of stored keys) for a partial set; 403 ENTRY_OFF "House details entry is not open yet". The 200 data is { house_details: view }; the view is { footprint_m2, footprint_display, storeys, basement, entered_at, entered_at_display, source: 'user' }, where footprint_display is the stored value in whole square feet formatted by the server ("1,020 sq ft") and entered_at_display is "9 Dec 2026" style; the page shows footprint_display and never converts (fe.05; RR-1228). The contract's settings map short names to seed keys (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day). Strings this card re-checks against the mock before the flip: the ten content keys of the earlier note and the five API messages above that are not mock sentences (ENTRY_OFF, STOREYS_NOT_ALLOWED, HOUSE_DETAILS_ALREADY_ENTERED, PARCEL_NOT_FOUND and the generic validation text). The declared surface of task-555 is web only: a phone form adds the mobile platform here and re-pins the surface counts. Owned by this card: the footprint step of 10, the storeys stepper and its button names, from the mock (the descriptor vocabulary has no step keyword); the form never re-posts after a 409 or in the hit state, because each valid-shaped request spends one token of the day (default five); the web form on maxbld.ca needs a MAXBLD_ROUTES row for /api/parcels/house-details in src/lib/auth/host-policy.ts with its host-table test, and that path goes on this card's Files line through the card tool; the form is offered on the renovation cards only. The flip is this card's: it raises the seed max bound of house_details_entry_enabled and turns the switch on, as its last step, only when (1) the admin revert is built and folded (task-213, now a dependency of this card), (2) migration 347 is applied on dev by the operator's own typed GO, (3) this card's page is built, (4) the task-276 states are settled (0 sq ft on Back and up and on Expand Envelope, the two See details sentences), and (5) the operator has decided the footprint-against-lot limit: task-555 builds no check of the footprint against the City lot area, and a stored entry makes the one-lot compute run with owner input and fail closed on a nonzero census close count (src/lib/parcels/report-compute.ts:144-150), so an implausible entry can leave a lot's record failing until it is reverted.

Dated note 2026-12-21 (orchestrator; RR-1242, operator, verbatim: "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"; RR-1240, operator, verbatim: "yes"; RR-1241, operator, verbatim: "if this references the use - then I want to correct that - the user detail is always correct - unless they make a wild mistake"): two things for this card's planner. (1) The plan carries the checklist A to F as its own section, step by step, each step with a place for its result line, the orchestrator's steps included: A before the plan (size by file from git with tests counted separately and the split decision made at registration, RR-1238; every file and reader gathered by search; ids claimed and free; open choices settled; the Spec 137 section 7.6 texts of task-542 landed before the plan or after the launch, never between); B in the plan (every not-changed line traced by reading the file; generators with run order, flags and every file written; the row, its test and its red evidence in one commit with the id left out of the message, RR-1235; size by group and the stop figure; database steps scheduled; no cite of a queue or card file); C plan review (lens prompt measured before the first run; dry runs before real runs; the grounder rules before any fold with the cite rules in its brief; one fold replacing text; the post step again after any plan edit); D before launch in this order (queue row and any card note, then the fold check and re-issue, then the read-only name scan, then the launch dry run, the launch and one lane); E build and close (the lane ticks the plan checklist in order; wide test run at the first edit; stops to a grounder; station before review; reviewer file saved before any fix; no board write after a push line is given); F reporting (counts from files, results from result lines, unverified marked). The plan grounder's fold check does not pass a plan without them. (2) Condition 5 of the five conditions before the entry is turned on is decided: the user's entered detail is taken as correct and wins over the City's figure; the server does not refuse a footprint only because it is larger than the City's lot area; a refusal is built on this card for a wild mistake only, with its own code, sentence and tests, before this card raises the seed bound. What counts as wild is proposed by the planner, ruled by a grounder and shown to the operator with the plan.

Dated note 2026-12-21 (orchestrator; RR-1255, RR-1241, RR-1242, and the route grounder's ruling of 2026-12-21 on the PLAN-556 open points, which is a grounder's ruling, not the operator's): the five conditions on turning the entry on, written on this card and on task-555, become six. The turn-on stays on this card as its last step, C3, a planned stop released by the orchestrator and the operator only when all six are recorded with evidence. The six conditions: 1. The admin revert is built and folded (task-213). 2. Migrations 347 and 348 are applied on dev by the operator's own typed GO. 3. This page is built, on the phone report only (RR-1255). 4. The task-276 states are settled. 5. The footprint-against-lot limit is built on this card before the turn-on. RR-1241 decided it: the server refuses only a wild mistake, a footprint more than the set number of times the lot's area, ratio 3 proposed for the operator's word. 6. The report read is live (MAXBLD_WEB_LIVE true, by the launch card that lands the live report data). Until then no lot gets a report page on the phone either. Turning the entry on is a later migration, claimed at C3, that sets house_details_entry_enabled to 1, together with the seed maximum bound raised from 0 to 1 in the same commit. Migration 348 does not touch the switch. The checklist stages B to F are carried in the plan (RR-1242).
<!-- SECTION:NOTES:END -->
