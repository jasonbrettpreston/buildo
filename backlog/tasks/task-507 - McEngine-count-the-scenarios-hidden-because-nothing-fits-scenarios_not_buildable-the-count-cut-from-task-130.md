---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: BUILT
assignee:
  - '@lane-mcengine507'
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-07T12:40:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
  - OPT(2026-12-06)
milestone: m-3
dependencies:
  - TASK-508
  - TASK-130
references:
  - docs/reports/reviews/task-507/GROUNDER-PLAN.md
  - docs/reports/reviews/task-507/TRIAGE-PLAN.md
  - docs/reports/reviews/task-507/seat-integration-1.md
  - docs/reports/reviews/task-507/seat-reality-check-1.md
  - docs/reports/reviews/task-507/seat-regression-1.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-06/mcengine507/REPORT.md
  - docs/reports/lanes/2026-12-06/mcengine507/TRIAGE.md
  - docs/reports/lanes/2026-12-06/mcengine507/GROUNDER.md
priority: high
type: build
ordinal: 2011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**What it brings, in plain words.** Each Layer 3 run (the step that works out every building option for every lot) will count its options by outcome: how many it worked out, how many the by-law permits, how many it refuses and for which clause, how many are permitted but do not fit on the lot, and how many it could not decide and why. These are the five Spec 78 scenario counters. Spec 78 §P5.11 "`records_meta` counters" lists them: "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)". Spec 78 §6.6 rule 8 adds that a permitted scenario whose principal envelope field is not buildable "is counted (`scenarios_not_buildable`) and never shown". Today the code counts none of the five. The run's counts are only the six fault counts in `censusOf` plus `layer2_cell_unparseable`, and the descriptor emits only rows_emitted, layer2_cell_unparseable and units_floor_refusals (read at board head 0eac3211a).

**What a person sees.**
- Report pages, the phone app, PDFs and the landing sample: nothing changes. No number, word or page file moves.
- Admin, pipeline timeline, step compute_maxbld_scenarios: after that database's next run, the step's audit table gains one INFO row, `scenario_census`. Its stored value is its detail object: the five counts and the two capped breakdowns (by clause, by reason) with their truncated flags (verdict.js:306-308); the admin table draws a row value as text (FreshnessTimeline.tsx:1316) and no admin UI change is in scope. This appears on the test stack after this card's capture, and on dev after GO-2 applies migration 340 and recomputes (RR-0844). The control panel also lists the one new setting (group Source Ingestion, default 50, bounds 1 to 200). Acceptance #3's user-facing number means the report pages, the phone app, PDFs and the landing sample named above; the admin audit row and the control panel are admin surfaces.
- The five numbers are also written to `pipeline_runs.records_meta`. The admin timeline does not draw them, because it hides plain records_meta keys whenever a step has an audit table (src/components/FreshnessTimeline.tsx:1182-1183). Their readers are the capture job's c3 report, the GO-2 job report and the audit. SUPPORT, source Spec 78 P5.11 (78:1298-1299) and RR-0786 a (grounder Q5).

**Scope.**
- Five flat records_meta counters, one per declared new-build scenario (lot × building type), counted in the run's existing per-lot census pass.
- The two breakdowns (by clause, by reason) as the capped detail of one INFO check row, `scenario_census` (RR-0844 a). Spec 132 core.11 and 124a R-EP do not allow a dynamic-keyed breakdown to be an emit.
- One step setting, compute_maxbld_scenarios_max_detail_keys (default 50, bounds 1 to 200), with migration 340: written by the lane, applied on the test stack in the capture job and on dev as the first step of the GO-2 session, before the recompute, both rehearsed together on the test stack first (RR-0844, RR-0845).
- One data declaration (which permission row and which principal envelope row decide each type, with the counter, tally, check-id, cap-setting and outcome-word names that arm L forces out of code), a `scenario_census` key in scripts/seeds/bylaw/building-types.json beside units_floor_census (grounder G1; arm L; the descriptor schema is closed). Its table_version move is regenerated (the version-only group).
- Tests first, red then green.
- One Spec 78 dated note.
- The whole-cohort witness re-capture on the test stack. It is owed because the change edits two of the four fingerprinted files (PLAN "Capture owed"); about 2.5 h; storage over the 1,650 MiB line is reported and passes for this one job (RR-0843).

**Not in scope.**
- Hiding rows (task-508, task-132) and any report text for a hidden scenario (task-132).
- The six renovation types: produced only with an existing-house input (78:742-746; grounder Q4).
- The other P5.11 counters (roof_form_*, suite_option_*, existing_low_confidence_count, row_trust_*, coa_not_evaluated) and the eight catalogue `audit_counts`. Those are declared but never counted in code: a line on this card, not built (grounder Q6).
- The P5.11 `not_evaluated_share` WARN check.
- Any admin UI code change.
- Any scripts/seeds/bylaw/ file other than building-types.json.

**Dependencies.**
- task-508 is folded (7ee9b9c24); 339 is on dev (GO-1, task-514); the capture applies 339 on the test stack only if c1 finds it absent, and 340. Until GO-2 applies 340 on dev, no dev step run or dev report compute starts from a tree holding this card: the step config read (scripts/lib/step/config.js:257-267), the web report compute (src/lib/parcels/report-compute.ts:109), the report page and tracked lots through readCurrentSettingsSha (src/lib/report-projection/settings-sha.ts:58-64; report-page.ts:63, tracked.ts:202) and the cloud pre-dispatch (scripts/analysis/cloud-pre-dispatch.mjs:43-45) refuse a database without the 340 row; no web server or dev-pointed app built from a tree holding this card serves the report page, tracked lots or a report miss until GO-2.
- task-130 is folded (78b60a0cc). Its catalogue rows (+4 per lot) are recorded by this card's capture. This card keeps off the report declaration and catalogue-fields files.
- Order (task-143 FINAL ORDER OF OPERATIONS, steps 5, 6 and 8): task-130 folded; then this card and its own capture MB119-RECAP (a task-511-form tracking card and a start-time ruling); then GO-2 (task-496): migration 340, then the one recompute, rehearsed together on the test stack, on the operator's own typed GO while present (RR-0844, RR-0845, RR-0709).

Files: scripts/seeds/bylaw/building-types.json, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js, scripts/compute-maxbld-scenarios.descriptor.json, src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json, docs/reports/panels/MB-119.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-92.json, backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130.md, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, migrations/340_compute_maxbld_scenarios_max_detail_keys.sql, src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, src/features/admin-controls/generated/logic-variable-groups.json, scripts/generate-logic-variable-groups.mjs, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, src/tests/property/scenario-census.property.test.ts, src/tests/control-panel.logic.test.ts, src/features/admin-controls/generated/logic-variable-effect.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-2.json, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

**Rulings, verbatim (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):**
- RR-0786 (:4122-4126; verbatim :4123): "MaxBLD app icon approved. This is approved as well. does that change tonights plan or the existing cards" (with the five recommendations pasted back: "a: yes, with the two breakdown counters designed in the plan first. If they do not fit, they come back to you. b: yes, unless you want Option 1 and Option 5 rows on dev sooner. Then: one dev run now and one later. c: yes to one dev pass only. The rehearsal stays. d: yes. e: yes, by your ruling naming it."). Recorded reading (:4125): "a: task-507 builds all five Spec 78 P5.11 scenario counters, the two breakdown counters designed in the plan first; if they do not fit they come back to him. … e: … a plan that touches one of the four fingerprinted files of a converted step names its capture job, hours and storage."
- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes"
- RR-0762 (:3969): "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes"
- RR-0763 (:3975): "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures …" (in full at :3975)
- RR-0843 (2026-12-06), operator verbatim: "d and yes". Ruled: the five counters as flat totals now, no migration and no new setting, breakdowns later; this card's capture may report storage over 1,650 MiB and still pass. The (d) half is replaced by RR-0844; the storage yes stands.
- RR-0844 (2026-12-06), operator verbatim: "a". Ruled: the full design now: the five counters and the two breakdowns, with the setting and migration 340.
- RR-0845 (2026-12-06), operator verbatim: "yes and yes". Ruled: the GO-2 dev session applies migration 340 first, then the recompute, after both are rehearsed together on the test stack (the dev run on his own typed GO, RR-0709); the once-per-card size ruling is two parts, bound 110,000, stop at 200,000 (RR-0688).
- Card notes: RR-0786 dated note 2026-12-04, and the operator's "This is approved as well."
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The run writes scenarios_not_buildable as Spec 78:556 and :1299 name it, for every scenario type the run computes: the six new-build types of building-types.json (the renovation types need an owner entry the batch holds none of, 78:742-746)
- [x] #2 Tests first: the houseplex-below-2 lot and a lot narrower than its side setbacks are counted once each; a buildable scenario is not counted
- [x] #3 No user-facing number and no page file changes
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-507-v6. task-507: the five Spec 78 §P5.11 scenario counters and the two breakdowns, the full design (RR-0844 a). Supersedes PLAN-507-v5 after plan review round 1.
Lane mcengine507, engine lane, type build. Domain: Backend/Pipeline. Execution provider: claude. Tag: SUPPORT (source Spec 78 P5.11, 78:1298-1299, and RR-0786 a).

