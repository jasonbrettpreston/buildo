---
id: TASK-503
title: >-
  Option 1 on the report page: bind the fitted house figures once card B
  (task-495) lands and the dev re-run has run
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T20:56:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - R02
milestone: m-3
dependencies:
  - TASK-495
  - TASK-496
  - TASK-499
priority: high
type: build
ordinal: 1005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Option 1 (Detached House, Pitched Roof) shows its real fitted-house figures in place of "Not yet available". The figures are in the From above and From the side views and in its "All the numbers" sheet. Each figure is read from the pitched fitted row that task-495 stores. In the same card, Option 6's name in the report becomes "Laneway Suite + Detached House" (RR-0772).

type: build

What a person sees:
- Option 1, From above: Footprint, Depth, Width, Front and Rear show figures in the same forms Option 2 uses. On lot 173273 (A0175) that is 872 sq ft · 81 m², 45.8 ft (13.95 m), 19.1 ft (5.81 m), 14.3 ft (4.37 m) and 50.0 ft (15.25 m). These strings were worked out by hand at plan time and the lane confirms them with its red run. Sides still reads "Not yet available" because it has no stored source yet (RR-0661 A2).
- Option 1, From the side: Storeys 2, Storeys below the main walls 1, Height 19.6 ft (5.98 m) (the height to the peak), Walls 11.4 ft (3.48 m).
- Option 1, "All the numbers": the seven fitted rows (Storeys, Storeys below the main walls, Height, Footprint, Rear, Depth, Main wall) show the same stored values. This part waits on question Q2. Coverage, FSI, Sides and the version line stay as they are today.
- If a lot has no stored pitched row, or the row was refused, the figure shows the dash, the same rule Option 2 follows today (RR-0730 Q3). Example: a lot whose ridge runs the other way.
- Option 6's title reads "Laneway Suite + Detached House" on the report (web, phone, admin preview, PDF) and in its "options at a glance" line. The phone's saved-lots line "Your favourite: …" and the phone animation's own copy of the option names follow it.
- Nothing changes in layout. At 375 px the new Option 6 title wraps the way Option 5's title of the same length already does. Tablet and wide screens use the same single column.

Scope:
1. Bind 16 value parts of section o1 in report-page.json to stored fields that already exist. Nine are face parts and seven are "All the numbers" rows. The seven new fields are storeys_fit_pitched, wall_storeys_fit_pitched, footprint_fit_pitched_m2, depth_fit_pitched_m, height_fit_pitched_m, rear_yard_fit_pitched_m and main_wall_height_fit_pitched_m. The face Width and Front reuse front_rear_wall_width_m and front_setback_used_m. No new component, no new field, no new rule, no renderer code.
2. Change Option 6's title in page-text.json and regenerate everything downstream. Update the two phone copies of the name: saved lots (F17), and the animation copy that task-499 lands (F02).
3. Rewrite the existing tests that pin "Option 1 waits" and the old title, tests first. Re-pin the goldens and the landing sample fingerprint.

Not in scope: any engine change (task-495 is BUILT). The dev re-run (task-496). Options 3 and 4 (tasks 132 and 133). Option 5's pitched copy. The second ridge direction. Any new label text, such as "to the peak". The landing sample's own illustrative names (question Q3). Option 5's capital H (question Q1, not ruled).

Dependencies:
- task-495: BUILT and folded on the board (508dbef03).
- task-496: LATER, not run. Its dev run must hold task-495's rows, otherwise Option 1 shows dashes on dev once this card folds.
- task-499: RUNNING. This card launches only after task-499 folds, because it updates task-499's phone copy of the names (plan section 0).

