---
id: TASK-138
title: >-
  R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed
  element...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-20T18:10:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:R6-CARD
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:BLD
  - comp:HS
  - comp:STO
  - R09
  - LANE-REPORT
milestone: m-8
dependencies:
  - TASK-97
  - TASK-100
  - TASK-122
  - TASK-123
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-CARD
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L418 sha256=4153d4a4b736
  - >-
    ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L555
    sha256=06525b7973be
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 1080
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: R6-CARD The six renovation options in the report, on the phone and the web: Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning, each built from the standard option parts, with task-137's words, the picture places and the landing sample (card one of four, RR-1226)

What it builds: Option 7 becomes Addition Back and five new option sections follow it, before Option 8. Each has the standard parts in the standard order (RR-1225): the title, the Most space tag, the main picture and concept gallery, the Size and Cost tiles with See details, the By-law variances heading and the neighbours question. No option number (the mock has none). No Can you build bigger? block now (RR-1222 item 2; owed to task-276). Where a value waits it reads Not yet evaluated (RR-1198). Nothing is blurred, on the phone or the web (RR-1218, RR-1222 item 5). The words are the five new names and the six tile suffixes. The six picture places are bound to their sections; no stored picture key is renamed. One Sponsored slot is placed after the group. The landing sample follows the six.

Not on this card: the From above and From the side views and the Back figures (task-554, built next); the house-details route and stored entry (task-555); the form, the flags and the before-details state (task-556); category chips, counts and the locked flag (Card B); Locked and Unlocked chips and the renovation loader (C2, task-537); the report layout (Card D).

Design sources: for the names and tile words, the phone mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html; for the web, candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (RR-1070). Mock numbers are illustrative.

After this card alone a user sees six renovation options, each reading Not yet evaluated on its size and cost until house details can be entered.

Files: backlog/tasks/task-138 - R6-CARD-Renovation-card-section-RA-RI-RB-RE-RF-UB-excluded-until-a-designed-element....md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-141-1.json, docs/reports/panels/MF-141.json, docs/reports/red-evidence/MF-141/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, src/lib/surfaces/report/core.ts, src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/parcels/lookup-flow.ts, src/components/report/ReportPage.tsx, src/components/surfaces/web/sampleScene.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, src/components/surfaces/web/landing-sample.css, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-roof-pair.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The page table holds six renovation option sections in the order o7, o9, o10, o11, o12, o13, before o8, each with its scenario and size field as PLAN-138-v1 section 2 lists them; o7 and o8 keep their ids, and no stored picture key, favourite or neighbours contract entry is renamed.
- [ ] #2 Each of the six carries the standard option parts of PLAN-138-v1 section 3.1 in the standard order, on web and phone; each difference from Option 1 is one the table names with its ruling or its owed row.
- [ ] #3 No part of any renovation section is blurred on the web or the phone, and no renovation blur class is added (RR-1218, RR-1222 item 5).
- [ ] #4 No renovation option shows an option number; the texts option.o7.label and option.o7.number are removed; the summary, the rail and the gallery draw a section that has no number.
- [ ] #5 No Can you build bigger? part is on any of the six; three owed entries tagged task-276 exist for o7, o9 and o10 (RR-1222 item 2).
- [ ] #6 The words are page texts: the five new titles and the six tile suffixes; the one waiting phrase is Not yet evaluated (RR-1198).
- [ ] #7 The six picture places of report-images.json are bound to their sections with pick fixed and no drawn_by task-138; mainKeyOf returns each section's key.
- [ ] #8 With no stored renovation rows all six options are not evaluated and send no size key; with stored rows each sends its size in feet and metres as the server formats it; both are pinned by tests with planted twins seen to fail.
- [ ] #9 The owed entries REN, REN-UB and RIMG are removed; R+24 is retagged to task-556; six view entries are tagged task-554; task-138 leaves PINNED_OWNERS in the same commit.
- [ ] #10 One Sponsored slot, the declared renovation_section, is placed after the sixth renovation option and inside no option.
- [ ] #11 The operator looks at the six options on the phone and the web: the titles without a number, the tile suffixes, the waiting phrase, and the one Sponsored slot after the group.
- [ ] #12 The landing sample shows the six renovation options with illustrative figures, and its pins are re-pinned.
- [ ] #13 Every pin of PLAN-138-v1 section 5 is re-pinned with the prior pin in a dated comment, and the roof-pair digest is taken from a run's Received value.
- [ ] #14 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, the phone golden with its props written, tracked-golden-capture, emit-mobile-surfaces, generate-surface-registry and rule-lists page.
- [ ] #15 Spec records: a new Spec 135 row records the six renovation sections; Spec 136 and the rule map are regenerated; Spec 126 gains one dated note (prior text kept).
- [ ] #16 The owed rows of PLAN-138-v1 section 9 are each on an existing card before close (RR-1018).
- [ ] #17 The station suite passes on the last work commit; the McFrontend gate runs with queue row MF-141, the prereg and the panel record; the plan review and the output review run as for any regular card.
- [ ] #18 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15); e and f are db tests, not run here.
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
PLAN-138-v1
task-138 (MF-141), regular path, card one of four built in a row (RR-1226). Option 7 becomes six renovation option sections on the phone and the web, built from the standard option parts in the standard order (RR-1225), with task-137's words, the picture places, the landing sample and the owed-entry changes. The From above and From the side views and the Back figures are task-554. The house-details server side is task-555. The form, the flags and the before-details state are task-556. No new component, route, migration or section kind.

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

0. Head, order, ids
- Head: fd2528b20 (wf2/board). Every cite below was read there. Trap 4: the mock v25 lane writes in ~/Buildo-scratch only; no repo file cited here is under a live lane (re-check at launch).
- Order: task-138, task-554, task-555, task-556, then Card B. Never side by side.
- Ids: MF-141 (queue line 5 reads Next free id MF-141; ~/Buildo-scratch/ids has no MF-141 folder), FE-71 (Spec 135 :17 reads Next free id FE-71), prereg round 281 (the ledger holds round-280). The orchestrator claims each by mkdir before commit 0. The plan claims MF-141 and FE-71.
- The other three cards take MF-142 to MF-144, FE-72 to FE-74, rounds 282 to 284; task-555 also takes migration 347 and two census S refs.
- The queue row is the orchestrator's, written at launch and at fold. The lane does not edit .cursor/MCFRONTEND-QUEUE.md.
- The three new cards are registered before this card launches, because this card's page table names task-554 and task-556 as owners (section 5 row 1).

