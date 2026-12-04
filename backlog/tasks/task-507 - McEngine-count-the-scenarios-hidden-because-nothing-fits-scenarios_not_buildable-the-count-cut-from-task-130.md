---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: LATER
assignee: []
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-04T21:30:00Z'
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
- Admin, pipeline timeline, step compute_maxbld_scenarios: after that database's next run, the step's audit table gains one INFO row, `scenario_census`. Its value is the number of scenarios computed. Its detail holds the other four counts and the two capped breakdowns (by clause, by reason). This appears on the test stack after this card's overnight capture, and on dev after the GO-2 recompute.
- The five numbers are also written to `pipeline_runs.records_meta`. The admin timeline does not draw them, because it hides plain records_meta keys whenever a step has an audit table (src/components/FreshnessTimeline.tsx:1182-1183). Their readers are the capture job's c3 report, the GO-2 job report and the audit (see QUESTIONS 5).

**Scope.**
- Five flat records_meta counters, one per declared new-build scenario (lot × building type), counted in the run's existing per-lot census pass.
- The two breakdowns as the capped detail of one INFO check row. Spec 132 core.11 and 124a R-EP do not allow a dynamic-keyed breakdown to be an emit.
- One data declaration (which permission row and which principal envelope row decide each type) in a new file beside the step's other data, scripts/lib/compute/maxbld/scenario-census.json.
- One step setting, compute_maxbld_scenarios_max_detail_keys, with its migration (340 expected). This needs a ruling (QUESTIONS 1).
- Tests first, red then green.
- One Spec 78 dated note.
- The whole-cohort witness re-capture on the test stack. It is owed because the change edits two of the four fingerprinted files (PLAN "Capture owed").

**Not in scope.**
- Hiding rows (task-508, task-132) and any report text for a hidden scenario (task-132).
- The six renovation types: they have no permission row and no envelope row (QUESTIONS 4).
- The other P5.11 counters (roof_form_*, suite_option_*, existing_low_confidence_count, row_trust_*, coa_not_evaluated) and the eight catalogue `audit_counts`. Those are declared but never counted in code (QUESTIONS 6).
- The P5.11 `not_evaluated_share` WARN check.
- Any admin UI code change.
- Any change to scripts/seeds/bylaw/. That keeps Layer 2's table_version still, so no version re-bind group is needed.

**Dependencies.**
- task-508 (RUNNING) folds first. Its code refuses a database without migration 339 (scripts/lib/step/config.js:254-262), so the capture night needs 339 on the test stack.
- task-130 (LATER) folds before this card launches. Its catalogue rows (+4 per lot) are recorded by this card's capture. The two cards share Spec 78. This plan keeps this card off the report declaration and catalogue-fields files (PLAN §2.1).
- Migration number: task-502 also needs one at 340 or above, so the first to land takes 340.
- Order (task-143 FINAL ORDER OF OPERATIONS, steps 5, 6 and 8): task-130 folds; then this card and its own overnight capture (a task-511-form tracking card and a start-time ruling); then GO-2, the dev recompute (task-496).

Files: scripts/lib/compute/maxbld/scenario-census.json, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js, scripts/compute-maxbld-scenarios.descriptor.json, migrations/340_compute_maxbld_scenarios_max_detail_keys.sql, src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, src/features/admin-controls/generated/logic-variable-groups.json, src/tests/control-panel.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json, docs/reports/panels/MB-119.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-92.json, backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130.md

