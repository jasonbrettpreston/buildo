---
id: TASK-556
title: >-
  McReport card: the house-details page: the existing house, the prompt and the
  form before details, the six renovation options after, on the phone and the
  web (card four of four with task-138; RR-1226, RR-1222)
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
  - TASK-138
  - TASK-554
  - TASK-555
priority: high
type: build
ordinal: 227210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222)

What it builds: what a user sees of the house details. Before details the report shows, in place of the six renovation options, the heading Existing house, the prompt "Add house details to calculate" and a form headed "Add house details to unlock": the footprint in square feet, the storeys on a stepper in half steps, the basement as none, unfinished or finished, and the button "Add details". The form posts to the route task-555 built, shows the server's refusal text when refused, and re-reads the page on success. After details the six renovation options show with their stored figures, and each one's picture set follows the storeys entered. Two page flags set by the server decide which is shown. While the entry switch is off and nothing is stored, the report is exactly as the earlier cards leave it. Nothing is blurred (RR-1218, RR-1222 item 5). The form asks no lawfully-existing question (RR-1222 item 4). Existing controls only, on both platforms; no new component.

Not on this card: the route and the stored entry (task-555); the six sections and their views (task-138, task-554); the renovation loader and the Unlocked closing (task-537); chips, counts and the lock flag (Card B); the layout (Card D).

Design source: the phone mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question and its form); the web follows the same form in the report column (RR-1070).