1. Rules quoted first
Ruling: RR-1222 "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."
Ruling: RR-1225 "I didn't realize the from the top on the main viewer doesnt appear for the renovation options because it should - it is standard all options are the same"
Ruling: RR-1226 "great! splitting it is fine.. but you should just do it now"
Ruling: RR-1218 "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"
Ruling: RR-1220 "My preference is preplanned checklists and gathering all the files in advance to get the process right."
Ruling: RR-1223 "Please begin and follow the process and avoid errors - dont miss a step"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html "Addition Back/Up"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html "Expand Envelope · Full"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html "Full Gut Job"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html "Basement Reno · With Underpinning"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html "Basement Reno · No Underpinning"
- Rules served: fe.05 (no maths in the UI), fe.06 (not_evaluated always shown), fe.07 (same on every target), fe.18 (every field binds a declared source), fe.24 (a catalogue row reaches every target with no front-end code), fe.41 (summary items are references), fe.44 (metric stored, both units sent), fe.48 (a mock is a design input), fe.56 (locks proven red).

2. The ids (settled)
- Decision: o7 stays and becomes Addition Back; five new section ids o9, o10, o11, o12, o13 follow it in table order, before o8. Page order: o1 to o6, o7, o9 to o13, o8.

| id | Name | scenario (building type) | size.value field (the cost line's own field, scripts/lib/parcel-cost.js:416-421) | stored picture key (unchanged) |
|---|---|---|---|---|
| o7 | Addition Back (exists, page-text.json:209) | renovation_addition | reno_back_gfa_m2 | o7/renovation_addition/back |
| o9 | Addition Back/Up | renovation_addition | reno_addition_gfa_m2 | o7/renovation_addition/back_and_up |
| o10 | Expand Envelope · Full | renovation_expand | reno_expand_gain_m2 | o7/renovation_expand |
| o11 | Full Gut Job | renovation_interior | reno_existing_gfa_m2 | o7/renovation_interior |
| o12 | Basement Reno · With Underpinning | renovation_basement_underpinned | reno_basement_underpinned_m2 | o7/renovation_basement_underpinned |
| o13 | Basement Reno · No Underpinning | renovation_basement_finish | reno_basement_finish_m2 | o7/renovation_basement_finish |

- Why this breaks least: o7 is held by stored things a rename would orphan.
  - The six picture keys "o7/..." are media_assets.scenario_key values (src/lib/report-projection/pictures.ts PICTURES_SQL) and are listed in scripts/surfaces/_schema/media-contract.json:91-96.
  - The neighbours contract names o7 (scripts/surfaces/_schema/coa-neighbours-contract.json:70).
  - A stored favourite may name o7 (user_tracked_lots.favourite_scenario_key is free text, migrations/335:25; the closed list is pageOptionIds, src/lib/parcels/tracked.ts:63).
  - mobile/__tests__/fixtures/tracked.situations.json:237, :246 name o7.
- Retiring o7 for six new ids would move all of those and the same pins. Keeping it moves no stored value.
- The picture key strings do not change. In report-images.json :183-233 only the `option` member of the five non-Back rows moves to its section id, `pick` becomes fixed, and `drawn_by: task-138` is removed on all six.
- Two sections share the building type renovation_addition. The binding is by section and key (project.ts:266-275, :296), so this is allowed; test T3 pins it.
- Cost of two-digit ids: regex pins that assume one digit are widened to one or more digits (section 5 rows 18 and 26).

3. What is built
3.1 The standard-parts table (RR-1225), compared part by part with o1 (report-page.json :869-1717) and o5 (:4867-5003). "A" means task-554 builds it; until then it is an owed entry tagged task-554.

| Standard part | The six after this card | Difference and its ruling |
|---|---|---|
| label, number (B1) | none | No option number: the card note of 2026-12-20 ("no number such as Option 7"; the mock has none). The o7 label and number parts and their two texts are removed. |
| title (B2) | all six | none |
| Most space tag (B3) | all six | none; flags most_space_o9 to o13 come from the table (project.ts:716) |
| main picture (the B4 frame) | all six | none; the place is the row of report-images.json |
| concept gallery (GAL: gal.region, gal.concepts, gal.prev, gal.next, gal.dock, gal.slides) | all six, flags gal_o7 and gal_o9 to gal_o13 | none; it draws when concepts are stored (none today; RR-1170 item 1bc says later) |
| See blueprint (BP) | none | As o5: no renovation blueprint place exists. Owed row 9.4. |
| From above and From the side (headings, drawing, picture, figure rows) | A | Built next by task-554; six owed entries (brief B17) tagged task-554, in the form of the o8 B17 entry |
| Size tile (size.badge, size.label, size.suffix, size.value, size.unit, size.button) | all six, value bound to the field of section 2 | The suffix is new (3.4) |
| Size sheet (heading, the size row, the reason note, hide) | all six | The Back figure rows join in A. The By-laws that apply list is not built: no renovation class in the by-law results contract (owed row 9.5). |
| Cost tile (cost.label, cost.value, cost.sub) | all six, value waiting | As o5 to o8 today: no scenario cost run (task-277) |
| By-law variances heading, neighbours question | all six | none |
| Neighbours answer | o7 keeps its bound pair; o9 to o13 waiting | The contract has one renovation family, on o7 (as o6 and o8 have none). Owed row 9.6. |
| Can you build bigger? (bigger.q, bigger.answer, How?) | none | RR-1222 item 2: not now. The o7 bigger.q and bigger.answer parts (:5154-5163) are removed. Three owed entries (brief B12) tagged task-276 for o7, o9, o10; o11 to o13 have none. |
| Ad slot | one `ad` section (id ad_reno) after o13 | The declared slot renovation_section (report-v2.decl.json :2489-2494; ad-contract.json :4) is placed once for the group, in the ad_o2 form (:2645-2650). A Sponsored line inside every option is owed (row 9.7). |
| Favourite heart | all six | host state; pageOptionIds grows from the table |

3.2 Waiting parts. A figure with no value yet is a pending part with `pending: available` ("Not yet evaluated", page-text.json:184, RR-1198), a `task` tag and a `why`:
- cost.value on all six: task-277 (the o7 tag "task-277, task-138" loses task-138).
- nbr.answer of o9 to o13: NO TASK, in the o6 and o8 form (:5084-5088).

3.3 What a user sees after this card alone
- MAXBLD_WEB_LIVE is false (src/lib/surfaces/maxbld-web.ts:22), so no live lot serves the page today; the states below are what the page draws when it does, and what the goldens and the landing sample show.
- A lot with no stored renovation rows (every lot, because nothing can write house details until task-555 and task-556): six renovation options are listed, each with its title, picture place, tiles and variances, and Not yet evaluated on its size and cost. That is the projection's existing not_evaluated state for an option with a scenario and no stored permitted row (project.ts:600-614). Option 7 shows the same phrase on its size today (:5118-5134).
- The six have no From above or From the side yet. Options 6, 7 and 8 have none today, so nothing a user has is removed; the views arrive with task-554.
- A lot with stored rows (the new golden state only): each of the six shows its size.
- Nothing is blurred and nothing is broken.
- Stored reports: Option 7 has no scenario today. With the six scenarios and size fields, RECORD_TYPES (project.ts:471) grows from three to eight and RECORD_FIELDS (:473) from 25 to 31, so RECORD_SHAPE_SHA (:475) moves and every stored report is recomputed on its next read, as at task-503 and task-132. No code of report-record.ts changes.
- The See details reason of a renovation option reads the stored status of its row through the existing status texts (seed-report-v2.mjs:644-657). The lane confirms at its first edit which reason a lot with no house details returns; a sentence that asks for an entry before task-556 is a STOP for a grounder.

3.4 Words (task-137's, built here). New page-text.json keys:
- option.o9.title to option.o13.title (the five names of section 2).
- tile.size.suffix.o7, .o9, .o10, .o11, .o12, .o13: ": Back", ": Back and up", ": Expand to the full envelope", ": Gut job (envelope unchanged)", ": Basement underpinning", ": Basement renovation (no underpinning)". Each is a content part of the new role size.suffix after size.label.
- Removed: option.o7.label, option.o7.number.
- Not here: Addition and the reason words (task-554); the form and prompt words (task-556); chip words and counts (Card B); Locked and Unlocked (C2, task-537).
- No mobile content.json key changes: the phone reads these words as page parts. emit-mobile-surfaces is check only.

3.5 Pictures (RR-1049, RR-1163)
- mainKeyOf (pictures.ts:74-83) returns the fixed key of each section once the rows carry the section id. Its header comment (:71-72, "never a renovation scenario (task-138)") is rewritten.
- The storeys fact that picks the set is the stored value of the option's own `<o>.side.storeys` part (project.ts:787-801). No renovation section has that part in this card, so the fact is null and the place's default set is read. task-554 binds it for o7; task-556 brings the entered storeys for the other five.

3.6 Code
- src/lib/surfaces/report/core.ts: kinds.option gains size.suffix; the gallery's {label} fill takes the title text when a section has no label part; a summary item of a section with no label part carries the name only. The gal flags come from the table (:666 already loops the declared flags).
- src/lib/report-projection/project.ts: the comment at :140 only, unless a named red test shows more (the option lists come from the table).
- src/lib/report-projection/pictures.ts: the comment at :71-72, and a new pure export pictureLabelOf(page texts, option id): the option's label text, or its title text when it has no label.
- src/components/report/ReportPage.tsx: Option and Tile draw a section with no label or number part, and the size.suffix part.
- mobile/src/components/surfaces/ReportBinding.tsx: option() places size.suffix and tolerates no label or number. :1085 STORY_OPTION_KEYS is the loader's and stays.
- mobile/src/constants/reportPage.ts: one class for the suffix, from existing tokens.
- scripts/surfaces/report-page-capture.ts: PAGE_STATES (:31) gains `renovation` and MOBILE_PAGE_STATES (:174) gains page_renovation, each from its own authored response fixture.
- src/lib/parcels/lookup-flow.ts: :174 labelOf calls pictureLabelOf, and :35 imports it; an empty label is refused by core.ts:477, so without this a renovation picture is dropped.
- src/components/surfaces/web/sampleScene.ts: sceneOptionsOf (:22-40) groups the summary's parts by their option id, not at each item.label; an option's number is the number in its id, not its place (:37, :54); only an option that has a size and a model in specsAll is built (the eight of today); fillThumbs (:463-470), the angle and model lookups (:454, :499, :505, :608) and optFrame (:553-559) take that number and skip an option with no model.
- src/components/surfaces/web/LandingSampleAnimation.tsx: :73 draws the label span only when the cell has a label.
- src/components/surfaces/web/landing-sample.css: only if the cover's thirteen cells do not fit its three-column grid (:rc-gl); the rule strings pinned at web-landing.ui.test.tsx:711-717 are re-pinned in the same commit.
- No new component (existing: Text, View, Image, Svg and Button in SurfaceRenderer.tsx:36; the web Tile, Gallery and Frames).

3.7 Landing sample (trap 5). web_landing.sample.json carries the six sections, because the sample is built from the table by report-page-capture. The sample holds no pending part, no "not yet" text and no empty text (web-landing.logic.test.ts:406-408, RR-0604), so every waiting part of the six takes an illustrative fill: the size of each, the cost of each, and the neighbours answer of o9 to o13. Its authored fills (:11, :240-246, :1346-1378, :8453-8460): the summary heading "8 options" becomes "13 options"; the o7 fill "Renovation (Rear Addition)" 640 becomes Addition Back with the mock's illustrative 540; o10 1,180; o11 1,650; o12 780; o13 780; o9's size and the six costs are authored illustrations with no source in the mock and are named for the operator's look (acceptance 11). The scene builds the eight options that have a model; the cover lists thirteen cells, five with no drawing. Illustrative only (fe.05).

3.8 Spec records: a new Spec 135 row FE-71 (the six renovation sections: ids, scenarios, size fields, the parts table, the removed number); the Next free id line (:17) moves to FE-72 by dated note; Spec 126 gains one dated note (prior text kept); Spec 136, the rule map and rule-lists-by-kind.md are regenerated.

4. Tests first. Every new lock has a planted twin seen to fail (fe.56).
4.1 New locks, in src/tests/surfaces/report-page.logic.test.ts unless named:
- T1 the six sections exist in the order o7, o9 to o13 before o8, each kind option with its scenario of section 2. Twin: swap two, expect red.
- T2 the standard-parts table of 3.1 as data: for each of the six the role list equals the expected list. Twin: drop cost.label from o11.
- T3 two sections on renovation_addition bind different size fields. Twin: point o9 at reno_back_gfa_m2.
- T4 no bigger.* part on any of the six; the three task-276 owed entries exist. Twin: add bigger.q to o10.
- T5 no label or number part on the six, and no text key option.o7.label or option.o7.number. Twin: restore the part.
- T6 the six owed entries tagged task-554 exist, one per section. Twin: remove one.
- T7 projection (src/tests/customer-report-read.logic.test.ts): with stored renovation rows each of the six sends its size in the tile's rule; with no rows all six are in not_evaluated and no o7 or o9 to o13 size key is sent. Twin: a stored row whose status is not computed sends no key.
- T8 pictures (src/tests/report-pictures.logic.test.ts): mainKeyOf of each of the six returns its key of section 2. Twin: an unknown option returns null.
- T9 phone totality (mobile/__tests__/reportPage.behaviour.test.tsx): every part of the six is placed or marked in the closed tree and the open tree; the binding throws on an unplaced part. Twin: a planted unplaced role throws.
- T10 web and phone parity: the new golden state renders the same parts on the four targets (src/tests/surfaces/report-golden-parity, re-run, not edited).
- T11 the ad section: ad_reno follows o13 and binds renovation_section. Twin: bind it to an undeclared slot, expect the RR-PAGE refusal.
- T12 pictureLabelOf (src/tests/report-pictures.logic.test.ts): Option 1 reads its label; each of the six reads its title; never the empty string. Twin: an option with neither text throws.
- T13 the scene (src/tests/surfaces/web-landing.ui.test.tsx): sceneOptionsOf returns the eight modelled options, o7 with label '' and name Addition Back, o8 numbered 8; no option of the six but o7 is built. Twin: a summary item with no item.label is not merged into the item before it.
4.2 Existing pins: section 5.
4.3 Red evidence: docs/reports/red-evidence/MF-141/c1-red.txt holds the HEAD sha and the failing names. The phone red is run in the pre-push form (npm --prefix mobile run test:ci, coverage off, the two file paths), then the phone typecheck. The web red is a refused commit whose hook output is saved, the edits then unstaged (the mcphone552 form, PLAN-553 section 5).

5. Pin table (this card). "run" means the new value is copied from a run's Received, never by hand. "SHARED" means a later card moves it again; the shared table gives each card's value.

| # | File:line | Pins today | This card pins | New value from |
|---|---|---|---|---|
| 1 | src/tests/surfaces/report-page.logic.test.ts:210 PINNED_OWNERS | task-135, 138, 262, 276, 277 | task-135, 262, 276, 277, task-554, task-556 | table (order by run); SHARED |
| 2 | :272 PINNED_NO_TASK_GAPS | 22 | 22 plus the new NO TASK gap strings of the five neighbours answers | run; SHARED |
| 3 | :315 PINNED owed by section | o7: 4 | o7: 3 (R+24 to task-556, B12, B17), o9: 2, o10: 2, o11: 1, o12: 1, o13: 1 | arithmetic, confirmed by run; SHARED |
| 4 | :318 owed length | 27 | 33 (minus REN, REN-UB, RIMG; plus three B12 and six B17) | run; SHARED |
| 5 | :411 pending set and count | 36 | run | run; SHARED |
| 6 | :471, :476, :485 section order | ..., o7, o8, ... | ..., o7, o9, o10, o11, o12, o13, ad_reno, o8, ... | table; SHARED |
| 7 | :610 summary option refs | o1, o3, o4, o5, o6, o7, o8 | plus o9 to o13 in page order | table |
| 8 | :623, :625 planted drop list | o5 to o8 | plus o9 to o13 | table |
| 9 | :834-841 option ids and number parts | o1 to o8, each with one number part | the thirteen ids in page order; one number part on o1 to o6 and o8, none on the six | table |
| 10 | :1401 golden files | 42 (36 page, 6 props) | 47 (state renovation: 4 page files, 1 props) | count; SHARED |
| 11 | :1416 FAMILY, :1435 nbr flags 16 | o1 to o5, o7; 16 | unchanged (no family added) | checked by run |
| 12 | :1442, :1458 neighbours answer per id | eight ids; o6, o8 pending | thirteen ids; o6, o8, o9 to o13 pending | table |
| 13 | :1475 bigger answer available | o4, o5, o6, o7, o8 | o4, o5, o6, o8 | table |
| 14 | :1526 title map | option.o7.title | plus the five titles | texts |
| 15 | :1555 strip, :1567 targets 22 | o5 to o8; 22 | plus o9 to o13; run | run |
| 16 | :1850-1856 maps, :1896 | O18; bigger.answer, size.badge, size.value maps | thirteen ids; bigger.answer without o7; size.badge and size.value without o7 (bound) and without o9 to o13 (bound); How? list :1896 with o9 to o13 | table |
| 17 | src/tests/surfaces/report-page.ui.test.tsx:225, :660 | eight hrefs | thirteen | table |
| 18 | src/tests/customer-report-read.logic.test.ts:400 and src/tests/customer-report-compute.logic.test.ts:301 | /^o\d\./ | /^o\d+\./ | by hand (regex) |
| 19 | src/tests/customer-report-read.logic.test.ts:168, :219, :236, :426-436 | flag maps to o8 | plus most_space_o9 to o13 | run; SHARED |
| 20 | src/tests/surfaces/report-mobile.logic.test.ts:80 | ..., o6, o7, o8, ... | with the five and ad_reno | table; SHARED |
| 21 | src/tests/surfaces/report-shell-fields.logic.test.ts:22, :98 | eight ids; o5 to o8 | thirteen; the shell list as the test's own rule gives | run |
| 22 | src/tests/report-most-space.logic.test.ts:49 | eight flags | thirteen | table |
| 23 | src/tests/surfaces/report-gallery.logic.test.ts:49 | "no gal flag for o6 or o7" | gal_o7 and gal_o9 to gal_o13 declared; none for o6 | table |
| 24 | src/tests/report-pictures.logic.test.ts:75, :82, :129-132, :485 | o7 reads its fixed key; lists to o8 | six fixed keys; lists of thirteen | table; SHARED (the storeys facts) |
| 25 | src/tests/surfaces/report-pictures-render.logic.test.ts:180-181 | scenario_key and words of the tuner rows | unchanged (keys and `words` do not move) | checked by run |
| 26 | src/tests/surfaces/web-landing.ui.test.tsx:131, :576, :709, :798; regexes :705, :783, :785 | eight; "Option 7 ... 640"; (o\d) | thirteen; the six fills of 3.7; (o\d+) | sample; regex by hand; SHARED |
| 27 | src/tests/surfaces/web-landing.logic.test.ts:388, :402, :623; F12 :138-145 | names; eight ids | the six names; thirteen; F12 unchanged | sample |
| 28 | src/tests/report-roof-pair.logic.test.ts:164-169 digest of o1, o2, o5, o6, o7 | current sha | new sha | run Received; SHARED |
| 29 | src/tests/report-schema.logic.test.ts:316-324 gap sentence and rows | current counts | regenerated | report-schema.mjs output; SHARED |
| 30 | src/tests/admin-report-preview-live.logic.test.ts:251, :262 | option.o7.label and option.o7.number each used once | both rows removed | by hand |
| 31 | src/tests/parcels-tracked.infra.test.ts:409 | eight ids | thirteen | table |
| 32 | mobile/__tests__/reportPage.behaviour.test.tsx:701; :98-118 chip | eight ids; "Hide details\|22" | thirteen; chip unchanged expected | table; run; SHARED |
| 33 | mobile/__tests__/reportScreens.golden.test.ts:478; :247-279 part indexes; :361 regex | o5 to o8; o1 indexes; /^o[0-9]+-/ | plus o9 to o13; o1 unchanged; the regex already takes two digits | run; SHARED |
| 34 | src/tests/surfaces/surface-validate.logic.test.ts:113 stdout | "18 states x 4; owed 13 states / 52 files" and the string count | run | run; SHARED |
| 35 | src/tests/surfaces/ad-slot.golden.test.ts:54, :123-124, :192; src/tests/surfaces/ad-targeting-keys.logic.test.ts:70-78 | the tree's slot list; the placement's targeting | unchanged: they pin the report tree and the placements, not the page table | checked by run |
| 36 | src/tests/surfaces/surface-conformance.logic.test.ts:593 | 182 descriptors | unchanged (no descriptor) | checked; SHARED (task-555) |
| 37 | src/tests/surfaces/report-page.ui.test.tsx:562 chips | ['22','23'] | unchanged (Options 1 and 2 only) | checked by run |
| 38 | docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17 Next free id | FE-71 | FE-72 | by hand; SHARED |
| 39 | src/tests/report-record.logic.test.ts:125, :137 | three record types; 25 fields | eight types; 31 fields | table, confirmed by run; SHARED (task-554 adds seven fields) |
| 40 | src/tests/surfaces/report-page.logic.test.ts:611, :619 | '7 options'; '8 options' | '12 options'; '13 options' | table |
| 41 | src/tests/surfaces/report-page.ui.test.tsx:227, :678, :865, :879 | '8 options'; 8 rail links; 8 items; 8 rows | '13 options'; 13 each | table |
| 42 | src/tests/surfaces/report-shell-fields.logic.test.ts:75-80 | every option's label reads Option i+1 | the label on o1 to o6 and o8 by its own number; none on the six | table |
| 43 | src/tests/surfaces/web-landing.logic.test.ts:392, :393, :396, :397 | '8 options'; eight labels; eight sizes; eight "Max build:" | '13 options'; seven labels; thirteen sizes; thirteen | sample |
| 44 | src/tests/surfaces/web-landing.logic.test.ts:399-410, :623-626, :651, :659 | o1 to o8; nothing pending; 8 sections; every option reads the bigger sheet | thirteen; nothing pending (unchanged rule); 13; the sheet check on the options that carry it | sample |
| 45 | src/tests/surfaces/web-landing.ui.test.tsx:570-579 | eight built options by place; times 26200, 27450, 29250 | eight built; o7 label '' name Addition Back 540; times unchanged | run |
| 46 | src/tests/surfaces/web-landing.ui.test.tsx:704, :724-726, :793-801, :811 | aria-label "8 options"; 8 thumbs by place; 8 cards each pictured | "13 options"; 13 cells, 8 drawn by id number; 13 cards, 8 pictured | run |
| 47 | src/tests/admin-report-preview-live.logic.test.ts:303 | eight labels and eight numbers | seven and seven | by hand |
| 48 | src/tests/parcels-lookup-page.logic.test.ts:212-213; src/tests/customer-report-read.logic.test.ts:743 | two import lines of lookup-flow.ts; the importer list | unchanged (the pictures import line at :35 is not pinned) | checked by run |

Any red not in this table is a STOP (H 4.4): the lane reports, a route grounder rules, the one path joins the Files line by the card tool with a dated note in the form of 29b5ba5cb.

6. Commits, each through the real hooks, each with Task: task-138, McFrontend-Task: MF-141 and the Operator-Ruling lines; no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token in a message (trap 3). Every commit that stages a src, scripts or mobile path stages the card with one CLI dated note; the Files line is untouched.
- C0 records: prereg-MF-141-1.json and docs/reports/panels/MF-141.json with the card, before any surface path moves (copy 7df8a7798, task-553's C0). The prereg: rules fe.05, fe.07, fe.18, fe.24; no by-law moves; expected_tests the test files of section 5; expected_other_moves the generated files of section 7; plan_ref PLAN-138-v1.
- C1 phone tests red: the two phone test files, c1-red.txt and the card. The web red is the refused-commit form (4.3). No push between C1 and C2 green.
- C2, ONE work commit: report-page.json, page-text.json, report-images.json, the sample fills, the capture state lists; core.ts, ReportPage.tsx, ReportBinding.tsx, reportPage.ts and the two comment edits; every web test re-pin of section 5; every regenerated file of section 7 with the new golden state; the Spec 135 row, the Spec 126 note, Spec 136 and the rule map; c2-green.txt cut to its summary lines; the card. It is one commit because the phone binding throws on an unplaced part and the hook's related run covers every reader of the table.
- C2 also carries lookup-flow.ts, sampleScene.ts, LandingSampleAnimation.tsx (and landing-sample.css if it moves) and the report-record re-pin: the sample is rebuilt from the table in the same commit, so the scene cannot land later.
- The wide related run at the first edit of C2 (H 4.3): the reader tests of section 10, before staging.
- Measured stop after C2: node scripts/hooks/check-lane-close.mjs --review-diff task-138, counted in characters. Over the bound in force: STOP before the station; section 11.
- The station suite runs on C2 with a clean tree, before any review input. Then one records-only commit with in-out-single.txt; one separate reviewer; GROUNDER.md saved by save-report and committed before any fix.
- A fix is a new work commit with the card note, then the station again; no path is edited after its confirmation.
- Close: one records-only commit, status BUILT by the CLI.

7. Regeneration, in the order of Spec 137 7.1 (:211), each writer followed by its --check:
- node scripts/surfaces/_schema/seed-report-v2.mjs --write: report-presentation.json (the page lines) and report-v2.decl.json.
- node scripts/analysis/report-schema.mjs --write: docs/reference/maxbld-report-v2-schema.md (the gap rows and the count sentence).
- npx tsx scripts/surfaces/report-capture.ts: src/tests/fixtures/surfaces/report/.
- npx tsx scripts/surfaces/report-page-capture.ts: src/tests/fixtures/report-page/ (every page golden and the new state) and web_landing.sample.json.
- The phone golden test with REPORT_PROPS_WRITE=1 (the only writer of the props member, trap 9), then the same without the variable.
- Check only: node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check; node scripts/surfaces/emit-mobile-surfaces.mjs --check; node scripts/violations/generate-surface-registry.mjs --check; node scripts/analysis/rule-lists.mjs page --check.
- node scripts/surfaces/generate-surface-handbook.mjs --write, then --check (Spec 136, the rule map, docs/reports/generated/rule-lists-by-kind.md).
- Response fixtures (trap 5): the new state's fixture carries the six size value keys; each existing fixture gains the most_space_o9 to o13 flags where the capture writes flags.

8. Layout (trap 12)
- Phone at 360 and 375: each renovation option is the existing option card in the existing order: the title row (no number badge), the picture or gallery, the two tiles side by side, the variances. The longest title, "Basement Reno · With Underpinning" (33 characters), wraps to two lines at 360 in the title class. The longest suffix, ": Basement renovation (no underpinning)", wraps under the tile label. No fixed text height, line cap or font cap is added (RR-1198 item 3, RR-1200).
- Tablet: the phone column stays capped at 430 px and centred (mobile/src/constants/reportPage.ts:66).
- Web: as Option 5 at each width (frame A0); the rail and the This lot box list thirteen items.
- Estimated from character counts, not measured on a device; the look is acceptance 11.

Failure-path block:
null: applies, 3.2 and T7: a size not computed sends no key and draws the null dash; a figure with no value yet draws the waiting phrase.
link expired: applies, 3.5: the six main pictures and galleries are signed links read through the existing picture path, whose expiry handling is unchanged; a cached link that lapses later drops the picture as on Options 1 to 5.
request fails: not applicable, this card adds no request; the six sections arrive in the one page response already made.
row absent: applies, 3.3 and T7: with no stored renovation rows the six options are not_evaluated and show Not yet evaluated.
user not entitled: not applicable, the entitlement gate runs before any page is built and this card adds no route or gate.
Reduce Motion: not applicable, this card adds no motion; the gallery keeps its existing reduced-motion behaviour unchanged.
read error: applies, 3.5: a failed or timed-out picture read sends no picture and the empty stage is drawn, as today; a failed report read keeps its own screen.

Database: adds no table, the work changes the page table, page texts, the images table, the capture state lists, two drawing files, generated copies, tests and spec records, with no migration and no stored row.
Ids claimed: MF-141, FE-71

9. Owed rows (RR-1018), each on an existing card before close
- 9.1 Can you build bigger? on Back, Back and up and Expand envelope: task-276 (its note of 2026-12-20). Three owed entries tagged task-276.
- 9.2 The From above and From the side views on the six and the Back figures: task-554 (six owed entries).
- 9.3 Add house details (R+24): task-556 (the entry's server side is task-555).
- 9.4 Renovation blueprints: task-126 (GAP.2, the report image files, LATER).
- 9.5 By-laws that apply on the renovation size sheets: NONE found (grep "By-laws that apply" over open cards); the orchestrator names the card.
- 9.6 Neighbours families of the five new options: NONE found (grep coa_neighbours, "neighbours famil"); the orchestrator names the card. task-276 holds the renovation CoA row and is the nearest.
- 9.7 A Sponsored line inside every option (the mock, RR-1108): NONE found (grep Sponsored, ad_scenario, "open item 17"); it joins the existing o3 D2 gap, which is NO TASK today.
- 9.8 Card B: category chips, counts, the lock flag. C2 and task-537: Locked and Unlocked, the loader. Card D: the layout.

10. Readers of the Files line that the work does not change (from node scripts/analysis/plan-readers.mjs --task task-138 at 292e3ada3; each importer was opened at its reading line; one path per line)
- src/tests/: not changed, except the tests on the Files line; the others read the table through core.ts or the goldens and hold no pin on option ids, counts, labels or record shape, and are in the wide related run.
- mobile/__tests__/: not changed, except the two phone tests on the Files line; the others read the binding's exports, whose names stay, or the loader's own option keys.
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports REPORT_SLICE and reportScreenState only and passes hearts by whatever option id the page carries.
- mobile/src/components/surfaces/ReportPageHost.tsx: not changed, it draws the trees the binding returns and keys on no role or option id.
- mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it reads class names of reportPage.ts by key; one key is added and none is changed.
- mobile/src/components/surfaces/SearchBinding.tsx: not changed, it imports REPORT_HEX only, the colour table, which this card leaves as it is.
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports the HeartState type only and its optionId is any non-empty string, not a closed list.
- scripts/analysis/gates/rule-map.mjs: not changed, it holds the paths of the rule map and the handbook, both regenerated by their writers.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads queue rows and register rows in their standing form; MF-141 and FE-71 are written in that form.
- scripts/analysis/report-schema.mjs: not changed, it walks sections and parts of any id and holds no one-digit id pattern; it is run with its write and check forms.
- scripts/analysis/rule-lists.mjs: not changed, it names the generated rule-lists page as its own output path and is run in its check form.
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it reads states.lifecycle of report-presentation.json only, which this card does not move.
- scripts/surfaces/generate-surface-handbook.mjs: not changed, it reads the register's rows to write Spec 136 and is run with its write and check forms.
- scripts/surfaces/report-capture.ts: not changed, it builds the report tree states of states.json through buildTree, not the page table's sections.
- scripts/surfaces/report-pictures.ts: not changed, it reads key, form, tuner_row and words of each picture row; this card moves option, pick and drawn_by only.
- scripts/surfaces/_schema/seed-report-v2.mjs: not changed, it writes report-presentation.json from the authored texts and is run with its write and check forms.
- scripts/violations/generate-surface-registry.mjs: not changed, it holds the Spec 126 path as a constant and reads no dated note of that spec.
- src/app/admin/placements-preview/page.tsx: not changed, it imports the ReportRenderError class only, which this card does not touch.
- src/app/admin/report-preview/goldens.ts: not changed, it imports the sixteen tree goldens and the four v21 page goldens by name; the new state adds files it does not import.
- src/app/admin/report-preview/page.tsx: not changed, it passes the v21 golden through pageViewOf to ReportPage, which draws whatever sections the golden holds.
- src/app/api/parcels/lookup/route.ts: not changed, it calls runLookupFlow, whose name, arguments and answer stay as they are.
- src/components/report/ReportView.tsx: not changed, it draws the older report tree and reads states.view of the presentation file, neither moved here.
- src/components/surfaces/web/StaticBinding.tsx: not changed, it mounts ReportPage and LandingSampleAnimation by name and reads states.checked keys only.
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it imports the Lineage and PageResponse types only, whose shapes this card leaves alone.
- src/lib/media/list.ts: not changed, it reads key and words of each picture row for the admin list; neither member moves.
- src/lib/parcels/consumer-lookup.ts: not changed, it imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not touch.
- src/lib/parcels/what-we-checked.ts: not changed, it imports the constant LOT_SIZE_PLAUSIBLE_M2 only, which this card does not touch.
- src/lib/parcels/lot-size-entry.ts: not changed, it reads the lot size sheet's page texts by key; none of those keys is added, moved or removed.
- src/lib/parcels/lot-view-rule.ts: not changed, it reads drawing.states and drawing.classes of the table, which this card leaves as they are.
- src/lib/parcels/report-compute.ts: not changed, it hands every stored row to projectStoredPage and names no building type or option id.
- src/lib/parcels/report-page.ts: not changed, it calls buildPage and pageViewOf with the response as given and names no section or role.
- src/lib/parcels/report-record.ts: not changed, it loops RECORD_TYPES and RECORD_FIELDS as exported; both grow from the table (3.3) and its code needs no edit.
- src/lib/parcels/tracked.ts: not changed, its closed favourite list is pageOptionIds, which grows from the table with no edit.
- src/lib/placements/contract.ts: not changed, it reads ad_placements of the presentation file; the slot renovation_section is already among them.
- src/lib/placements/preview.ts: not changed, it runs buildTree over two tree goldens of the older report tree, not the page table.
- src/lib/report-projection/read-stored.ts: not changed, it takes pageBindings, pageOptions and projectStoredPage as exported and reads owner input as before.
- src/lib/surfaces/maxbld-landing.ts: not changed, it passes the sample's rendered tree to pageViewOf and trims the summary to the first three options, o1 to o3.
- src/lib/surfaces/report/data.ts: not changed, it imports the table, the declaration and the presentation file whole and holds no logic of its own.
- scripts/surfaces/_schema/media-contract.json: not changed, the six picture key strings it lists are not renamed.
- scripts/surfaces/_schema/coa-neighbours-contract.json: not changed, o7 keeps its family and no family is added.
- scripts/surfaces/_schema/report-page.schema.json: not changed, no section kind or part member is added; the role lists live in the table's kinds.
- scripts/surfaces/_schema/ad-contract.json: not changed, the slot renovation_section is already declared in it.
- scripts/surfaces/_schema/placements-contract.json: not changed, the slot renovation_section is already declared in it.
- scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json: not changed, its renovation keys (:54-55) are the loader's and no report word is a screen-content key.

11. Size, by file, goldens and props exempt (estimated, not measured)
- report-page.json about 48,000 (six sections of about 35 parts, the owed moves, the ad section).
- web_landing.sample.json about 30,000 (six built sections and the fills).
- tests about 42,000 (section 5 and the eleven new locks).
- Spec 135 about 28,000 (the new row and line 17 whole), Spec 126 about 4,000, Spec 136 and the rule map about 4,000.
- records and red evidence about 20,000, with c2-green.txt cut to summary lines.
- the schema md about 9,000; page-text, presentation, decl and the images table about 7,000; code and the capture lists about 12,000.
- Total about 195,000 (range 175,000 to 215,000). Comparables: task-553 measured 172,529 for five parts on four options; task-552 191,587; task-132 437,620.
- This is over the 160,000 of Spec 137 7.1 and at the 200,000 ceiling (RR-0716). The single form has no size flag; the measure is taken after C2. Between 160,000 and 200,000 a grounder rules the raise with --max-chars N --ruling RR-NNNN (the RR-1199 reading; the task-553 precedent). Over 200,000 is the operator's.
- No further honest seam exists inside this card: the table, both drawing files, the sample and the pins must move in one commit.
- added by the readers check: sampleScene.ts and LandingSampleAnimation.tsx about 7,000, lookup-flow.ts and pictureLabelOf about 1,000, the added re-pins and two tests about 7,000; the total is about 210,000, over the 200,000 ceiling, so the raise is the operator's (RR-0716).

12. Before launch (orchestrator) and before close (lane)
Before launch:
1. Register task-554, task-555 and task-556 by the card tool first, so PINNED_OWNERS names existing cards.
2. Claim ids/MF-141, ids/FE-71 and round-281 by mkdir; read each owner file; run node ~/Buildo-scratch/ids/check.mjs ~/Buildo-wt-board.
3. Put this plan on the card as text through the card tool once; no note or edit after the plan review binds it (H 0.5, 0.6).
4. Grep the Files line for "(" and for the two commit 0 paths. Run plan-readers.
5. Lens calls bare, one per part; a plan over 120,000 characters uses --max-chars N --ruling RR-0710 for that round (H 2.1). Three seats. The grounder, then the fold checker.
6. Name the existing cards for owed rows 9.5, 9.6 and 9.7.
7. Dry-run the launch on the current board; scan the brief with guard.mjs (H 3.1). The queue row at launch in the form of the last row. Both node_modules links.
Before close:
1. The wide related run at the first edit; every --check of section 7 green; the measured stop.
2. grep src/tests, mobile/__tests__ and scripts/tests for task-138 named as an open card. PINNED_OWNERS :210 is the one place and C2 removes it; the example open card planted near :227 must not be task-138.
3. The station on the last work commit, then the inputs. The panel record is updated in a work commit, never the closing commit.
4. Owed rows 9.1 to 9.7 are on their cards. Acceptance 11 stays open at BUILT unless the operator has looked.

Known traps block:
1: not applicable, every count this card moves is moved once, in C2; the later cards' second moves are in the shared pin table.
2: applies, section 7 and the Files line: each generated file with its writer.
3: applies, section 6: no register or rule token in a message; the register row is named in words.
4: applies, section 0: head fd2528b20; no cited repo file is under a live lane.
5: applies, 3.7 and section 7: every page golden, the new state's response fixture and the landing fills move with the table keys.
6: not applicable, no new file is added under a chk3 component glob; the only new files are records and goldens.
7: applies, section 5: every pin found by grep of path strings and ids is in the table; any other red is a stop.
8: applies, 3.3 and 3.5: a size reads the stored parcel_maxbld_scenarios row of the section's building type when its status is computed; the gal flags are buildPage's own, from the validated response.
9: applies, section 7: REPORT_PROPS_WRITE=1 is the named writer of the props member of the page goldens.
10: applies, the Files line is written once, in the Description; this plan refers to it.
11: applies, section 6: reviewer and grounder files are written once with save-report; the card status moves once, at close.
12: applies, section 8: 360, 375, the tablet and the web.
13: applies, 3.2 and 3.3: the one waiting phrase Not yet evaluated (RR-1198, page-text.json:184); the null dash for a size not computed.
14: applies, section 9: every item of the card's notes that is not built here has its row and its card.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (task-79, PLAN-79-v5 section 8 O1; plan review ruled by grounder Sonnet-Rule-PG79, fold check PASS, evidence commit 5a9c86111): on cost, the renovation lines are RR-0944's six (back, back and up, expand envelope, gut job, basement renovation, basement underpinning; new basement disregarded), built on task-79; this card's 'RA RI RB RE RF; UB excluded' title is superseded on cost.

Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 sections 3 and 7; RR-0632, RR-0985): task-485 keys the main pictures by option and chooses them by the storeys the option states in its From the side storeys line. When this card adds that line for Option 7, its main picture shows. The renovation card pictures r1 to r5 are this card's; the saved tuner rows exist for interior 2, 3 and 4 storeys and none for corner lots. Two questions stay open here: which of the three saved set1 renovation phone files is the one to use (REPORT-4 Q4), and the Option 7 storey count against r1 to r4 (REPORT-5).

Dated note 2026-12-09 (orchestrator; RR-1022 MD:5432; PLAN-191-v2): task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), plus the capped reno_back_gfa_m2 (Back Size). reno_up_fit_gfa_m2, reno_back_distance_max_m and reno_ex_depth_m are supporting rows and are not drawn. Owed here: the page text of the depth-assumption flag word (Q2) and of the fitted height and main-wall refuse words; the R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures (Rear 13.5, Height 8.2, Main wall 5.3) do not follow the engine's formulas; the sample text is this card's. This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; PLAN-191-v3b): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. A very shallow Back is shown as computed (option B, the default); a No Back fits floor under 3 m (option A) is pending the operator and not built. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; RR-1025; PLAN-191-v3d): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, back_below_min_depth (a Back under 3 m reads No Back fits, RR-1025), fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5; after the cap and the floor, A0175 shows No Back fits). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-0994 (2), operator, verbatim: "2. its just option7 - yes", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5269; RR-0991; PLAN-485-v8 sections 2 and 7; the note of 2026-12-08 is kept): task-485 stores the Option 7 main picture under o7/renovation_addition/back and the renovation pictures under o7/renovation_addition/back_and_up (r5), o7/renovation_expand (r4), o7/renovation_interior (r3), o7/renovation_basement_underpinned (r2) and o7/renovation_basement_finish (r1). The spellings back and back_and_up are proposed in PLAN-485-v8; the orchestrator's key-spelling decision governs. This card draws them. The Option 7 main picture shows once Option 7 states storeys.

