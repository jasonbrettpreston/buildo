---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: LATER
assignee: []
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-06T18:24:00Z'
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
**What it brings, in plain words.** Each Layer 3 run (the step that works out every building option for every lot) will count its options by outcome: how many it worked out, how many the by-law permits, how many it refuses and for which clause, how many are permitted but do not fit on the lot, and how many it could not decide and why. These are the five Spec 78 scenario counters. Spec 78 §P5.11 "`records_meta` counters" lists them: "`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)". Spec 78 §6.6 rule 8 adds that a permitted scenario whose principal envelope field is not buildable "is counted (`scenarios_not_buildable`) and never shown". Today the code counts none of the five. The run's counts are only the six fault counts in `censusOf` plus `layer2_cell_unparseable`, and the descriptor emits only rows_emitted, layer2_cell_unparseable and units_floor_refusals (read at board head 0eac3211a).

**What a person sees.**
- Report pages, the phone app, PDFs and the landing sample: nothing changes. No number, word or page file moves.
- Admin, pipeline timeline, step compute_maxbld_scenarios: after that database's next run, the step's audit table gains one INFO row, `scenario_census`. Its value is the number of scenarios computed. Its detail holds the other four counts and the two capped breakdowns (by clause, by reason). This appears on the test stack after this card's capture, and on dev after GO-2 applies migration 340 and recomputes (RR-0844).
- The five numbers are also written to `pipeline_runs.records_meta`. The admin timeline does not draw them, because it hides plain records_meta keys whenever a step has an audit table (src/components/FreshnessTimeline.tsx:1182-1183). Their readers are the capture job's c3 report, the GO-2 job report and the audit. SUPPORT, source Spec 78 P5.11 (78:1298-1299) and RR-0786 a (grounder Q5).

**Scope.**
- Five flat records_meta counters, one per declared new-build scenario (lot × building type), counted in the run's existing per-lot census pass.
- The two breakdowns (by clause, by reason) as the capped detail of one INFO check row, `scenario_census` (RR-0844 a). Spec 132 core.11 and 124a R-EP do not allow a dynamic-keyed breakdown to be an emit.
- One step setting, compute_maxbld_scenarios_max_detail_keys (default 50, bounds 1 to 200), with migration 340: written by the lane, applied on the test stack in the capture job and on dev as the first step of the GO-2 session, before the recompute, both rehearsed together on the test stack first (RR-0844, RR-0845).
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

**Dependencies.**
- task-508 is folded (7ee9b9c24); 339 is on dev (GO-1, task-514); the capture applies 339 on the test stack only if c1 finds it absent, and 340. Until GO-2 applies 340 on dev, no dev step run or dev report compute starts from a tree holding this card: the step config read (scripts/lib/step/config.js:257-267), the web report compute (src/lib/parcels/report-compute.ts:109) and the cloud pre-dispatch (scripts/analysis/cloud-pre-dispatch.mjs:43-45) refuse a database without the 340 row.
- task-130 is folded (78b60a0cc). Its catalogue rows (+4 per lot) are recorded by this card's capture. This card keeps off the report declaration and catalogue-fields files.
- Order (task-143 FINAL ORDER OF OPERATIONS, steps 5, 6 and 8): task-130 folded; then this card and its own capture MB119-RECAP (a task-511-form tracking card and a start-time ruling); then GO-2 (task-496): migration 340, then the one recompute, rehearsed together on the test stack, on the operator's own typed GO while present (RR-0844, RR-0845, RR-0709).

