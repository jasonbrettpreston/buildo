---
id: TASK-503
title: >-
  Option 1 on the report page: bind the fitted house figures once card B
  (task-495) lands and the dev re-run has run
status: BUILT
assignee:
  - '@lane-mcreport503'
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-06T19:05:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - R02
  - OPT(2026-12-06)
milestone: m-3
dependencies:
  - TASK-495
  - TASK-496
  - TASK-499
references:
  - docs/reports/reviews/task-503/GROUNDER-PLAN.md
  - docs/reports/reviews/task-503/TRIAGE-PLAN.md
  - docs/reports/reviews/task-503/seat-integration-1.md
  - docs/reports/reviews/task-503/seat-reality-check-1.md
  - docs/reports/reviews/task-503/seat-regression-1.md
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
  - docs/reports/lanes/2026-12-06/mcreport503/REPORT.md
  - docs/reports/lanes/2026-12-06/mcreport503/GROUNDER.md
priority: high
type: build
ordinal: 1005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Option 1 (Detached House, Pitched Roof) shows its real fitted-house figures in place of "Not yet available". They appear in its From above and From the side views and in its "All the numbers" sheet, and each is read from the pitched fitted row task-495 stores. In the same card, two names change in the report: Option 6 becomes "Laneway Suite + Detached House" (RR-0772) and Option 5 becomes "Garden Suite + Detached House", with a capital H (RR-0777 a).

type: build

What a person sees:
- **Option 1, From above:** Footprint, Depth, Width, Front and Rear show figures in the same forms Option 2 uses. On lot 173273 (A0175) they read 872 sq ft · 81 m², 45.8 ft (13.95 m), 19.1 ft (5.81 m), 14.3 ft (4.37 m) and 50.0 ft (15.25 m). The reality-check seat recomputed these with format.ts. Sides still reads "Not yet available" because it has no stored source (RR-0661 A2).
- **Option 1, From the side:** Storeys 2, Storeys below the main walls 1, Height 19.6 ft (5.98 m) (the height to the peak), Main wall height 11.4 ft (3.48 m).
- **Option 1, "All the numbers":** the seven fitted rows show the same stored values among the sheet's other numbers (RR-0777 b). The rows are Storeys, Storeys below the main walls, Height, Footprint, Rear, Depth and Main wall. Coverage, FSI, Sides and the version line stay as today.
- **When the pitched rows are missing:** on a lot whose pitched rows are not yet stored, or were refused, Option 1 shows Width and Front beside dashes for the other figures. Width and Front are stored by base rows for every type, whatever the pitched run does. This is the same dash rule Option 2 follows today (RR-0730 Q3).
- **Where the new names show:** both new titles show on web, phone, the admin preview and PDF, and in "options at a glance". The phone's saved-lots line "Your favourite: …" and the phone animation's copy of the names follow them. The landing sample keeps its own names (RR-0777 c).
- **Layout:** no layout change. At 375 px both titles wrap the way today's Option 5 title of the same length does. The side label "Main wall height" is shorter than the face's existing "Storeys below the main walls" label and wraps no more than it. Tablet and wide screens use the same single column.

Scope:
1. Bind 16 value parts of section o1 in report-page.json to stored fields that already exist: 9 face parts and 7 "All the numbers" rows.
 - The seven pitched fields: storeys_fit_pitched, wall_storeys_fit_pitched, footprint_fit_pitched_m2, depth_fit_pitched_m, height_fit_pitched_m, rear_yard_fit_pitched_m, main_wall_height_fit_pitched_m.
 - The face Width and Front reuse front_rear_wall_width_m and front_setback_used_m.
 - No new component, field or rule, and no renderer code.
2. Change the Option 5 and Option 6 titles in page-text.json and regenerate everything downstream. In the same commit the From the side label text side.walls changes from "Walls" to "Main wall height", the label of the approved draft v3 (B-current.html:1105, :1176; RR-0794, RR-0797). Options 1 and 2 share that one text, so Option 2's built face (tasks 491 and 497) reads "Main wall height" too. No part, key or stored value moves. Update the two phone copies of the names: saved lots (F17) and the animation copy task-499 lands (F02).
3. Write the tests first. Rewrite the existing tests that pin "Option 1 waits" and the old titles, then re-pin the goldens and the landing sample's fingerprint.
4. The close commit updates the MF-113 queue row (stage 2).