Dated note 2026-12-09 (orchestrator; RR-1044, operator, verbatim: "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5567; RR-1045, operator, verbatim: "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build", :5573; RR-1047 item 1, operator, verbatim: "1. For option 7 it is blurred out because we dont know the stories - we need to wait for the user input. We could have a default 2 stories here.", :5586; RR-1048, operator, verbatim: "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation", :5592; RR-1049, operator, verbatim: "yes best fitted maximum", :5598; PLAN-485-v8 sections 2 and 3; the notes of 2026-12-08 and 2026-12-09 are kept): task-485 chooses each option's main picture by the storeys of that option's best-fit max build (the fitted building's storeys, RR-1049), read from the field the option's From the side storeys line binds. Option 7's storeys are not known until the user input (RR-1047 item 1). "We could have a default 2 stories here" is his proposal, not yet a build rule; this card's plan puts it to him. The stored candidates for Option 7's count are reno_back_storeys (layer3-catalogue.json), ex_storeys (an owner input) and env_storeys (building-types.json renovation facts and envelope_rows). Until this card binds Option 7's storeys line, Option 7 and r1 to r5 are stored and not drawn by task-485. RR-1048 (:5592, :5594) has three parts. (a) Choosing the main pictures of Option 7 and r1 to r5 once the user inputs are calculated is this card's (RR-1018): it binds Option 7's storeys, and task-485's reader serves the pictures. (b) Their side pictures are task-525's. (c) The top views drawn during the animation are task-537's. "The others" meaning r1 to r5 is a reading (:5594), not a ruling. The loader's half-storey rule (RR-1039: 1.5 picks the 2 storey version, 2.5 picks the 3) is for the animation; whether the pictures follow it is for this card's plan.

Dated note 2026-12-20 (orchestrator; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; RR-1219, operator, verbatim: "Look at task 137,138 and card B together and determine the optimal path."; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1170 items 1b and 1bc, RR-1154 items 4 and 5, RR-1155, RR-1136, RR-0944, RR-0994, RR-1048, RR-1049, RR-1163, RR-1185, RR-1198, RR-0960, RR-1070; the earlier notes are kept): the design this card builds from is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (options option-r1 to option-r6, the house question, the renovation loader), and for the web report candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (RR-1070). Both replace the draft v3 pointer and the unapproved v4 candidate of the note of 2026-12-08. Nothing is blurred, on the phone and on the web (RR-1170 item 1b, RR-1218, RR-1222 item 5): before details the report shows the existing house, the prompt "Add house details to calculate" and the form; after them, six whole renovation options. This card builds task-137's words (task-137 is merged into this card, RR-1222 item 1): the six names as the mock spells them, the chip words Back + up, Back, Envelope, Gut job, Basement, Underpinning, the tile suffixes, the form and prompt words, "Existing house", "Add details", the field and error words, and "Not yet evaluated" for a waiting value. This card builds: the six renovation sections (Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning; the new basement is disregarded, RR-0944) each with the bubble figures, Size (up to) and Cost to Build (estimate) tiles with See details, the three concept views, the stored pictures chosen by the storeys entered as the best fitted maximum (RR-1049, RR-1163) under the task-485 keys, and "Not yet evaluated" where a value waits; no number such as Option 7 (the mock has none; Houseplex 6 Units is Option 8); the house-details entry (footprint in square feet stored as square metres, storeys in half steps, basement none, unfinished or finished), its route, its reading back and its stamping on entry, on the phone and on the web. The form does not ask the lawfully-existing question (RR-1222 item 4); the stored key and its unanswered behaviour stay. No Can you build bigger? block is built on the six now (RR-1222 item 2): it is relevant for Back, Back and up and Expand envelope only, waits for a future iteration, and joins task-276 as an owed row; Gut job and the two basement options keep the stored status not_applicable with reason no_coa_form. The task-191 Back figure rows (Addition, Width, Rear, Footprint, storeys, Height, Main wall height, Back Size) are shown on the Back option (RR-1222 item 3, read by the orchestrator and to be confirmed with the operator before this card's plan); the mock v24 draws them nowhere and candidate 5 draws them as blurred labels on the Back option's lot views, so the plan states where they sit and the operator looks. The category chips, the counts 6 / 6 / 4, the locked flag and the chip words belong to the page-table card (Card B, built after this card); the Locked and Unlocked closing chips to card C2 and task-537; the renovation loader and its top views to task-537 (RR-1048 c); the report layout and the locked chip state to card D; side pictures to task-525, built. Superseded in this card: its title and its "blurred until footprint, storeys, basement entered" rule; the codes RA RI RB RE RF UB; Option 7 as one option with five or six scenarios under it; the notes of 2026-12-09 about Option 7 blurred out until the storeys are known (RR-1047 item 1, withdrawn by RR-1170 item 1b) and about the Option 7 "Not yet available" text on B12; the 2-storey default stays the operator's proposal, not a rule. Open points for the plan: which ids the six sections take (it moves about 25 pins); where the Back figure rows sit; the web layout of six whole options.
<!-- SECTION:NOTES:END -->