## 0. Head, state, settled points
- Board head 0eac3211a. Every cite below was re-read at this head; nothing cited moved after 0805861e4, where only the card changed.
- task-508 (7ee9b9c24) and task-130 (78b60a0cc) are folded. Neither changed the compute module or catalogue.js.
- Unfolded lanes: task-516 changes Spec 137 and scripts/analysis/rule-lists.json, so both are cited by section or row id only. task-503's files are not touched (report-v2.decl.json and the report fixtures are only run with --check, §9). Neither lane's Files line meets this card's (trap 4).
- Dev: 338 and 339 are on dev (GO-1, task-514 note 2026-12-05). Test stack: 339 was undone (MB118-RECAP job.log:1091).
- Nothing is held. Every earlier question is answered:

| question | answered by |
|---|---|
| Q1 (breakdowns and 340) | RR-0844 a; RR-0845 (ruled): 340 is the first step of GO-2 |
| Q2 (size) | RR-0845 (ruled): two parts, bound 110,000, stop 200,000 (RR-0688) |
| Q3 (gated lots), Q4 (renovation), Q5 (SUPPORT), Q6 (other counters) | grounder report GROUNDER-open-points.md §2 |
| G1 (placement) | grounder §2, plus the descriptor check in §2.1 |
| G2 (storage) | RR-0843 "yes", which RR-0844 keeps |

## 1. Rules quoted first
- **Spec 78 §P5.11 (78:1298-1299):** "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)".
- **Spec 78 §6.6 rule 8 (78:556):** a permitted scenario whose principal envelope field is `not_buildable:<clauses>` "is **not shown as a scenario**. It is counted (`scenarios_not_buildable`)".
- **Spec 78 §6.6 rule 1:** "`not_permitted`, `not_evaluated` and `not_applicable` are counted, never displayed (M-64)".
- **Spec 78 task-508 note (78:1236) (7):** "The count of hidden scenarios is task-507's".
- **RR-0844 (MORNING-DECISIONS.md:4466-4470), verbatim:** "a". Ruled: the full design now, with the setting and migration 340; it replaces the (d) half of RR-0843.
- **RR-0843 (:4460), verbatim:** "d and yes". The storage yes stands.
- **RR-0845 (MORNING-DECISIONS.md, heading RR-0845), verbatim:** "yes and yes". Ruled: the GO-2 dev session applies migration 340 first, then the recompute, after both are rehearsed together on the test stack; the size ruling is two parts, bound 110,000, stop at 200,000.
- **Spec 132 core.11 (132:166):** "`emits[]` equals what the captures emit and stays flat; dynamic-keyed telemetry rides a check row's `detail`, capped by a variable."
- **Spec 132 core.3 (132:134):** "every declared emit present on every run and an empty cursor reading 0 (CHAT-90)".
- **Spec 124a R-EP (124a:853):** "Telemetry whose keys are not known at declaration … is not an emit. It travels as the `detail` of the declared check row it explains …, capped by a step-owned `<slug>_max_detail_keys` logic variable …, with a `<key>_truncated` flag read from the slice … The emit, if any, is a flat count".
- **Spec 124a R-JP (124a:1004):** "CMS-D3 (records counters read the upsert target)".
- **Spec 124a (124a:992):** "no change adds a tool, field or rule its card or ruling did not name".
- **Spec 132 x-captures.1 (132:356); Spec 132 core.14 (132:178):** "Declared equals witnessed".
- **Spec 08 §11.3 (08:499-501):** "Every lock is proven in BOTH directions … Red must land at the DESIGNED assertion".
- **Arm L:** the mcbylaws/literal-allow.json $comment reads "SHRINK-ONLY baseline (R-LA): a listed file may keep the literals counted at the base, never add one … Edited by MB-67's lane only" and "New files still get no baseline". literal_scope covers the compute module, maxbld/**/*.js and maxbld/**/*.json (mcbylaws/protected-paths.json:80-94). scripts/seeds/bylaw/building-types.json is not in literal_scope (it is listed as protected, :34); it is the data home the baseline note names for literals moved out of code (mcbylaws/literal-allow.json $comment, INC-6 C2a), as units_floor_census and renovation.words already are. The gate runs at pre-commit (.husky/pre-commit:19).
- **Spec 137 §7.1, §7.3 ("no tool gets round the intention of a rule"), rule 9 ("Every DB job is rehearsed on the local test stack first"); RR-0709:** dev only on his own typed GO.
- **rule-lists.json row golden-and-witness-captures:** captures stay in the review range.

## 2. Design