Files: backlog/tasks/task-503 - Option-1-on-the-report-page-bind-the-fitted-house-figures-once-card-B-task-495-lands-and-the-dev-re-run-has-run.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-113-2.json, docs/reports/panels/MF-113.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, mobile/__tests__/trackedScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/mobile_tracked_lots/, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0772 (:4037-4041), operator: "yes Question: shall Option 6 become "Laneway Suite + Detached House" in the report itself. …" Recorded as ruled: "Option 6's name in the report becomes "Laneway Suite + Detached House"; the animation takes the report's names." Placing it on this card is the orchestrator's reading (:4041). decision-351.
- RR-0730 (:3761-3764): "yes to all". Q2: Option 1's two views read Not yet available in full until the next engine card. Q3: figures not yet stored show the dash until the dev re-run.
- RR-0732 (:3792): "yes yes (RR-0693). 4. Titles shoudl eb Garden Suite + Detached House and Laneway Suite + Detached House. …" (mock titles).
- RR-0773 (:4043-4045): "1. recommendation 2. recommendation". Item 1: the phone keeps its own copy of the names, with a test that fails when the report's names change.
- RR-0693 (:3573), RR-0731, RR-0544 (larger cards).
<!-- SECTION:DESCRIPTION:END -->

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
PLAN-503-v1. task-503: Option 1 bound to the pitched fitted rows, and Option 6's report name (RR-0772).

0. Facts read this session, shared paths and order

Board head: 1d642edbf on wf2/board. Only backlog/ changed after ca223b15d, the head when this session started. Running lanes, read from the live worktrees: mcapp499 (task-499, at 59a0675ff, commit 0 only) and mctool498 (task-498). Trap 4: this plan cites no line in files those lanes are changing. Those files are Spec 126, 135 and 136, the F02 content and its generated copy, Spec 137 and check-lane-close.mjs. They are cited by section or rule id only.

The card and its dependencies:
- task-503 is LATER. It depends on TASK-495 and TASK-496. Its open points are whether it joins task-495, and the row names.
- task-495 is BUILT and folded at 508dbef03. Its card names this card in Not in scope ("task-503 binds Option 1 after the dev re-run"). Section 5 of its plan, the report-line table, gives the o1 readers of each pitched row: face and size lines, "o1 task-503". Joining task-495 is therefore moot: it is closed.
- task-496 is LATER and has not run. Its note says one dev run for the rows of tasks 486 and 494 ("60 new rows per lot"). Section 15 of task-495 says task-496 "runs on a head holding task-495", which adds 30 rows per lot. UNVERIFIED: task-496 has no plan on its card yet, so whether its count includes task-495's rows is not confirmed.

The page table today:
- o1 is detached_house/pitched (report-page.json:503-504).
- Face value parts pending with why "Option 1 views wait for the pitched fitted house …" at :580-583, :591-594, :602-605, :613-616 and :635-638 (above), and :651-654, :662-665, :673-676 and :684-687 (side). Above Sides (:624-627) and "All the numbers" Sides (:907-910) stay pending, with no source (RR-0661 A2).
- "All the numbers" rows pending at :818-821, :829-832, :840-843, :851-854, :896-899, :918-921 and :929-932.
- o2 binds the flat twins at :1253-1350 (footprint_fit_m2 area_sqft_m2_dot o2.above.footprint, … main_wall_height_fit_m len_ft_m_paren o2.side.walls).

The fields already exist:
- catalogue-fields.json:1396-1480 and report-v2.decl.json:1702, :1722, :1751: the ten pitched fields, declared by task-495.
- layer3-catalogue.json:228 names the pitched members. front_rear_wall_width_m (:240) has no design_option, so the pitched run also computes it. depth_fit_pitched_m is footprint_fit_pitched_m2 ÷ front_rear_wall_width_m (task-495 card :319).

How binding works:
- pageBindings (project.ts:141-176) binds by building type only (:166).
- RECORD_FIELDS and RECORD_SHAPE_SHA are derived from the bindings (project.ts:281-285), so they grow with no code change.
- The renderers are generic: ReportPage.tsx:189 and ReportBinding.tsx:170 draw faces from the table.