**Rulings, verbatim (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):**
- RR-0786 (:4122-4126; verbatim :4123): "MaxBLD app icon approved. This is approved as well. does that change tonights plan or the existing cards" (with the five recommendations pasted back: "a: yes, with the two breakdown counters designed in the plan first. If they do not fit, they come back to you. b: yes, unless you want Option 1 and Option 5 rows on dev sooner. Then: one dev run now and one later. c: yes to one dev pass only. The rehearsal stays. d: yes. e: yes, by your ruling naming it."). Recorded reading (:4125): "a: task-507 builds all five Spec 78 P5.11 scenario counters, the two breakdown counters designed in the plan first; if they do not fit they come back to him. … e: … a plan that touches one of the four fingerprinted files of a converted step names its capture job, hours and storage."
- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes"
- RR-0762 (:3969): "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes"
- RR-0763 (:3975): "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures …" (in full at :3975)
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
PLAN-507-v2. task-507: the five Spec 78 §P5.11 scenario counters, with the two breakdowns designed (supersedes PLAN-507-v1 on scope)
Lane mcengine507, engine lane, type build. Domain: Backend/Pipeline. Execution provider: claude.

## 0. Head, order, what is reused from v1
- Board head 89fd0ad73eb9. Every cite below was re-read at this head.
- task-508 is RUNNING and changes the descriptor, Spec 78, control-panel.logic.test.ts and logic_variables.json. Those files are cited here by section or key, not by line (trap 4).
- Order: task-508 folds, then task-130 folds, then this card launches. Every re-pin starts from the folded values of both.
- Kept from v1:
- the capture analysis (only four files are hashed);
- the per-lot census form;
- the units_floor_census precedent;
- the test vectors;
- "one capture also records task-130's rows".
- Dropped from v1:
- the building-types.json declaration, and with it the table_version re-bind group (5 files) and the buildingTypes sha pin (§2.1).

## 1. Rules quoted first
- **Spec 78 §P5.11, "`records_meta` counters":** "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)".
- **Spec 78 §6.6 rule 8:** "a permitted scenario whose principal envelope field is `not_buildable:<clauses>` … is **not shown as a scenario**. It is counted (`scenarios_not_buildable`) and never shown as a negative or zero size."
- **Spec 78 §6.6 rule 1:** "`not_permitted`, `not_evaluated` and `not_applicable` are counted, never displayed (M-64)".
- **Spec 132 core.11 (132:166):** "`emits[]` equals what the captures emit and stays flat; dynamic-keyed telemetry rides a check row's `detail`, capped by a variable."
- **Spec 132 core.3 (132:134):** "flat emits with every declared emit present on every run and an empty cursor reading 0 (CHAT-90)".
- **Spec 124a R-EP (124a:853):** "Telemetry whose keys are not known at declaration … is not an emit. It travels as the `detail` of the declared check row it explains …, capped by a step-owned `<slug>_max_detail_keys` logic variable …, with a `<key>_truncated` flag read from the slice … The emit, if any, is a flat count".
- **Spec 132 x-captures.1 (132:356):** "Captures are reproducible from committed data alone: every capture has a `recapture.json` entry".
- **Spec 132 core.14 (132:178):** "Declared equals witnessed … Fast invariant #44 traces what the step really runs and fails any gap".
- **Spec 08 §11.3 (08:499-501):** "Every lock is proven in BOTH directions (fails on the old shape, passes on the new) before red is claimed … Red must land at the DESIGNED assertion".
- **Spec 137 §7.1 (137:209):** "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card"; "a plan over the size bound is reviewed with `--max-chars N --ruling RR-NNNN` (ceiling 200000, RR-0716)".
- **Spec 137 §7.3:** "no tool gets round the intention of a rule (RR-0672)".
- **Spec 137 §7.4:** the fold regenerates the generated set.
- **Spec 137 rule 9 (:122):** "Every DB job is rehearsed on the local test stack first".
- **Spec 136:** not engaged beyond design fit. No page, surface descriptor or component changes; the admin audit table is the existing generic step surface.

## 2. The design of the five counters (the RR-0786 a duty)