Files: scripts/seeds/bylaw/building-types.json, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js, scripts/compute-maxbld-scenarios.descriptor.json, src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts, docs/specs/01-pipeline/78_optimal_lot_configuration.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json, docs/reports/panels/MB-119.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-92.json, backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130.md, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, migrations/340_compute_maxbld_scenarios_max_detail_keys.sql, src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, src/features/admin-controls/generated/logic-variable-groups.json, src/tests/control-panel.logic.test.ts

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
PLAN-507-v5. task-507: the five Spec 78 §P5.11 scenario counters and the two breakdowns, the full design (RR-0844 a). Supersedes PLAN-507-v4.
Lane mcengine507, engine lane, type build. Domain: Backend/Pipeline. Execution provider: claude. Tag: SUPPORT (source Spec 78 P5.11, 78:1298-1299, and RR-0786 a).

## 0. Head, state, settled points
- Board head 0eac3211a. Every cite below was re-read at this head; nothing cited moved after 0805861e4, where only the card changed.
- task-508 (7ee9b9c24) and task-130 (78b60a0cc) are folded. Neither changed the compute module or catalogue.js.
- Unfolded lanes: task-516 changes Spec 137 and scripts/analysis/rule-lists.json, so both are cited by section or row id only. task-503's files are not touched or cited. Neither lane's Files line meets this card's (trap 4).
- Dev: 338 and 339 are on dev (GO-1, task-514 note 2026-12-05). Test stack: 339 was undone (MB118-RECAP job.log:1091).
- Nothing is held. Every earlier question is answered:

| question | answered by |
|---|---|
| Q1 (breakdowns and 340) | RR-0844 a; its reading: 340 is the first step of GO-2 |
| Q2 (size) | RR-0844 reading: two parts, bound 110,000, stop 200,000 (RR-0688) |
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
- **Arm L:** the mcbylaws/literal-allow.json $comment reads "SHRINK-ONLY baseline (R-LA): a listed file may keep the literals counted at the base, never add one … Edited by MB-67's lane only" and "New files still get no baseline". literal_scope covers the compute module and maxbld/**/*.js and **/*.json (mcbylaws/protected-paths.json:80-94). The gate runs at pre-commit (.husky/pre-commit:19).
- **Spec 137 §7.1, §7.3 ("no tool gets round the intention of a rule"), rule 9 ("Every DB job is rehearsed on the local test stack first"); RR-0709:** dev only on his own typed GO.
- **rule-lists.json row golden-and-witness-captures:** captures stay in the review range.

## 2. Design

**2.1 Declaration placement.** A `scenario_census` key in scripts/seeds/bylaw/building-types.json, beside `units_floor_census` (:107).
- Why not the step descriptor:
- Its schema closes the top level (scripts/steps/_schema/step.schema.json:150, `"additionalProperties": false`, 20 named required keys). Every block a list could ride is closed too: counters, config, limitations.
- Holding the declaration there would need a new schema field, which no card or ruling names (124a:992).
- Using a file outside literal_scope as a by-law data store to avoid arm L would go round the rule's intention (§7.3).
- Why not a new file under maxbld/: arm L refuses it.
- Costs:
- Layer 2's table_version moves (generate-bylaw-layer2-input.mjs:12-14), so the version-only group is regenerated. Four folded cards did the same: 04fd3c6e1, 2230db3cb, 7cdc9f5e9, 7441fe00f.
- The buildingTypes sha pin is re-pinned (layer3-catalogue.logic.test.ts:70).
- CURRENT_BUILDING_TYPES_SHA moves (settings-sha.ts:25). Its test readers compute it at run time, so no other pin moves (grep).
- The "building types changed" notice (project.ts:305, :318) has been due since 04fd3c6e1 and ends at GO-2.
- Form: `scenario_census: { $comment, permission_row: "permitted", counters: [five names], tallies: ["not_permitted_by_clause", "not_evaluated_by_reason"], check_id: "scenario_census", cap_setting: "compute_maxbld_scenarios_max_detail_keys", outcome_words: { not_permitted, not_buildable }, types: [ {type, permission_of, principal_row} × 6 ] }`.
- The three principal types: permission_of is the type itself; principal_row is gfa_max_m2.
- The three garden-suite types: permission_of is their `addon_of`; principal_row is addon_main_gfa_m2.
- catalogue.js gains `scenarioCensusViolations(census, catalogue, buildingTypes)`. It requires that every type exists, every row is a catalogue row of that type or its permission_of, there are no duplicates, and the check id and cap setting are declared by the descriptor. lookupsFor (compute :597) throws on any violation.
- **Literal rule for C:** the compute module and catalogue.js add NO arm-L literal.
- 'not_buildable' (2 of 2) and 'not_permitted' (1 of 1) are at baseline in the compute module, so they come from outcome_words.
- The five counter names, the two tally names, the check id and the setting name have no baseline. They come from the declaration and drive the census initialiser, the copy and sum lists, the CORE_COUNTS extension (catalogue.js:15), `ctx.report(<check_id>)` and the `ctx.config[<cap_setting>]` read.
- The check function is an identifier key in CHECKS (:691). Object keys are identifiers.
- 'permitted', 'not_evaluated' and 'missing_input:absent_target' are status_words.
- Before C: `node scripts/analysis/mcbylaws/literal-scan.mjs --scan` on both files. Any FAIL:L is STOP. literal-allow.json is never edited.

**2.2 The outcome of one scenario** (one lot, one declared type t). P is the permission row of t.permission_of; H is t's principal_row.
- computed: t emitted at least one row for the lot.
- permitted: P.status is `permitted`.
- not_permitted: P.status is `not_permitted`. The tally key is P.reason, which is the clause, or `lot_gate:<gate>`.
- not_evaluated, in three ways:
- P.status is `not_evaluated` (key P.reason);
- P is permitted and H.status is `not_evaluated` (key H.reason);
- P or H is absent (key `missing_input:absent_target`, the word rows.js:161, :189 uses). This never throws.
- not_buildable: P is permitted and H.status is `not_buildable`. It counts once per scenario.
- Status only is read. task-508's floor makes detached_houseplex and detached_houseplex_garden_suite read not_buildable 800.50(181) below 2 units. house_with_secondary_suite is excluded by bt_units > 2. A unit_count that is not evaluated keeps the headline, so it is not counted (78:1236 items 1-4).
- Identities, held by tests:
- computed = permitted + Σnot_permitted + (P-level not_evaluated);
- permitted ≥ not_buildable + (H-level not_evaluated).
- `collapsed_into` (vocab.json:465) is emitted by no code and is not counted.
- **Gated lots (grounder Q3):** they are counted by the stored row under not_permitted, key `lot_gate:<gate>`. The status_map of catalogue row "permitted" reads `not_permitted:lot_gate:{gate}` (layer3-catalogue.json:231), and R-JP CMS-D3 applies.
- **Renovation (Q4):** left out. Those types are produced only with an existing-house input (78:742-746).

**2.3 Fit: the census pass and the runner (fits).**
- One more pass over the lot's own `out` in oneParcel's census, beside units_floor_refusals (compute :316-343, :396, :436-437).
- materializeParcels sums the counts (:446-457).
- The runner sums numbers and adds objects per key across batches (step/index.js:3363). No runner change.

**2.4 Step standard: the breakdowns.**
- Each breakdown is a flat count emit plus a capped tally in the detail of one INFO check row, `scenario_census`.
- Its value is scenarios_computed.
- Its detail is {the five counts, not_permitted_by_clause, not_permitted_by_clause_truncated, not_evaluated_by_reason, not_evaluated_by_reason_truncated}.
- The tallies use the `cappedTally` form of classify-coa-trades.js:282-283, :297: count desc, then key.
- Cap: `compute_maxbld_scenarios_max_detail_keys`, default 50, bounds [1, 200] (a guess), with migration 340. 340 is free: migrations/ ends at 339 and the ids ledger has no mig-340.
- The name has the step prefix, so closed-bounds.mjs:173 needs no grandfather entry.
- Tallies never reach records_meta.

**2.5 Plumbing.**
- The descriptor gains:
- five emits {type: number, consumers: []};
- one check {id: scenario_census, severity INFO, blocking false, when post, in the rows_written form};
- one config.logic_variables entry.
- building-types.json is already in fingerprint_inputs.
- An empty page gives the five at 0 and the tallies as {} (core.3).
- compute() copies the five flat emits (:715).

**2.6 Lines, not built.**
- **(Q6)** The other P5.11 counters (roof_form_*, suite_option_*, existing_low_confidence_count, row_trust_*, coa_not_evaluated), the eight catalogue `audit_counts`, and the P5.11 not_evaluated_share WARN check.
- **(Q3) The by-law lane line:** a gated lot's stored permission row reads `not_permitted:lot_gate:<gate>` (layer3-catalogue.json:231). The 124a CHAT-140 note (124a:1004) and Spec 78 §6.6 rule 5 say `not_evaluated:<gate reason>`. The counter follows the stored row. The orchestrator places this line at O1 (RR-0694).

## 3. Dev order (RR-0844 reading, RR-0709)
- The card folds with 340 written and NOT applied on dev.
- Until GO-2, no dev step run and no dev report compute starts from a tree holding this card. Three places refuse a database with no 340 row:
- the step config read (scripts/lib/step/config.js:257-267);
- the web report compute (src/lib/parcels/report-compute.ts:109, resolveConfig);
- the cloud pre-dispatch seed_rows_present check (scripts/analysis/cloud-pre-dispatch.mjs:43-45).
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
- c2: `migrate --only` 339 if absent, and 340; then the whole-cohort capture, two runs;
- c3: checks and storage;
- c4: release;
- then undo 340, and 339 only if this job applied it (the RR-0779 item 3 form).
- It writes the golden post, the witness trace, explained-diffs.json and recapture.json. Explained-diffs names task-130's +4 rows, the five keys, the check row and the building-types stamp move. `_catalog.json` stays out (RR-0779 item 4).
- c3 expects:
- run 1 POP|0|moved: 7,684 new rows (1,921 × 4), and every row rewritten because building_types_sha is in content_sha (compute :166);
- run 2 POP|0|0;
- 804,899 rows (1,921 × 419);
- the five counters, the identities, and the check row with both truncated flags.
- **Hours: about 2.5 (estimate).** MB118-RECAP ran c1 to the c3 PASS from 18:00:23 to 20:04:18 at 415 rows per lot. The suite lock is held and lane stations hold.
- **Storage:** about 1,758 MiB projected (measured 1,747.70 at 415 rows per lot, MB118-RECAP job.log:1030), about 108 MiB over. RR-0843 "yes": report and pass, for this job.

## 5. Data source and when it holds a value (trap 8)
- The counters read only the run's own emitted rows. The cap reads ctx.config, which is the logic_variables DB row.
- Test stack: after MB119-RECAP with 340 applied. Dev: after GO-2 applies 340 and recomputes.
- The houseplex arm holds while formula:unit_count:increment_3 is on.

## 6. Tests first, red then green
New src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts (SPEC LINK Spec 78 §P5.11, §6.6 rules 1 and 8; Spec 132 core.3, core.11). Inputs are planted in the increment5-narrow-lot form and in the increment3-units-branches form of cases (e) to (k).

Cases:
- **S1 data.** Six entries, five counters, two tallies, the check id, the cap setting and two outcome words. A bad declaration is refused by scenarioCensusViolations.
- **S2 declaration.** The descriptor emits hold the five keys as `number`. The scenario_census check is INFO and in CHECKS. CORE_COUNTS holds the seven keys.
- **S3 houseplex below 2.** A 1-unit detached_houseplex, permitted: not_buildable 1, permitted 1, computed 1. The same lot's detached_house and house_with_secondary_suite give 0.
- **S4 narrow lot.** detached_house not_buildable 1, whatever clause it cites.
- **S5 buildable 12 m lot:** 0.
- **S6 not permitted.** P `not_permitted:10.20.20.40(1)` gives not_permitted 1 and tally {"10.20.20.40(1)":1}. H not_buildable is then not counted.
- **S7 P-level not_evaluated:** no_candidate gives tally {no_candidate:1}.
- **S8 H-level:** missing_input:lot_area_m2 gives that key.
- **S9 once.** Two not_buildable rows count 1.
- **S10 garden suite.** addon_main_gfa_m2 not_buildable counts 1, including detached_houseplex_garden_suite below 2.
- **S11 absent P:** missing_input:absent_target.
- **S12 identities** over a mixed set.
- **S13 sum.** Two lots through materializeParcels sum the counts and the tallies per key.
- **S14 empty page.** The five at 0 and the tallies as {}.
- **S15 flat.** compute() records_meta holds exactly the flat emitted keys and no object.
- **S16 cap.** The check value = computed. With cap 1, a 2-key tally shows 1 and truncated true. The sort order is pinned.
- **S17 switches, the reverse direction.** formula:unit_count:increment_3 off makes S3 give 0. With the declaration absent, all five are 0 and the tallies are {}.
- **S18 gated lot.** Stored `not_permitted:lot_gate:<gate>` gives not_permitted 1 with key lot_gate:<gate>.

New src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts, in the migration-339 test form: one INSERT … ON CONFLICT (variable_key) DO NOTHING; no DELETE, DROP, TRUNCATE or UPDATE; default and bounds as in §2.4.

Red at B:
- Expected failures: the census keys are absent, the emits and check are absent, and the migration file is missing.
- Each red lands at its designed assertion.
- S5 and S17's "absent" arm are green both ways.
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
- Declaration: built arm declared. Off arm absent: all five 0 and the tallies {} (S17).
- Inherited switches, all on: formula:permitted, formula:unit_count:increment_3, formula:gfa_max_m2 and its revisions, formula:addon_main_gfa_m2, formula:buildable_width_m:increment_5. The count has no switch of its own.
- compute_maxbld_scenarios_max_detail_keys: built at 50, an admin setting. It changes only the detail's length.

## 8. Commits (no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message or trailer; cite-parse.mjs:31 class)
- **O1 (orchestrator):**
- the Files line;
- queue row MB-119;
- claim MB-119, mig-340, a prereg round and loop round 92;
- the two §2.6 lines;
- plan review, then the OPT label (RR-0695);
- the MB119-RECAP card and its start-time ask;
- the GO-2 job folder gains 340 (task-496).
- **A:** prereg-MB-119-1.json alone with the task file. It holds S3 to S18's expected counts, derived by hand.
- **B:** the two red test files with the task file; red.out saved.
- **J:** MB119-RECAP (§4), on C's pinned staged patch.
- **C:** in order:
1. building-types.json;
2. compute module;
3. catalogue.js;
4. descriptor;
5. migration 340, logic_variables.json, the registry (`npm run logic-vars-docs`), logic-variable-groups.json (its generator, named by the lane before lock);
6. the version-only group;
7. the two re-pins;
8. the Spec 78 dated note (definitions §2.2, placement §2.1, the cap, gated lots by the stored row, renovation out, what is not built);
9. panel MB-119;
10. the four capture files from J;
11. loop record round-92, last.
- Before C:
- the literal scan;
- `npm run step:registry -- compute_maxbld_scenarios`;
- every R-DJ `--check`;
- step-validate --staged;
- gate --ci.
Any output that moves and is not on the Files line: STOP. #44 must PASS.
- Subject: `feat(78_optimal_lot_configuration): MB-119 the five scenario counters and the census check row (task-507)`. The DB-job paragraph is in the body.
- **After C:** the lane runs the station suite (RR-0751); output review (Observability, Reality-Check, Regression Guardian, Idempotency for the migration) in two parts with `--max-chars 110000 --ruling RR-0845`; close BUILT; fold.

## 9. Generated outputs (trap 2)
| output | writer |
|---|---|
| logic-variables-registry.md | npm run logic-vars-docs |
| logic-variable-groups.json | its generator (lane names it before lock; precedent a3bee88bd) |
| bylaw-layer2-input.json, maxbld-amendment-index.json | node scripts/generate-bylaw-layer2-input.mjs --write |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | the table_version re-bind, 7cdc9f5e9 form (lane names the writer before lock) |
| golden post, witness trace | capture script in job J |
| explained-diffs.json, recapture.json | the orchestrator, from J |
| round-92 | loop-gate.mjs, written once, last |

- Expected NOT to move, run with --check: report-v2.decl.json (seed-report-v2.mjs does not read building-types.json), catalogue-fields.json, the field inventory, Spec 133. Moved anyway: STOP.

## 10. Size (Spec 137 §7.1; RR-0844: two parts, bound 110,000, stop 200,000; captures are not exempt; loop records and lane folders are exempt)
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
| Spec 78 note | ~4,000 | guess |
| prereg + panel | ~14,200 | measured: MB-118 11,021 + 3,197 |
| code, tests and records | ~74,900; ~86,100 at +15% | calibration task-495 |
| captures | ~99,200 | measured at 7cdc9f5e9: golden 39,997, trace 26,564, explained-diffs 31,041, recapture 1,627 |

- **Part 1:** every code, test, seed, generated and record file plus recapture.json, about 87,700.
- **Part 2:** golden post, witness trace and explained-diffs.json, about 97,600.
- Each part is under 110,000. The total is about 185,300, under the 200,000 stop.
- Stop if the measured range passes 200,000 or either part passes 110,000 at file boundaries.

## 11. Risks and UNVERIFIED
- Storage over the line (ruled, RR-0843).
- The run gate may skip run 1.
- UNVERIFIED:
- whether the admin audit table draws a check row's detail object;
- the cap default against real key counts;
- the groups generator;
- the writer of the re-bind of expected-172, expected-4d and the storage gate;
- whether the review tool groups files into parts as §10 says;
- any content_sha pin beyond the grep;
- the test stack's 339 and 340 state (read at c1).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §6 re-pins: the two pins (buildingTypes sha, control-panel list) move at C only; rows per lot 419 carried from task-130; no count is moved by two commits.
2: applies, §9 table and the Files line: registry, groups file, version-only group, capture files and loop record, each with its writer; the --check list is named.
3: applies, §8: MB-119 only; the token classes are barred from every message and trailer.
4: applies, §0: head 0eac3211a; Spec 137 and rule-lists.json (task-516) cited by section or row id only; no task-503 file touched or cited.
5: not applicable, the card adds no page-table key, response field, page golden or landing-sample value anywhere.
6: not applicable, the new files are a step logic test, a migration and its infra test, none under a chk3 client component glob.
7: applies, §6 green-by-grep list and the two re-pins; any other red is STOP.
8: applies, §5: the run's own emitted rows plus the cap from the logic_variables row; test stack after J, dev after GO-2 applies 340.
9: applies, §4 and §9: explained-diffs and recapture authored by the orchestrator from J; golden and trace by the capture script; _catalog.json left out (RR-0779 item 4).
10: applies, the Files line is only in the Description; this plan refers to it.
11: applies, §8 C step 11: loop record round-92 written once, last.
12: not applicable, no UI code changes at any width; the admin row is drawn by the existing audit table.
13: not applicable, the card adds no no-value, placeholder or user-facing copy on any surface.
14: applies, §2.6 and the DESC not-in-scope list: task-130 §10 "The count: task-507", task-508 note (7), Q6's unbuilt counters and the Q3 by-law line are carried.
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
<!-- SECTION:NOTES:END -->
