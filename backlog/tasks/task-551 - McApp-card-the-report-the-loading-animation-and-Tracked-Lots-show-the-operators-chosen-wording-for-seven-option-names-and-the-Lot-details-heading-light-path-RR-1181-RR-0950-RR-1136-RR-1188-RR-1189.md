---
id: TASK-551
title: >-
  McApp card: the report, the loading animation and Tracked Lots show the
  operator's chosen wording for seven option names and the Lot details heading
  (light path, RR-1181, RR-0950, RR-1136, RR-1188, RR-1189)
status: BUILT
assignee:
  - '@lane-mcphone551'
created_date: '2026-12-18T15:47:00Z'
updated_date: '2026-12-18T16:42:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-18/mcphone551/REPORT.md
  - docs/reports/lanes/2026-12-18/mcphone551/GROUNDER.md
  - docs/reports/lanes/2026-12-18/mcphone551/TRIAGE.md
priority: high
type: build
ordinal: 222210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: The operator chose the phone report mock's wording for the labels the app shows differently, and ruled that this card follows the light path. Rulings, verbatim (log ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-1181 (:6408): "I like the Mock wording for the examples above... let's build the generator now becayse V18 isn't going to change many of the labels.. ensure you are using the schema.  outside the buttons - all teh databse fields should be the same. We didnt add new functionality"
- RR-0950 (:4996): "Sorry the report label is wrong for the Report  - Option 7 is back - look at the reno photo - just built back. And then the five we have - need to update the report here. 6 options including Option 7 - Back"
- RR-1136 item 13 (:6183), for the Option 7 name only: "(13) We need the new option names for the renovations (1) Addition Back (2) Addition Back/Up (3) Expand Envelope (full) (4) Full Gut Job (5) Basement Reno (With Underpinning)"
- RR-1188 (:6443): "Let's run New Card A and Task 132 - ensure they are updated with the report if that is revelent. Ensure you follow protocol McLane and avoid all teh issues you have had closing."
- RR-1189 (:6448): "Darft A card should follow the light path and 132 the updated process.  What do yo mean by the generators home? We need this for tha doption"
- RR-1190 (:6453): "that's fine. Let's do it. Hopefully TASK 132 will be much faster than previous tasks"
- RR-1182 (:6413), the review function: the reviewed input is the frozen generator output ~/Buildo-scratch/lanes-20261217/mock-phone-report-v19/labels/out/labels-app-changes.json (sha256 f8c0767e9e5e9e2a2c74fb8d829ac50f86344a88a9a9ed1cf75f1968421b9631), read against the grounder's ruling of 18 December.

Option 7 is not in the table the operator saw in RR-1181 and not among the 20 frozen keys. Its name rests on RR-0950, RR-1136 item 13 and the grounder's ruling of 18 December (GROUNDER-OPEN-DECISIONS-RULING-handback.txt, B1, GROUNDED). The generator marked its pairing UNSURE (REPORT-labels.md:93).

Superseded by RR-1181, which is later:
- RR-1107 (:6016) "About this lot - looks good! Complete." for the lot heading.
- RR-0674 (:3451) "Houseplex (6 Units)".
- RR-0732 (:3791) and RR-0777 a (:4068) "... + Detached House".
- RR-0542 (:2795) for the Tracked Lots names of Options 1 and 2.
(RR-1107 itself already asked for "House + Secondary Suite", "Garden Suite + House" and "Laneway Suite + House".)

What the operator will see change: on the phone report, the web report, the admin preview and the PDF tree, the names of Options 1, 2, 4, 5, 6, 7 and 8 read the chosen wording, and the lot section heading reads Lot details. The same names appear in the loading animation and on Tracked Lots rows (for example "Option 1 · Detached House · Pitched Roof"). The landing sample keeps its own option names; only its lot heading follows. Option 3, the size and cost tile labels, the "not yet" words and the View report button do not change on this card.

What today (file:line, current text):
- scripts/surfaces/_schema/report-v2-seed/page-text.json: :104 lot.h "About this lot"; :175 option.o1.title "Detached House (Pitched Roof)"; :178 option.o2.title "Detached House (Flat Roof)"; :184 option.o4.title "House with a Secondary Suite"; :187 option.o5.title "Garden Suite + Detached House"; :190 option.o6.title "Laneway Suite + Detached House"; :193 option.o7.title "Renovation (Expand Envelope)"; :196 option.o8.title "Houseplex (6 Units)".
- scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json: build.option.detached_pitched.title :43, detached_flat :45, secondary_suite :49, garden_suite :51, laneway_suite :53, renovation :55, houseplex_6 :57. Each holds the same text as its page title.
- scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json: tracked.option_name_o1 :15, o2 :16, o4 :18, o5 :19, o6 :20, o7 :21, o8 :22. Same texts. tracked.option_name_o3 :17 reads "Houseplex ({n} Units)" and is not changed.