Not in scope:
- any engine change (task-495 is BUILT);
- the dev recompute (task-496 owns it, RR-0786 b);
- Options 3 and 4 (tasks 132 and 133);
- Option 5's pitched copy;
- the second ridge direction;
- new label text such as "to the peak";
- a units switch on the face (card 75). The face keeps both units, feet first (RR-0703 item 1, RR-0705, RR-0706, all later than draft v3's one-unit switch at B-current.html:1083);
- removing the face row "Storeys below the main walls". It stays on the face by RR-0730 Q1, which is later than draft v3's single total at B-current.html:1105;
- the landing sample's names (RR-0777 c);
- records that quote the old Option 5 name: the fitted-suite.json comment, prereg-MF-106-1.json, the dated notes in Spec 78 and Spec 126, and the MF-106 notes in the queue file. Their prior text is kept.

Dependencies:
- task-495: BUILT and folded (508dbef03).
- task-499: folded before this card launches. This card updates task-499's phone copy of the names.
- task-508: folded before this card launches. It changes the declaration, the landing sample and the page goldens this card re-stamps.
- task-496's one dev recompute pass: done before this card folds. That pass runs at GO-2, after task-507 folds, and stores task-495's pitched rows, 30 per lot, together with the rows of tasks 486 and 494 and the changes of 508, 130 and 507 (RR-0786 b and d; task-143's final order of operations, step 8).
- What can happen before that pass: the card can build, review and close.
- What waits for it: the fold, and before the fold, the orchestrator's read-only check that lot 173273 (A0175) holds the seven pitched rows on dev.

Files: backlog/tasks/task-503 - Option-1-on-the-report-page-bind-the-fitted-house-figures-once-card-B-task-495-lands-and-the-dev-re-run-has-run.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-113-2.json, docs/reports/panels/MF-113.json, .cursor/MCFRONTEND-QUEUE.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, mobile/__tests__/trackedScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/mobile_tracked_lots/, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0786 (:4122-4126), operator: "MaxBLD app icon approved. This is approved as well. does that change tonights plan or the existing cards". Recorded as ruled, b: "one dev run after task-507 folds stores the rows of tasks 486, 494, 495 and the changes of 508, 130 and 507 (task-496 widened)". Recorded as ruled, d: "GO-2 the dev recompute after task-507 folds."
- RR-0777 (:4067-4071), operator: "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No".
- RR-0772 (:4037-4041), operator: "yes Question: shall Option 6 become "Laneway Suite + Detached House" in the report itself. …". Decision-351.
- RR-0730 (:3761-3764): "yes to all" (Q1, Q2 and Q3). Recorded as ruled (:3764): "Q1 both storeys rows stay".
- RR-0732 (:3792): "4. Titles shoudl eb Garden Suite + Detached House and Laneway Suite + Detached House."
- RR-0773 (:4043-4045): "1. recommendation 2. recommendation". Item 1: the phone keeps its own copy of the names, guarded by a test.
- RR-0794 (:4170-4174), operator: "Oh could you use the wrong draft - obviously the current one - which we worked on and perfected - what a mistake if this is true - it also has all the fields". The approved report is draft v3 of 2026-11-30, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html. pub/B.html of 2026-11-12 is stale.
- RR-0797 (:4188-4191), operator: "Go". This approves fixing task-503's face points against draft v3 before launch, and re-citing.
- RR-0706 (:3638-3642), operator: "They all get the same treatment even the About the Lot". With RR-0703 item 1 (:3626-3628) and RR-0705 (:3634-3636): every length shows both units, feet first.
- RR-0654 (:3343-3345), operator, decision 3: "Then the title needs to say Garden Suite + Detached house". RR-0655 (:3347-3349), operator, item 4: "we need to change the title because we are talking about both the house and the garden shed." Draft v3 draws "Garden Suite" and "Laneway Suite" (B-current.html:1325, :1364), so both new titles rest on RR-0654, RR-0655, RR-0732, RR-0772 and RR-0777 a, not on the draft.
- Also cited: RR-0693, RR-0731, RR-0544.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-503-v4. task-503: Option 1 bound to the pitched fitted rows; the Option 5 and Option 6 report names.
v4 change (cite-only refresh): the head moves from 5e2893e1a to e256c0d85, after the folds of task-499 (ec383fa77), task-508 (7ee9b9c24), task-509 (e5e0dd1fb) and task-513 (712777a37). Four cites moved: layer3-catalogue.json :241, .cursor/MCFRONTEND-QUEUE.md :822-823, next free id MF-120 (:5) and rule-lists.json :261. The plan now says task-499 and task-508 have folded. No design, Files line, commit order or test changed.

v3 folds:
- the 15 CONFIRMED verdicts of docs/reports/reviews/task-503/GROUNDER-PLAN.md (grounder Ledger-Rule-M4, round 1);
- the CONFLICT reality-check#1, as ruled by RR-0786 b.

0. Facts read this session, shared paths and order

Head: board head e256c0d85 on wf2/board (reality-check#6). The planner brief printed this head. Since v3 the board took the folds of task-499 (ec383fa77), task-508 (7ee9b9c24), task-509 (e5e0dd1fb) and task-513 (712777a37); task-495 folded earlier (508dbef03). Every repo cite was re-read at this head; four moved and are corrected: layer3-catalogue.json :241, .cursor/MCFRONTEND-QUEUE.md :822-823, the next free id MF-120 (:5) and rule-lists.json :261.

Running lanes:
- task-499 (mcapp499) folded at ec383fa77; it changed Spec 126, 135 and 136, the F02 content and its generated copy, and surface-conformance.
- task-508 (mcengine508) folded at 7ee9b9c24; it had on its Files line report-v2.decl.json, report-v2-seed/catalogue-fields.json, layer3-catalogue.json, web_landing.sample.json, every page golden under src/tests/fixtures/report-page/ and the 72 report goldens.
- task-511 (the overnight witness re-capture tracking card) changes no paths.
- task-130 and task-507 are LATER. task-130's Files line also holds the declaration and catalogue-fields.
- Trap 4: this plan cites no line in a file a running lane changes. Those files are cited by name or section only.

Order (Spec 137 §7.4, "A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths"; reality-check#2):
1. This card launches after task-499 and task-508 have both folded; both have (task-499 at ec383fa77, task-508 at 7ee9b9c24).
2. At launch the lane re-reads the declaration, catalogue-fields and layer3-catalogue lines, and re-stamps the landing fingerprint and the goldens on top of task-508's fold.
3. If task-130 or task-507 folds while this lane runs, the lane does not merge it before its own close. The fold command regenerates the report family on the merged tree (Spec 137 §7.4: "the landing sample from the board's side, then seed-report-v2, report-schema, report-capture and report-page-capture").
4. The fold of this card waits for task-496's dev pass (section 7, R1).

The dev rows:
- Owner (reality-check#1, ruled by RR-0786 b): task-496's one dev recompute pass stores task-495's pitched rows, 30 per lot. task-496's card records the widening at its note of 2026-12-04, about 419 rows per lot.
- When: step 8 of task-143's FINAL ORDER OF OPERATIONS, GO-2, operator present, after task-507 folds.
- Before that pass: dev holds no pitched rows. Option 1 on dev would show Width and Front beside dashes.

Page table at the head:
- o1 is detached_house/pitched (report-page.json:503-504).
- The face values now pending, to be bound:
- above: :580-583, :591-594, :602-605, :613-616, :635-638;
- side: :651-654, :662-665, :673-676, :684-687.
- The "All the numbers" rows now pending, to be bound: :818-821, :829-832, :840-843, :851-854, :896-899, :918-921, :929-932.
- The o2 twins: :1253-1350.

ONE pending set (plan-compliance-mobile-99-p2#1, plan-protocol#1, surface-136#5). Among o1's parts with roles above.row.value, side.row.value, size.row.value and size.panel.ver, after C1 exactly five stay pending:
- above Sides, B9.16 (:624-627, "available");
- sheet Coverage, B9.12 (:862-865, "estimated");
- sheet FSI, B9.13 (:873-876, "estimated");
- sheet Sides, B9.16 (:907-910, "available");
- the version line, size.panel.ver (:946-950, "available").
o1's other pending parts (cost, size.count, notes, bigger, the neighbours lines) are outside this card.

Fields:
- The pitched fields are already declared by task-495: catalogue-fields.json:1396-1480 and decl :1702, :1722, :1751.
- task-508 folded at 7ee9b9c24 and did not move these lines; the lane re-reads them at launch.
- front_rear_wall_width_m (layer3-catalogue.json:241) is one base row per type with no roof form. It sits outside the fitted family and is computed once per type, whatever the pitched run does, so it is stored even when the pitched run refuses. front_setback_used_m is the same (reality-check#5).

Binding works by building type (project.ts:141-176, :166). The record set comes from the bindings (project.ts:281-285).

Locks kept green:
- the family lock R2 (increment5-fitted-family.logic.test.ts:160-164);
- the admin G25f loop (admin-report-preview-live.logic.test.ts:320-328, rows :92-99).

Where the two names live:
- page-text.json:122 and :124;
- report-presentation.json:402 and :404, generated by seed-report-v2.mjs;
- F17 content :18-19 and its generated copy mobile/src/generated/surfaces/mobile_tracked_lots.json:22-23;
- trackedScreens.golden.test.ts:143;
- the 8 tracked goldens and their phone copy, which carry the content fingerprint (tracked-golden-capture.ts:22, :33, :41);
- every page golden;
- task-499's F02 copy.

Not changed (records and other things):
- the landing's own names (web_landing.sample.json:182-218, web-landing tests);
- permit-scope labels;
- the cost-menu label at decl :2096.

Fingerprints:
- FP_FILES (report-checks.mjs:22-28) and PAGE_FP_FILES (report-page-capture.ts:26).
- Capture never changes response fixtures (report-page-capture.ts:5).

Approved artifact: report draft v3 of 2026-11-30 (RR-0794), ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (generator pub-v3/build.mjs, change list pub-v3/CHANGES.json; read at board head 8c7176b4b). It shows:
- the Option 1 title at :1090;
- Option 1's From above and From the side at :1104-1105;
- Option 2's faces at :1175-1176;
- the Option 1 and 2 "All the numbers" rows at :1807 and :1842;
- the units switch at :1083 (card 75);
- the Option 5 and 6 titles at :1325 and :1364.
pub/B.html of 2026-11-12 is stale (RR-0794). Where a later ruling differs from the draft, the ruling stands:
- both units on the face (RR-0706);
- the face row "Storeys below the main walls" (RR-0730 Q1);
- the Option 5 and 6 titles (RR-0654, RR-0655, RR-0772, RR-0777 a).

Queue and ids:
- MF-113 row: .cursor/MCFRONTEND-QUEUE.md:822-823 (integration#5).
- Next free id: MF-120 (:5).
- Round 247 (246 is the highest).
- No register gap.

1. Rules quoted first (DoD #1)

Spec 136:
- §fe.18 (FE-18), §fe.24 (FE-24), §fe.05 (FE-05), §fe.06 (FE-06), §fe.07 (FE-07), §fe.44 (FE-44), §fe.15 (FE-15), §fe.48 (FE-48), §fe.53 (FE-53), §fe.56 (FE-56).
- §fe.25 (FE-25): its db-type lock is owed to src/tests/surfaces/answer-key-e2e.db.test.ts. This card's T7 is a logic test and is not that lock (surface-136#1).

Spec 08:
- §11.3 (08_agents.md:499-500): "Every lock is proven in BOTH directions".
- §5.3 (:225), §7 (:346) and §11 (:483) for the reviews.

Spec 132: not applicable (no step).

Spec 137 §7.1: "A review range stays within about 80,000 characters of diff per part, two parts at most".

2. Changes per file

report-page.json (C1): 16 o1 value parts swap pending/why for field/rule/key, in the o2 twin's form.

| Key | Field | Rule |
|---|---|---|
| o1.above.footprint | footprint_fit_pitched_m2 | area_sqft_m2_dot |
| o1.above.depth | depth_fit_pitched_m | len_ft_m_paren |
| o1.above.width | front_rear_wall_width_m | len_ft_m_paren |
| o1.above.front | front_setback_used_m | len_ft_m_paren |
| o1.above.rear | rear_yard_fit_pitched_m | len_ft_m_paren |
| o1.side.storeys | storeys_fit_pitched | int |
| o1.side.wall_storeys | wall_storeys_fit_pitched | int |
| o1.side.height | height_fit_pitched_m | len_ft_m_paren |
| o1.side.walls | main_wall_height_fit_pitched_m | len_ft_m_paren |
| o1.row.footprint | footprint_fit_pitched_m2 | area_sqft_m2_paren |

o1.row.storeys, o1.row.wall_storeys, o1.row.height, o1.row.rear, o1.row.depth and o1.row.main_wall bind the same fields as their face twins.

C2, the names:
- page-text.json:122 becomes "Garden Suite + Detached House"; :124 becomes "Laneway Suite + Detached House".
- page-text.json:107 side.walls becomes "Main wall height" (B-current.html:1105, :1176; RR-0797). One dated note in its $comment records the change. The o1 and o2 side label parts (report-page.json:681, :1366) keep content side.walls, so no part, key or response-fixture value moves. Only the built trees' text changes: in the page goldens, the props page files and the landing sample.
- The seed regenerates the presentation and the declaration's provenance line.
- F17 content :18-19 and its generated copy.
- F02 content and its generated copy (task-499's keys).

Fixtures:
- C1: the lane hand-sets the 16 o1 keys from A0175's pitched set in the 32 page goldens and the 5 props page files; page_all_null gets null.
- C1 and C2: the landing sample changes in its fingerprint. In C2 the capture also rewrites the side.walls text its trees carry ("Walls" to "Main wall height"). The illustrative fills already cover o1. The capture throws at :77, :136 and :138 stay silent.

Spec 126 (C2): one dated note (M-246, prior text kept) recording RR-0772, RR-0777, the Option 1 binding and the side label "Main wall height" (RR-0794, RR-0797).

.cursor/MCFRONTEND-QUEUE.md (C3, the close commit): the MF-113 row's status line and a stage 2 dated note (DoD #6; integration#5).

Records: prereg-MF-113-2.json (C0) and MF-113.json (C3).

3. Tests (written first; red at the commit's parent, then green)

T1, report-page.logic.test.ts:658: O1_FACE becomes the pitched face table.
- :678-679 is red at the parent.
- Plants, each red: o1 Storeys on storeys_fit; o1 Footprint on footprint_fit_m2; o1 Width on buildable_width_m. These replace the :699-700 plant.

T2, :520-527: O1_SIZE becomes the pitched rows.
- :542-543 is red at the parent.
- The :562-565 plant stays red.

T3: replaces :547-554 and :686-690 and asserts the ONE pending set of section 0.
- Among o1's above.row.value, side.row.value, size.row.value and size.panel.ver parts, exactly five are pending: above Sides (available), sheet Coverage (estimated), sheet FSI (estimated), sheet Sides (available) and the version line (available).
- No o1 why text names task-495.
- Red at the parent, where 21 are pending. Green after C1.
- The o2 Sides pin (:691-692) and test (c) (:555-560) stay as they are.

T4: the producer on A0175, with task-495 §15 values (storeys_fit_pitched 2, wall 1, footprint 81.051, depth 13.95, peak 5.976, rear 15.25, walls 3.476) and front 4.37.
- The o1 strings match the Description.
- Each face equals its size-sheet twin.
- Width × depth ≈ footprint (5.81 × 13.95 = 81.0495 against 81.051, toBeCloseTo 2 digits).
- A refused pitched row sends no key, and the page draws states.null_value.
- New case (plan-error-paths#2, reality-check#5): front_rear_wall_width_m and front_setback_used_m present, the seven pitched ids absent.
- Only o1.above.width "19.1 ft (5.81 m)" and o1.above.front "14.3 ft (4.37 m)" are sent among the o1 face keys (o1.row.front as today).
- The other seven face keys and the seven row keys are absent, and the page draws the dash for each.
- T4 replaces :593-597 and :631.

T5: extends :705-722.
- Every page golden and props page file sends the 9 o1 face keys, each equal to its twin.
- It also sends the seven o1 row keys (o1.row.storeys, o1.row.wall_storeys, o1.row.height, o1.row.footprint, o1.row.rear, o1.row.depth, o1.row.main_wall), each a non-empty string.
- All 16 are null on page_all_null (mobile-99-p2#4).

T6, report-page.ui.test.tsx:330: o1 shows values on all four targets, and Sides reads "Not yet available".

T7, admin-report-preview-live:
- :329 is retired.
- In the G25f loop (:323-328) the test counts the non-null o1 values per key and asserts more than zero for each of the seven o1 row keys (plan-error-paths#4, regression#5). The rows come from the step's own compute (storedRowsOf, :92-99), so this holds without the dev pass.
- The :360 floor stays.
- T7 carries no fe.25 tag. It is a logic test in the G25f precedent of tasks 491 and 497, not fe.25's db lock (surface-136#1).

T8, customer-report-read:
- ROWS (:111-121) gains the seven pitched rows.
- EXPECTED_CURRENT (:144-172) gains the o1 keys.
- Red at the parent.

T9, report-record (:124-135): RECORD_FIELDS goes from 19 to 26 and contains the seven ids.

N1 (C2, report-page.logic.test.ts): option.o5.title is "Garden Suite + Detached House" and option.o6.title is "Laneway Suite + Detached House". Red at the parent; the plant (old text) is red.

N2 (C2): trackedScreens.golden.test.ts:143 pins both new names.

N3 (C2): task-499's BC5, unchanged. Red with only page-text changed, green once the F02 copy follows. The evidence is recorded.

N4 (C2), the side label:
- report-page.logic.test.ts pins content.page['side.walls'] to "Main wall height".
- report-page.ui.test.tsx:315 (the task-497 face rows) reads "Main wall height" in place of "Walls" for o1 and o2 on every target.
- Red at the parent. The plant ("Walls") is red.

Kept green:
- the family test (R1 to R5);
- web-landing.logic and web-landing.ui;
- report-page-capture --check;
- the mobile suite;
- surface-conformance.

4. Commits in order

C0: prereg-MF-113-2.json (round 247), alone with the card file.

C1, the binding.
- Paths: report-page.json; the five test files of T1 to T9; the hand-set fixture keys; the capture outputs (src/tests/fixtures/report-page/ and the landing fingerprint); the props scratch run, last.
- Expected: T1 to T9 red, then green.

C2, the two names.
- Paths: page-text.json; the presentation and the declaration; the 72 report goldens; the page goldens and landing fingerprint; F17 content, its generated copy, the 8 tracked goldens and their phone copy; F02 content and its generated copy; trackedScreens.golden.test.ts; report-page.logic.test.ts (N1, N4); report-page.ui.test.tsx (N4); the Spec 126 note.
- Expected: N1 to N4 red, then green; T1 to T9 stay green.

C3: the review records, MF-113.json, then the two-commit close (Spec 137 §7.2). The close commit carries .cursor/MCFRONTEND-QUEUE.md (the MF-113 row status line and dated note).

After the close, before the fold:
- The orchestrator waits for task-496's GO-2 dev pass.
- The orchestrator then reads, read-only, the seven pitched rows of lot 173273 (detached_house) on dev. They should be computed, with the values of task-495 §15.
- The fold is not run while they are absent.

5. Regenerations (each in the commit that changes its inputs)

C2:
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write, before the captures.
2. node scripts/analysis/report-schema.mjs --check and node scripts/analysis/report-fields.mjs --check (the paths .husky/pre-commit:35 and :42 run; reality-check#4). Both are expected unchanged; any drift joins the Files line by dated note.
3. npx tsx scripts/surfaces/report-capture.ts.
4. node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --write (it writes only with --write, :52; reality-check#3).
5. node scripts/surfaces/emit-mobile-surfaces.mjs --write (F17, F02, and the tracked goldens' phone copy, as tracked-golden-capture.ts:11 says).

C1 and C2: npx tsx scripts/surfaces/report-page-capture.ts.

After both:
- The props scratch run, once and last.
- npm --prefix mobile run test:ci.
- Checks: node scripts/violations/generate-surface-registry.mjs --check and node scripts/analysis/rule-lists.mjs page --check.

6. Size, re-measured from v2 plus the v3 additions

Basis: task-497's per-file fold diffs at 9ef946351 (its review diff was 83,986) and task-506 (113,363 against an 89,000 guess). Goldens are exempt from review (rule-lists.json:261); the landing sample and the queue file are not.

| Item | Characters |
|---|---|
| report-page.json, 16 parts | about 6.5k |
| page-text, presentation, decl (with the side label and its note) | about 2k |
| phone copies | about 2k |
| landing fingerprints and side-label texts | about 1.4k |
| report-page.logic test (T1 to T5, N1, N4, the new T4 case and T5 row keys) | about 13.8k |
| UI test (T6, N4) | about 2.4k |
| customer-report-read | about 3.5k |
| admin preview (T7 counter) | about 3k |
| report-record | about 1.5k |
| trackedScreens | about 0.9k |
| prereg | about 6.5k |
| panel | about 2.6k |
| Spec 126 note | about 2.2k |
| queue row status line and note | about 1.5k |
| Raw total | about 50k |
| Calibrated (×1.3 to ×1.8) | 65k to 90k |

Verdict: one part expected. If the measured review diff passes 80,000, it is reviewed in two parts, never more. Within the size rule; no cut.

7. Risks

R1. The dev pass has not run when this card closes.
- Mitigation: the fold waits for task-496's GO-2 pass.
- The check that releases the fold: the orchestrator's read-only read of lot 173273's seven pitched rows on dev. The fold is refused while they are absent (inc-1#3).

R2, hidden cost: RECORD_SHAPE_SHA moves (project.ts:285), so every stored report is recomputed on its next open. Precedent: tasks 491 and 497.

R3. Refused pitched rows show the dash. Width and Front still show (the T4 case).

R4. The goldens' synthetic o1 headline does not match A0175's set. This is the same as o2. T7 proves the golden 25 on the step's own rows.

R5. task-499 folded at ec383fa77 and task-508 at 7ee9b9c24; this card follows what landed. It launches after both fold.

8. Switch points

| Switch | Status | Built arm |
|---|---|---|
| SW-NAME-O5 (Option 5 capital H) | RULED yes (RR-0777 a) | C2 |
| SW-SIZE-ROWS (bind the seven sheet rows) | RULED yes (RR-0777 b) | C1 |
| SW-LANDING (no landing name change) | RULED (RR-0777 c) | the landing keeps its names |
| SW-SIDE-LABEL ("Main wall height" for "Walls", o1 and o2) | RULED (RR-0794, RR-0797; B-current.html:1105) | C2 |
| SW-UNITS (both units on the face, not draft v3's switch) | RULED (RR-0706, later than draft v3) | both units; switch is card 75 |
| SW-WALL-STOREYS-FACE (face keeps "Storeys below the main walls") | RULED (RR-0730 Q1, later than draft v3) | row stays |
| SW-DEV-ROWS (task-496 owns the pitched rows) | RULED (RR-0786 b) | the fold waits for GO-2 |
| SW-ORDER (launch after task-499 and task-508 fold) | not ruled; both folded (ec383fa77, 7ee9b9c24) | launch after both |
| SW-TRACKED (the phone saved-lots names follow) | not ruled | follow (Option 8 precedent, trackedScreens.golden.test.ts:142) |
| SW-ROW (MF-113 stage 2) | not ruled | MF-113 stage 2; the other arm is a new MF-120 |

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, section 4: the landing and page-golden fingerprints and report-page.logic.test.ts move in both C1 and C2; each re-pin is listed per commit.
2: applies, section 5 and the Files line.
3: applies, section 4: commit messages name rows in words.
4: applies, section 0: cites re-read at e256c0d85, after task-499 (ec383fa77) and task-508 (7ee9b9c24) folded; no cited file is changed by a running lane, and the lane re-reads the shared files at launch.
5: applies, section 2: the 16 new value keys are hand-set in every response fixture, page golden and props file; the landing fills already cover o1.
6: not applicable, no new file under any chk3 component glob; the only new file is a prereg JSON record.
7: applies, section 3: every test the change turns red (T1 to T9, N1 to N4) was found by grep and is on the Files line.
8: applies, section 0 and R1: the o1 values read the detached_house rows of parcel_maxbld_scenarios, which hold values on dev only after task-496's GO-2 pass (RR-0786 b).
9: applies, section 2: the lane hand-sets the response-fixture keys; the props member is set by the scratch run.
10: applies, the Description: the Files list is written once.
11: applies, section 4: the prereg and any round record are written once, last.
12: applies, the Description: no layout change; at 375 px both titles wrap like today's Option 5 title, and the side label wraps no more than "Storeys below the main walls"; tablet uses the same column.
13: applies, section 3 T3 and T4: the null dash (RR-0730 Q3); Sides keeps "Not yet available" (RR-0661 A2).
14: applies, section 3 T1: task-497's planted o1 Width case is replaced; task-495's Options 3 and 4 items stay out.

Acceptance:
- T1 to T9 and N1 to N4, each red then green.
- Canaries a to f (fe.15): a planted defect in a temp copy exits non-zero, and a clean copy exits zero.
- The station suite runs before the output review.
- The fold only after the dev read of section 4.

Superseded plan review round 1: 15 folded, 0 task, 1 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-503/GROUNDER-PLAN.md; triage docs/reports/reviews/task-503/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-1#3 MED folded The check that relea
Superseded round 1 plan-compliance-mobile-99-p2#1 MED folded ONE pending set (pla
Superseded round 1 plan-compliance-plan-protocol#1 MED folded T3: replaces :547-55
Superseded round 1 plan-compliance-surface-136#5 MED folded exactly five are pen
Superseded round 1 plan-error-paths#2 MED folded New case (plan-error
Superseded round 1 plan-error-paths#4 MED folded asserts more than ze
Superseded round 1 integration#5 MED folded .cursor/MCFRONTEND-Q
Superseded round 1 reality-check#1 HIGH ruling RR-0786
Superseded round 1 reality-check#2 HIGH folded task-508 (mcengine50
Superseded round 1 regression#5 MED folded asserts more than ze

Plan review round 1: 16 folded, 0 task, 2 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-503/GROUNDER-PLAN.md; triage docs/reports/reviews/task-503/TRIAGE-PLAN.md
plan-compliance-inc-1#2 MED folded the lane re-reads th
plan-compliance-mobile-90#1 MED folded the lane re-reads th
plan-compliance-mobile-98#1 MED folded the lane re-reads th
plan-compliance-ms-1#1 MED folded the lane re-reads th
plan-compliance-ms-1#2 MED folded the lane re-reads th
plan-compliance-plan-protocol#1 MED folded the lane re-reads th
plan-compliance-surface-136#2 MED folded its db-type lock is
plan-compliance-surface-136#3 MED folded the lane re-reads th
plan-ux#1 MED ruling RR-0385
integration#5 MED folded .cursor/MCFRONTEND-Q
reality-check#1 HIGH ruling RR-0786
reality-check#2 HIGH folded it had on its Files
regression#5 MED folded asserts more than ze
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0772 · task-503 · Backlog; operator, verbatim: "yes Question: shall Option 6 become")

Dated note 2026-12-04 (M-246, prior text kept; RR-0777 · task-503 · Backlog; operator, verbatim: "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No")

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the plan review CONFLICT reality-check#1 is ruled: task-496's one dev recompute pass (after task-507 folds) stores task-495's pitched rows. Plan v3 owed: fold the 15 kept findings and name task-496 as the owner; this card folds only after that dev pass.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-503 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-04 Grounder re-read of plan v3 (Ledger-Rule-M4): RE-READ PASS, all 15 kept findings and the ruled conflict folded. Binding notes for the lane: 1. the plan's head stamp 5e2893e1a is the planner's; the lane re-reads every cite at its launch head. 2. the declaration cites (:1702, :1722, :1751) and the catalogue-fields cites (:1396-1480) sit in files task-508 changes: treat them as unverified until re-read after task-508 folds. 3. SW-ORDER and SW-ROW wait on no operator decision; the built arms stand.

Dated note 2026-12-04 (grounder Ledger-Rule-M4, RE-READ 2: PASS on the plan as amended at board commit 465cf468b to the approved report draft v3, RR-0794, RR-0797). Binding notes for the lane:
1. Section 0's head stamp 5e2893e1a is stale; re-read all cites at launch (trap 4).
2. The Fields section's decl and catalogue-fields line cites are changed by task-508; treat them as unverified until task-508 folds.
3. SW-ORDER and SW-ROW are marked not ruled; the card waits on no operator decision for either.
4. Both units on the face rest on RR-0705 and RR-0706; the units switch stays with card 75.
5. Front yard (estimated), Buildable width and the draft's single-total storeys form are draft v3 differences left to the design sweep; do not bind them in this card.
6. Main wall height in the side view also changes Option 2's built face; N4 asserts it for o1 and o2 on every target (report-page.ui.test.tsx:315).

Dated note 2026-12-04 (M-246, prior text kept; RR-0794 · task-503 · Backlog; operator, verbatim: "obviously the current one")

- Dated note 2026-12-04 (owed from task-132 round 2, integration#7; Spec 137 §7.1; RR-0694). Pin report-record.logic.test.ts:132 RECORD_FIELDS by fold order:
- 26 if task-503 folds first: its seven pitched fitted fields join 19;
- 25 if it folds after task-132: task-132 already adds the seven pitched fields and the two suite fields and removes units_flat, storeys_max and houseplex_bedrooms, so task-503 moves nothing.
- Dated note 2026-12-04 (owed from task-132 round 2, integration#12; Spec 137 §7.4). Pins written in both arms:
- report-page.logic.test.ts:775 (Can you build bigger? on o1 to o3). Whichever card folds second keeps o3 at "Not yet evaluated" (task-132). o1 and o2 take the text of the next line.
- :776 (o4 to o8 "Not yet available", RR-0762 D2) is unchanged in both arms.
- :129 (the pending-text set) includes "Not yet evaluated" once task-132 has folded.
- Dated note 2026-12-04 (owed from task-132 round 2, reality-check#9; RR-0794, RR-0694). Options 1 and 2 Can you build bigger? reads "Not yet evaluated" as draft v3 draws it (B-current.html:1120, :1191) through task-132's pending kind evaluated, and :775 is re-pinned for o1 and o2.
- Dated note 2026-12-04 (owed from task-132 round 2, reality-check#1; RR-0794, RR-0694). The Option 1 and Option 2 Front yard sheet rows get the content part "(estimated)" (row.estimated, brief B9.14.1) beside the value, as draft v3 draws "4.37 m (estimated)" on the Option 1 and 2 sheets. It uses the sub-id row join that task-132 builds in both renderers.

Binding note from the plan grounder's stamp re-read (Ledger-Rule-M4, RE-READ: PASS on the notes-only diff since 6eb1e2263, 2026-12-05): the lane re-reads the owed notes at launch and picks the T9 pin (26 or 25) and the :775 and :129 pins by which of task-503 and task-132 folds first.

Dated note 2026-12-06 (M-246, prior text kept; MF-113 · McFrontend · lane mcreport503; operator, verbatim: "1 y 2y 3y status update: all lanes and database and the queued tasks and whether they are optimized", his "3y" answering "who places a read-only grounder's or seat's file? I recommend a byte-for-byte copy by me, confirmed by the author by hash"; then "Ensure 3 y is compliant"). RR-0826: the round 2 plan ruling and fold check of the read-only plan grounder Curlew-Rule-P503b were placed by the orchestrator byte for byte from its returned text and confirmed by it by sha256; a separate grounder (Whimbrel-Rule-P826) ruled the route compliant on conditions (exact bytes, the author confirms, any later Plan line comes from the author, the commit says who placed the files).

2026-12-06 taken on the board at lane launch (lane mcreport503, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport503, branch wf2/mcreport503), RR-0240

Dated note 2026-12-06 (lane mcreport503, session 1; launch cite re-read, the plan's own launch duty, accepted by the orchestrator 2026-12-06). Head b47ab56b1. Re-read cites: report-page.json o1 face pending parts :580-687 and sheet rows :818-932 (as the plan); the o2 twins span :1257-1625 (face :1257-1373 and sheet :1504-1625), wider than the plan's :1253-1350, which named the face only; page-text.json :107 side.walls Walls, :122 option.o5.title, :124 option.o6.title; F17 content :18-19; F02 content :43 and :45; trackedScreens.golden.test.ts:143; customer-report-read.logic.test.ts ROWS :112 and EXPECTED_CURRENT :154 (the card's :111-121 and :144-172 are stale); report-record.logic.test.ts RECORD_FIELDS assertions from :126. Owed pins, task-132 not folded, task-503 folds first: T9 RECORD_FIELDS = 26; report-page.logic.test.ts :775 and :129 unchanged by this card. Prereg round 247 (ids/round-247, owner written by the orchestrator 2026-12-06).

2026-12-06 C1 (the binding): tests T1 to T9 written first in report-page.logic.test.ts, report-page.ui.test.tsx, admin-report-preview-live.logic.test.ts, customer-report-read.logic.test.ts and report-record.logic.test.ts; red proven by a refused commit attempt with only those test files and the task file staged (lane folder c1-red.out).

2026-12-06 C1 built: the 16 Option 1 value parts of report-page.json bound in the o2 twin form (9 face, 7 All the numbers rows) and one dated note added to its $comment (prior text kept). Fixtures: the 16 o1 keys hand-set from A0175's pitched set in the 32 page goldens and 5 props page files (null on page_all_null); deviation recorded: o1.row.front ('14.3 ft (4.37 m)', A0175's front_setback_used_m) is also hand-set, because the fixtures carried no o1.row.front and T5 checks o1.above.front against its twin o1.row.front; 17 keys per fixture, not 16. The page capture rewrote the 37 goldens and the landing fingerprint; the props member of the 5 page props was set by a scratch tsx run of reportProps under mobile/tsconfig.json, first proved to reproduce all five committed props at HEAD (REPRODUCED x5), then written; deviation recorded: the props run is made in C1 as well as C2 so each commit's props equal its views (the plan said once, last). Checks current: report-page-capture --check, report-capture --check (72, 0 stale), report-schema --check, report-fields --check (RF-4, RF-7, RF-9 report-only, as at C0), rule-lists page --check, generate-surface-registry --check.

2026-12-06 C2 (the names and the side label): tests N1, N4 (report-page.logic.test.ts; report-page.ui.test.tsx side row 'Main wall height') and N2 (trackedScreens.golden.test.ts:143 area) written first; red proven by a refused commit attempt with only those test files and the task file staged (lane folder c2-red.out). N3 is task-499's BC5, unchanged.

2026-12-06 C2 built: page-text.json option.o5.title, option.o6.title and side.walls changed with one dated note in its $comment (prior text kept); F17 and F02 content names; regenerated in the plan order: seed-report-v2 --write (presentation, decl provenance), report-schema and report-fields --check (unchanged), report-capture (72), tracked-golden-capture --write (8), emit-mobile-surfaces --write (F17, F02, tracked goldens phone copy), report-page-capture (goldens and landing: fingerprint and the side.walls text only; landing names unchanged); the props scratch run again (REPRODUCED x5 at HEAD, then written). Spec 126 gains one dated note after the MF-106 note. Checks current: report-page-capture, report-capture, seed-report-v2, emit-mobile-surfaces, rule-lists page, generate-surface-registry --check. N2 and N3 are phone (jest) tests the pre-commit related run does not run; their red-green evidence is the station's mobile-tests step (N2 red at the parent is by inspection: line 143 pinned the old names; UNVERIFIED by a run).

Dated note 2026-12-06 (correction, prior text kept): the C2 note above says N2 was proven red by the refused commit attempt. That is not so: the pre-commit related run does not run phone (jest) tests. N2's red is by reading (the old pin at mobile/__tests__/trackedScreens.golden.test.ts:143 named 'Garden Suite + Detached house' and 'Laneway Suite'); its green is the station's mobile-tests step (STATION PASS 879ad714b). N1 and N4 were proven red by the refused attempt (c2-red.out).

Dated note 2026-12-06 (close note, lane mcreport503). (1) The output review ran in ONE part at 84,291 characters (lens-input at its default bound fitted it, 85,707 bytes with the context sections) where plan section 6 says two parts past 80,000; Spec 137 section 7.1 says about 80,000 per part; the grounder called it within the rules. (2) The props scratch run was made in both C1 and C2 (plan section 4 lists it among the C1 paths, section 5 says once, last; the two sections disagree). (3) The red and green hook outputs c1-red.out, c1-green.out, c2-red.out and c2-green.out are copied unchanged into docs/reports/lanes/2026-12-06/mcreport503. (4) Not in this close: the MF-113 queue row status line and dated note (.cursor/MCFRONTEND-QUEUE.md) and docs/reports/panels/MF-113.json (plan C3, DoD #6). Both are paths outside the reviewed range and outside the close check's exempt list, so the closing commit (records only) cannot carry them; left to the orchestrator on the board. (5) The fold is not run: it waits for the orchestrator's read of lot 173273's seven pitched rows on dev after task-496's GO-2 pass (RR-0786).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Work commits on wf2/mcreport503: 968fdeed1 (C0, prereg-MF-113-2, round 247), 71ea15b22 (C1, Option 1 bound to the pitched fitted rows: 16 value parts, T1 to T9 red then green through the hook, c1-red.out 20 failed, c1-green.out 308 passed), 879ad714b (C2, Option 5 Garden Suite + Detached House, Option 6 Laneway Suite + Detached House, side label Main wall height, phone copies, regenerations, Spec 126 note; N1 and N4 red then green, c2-red.out and c2-green.out; N2 and N3 green by the station's mobile-tests step). Hooks green on every commit; STATION PASS on 879ad714b (every step rc=0). Output review round 1 (records 7a16d5657): the code-review lens on the whole range in one part, 2 MED findings, both REJECTED by grounder Avocet-Rule-O503; no fix, no round 2. Principles served: standardization (the Option 2 twin form and one length rule), accuracy (every value read from its stored field, the null dash when absent), understandability (the ruled names and draft v3 label). DoD #6 (queue row) is left to the orchestrator on the board; the fold waits for the dev read of lot 173273 (RR-0786).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-06/mcreport503/GROUNDER.md; triage none (both findings REJECTED, no CONFIRMED or CONFLICT id)
<!-- SECTION:FINAL_SUMMARY:END -->
