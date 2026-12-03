# Review context for task-494 (no plan id) written 2026-12-03 by backlog-brief.mjs (round 1)

## Task
task-494 McEngine card A: the shared fitted family as data, Option 5 fitted house and total, the family lock and the work-count guard
status: LATER · milestone: m-3 · assignee: none · labels: McBylaws, LANE-ENGINE

## Description
What it brings: one shared fitted family of rows that every report option reuses, proven first on Option 5 (garden suite plus detached house). The report gets Option 5's fitted house (storeys, footprint, depth, height, rear yard, wall storeys, main wall height) and its house-plus-suite total. A lock test keeps every copy of the family equal to the flat formulas with only its declared inputs swapped. A work-count guard fails if an added option multiplies the compute work, so the report stays ready inside the 40 second loading animation as options are added.

type: build

Files: docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-112-1.json, docs/reports/panels/MF-112.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-115-1.json, docs/reports/panels/MB-115.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/bylaw/building-types.json, scripts/lib/compute/maxbld/split.js, src/tests/fixtures/layer3/increment-5/fitted-suite.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-88.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0707 "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds.  How can we better optimize this card for all the future options - we build with this in mind - I'm not sure if we approach 1 option every time or attempt all of them at once.  Let's resolve this before adding a new card." RR-0708 "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan" (item 4: card A first, then card B, Options 6 to 8 on their own increment cards).

The study the plan must use: ~/Buildo-scratch/lanes-20261203/fitted-all/STUDY.md (sections A, B, C and E, card A).

Scope:
1. The fitted family declared as data: the row ids and, per run, the substitution table (which input each copy reads). Tagged copies in scripts/seeds/bylaw/layer3-catalogue.json in the existing per-run pattern; no new engine path.
2. The family lock test, written first: every copy equals the flat row after its declared substitutions only.
3. Option 5: the fitted rows on the three garden-suite types, reading the split's chosen depth and the main floor area with the suite, read once at the chosen candidate (never inside the per-candidate search).
4. Option 5 total: the house plus suite row (MF-107 names it as the missing stored total).
5. split.js emits its output list from the declared list in building-types.json (split.outputs) instead of the six hard-coded fields.
6. The work-count guard, in the form of the task-82 count tests: per lot, the split's evaluated count and rows times runs stay within a declared bound. No wall clock.
7. Each new stored row: its switchboard reading row with confidence, its McProof answer key lines on the golden lots, and its label.