What the change is (each new text exactly as the frozen file holds it; "·" is U+00B7, the middle dot):
1. option.o1.title and build.option.detached_pitched.title and tracked.option_name_o1: "Detached House · Pitched Roof".
2. option.o2.title and build.option.detached_flat.title and tracked.option_name_o2: "Detached House · Flat Roof".
3. option.o4.title and build.option.secondary_suite.title and tracked.option_name_o4: "House + Secondary Suite".
4. option.o5.title and build.option.garden_suite.title and tracked.option_name_o5: "Garden Suite + House".
5. option.o6.title and build.option.laneway_suite.title and tracked.option_name_o6: "Laneway Suite + House".
6. option.o7.title and build.option.renovation.title and tracked.option_name_o7: "Addition Back" (RR-0950, RR-1136 item 13; the mock's renovation r1 title).
7. option.o8.title and build.option.houseplex_6.title and tracked.option_name_o8: "Houseplex · 6 Units".
8. lot.h: "Lot details".
9. One dated note appended to page-text.json's $comment. It names RR-1181, RR-0950, RR-1136, RR-1188, RR-1189 and MF-138, and gives each prior text.
10. Regenerate in the order of Spec 137:211:
    - node scripts/surfaces/_schema/seed-report-v2.mjs --write
    - npx tsx scripts/surfaces/report-capture.ts
    - npx tsx scripts/surfaces/report-page-capture.ts (it writes the page goldens and web_landing.sample.json)
    - the phone report golden test with REPORT_PROPS_WRITE=1 (mobile/__tests__/reportScreens.golden.test.ts, the only props writer)
    - node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --write
    - node scripts/surfaces/emit-mobile-surfaces.mjs --write
    Then run each with --check, and node scripts/analysis/report-schema.mjs --check . The last must pass WITHOUT --write: docs/reference/maxbld-report-v2-schema.md must not change.
11. Tests are edited first and made red: see the Acceptance criteria. No key is added, split or removed. No {token} changes. No code file changes.

Not in scope (each with where it goes):
- option.o3.title "Houseplex · 2–4 Units" and build.option.houseplex_4.title. Not light: the digit lock in src/tests/admin-report-preview-live.logic.test.ts is off light.allow. They go to task-132, whose planned "Houseplex (up to 4 Units)" (task-132:93, :106, :512, :513) must follow RR-1181 and RR-1107.
- tracked.option_name_o3 "Houseplex ({n} Units)". It goes with Option 3 on task-132.
- tile.size.label "Max build size" and tile.cost.label "Total build cost". Not light: they move docs/reference/maxbld-report-v2-schema.md (the gap table of scripts/analysis/report-schema.mjs reads these texts; the page is off light.allow and is checked at every commit). Their card is for the operator to name (see A2 below).
- pending.available, pending.estimated and summary.not_evaluated "Not yet evaluated". WORDS_KEY refuses pending and not_evaluated keys. Owed with Spec 135 FE-06 and FE-39. Spec 135 FE-39 (:61) names the label "Cost to Build" as a current rule; its record is owed on the card that carries the tile labels.
- checked.open "View interactive report". checked-text.json is off light.allow, and states.checked is outside `page`.
- These last two groups go to a separate full-path card. The card does not exist yet; the operator rules on it (RR-0694, RR-1134, RR-1188). task-132 may carry them only with a new size ruling.
- The lot heart, gal.slide.first, the loader's "max build size" suffix key, tile.unit.label and row.unit_size, "Change options", the 244 new mock keys, the landing sample's own hand-written names (RR-0777 c), scripts/seeds/bylaw/building-types.json:195, any layout change, and any Spec file.
- Old texts that stay in off-list files and stay green: buildAnimation.behaviour.test.tsx:53 and :157 (own props), web-landing.logic.test.ts and web-landing.ui.test.tsx (the sample's own names), report-pictures-render.logic.test.ts (tuner literals), admin-report-preview-live.logic.test.ts:222 and :253 (comment and why text), and the comments in report-golden-parity, surface-conformance and report-page.logic.test.ts:9.

Path: light
Why light: every entry below is an exact tracked file on light.allow and off light.not. Each changes by modification only, apart from the records. The text edits pass wordsOnly: same keys, non-empty strings, same tokens, no legal, sponsored, pending or not_evaluated key, presentation changed only in `page`, decl only in its input hash, the landing sample only with page-text.json. No digit run is added. The reference page docs/reference/maxbld-report-v2-schema.md does not change (report-schema --check passes without --write). This is the third light card, so its times are recorded (RR-1128).

Ids: MF-138 (next free, .cursor/MCFRONTEND-QUEUE.md:5; no ledger folder yet; the orchestrator claims it). One queue row (the orchestrator's board commit at launch), one pre-registration and one panel record (the lane's records commit, as task-550 did with MF-137). No FE id, no MB id and no migration. The McFrontend gate demands all three, the panel plan text reading Path: light. All three are records, so the light check skips them.

Files: backlog/tasks/task-551 - McApp-card-the-report-the-loading-animation-and-Tracked-Lots-show-the-operators-chosen-wording-for-seven-option-names-and-the-Lot-details-heading-light-path-RR-1181-RR-0950-RR-1136-RR-1188-RR-1189.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-138-1.json, docs/reports/panels/MF-138.json, docs/reports/red-evidence/MF-138/, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/gallery.admin.json, src/tests/fixtures/report-page/gallery.mobile.json, src/tests/fixtures/report-page/gallery.pdf.json, src/tests/fixtures/report-page/gallery.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_gallery.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A key-to-text table added to src/tests/surfaces/report-page.logic.test.ts pins the eight page keys of items 1-8 (the seven option titles and lot.h) to their new texts, read from report-presentation.json `page`. It is red on the old texts first; the output is saved under docs/reports/red-evidence/MF-138/. Then it is green.
- [x] #2 BC5 (src/tests/surfaces/build-animation-content.logic.test.ts:64-68) passes unchanged. Each build.option title equals its page title, including renovation equal to o7 and houseplex_4 still equal to o3 "Houseplex".
- [x] #3 These pins move to the new texts and are green: mobile/__tests__/trackedScreens.golden.test.ts :118, :128, :194, :196, :197, :213, :253 (o3 stays "Houseplex ({n} Units)"); trackedPage.behaviour.test.tsx :64, :68, :71; trackedScreen.mount.behaviour.test.tsx :39; trackedLotRowLegacyHide.behaviour.test.tsx :46; reportPage.behaviour.test.tsx :769 (the o1 title only); report-page.logic.test.ts :1387 (the N1/N4 names), keeping a planted old name refused at :1397; report-shell-fields.logic.test.ts :80-83 (o3 "Houseplex", o8 "Houseplex · 6 Units")
- [x] #4 The digit audit (admin-report-preview-live.logic.test.ts B2) passes with that file unchanged.
- [x] #5 Every regeneration writer's --check passes: seed-report-v2, scripts/analysis/report-schema.mjs (with no --write), report-capture, report-page-capture, tracked-golden-capture and emit-mobile-surfaces. The props golden test passes without REPORT_PROPS_WRITE.
- [x] #6 web_landing.sample.json keeps every illustrative option title byte for byte. Only its lot heading and fingerprint change.
- [x] #7 rule-lists.mjs lightErrors with read (the commit and the close) returns no refusal for the range. No file off the Files line changes. In particular, report-v2.rulings.json, report-v2-seed/catalogue-fields.json, checked-text.json, docs/reference/**, the digit lock test, buildAnimation.behaviour.test.tsx, web-landing.logic.test.ts, web-landing.ui.test.tsx, report-pictures-render.logic.test.ts and every Spec are unchanged. No key is added or removed in page-text.json or either content file.
- [x] #8 Option 3, the tile labels, the pending and not_evaluated texts, and the View report button read as before.
- [x] #9 The station suite passes on the last work commit. The single-form GROUNDER.md and STATION.pass are committed. Every hook and the McFrontend gate run (queue row MF-138, prereg, panel record with Path: light). The elapsed and review times go to ~/Buildo-scratch/lanes-20261211/lightpath/LIGHT-TIMES.txt.
- [ ] #10 The operator looks at the phone report, the loader and Tracked Lots on his phone and confirms the wording, or names what differs. If not given by the close, this item stays open at BUILT, as task-550's item 6 did (commit 287860ee6). A defect he reports pauses the light path until he rules.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-18 taken on the board at lane launch (lane mcphone551, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone551, branch wf2/mcphone551), RR-0240

Dated note 2026-12-18 session 1 (lane mcphone551; light path, Spec 137 7.1): operator rulings recorded verbatim. RR-1181 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6408): "I like the Mock wording for the examples above... let's build the generator now becayse V18 isn't going to change many of the labels.. ensure you are using the schema.  outside the buttons - all teh databse fields should be the same. We didnt add new functionality" RR-0950 (MORNING-DECISIONS.md:4996): "Sorry the report label is wrong for the Report  - Option 7 is back - look at the reno photo - just built back. And then the five we have - need to update the report here. 6 options including Option 7 - Back" RR-1136 item 13 (MORNING-DECISIONS.md:6183), for the Option 7 name only: "(13) We need the new option names for the renovations (1) Addition Back (2) Addition Back/Up (3) Expand Envelope (full) (4) Full Gut Job (5) Basement Reno (With Underpinning)" RR-1188 (MORNING-DECISIONS.md:6443): "Let's run New Card A and Task 132 - ensure they are updated with the report if that is revelent. Ensure you follow protocol McLane and avoid all teh issues you have had closing." RR-1189 (MORNING-DECISIONS.md:6448): "Darft A card should follow the light path and 132 the updated process.  What do yo mean by the generators home? We need this for tha doption" Records commit: prereg-MF-138-1.json (round 277, claimed in ~/Buildo-scratch/ids/round-277) and docs/reports/panels/MF-138.json (plan field: Path: light, no plan review (Spec 137 7.1)), written once by a lane script from prereg-MF-137-1.json (round 276, the newest prereg on this tip), alone with the card before any surface path moves. rules[] holds FE-07, FE-18 and FE-31, RULED at this commit.

Dated note 2026-12-18 session 1 (lane mcphone551): red before the texts. The root tests report-page.logic (the new task-551 key-to-text table of the seven option titles and lot.h read from report-presentation.json page; the N1/N4 names moved) and report-shell-fields.logic (the o8 title) are proven red by a refused commit with only the tests and this file staged (the pre-commit related run). The five phone tests (trackedScreens.golden, trackedPage.behaviour, trackedScreen.mount.behaviour, trackedLotRowLegacyHide.behaviour, reportPage.behaviour :769) are shown red by a static read of the HEAD content against each new pin (8 of 8 moved pins differ, o3 holds); the pre-commit hook runs no phone test and the lane runs no test file outside the hooks and the station, so the phone green is the station suite's phone step. Evidence: docs/reports/red-evidence/MF-138/red-green.txt.

Dated note 2026-12-18 session 1 (lane mcphone551): the texts and the regenerated files. page-text.json: option.o1, o2, o4, o5, o6, o7 and o8 titles and lot.h set to the chosen wording, one dated $comment note with each prior text; F02 build.option.*.title and F17 tracked.option_name_o* moved with them (Option 3 untouched). Regenerated in the Spec 137:211 order (seed --write, report-capture, report-page-capture, the props writer REPORT_PROPS_WRITE=1, tracked-golden-capture --write, emit-mobile-surfaces --write); every writer's --check and report-schema.mjs --check (no --write) exit 0; report-v2.rulings.json, catalogue-fields.json and docs/reference unchanged; 139 changed paths, none off the Files line; web_landing.sample.json moves by its lot heading and two input hashes only. Evidence: docs/reports/red-evidence/MF-138/red-green.txt.

Dated note 2026-12-18 session 1 (lane mcphone551): STATION PASS on 667c98479 (~/Buildo-scratch/push-station/pass/667c9847997a009be62a04ed1e85a45a35f12c07.pass; the first run on the same commit failed on two runner worker timeouts with 0 failed tests and was run again unchanged). Output review round 1 inputs: the single-form review diff (check-lane-close.mjs --review-diff task-551 at 667c98479, 65701 characters) saved once as docs/reports/lanes/2026-12-18/mcphone551/in-out-single.txt beside the TASK file; the orchestrator launches the one separate reviewer.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-551 (MF-138), lane mcphone551, light path. Records commit ff7e848da: prereg-MF-138-1.json (round 277) and the panel record MF-138.json (Path: light, no plan review). Work commit 667c98479: Options 1, 2, 4, 5, 6, 7 and 8 read "Detached House · Pitched Roof", "Detached House · Flat Roof", "House + Secondary Suite", "Garden Suite + House", "Laneway Suite + House", "Addition Back" and "Houseplex · 6 Units", and the lot heading "Lot details", on the report, in the loading animation and on Tracked Lots; every file regenerated in the Spec 137:211 order; every writer --check and report-schema --check (no --write) pass. Root tests red by a refused commit (3 failed), then green in the work commit's hooks (172 passed); phone pins red by a static read, green in the station. STATION PASS on 667c98479. Review inputs 6c0df7427; GROUNDER.md (Sonnet-Reviewer-551-Out): 2 confirmed (1 LOW, 1 NIT), both piled; no code or test change after the review. AC #10 (the operator's look on his phone) stays open.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-18/mcphone551/GROUNDER.md; triage docs/reports/lanes/2026-12-18/mcphone551/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