**2.1 Declaration placement.** A `scenario_census` key in scripts/seeds/bylaw/building-types.json, beside `units_floor_census` (:107).
- Why not the step descriptor:
- Its schema closes the top level (scripts/steps/_schema/step.schema.json:150, `"additionalProperties": false`, 20 named required keys). Every block a list could ride is closed too: counters, config, limitations.
- Holding the declaration there would need a new schema field, which no card or ruling names (124a:992).
- Names and words read from building-types.json follow the renovation.words form (renovation.js:3-4); the compute module and catalogue.js add no quoted string (the literal rule below), so nothing goes round the rule's intention (§7.3).
- Why not a new file under maxbld/: arm L refuses it.
- Costs:
- Layer 2's table_version moves (generate-bylaw-layer2-input.mjs:12-14), so the version-only group is regenerated. Four folded cards did the same: 04fd3c6e1, 2230db3cb, 7cdc9f5e9, 7441fe00f.
- The buildingTypes sha pin is re-pinned (layer3-catalogue.logic.test.ts:70).
- CURRENT_BUILDING_TYPES_SHA (settings-sha.ts:25) is computed from the JSON when the module loads: its value moves, settings-sha.ts is not edited (no Files entry, no writer). Its test readers compute it at run time, so no other pin moves (grep; the readers of building-types.json were checked: all address keys by name, no schema or key-list pin exists, and the one sha pin is layer3-catalogue.logic.test.ts:70).
- The "building types changed" notice (project.ts:305, :318) has been due since 04fd3c6e1 and ends at GO-2.
- Form: `scenario_census: { $comment, permission_row: "permitted", counters: [scenarios_computed, scenarios_permitted, scenarios_not_permitted, scenarios_not_buildable, scenarios_not_evaluated], tallies: [ {name: "not_permitted_by_clause", truncated: "not_permitted_by_clause_truncated"}, {name: "not_evaluated_by_reason", truncated: "not_evaluated_by_reason_truncated"} ], check_id: "scenario_census", cap_setting: "compute_maxbld_scenarios_max_detail_keys", outcome_words: { not_permitted, not_buildable }, types: [ {type, permission_of, principal_row} × 6 ] }`.
- The three principal types: permission_of is the type itself; principal_row is gfa_max_m2.
- The three garden-suite types: permission_of is their `addon_of`; principal_row is addon_main_gfa_m2.
- catalogue.js gains `scenarioCensusViolations(census, catalogue, buildingTypes)`. It returns ONE object of named arrays, one per defect kind (an absent declaration, a missing type, a building-types row outside renovation.ids that has no entry in types, an unknown row, a duplicate, an undeclared name), all empty when valid, and builds no message text. It requires that every type exists, every row is a catalogue row of that type or its permission_of, there are no duplicates, every row of building-types.json that is not in renovation.ids appears exactly once in types, and the check id and cap setting are declared by the descriptor (S2). A function censusDeclaration() in the compute module reads lookups.seeds.buildingTypes when given, else the static BUILDING_TYPES (:37), memoises the result per source object (a WeakMap keyed by the object read, so a copy with the declaration removed is checked on its own and never answered from an earlier result), and throws one Error carrying the JSON of the object when any array is non-empty. materializeParcels calls it first, so the batch path, the empty page (:653) and the web report compute (report-compute.ts:123) all fail closed on an absent or defective declaration, as lookupsFor already does for a missing config or zone list (:597); S1 holds the committed file valid, so the throw is not reachable in a shipped tree.
- **Literal rule for C:** the compute module and catalogue.js add NO arm-L literal.
- Violations are the object of arrays above, never strings; the one message sits inside a new Error( argument, which literal-scan.mjs isSyntacticPosition exempts. The truncated-flag key is the declared truncated name of its tally, never a name plus a suffix literal. No number other than 0, 1, 2 is typed: the cap is read from ctx.config, which the runner has already bounds-checked (config.js:103, :299).
- 'not_buildable' (2 of 2) and 'not_permitted' (1 of 1) are at baseline in the compute module, so they come from outcome_words.
- The five counter names, the two tally names, the check id and the setting name have no baseline. They come from the declaration and drive the census initialiser, the copy and sum lists, the audit_counts shadow guard (auditViolations, catalogue.js:212, takes the declared names as a third argument from s.buildingTypes; CORE_COUNTS, :15, keeps its ten keys and is never mutated), `ctx.report(<check_id>)` and the `ctx.config[<cap_setting>]` read.
- The check function is an identifier key in CHECKS (:691). Object keys are identifiers.
- 'permitted', 'not_evaluated' and 'missing_input:absent_target' are status_words.
- Before C: `node scripts/analysis/mcbylaws/literal-scan.mjs --scan` on the drafted compute module and catalogue.js, and on building-types.json (outside literal_scope, so it prints nothing: that run is the proof of the placement). Any FAIL:L is STOP. literal-allow.json is never edited.

**2.2 The outcome of one scenario** (one lot, one declared type t). P is the permission row of t.permission_of; H is t's principal_row.
- computed: t emitted at least one row for the lot.
- permitted: P.status is `permitted`.
- not_permitted: P.status is `not_permitted`. The tally key is P.reason, which is the clause, or `lot_gate:<gate>`.
- not_evaluated, in three ways:
- P.status is `not_evaluated` (key P.reason);
- P is permitted and H.status is `not_evaluated` (key H.reason);
- P is absent (a P-level case), or P is permitted and H is absent (an H-level case): key `missing_input:absent_target`, the word rows.js:161, :189 uses. This never throws.
- A P.status outside permitted, not_permitted and not_evaluated (the closed scenario_status of vocab.json:465 holds no other, and not_applicable is a field status, not a scenario status) is counted as not_evaluated at P level, key P.reason when it has one, else the status word itself, so no scenario escapes the partition and no literal is added (S12 plants one).
- not_buildable: P is permitted and H.status is `not_buildable`. It counts once per scenario.
- Status only is read. task-508's floor makes detached_houseplex and detached_houseplex_garden_suite read not_buildable 800.50(181) below 2 units. house_with_secondary_suite is excluded by the guard bt_units > houseplex_min_units (its 2 units are not above the minimum of 2). A unit_count that is not evaluated keeps the headline, so it is not counted (78:1236 items 1-4).
- Identities, held by tests:
- computed = permitted + Σnot_permitted + P_ne, where P_ne is the scenarios whose P is not_evaluated, absent or outside the three words;
- permitted ≥ not_buildable + H_ne, where H_ne is the permitted scenarios whose H is not_evaluated or absent; and not_evaluated = P_ne + H_ne. P_ne and H_ne are not emitted and not added to the detail (nothing the card did not name, 124a:992): S12 and S13 hold them as the test's own oracle over the planted rows, and the capture's c3 reads them by SQL from parcel_maxbld_scenarios.
- `collapsed_into` (vocab.json:465) is emitted by no code and is not counted.
- **Gated lots (grounder Q3):** they are counted by the stored row under not_permitted, key `lot_gate:<gate>`. The status_map of catalogue row "permitted" reads `not_permitted:lot_gate:{gate}` (layer3-catalogue.json:231), and R-JP CMS-D3 applies.
- **Renovation (Q4):** left out. Those types are produced only with an existing-house input (78:742-746).

**2.3 Fit: the census pass and the runner (fits).**
- One more pass over the lot's own `out` in oneParcel's census, beside units_floor_refusals (compute :316-343, :396, :436-437).
- materializeParcels sums the counts (:446-457).
- The runner sums numbers and adds objects per key across batches (step/index.js:3363). No runner change.

**2.4 Step standard: the breakdowns.**
- Each breakdown is its existing flat count (the emits scenarios_not_permitted and scenarios_not_evaluated; five emits in all, no new one) plus a capped tally in the detail of one INFO check row, `scenario_census`.
- The observation it reports carries value = scenarios_computed and the detail below. The runner stores the detail object as the row's value (verdict.js:306-308; R-EP, 124a:853: the detail is the row value), so the stored row holds the five counts once, in the detail. The admin table draws a row value as text (FreshnessTimeline.tsx:1316) and no admin UI change is in scope: the breakdowns are read from the stored audit row by the capture's c3 report, the GO-2 report and the audit. Spec 132 core.11 and R-EP ask for the detail form, which this is.
- Its detail is {the five counts, not_permitted_by_clause, not_permitted_by_clause_truncated, not_evaluated_by_reason, not_evaluated_by_reason_truncated}.
- The tallies use the `cappedTally` form of classify-coa-trades.js:282-283, :297: count desc, then key.
- Cap: `compute_maxbld_scenarios_max_detail_keys`, default 50 (as load_ravines_max_detail_keys and assert_lifecycle_phase_distribution_max_detail_keys), bounds [1, 200] (inside their 1 to 1000 and 1 to 500), with migration 340. 340 is free: migrations/ ends at 339 and the ids ledger has no mig-340.
- The name has the step prefix, so closed-bounds.mjs:173 needs no grandfather entry.
- Tallies never reach records_meta.
- The cap is applied once, in the check function, to the run-total tally the runner summed across batches (addMatched, step/index.js:3364: numbers add per key, an inner non-number throws); materializeParcels never caps. S16 adds a two-batch case in which a key below the cap in its own batch is in the global top N.
- The keys carry exception numbers and permission clause-list text (exception_not_authored:<clause>), so their number grows with the population: on dev truncated is expected to read true, the five counts stay exact, and truncation is the R-EP form (a display bound with a flag, 124a:853), not a failure.
- Migration 340 is in the form of 339: one INSERT ... ON CONFLICT (variable_key) DO NOTHING, variable_value_json NULL, a comment-only -- DOWN block holding the commented DELETE of the key (the 339 form: the hook requires the block and migrate.js executes every uncommented line), no table CHECK (the bounds live in the seed and the descriptor, min 1, max 200, on_invalid fail; the runner refuses a null or out-of-range value, config.js:103, :299). The seed row carries admin group Source Ingestion like the siblings load_ravines_max_detail_keys and compute_maxbld_scenarios_batch_size: a tunable, so not hidden internal like the pinned houseplex_min_units.

**2.5 Plumbing.**
- The descriptor gains:
- five emits {type: number, consumers: []};
- one check {id: scenario_census, severity INFO, blocking false, when post, in the rows_written form};
- one config.logic_variables entry.
- building-types.json is already in fingerprint_inputs.
- An empty page gives the five at 0 and the tallies as {} (core.3). The five names exist only in the scenario_census declaration, so the empty-page return (:653) and the batch path read them through the same censusDeclaration(), and the descriptor emits hold the same five keys in the same order (S2). An absent or defective declaration makes both paths throw: fail closed, never invented zeros (the units_floor_census silent zero is an optional extra count whose key is typed in code; here the keys are data).
- compute() copies the five flat emits (:715).

**2.6 Lines, not built.**
- **(Q6)** The other P5.11 counters (roof_form_*, suite_option_*, existing_low_confidence_count, row_trust_*, coa_not_evaluated), the eight catalogue `audit_counts`, and the P5.11 not_evaluated_share WARN check.
- **(Q3) The by-law lane line:** a gated lot's stored permission row reads `not_permitted:lot_gate:<gate>` (layer3-catalogue.json:231). The 124a CHAT-140 note (124a:1004) and Spec 78 §6.6 rule 5 say `not_evaluated:<gate reason>`. The counter follows the stored row. The line goes on task-264 (L.13, gated-lot and not-evaluated reason display), placed by the orchestrator at O1 (RR-0694, Spec 137 §7.1): a line on an existing card, not a question and not a new card (RR-0693); the stored-row reading is the grounder ruling (GROUNDER-open-points.md Q3), not an operator ruling. The by-clause breakdown therefore holds clause keys and lot_gate:<gate> keys; P5.11 names it by clause and the gate keys are those lots' own stored reasons.

## 3. Dev order (RR-0845, RR-0709)
- The card folds with 340 written and NOT applied on dev.
- Until GO-2, nothing runs against dev from a tree holding commit C (a lane tree, the board after the fold, or any checkout of them): no dev step run, no web server or dev-pointed app serving the report page, tracked lots or a report miss, no cloud pre-dispatch or chain dispatch, no manual chain-sources or compute_maxbld_scenarios run, and no apply-logic-variables run in place of the GO-2 340 step. Nothing is pushed before GO-2 (the push waits on task-503's fold, which waits on the dev read after GO-2, RR-0786), so no dev-serving tree holds this card until then, and the window is compliant under RR-0845 as ruled. These places refuse a database with no 340 row:
- the step config read (scripts/lib/step/config.js:257-267);
- the web report compute (src/lib/parcels/report-compute.ts:109, resolveConfig);
- the cloud pre-dispatch seed_rows_present check (scripts/analysis/cloud-pre-dispatch.mjs:43-45).
- the report page and tracked lots, through readCurrentSettingsSha (src/lib/report-projection/settings-sha.ts:58-64 runs resolveConfig over this descriptor; report-page.ts:63 and tracked.ts:202 call it and fail closed);
- the runner, which reads the same config (scripts/lib/step/index.js);
- go stale, not refuse: every stored dev report record stamps stale against CURRENT_BUILDING_TYPES_SHA and the settings sha until the GO-2 recompute, and the building-types-changed notice stays on (§2.1);
- scheduled and manual runs: .github/workflows/chain-sources.yml has an active weekly schedule (:12-14) and workflow_dispatch, and apply-migrations.yml is workflow_dispatch only; a run from main after this card is pushed would be refused by the same config read until 340 is on dev, so nothing is pushed before GO-2. UNVERIFIED: the launchd board jobs (read by the integration seat to touch no dev database), and the db-tests, lighthouse and mutation workflow triggers.
- The GO-2 job folder (task-496, widened) applies 340 first and then runs the one recompute. Both are rehearsed together on the test stack as one job. The dev run happens only on the operator's own typed GO while he is present.
- The capture job MB119-RECAP applies 339 if c1 finds it absent, and 340, on the test stack only.

## 4. Capture owed (RR-0786 e)
- Fingerprinted files touched, 2 of 4: the compute module (YES) and the descriptor (YES). The step file and notes file: NO.
- Gate: witness.mjs:1030-1032 FAIL:STALE against computeSourceFingerprint (capture script :341-356; step-validate.mjs:6196-6203), a hard stop at step-validate.mjs:6427.
- Changed but not hashed: catalogue.js and building-types.json.
- **Job MB119-RECAP.** A tracking card in the task-511 form, with a start-time ruling. Test stack only. Steps:
- precheck;
- pin C's staged patch;
- idempotency lens seat;
- c1: checks, snapshot, and read 339 and 340;
- c2: `migrate --only` 339 if absent, and 340; then the whole-cohort capture, two runs; then VACUUM FULL parcel_maxbld_scenarios (as MB118-RECAP c2, job.log:532-538; the storage figure below is the post-vacuum total);
- c3: checks and storage;
- c4: release;
- then undo 340, and 339 only if this job applied it (the RR-0779 item 3 form).
- It writes the golden post, the witness trace, explained-diffs.json and recapture.json. Explained-diffs names task-130's +4 rows, the five keys, the check row and the building-types stamp move. `_catalog.json` stays out (RR-0779 item 4).
- c3 expects:
- run 1 records 1921|7684|797215 in the job log's own form run:POP|new|updated (new = 1,921 × 4; updated = 1,921 × 415, every old row, because building_types_sha is in content_sha, compute :166);
- run 2 records 1921|0|0;
- 804,899 rows (1,921 × 419);
- the five counters, the identities (P_ne and H_ne by SQL over parcel_maxbld_scenarios: the golden carries only records_meta and audit rows, no lots), and the check row with both truncated flags. The expected figures are derived at c1 from the stored table and written into the job card before c2; not_permitted_by_clause is expected to hold only the lot_gate keys of the few gated lots, both flags false.
- **Hours: about 2.5 (GUESS; the measured basis follows).** MB118-RECAP ran c1 to the c3 PASS from 18:00:23 to 20:04:18 at 415 rows per lot. The suite lock is held and lane stations hold.
- **Storage:** about 1,758 MiB projected (measured 1,747.70 at 415 rows per lot after VACUUM FULL, as Layer 3 + population + Layer 2; the 3.49 MiB street index is not in that total, MB118-RECAP job.log:1030), about 108 MiB over. RR-0843 "yes": report and pass, for this job.

## 5. Data source and when it holds a value (trap 8)
- The counters read only the run's own emitted rows. The cap reads ctx.config, which is the logic_variables DB row.
- Test stack: during MB119-RECAP (340 applied at c2 and undone after c4, 339 undone too only if this job applied it). After that undo the test stack holds no 340 row and refuses a step run from this tree until the GO-2 rehearsal (task-496) applies 340 again. Dev: after GO-2 applies 340 and recomputes.
- The houseplex arm holds while formula:unit_count:increment_3 is on.

## 6. Tests first, red then green
New src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts (SPEC LINK Spec 78 §P5.11, §6.6 rules 1 and 8; Spec 132 core.3, core.11). Inputs are planted in the increment5-narrow-lot form and in the increment3-units-branches form of cases (e) to (k).

Cases:
- **S1 data.** The six ids (detached_house, detached_houseplex, house_with_secondary_suite and their three garden-suite types), five counters, two tallies with their truncated names, the check id, the cap setting and two outcome words. The names are asserted as literals in the test file (outside literal_scope) against Spec 78:1298-1299 and vocab.json:465, not read back from the declaration. A bad declaration is refused by scenarioCensusViolations: one red plant for each array (absent declaration, missing type, a building-types row outside renovation.ids with no entry, unknown row, duplicate), and the committed file passes.
- **S2 declaration.** The descriptor emits hold the five keys as `number`. The scenario_census check is INFO and in CHECKS. CORE_COUNTS still holds its ten keys; the shadow guard refuses an audit_counts key equal to each of the seven declared names (five counters, two tallies) and still refuses the ten, and the descriptor emits equal the declared counters in order.
- **S3 houseplex below 2.** A 1-unit detached_houseplex, permitted: not_buildable 1, permitted 1, computed 1. The same lot's detached_house and house_with_secondary_suite give 0.
- **S4 narrow lot.** detached_house not_buildable 1, whatever clause it cites.
- **S5 buildable 12 m lot:** 0, asserted with the key present (toBe(0)) in the same run as S3's 1-unit houseplex, which gives 1.
- **S6 not permitted.** P `not_permitted:10.20.20.40(1)` gives not_permitted 1 and tally {"10.20.20.40(1)":1}. H not_buildable is then not counted.
- **S7 P-level not_evaluated:** no_candidate gives tally {no_candidate:1}.
- **S8 H-level:** missing_input:lot_area_m2 gives that key.
- **S9 once.** Two not_buildable rows count 1.
- **S10 garden suite.** addon_main_gfa_m2 not_buildable counts 1, including detached_houseplex_garden_suite below 2.
- **S11 absent P:** missing_input:absent_target.
- **S12 identities** over a mixed set that holds a P not_evaluated, an absent P, a P outside the three words (not_applicable) and a permitted P with an absent H, against the test's own oracle for P_ne and H_ne.
- **S13 sum.** Two lots through materializeParcels sum the counts and the tallies per key.
- **S14 empty page.** Through the real empty-page path (compute :653) and compute()'s records_meta: the five at 0 and the tallies as {}; the scenario_census check, run on matched at 0, reports value 0 and both truncated flags false.
- **S15 flat.** compute() records_meta holds exactly the flat emitted keys and no object.
- **S16 cap.** The observation value = computed and detail.scenarios_computed = computed (the stored row value is the detail object, §2.4). With cap 1, a 2-key tally shows 1 and truncated true. The sort order is pinned. The cap is applied once to the run-total tally (a two-batch case where the global winner is below the cap in its own batch). materializeRows still returns a lot's rows when the cap setting is absent from ctx.config, because the cap is read only in the check.
- **S17 switches, the reverse direction.** formula:unit_count:increment_3 off makes S3 give 0. With the scenario_census declaration removed from a copy of building-types.json, censusDeclaration() throws (Spec 132 core.3: the five names exist only in the declaration, so zeros would be invented), on a page and on the empty page; red at B because nothing throws today.
- **S18 gated lot.** Stored `not_permitted:lot_gate:<gate>` gives not_permitted 1 with key lot_gate:<gate>.

New src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts, in the migration-339 test form: one INSERT … ON CONFLICT (variable_key) DO NOTHING; no DELETE, DROP, TRUNCATE or UPDATE; default and bounds as in §2.4. It keeps every check of the 339 test (src/tests/migration-339-houseplex-min-units.infra.test.ts): exactly one INSERT with the four columns and the one key; the value equals the seed default; the description is byte-identical to the seed; variable_value_json NULL; ON CONFLICT (variable_key) DO NOTHING; no UPDATE, ALTER, DROP, DELETE or TRUNCATE (TRUNCATE added to its regex); one BEGIN/COMMIT; a comment-only -- DOWN; the WRITTEN, NOT APPLIED marker; and the seed pin (default 50, min 1, max 200, type number, admin group Source Ingestion, a description that names migration 340), each with an in-memory RED plant (value, description drift, no ON CONFLICT, UPDATE, second INSERT, second key, uncommented DOWN, not one transaction).

New src/tests/property/scenario-census.property.test.ts (fast-check, 00_engineering_standards.md section 12.12): for any mixed set of permission and envelope statuses, computed = permitted + Σnot_permitted + P_ne, permitted ≥ not_buildable + H_ne, not_evaluated = P_ne + H_ne, and the per-key sum over any split into batches equals the sum over the whole.

S13, S15 and S16 take ctx.matched in the shape the runner builds (materializeRows' matched summed per key as addMatched does) and name any hand-built ctx in the test header as an R-EW-LOCKS case (Spec 132 core.10). censusOf's signature and return keys do not change; the new pass is a separate function called from oneParcel.

Red at B:
- Expected failures: the census keys are absent, the emits and check are absent, and the migration file is missing.
- Each red lands at its designed assertion.
- Every case S1 to S18 is red at B at its own designed assertion (S5 and S17 included: the keys are absent, so toBe(0) and the throw both fail); none is green both ways.
- Output saved to docs/reports/lanes/<date>/mcengine507/red.out (exempt).
- Green at C.

Re-pins (C only; trap 1):
- layer3-catalogue.logic.test.ts:70: the buildingTypes sha, with its dated comment.
- control-panel.logic.test.ts EXPECTED_LOGIC_VAR_KEYS (:72; the step block at :286-294): +1 key, with its comment line.

Green by grep (trap 7):
- violations.test.ts:60 (every check id has a dispatch entry);
- suite-unit-cap.logic.test.ts:71;
- option-runs.logic.test.ts:175;
- settings-drift (catalogue settings and the pinned list only);
- r-de-vocabulary (step-prefixed name);
- seed-p5-9-p5-12 (reads 283 and 286 only);
- admin-report-preview-live ST.P1, report-record and customer-report-read (they compute the sha at run time).

Any other red: STOP and re-plan.

## 7. Switch points
- Declaration: built arm declared. An absent declaration is not an off arm: it throws (S17). The off arm of the count's own behaviour is the inherited switch formula:unit_count:increment_3.
- Inherited switches, all on: formula:permitted, formula:unit_count:increment_3, formula:gfa_max_m2 and its revisions, formula:addon_main_gfa_m2, formula:buildable_width_m:increment_5. The count has no switch of its own.
- compute_maxbld_scenarios_max_detail_keys: built at 50, an admin setting. It changes only the detail's length.

## 8. Commits (no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message or trailer; cite-parse.mjs:31 class)
- **O1 (orchestrator):**
- the Files line;
- queue row MB-119;
- claim MB-119, mig-340, a prereg round and loop round 92;
- the two §2.6 lines;
- plan review, then the OPT label (RR-0695);
- the MB119-RECAP card and its start-time ask; the card count: before 0, added 1 (source RR-0786 e, the task-511 form), removed 0, after 1;
- the GO-2 job folder gains 340 (task-496).
- **A:** prereg-MB-119-1.json alone with the task file. It holds S3 to S18's expected counts, derived by hand.
- **B:** the three test files (the step logic test, the migration 340 infra test and the property test, each red at its designed assertion because the census keys and exports are absent) with the task file; red.out saved.
- **J:** MB119-RECAP (§4), on C's pinned staged patch.
- **C:** in order:
1. building-types.json;
2. compute module;
3. catalogue.js;
4. descriptor;
5. migration 340, logic_variables.json, the registry (`npm run logic-vars-docs`), logic-variable-groups.json (node scripts/generate-logic-variable-groups.mjs, §9);
6. the version-only group;
7. the two re-pins;
8. the Spec 78 dated note (definitions §2.2, placement §2.1, the cap, gated lots by the stored row, renovation out, what is not built, and the Spec 133 lc.16 member the run does not compute: semi-detached houseplex has no row in building-types.json, so it has no census entry);
9. panel MB-119;
10. the four capture files from J;
11. loop record round-92, last.
- Before C:
- the literal scan;
- `npm run step:registry -- compute_maxbld_scenarios`;
- `npm run sql:lint` on migration 340 (validate-migrations.sh and validate-migration.js run at pre-commit, .husky/pre-commit:51);
- `node scripts/analysis/report-fields.mjs --write`, then its --check (the inventory pins the sha of logic_variables.json);
- every R-DJ `--check`;
- step-validate --staged;
- gate --ci.
Any output that moves and is not on the Files line: STOP. #44 must PASS.
- Subject: `feat(78_optimal_lot_configuration): MB-119 the five scenario counters and the census check row (task-507)`. The DB-job paragraph is in the body.
- **After C:** the lane writes the 5 to 10 item PASS/FAIL self-checklist from Spec 78 §6.6 and P5.11 against the diff (00_engineering_standards.md:288), then runs the station suite (RR-0751). Output review is the form the launch brief and the close check set for a build task (Spec 08 §7 rule 4, note 2026-11-24, task-460): the code-review lens on the diff (rule-lists.mjs lensSet), the commit hook's checks, and one separate read-only grounder that validates the diff against this plan and acceptance lines #1 to #3 and rules every finding (the §5.3 round-2 adjudication), with one TRIAGE.md outcome line for each CONFIRMED or CONFLICT finding and the round line in the Final Summary. The diff is cut by the tool at file boundaries into two parts of at most 110,000 characters of diff each (Spec 137 §7.1 counts a part in characters of diff; RR-0845), run with `--ruling RR-0845` and `--max-chars` set to 110,000 plus the measured overhead of the lens template, the context sections and the path list (estimated at about 30,000 and measured by lens-input before the run, never above the 200,000 ceiling), because the review tool counts the whole prompt (scripts/deepseek-review.js:62); close BUILT; fold.

## 9. Generated outputs (trap 2)
| output | writer |
|---|---|
| logic-variables-registry.md | npm run logic-vars-docs |
| maxbld-report-field-inventory.json and .md (they pin the sha of scripts/seeds/logic_variables.json, docs/reference/maxbld-report-field-inventory.json:186-189) | node scripts/analysis/report-fields.mjs --write |
| logic-variable-groups.json | node scripts/generate-logic-variable-groups.mjs (GROUP_ORDER label Source Ingestion, :536: append compute_maxbld_scenarios_max_detail_keys after compute_maxbld_scenarios_batch_size, :675; the generator throws on a seed key with admin.group missing from GROUP_ORDER, :1404) |
| bylaw-layer2-input.json, maxbld-amendment-index.json | node scripts/generate-bylaw-layer2-input.mjs --write |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | hand re-bind, one line each, to the table_version that `node scripts/generate-bylaw-layer2-input.mjs --write` writes (7cdc9f5e9 and 04fd3c6e1 each moved exactly these five files; no generator writes these three) |
| golden post, witness trace | capture script in job J |
| explained-diffs.json, recapture.json | the orchestrator, from J |
| round-92 | loop-gate.mjs, written once, last |

- Expected NOT to move, run with --check: report-v2.decl.json (seed-report-v2.mjs does not read building-types.json or logic_variables.json), catalogue-fields.json, Spec 133, the Spec 131 and 69a status lines, the report-page fixtures, web_landing.sample.json and customer-report-compute's CORE_ROWS (419: no catalogue row is added). Moved anyway: STOP. Task-503 moves report-v2.decl.json and the report fixtures: this check runs on the fold-rebased base.

## 10. Size (Spec 137 §7.1; RR-0845: two parts, bound 110,000, stop 200,000; captures are not exempt; loop records and lane folders are exempt)
| part | chars | basis |
|---|---|---|
| compute module | ~7,000 | guess |
| building-types key + catalogue.js | ~4,000 | guess |
| descriptor | ~3,000 | guess |
| version-only group | ~4,200 | measured at 7cdc9f5e9: 4,156 |
| two re-pins | ~1,600 | measured: control-panel 743; sha line guess |
| migration 340 + infra test | ~9,100 | measured 339: 2,869 + 6,202 |
| seed, registry, groups | ~11,800 | measured at 7cdc9f5e9: 1,993 + 8,541; groups guess |
| new test file | ~16,000 | guess |
| Spec 78 note | ~9,500 | measured at 7cdc9f5e9: 9,449 |
| prereg + panel | ~14,200 | measured: MB-118 11,021 + 3,197 |
| groups generator, field inventory (.json and .md), property test | ~8,000 | guess |
| code, tests and records | ~88,400; ~101,700 at +15% | calibration task-495, the rows above recomputed |
| captures | ~99,200 | measured at 7cdc9f5e9: golden 39,997, trace 26,564, explained-diffs 31,041, recapture 1,627 |

- **Part 1:** every code, test, seed, generated and record file plus recapture.json, about 103,300 with the margin (about 90,000 without it).
- **Part 2:** golden post, witness trace and explained-diffs.json, about 97,600 as measured at 7cdc9f5e9, plus the five emits and one audit row in the golden and the trace (about 1,500) and the growth of explained-diffs.json (its diff is about twice its size; unknown until J): about 99,100 to 110,000.
- Part 1 is projected under 110,000 characters of diff; Part 2 is projected up to that bound (about 99,100 to 110,000), so Part 2 may reach it and explained-diffs.json, whose growth is unknown until J, decides. The total is about 202,400 to 213,300 with the margin on Part 1 and about 189,100 to 200,000 without it, so the 200,000 stop can be reached: it is decided by measurement. Not counted (check-lane-close.mjs:190-191, rule-lists.json exempt list): the card's own task file, docs/reports/loop-records/**, the lane folder and the reviews folder; the captures and the Spec 78 note are counted.
- Stop if the measured range passes 200,000 or either part passes 110,000 at file boundaries. The range is measured after C with `node scripts/hooks/check-lane-close.mjs --review-diff task-507 | wc -c`; a stop is re-planned at file boundaries before any review, and a third part or a second size ruling is the operator's (RR-0688, once per card, used by RR-0845).

## 11. Risks and UNVERIFIED
- Storage over the line (ruled, RR-0843).
- The run gate may skip run 1.
- UNVERIFIED:
- (settled, no longer open: the admin table draws a check row's detail object as text, §2.4);
- the cap default against real key counts;
- (settled: the groups generator is scripts/generate-logic-variable-groups.mjs, §9);
- (settled: the table_version re-bind of expected-172, expected-4d and the storage gate is a hand edit, §9);
- the measured size of the review diff (it does not exist before C; measured after C by check-lane-close.mjs --review-diff task-507; the tool cuts a diff at file boundaries by itself, rule-lists.mjs lens-input);
- any content_sha pin beyond the grep;
- the test stack's 339 and 340 state (read at c1).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §6 re-pins: the two pins (buildingTypes sha, control-panel list) move at C only; rows per lot 419 carried from task-130; no count is moved by two commits.
2: applies, §9 table and the Files line: registry, groups file and its generator, field inventory, version-only group, capture files and loop record, each with its writer; the --check list is named.
3: applies, §8: MB-119 only; the token classes are barred from every message and trailer.
4: applies, §0: head 0eac3211a; Spec 137 and rule-lists.json (task-516) cited by section or row id only; no task-503 file touched (two of them are only run with --check, §9).
5: not applicable, the card adds no page-table key, response field, page golden or landing-sample value anywhere.
6: not applicable, the new files are a step logic test, a property test, a migration and its infra test, none under a chk3 client component glob.
7: applies, §6 green-by-grep list and the two re-pins; any other red is STOP.
8: applies, §5: the run's own emitted rows plus the cap from the logic_variables row; test stack after J, dev after GO-2 applies 340.
9: applies, §4 and §9: explained-diffs and recapture authored by the orchestrator from J; golden and trace by the capture script; _catalog.json left out (RR-0779 item 4).
10: applies, the Files line is only in the Description; this plan refers to it.
11: applies, §8 C step 11: loop record round-92 written once, last.
12: not applicable, no UI code changes at any width; the admin row is drawn by the existing audit table.
13: not applicable, the card adds no no-value, placeholder or user-facing copy on any surface.
14: applies, §2.6 and the DESC not-in-scope list: task-130 §10 "The count: task-507", task-508 note (7), Q6's unbuilt counters and the Q3 by-law line are carried.

Superseded plan review round 1: 57 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-507/GROUNDER-PLAN.md; triage docs/reports/reviews/task-507/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-agents-s5-1to3#1 MED folded so no scenario escap
Superseded round 1 plan-compliance-agents-s5-1to3#3 MED folded every row of buildin
Superseded round 1 plan-compliance-agents-s7-s11#2 MED folded one separate read-on
Superseded round 1 plan-compliance-bylaw-133-p2#1 MED folded so no scenario escap
Superseded round 1 plan-compliance-bylaw-133-p2#3 MED folded The six ids (detache
Superseded round 1 plan-compliance-bylaw-133-p3#2 MED folded every row of buildin
Superseded round 1 plan-compliance-bylaw-133-p3#3 MED folded so no scenario escap
Superseded round 1 plan-compliance-inc-1#2 MED folded After that undo the
Superseded round 1 plan-compliance-inc-1#3 MED folded so no scenario escap
Superseded round 1 plan-compliance-inc-1#6 MED folded node scripts/generat
Superseded round 1 plan-compliance-ms-1#2 MED folded Every case S1 to S18
Superseded round 1 plan-engineering-eng-all#3 MED folded scenario-census.prop
Superseded round 1 plan-error-paths#1 MED folded so no scenario escap
Superseded round 1 plan-error-paths#4 MED folded so zeros would be in
Superseded round 1 integration#1 HIGH folded maxbld-report-field-
Superseded round 1 integration#2 HIGH folded scripts/generate-log
Superseded round 1 integration#3 HIGH folded through readCurrentS
Superseded round 1 integration#4 MED folded Its stored value is
Superseded round 1 reality-check#1 MED folded measured at 7cdc9f5e
Superseded round 1 reality-check#3 MED folded where P_ne is the sc
Superseded round 1 reality-check#4 MED folded run 1 records 1921|7
Superseded round 1 reality-check#7 MED folded because the review t
Superseded round 1 regression#1 HIGH folded fail closed, never i
Superseded round 1 regression#2 HIGH folded The truncated-flag k
Superseded round 1 regression#3 MED folded takes the declared n
Superseded round 1 regression#4 MED folded so the batch path, t
Superseded round 1 regression#5 MED folded The names are assert
Superseded round 1 regression#6 MED folded It keeps every check
Superseded round 1 regression#7 MED folded asserted with the ke

Plan review round 1: 40 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-507/GROUNDER-PLAN.md; triage docs/reports/reviews/task-507/TRIAGE-PLAN.md
plan-compliance-bylaw-133-p3#4 MED folded the three test files
plan-compliance-ms-1#2 MED folded the three test files
plan-compliance-plan-protocol#2 MED folded the three test files
plan-error-paths#3 MED folded memoises the result
integration#1 HIGH folded maxbld-report-field-
integration#2 HIGH folded scripts/generate-log
integration#3 HIGH folded through readCurrentS
integration#4 MED folded Its stored value is
reality-check#1 MED folded measured at 7cdc9f5e
reality-check#3 MED folded where P_ne is the sc
reality-check#4 MED folded run 1 records 1921|7
reality-check#7 MED folded because the review t
regression#1 HIGH folded fail closed, never i
regression#2 HIGH folded The truncated-flag k
regression#3 MED folded takes the declared n
regression#4 MED folded so the batch path, t
regression#5 MED folded The names are assert
regression#6 MED folded It keeps every check
regression#7 MED folded asserted with the ke
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-507 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

2026-12-04 RR-0786 a (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator rules that this card builds all five Spec 78 P5.11 scenario counters (scenarios_computed, scenarios_permitted, scenarios_not_permitted by clause, scenarios_not_buildable, scenarios_not_evaluated by reason), so one overnight capture covers them. The two breakdown counters (by clause, by reason) are DESIGNED in the plan first; if they do not fit the census pass or the size bound they come back to the operator. Plan v1 (~/Buildo-scratch/lanes-20261204/planners/raw-507-v1.txt) is superseded on scope: plan v2 owed, then plan review. The capture is a second overnight test-stack run with its own tracking card and start-time ruling; it also records task-130's 4 rows per lot.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-507 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 Operator ruling RR-0843, verbatim: "d and yes" (asked: (d) the five counters as flat totals now with no migration and no new setting, the by-clause and by-reason breakdowns later; and whether this card's test-stack capture job may report storage over the 1,650 MiB line and still pass). Ruled (d) and yes. The grounding of the other open points (placement in building-types.json, gated lots by the stored row, renovation types left out, design fit as a supporting function, the other counters as a line) is at ~/Buildo-scratch/lanes-20261206/mcengine507/GROUNDER-open-points.md. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0843.

2026-12-06 Operator ruling RR-0844, verbatim: "a" (asked: the full design now, the five counters and the two breakdowns with the setting and migration 340; put to him with two needs: migration 340 applied as the first step of the GO-2 dev session before the recompute, both rehearsed together on the test stack; and a size ruling of two parts, bound 110,000, stop at 200,000). This replaces the (d) half of RR-0843; the storage yes of RR-0843 stands. The Description edits made for (d) earlier today are reversed by the next plan. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0844.

2026-12-06 Operator ruling RR-0845, verbatim: "yes and yes" (asked: 1. the dev recompute GO may apply migration 340 first, then the recompute, after both are rehearsed together on the test stack; 2. a size ruling for this card: two parts, bound 110,000, stop at 200,000). Ruled yes to both. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0845.

2026-12-06 (orchestrator record, not a ruling) PLAN-507-v4, a totals-only design under RR-0843, was put on the card and plan-prep review ran on it: context-r1.md, FINDINGS-PLAN.md, 11 in-plan files and their lens outputs, 58 findings, none ruled. No seat ran, no grounder ruled, no triage was made, no round line was posted and nothing was committed. RR-0844 "a" and RR-0845 "yes and yes" then replaced that design with the full design and migration 340 (PLAN-507-v5). The tool refused a second run both ways (rule-lists.mjs:768, :818, :932). A separate grounder ruled (Spec 137 section 7.3; the task-132 note of 2026-12-06 as precedent): those refusals protect a round that was reviewed and ruled, and none exists here, so the unruled v4 outputs were moved untracked to ~/Buildo-scratch/lanes-20261206/mcengine507/abandoned-round-d/ and v5 is reviewed as round 1.

2026-12-06 taken on the board at lane launch (lane mcengine507, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine507, branch wf2/mcengine507), RR-0240

2026-12-06 taken on the board at lane launch (lane mcengine507, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine507, branch wf2/mcengine507), RR-0240

2026-12-06 lane mcengine507, commit A (PLAN-507-v6 section 8): scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json alone with the task file. Round 251: O1 claimed MB-119, mig-340 and loop round 92 but no prereg round; the lane claimed ~/Buildo-scratch/ids/round-251 (the ledger's mkdir claim, highest existing claim 250 + 1) and names it here for the orchestrator. CoA totals copied from prereg-MB-117-2.json (round 250). Expected counts S3 to S18 hand-derived; S4, S5 and S13 use golden lots 6640 (frontage set to 3.8 m and 12 m) and 119522 through materializeRows, measured read-only beforehand by a scratch run of the current tree (lot 119522 is the one golden lot whose headline is not_evaluated unlimited_in_arithmetic on all six types).

2026-12-06 lane mcengine507, step B (PLAN-507-v6 section 8, RR-0225 form): the three new test files (the scenario-census step logic test, the migration 340 infra test, the property test) staged alone with the task file; the pre-commit related run refuses the commit, and that output is docs/reports/lanes/2026-12-06/mcengine507/red.out. The tests land with commit C (the MB-118 form, 7cdc9f5e9).

2026-12-06 lane mcengine507, STOP before commit C (PLAN-507-v6 section 8: 'Any output that moves and is not on the Files line: STOP.'). C items 1-9 are built and staged, not committed (patch ~/Buildo-scratch/lanes-20261206/mcengine507/C-staged.patch). step-validate --staged on that set: #30 EMITS-EQUIV FAIL (the five new emits are not yet in the capture: owed to job J, MB119-RECAP), #44 FAIL:STALE (owed to J, as planned), and #53 VARIABLE-EFFECT FAIL: 'compute_maxbld_scenarios_max_detail_keys: missing badge (takes_effect_at_cutover) - run node scripts/generate-logic-variable-effect.mjs'. That generator writes src/features/admin-controls/generated/logic-variable-effect.json, which is not on the Files line (precedent b1bdee676 and a872c5e94 regenerated it the same way); not run. A second generated move off the Files line: scripts/generate-logic-variable-groups.mjs also rewrote scripts/steps/_schema/programme-items.json (ADMIN-1 evidence count 1097 -> 1106, a drift that predates this card: the seed already held more keys at HEAD); restored to HEAD and the groups --check passes without it. The McBylaws gate on the staged set fails only its loop arm (record_missing: loop record round-92 is item 11, written last). Literal scan PASS; the six R-DJ checks PASS; report-fields --check current; generate-amendment-index --write moved maxbld-amendment-index.json (on the Files line); sql:lint UNVERIFIED (sqlfluff is not installed on this host).

2026-12-06 lane mcengine507, deviation note (Files line widened through the backlog CLI in the lane worktree, Spec 137 practice 1 at 137:154; ruled by a separate grounder, ~/Buildo-scratch/lanes-20261206/mcengine507/GROUNDER-FILES-STOP.txt; precedents task-487, task-480, task-512 e2aa4912e, task-130 a8d2dcaff). Added to the existing Files line: src/features/admin-controls/generated/logic-variable-effect.json. Refusal that caused it (step-validate --staged), verbatim: "#53: VARIABLE-EFFECT (R-EO): 1 admin badge(s) out of date — compute_maxbld_scenarios_max_detail_keys: missing badge (takes_effect_at_cutover) — run node scripts/generate-logic-variable-effect.mjs". plan review finding regression#9 was REJECTED and was wrong on the facts (seat-regression-1.md:35 named this file). Section 9 writer row for it: logic-variable-effect.json | node scripts/generate-logic-variable-effect.mjs. The Plan field is not edited. B lands with C because the pre-commit related run refuses a red commit (task-508 precedent 7cdc9f5e9); red.out is the refused attempt. scripts/steps/_schema/programme-items.json was put back from HEAD: the groups generator moved its ADMIN-1 evidence count 1097 to 1106, a drift that predates this card; it is not this card's file and is not staged.

2026-12-06 lane mcengine507, commit C: capture job J (MB119-RECAP) PASSED on the pinned staged patch a8f09c151cba (test stack only, db_target 127.0.0.1:55322; ~/Buildo-scratch/dbjobs/MB119-RECAP/teststack/PASS.txt: 804,899 rows, 419 a lot, run 1 1921|7684|797215, rerun 1921|0|0, runs 4470 and 4471; census computed 11526, permitted 11502, not_permitted 24, not_buildable 38, not_evaluated 6, P_ne 0, H_ne 6, both truncated flags false; golden 25 150/150; storage 1,762.61 MiB, over the 1,650 MiB line, reported under RR-0843; rows carry the test stack's table stamp 07bc0ba7b615, label-only, tree c5971d8d9cb0). The four capture files copied byte for byte with cp, each sha256 equal to REHEARSAL.pass; docs/reports/witness/_catalog.json stays out (RR-0779 item 4). Loop record round-92 written last (loop-gate run --write, decision revert). The correcting ruling of plan finding regression#9 (grounder Gantry-Rule-S507: regression#9 CONFIRMED LOW) is copied unchanged to docs/reports/lanes/2026-12-06/mcengine507/RULING-regression9.md.

2026-12-06 lane mcengine507: the first commit C attempt was refused by the pre-commit related run (1 failed, 3806 passed; output docs/reports/lanes/2026-12-06/mcengine507/refused-C.out). The S1 outcome-words assertion read the wrong path; red.out shows S1 red at :114 (the declaration absent), so :120 was first reached at green; fixed test-only before commit C (vocab.scenario_status to vocab.layer3.scenario_status, vocab.json:465).

2026-12-06 lane mcengine507: the second commit C attempt was refused by the pre-commit related run (output docs/reports/lanes/2026-12-06/mcengine507/refused-C-2.out): migration-340 infra test :57 "AssertionError: expected [ 'a table altered or rows deleted' ] to deeply equal []". The case-insensitive check at :41 (/ALTER TABLE|DROP |DELETE FROM|TRUNCATE/i) matched the word truncated in the seed description the migration copies; the migration holds no TRUNCATE statement. Fixed test-only: TRUNCATE became \bTRUNCATE\b; the RED plant at :73 (a TRUNCATE statement) still fires.

2026-12-06 lane mcengine507, deviation note (prereg 2; ruled by a separate grounder, ~/Buildo-scratch/lanes-20261206/mcengine507/GROUNDER-PREREG2.txt). The third commit C attempt passed the related run and was then refused by the McBylaws gate cite arm, verbatim: "FAIL:C:not-ruled:core.3" "FAIL:C:not-ruled:core.11" "GATE FAIL" (docs/reports/lanes/2026-12-06/mcengine507/refused-C-3.out). Cause: commit A (a8e422cdb) listed the two Spec 132 handbook clause ids core.3 and core.11 in the prereg rules list, and they are not register rows (cite-arms.mjs:200-201). Remedy: prereg-MB-119-2.json, round 252 (claimed by the orchestrator in ~/Buildo-scratch/ids/round-252), rules M-64, M-246, M-476, R-EP, R-JP, the two clauses named as text in plan_ref, committed alone with this card directly below C; prereg-MB-119-1.json is not edited. Precedents: a76f2aa7c (prereg-MB-117-2) and 78bd0b30c (prereg-MB-118-2). The Files line gains the prereg-2 path. The loop record round-92 is re-written after the prereg-2 commit, its reason naming prereg-MB-119-2 (round 252).

2026-12-06 lane mcengine507: prereg 2 landed as 9304f4228 (round 252, alone with this card; the card file carried the C notes already written in it, being one file). Loop record round-92 re-written after it with the same loop-gate run --write command (decision revert), its reason naming prereg-MB-119-2 (round 252); re-staged with C.

2026-12-07 lane mcengine507, records: correction to the migration-340 test note above: in the migration 340 infra test (src/tests/migration-340-*.infra.test.ts) the check is at line 40 and the TRUNCATE RED plant at line 74 (not :41 and :73). Review diff measured on b10aeffc1 with node scripts/hooks/check-lane-close.mjs --review-diff task-507 (exit 0): total 331,649 characters, over the 200,000 stop; the step's golden explained-diffs.json alone 139,609, over the 110,000 part bound. The output review is not started; the size goes to the operator under the plan's section 10 (RR-0845, RR-0688).

2026-12-07 lane mcengine507: the station suite on b97750f6a failed at the McBylaws gate, verbatim: "FAIL:Q:id-no-row:mig-340:migrations/340_compute_maxbld_scenarios_max_detail_keys.sql" "GATE FAIL" (fail file ~/Buildo-scratch/push-station/fail/b97750f6a396d7ebecc089562c8cb25e448589ae.fail). Cause: no McBylaws queue row named migration 340; the queue row MB-119 was the orchestrator step O1 of the plan, owed at launch and written late on the board, not a lane defect. Remedy: the board commit b046bd1d9 (the queue row) merged into this lane as 7ef25cf0b (Spec 137 section 7.4, RR-0820), without conflict, through the real hooks.

2026-12-07 lane mcengine507, Rule 13 scorecard refresh (D-91, pre-approved, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md:509-512; precedents 354274f68, 5ff4923c5, 3b60c8470, and b1bdee676 for a registry row riding along). The station on 320576a6b failed: src/tests/step-conformance.infra.test.ts, 29 failed (R-R / Rule 13, the generated scorecard block is not stale), each committed block row 1 "migrations count=321" against a fresh 322 (migration 340). Each of the 29 reports was run alone with step-validate.mjs --step=<slug> --fast --write (no --all, no database); every report moved two lines and no other: row 1 (migrations count 321 to 322) and the registry row 53 (VARIABLE-EFFECT 222 to 223 take effect at cutover: this card adds one badge, compute_maxbld_scenarios_max_detail_keys, in logic-variable-effect.json). 17 runs exited 2 after writing (the data-validator step that refuses with no explicit database target, as 354274f68 records); no sidecar file moved. No report hand-edited. Grounder ruling of 2026-12-07 (~/Buildo-scratch/lanes-20261206/mcengine507/GROUNDER-SCORECARD.txt): compliant with both rows moved. The one Files line gains the 29 report paths.

2026-12-07 lane mcengine507, records: the Rule 13 refresh landed as dbb72f266; the review context files context-r12.md and context-r13.md written by the ticket generator are committed in a separate records commit so the worktree is clean for the station.

2026-12-07 Operator ruling RR-0857 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0857), verbatim: "1". Ruled: option 1, the output review of task-507 only in three parts, stop 340,000 characters, bound 140,000 for the part that holds explained-diffs.json alone and 110,000 for the other two. Lane measure on 8eb5115bd (node scripts/hooks/check-lane-close.mjs --review-diff task-507, exit 0): total 386,488 characters, over the 340,000 stop; 59 files; explained-diffs.json 139,609 (under 140,000); the 29 Rule 13 scorecard reports of dbb72f266 add 54,799 (counted by the tool: their paths are on the Files line); the board-merge paths are not counted. Review not started; the size returns to the operator under RR-0857.

2026-12-07 Operator ruling RR-0858 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0858), verbatim: "option 1". Ruled: the output review of task-507 only in four parts, stop 400,000 characters, bound 140,000 for the part that holds explained-diffs.json alone and 110,000 for the other three, the 29 Rule 13 scorecard reports as their own part; amends RR-0857 part count and stop.

2026-12-07 lane mcengine507: re-measured on b96645269 (check-lane-close.mjs --review-diff task-507, exit 0): 386,488 characters, under the RR-0858 stop of 400,000. The review was not started: lens-input packs the diff at file boundaries in diff order under one room per run (--max n; rule-lists.mjs buildLensInputs), so it can neither form the four ruled parts (A code and records, B captures, C explained-diffs.json alone, D the 29 reports) nor hold two bounds. Dry runs into a scratch folder only: at --max 173400 (room 140,000) it makes four chunks of 64,776 / 139,609 / 138,379 / 43,588 characters of diff, the third over the 110,000 bound and mixing captures with code; at the default bound it refuses explained-diffs.json (86,603 fit). Handed back; no tool changed.

2026-12-07 Operator ruling RR-0859 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0859), verbatim: "four parts now yes". Ruled: the output review of task-507 runs in the review tool own four parts at --max 173400 --ruling RR-0859: part 1 64,776 characters of diff (the reference files and the 29 scorecard reports), part 2 139,609 (explained-diffs.json alone), part 3 138,379 (the capture files with the code, migration, seeds and records), part 4 43,588 (the tests and two generated admin files); total 386,488, under the 400,000 stop (RR-0858).

2026-12-07 lane mcengine507: lens-input at --max 173400 with the current context context-r16.md refused (verbatim in the hand-back): explained-diffs.json is 139,609 characters of diff and at most 138,831 fit beside the context at bound 173400; context-r16.md is 1,172 characters longer than context-r15.md used in the dry run. No lens input written; no lens call. Handed back.

2026-12-07 lane mcengine507, output review round 1 inputs (RR-0859; orchestrator decision under RR-0859, MORNING-DECISIONS.md:4561, the smallest --max in steps of 500 from 174,000 at which explained-diffs.json fits): --max 175500 (refused at 174000, 174500 and 175000), --ruling RR-0859, context docs/reports/reviews/task-507/context-r17.md, review diff 386,488 characters (check-lane-close.mjs --review-diff task-507). The tool own four parts, characters of diff: p1 64,776 (34 files: the reference files and the 29 scorecard reports), p2 139,609 (explained-diffs.json alone), p3 138,379 (17 files: the capture files with the code, migration, seeds and records), p4 43,588 (7 files: the tests and two generated admin files); total 386,352 within the file sections. Inputs in docs/reports/lanes/2026-12-06/mcengine507/in-out-code-review-p1..p4.txt.

2026-12-07 lane mcengine507, output review round 1: four code-review lens outputs (out-code-review-p1..p4.txt, each call exit 0) and FINDINGS.md by rule-lists.mjs findings: 17 findings (4 MED, 6 LOW, 6 NIT, 1 with no severity: p1#1, the lens empty BUG header line); untriaged; grounder owed. The task stays RUNNING.

2026-12-07 lane mcengine507, acceptance evidence: #1 the run writes scenarios_not_buildable and the four other P5.11 counters for the six new-build types (scenario-census.logic.test.ts S3, S4, S10, S13; MB119-RECAP census not_buildable 38 of 11526 computed); #2 tests first: red.out (36 of 36 red), then the landed commit C b10aeffc1 (green.out); the planted 1-unit houseplex (S3) and golden 6640 at 3.8 m frontage (S4) count once each, a buildable scenario counts 0 (S5); #3 no user-facing number and no page file changes (no page, app, report declaration or report fixture path in the diff). Station PASS on 8eb5115bd (STATION.pass), records only after it. Output review round 1: grounder Anvil-Rule-O507, 13 CONFIRMED (5 LOW, 8 NIT) all piled, 4 REJECTED, no round 2 (RR-0385).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-507 (MB-119), lane mcengine507. Build commit C b10aeffc1 on prereg 1 a8e422cdb and prereg 2 9304f4228: the five Spec 78 P5.11 scenario counters as flat records_meta emits, the INFO check row scenario_census with the two breakdowns capped by compute_maxbld_scenarios_max_detail_keys (migration 340 written, not applied on dev), the declaration in building-types.json, tests first (red.out, green.out; hooks GATE OK). Capture MB119-RECAP PASS on the test stack. Board merge 7ef25cf0b (queue row MB-119); Rule 13 refresh dbb72f266 (D-91). Station PASS on 8eb5115bd. Output review round 1 in four parts (RR-0859): 13 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-06/mcengine507/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcengine507/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
