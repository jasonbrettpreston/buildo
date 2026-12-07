# Review context for task-503 (no plan id) written 2026-12-06 by backlog-brief.mjs (round 7)

## Task
task-503 Option 1 on the report page: bind the fitted house figures once card B (task-495) lands and the dev re-run has run
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport503 · labels: LANE-REPORT, McFrontend, R02

## Description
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

## Acceptance criteria

## Implementation Plan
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report — "yes Question: shall Option 6 become" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4038)
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings — "1. recommendation 2. recommendation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4044)
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names — "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4068)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0167 Answer ONE-13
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0772 Option 6 name in the report (names task-503, RR-0772) — "yes Question: shall Option 6 become" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4038)
- RR-0773 animation names route and lookup endings (names RR-0773) — "1. recommendation 2. recommendation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4044)
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names (names task-503, RR-0777) — "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4068)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names task-503, RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0794 the approved report design is draft v3 (names task-503, RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-503 (this task)
- docs/reports/reviews/task-503/FINDINGS-PLAN.md
- docs/reports/reviews/task-503/FOLD-CHECK.md
- docs/reports/reviews/task-503/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-503/GROUNDER-PLAN.md
- docs/reports/reviews/task-503/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-503/TRIAGE-PLAN.md
- docs/reports/reviews/task-503/seat-integration-1.md
- docs/reports/reviews/task-503/seat-reality-check-1.md
- docs/reports/reviews/task-503/seat-regression-1.md
### task-495 (dependency)
- docs/reports/reviews/task-495/FINDINGS-PLAN.md
- docs/reports/reviews/task-495/FOLD-CHECK.md
- docs/reports/reviews/task-495/GROUNDER-PLAN.md
- docs/reports/reviews/task-495/TRIAGE-PLAN.md
- docs/reports/reviews/task-495/seat-integration-1.md
- docs/reports/reviews/task-495/seat-reality-check-1.md
- docs/reports/reviews/task-495/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcengine494/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-03/mcreport491/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-03/mcreport497/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-04/mcengine495/REPORT.md (lane report naming task-495)
- docs/reports/lanes/2026-12-04/mcreport500/REPORT.md (lane report naming task-495)
### task-496 (dependency)
- docs/reports/lanes/2026-12-04/mcengine495/REPORT.md (lane report naming task-496)
### task-499 (dependency)
- docs/reports/reviews/task-499/FINDINGS-PLAN.md
- docs/reports/reviews/task-499/FOLD-CHECK.md
- docs/reports/reviews/task-499/GROUNDER-PLAN.md
- docs/reports/reviews/task-499/TRIAGE-PLAN.md
- docs/reports/reviews/task-499/seat-integration-1.md
- docs/reports/reviews/task-499/seat-reality-check-1.md
- docs/reports/reviews/task-499/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)
- docs/reports/lanes/2026-12-04/mcapp499/REPORT.md (lane report naming task-499)

## Dependencies
- task-495 McEngine card B: the pitched fitted house for Options 1, 3 and 4, built on the shared fitted family · status: BUILT
  final summary: BUILT 2026-12-04 (lane mcengine495, session 1). Build 2230db3cb on prereg 54b808eac (MB-116 prereg 1, round 238) and records 5e04ef02e (MF-115 prereg, round 237): ten pitched rows on the three principal types as fitted_family.pitched (two per-run inputs, five own closed forms under RR-0708 ruling 1, two copies, the floor above the main walls), two readings (medium, medium-low), two refuse words, seven audit entries; Spec 78 and 69a dated notes; the family lock F4 and the report-line lock R5 (the roof pairing as test constants, RR-0746). Red first (red.out), green through the real hooks (green.out); the answer key fitted-pitched.json 18 lines on 10 lots green; counts 69 computed, 6 refused, ridge 2. Station PASS before the review (6c5b1ca0f) and on the round 1 fix 25418bb60 (STATION.pass); the p4 lens output re-made in 1b460a820 (records only).

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-04/mcengine495/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine495/TRIAGE.md
- task-496 DB card: the task-486 recompute, rehearsed on the test stack then run on dev on the operator's typed GO (three fitted rows for every stored lot) · status: LATER
  final summary: (none yet)
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: BUILT
  final summary: Landed on wf2/mcapp499: 59a0675ff commit 0; 62a00a4cc D; 571b98b61 F and 88b8b03d4 its fix; 5293c39f2 RR-0784 note; 3b15c696e W (the report screen mounts the loading animation) and a7ea6996d its fix; 259b41cd1 N (spec notes, Spec 136 regenerated); 754b094da L (stage line widths); f0a1fec9b output review round 1 records (code-review lens, 5 parts, 21 findings); 3ba533625 the test-only fix of out-code-review-p2#2; 87ffe1561 STATION.pass of 3ba533625. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: D, F, W and L red/green files in docs/reports/lanes/2026-12-04/mcapp499/. Station PASS on 3ba533625 (every step rc=0; mobile-tests 84 suites, 1397 tests); only records changed after it. Grounder Finch-Rule-O499 (separate): 14 CONFIRMED, 7 REJECTED (the HIGH p3#1 rejected, reason on the card); outcomes pre-check rc=0, 14 ids. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366; check-lane-close.mjs:606-617). DoD 1 plan section 1; 2 and 3 the red/green files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 plan Principles line. OPEN: Step M, the frame rate on the operator's iPhone (RR-0771 C, 30 frames a second), is the operator's own step; fps.out says not run; no figure invented.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
out-code-review-p2#2 MED fixed 3ba5336
