---
id: TASK-554
title: >-
  McReport card: the From above and From the side views on the six renovation
  options and the Back figures on Addition Back, phone and web (card two of four
  with task-138; RR-1226, RR-1224, RR-1225)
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
  - TASK-138
  - TASK-191
priority: high
type: build
ordinal: 225210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the From above and From the side views on the six renovation options and the Back figures on Addition Back, phone and web (card two of four with task-138; RR-1226, RR-1224, RR-1225)

What it builds: each of the six renovation options gains the From above and From the side views, in the same parts and order as Option 1 (RR-1225: all options are the same). Addition Back shows its stored figures on them: Addition, Width, Rear and Footprint from above; Storeys, Height and Main wall height from the side; with Back Size they are also the rows of its See details sheet (RR-1222 item 3, RR-1224). On the other five options the views show and each figure reads Not yet evaluated, because no fitted figure is stored for them; none is invented. The Addition figure is marked "(estimated)" when the stored row says its depth was assumed. The six reason words of the Back rows gain status texts. Addition Back's main picture follows its fitted storeys.

Not on this card: the six sections themselves (task-138); the house-details entry (task-555, task-556); the fitted figures of the other five options, renovation side pictures, and a producer for the From above drawing (owed rows).

Design sources: RR-1224 and RR-1225; how the built report draws the two views on Option 1; candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, for the Back labels (RR-1070). The phone mock v24 omits the views in error.

Files: backlog/tasks/task-554 - McReport-card-the-From-above-and-From-the-side-views-on-the-six-renovation-options-and-the-Back-figures-on-Addition-Back-phone-and-web-card-two-of-four-with-task-138-RR-1226-RR-1224-RR-1225.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-142-1.json, docs/reports/panels/MF-142.json, docs/reports/red-evidence/MF-142/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/lib/report-projection/project.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-roof-pair.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/customer-report-read.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each of the six renovation options carries the From above and From the side parts of PLAN-554-v1 section 2.1, in Option 1's order, on web and phone (RR-1224, RR-1225).
- [ ] #2 Addition Back shows Addition, Width, Rear and Footprint from above and Storeys, Height and Main wall height from the side, each bound to its stored reno_back field with feet and metres sent by the server; the same seven with Back Size are the rows of its See details sheet.
- [ ] #3 A Back figure that is not computed sends no key and draws the null dash; no client does any maths (fe.05).
- [ ] #4 On Back/Up, Expand Envelope, Gut Job and the two basement options the views show and every view figure reads Not yet evaluated with a tag; no figure is invented.
- [ ] #5 The Addition figure is followed by "(estimated)" only when the stored row carries existing_depth_from_footprint_assumed and the value is sent; the flag is a total function pinned by a test with a planted twin.
- [ ] #6 The six Back reasons have status texts: back_below_min_depth reads No Back fits (RR-1025) and the other five read Not yet evaluated (RR-1198).
- [ ] #7 Addition Back's main picture set reads its fitted storeys; the other five read none until house details are entered.
- [ ] #8 The six view entries tagged task-554 are removed and task-554 leaves PINNED_OWNERS in the same commit; every pin of the shared pin table's "After A" column is re-pinned with the prior pin in a dated comment, the digest from a run's Received value.
- [ ] #9 Phone totality: every new part is placed or marked in the closed and open trees; web and phone parity passes on the state renovation.
- [ ] #10 The landing sample's six renovation options show the views, with illustrative figures on Addition Back.
- [ ] #11 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, the phone golden with its props written, tracked-golden-capture, emit-mobile-surfaces, generate-surface-registry and rule-lists page.
- [ ] #12 Spec records: a new Spec 135 row records the renovation views and the Back figures; Spec 136 and the rule map are regenerated; Spec 126 gains one dated note.
- [ ] #13 The operator looks at the two views on the six options at 360, 375, the tablet and the web: the Back figures and "(estimated)" on Addition Back, the waiting phrase on the other five, and the five reasons that read Not yet evaluated.
- [ ] #14 The owed rows of PLAN-554-v1 section 9 are each on an existing card before close (RR-1018).
- [ ] #15 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-142, the prereg and the panel record; the plan review and the output review run as for any regular card.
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
Dated note 2026-12-20 (orchestrator; RR-1226, operator, verbatim: "great! splitting it is fine.. but you should just do it now"; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1224, operator, verbatim: "what are the back figures - we sill want the from the side and from the top views - is this the question?"; RR-1225, operator, verbatim: "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"; the orchestrator's decision of 2026-12-20 to cut each half once more at its inner seam, nothing dropped): this card is registered as card two of four. task-138's scope is built as four cards in a row, never side by side: task-138 (the six renovation sections and task-137's words), this card (the views and the Back figures), task-555 (the house-details server side) and task-556 (the house-details page). This card builds the From above and From the side views on each of the six renovation options, in the parts Option 1 uses, and the Back figures on Addition Back: Addition, Width, Rear, Footprint, Storeys, Height, Main wall height and Back Size, the rows task-191 stored. Where a figure is not stored the view shows and the figure reads Not yet evaluated; the fitted figures of the other five options, renovation side pictures and a producer for the From above drawing are owed rows. It also builds the words the task-138 note of 2026-12-09 owed: the mark for existing_depth_from_footprint_assumed and the status texts of the six Back reasons. The phone mock v24 leaves the views off the renovation options in error (RR-1225); the design is the built Option 1 and candidate 5's Option 7 labels. It depends on TASK-138 and TASK-191. The plan is PLAN-554-v1.
<!-- SECTION:NOTES:END -->