**2.1 Where the declaration lives.** A new data file, scripts/lib/compute/maxbld/scenario-census.json, in the form of disclosure-families.json, which the compute module already requires.
- Form: `{ $comment, permission_row: "permitted", types: [ {type, permission_of, principal_row} × 6 ] }`.
- The three principal types: permission_of is the type itself; principal_row is gfa_max_m2.
- The three garden-suite types: permission_of is their `addon_of`; principal_row is addon_main_gfa_m2.
- Why not scripts/seeds/bylaw/:
- any file there moves Layer 2's table_version (scripts/generate-bylaw-layer2-input.mjs:12), against R-IL ("Layer 3 data must not move Layer 2's table_version", 131 LC-16 note);
- building-types.json would also move CURRENT_BUILDING_TYPES_SHA (src/lib/report-projection/settings-sha.ts:25). Every stored report record would then show "The building types changed after these numbers were computed" (project.ts:305, :318);
- the catalogue would move report-v2.decl.json's inputs hash (seed-report-v2.mjs:571).
- The file is not in the content_sha inputs (dbRow, compute :148-167), so it moves no stored row.
- It joins the descriptor's `staleness.fingerprint_inputs` (beside disclosure-families.json).
- catalogue.js gains `scenarioCensusViolations(census, catalogue, buildingTypes)`: every type exists, every named row is a catalogue row carried by that type or its permission_of, and there are no duplicates. lookupsFor throws on any violation (fail closed).
- Fallback if plan review rules the new file out under R-KT or the literal scope (protected-paths.json literal_scope covers maxbld/**/*.json): the v1 placement in building-types.json, with its version-only group and the record notice. That fallback changes the Files line.