Two checks the operator named (RR-0708), carried by the plan and by both review stages:
- Reality check: each new figure is accurate and corresponds to its option (worked on real golden lots, next to the existing Option 2 figures and the split's own outputs).
- Report-line check: a table naming, for each new row, exactly which report option and line will read it (scenario, report-page.json part, brief), and which lines read each existing fitted row today; any line whose headline and fitted rows come from different roofs or options is named (the Options 3 and 4 case in the study).

Not in scope: the pitched rows (card B); the report page bindings (the page cards bind after the dev re-run); the laneway suite, the six-unit houseplex and renovation (their own increment cards add their family rows); any migration; the dev re-run itself (its own database step: rehearsal, then the operator's typed GO).

Queue row: MB-115 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the plan measures it; about 80,000 characters of diff per review part, two parts at most, no phases; the plan says where to cut if it is over.

## Acceptance criteria

## Implementation Plan
Planner: read-only planner (not the lane, not the grounder)
Plan id: PLAN-FITA-v1

#### Card A (MB-115): the fitted family, Option 5's fitted house and its total, the family lock and the work-count guard

**Planner and what I ran.** I am a read-only planner. I wrote nothing to the repo. I ran no test, hook, generator, checkout or database command, and I opened no env file.
- What I did run: git reads, grep, `node scripts/analysis/rule-lists.mjs resolve` (read-only), and in-memory `node -e` runs.
- The in-memory runs required rows.js, split.js, catalogue.js, two-structure.js and the Layer 2 pure core over committed seeds and the golden-25 fixtures. The proposed rows were added to a copy of the catalogue in memory only.

#### 0. Head read and what moved

**Head.** Worktree /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, HEAD 3b659b904. `git merge-base --is-ancestor a3e3eb653 HEAD` passes, so the head is after the task-82 fold.

**What task-82 moved, read as the code stands now:**
- rows.js has `staticEnv`/`runnerShared` (rows.js:290-348).
- `runRowsIn` is at rows.js:530-541 and `runAllRows` at rows.js:544-560. The study cited :508-511 for runAllRows; that cite is stale.
- split.js gains `rowCandidateValues` (split.js:88-101). chooseSplit is split.js:158-186.
- `evaluate(base, decl, ctx, d, extra)` is unchanged at split.js:41-49. It reads `[main, width, storeys, suite_gfa, suite_footprint, ...extra]` in the arm's run.
- splitResults is split.js:216-264. Its six hard-coded output fields are at split.js:230. The one read at the chosen candidate is split.js:250 (`evaluate(..., c.d, [o.cap_row, o.ancillary_row, o.region_row])`).
- The new count test is src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts. It has W1-W6, G1-G5 and `DECLARED_RUNS = 5` at :103.

**Corrections to the study (STUDY.md):**
- A, line 24: "split.js:229-230 hard-codes the six" is right. The list is :230, and :229 is the emit helper.
- B: the run rules are at rows.js:204-225 (designRunOf, runFor, reportRunOf). They hold.
- C: task-82 is now on the board through the fold (a3e3eb653). Its timing is in docs/reports/lanes/2026-12-03/mcengine82/measure.out:60-67: median 588 ms, maximum 1,002 ms per type split.
  - My counts on the board head match that file: chooseSplit runRowsIn calls are 1,337 for A0170 and 1,231 for A0561 on detached_house_garden_suite (measure.out:60-66).
- C, the budget: 7,000 + 8 × 3,450 = 34,600 ms, then +1,250 = 35,850, then +420 + 2,500 = 38,770 ms. Verified at mobile/src/constants/buildAnimation.ts:21-27 and mobile/src/lib/buildScene.ts:47-51.
- D, sizes: the study left open which files count. They are counted by the exempt list in scripts/analysis/rule-lists.json (`exempt`). Measured with that list:
  - 9d25bbe05: 600,258 characters total, **65,937 non-exempt**.
  - 47f6300fd: 631,511 total, **118,526 non-exempt**.
  - docs/reference and the generated surface files COUNT. The 104 golden fingerprint fixtures and loop records do NOT count.
- E, the "roof leads" row (RR-0696 item 9): no card on the board holds it. A grep of backlog/tasks finds RR-0696 only for items 2 and 4. Card A's description does not name it, so it is out of card A (R-IZ, 124a:992). It goes to the operator as Q2.
- UNVERIFIED item 4 of the study is now resolved: **verified by running.** Option 5's fitted rows read at the chosen candidate through evaluate's extra list compute on all 66 (lot, type) cases that have a chosen candidate (§4).

#### 1. Rules quoted first

**Operator rulings** (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0707 (MD:3643): "we need a fitted house for all the options and we still need the report to be calculated within 40 seconds ... I'm not sure if we approach 1 option every time or attempt all of them at once."
- RR-0708 (MD:3648): "yes to all ... the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it. As per the error ... ensure to use the study as well with the plan". Item 4 orders card A first, then card B, with Options 6 to 8 on their own cards.
- RR-0686 (MD:3538): "Task82 - yes (the report needs to be ready for after teh animation runs)".
- RR-0696 (MD:3588): "9 y" = Options 3 and 4 store which roof form leads, per type. "12 y" = the compute worker: measure first.
- RR-0689 (MD:3551) and RR-0691 (MD:3563): right-sized cards, "Rather than using phase for the larger cards ... appropiratly size the tasks".
- RR-0693 (MD:3573): new cards carry the right labels and milestones (m-6, increment 5).
- RR-0652 (f) (MD:3335): "From above and From the side viws are for the fitted house and not bylaw maximums".
- RR-0619 (MD:3178): "this should be the fitted house". Reading: Option 5 gets four views.
- RR-0632 (MD:3234): "just state the total nbr of stories and it should match the main image".
- RR-0663 (MD:3387): the Option 2 size sheet reads the fitted house.
- RR-0654 (MD:3343) item 3 and RR-0655 (MD:3347) item 4: the stored house-plus-suite total is added; the summary shows the total and the Option 5 card shows house and suite separately; title "Garden Suite + Detached house".

**The 2026-11-12 FD ruling** (Spec 78 docs/specs/01-pipeline/78_optimal_lot_configuration.md:1226): "house + garden suite = the split sets the house depth, the same rule picks whole storeys within it." Spec 78:1230 (M-520) re-applies C1-C21 row by row.

**Conditions that bind this card** (~/Buildo-scratch/mcbylaws/inc5/fitted/CONDITIONS-FD1-6.md):
- C1: the `÷ 1 storeys` form, inherited.
- C2: regulated main wall, inherited.
- C3: one width field. Here `front_rear_wall_width_m` is read at the candidate depth.
- C4: storeys ≤ storeys_max asserted, plus the disclosure flag `fitted_shape_chosen`.
- C6: fitted rows never feed units rows; WARN above 3 storeys.
- C7: tagged flat. Read for Option 5 as below; see Q1.
- C12: the fitted house never changes main, suite or total GFA.
- C14: `lv(s1_*)` and the `storeys_from_minimum_ceiling` flag.
- C15: asserted bounds, no clip.
- C16: medium confidence on the `reading:` row.
- C17: 9-place rounding in cross-checks.
- C20: stored rows, off the ST-6 headline list.
- C21: label and presentation entries only.
- Not bound: C5, C8-C11, C13, C18, C19. C9 (WARN on roof pitch) belongs to card B.

**Repo rules:**
- 69a M-61 (:121): report fields are declared formulas run by the one evaluator.
- M-384 (:530): "Phase 3 is tables, not code".
- M-404 (:551), M-425 (:572), M-459 (:607), M-481 (:629), M-520 (:701), M-403 (:544), M-415 (:562).
- 124a R-IZ (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:992): no scope its ruling did not name.
- 124a R-KM (:1029): "No exception paths; each step code commit carries its panel record."
- Spec 124:168 Rule 2: compute is just compute.
- Spec 122 descriptor `logic_version: "none"` (scripts/compute-maxbld-scen*.descriptor.json:168).
- 137_mcqueue.md: Rule 2 (:95), Rule 3 (:98), Rule 9 (:122: DB writer one lane, operator go, rehearsal first), the lane practices (:154).
- 08_agents.md §7 (:346-375, lens set at :351), §11.3 (:499-500, locks proven both ways), §11.4 (:502-503, tests in the plan), §11.7-11.8 (McProof, MCINC).
- .cursor/MCBYLAWS-QUEUE.md:104-109:
  - "Changing a test assertion, a floor, an oracle case or a worked example is a ruling" (:107).
  - The prereg is committed alone, with only the task file beside it (:109 note).
- Principles served: accurate, scalable, standardized, understandable.

#### 2. Facts found (executed)

**Catalogue and switchboard:**
- 131 catalogue rows; 173 switchboard rows (layer3-catalogue.logic.test.ts:116; switchboard.logic.test.ts:41).
- `building_type` must be a non-empty list of type ids (catalogue.js:178-181).
- An expr row needs non-empty `clauses` and `rules` (catalogue.js:304-305). My in-memory total rows failed exactly this, so the plan gives them clauses and rules.

**Runs and storage:**
- A row with `design_option` runs in its own run. An injected row (M-415 seam) is honoured in every run (rows.js:451 runs before :453).
- So a flat-tagged copy read through `evaluate` sees the split's injected depth and footprint.
- Stored key: PRIMARY KEY (parcel_id, building_type, field_id) (migrations/309_parcel_maxbld_scenarios.sql:40). runAllRows stores every row whose building_type lists the type (rows.js:552).
- So a catalogue copy on the garden-suite types is ALSO stored at the type's own full-depth inputs, and a split output needs its own id.
- This is the existing pattern. The 46 `addon_*` rows are stored un-injected today, for example `addon_main_gfa_m2 = gfa_max_m2`, while the split emits `main_gfa_with_suite_sqm`.

**Report side:**
- seed-report-v2.mjs makes every effective-ON catalogue row a declared field, scenario `type/design_option` (seed-report-v2.mjs:71-73, :114).
- Split outputs are not catalogue rows. They are not in report-v2.decl.json (grep: none); task-78 is the card that binds them.

**Frontend gate:**
- A commit touching a `frontend` path (mcbylaws/protected-paths.json `frontend`: scripts/surfaces/**, src/tests/fixtures/surfaces/**) needs `McFrontend-Task: MF-n` and that task's newest prereg-MF-n-k.json in the PARENT tree (scripts/analysis/mcbylaws/cite-arms.mjs:6-11, :143-170).
- task-486 did this with MF-108 (f5dab2670 before 66661f35f, then 9d25bbe05).
- Next free MF id is MF-112 (.cursor/MCFRONTEND-QUEUE.md:5). ~/Buildo-scratch/ids holds MF-110 and MF-111 (taken) and no MF-112.

**Ids:**
- MB-115 is claimed ("card A ...", ~/Buildo-scratch/ids/MB-115/owner). MB-116 is claimed.
- Rounds: round-230 is the last claimed, so round-231 and round-232 are free. Loop records end at round-87, so round-loop1-88 is free.

**rule-lists resolve** on the Files line below (with a placeholder task path):
- lists: eng-all, bylaw-133, agents-s5-1to3, agents-s7-s11, step-132, surface-136, plan-protocol, inc-5, ms-5.
- unmatched [], exit 0.

**The existing roof mismatch, measured** (runAllRows):
- A0175 detached_houseplex: `gfa_max_m2` 384.29 carries flag `headline:gfa_pitched_a_m2`, while `gfa_flat_m2` is 378.81 and `storeys_fit` 4 / `footprint_fit_m2` 98.77 come from the flat 378.81.
- The same holds for house_with_secondary_suite on A0175 and A0561, and for every type on A0097.
- So the stored flag word `headline:<row>` on gfa_max_m2 already names the leading roof.

#### 3. The change in build order

#### 3.1 THE FAMILY AS DATA

**Where it lives.** A new top-level key `fitted_family` in scripts/seeds/bylaw/layer3-catalogue.json, the formula registry (M-61/M-377). No consumer checks the catalogue's top-level keys (grep of `Object.keys(cat...)`: none). The shape:

```json
"fitted_family": {
  "$comment": "MB-115 (RR-0708 item 4; Spec 78:1226 FD): the fitted family. Each copy equals the base row after its declared substitutions ONLY (whole tokens: row ids and lv(name)); locked by increment5-fitted-family.logic.test.ts. Card B (MB-116) appends its copies here.",
  "base": { "design_option": {"roof_form":"flat_or_shallow_roof"}, "building_type": ["detached_house","detached_houseplex","house_with_secondary_suite"] },
  "rows": ["storeys_fit","footprint_fit_m2","depth_fit_m","height_fit_m","rear_yard_fit_m","wall_storeys_fit","main_wall_height_fit_m"],
  "outside": ["upper_storey_depth_fit_m","units_fit"],
  "copies": [{
    "id": "garden_suite_main",
    "read_at": "split.outputs.at_choice",
    "design_option": {"roof_form":"flat_or_shallow_roof"},
    "building_type": ["detached_house_garden_suite","detached_houseplex_garden_suite","house_with_secondary_suite_garden_suite"],
    "ids": {"storeys_fit":"addon_storeys_fit","footprint_fit_m2":"addon_footprint_fit_m2","depth_fit_m":"addon_depth_fit_m","height_fit_m":"addon_height_fit_m","rear_yard_fit_m":"addon_rear_yard_fit_m","wall_storeys_fit":"addon_wall_storeys_fit","main_wall_height_fit_m":"addon_main_wall_height_fit_m"},
    "inputs": {"gfa_flat_m2":"addon_main_gfa_m2"},
    "rules_add": ["M-403","M-415"]
  }]
}
```

**Substitution table per run.**

| Copy (run) | Reads in place of `gfa_flat_m2` | `footprint_max_m2` / `buildable_depth_m` | `setback_plate_m2` | `lv(s1_parapet_m)` |
|---|---|---|---|---|
| base, flat run, principal types | `gfa_flat_m2` | the type's own rows | `setback_plate_m2` | `lv(s1_parapet_m)` |
| garden_suite_main, flat run, 3 garden-suite types, read at the split's choice | `addon_main_gfa_m2` (= `gfa_max_m2` at the injected footprint = the main GFA with the suite) | the split's injected chosen depth and allocation footprint (split.js:42-45) | unchanged (flat-tagged, evaluated at the injected footprint) | unchanged |
| card B pitched copies (MB-116, not here) | `gfa_pitched_m2` (principal) / `addon_main_gfa_m2` (garden-suite) | as their type | the attic-floor row | the roof-rise row |

**The new catalogue rows** (all `form: expr`, `increment: "5"`, `design_option {"roof_form":"flat_or_shallow_roof"}`, `envelope: false`, building_type = the three garden-suite types, switch `formula:<id>`):
- **Seven copies.** Each copies its base row's unit, clauses, input_flags and `reading`. Rules = base rules plus M-403 and M-415. Example ids INC5-O5-<lot>. Expressions, written out (base text with the table applied):
  - `addon_storeys_fit` (storeys, reading `reading:fitted_house_storey_rule`): `flag(fitted_shape_chosen; if(addon_main_gfa_m2 ≤ min(wall_storeys; storeys_max) × footprint_max_m2; ceil(addon_main_gfa_m2 ÷ footprint_max_m2); if(ceil((addon_main_gfa_m2 − min(wall_storeys; storeys_max) × footprint_max_m2) ÷ setback_plate_m2 + min(wall_storeys; storeys_max) ÷ 1 storeys) > storeys_max; refuse(fitted_storeys_above_max); ceil((addon_main_gfa_m2 − min(wall_storeys; storeys_max) × footprint_max_m2) ÷ setback_plate_m2 + min(wall_storeys; storeys_max) ÷ 1 storeys))))`
  - `addon_footprint_fit_m2` (m2): `if(addon_storeys_fit > min(wall_storeys; storeys_max); (addon_main_gfa_m2 + (addon_storeys_fit − min(wall_storeys; storeys_max)) × (footprint_max_m2 − setback_plate_m2)) ÷ (addon_storeys_fit ÷ 1 storeys); addon_main_gfa_m2 ÷ (addon_storeys_fit ÷ 1 storeys))`
  - `addon_depth_fit_m` (m): `addon_footprint_fit_m2 ÷ front_rear_wall_width_m`
  - `addon_height_fit_m` (m): the height_fit_m text with `storeys_fit` replaced by `addon_storeys_fit`. Its refuse is `fitted_height_above_max`.
  - `addon_rear_yard_fit_m` (m): `lot_depth_m − front_setback_used_m − addon_depth_fit_m`
  - `addon_wall_storeys_fit` (storeys): `min(addon_storeys_fit; wall_storeys)`
  - `addon_main_wall_height_fit_m` (m): the main_wall_height_fit_m text with `wall_storeys_fit` replaced by `addon_wall_storeys_fit`.
- **Two total rows** (m2, clauses ["10.20.40.40(1)","150.7.60.50(2)","150.7.60.50(4)"], rules ["LC-16","M-403","M-415","L3-2","item 11 (b)","C12"]):
  - `addon_total_gfa_b_m2` = `addon_main_gfa_m2 + addon_suite_gfa_b_m2`
  - `addon_total_gfa_a_m2` = `addon_main_gfa_m2 + addon_suite_gfa_a_m2`
  - Neither is tagged, so it runs in the arm's run, exactly as the split reads main and suite.
- **Inputs read:**
  - Rows: `addon_main_gfa_m2`, `footprint_max_m2`/`buildable_depth_m` (injected), `wall_storeys`, `storeys_max`, `setback_plate_m2`, `front_rear_wall_width_m`, `front_setback_used_m`, `height_max_m`, `addon_suite_gfa_{a,b}_m2`.
  - Layer 2: `l2(main_wall_height_m)`.
  - Settings: `lv(s1_*)`, `lv(s2_*)`.
  - Geometry: `lot_depth_m`.
- **Data beside the rows:**
  - Switchboard: 9 formula rows `{"id":"formula:<id>","kind":"formula","state":"on","ruling":"M-378; FIT-a; FD-1 (a); M-403","reason":"increment 5 row <id>"}`.
  - No new reading row. The copies carry the medium `reading:fitted_house_storey_rule`, and the in-memory run shows it on every copy's switches.
  - Four `audit_counts` entries for the copies, keyed `addon_fitted_*`: storeys above max (see Q4), height above max, main wall above max, and storeys above three (warn).
- **Labels (C21):** a `label` on each new split output entry (below). The page reads the split outputs, not the copies.

**Why "tagged flat", not per arm, verified.** `addon_main_gfa_m2` read in the flat run at the injected depth and footprint equals the split's `c.main` on all 66 cases with a chosen candidate (exact, |Δ| < 1e-9). The suite arm changes only suite cells. So one copy per roof run serves both arms.

**The one split.js change (scope item 5), smallest form, no new literal, no new require:**

```js
// splitResults
const atChoice = toList(o.at_choice);                         // rows read ONCE at the chosen candidate (declared)
const rowAt = (a, path) => a.row ?? path[a.path_row];
const fields = [...toList(o.emit).map((k) => o[k]), ...atChoice]; // was the six hard-coded fields (:230)
...
const ev = evaluate(inputs, decl, ctx, c.d, [o.cap_row, o.ancillary_row, o.region_row, ...atChoice.map((a) => rowAt(a, path))]); // the existing one call (:250)
... the six computed emits unchanged (:256-261) ...
for (const a of atChoice) out.push({ building_type: bt.id, increment: bt.increment, result: { ...ev.got[rowAt(a, path)], row: a.id, unit: a.unit } });
```

Each emitted result keeps the row's own status, value, reason, flags, trace and switches, so the M-481 confidence is carried. The refusal path emits every declared field with the refusal reason.

**building-types.json `split` additions:**
- `outputs.emit`: ["suite_gfa","suite_footprint","depth","main_with","main_without","gain"].
- `outputs.at_choice`, eight entries:
  - `main_storeys_fit_with_suite` (storeys) ← `addon_storeys_fit`
  - `main_footprint_fit_with_suite_sqm` (m2) ← `addon_footprint_fit_m2`
  - `main_depth_fit_with_suite_m` (m) ← `addon_depth_fit_m`
  - `main_height_fit_with_suite_m` (m) ← `addon_height_fit_m`
  - `main_rear_yard_fit_with_suite_m` (m) ← `addon_rear_yard_fit_m`
  - `main_wall_storeys_fit_with_suite` (storeys) ← `addon_wall_storeys_fit`
  - `main_wall_height_fit_with_suite_m` (m) ← `addon_main_wall_height_fit_m`
  - `total_with_suite_sqm` (m2) ← `path_row: "total_row"`. This is the name report-page.json:2040 already gives MF-107's output.
- `paths[B].total_row = "addon_total_gfa_b_m2"` and `paths[A].total_row = "addon_total_gfa_a_m2"`.

**Why this is no exception path:**
- No id, word or number lives in code. split.js reads the declared lists (M-384; R-KM 124a:1029). chooseSplit is untouched: it still calls `evaluate(..., [])` (split.js:175), so no new row is read per candidate.
- The only engine edits are scope item 5 (the declared output list) and the single read at the chosen candidate. That read already exists for cap, ancillary and region (:250).
- Scope item 3 IS expressible as data. No other engine change is needed.

#### 3.2 Order of the build edits (one build commit)

1. Catalogue: `fitted_family`, 9 rows, 4 audit entries.
2. Switchboard: 9 switch rows.
3. building-types.json: `split.outputs.emit`, `at_choice`, and the two `total_row`.
4. split.js: the change above.
5. The Spec 78 dated note beside :1230. It quotes RR-0708 and RR-0654 (3), says the copy reads the main with the suite and refuses where the pitched form leads (C7's purpose kept), and names the eight split outputs.
6. Tests, fixture, named re-pins.
7. Generators (§7), the panel, and the loop record last.

#### 4. WORKED NUMBERS (the reality check)

All values are in memory on the board head, with the proposed rows, golden-25 inputs and the harness seeds (golden25-harness.ts:16-36). Type is detached_house_garden_suite (Option 5, "Garden Suite + Detached house"). Option 2 is detached_house/flat_or_shallow_roof.

| Lot (parcel) | Split's choice (arm/path/alloc, evaluated) | Chosen depth | Main with suite | Suite | O5 storeys / footprint / depth / height / rear / wall storeys / main wall | O5 total | O2 storeys / footprint / depth / height / rear / wall / main wall (gfa_flat) |
|---|---|---|---|---|---|---|---|
| A0175 (173273), 7.61 × 33.57 | suite_tall/A/suite_first, 273 | 10.22 (main footprint 54.94) | 153.25 | 120 | 3 / 51.084 / 9.503 / 8.048 / 19.697 / 3 / 7.748 | 273.252 | 2 / 76.63 / 13.19 / 5.54 / 16.01 / 2 / 5.24 (153.25) |
| A0561 (461807), 5.37 × 37.15 | suite_tall/B/house_at_its_figure, 279 | 16.25 (58.01) | 199.33 | 79.73 | 4 / 52.332 / 14.659 / 10.56 / 20.151 / 3 / 7.748 | 279.062 | 4 / 52.33 / 14.66 / 10.56 / 20.15 / 3 / 7.75 (199.33) |
| A0170 (258388) | suite_tall/B, 280 | 10.722 (130.16) | 243.47 | 120 | 2 / 121.735 / 10.028 / 5.536 / 14.852 / 2 / 5.236 | 363.47 | 2 / 121.73 / 12.51 / 5.54 / 12.37 / 2 / 5.24 (243.47) |
| A0097 (274216) | suite_tall/A/suite_first, 218 | 16.11 (177.53) | 532.60, pitched leads (`headline:gfa_pitched_a_m2`; flat at the choice 501.74) | 61.54 | all 7 not_evaluated `fitted_storeys_above_max` | 594.133 | 3 / 160.93 / 17 / 8.05 / 11.11 / 2 / 5.24 (456.28) |
| A0388 (442123) suite does not fit | no candidate, 205 | none | none | none | all 8 new outputs not_evaluated `no_room_for_suite_livable_minimum` (suite width 4.68) | not_evaluated | 2 / 63.52 / 15.57 / 5.54 / 19.14 (127.04) |

Also no candidate: A0375 (`no_room_for_suite_3m_minimum`, suite width 2.88) and A0166.

**Buildable-house checks:**
- **A0175.**
  - Area: 3 × 51.084 = 153.25 = the main.
  - Depth 9.503 ≤ 10.22. Height 8.048 ≤ 11. Wall storeys 3 ≤ 3.
  - Width at the choice 5.376 ≤ buildable 5.81, and 9.503 × 5.376 = 51.09.
  - Rear: separation = 33.57 − 4.37 − 10.22 − 9.98 (region) − 1.5 = 7.50. The fitted house's rear wall sits 19.697 − 1.5 − 9.98 = 8.22 m before the suite region, and 8.22 ≥ 7.5.
  - The suite turns a 2-storey 76.6 m² house 13.2 m deep into a 3-storey 51.1 m² house 9.5 m deep. The floor area is the same.
- **A0561.**
  - Area: 3 × 52.332 + (52.332 − (58.01 − 48.016)) = 199.33.
  - Depth 14.659 ≤ 16.25. Height 10.56 ≤ 11.
  - Gap to the suite region = 20.151 − 1.5 − 9.56 = 9.09 ≥ 7.5.
  - Identical to Option 2: the chosen depth is not below Option 2's fitted depth, so the suite did not shrink the house.
- **A0170.**
  - 2 × 121.735 = 243.47. Depth 10.028 ≤ 10.722.
  - The width at the chosen depth is 12.14 (= buildable width), against 9.733 at full depth. `front_rear_wall_width_m` depends on depth, so the house is wider and shallower than Option 2. This is flagged for the reality seat (UNVERIFIED geometric cause).
- **A0097.** The flat copy refuses. That is correct: no flat house holds the pitched-led 532.6 m², and showing a flat house under it would be the Options 3 and 4 error. Card B covers it.

**All 25 lots × 3 types** (66 cases with a chosen candidate):
- The total equals main + suite exactly in 66 of 66.
- The fitted depth is at most the chosen depth in 66 of 66.
- No height refusal and no main-wall refusal.
- Refusals `fitted_storeys_above_max`: 25 of 66. They split as detached 4 (A0097, A0179, A0553, A0578), houseplex 12 and secondary-suite 9.
- In every refusal checked (A0097, A0179 and others), `addon_main_gfa_m2` carries a `headline:gfa_pitched_*` flag. By the algebra of the storeys row, a refusal happens exactly when the pitched form leads. The test locks this.
- Things I could not run: the step compute end to end (`oneParcel`, `materializeRows`); the whole splitResults through the step; the dev database.

#### 5. THE REPORT-LINE TABLE (the double check)

Scenarios (seed-report-v2.mjs:71-73):
- The catalogue copies fall in scenario `detached_house_garden_suite/flat_or_shallow_roof` (and the two other garden-suite types).
- The page's o5 section carries no scenario (report-page.json:2016-2066; the o5-o8 comment is at :2).
- Page-side, Option 5 reads type detached_house_garden_suite (RR-0654 3).

**New stored outputs.** Every report-page.json part named below is future: a page card binds it after the dev re-run.

| New stored id (building_type) | From | Report option, section, part | Scenario | Binding card |
|---|---|---|---|---|
| total_with_suite_sqm (each GS type) | addon_total_gfa_{a,b}_m2 at the choice | Summary A4 o5 `item.value` (report-page.json:392-397, ref size.value). o5 B6 `size.badge`/`size.value` are pending "MF-107 ... total_with_suite_sqm" (:2037-2052). | o5 has none; type detached_house_garden_suite | task-78 / task-135 |
| main_storeys_fit_with_suite | addon_storeys_fit | o5 From the side "Storeys" plus the o5 size-sheet Storeys row. The parts do not exist yet; they mirror o2 B9.2 and the side Storeys of the task-491 table. | same | task-135 |
| main_footprint_fit_with_suite_sqm | addon_footprint_fit_m2 | o5 From above Footprint (mirrors o2 B9.11) | same | task-135 |
| main_depth_fit_with_suite_m | addon_depth_fit_m | o5 From above Depth (B9.17) | same | task-135 |
| main_height_fit_with_suite_m | addon_height_fit_m | o5 From the side Height (B9.3) | same | task-135 |
| main_rear_yard_fit_with_suite_m | addon_rear_yard_fit_m | o5 From above Rear (B9.15). It measures the house's rear wall to the rear lot line, with the suite inside that distance. | same | task-135 |
| main_wall_storeys_fit_with_suite | addon_wall_storeys_fit | o5 From the side, storeys below the walls | same | task-135 |
| main_wall_height_fit_with_suite_m | addon_main_wall_height_fit_m | o5 From the side Walls (B9.18) | same | task-135 |
| addon_*_fit, addon_total_gfa_* (catalogue copies, stored at full depth) | rows | **No page line may read them.** They are the type's own full-depth values. Locked by R1 below. | — | — |

**Existing fitted rows.** storeys_fit, footprint_fit_m2, depth_fit_m, upper_storey_depth_fit_m, height_fit_m, units_fit, rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m:
- They are declared in report-v2.decl.json (:768-822, :1485-...) with status planned.
- **No report-page.json part reads any of them today** (grep `_fit` in report-page.json: 0 hits).
- task-491 will bind them on o2, all with scenario detached_house/flat_or_shallow_roof (report-page.json:1024): B9.2, B9.3, B9.11, B9.15, B9.17, B9.18 and the From above / From the side faces. That keeps the same roof.

**Lines where the headline and the rows under it come from different roofs:**
- **o3 and o4** (scenario `detached_houseplex` at report-page.json:1491 and `house_with_secondary_suite` at :1952).
  - Their headline is `gfa_max_m2` (:1578, :1987), the best of flat and pitched. Pitched leads on A0175 (384.29 vs flat 378.81), A0561 and A0097.
  - Any fitted row bound there draws a flat house under a pitched headline. **Card B (MB-116) fixes it** with pitched copies "from the same roof as their headline".
- **o3 B9.9 `units_flat`** (report-page.json:1819) is a flat row under the same best-of headline, bound today.
  - RR-0697 10 (a) holds B9.9 out of the report. The reading of RR-0693 item 1 carries it on the Options 3 and 4 page card (card id UNVERIFIED).
  - Neither card A nor card B touches it.
- **o5** has no mixed line from this card: the flat copy refuses where pitched leads. Card B adds the pitched garden-suite copy (§10).

**The lock** (in increment5-fitted-family.logic.test.ts, from existing data):
- (R1) No report-page.json part binds a catalogue copy id of any `fitted_family.copies[].ids`.
- (R2) For every option section with a `scenario`, a bound family row or copy must carry the section's design option. o1 (pitched) may not bind a flat family row. o3 and o4 (untagged best-of scenarios) may not bind a tagged family row. Planted cases go red: o1 bound to storeys_fit; o3 bound to storeys_fit.
- (R3) Every `split.outputs.at_choice` entry names a copy row or a path's `total_row`. Its unit equals the row's unit.
- All three are green on today's data.

#### 6. THE 40 SECONDS

**Measured on the board head, in memory, 25 lots × 3 garden-suite types:**
- chooseSplit `evaluated`: maximum 313 per (lot, type) at A0562 detached. The per-lot sum peaks at 882 (A0562).
- runRowsIn calls inside chooseSplit: maximum 1,439 per type (A0562). The per-lot sum peaks at 4,035 (A0170).
- runAllRows rows per type after the card: detached 55, houseplex 64, secondary 55, each garden-suite type 55 (was 46). Sum over the 6 types: 312 → 339.
- Declared runs: 5.

**The new rows are not read per candidate:**
- With a spy on runRowsIn, 0 calls during chooseSplit held any new row id, over all 75 (lot, type) passes.
- They enter only the one existing evaluate at the choice (split.js:250).
- Cost of that read, informative (my machine, median of 20): A0175 1.17 → 1.38 ms; A0561 0.84 → 1.03 ms per type. That is about +0.2 ms per type and about +0.6 ms per lot, against a 38,770 ms story.

**Guard bounds fixed now** (increment5-work-guard.logic.test.ts, no wall clock):
- W1. evaluated ≤ 400 per (lot, type); Σ per lot ≤ 1,100; runRowsIn calls in chooseSplit Σ per lot ≤ 5,000.
- W2. Zero at_choice row ids read inside chooseSplit. Exactly one runRowsIn call holding them per garden-suite type with a best. That call holds all of them.
- W3. Σ over the 6 types of runAllRows length × declared runs ≤ 1,700. After this card it is 339 × 5 = 1,695; before, 312 × 5 = 1,560. Card B must re-pin W3 by its own ruling: that is the guard working.

#### 7. Tests first: red, then green

**New file 1: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts**
- Header: SPEC LINK Spec 78 P5 (:1226, :1230), 69a M-520, M-61; MB-115.
- F1: `fitted_family` is declared with 7 rows and at least 1 copy. **Red on the parent:** undefined, failing at the designed assertion.
- F2: for each copy and each row:
  - the copy row exists exactly once;
  - its expression equals the base expression after whole-token substitution of `ids ∪ inputs` only (tokens: row ids and `lv(name)`);
  - form, unit, envelope, clauses, input_flags and reading are equal;
  - design_option and building_type are as declared;
  - rules = base ∪ rules_add;
  - switch `formula:<id>` is on, of kind formula.
- F3 (both ways): a planted copy with one changed token, a planted extra substitution, and a planted undeclared copy each fail.
- R1-R3: §5.

**New file 2: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts**, with new fixture src/tests/fixtures/layer3/increment-5/fitted-suite.json (the McProof answer-key lines = §4's five lots).
- S1: the worked lines through splitResults (perType built by runAllRows). Tolerance 0.001 m, exact storeys, total to 1e-6. **Red on the parent:** no such outputs.
- S2: identities on 25 × 3:
  - total = main_gfa_with_suite_sqm + suite_gfa_sqm (round9);
  - depth_fit ≤ main_depth_chosen_m;
  - refusal ⇔ the `addon_main_gfa_m2` flags at the choice carry a `headline:` word other than `headline:gfa_flat_m2` (both directions).
- S3: by-law validation:
  - height ≤ height_max_m;
  - main wall ≤ l2(main_wall_height_m) when regulated;
  - wall storeys ≤ storeys ≤ storeys_max;
  - rear ≥ lot_depth − front − chosen depth.
- S3, C12 guard: the six existing outputs are byte-identical with `at_choice` emptied in a seeds copy.
- S4: per garden-suite type, 14 outputs in declared order. The refusal path emits all 14 with one reason.
- S5: refusal counts fixed: 4, 12 and 9 (25 of 66).

**New file 3: src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts.** Bounds as in §6.
- W2 is **red on the parent** (`at_choice` undeclared).
- W1 and W3 are green-both guards, stated as such (08:500). Each is proven by a planted case:
  - an `allocations` list doubled in a decl copy makes W1 red (A0562 1,764 > 1,100);
  - a crossing naming `addon_storeys_fit` in a decl copy makes W2 red;
  - a sixth vocab run in a seeds copy makes W3 red (339 × 6 = 2,034 > 1,700).

**Named re-pins** (red after the seeds move, comments name MB-115 / RR-0708):
- layer3-catalogue.logic.test.ts: length 131 → 140 (:116); PINNED_SHA catalogue, switchboard, buildingTypes.
- switchboard.logic.test.ts: 173 → 182 (:41).
- determinism.logic.test.ts: 312 → 339 (:76-77).
- customer-report-compute.logic.test.ts:293: CORE_ROWS 334 → 385. That is +27 catalogue copies and +24 split outputs.
- runner-plan.logic.test.ts: 2 × 334 → 2 × 385, three lines, and the report-v2.decl.json sha.
- runtime-loader.logic.test.ts: 25 × 334 → 25 × 385, and the decl sha.

**If a count differs from the plan, or a new test is not red at its designed assertion on the parent, the lane STOPS** and reports. No count is moved without a ruling.

#### 8. Gates per commit, ordered commits, standing rules

**O1. Orchestrator, on the board, before launch:**
- Create the card. Its Description's first `Files:` line is the line below (check-task-files.mjs:6).
- Write the MB-115 row in .cursor/MCBYLAWS-QUEUE.md and Next free id MB-116 (arm Q: mcbylaws-queue-check.mjs:282-289).
- Claim MF-112 and write its row in .cursor/MCFRONTEND-QUEUE.md (Next free id MF-113).
- Claim round-231, round-232 and round-loop1-88.
- Plan review, then the OPT label (RR-0695).

**L. Launch.** Lane name `mcengine494`. The lane merges no other lane and not the board.

**Commit A: McFrontend records.**
- Contents: prereg-MF-112-1.json (round 231, rules copied from prereg-MF-108-1.json: FE-05, FE-06, FE-18, FE-24, FE-30; zero moves), docs/reports/panels/MF-112.json, and the task file.
- Message: `docs(135_mcfrontend_decisions_register): MF-112 prereg and panel record (task-494 commit A)`.

**Commit B: prereg alone with the task file.**
- Contents: prereg-MB-115-1.json, round 232, in the prereg-MB-113-4.json shape:
  - rules [M-403, M-415, M-520, M-404, M-425, M-459, M-481, M-321, R-MA]
  - every expected_moves field []
  - totals equal to prereg-MB-114-1.json / the scorer pin
  - oracle = §4
  - expected_repin = §7 and §9
  - expected_value_changes: dev re-run +51 rows per population lot, 0 existing values move, every content/catalogue/switchboard/building_types sha moves
- Message: `docs(69a_mcbylaw_register): MB-115 prereg 1, committed alone with the task file (task-494)`. No M-, LC- or R- cite (the sole-prereg bootstrap, cite-arms.mjs:104).

**Commit C: red attempt.**
- Stage only the three new tests, the fixture and the task file. The pre-commit related run refuses (F1, S1, W2 red).
- Save docs/reports/lanes/<date>/<lane>/red.out. Nothing lands.

**Commit D: build, directly on B** (the loop gate joins the prereg from HEAD, loop-gate-context.mjs:217-233, :305-309).
- Contents: §3.2, the generated outputs (§9), docs/reports/panels/MB-115.json, and round-88.json written LAST by `node scripts/analysis/mcbylaws-loop/loop-gate.mjs run ... --write` (a dry run first; write once).
- Subject: `feat(78_optimal_lot_configuration): MB-115 the Option 5 fitted house and the house-plus-suite total, read once at the split's choice, with the family lock and the work-count guard (task-494)`.
- Trailers:
  - `Spec-diff: Spec 78 P5 dated note (the eight split outputs at the chosen candidate)`. Spec 78 is staged, so the hook passes (check-spec-diff.mjs:11-17).
  - `Operator-Ruling: RR-0708, RR-0707, RR-0654 (3), RR-0655 (4)`
  - `McBylaws-Task: MB-115`
  - `McFrontend-Task: MF-112`
  - `Task: task-494`
  - No M-, LC- or R- id in the message (FAIL:C:owed for M-403/M-415, cite-arms.mjs:203-207).

**Gates commit D meets:**
- validate-commit-msg (feat).
- check-backlog-task.
- check-task-files: the first Files line.
- check-spec-diff.
- Arm C (both judgements, McBylaws and McFrontend).
- Arm P: panel MB-115.json with task, plan and output.
- Arm L: split.js stays at the baseline `/`×1 and `base`×2, with no quoted kind word (increment6-split-literals.logic.test.ts:30-50; mcbylaws-literal.logic.test.ts:183-193).
- step-closure: no new require.
- Loop gate.
- J2: the whole steps suite, because scripts/lib/compute is staged (.husky/pre-commit:57-66).
- The seed-report-v2 and report-schema `--check` runs.
- Before staging: `npm run step:registry -- compute_maxbld_scenarios`, read every row.

**After the build:**
- Station: the full pre-push list, the suite through the hooks and the push station only.
- Output review:
  - the code-review lens on the diff, in two parts (§10);
  - one separate grounder (GROUNDER.md);
  - TRIAGE.md;
  - both review stages carry the RR-0708 reality check (§4) and the report-line check (§5).
- Closing commit: records only, the card at BUILT. The Review round line goes only there on a test-only skip (MD item 37).
- Fold: a merge commit on wf2/board, board as first parent. The orchestrator sets MB-115 BUILT.

#### 9. Generated outputs and the integration check

| Output | Generator | Moves because |
|---|---|---|
| docs/reference/bylaw-layer2-input.json (table_version) | `node scripts/generate-bylaw-layer2-input.mjs --write` | it hashes scripts/seeds/bylaw |
| docs/reference/maxbld-amendment-index.json | `node scripts/analysis/phase3/generate-amendment-index.mjs --write` | layer2_table_version |
| scripts/analysis/bylaw-validation/coa-expected/expected-172.json, expected-4d.json | `node scripts/analysis/bylaw-validation/coa-scorecard.mjs --pin` | table_version only; totals equal |
| docs/reports/storage-gates/MB-27L2-G-STOR.json | table_version re-bind (the 9d25bbe05 route) | table_version |
| scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json | `node scripts/surfaces/_schema/seed-report-v2.mjs --write` | +9 catalogue fields |
| docs/reference/maxbld-report-v2-schema.md, .schema.json, .types.ts | `node scripts/analysis/report-schema.mjs --write` | the decl moved |
| scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json and the 104 golden fixtures (exempt) | `scripts/surfaces/report-capture.ts`, `scripts/surfaces/report-page-capture.ts` | they pin the decl sha (v21.web.json holds it) |
| docs/reports/loop-records/1/round-88.json (exempt) | loop-gate.mjs run | the bound inputs moved |

**What does not move:**
- The golden-25 expected key, mcproof-e25.json and addon-key-v2.1-suite.json: the choices are unchanged.
- The field inventory and the lineage registry (report-fields.mjs reads report-fields.decl.json; untouched by 9d25bbe05 too).
- The 29 step scorecards (no migration; RR-0691 note 30).
- Descriptor fingerprint_inputs: split.js is not listed and nothing is added.

**Which turn red:** the §7 re-pins, then `--check` until the generators are run. G1-G5 and W1-W6 of increment5-split-speed stay green, because chooseSplit is unchanged. Possibly also increment5-through-lot `n=12` (:102) and increment5-two-structure `n=75` (:83), if they count garden-suite rows (UNVERIFIED; any red means a named re-pin or a STOP).

#### 10. SIZE

**Precedent, non-exempt** (the rule-lists.json exempt list): 9d25bbe05 65,937 characters; 47f6300fd 118,526.

**Estimate:**

| Part | Estimate (characters) |
|---|---|
| catalogue (precedent 7,017 for 3 rows; long context lines) | 12,000-16,000 |
| switchboard | ~2,500 |
| building-types.json | ~4,000 |
| split.js | ~4,000 |
| three new tests | ~30,000 |
| fixture | ~4,000 |
| re-pins (precedent 21,000) | ~21,000 |
| generated declaration and reference docs (precedent ~12,000 for 3 rows) | ~29,000 |
| Spec 78 note | ~8,000 |
| two preregs | ~18,000 |
| two panels | ~6,000 |
| task file | ~4,000 |
| **Total** | **about 140,000-150,000: two parts, no phases** |

- Part 1: engine and tests, about 80,000.
- Part 2: re-pins, generated files and records, about 65,000.
- No single file is near 80,000.
- **If the measured range at commit D is over 160,000: STOP before review.** Report the numbers. The route is rule-lists.mjs:32 (OVER_ROOM): an operator ruling either exempts a generated file or raises the size for a named file. Never cut inside a file and never split into phases.

#### 11. Risks

- **Double storage.** The catalogue copies store full-depth values on the garden-suite types, the existing addon_* pattern. A page binding them would be wrong; R1 locks it.
- **25 of 66 garden-suite cases refuse until card B.** Mostly houseplex and secondary-suite types, where FSI does not apply (C5) and the pitched stack leads.
- **A0170's width change with depth** needs the reality seat.
- **The frontend gate needs MF-112's prereg in the parent of D.** Order A → B → D, with nothing between B and D.

#### 12. Rulings and acceptance

- **Scope:** RR-0708 item 4 (card A) and RR-0707.
- **The Option 5 rule:** Spec 78:1226 (FD) and M-520 (Spec 78:1230, C1-C21 row by row).
- **The 40 s:** RR-0686 and RR-0696 item 12 (measure first: §6).

| Card scope item | Where it is met |
|---|---|
| 1 | §3.1 |
| 2 | F1-F3 |
| 3 | §3.1, §4 |
| 4 | total_with_suite_sqm |
| 5 | split.js |
| 6 | W1-W3 |
| 7 | switches and reading, the S1 key, labels |

The RR-0708 checks are §4 and §5.

#### 13. Files line

The Files line is written once, in the card Description (135 plain paths: the 31 named in this plan and the 104 golden fixtures of commit 9d25bbe05). The task file is always allowed and is not on the line.

- `rule-lists.mjs resolve` on this line: exit 0, unmatched [].
- The task path is a placeholder until the card exists.
- The queue files are NOT on the line.

#### 14. Card B interface (MB-116)

- **Extends:** `fitted_family.copies` in layer3-catalogue.json. B adds:
  - `pitched` on the principal types: ids such as `storeys_fit_pitched`, `inputs {gfa_flat_m2: gfa_pitched_m2, setback_plate_m2: <attic floor row>, "lv(s1_parapet_m)": <roof rise row>}`;
  - `garden_suite_main_pitched` on the garden-suite types, read at the choice, plus 8 more `at_choice` entries. One output set refuses on every lot, so the page picks by the stored `headline:` flag.
- **The two per-run inputs** (upper plate, roof allowance): **recommend card A does NOT introduce them as rows.**
  - The substitution table already handles them as whole-token substitutions (`setback_plate_m2`, `lv(s1_parapet_m)`), so the flat rows stay byte-identical.
  - Card A's lock supports `lv(name)` tokens now, at about 0.5k characters.
  - Introducing flat `upper_plate_m2` / `roof_allowance_m` now would rewrite 5 flat rows (storeys, footprint, upper depth, height, units) and the trace of every stored fitted row. It would cost about +12,000-15,000 characters plus re-pins, and the pitched values have no ruling yet.
- **Guard:** B re-pins W3 (and W1 if the split reads more), by its ruling.

#### 15. Operator steps after BUILT

1. The dev re-run is its own DB card (RR-0696 item 4 precedent; 137:122 Rule 9): rehearsal on the local test stack (MCINC-7), then his typed GO.
   - Expected: +51 rows per lot, 0 existing values move.
   - The O3 100-lot timing (RR-0686) may be read in the same window, read-only, under his GO.
2. Then the page cards bind:
   - task-78: declares and binds the split outputs, now 14 per garden-suite type.
   - task-135: the o5 section, B6 and the From above / From the side parts per §5.
   - The o5 summary A4 total.
   - task-491 is unchanged: o2.

STATUS: ready

#### 16. Questions put to the operator on 2026-12-03 (not yet answered)
The plan is written on the recommended answer to each. A no from the operator changes a fold, and the lane stops for it.
**Q1. C7 for Option 5 (yes/no).** The Option 5 copy reads the main GFA with the suite (`addon_main_gfa_m2`, best of the two roofs) under the flat tag, and refuses wherever the pitched form leads (25 of 66 golden cases) until card B. C7's letter says "read gfa_flat_m2".
- **Recommend yes.** Reading `gfa_flat_m2` would draw a flat house smaller than the headline: the RR-0708 "error".
- Basis: Spec 78:1226 ("the same rule picks whole storeys within it"), CONDITIONS C7 (:16), card scope item 3, §4.

**Q2. RR-0696 item 9 (which roof leads) rides on card B (MB-116), not card A (yes/no).**
- **Recommend yes.** It is not on card A's scope (R-IZ 124a:992), and no card holds it.
- The leading form is already stored as the flag `headline:<row>` on `gfa_max_m2` (in-memory runAllRows, A0175 detached_houseplex shows `headline:gfa_pitched_a_m2`). Card B may only need to declare or bind it.

**Q3. `upper_storey_depth_fit_m` gets no Option 5 copy now (yes/no).**
- **Recommend yes.** The card lists seven rows (card-fitA-desc.md scope item 3; R-IZ).
- The o5 From above set-back depth stays "not yet available" until a ruling adds it.

**Q4. The copy's storeys refusal is counted as an expected refusal, not an "asserted, cannot happen" bound (yes/no).**
- **Recommend yes:** an audit entry with a `why` naming card B.
- Basis: the base audit at layer3-catalogue.json `audit_counts` ("cannot by construction") is false for the copy (§4: 25 refusals).

**Q5. The report-line lock R2 forbids o3 and o4 (and o1) from binding a fitted row of another roof (yes/no).**
- **Recommend yes.** It encodes RR-0708 "As per the error" for every future page card.
- Basis: §5, report-page.json:1491, :1578, :1952.

**Q6 (page cards, no action in card A).** report-page.json:2037-2052 marks o5 B6 as "pending total", while RR-0655 (4) says the o5 card shows house and suite separately and the summary shows the total. Which should the o5 card's B6 show?
- **Recommend:** the summary A4 reads total_with_suite_sqm; o5 B6 shows the house and the suite.

#### 17. UNVERIFIED (the planner could not confirm these by reading or running)
- Whether every refusal on all 25 lots × 3 types carries a pitched `headline:` flag. Checked on A0097 and A0179 plus the algebra; S2 asserts it.
- Why `front_rear_wall_width_m` is wider at the shorter chosen depth on A0170 (12.14 vs 9.733).
- Whether increment5-through-lot (:102 n=12), increment5-two-structure (:83 n=75) or other tests count garden-suite rows and need named re-pins.
- That FE-05, FE-06, FE-18, FE-24, FE-30 and M-520 still parse as RULED. The lane runs `node scripts/analysis/mcbylaws/gate.mjs --commit-msg` at stage 1.
- That all 104 golden fixtures and web_landing.sample.json move: they pin the decl sha as in 9d25bbe05.
- All size figures (§10). The two-part split is an estimate.
- The `loop-gate.mjs run` mode and decision values. The lane reads round-87.
- The step compute end to end (`oneParcel`, `materializeRows`) with the new outputs; only rows.js and split.js were run.
- That no consumer rejects the new top-level catalogue key `fitted_family` (grep found none).
- The id of the "Options 3 and 4 page card" that carries o3 B9.9 `units_flat` (RR-0693 item 1 reading).
- Real-lot timing (O3, needs his GO). My figures are informative only.

## Implementation Notes
(none)

## References
- (none)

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
- RR-0663 Option 2 size sheet reads the fitted house rows — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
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
- RR-0663 Option 2 size sheet reads the fitted house rows (names RR-0663) — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)

## Prior reviews and lane reports
### task-494 (this task)
- (none)

## Dependencies
- (none)
