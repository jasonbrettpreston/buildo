---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: LATER
assignee: []
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-06T18:16:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
milestone: m-3
dependencies:
  - TASK-508
  - TASK-130
priority: high
type: build
ordinal: 2011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**What it brings, in plain words.** Each Layer 3 run (the step that works out every building option for every lot) will count its options by outcome: how many it worked out, how many the by-law permits, how many it refuses and for which clause, how many are permitted but do not fit on the lot, and how many it could not decide and why. These are the five Spec 78 scenario counters. Spec 78 §P5.11 "`records_meta` counters" lists them: "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)". Spec 78 §6.6 rule 8 adds that a permitted scenario whose principal envelope field is not buildable "is counted (`scenarios_not_buildable`) and never shown". Today the code counts none of the five. The run's counts are only the six fault counts in `censusOf` plus `layer2_cell_unparseable`, and the descriptor emits only rows_emitted, layer2_cell_unparseable and units_floor_refusals (read at board head 89fd0ad7).

**What a person sees.**
- Report pages, the phone app, PDFs and the landing sample: nothing changes. No number, word or page file moves.
- Admin: nothing drawn changes. The step's audit table gains no row (the breakdowns and their check row are deferred, RR-0843 d).
- The five numbers are also written to `pipeline_runs.records_meta`. The admin timeline does not draw them, because it hides plain records_meta keys whenever a step has an audit table (src/components/FreshnessTimeline.tsx:1182-1183). Their readers are the capture job's c3 report, the GO-2 job report and the audit. SUPPORT, source Spec 78 P5.11 (78:1298-1299) and RR-0786 a (grounder Q5).

**Scope.**
- Five flat records_meta counters, one per declared new-build scenario (lot × building type), counted in the run's existing per-lot census pass.
- The two breakdowns (by clause, by reason) are deferred by RR-0843 (d). They will need a setting, its migration, a check row and one more capture of about 2.5 h.
- One data declaration (which permission row and which principal envelope row decide each type), a `scenario_census` key in scripts/seeds/bylaw/building-types.json beside units_floor_census (grounder G1; arm L; the descriptor schema is closed). Its table_version move is regenerated (the version-only group).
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
- The by-clause and by-reason breakdowns (RR-0843 d).

**Dependencies.**
- task-508 is folded (7ee9b9c24); 339 is on dev (GO-1, task-514); the capture applies 339 on the test stack only if c1 finds it absent (config.js:257-267).
- task-130 is folded (78b60a0cc). Its catalogue rows (+4 per lot) are recorded by this card's capture. This card keeps off the report declaration and catalogue-fields files.
- Order (task-143 FINAL ORDER OF OPERATIONS, steps 5, 6 and 8): task-130 folds; then this card and its own overnight capture (a task-511-form tracking card and a start-time ruling); then GO-2, the dev recompute (task-496).

Files: scripts/seeds/bylaw/building-types.json, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js, scripts/compute-maxbld-scenarios.descriptor.json, src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json, docs/reports/panels/MB-119.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-92.json, backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130.md, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts

**Rulings, verbatim (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):**
- RR-0786 (:4122-4126; verbatim :4123): "MaxBLD app icon approved. This is approved as well. does that change tonights plan or the existing cards" (with the five recommendations pasted back: "a: yes, with the two breakdown counters designed in the plan first. If they do not fit, they come back to you. b: yes, unless you want Option 1 and Option 5 rows on dev sooner. Then: one dev run now and one later. c: yes to one dev pass only. The rehearsal stays. d: yes. e: yes, by your ruling naming it."). Recorded reading (:4125): "a: task-507 builds all five Spec 78 P5.11 scenario counters, the two breakdown counters designed in the plan first; if they do not fit they come back to him. … e: … a plan that touches one of the four fingerprinted files of a converted step names its capture job, hours and storage."
- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes"
- RR-0762 (:3969): "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes"
- RR-0763 (:3975): "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures …" (in full at :3975)
- RR-0843 (2026-12-06), operator verbatim: "d and yes". Ruled: the five counters as flat totals now, no migration and no new setting, breakdowns later; this card's capture may report storage over 1,650 MiB and still pass.
- Card notes: RR-0786 dated note 2026-12-04, and the operator's "This is approved as well."
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The run writes scenarios_not_buildable as Spec 78:556 and :1295 name it, for every scenario type
- [ ] #2 Tests first: the houseplex-below-2 lot and a lot narrower than its side setbacks are counted once each; a buildable scenario is not counted
- [ ] #3 No user-facing number and no page file changes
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
PLAN-507-v4. task-507: the five Spec 78 §P5.11 scenario counters as flat totals (RR-0843 d); breakdowns deferred. Supersedes PLAN-507-v3.
Lane mcengine507, engine lane, type build. Domain: Backend/Pipeline. Execution provider: claude. Tag: SUPPORT (source Spec 78 P5.11, 78:1298-1299, and RR-0786 a; grounder Q5).