**2.2 What one scenario's outcome is** (one lot, one declared type t). P is the permission row of t.permission_of in the lot. H is the principal_row of t.
- computed: t emitted at least one row for the lot.
- permitted: P.status is `permitted`.
- not_permitted: P.status is `not_permitted`. Breakdown key: P.reason, which is the clause, or `lot_gate:<gate>` (the catalogue's permitted status_map: "1":"not_permitted:{clause}", "gate":"not_permitted:lot_gate:{gate}").
- not_evaluated:
- P.status is `not_evaluated` (key P.reason, for example no_candidate); or
- P is permitted and H.status is `not_evaluated` (key H.reason, for example missing_input:<field>, switched_off:<switch>, a refuse word).
- An absent P or H row counts here with key `missing_input:absent_target`, the word rows.js already uses (:161, :189). It never throws (CHAT-140 form).
- not_buildable: P is permitted and H.status is `not_buildable`. It counts once per scenario, however many rows are not buildable.
- Identities, held by tests:
- computed = permitted + Σnot_permitted + (P-level not_evaluated);
- permitted ≥ not_buildable + (H-level not_evaluated).
- `collapsed_into` is in vocab.layer3.scenario_status, but no code emits it (grep), so it is not counted.

**2.3 Fit check: census pass and runner (fits).**
- One more pass over the lot's own `out` inside oneParcel's census, beside units_floor_refusals (compute :316-344, :396, :436-437).
- materializeParcels sums the counts (:446-457).
- The runner already sums object tallies across batches: "numbers add, objects add per key" (scripts/lib/step/index.js:3363-3380, R-EH (c)).
- The cost is one pass over about 419 rows per lot. No runner change.

**2.4 Fit check: step standard (does NOT fit as records_meta keys).**
- Clause and reason keys are not known at declaration. Under core.11 and R-EP they cannot be emits, so each breakdown becomes:
- a flat count emit (scenarios_not_permitted, scenarios_not_evaluated); plus
- the capped tallies in the detail of one INFO check row, `scenario_census`. Its value is scenarios_computed. Its detail is {the five counts, not_permitted_by_clause, not_permitted_by_clause_truncated, not_evaluated_by_reason, not_evaluated_by_reason_truncated}, in the classify-coa-trades.js:276-300 `cappedTally` form (count desc, then key).
- R-EP requires the step-owned cap `compute_maxbld_scenarios_max_detail_keys`. Proposed default 50 and bounds [1, 200], a guess; c3 prints the truncated flags.
- The cap is a new setting and needs a migration (the 283/286/339 form). This is the part that does not fit the ruled dev plan:
- GO-1 is "migrations 338 and 339 only";
- GO-2 is "ONE recompute pass" (task-143 note);
- a tree holding this card refuses a dev step run and every dev report compute until 340 is on dev (config.js:254-262; report-compute.ts:109 resolves the same descriptor).
- This goes back to the operator: QUESTIONS 1.

**2.5 Plumbing.**
- CORE_COUNTS (catalogue.js:15) gains the five keys and the two tally keys, so no audit count can shadow them.
- The census initialiser, the copy list and the matched sums gain them.
- An empty page returns the five at 0 and the tallies as {} (core.3, CHAT-90).
- `compute()` copies the five flat keys through emits (:713-716). Tallies never reach records_meta.
- CHECKS gains `scenario_census`.
- The descriptor gains:
- five emits {type: number, consumers: []};
- one check {id: scenario_census, severity INFO, blocking false, when post, in the rows_written form};
- one config.logic_variables entry;
- one fingerprint_inputs entry.

## 3. Capture owed (RR-0786 e; not yet in Spec 137 §7.6, whose sha is still dd765dcdab10)
- **Trace-staling files touched (2 of 4):**
- the compute module, scripts/lib/compute/compute-maxbld-scenarios.js: YES;
- the descriptor, scripts/compute-maxbld-scenarios.descriptor.json: YES;
- the step file scripts/compute-maxbld-scenarios.js: NO;
- the notes file compute-maxbld-scenarios.notes.json: NO (the descriptor's interpretation.file; the notes were not changed for units_floor_refusals either, git log).
- Gate: witness.mjs:1030-1032 writes FAIL:STALE when trace.source_fingerprint differs from computeSourceFingerprint over those four (capture script :341-356; step-validate.mjs:6196-6203). It is a hard stop at step-validate.mjs:6427.
- Changed but NOT hashed: maxbld/catalogue.js and maxbld/scenario-census.json. They ride the same capture.
- **Capture job: MB119-RECAP.**
- New tracking card in the task-511 form, with its own start-time ruling (task-143 step 6). Test stack only.
- Steps:
  - precheck;
  - pin the lane's staged C patch;
  - idempotency lens seat;
  - c1: start checks and snapshot;
  - c2: `migrate --only` 339 (if undone per RR-0779 item 3) and 340, then the whole-cohort capture, two runs;
  - c3: checks and storage (below);
  - c4: release;
  - morning: undo 340, and 339 per its ruling.
- It writes the golden post, the witness trace, explained-diffs.json (re-authored, naming task-130's +4 rows and this card's five keys and check row) and recapture.json. `_catalog.json` stays out (RR-0779 item 4).
- c3 expects:
  - run 1 POP|0|moved, run 2 POP|0|0;
  - 1,921 lots × 419 rows = 804,899 rows (415 after task-508 + 4 from task-130 + 0 here);
  - the five counters and the check row printed, with the truncated flags.
- **Expected hours: about 16 (estimate).** INC6 took 6.24 h + 5.99 h at 325 rows per lot (PRECHECK.md §6 item 2). Scaled to 419 that is about 15.8 h, plus about 1 h of checks. From 18:00 it ends about 10:00 to 11:00. The suite lock is held and lane stations hold (RR-0779 item 7 form). Someone is needed in the morning.
- **Storage.** Line 1,650 MiB; about 1,631 MiB at 415 rows per lot (PRECHECK §6 item 1; tonight's measured figure supersedes it).
- task-130's +4 rows per lot at about 2.26 MiB per row per lot ((1,631 − 1,428) / 90) gives about 1,640 MiB, so about 10 MiB of headroom.
- This card adds 0 rows: five records_meta numbers and one audit row per run in pipeline_runs (KB), and one logic_variables row.
- What happens over the line is NOT ruled for this job (RR-0780 covered task-508's job only). It is asked in the start-time ruling.
- **Dev:** no capture. One recompute pass at GO-2 (RR-0786 b/c/d), which needs 340 first (QUESTIONS 1).

## 4. Data source and when it holds a value (trap 8)
- The counters read only the run's own emitted rows (the census over `out`). The cap reads ctx.config, which is the logic_variables DB row.
- Test stack: values exist after MB119-RECAP, with 340 applied. Dev: after GO-2, with 340 applied.
- The houseplex arm holds only while formula:unit_count:increment_3 (task-508) is on.

## 5. Tests first, red then green, per commit
New file src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts (SPEC LINK Spec 78 §P5.11, §6.6 rules 1 and 8; Spec 132 core.3, core.11). Inputs are planted in the increment5-narrow-lot and increment3-units-branches forms. Lot 12389 is in no fixture (v1 grep); its stand-in is the planted 1-unit houseplex, and c3 prints the cohort count.

Cases:
- **S1 data.** Six entries. Every row is a catalogue row of its type; every permission_of is a building type. A bad declaration (unknown row, unknown type, duplicate) is refused by scenarioCensusViolations.
- **S2 declaration.** The descriptor emits hold the five keys as `number`. The `scenario_census` check is INFO and in CHECKS. CORE_COUNTS holds the seven keys.
- **S3 houseplex below 2.** The planted 1-unit houseplex, permitted, gives not_buildable 1, permitted 1, computed 1. The same lot's detached_house gives not_buildable 0.
- **S4 narrow lot.** Frontage below the two side setbacks gives detached_house not_buildable 1. This proves the gfa_max_m2 propagation, UNVERIFIED in v1.
- **S5 buildable 12 m lot.** not_buildable 0.
- **S6 not permitted.** P `not_permitted:10.20.20.40(1)` gives scenarios_not_permitted 1 and tally {"10.20.20.40(1)":1}. H not_buildable is then not counted.
- **S7 P-level not_evaluated.** no_candidate gives tally {no_candidate:1}.
- **S8 H-level not_evaluated.** missing_input:lot_area_m2 gives tally key missing_input:lot_area_m2.
- **S9 once.** Two not_buildable rows on one scenario count 1.
- **S10 garden suite.** addon_of permitted and addon_main_gfa_m2 not_buildable count 1.
- **S11 absent row.** An absent P counts under missing_input:absent_target.
- **S12 identities (§2.2)** over a mixed planted set.
- **S13 sum.** Two lots through materializeParcels sum the counts and the tallies per key.
- **S14 empty page.** The five at 0 and the tallies as {}.
- **S15 flat.** compute() records_meta holds exactly the emitted flat keys and no tally object.
- **S16 cap.** The check reports value = computed and the detail. With cap 1 a tally of 2 keys shows 1 and truncated true; the sort order is pinned.
- **S17 switches, the reverse direction.**
- formula:unit_count:increment_3 off: S3's not_buildable is 0.
- Declaration absent: all five are 0.
- **S18 gated lot.** What the code stores for a lot_gate lot is counted by its stored status. This pins the QUESTIONS 3 answer.

New src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts:
- one INSERT … ON CONFLICT (variable_key) DO NOTHING row;
- no DELETE, DROP, TRUNCATE or UPDATE;
- default and bounds as §2.4.

Red at B:
- Expected failures: censusOf has no keys (undefined against designed numbers), the emits and check are absent, and the migration file is missing.
- Each red lands at its designed assertion (Spec 08 §11.3).
- Green both ways (survive-the-fix): S5 and S17's "declaration absent" arm. These are stated as locks that pass before and after.
- Output saved to docs/reports/lanes/<date>/mcengine507/red.out (exempt).
- Green at C.

Re-pins (C only, from the folded values; trap 1: no count is moved by two commits):
- control-panel.logic.test.ts settings list, +1 key, with its comment line.

Green by grep (trap 7):
- violations.test.ts ("every declared check id has a dispatch entry": scenario_census is added to CHECKS);
- suite-unit-cap.logic.test.ts:71 (toContain);
- option-runs.logic.test.ts:175;
- seed-p5-9-p5-12.logic.test.ts reads only migrations 283 and 286, so 340 is not seen; its 22-row P5.9 pin does not move, because the cap is not a P5.9 row;
- layer3-catalogue.logic.test.ts: no seed sha moves.

Any other red: STOP and re-plan.

## 6. Switch points, with the built arm
- scenario-census.json: built arm declared (six types); off arm absent, all five 0 and the tallies {} (S17).
- Inherited switches, all built arm on:
- formula:permitted (the permission row);
- formula:unit_count:increment_3 (task-508);
- formula:gfa_max_m2 and its revisions;
- formula:addon_main_gfa_m2;
- formula:buildable_width_m:increment_5.
The count follows them and has no switch of its own.
- compute_maxbld_scenarios_max_detail_keys: built at 50, an admin setting. It changes only the detail's length.

## 7. Commits (no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message or trailer; cite-parse.mjs:31 class)
- **O1 (orchestrator, board):** the Files line; queue row MB-119 (next free); claim MB-119 and loop round 92; plan review; the OPT label after it passes (RR-0695); the MB119-RECAP card and start-time ask.
- **A:** prereg-MB-119-1.json alone with the task file. It holds S3 to S16's expected counts, derived by hand.
- **B:** the two red test files with the task file; red.out saved.
- **J:** MB119-RECAP (§3), on C's pinned staged patch.
- **C:** in order:
1. scenario-census.json;
2. compute module;
3. catalogue.js;
4. descriptor;
5. migration 340, logic_variables.json, the registry (`npm run logic-vars-docs`), logic-variable-groups.json (its generator, named by the lane before lock);
6. the control-panel re-pin;
7. the Spec 78 dated note (definitions §2.2, placement §2.1, the cap, what is not built);
8. panel MB-119;
9. the four capture files from J;
10. loop record round-92, last.
- Before C: `npm run step:registry -- compute_maxbld_scenarios`; every R-DJ `--check` (a fingerprint_inputs change may move the generated Target Files block); step-validate --staged; gate --ci. Any output that moves and is not on the Files line: STOP.
- #44 must PASS.
- Subject: `feat(78_optimal_lot_configuration): MB-119 the five scenario counters and the census check row (task-507)`. The DB-job paragraph is in the body.
- **After C:** station suite; output review (Observability, Reality-Check, Regression Guardian, Idempotency for the migration); close BUILT; fold.

## 8. Generated outputs (trap 2)
| output | writer |
|---|---|
| logic-variables-registry.md | npm run logic-vars-docs |
| logic-variable-groups.json | its generator (lane names it before lock; the classify_coa_trades precedent a3bee88bd) |
| golden post, witness trace | capture script in job J |
| explained-diffs.json, recapture.json | the orchestrator, authored from J |
| round-92 | loop-gate.mjs, written once, last |

- Expected NOT to move, so run with --check: report-v2.decl.json, catalogue-fields.json, bylaw-layer2-input.json, maxbld-amendment-index.json, the field inventory, the handbook.
- Moved anyway: STOP.

## 9. Migrations, settings, report fit, rows per lot
- Migration 340, one row, R-CV form. Test stack in J; dev per QUESTIONS 1.
- One setting (§2.4).
- Report fields: none. No stored row is added and no content_sha input moves.
- Rows per lot: 415 → 419 (task-130) → 419 here.

## 10. Size (Spec 137 §7.1), estimated from measured parts
| part | chars | basis |
|---|---|---|
| compute module | ~7,000 | guess |
| scenario-census.json + catalogue.js | ~4,500 | guess |
| descriptor | ~3,000 | guess |
| migration 340 + infra test | ~6,500 | task-508 estimate for 339 |
| seed, registry, groups, control-panel | ~4,000 | 338 commit 96f074245 measured 15,547 for seven settings |
| new test file | ~16,000 | guess |
| Spec 78 note | ~4,000 | guess |
| prereg + panel | ~16,700 | measured: prereg-MB-116-1 13,879 + MB-116 panel 2,814 |
| **Part 1 total** | ~61,700, about 71,000 at +15% | calibration task-495 +15.3% |
| Part 2, the four capture files | ~106,000 | measured at the last capture commit 517df6c22: golden 41,965, trace 26,539, explained-diffs 35,688, recapture 1,873 |

- Total about 177,000. That is over two parts of 80,000. Size ruling asked (QUESTIONS 2). Loop records are exempt.
- Stop if C goes over 200,000 (the ceiling) or part 2 over 110,000.

## 11. Risks and UNVERIFIED
- The storage line (§3).
- A 16-hour night.
- The run gate may skip run 1 (PRECHECK query 12).
- The lot_gate reading (QUESTIONS 3).
- UNVERIFIED:
- whether the admin audit table draws a check row's detail object;
- R-KT and the literal scan on a new maxbld JSON;
- the cap default against real key counts;
- the logic-variable-groups generator;
- whether settings-drift or any other test pins the step's setting list;
- R-DJ outputs moved by fingerprint_inputs;
- 340 being free at launch (task-502);
- the 1,640 MiB projection;
- tonight's MB118 result (its teststack folder is empty now).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5 re-pins: the only count re-pin (control-panel list) moves at C only; rows per lot 419 carried from task-130; no count is moved by two commits.
2: applies, §8 table and the Files line: registry, groups file, capture files and loop record, each with its writer; the --check list is named.
3: applies, §7: MB-119 only; the token classes are barred from every message and trailer.
4: applies, §0: head 89fd0ad73eb9; files task-508 is changing (descriptor, Spec 78, control-panel test, seed) are cited by key or section only.
5: not applicable, the card adds no page-table key, response field, page golden or landing-sample value anywhere.
6: not applicable, the new files are a step data JSON, a migration and two tests, none under a chk3 client component glob.
7: applies, §5 green-by-grep list and the one re-pin; any other red is STOP.
8: applies, §4: the run's own emitted rows plus the cap from the logic_variables row; test stack after J, dev after GO-2 with 340.
9: applies, §3 and §8: explained-diffs and recapture authored by the orchestrator from J; golden and trace written by the capture script; _catalog.json left out (RR-0779 item 4).
10: applies, the Files line is only in the Description; this plan refers to it.
11: applies, §7 C step 10: loop record round-92 written once, last.
12: not applicable, no UI code changes at any width; the admin row is drawn by the existing audit table.
13: not applicable, the card adds no no-value, placeholder or user-facing copy on any surface.
14: applies, §2 and the DESC not-in-scope list: task-130 §10 "The count: task-507", task-508 note (7), and v1's renovation and other-counter lines are carried.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-507 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

2026-12-04 RR-0786 a (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator rules that this card builds all five Spec 78 P5.11 scenario counters (scenarios_computed, scenarios_permitted, scenarios_not_permitted by clause, scenarios_not_buildable, scenarios_not_evaluated by reason), so one overnight capture covers them. The two breakdown counters (by clause, by reason) are DESIGNED in the plan first; if they do not fit the census pass or the size bound they come back to the operator. Plan v1 (~/Buildo-scratch/lanes-20261204/planners/raw-507-v1.txt) is superseded on scope: plan v2 owed, then plan review. The capture is a second overnight test-stack run with its own tracking card and start-time ruling; it also records task-130's 4 rows per lot.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-507 · Backlog; operator, verbatim: "This is approved as well.")
<!-- SECTION:NOTES:END -->