Locks already in place, kept green:
- The family test lock R2 (increment5-fitted-family.logic.test.ts:160-164) lets o1 bind pitched members and refuses flat ones. Plants are at :226 and :282-283, and "R1 to R4 are green on today's page" at :218.
- The admin G25f loop (admin-report-preview-live.logic.test.ts:320-328) compares every bound o1/o2 catalogue key with the compute step's own rows on the golden 25 (storedRowsOf :92-99, buildParcelRows). It covers o1 automatically once o1 is bound.

Option 6's name lives in:
- page-text.json:124 (the orchestrator's :115 is stale).
- report-presentation.json:404 (generated by seed-report-v2.mjs; output :721; the page-text sha is a seed input :571).
- F17 mobile_tracked_lots.content.json:19 → mobile/src/generated/surfaces/mobile_tracked_lots.json:23 (emit-mobile-surfaces.mjs). Pinned at mobile/__tests__/trackedScreens.golden.test.ts:143. The 8 tracked goldens carry the content fingerprint (tracked-golden-capture.ts:22, :33, :41).
- Every page golden under src/tests/fixtures/report-page/ (resolved text).
- web_landing.sample.json:218, :649, :3825. This is the landing's own illustrative name: o6 is cloned from o1 with its own title (:213-218; applyIllustrative, report-page-capture.ts:72-79).
- Not changed, because they are different things:
- "Laneway suite" at report-v2.decl.json:2096 is the cost-menu field label.
- FilterPanel.tsx:62, scope.ts:742 and ui.test.tsx:295, :606 are permit scope labels.
- The web-landing tests (web-landing.logic.test.ts:382-383, web-landing.ui.test.tsx:574, :707) pin the landing's own eight names, which already differ from the report's (o3 "Houseplex (4 Units)", o5 "Garden Suite", o7 "Renovation (Rear Addition)").
- mobile/__tests__/buildAnimation.behaviour.test.tsx:30 is on task-499's Files line; the lane re-greps it after task-499 folds.

Fingerprints:
- FP_FILES (report-checks.mjs:22-28) holds report-presentation.json and the decl, so the title change re-stamps all 72 report goldens.
- PAGE_FP_FILES (report-page-capture.ts:26) adds report-page.json, so both commits re-stamp the 32 page goldens, 5 props and the landing fingerprint (web_landing.sample.json:5815-5826).
- Capture never changes response fixtures (report-page-capture.ts:5).

The approved artifact:
- Daylight B, ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. :622 Option 1 title; :636-637 the From above / From the side faces (the source of task-497's wording); :863 "Laneway Suite", which RR-0772 supersedes.
- The mock draws metres only; both units is the ruled departure (RR-0705, RR-0706), already in place.

Queue and ids:
- .cursor/MCFRONTEND-QUEUE.md:5: next free id MF-119.
- MF-113 row (:815-816): "next: … a page card binds Option 1 after task-495".
- Ids ledger: round-246 is the newest (task-499), so the next is round-247. Panel docs/reports/panels/MF-113.json exists.
- No register gap. The binding uses existing rules FE-18 and FE-44. The title is content: no digit, so no ruled_name entry is needed (admin-report-preview-live.logic.test.ts:225-265).

Shared paths:
- With task-499: page-text.json (its BC5 reads it), its F02 content and generated copy, Spec 126.
- With task-498: none of ours.
- task-390 shows RUNNING but has no live worktree. Its Files line has emit-mobile-surfaces.mjs, which this card only runs.

Order (Spec 137 §7.4: a running lane does not merge a fold that touches its covered paths): this card launches only after task-499 has folded. It then edits the phone copy of the names in its title commit, so task-499's BC5 goes red and then green inside this card. task-499 never needs this card's fold. The fold of this card should also wait for task-496's dev run, so Option 1 never shows dashes on dev.

1. Rules quoted first (DoD #1)
- Spec 136 §fe.18 (FE-18): every displayed field binds to a source in the closed set.
- §fe.24 (FE-24): a new catalogue row reaches mobile, web, admin and PDF with zero front-end code.
- §fe.05 (FE-05): no maths in the UI.
- §fe.06 (FE-06): honest display.
- §fe.07 (FE-07): parity.
- §fe.25 (FE-25): the 25 golden lots render the answer-key numbers.
- §fe.44 (FE-44): metric stored, both units pre-formatted.
- §fe.15 (FE-15): canaries a to f in acceptance.
- §fe.48 (FE-48): mocks are inputs only.
- §fe.53 (FE-53): read the Spec 126 row first.
- §fe.56 (FE-56): locks proven red.
- Spec 08 §11.3 (08_agents.md:499-500): "Every lock is proven in BOTH directions". §5.3 (:225), §7 (:346) and §11 (:483) govern the reviews.
- Spec 132 does not apply: no step changes.
- Spec 137 §7.1: about 80,000 characters per review part, at most two parts.

2. Changes per file
- report-page.json (C1): 16 o1 value parts swap pending/why for field/rule/key, in the o2 twin's form.
- Face parts: o1.above.footprint footprint_fit_pitched_m2 area_sqft_m2_dot; o1.above.depth depth_fit_pitched_m len_ft_m_paren; o1.above.width front_rear_wall_width_m len_ft_m_paren; o1.above.front front_setback_used_m len_ft_m_paren; o1.above.rear rear_yard_fit_pitched_m len_ft_m_paren; o1.side.storeys storeys_fit_pitched int; o1.side.wall_storeys wall_storeys_fit_pitched int; o1.side.height height_fit_pitched_m len_ft_m_paren; o1.side.walls main_wall_height_fit_pitched_m len_ft_m_paren.
- "All the numbers" rows: o1.row.storeys, o1.row.wall_storeys, o1.row.height, o1.row.footprint (area_sqft_m2_paren), o1.row.rear, o1.row.depth, o1.row.main_wall, on the same fields. These seven depend on Q2.
- Both Sides parts and the version line stay pending.
- page-text.json:124 (C2): "Laneway Suite + Detached House". Regenerated: report-presentation.json:404 and the decl provenance line.
- F17 content :19 and its generated copy (C2): the same name. F02 content and its generated copy (C2): Option 6's name under the key task-499 lands. UNVERIFIED: the key name, which is not on the board yet.
- web_landing.sample.json (C1, C2): fingerprint only. The o1 parts are already filled by the illustrative block (:76-102 and common :52-60), so the tree text does not move. The capture throws at :77, :136 and :138 must stay silent.
- Response fixtures (C1): the lane adds the 16 o1 keys by hand to the 32 page goldens and the 5 props page_ files, using A0175's pitched set; page_all_null gets null. Then capture runs.
- Spec 126 (C2): one dated note (M-246, prior text kept) beside the existing note that names the option titles. It records RR-0772 and the Option 1 binding.
- Panel MF-113.json and prereg-MF-113-2.json: the stage 2 records.

3. Tests (written first; each red at its commit's parent, then green)
- T1, report-page.logic.test.ts:658 O1_FACE: becomes the pitched face table. :678-679 (a) is red at the parent. Plants, each red: o1 side Storeys on storeys_fit; o1 above Footprint on footprint_fit_m2; o1 Width on buildable_width_m. These replace the :699-700 plant, because o1 Width on front_rear_wall_width_m is now the correct binding.
- T2, :520-527 O1_SIZE: the pitched rows. :542-543 red at the parent. The plant at :562-565 (o1 Storeys on storeys_fit) stays red.
- T3: replaces :547-554 and :686-690. In o1, only the two Sides parts and the version line are pending, and no o1 why names task-495.
- T4, producer test on A0175 with task-495 §15 values: storeys_fit_pitched 2, wall 1, footprint 81.051, depth 13.95, peak 5.976, rear 15.25, walls 3.476.
- The o1 keys come out in the strings of the Description.
- Each face equals its size twin.
- Width × depth is close to footprint (5.81 × 13.95 = 81.05, toBeCloseTo 2).
- A refused pitched row sends no key and the page draws states.null_value.
- It replaces :593-597 and :631.
- T5, extends :705-722: every page golden and props page_ fixture sends the 9 o1 face keys (null on page_all_null), each equal to its size twin.
- T6, report-page.ui.test.tsx:330: the o1 dd elements show values, except Sides "Not yet available"; on all four targets.
- T7, admin-report-preview-live :329: the "Option 1 sends only the front setback" lock is retired. The G25f loop (:323-328) now checks o1 on the golden 25 against the step's own rows (fe.25). A non-vacuous floor of computed o1 cells is added. The lane measures it, about 25 × 5 (UNVERIFIED count). The :360 floor (>250) stays.
- T8, customer-report-read :111-121: ROWS gains the seven pitched rows. EXPECTED_CURRENT (:144-172) gains o1.above.*, o1.side.* and o1.row.* strings, written by hand. Red at the parent: the width and front keys already appear once o1 is bound.
- T9, report-record :124-135: RECORD_FIELDS goes 19 → 26 and contains the seven ids.
- N1 (C2, report-page.logic.test.ts): reportCtx.content.page['option.o6.title'] equals "Laneway Suite + Detached House". Red at the parent; red again when the old text is planted.
- N2 (C2), trackedScreens.golden.test.ts:143: the new name.
- N3 (C2): task-499's BC5, unchanged. Red with page-text alone changed, green once the F02 copy follows (evidence recorded).
- Kept green: the family test (R1 to R5); web-landing.logic and web-landing.ui (landing names unchanged); report-page-capture --check; the mobile suite (props); surface-conformance (string count unchanged, 674).

4. Commits in order
- C0: prereg-MF-113-2.json (round 247) alone with the card file (fold order C).
- C1, the binding. report-page.json, the five test files of T1 to T9, the hand-set fixture keys, the capture outputs (src/tests/fixtures/report-page/, landing fingerprint) and the props scratch run last. Expected tests: T1 to T9 red then green; the kept-green list above.
- C2, the name. page-text.json; the seed outputs (presentation, decl); the 72 report goldens; the page goldens and landing fingerprint; F17 content, its generated copy and the 8 tracked goldens with their phone copy; F02 content and its generated copy; trackedScreens.golden.test.ts; report-page.logic.test.ts (N1); the Spec 126 note. Expected tests: N1 to N3 red then green; T1 to T9 still green.
- C3: review records and the panel MF-113.json, then the two-commit close (Spec 137 §7.2).

5. Regenerations (each in the commit that changes its inputs)
- C2: node scripts/surfaces/_schema/seed-report-v2.mjs --write (before the captures). Then node scripts/analysis/report-schema.mjs --check and report-fields.mjs --check, both expected unchanged; any drift joins the Files line by dated note.
- C1 and C2: npx tsx scripts/surfaces/report-page-capture.ts.
- C2: npx tsx scripts/surfaces/report-capture.ts; node scripts/surfaces/emit-mobile-surfaces.mjs --write (F17, F02); npx tsx scripts/surfaces/tracked-golden-capture.ts.
- Props member: the task-489 / task-497 scratch run, once, last. Then npm --prefix mobile run test:ci.
- Checks: report-page-capture --check, generate-surface-registry --check, rule-lists page --check.

6. Size estimate (basis: task-497's per-file diffs at fold 9ef946351, review diff 83,986; task-506 came in at 113,363 against an 89,000 guess)
Goldens and fixtures are exempt from review (rule-lists.json:255). The landing sample is not.

| Item | Characters |
|---|---|
| report-page.json, 16 parts | about 6.5k |
| page-text, presentation, decl | about 1k |
| phone content and generated copies | about 1.2k |
| landing fingerprints | about 1k |
| report-page.logic test (task-497 was 10.6k) | about 11k |
| ui test | about 2k |
| customer-report-read | about 3.5k |
| admin preview | about 2k |
| report-record | about 1.5k |
| trackedScreens | about 0.8k |
| prereg | about 6.5k |
| panel | about 2.6k |
| Spec 126 note | about 2k |
| Raw total | about 41k |
| Calibrated (×1.3 to ×1.8) | 53k to 74k |

Expected: one part. At worst two parts of 80k. Inside the size rule; no cut needed.

7. Risks
- R1: task-496 may run without task-495's rows. Then Option 1 shows the dash on dev after the fold. Mitigation: fold only after task-496's dev run with task-495's rows confirmed (UNVERIFIED today).
- R2, hidden cost: RECORD_SHAPE_SHA moves (project.ts:285). Every stored report record is recomputed on its next open, which makes that first open slower.
- R3: refused pitched rows (A0166-like lots) show the dash, not a reason. This is Option 2's rule today.
- R4: the goldens' synthetic o1 headline (2,670 sq ft) does not match A0175's set. This is the same synthetic mismatch o2 already has. The reality figures are proven by T7 on the real 25.
- R5: if task-499 changes its F02 key or BC5 form before it folds, C2's F02 edit follows whatever lands.

8. Open switch points (recommended arm built)
- SW-ORDER: launch after task-499 folds (built). The other arm, launching earlier, blocks both lanes under the §7.4 merge rule.
- SW-SIZE-ROWS: bind the seven "All the numbers" rows (built; Q2).
- SW-TRACKED: the phone saved-lots name follows the report (built). Precedent: Option 8's rename moved both, trackedScreens.golden.test.ts:142.
- SW-ROW: queue row MF-113 stage 2 (built; the task-506 precedent of MF-110 stage 2). The other arm is a new MF-119.
- SW-LANDING: the landing keeps its own illustrative "Laneway Suite" (built; Q3).

Known traps:
1: applies, section 4: the landing and page-golden fingerprints and report-page.logic.test.ts move in both C1 and C2; each re-pin is listed per commit.
2: applies, section 5 and the Files line: every generated output is listed with its generator.
3: applies, section 4: commit messages name rows in words.
4: applies, section 0: cites re-read at 1d642edbf; files of task-499 and task-498 are cited by section only.
5: applies, section 2: the 16 new value keys are hand-set in every response fixture, page golden and props file; the landing fills already cover o1.
6: not applicable, no new file under any chk3 component glob; the only new file is a prereg JSON record.
7: applies, section 3: every test the change turns red (T1 to T9, N1 to N3) was found by grep and is on the Files line.
8: applies, section 0: the o1 values read parcel_maxbld_scenarios detached_house rows, which hold values only after task-496's dev run with task-495's rows.
9: applies, section 2: the response-fixture keys are hand-set by the lane; the props member is set by the scratch run.
10: applies, the Description: the Files line is written once.
11: applies, section 4: the prereg and any round record are written once, last.
12: applies, the Description: no layout change; the 375 px wrap equals Option 5's; tablet is the same column.
13: applies, section 3 T4: an absent value shows the null dash (RR-0730 Q3); Sides keeps "Not yet available" (RR-0661 A2).
14: applies, section 3 T1: task-497's planted o1 Width case is replaced; task-495 §5 items for Options 3 and 4 stay out.

Acceptance:
- T1 to T9 and N1 to N3, each red then green.
- McFront canaries a to f (fe.15): a planted defect in a temp copy exits non-zero; a clean copy exits zero.
- The station suite runs before the output review.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0772 · task-503 · Backlog; operator, verbatim: "yes Question: shall Option 6 become")

Dated note 2026-12-04 (M-246, prior text kept; RR-0777 · task-503 · Backlog; operator, verbatim: "task 503 a) yes b) what is the all the numbers sheet - it should show them all amoung other numbers c.No")

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the plan review CONFLICT reality-check#1 is ruled: task-496's one dev recompute pass (after task-507 folds) stores task-495's pitched rows. Plan v3 owed: fold the 15 kept findings and name task-496 as the owner; this card folds only after that dev pass.
<!-- SECTION:NOTES:END -->