## 0. Head and state
- Board head 0805861e4. Every cite below was re-read at this head.
- task-508 (7ee9b9c24) and task-130 (78b60a0cc) are folded. Neither changed the compute module or catalogue.js.
- Unfolded lanes:
- task-516 changes Spec 137 and scripts/analysis/rule-lists.json. Both are cited by section or row id only.
- task-503's files are neither touched nor cited.
- Neither lane's Files line meets this card's (trap 4).
- Dev: GO-1 has run, so 338 and 339 are on dev (task-514 note, 2026-12-05 19:28:52). This card adds no migration.
- Test stack: 339 was undone (MB118-RECAP job.log:1091), and the MB118-339 rehearsal restored its c1 state.

## 1. Rules quoted first
- **Spec 78 §P5.11 (78:1298-1299):** "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)".
- **Spec 78 §6.6 rule 8 (78:556):** a permitted scenario whose principal envelope field is `not_buildable:<clauses>` "is **not shown as a scenario**. It is counted (`scenarios_not_buildable`)".
- **Spec 78 §6.6 rule 1:** "`not_permitted`, `not_evaluated` and `not_applicable` are counted, never displayed (M-64)".
- **Spec 78 task-508 note (78:1236) (7):** "The count of hidden scenarios is task-507's".
- **RR-0843 (2026-12-06), verbatim:** "d and yes". Ruled: the five counters as flat totals now, with no migration and no new setting; the breakdowns later. The capture job may report storage over 1,650 MiB and still pass (this one job).
- **Spec 132 core.11 (132:166):** "`emits[]` equals what the captures emit and stays flat; dynamic-keyed telemetry rides a check row's `detail`, capped by a variable."
- **Spec 132 core.3 (132:134):** "every declared emit present on every run and an empty cursor reading 0 (CHAT-90)".
- **Spec 124a R-JP (124a:1004):** "CMS-D3 (records counters read the upsert target)".
- **Spec 124a (124a:992):** "no change adds a tool, field or rule its card or ruling did not name".
- **Spec 132 x-captures.1 (132:356):** "every capture has a `recapture.json` entry".
- **Spec 132 core.14 (132:178):** "Declared equals witnessed".
- **Spec 08 §11.3 (08:499-501):** "Every lock is proven in BOTH directions … Red must land at the DESIGNED assertion".
- **Arm L:** the mcbylaws/literal-allow.json $comment reads "SHRINK-ONLY baseline (R-LA): a listed file may keep the literals counted at the base, never add one … Edited by MB-67's lane only", and "New files still get no baseline". literal_scope covers the compute module and maxbld/**/*.js and **/*.json (mcbylaws/protected-paths.json:80-94). Pre-commit runs the gate (.husky/pre-commit:19).
- **Spec 137 §7.1 (size):** "about 80,000 characters of diff per part, two parts at most … a size ruling is made once per card".
- **Spec 137 §7.3:** "no tool gets round the intention of a rule (RR-0672)".
- **Spec 137 rule 9:** "Every DB job is rehearsed on the local test stack first".
- **rule-lists.json row golden-and-witness-captures:** captures are a records row and are not exempt from the review range.

## 2. Design

**2.1 Where the declaration lives (grounder G1, decided).** A `scenario_census` key in scripts/seeds/bylaw/building-types.json, beside `units_floor_census` (:107).
- The step descriptor cannot hold it. Its schema closes the top level (scripts/steps/_schema/step.schema.json:150, `"additionalProperties": false`, with 20 named required keys). Each block a data list could ride (counters, config, limitations) is closed too.
- Holding it there would therefore need a new schema field, a rule change this card was not given (124a:992).
- The descriptor also sits outside literal_scope. Using it as a by-law data store to avoid arm L would go round the rule's intention (Spec 137 §7.3).
- The rejected option, a new file in scripts/lib/compute/maxbld/, fails arm L.
- Costs of building-types.json:
  - Layer 2's table_version moves (generate-bylaw-layer2-input.mjs:12-14), so the version-only group is regenerated. Four folded cards did the same: 04fd3c6e1, 2230db3cb, 7cdc9f5e9 and 7441fe00f.
  - The buildingTypes sha pin (layer3-catalogue.logic.test.ts:70) is re-pinned.
  - CURRENT_BUILDING_TYPES_SHA moves (settings-sha.ts:25). Its readers compute it at run time (admin-report-preview-live ST.P1, report-record, customer-report-read), so no other pin moves (grep).
  - The "building types changed" notice (project.ts:305, :318) has been due on dev since 04fd3c6e1 and ends at GO-2.
- Form: `scenario_census: { $comment, permission_row: "permitted", counters: [the five names], outcome_words: { not_permitted, not_buildable }, types: [ {type, permission_of, principal_row} × 6 ] }`.
- The three principal types: permission_of is the type itself; principal_row is gfa_max_m2.
- The three garden-suite types: permission_of is their `addon_of`; principal_row is addon_main_gfa_m2.
- catalogue.js gains `scenarioCensusViolations(census, catalogue, buildingTypes)`: every type exists, every row is a catalogue row of that type or its permission_of, and there are no duplicates. lookupsFor (compute :597) throws on any violation.
- **Literal rule for C:** the compute module and catalogue.js add NO arm-L literal.
  - The compute module is at its baseline for 'not_buildable' (2 of 2) and 'not_permitted' (1 of 1). Those two words are read from outcome_words. 'permitted' and 'not_evaluated' are status_words.
  - The five names are not baselined, so they are read from `counters` for the census initialiser, the copy and sum lists, and the CORE_COUNTS extension (catalogue.js:15).
  - Keys are written as identifiers.
  - Before C: `node scripts/analysis/mcbylaws/literal-scan.mjs --scan` on both files. Any FAIL:L is STOP. literal-allow.json is never edited.

**2.2 Outcome of one scenario** (one lot, one declared type t). P is the permission row of t.permission_of. H is t's principal_row.
- computed: t emitted at least one row for the lot.
- permitted: P.status is `permitted`.
- not_permitted: P.status is `not_permitted`. This includes gated lots.
- not_evaluated:
  - P.status is `not_evaluated`;
  - P is permitted and H.status is `not_evaluated`; or
  - P or H is absent. It never throws.
- not_buildable: P is permitted and H.status is `not_buildable`. Counted once per scenario.
- The count reads status only.
- task-508's floor makes detached_houseplex and detached_houseplex_garden_suite read not_buildable 800.50(181) below 2 units. house_with_secondary_suite is excluded by the guard bt_units > 2. A unit_count that is not evaluated keeps the headline, so it is not counted (78:1236 items 1 to 4).
- Identities, held by tests:
  - computed = permitted + not_permitted + (P-level not_evaluated);
  - permitted ≥ not_buildable + (H-level not_evaluated).
- `collapsed_into` (vocab.json:465) is emitted by no code and is not counted.
- **Gated lots (grounder Q3):** counted by the stored row, under not_permitted. The catalogue "permitted" status_map gate reads `not_permitted:lot_gate:{gate}` (layer3-catalogue.json:231), and records counters read the upsert target (R-JP, CMS-D3).
- **Renovation types (Q4):** left out. They are produced only when an existing-house input exists (78:742-746), and the declaration lists only the six new-build types.
- **No tallies.** The census computes the five flat counts only. With no check row there is no ruled place for a dynamic-keyed tally (core.11). RR-0843 defers the breakdowns, and 124a:992 bars adding what nothing names. Nothing computes or stores a by-clause or by-reason object.

**2.3 Fit (fits).**
- One more pass over the lot's own `out` in oneParcel's census, beside units_floor_refusals (compute :316-343, :396, :436-437).
- materializeParcels sums the counts (:446-457), and the runner sums numbers across batches (step/index.js:3363).
- compute() copies the declared emits (:715). No runner, CHECKS or config change.

**2.4 Plumbing.**
- The descriptor gains five emits {type: number, consumers: []}. building-types.json is already in fingerprint_inputs.
- An empty page returns the five at 0 (core.3).
- No setting, no migration, no check row. There is no dev refusal window (config.js:257-267 has nothing new to refuse).

**2.5 Deferred (RR-0843 d), one line for this card.** The by-clause and by-reason breakdowns will need:
- a step-owned setting `compute_maxbld_scenarios_max_detail_keys` with its migration (next free number);
- a `scenario_census` INFO check row whose capped detail carries the two tallies (core.11, 124a R-EP);
- one more test-stack capture of about 2.5 h;
- a dev pass.

**2.6 Lines, not built.**
- **(Q6)** The other P5.11 counters (roof_form_*, suite_option_*, existing_low_confidence_count, row_trust_*, coa_not_evaluated), the eight catalogue `audit_counts` and the P5.11 not_evaluated_share WARN check.
- **(Q3) For the by-law lane:** a gated lot's stored permission row reads `not_permitted:lot_gate:<gate>` (layer3-catalogue.json:231). The 124a CHAT-140 note (124a:1004) and Spec 78 §6.6 rule 5 say `not_evaluated:<gate reason>`. The counter follows the stored row. The orchestrator places this line at O1 (RR-0694).

## 3. Capture owed (RR-0786 e)
- Trace-staling files touched, 2 of 4: the compute module (YES) and the descriptor (YES). The step file and the notes file are not touched.
- Gate: witness.mjs:1030-1032 FAIL:STALE against computeSourceFingerprint (capture script :341-356; step-validate.mjs:6196-6203). It is a hard stop at step-validate.mjs:6427.
- Changed but not hashed: catalogue.js and building-types.json. They ride the same capture.
- **Job MB119-RECAP.** A tracking card in the task-511 form, with its start-time ruling. Test stack only. Steps:
  - precheck;
  - pin C's staged patch;
  - idempotency lens seat;
  - c1: checks, snapshot, and read whether 339 is applied;
  - c2: `migrate --only` 339 only if c1 finds it absent, then the whole-cohort capture, two runs;
  - c3: checks and storage;
  - c4: release;
  - then undo 339 only if this job applied it (RR-0779 item 3 form).
- It writes the golden post, the witness trace, explained-diffs.json (naming task-130's +4 rows, this card's five keys and the building-types stamp move) and recapture.json. `_catalog.json` stays out (RR-0779 item 4).
- c3 expects:
  - run 1 POP|0|moved, with 7,684 new rows (1,921 × 4). Every row is rewritten, because building_types_sha and catalogue_sha are in content_sha (compute :166).
  - run 2 POP|0|0;
  - 804,899 rows (1,921 × 419);
  - the five counters printed, with the identity checks.
- **Hours: about 2.5 (estimate).** MB118-RECAP ran c1 to the c3 PASS from 18:00:23 to 20:04:18 at 415 rows per lot. The suite lock is held and lane stations hold while it runs.
- **Storage:** about 1,758 MiB projected (measured 1,747.70 at 415 rows per lot, MB118-RECAP job.log:1030), about 108 over the line. RR-0843 "yes": this job reports over-line storage and still passes.
- **Dev:** no capture and no migration. The one GO-2 recompute (RR-0786 b/c/d) needs nothing from this card beyond the fold.

## 4. Data source and when it holds a value (trap 8)
- The counters read only the run's own emitted rows, and land in `pipeline_runs.records_meta`.
- Test stack: after MB119-RECAP. Dev: after GO-2.
- The houseplex arm holds while formula:unit_count:increment_3 is on.

## 5. Tests first, red then green
New src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts (SPEC LINK Spec 78 §P5.11, §6.6 rules 1 and 8; Spec 132 core.3, core.11). Inputs are planted in the increment5-narrow-lot form and the increment3-units-branches cases (e) to (k) form.

Cases:
- **S1 data.** Six entries, five counters, two outcome words. A bad declaration (unknown row or type, duplicate) is refused by scenarioCensusViolations.
- **S2 declaration.** The descriptor emits hold the five keys as `number`. CORE_COUNTS includes them. CHECKS is unchanged.
- **S3 houseplex below 2.** A 1-unit detached_houseplex, permitted, gives not_buildable 1, permitted 1, computed 1. detached_house and house_with_secondary_suite on the same lot give 0.
- **S4 narrow lot.** detached_house not_buildable 1, whatever clause it cites.
- **S5 buildable 12 m lot.** 0.
- **S6 not permitted.** P not_permitted gives not_permitted 1, and H not_buildable is not counted.
- **S7 P-level not_evaluated** gives 1.
- **S8 H-level not_evaluated** gives 1.
- **S9 once.** Two not_buildable rows count 1.
- **S10 garden suite.** addon_of permitted and addon_main_gfa_m2 not_buildable count 1, including detached_houseplex_garden_suite below 2.
- **S11 absent P** counts not_evaluated.
- **S12 identities** over a mixed planted set.
- **S13 sum.** Two lots through materializeParcels.
- **S14 empty page.** All five at 0.
- **S15 flat.** compute() records_meta holds exactly the emitted flat keys, and no object value.
- **S16 switches, the reverse direction.** formula:unit_count:increment_3 off makes S3's not_buildable 0. With the declaration absent, all five are 0.
- **S17 gated lot.** Stored `not_permitted:lot_gate:<gate>` counts not_permitted 1 (Q3).

Red at B: the five keys are absent and the emits are missing. Each red lands at its designed assertion. S5 and S16's "absent" arm are green both ways. Output to docs/reports/lanes/<date>/mcengine507/red.out (exempt). Green at C.

Re-pin (C only): layer3-catalogue.logic.test.ts:70, the buildingTypes sha with its dated comment, in the 04fd3c6e1 form.

Green by grep (trap 7):
- violations.test.ts:60;
- suite-unit-cap.logic.test.ts:71;
- option-runs.logic.test.ts:175;
- admin-report-preview-live ST.P1, report-record and customer-report-read, which compute the sha at run time.

Any other red: STOP and re-plan.

## 6. Switch points
- Declaration: built arm declared; off arm absent, all five 0 (S16).
- Inherited switches, all on: formula:permitted, formula:unit_count:increment_3, formula:gfa_max_m2 and its revisions, formula:addon_main_gfa_m2, formula:buildable_width_m:increment_5. The count has no switch of its own.

## 7. Commits (no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message or trailer; cite-parse.mjs:31 class)
- **O1 (orchestrator):**
  - the Files line;
  - queue row MB-119 (next free; claim MB-119, a prereg round and loop round 92);
  - the two §2.6 lines;
  - plan review, then the OPT label (RR-0695);
  - the MB119-RECAP card and its start-time ask.
- **A:** prereg-MB-119-1.json alone with the task file. It holds S3 to S17's expected counts, derived by hand.
- **B:** the red test file with the task file; red.out saved.
- **J:** MB119-RECAP (§3), on C's pinned staged patch.
- **C:** in order:
  1. building-types.json;
  2. compute module;
  3. catalogue.js;
  4. descriptor;
  5. the version-only group (§8);
  6. the sha re-pin;
  7. the Spec 78 dated note (definitions §2.2, placement §2.1, gated lots by stored row, renovation out, breakdowns deferred under RR-0843);
  8. panel MB-119;
  9. the four capture files from J;
  10. loop record round-92, last.
- Before C:
  - the literal scan;
  - `npm run step:registry -- compute_maxbld_scenarios`;
  - every R-DJ `--check`;
  - step-validate --staged;
  - gate --ci.
  Any output that moves and is not on the Files line: STOP. #44 must PASS.
- Subject: `feat(78_optimal_lot_configuration): MB-119 the five scenario counters as flat totals (task-507)`.
- **After C:** the lane runs the station suite (RR-0751); output review (Observability, Reality-Check, Regression Guardian); close BUILT; fold.

## 8. Generated outputs (trap 2)
| output | writer |
|---|---|
| bylaw-layer2-input.json, maxbld-amendment-index.json | node scripts/generate-bylaw-layer2-input.mjs --write |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | the table_version re-bind, the 7cdc9f5e9 form (lane names the writer before lock) |
| golden post, witness trace | capture script in job J |
| explained-diffs.json, recapture.json | the orchestrator, authored from J |
| round-92 | loop-gate.mjs, written once, last |

- Expected NOT to move (--check): report-v2.decl.json (seed-report-v2.mjs does not read building-types.json), catalogue-fields.json, the field inventory, Spec 133, the logic-variable registry. Moved anyway: STOP.

## 9. Size (Spec 137 §7.1; captures are not exempt)
| part | chars | basis |
|---|---|---|
| compute module | ~5,000 | guess |
| building-types key + catalogue.js | ~3,500 | guess |
| descriptor (5 emits) | ~1,000 | guess |
| version-only group | ~4,200 | measured at 7cdc9f5e9: 4,156 |
| sha re-pin | ~800 | guess |
| new test file | ~13,000 | guess |
| Spec 78 note | ~4,000 | guess |
| prereg + panel | ~14,200 | measured: MB-118 11,021 + 3,197 |
| code, tests and records | ~45,700; ~52,500 at +15% | calibration task-495 |
| captures | ~99,200 | measured at 7cdc9f5e9: golden 39,997, trace 26,564, explained-diffs 31,041, recapture 1,627 |

- Total about 151,700, which fits two parts split at file boundaries:
  - part 1: code, tests and records plus the trace, about 79,100;
  - part 2: golden, explained-diffs and recapture, about 72,700.
- Each is within about 80,000, so no size ruling is needed.
- The capture files together (99,200) are over 80,000 as one part. Grouping them that way is not allowed.
- Stop: if the measured range at C passes 160,000, or no two-part file split keeps both parts within about 80,000, the smallest remedy is a once-per-card size ruling (Spec 137 §7.1; RR-0688 item 1, RR-0702). A split card is not possible without a second capture.

## 10. Risks and UNVERIFIED
- Storage over the line (ruled, RR-0843).
- The run gate may skip run 1.
- UNVERIFIED:
  - the writer of the expected-172, expected-4d and storage-gate re-bind;
  - whether the review tool lets the lane group files into parts;
  - whether any test beyond the grep pins a content_sha that the building-types move changes;
  - the test stack's 339 state (read at c1);
  - the S1 to S8 slice definitions behind the SUPPORT tag.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5 re-pin: the one pin (buildingTypes sha) moves at C only; rows per lot 419 carried from task-130; no count is moved by two commits.
2: applies, §8 table and the Files line: version-only group, capture files and loop record, each with its writer; the --check list is named.
3: applies, §7: MB-119 only; the token classes are barred from every message and trailer.
4: applies, §0: head 0805861e4; Spec 137 and rule-lists.json (task-516) cited by section or row id only; no task-503 file touched or cited.
5: not applicable, the card adds no page-table key, response field, page golden or landing-sample value anywhere.
6: not applicable, the one new file is a step logic test, not under any chk3 client component glob at all.
7: applies, §5 green-by-grep list and the one re-pin; any other red is STOP.
8: applies, §4: the run's own emitted rows into records_meta; test stack after J, dev after GO-2.
9: applies, §3 and §8: explained-diffs and recapture authored by the orchestrator from J; golden and trace by the capture script; _catalog.json left out (RR-0779 item 4).
10: applies, the Files line is only in the Description; this plan refers to it.
11: applies, §7 C step 10: loop record round-92 written once, last.
12: not applicable, no UI code changes at any width; the counters are records_meta only.
13: not applicable, the card adds no no-value, placeholder or user-facing copy on any surface.
14: applies, §2.5 and §2.6: task-130 §10 "The count: task-507", task-508 note (7), the deferred breakdowns, Q6's unbuilt counters and the Q3 by-law line are carried.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-507 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

2026-12-04 RR-0786 a (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator rules that this card builds all five Spec 78 P5.11 scenario counters (scenarios_computed, scenarios_permitted, scenarios_not_permitted by clause, scenarios_not_buildable, scenarios_not_evaluated by reason), so one overnight capture covers them. The two breakdown counters (by clause, by reason) are DESIGNED in the plan first; if they do not fit the census pass or the size bound they come back to the operator. Plan v1 (~/Buildo-scratch/lanes-20261204/planners/raw-507-v1.txt) is superseded on scope: plan v2 owed, then plan review. The capture is a second overnight test-stack run with its own tracking card and start-time ruling; it also records task-130's 4 rows per lot.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-507 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 Operator ruling RR-0843, verbatim: "d and yes" (asked: (d) the five counters as flat totals now with no migration and no new setting, the by-clause and by-reason breakdowns later; and whether this card's test-stack capture job may report storage over the 1,650 MiB line and still pass). Ruled (d) and yes. The grounding of the other open points (placement in building-types.json, gated lots by the stored row, renovation types left out, design fit as a supporting function, the other counters as a line) is at ~/Buildo-scratch/lanes-20261206/mcengine507/GROUNDER-open-points.md. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0843.
<!-- SECTION:NOTES:END -->