Files: backlog/tasks/task-556 - McReport-card-the-house-details-page-the-existing-house-the-prompt-and-the-form-before-details-the-six-renovation-options-after-on-the-phone-and-the-web-card-four-of-four-with-task-138-RR-1226-RR-1222.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-144-1.json, docs/reports/panels/MF-144.json, docs/reports/red-evidence/MF-144/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/lib/parcels/house-details-entry.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/reportPage.ts, mobile/src/hooks/useHouseDetails.ts, mobile/src/lib/schemas.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/house-details-entry.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/apiClient.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The page flags house_details_open and house_details_entered are declared in the page table and set by the server from the lot's active parcel_owner_inputs rows and the entry switch; the function is total and pinned over its four input states with a planted twin.
- [ ] #2 While the switch is off and nothing is stored both flags are false and the report is exactly as task-554 leaves it: no prompt and no form.
- [ ] #3 With the switch on and nothing stored the six renovation options and their Sponsored slot are not listed, and the report shows Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" with the button "Add details".
- [ ] #4 After an entry the form is gone and the six renovation options show with their stored figures; nothing is blurred in either state (RR-1218, RR-1222 item 5).
- [ ] #5 The form has three fields only: the footprint in square feet, the storeys on a stepper in half steps, and the basement as None, Unfinished or Finished; it asks no lawfully-existing question (RR-1222 item 4).
- [ ] #6 No limit or conversion lives in the client: the stepper's step and maximum arrive from the server, the footprint is sent in square feet and the server converts it (fe.05, fe.47).
- [ ] #7 The form is drawn with existing controls only, on the web (native input, radio group and buttons in the report page and its existing island) and the phone (Input, Button, Text and View of the shared renderer); no new component; every control is 44 px or more and labelled.
- [ ] #8 A refused or failed submit shows the error part with role alert and the server's text, keeps the typed values and writes nothing locally; a successful one re-reads the page through the router (web) or the lookup query (phone).
- [ ] #9 The picture set of Back/Up, Expand Envelope, Gut Job and the two basement options reads the entered storeys once details are stored (a half step reads the next whole storey); Addition Back keeps its fitted storeys.
- [ ] #10 Phone totality: every part of the house_details section is placed or marked in the closed and open trees; the new golden state house_details_open exists on the four targets and in the props goldens; web and phone parity passes.
- [ ] #11 The R+24 owed entry closes and task-556 leaves PINNED_OWNERS in the same commit; every pin of the shared pin table's "After C" column is re-pinned with the prior pin in a dated comment.
- [ ] #12 The landing sample keeps its six renovation options (its flags fill reads entered).
- [ ] #13 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, the phone golden with its props written, tracked-golden-capture, emit-mobile-surfaces, generate-surface-registry and rule-lists page.
- [ ] #14 Spec records: a new Spec 135 row records the two flags, the section and the entered storeys for pictures; Spec 126 gains its dated notes; Spec 136 and the rule map are regenerated.
- [ ] #15 The operator looks at the house question and the form on the phone and the web at 360, 375 and the tablet, and at the six options after an entry.
- [ ] #16 The owed rows of PLAN-556-v1 section 9 are each on an existing card before close (RR-1018).
- [ ] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-144, the prereg and the panel record; the plan review and the output review run as for any regular card.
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
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card four of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections), task-554 (the views and the Back figures), task-555 (the house-details server side) and this card (the house-details page). This card builds what a user sees of the house details: the page flags house_details_open and house_details_entered, set by the server from the stored entry and the entry switch; the before-details state, which shows the heading Existing house, the prompt "Add house details to calculate" and the form headed "Add house details to unlock" in place of the six renovation options; the form itself on the phone and the web (footprint in square feet, storeys in half steps, basement none, unfinished or finished, the button "Add details"), posting to task-555's route; the six options after an entry; and the entered storeys for the renovation picture sets (RR-1049). The form does not ask the lawfully-existing question (RR-1222 item 4). The R+24 entry task-138 retagged to this card closes here. While the switch is off and nothing is stored the report is unchanged. The renovation loader, the Unlocked closing and the existing-house picture are task-537's; the chips, the counts and the lock flag are Card B's. It depends on TASK-138, task-554 and task-555. The design source is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (the house question). The plan is PLAN-556-v1.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1226; RR-1228; PLAN-555-v3 sections 3.12 and 9.1; PRE-RULING-555.txt points 1 and 2): what task-555 gives this card to bind to. Route: POST /api/parcels/house-details. Body: parcel_id (the City parcel id), footprint_sqft (number, square feet as typed; the server converts and stores footprint_m2), storeys (number, half steps), basement (none, unfinished, finished); no other key is accepted. Answers: 200 with { footprint_m2, storeys, basement, entered_at, entered_at_display, source: 'user' }; 400 FOOTPRINT_NOT_ALLOWED with the message "Enter the footprint in square feet." and details { min_sqft, max_sqft }; 400 BASEMENT_REQUIRED with the message "Choose the basement."; 400 STOREYS_NOT_ALLOWED with details { step, max }; 400 for any other shape fault; 401; 403 ENTRY_OFF while the switch is off; 403 for no parcel tool plan; 404 PARCEL_NOT_FOUND; 409 HOUSE_DETAILS_ALREADY_ENTERED with the stored entry in details; 429; 500. The response carries stored values only; the page shows the entry through the report's own rows after it re-reads. Library exports in src/lib/parcels/house-details-entry.ts: HOUSE_DETAILS_SETTING_KEYS, readHouseDetailsSettings (enabled, footprint_min_sqft, footprint_max_sqft, storeys_max, per_day), the stored-entry reader; the step 0.5 and the form schema entry_request are in scripts/surfaces/_schema/house-details-entry-contract.json. The switch house_details_entry_enabled is seeded 0 with seed bounds 0 to 0, so it reads off on every database: this card's flags read false until a later change raises the seed max and sets the row. Twelve strings of task-555 are not in the mock and follow the sibling form (report_lot_size_entry.content.json and the lot-size route's ENTRY_OFF text) or are lane-written; this card re-checks each one that can reach a user against the mock's words before the flip: the content keys errors.required, errors.type, errors.const, errors.minimum, errors.maximum, errors.additional_properties, state.error, state.hit, state.unauthorized and state.offline of report_house_details_entry.content.json, the API message of STOREYS_NOT_ALLOWED, and the API message of ENTRY_OFF ("House details entry is not open yet"). Rule (PLAN-555-v3 section 3.9): the switch is not flipped, and the seed max bound is not raised, until the admin revert of a house-details entry is built and folded (task-213) AND migration 347 is applied on dev by the operator's own typed GO (the orchestrator's DB job MF143-347) AND task-556 is built; the card that raises the bound quotes this rule in its plan; the decision to flip is the operator's, taken on that card, with his typed GO for every dev step (RR-0709). Migration 347 is applied on dev before any walk of this page on dev. No binding source for the entry is added by task-555; if this card binds a stored member it adds the source itself.
<!-- SECTION:NOTES:END -->
