# Review context for task-188 (CO.2) written 2026-12-07 by backlog-brief.mjs (round 2)

## Task
task-188 CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields (coa_form,...
status: RUNNING · milestone: m-3 · assignee: @lane-mcengine188 · labels: 1, plan:CO.2, evidence:planned, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, R04, LANE-ENGINE

## Description
type: build

What a person sees:
- Nothing new on the report page.
- The engine stores the "Can you build bigger?" answer for every lot on these types:
- the detached house, the houseplex and the house with a secondary suite (Options 1 to 4);
- the garden suite's own suite (Option 5).
- What each answer stores:
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form> (composite not_evaluated:coa_factor_unfitted:<form>), value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- Never a number, zero or a negative.
- The form words are single, multiplex, single_suite and suite.
- The page keeps its current text: "Not yet available" on Options 4 to 8 (RR-0762 D2), and "not yet estimated" on Options 1 to 3 (the page's current text, not ruled at RR-0762 D2).
- This lasts until each section's page card binds the rows (lines on task-518, task-132 and task-135).
- Those bindings are made as records after task-345 folds.
- After this card is pushed and until the dev recompute, stored records become out_of_date. That is a miss and is never served (src/lib/parcels/report-page.ts:40-50). Page text is unchanged.
- The stamps that move are catalogue and switchboard (src/lib/report-projection/project.ts:333-334), plus the shape and layer2 parts if they change.
- Lots compute live at open while the web is off (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts:22). The 100-lot first-open timing (task-524, owed before reports are switched on) is the measure of that live compute with 24 more rows; this card does not measure it.

Scope:
- Five catalogue rows on detached_house, detached_houseplex and house_with_secondary_suite: coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status (RR-0697).
- Three catalogue rows on the three garden-suite types: suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status (Q-4, answered at 131:78 and 78:1202-1203; joined task-190).
- Two declared catalogue facts, coa_factor_u (ratio) and coa_unfitted_m2 (m2).
- Each stores, under the key by_type, one value per building type: the object {not_evaluated: "coa_factor_unfitted:<form>"}. The facts hold no number until task-276.
- rows.js injects them beside the existing building-type fact injection (the M-344 precedent, rows.js:357-360). The new line uses property access only.
- evaluate-l3.mjs:455-458 already turns that object into the exact reason. No grammar change is needed.
- seed-report-v2.mjs gains a small named list of text rows, so the three word rows (coa_form, coa_status, suite_coa_status) are typed text, not number.
- Locks:
- INV-23: no as-of-right row reads a coa_ row, and the CoA size is gfa_max_m2 × u or NULL with its reason.
- Neither "applies" nor a stored number can be reached while u is unfitted.
- A reachability assertion, so a lock cannot pass over an unwired module.
- vocab.json gains layer3.not_applicable_reason = [no_coa_form, no_suite]. This is data only: no row emits these words yet (M-341, "build OWED", 69a:486).
- Named re-pins, including the work bound 1,870 → 2,190 (§3), set without a recorded timing (RR-0906, with RR-0904); the 100-lot first-open timing is owed to task-524 before reports are switched on; the 40-second rule RR-0707 stays.

Not in scope:
- The page, its words and its bindings (task-518, task-132, task-135, task-138; task-124 keeps its own words).
- The u settings, their bound and their migration (task-276). The u fit (task-262).
- Renovation CoA rows (task-191) and the sixplex row (task-195). Renovation rows read not_applicable:no_coa_form (78:1202, LC-49).
- The main-building CoA rows on the garden-suite types.
- Retiring the unused scripts/lib/maxbld-coa-tier.js (a line on task-276).
- Any grammar change, any migration, building-types.json, Spec 69a, and Spec 133 (0 bytes).
- The dev recompute. Its owner is a line on task-504 (the dev re-run card) or a new database card in task-504's form (RR-0709 item 2), named when O1 writes the queue rows. Task-496's recompute is not re-run for this card.

Dependencies:
- TASK-345. This card launches on the board head after task-345 folds (RR-0863: task-345 "before any more report or engine work").
- The order before that is: task-496's GO-2, then task-503's fold (RR-0856 1B: no push before task-503 folds), then the push, then task-345.
- TASK-94: met (folded ee19516c3). TASK-62: met (DONE).
- TASK-187 is dropped. RR-0852 (MD:4515), operator, verbatim: "just label then as dead. In milestone 1C and 1D  list the tasks remaining and do all have a lane label, priority and dependancy - also are they still relevant". No CoA row reads the headline row (INV-23).
- After task-345 this card may run beside a report card. The files they share are generated outputs, and folds go one at a time (Spec 137 §7.4).
- It may not run beside another engine card that adds catalogue rows (task-191, task-195, the Option 5 engine card). They share the catalogue, the switchboard, the sha pins and the count pins (trap 1).
- task-505 shares one test file, src/tests/customer-report-compute.logic.test.ts, on different lines (505 edits :239 and :245-248, this card :315). task-505 is held (RR-0761).

Element ids delivered: none (data only). B12 stays tagged NO TASK (data: task-188) on o1 to o5 until each section's card binds it.

Files: backlog/tasks/task-188 - CO.2-CoA-mechanism-built-once-Layer-3-catalogue-rows-for-the-five-fields-coa_form....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-123-1.json, docs/reports/panels/MF-123.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-120-1.json, docs/reports/panels/MB-120.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/bylaw/vocab.json, scripts/lib/compute/maxbld/rows.js, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts, src/tests/fixtures/layer3/increment-6/coa-rows.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reports/loop-records/1/round-93.json, scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/text-rows.json, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0696 (:3588), "1y 2y 3y 4y 5y 6y 7y ...". Item 7 (Q-COA): build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted. Item 4: a separate database card for a recompute.
- RR-0697 (:3592), "8. a 10 a". 8 (a) = Q-COAN: the size row is coa_gfa_max_m2; the other four keep the Spec 78 names.
- RR-0744 (card note), "Proceed with the big board optimization recommendation". The join of task-189 and task-190.
- RR-0863 (:4582), "We should do this before any more report or engine work".
- RR-0856 (:4538), "1 B ...". No push before task-503 folds.
- RR-0868 (:4601), "let's put TASK 132 behind TASK 345". Asked, not ruled: "can we do two engine lanes".
- RR-0707 (increment5-work-guard.logic.test.ts:3), "we still need the report to be calculated within 40 seconds".
- RR-0904 (:4700), "1". RR-0906 (:4704), confirming it: "1 was for task 188 - selecting option one". Ruled: task-188 proceeds now and raises the work bound without the recorded 100-lot first-open figure; the timing becomes a check that must pass before reports are switched on (task-524 carries it, on the real route). RR-0707 stands.
- RR-0906 replaces RR-0902's parking of task-188 (RR-0902 is at :4696).
- RR-0852 (:4515), "just label then as dead. ..." (task-187).
- LC-60 (131:90), "Every CoA form ships coa_status = not_evaluated:coa_factor_unfitted:<form>".
- Q-4 (131:78; 78:1202-1203), operator 2026-10-20: "does the COA grant variances to these suites if so then we should keep it" (answered: keep the rear-suite CoA).

## Acceptance criteria
- #1 Eight new rows and two facts in the by-law catalogue.
- #2 coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form>, value NULL.
- #3 coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- #4 Never a number, zero or a negative.
- #5 The no-borrow, INV-23, unfitted-state (never computes), reachability and text-type locks each go red on their planted case and green on the build.
- #6 Every count change is a named re-pin. The work bound becomes 2,190 by the header's derivation (397 × 5 = 1,985, × 1.10 = 2,183.5, rounded up to the next ten), set without a recorded timing (RR-0906, with RR-0904). The 100-lot first-open p95 is owed to task-524: it must be recorded on a head holding task-495 and be under 30 s (a derived figure) before reports are switched on; RR-0707's 40-second rule stays. No p95 is claimed here.
- #7 Every generator --check is green. Spec 133 is unchanged.
- #8 Nothing on the report page changes: each golden and the landing sample moves by the decl-fingerprint line only.

## Implementation Plan
#### PLAN-188-v4. task-188 (joined: task-189, task-190): the CoA answer rows per option, not evaluated until the factor is fitted
- Change note v4 (RR-0906, with RR-0904; the operator's word after launch, while lane mcengine188 had built nothing): the work bound 1,870 → 2,190 is set without a recorded timing; the §3 gate with its absent, stale and 30 s branches is removed; the 100-lot first-open timing is owed to task-524 before reports are switched on; the 40-second rule RR-0707 stays. Changed: Description :89, :104 and the rulings list; acceptance #6 and its repeat; §3; §4; the §5 table row; the §7 B bullet; the Questions line; one round-block line with its triage quote. Change note v3 is kept below as written.
- Change note v3. Folds the plan grounder's round-1 ruling, docs/reports/reviews/task-188/GROUNDER-PLAN.md (Dunlin-Rule-P188). The fold check is recorded in docs/reports/reviews/task-188/FOLD-CHECK.md. The main changes:
- the 69a note is dropped, and Spec 133 stays at 0 bytes;
- the goldens get a one-line gate;
- the acceptance wording now covers the inherited gfa status;
- the suite rows have one status, and the no_suite carry is struck;
- the word rows are typed text and are locked against ever computing;
- the rows.js line adds no literal (by_type);
- the catalogue bands are split;
- the work bound is 2,190 under a gate with its absent, stale and 30 s branches (the gate is removed in v4 by RR-0906);
- cites are corrected, and exact commands are given.
- Change note v2 (kept): folded grounder items 1 to 9. The retirement was dropped. Route R2 was replaced by the fact pattern. The size row was stated plainly. The three sha pins were named. The form word moved into the catalogue. Part 0 was corrected. The ids are real. The vocab words are data only.
- Lane: engine. Type: build. Execution provider: claude.

#### 0. Head and order
- Launch on the board head after task-345 folds. The order before it is GO-2 (task-496), then task-503's fold, then the push, then task-345 (RR-0856 1B, RR-0863).
- Re-read every base at the launch head: rows 154, switchboard 200, determinism 373, the core rows 419, work measured 1,865, bound 1,870, the three seed sha pins (layer3-catalogue.logic.test.ts:32), and W1 (evaluated_per_lot 1,100, runner_calls_per_lot 5,000; increment5-work-guard.logic.test.ts:19), which is reported at launch. If any differs, STOP and re-derive §5.
- Re-read each cited rule line at launch: 131:78, 131:90, 78:1198-1205, 78:1244, 78:1246-1251, 78:1257, 78:1259, 78:1502 and 69a:486. Differing text is a STOP.
- At launch, regenerate the shared generated outputs from the board head (each --check of §6 green at launch). A fold that finds them moved restarts §6.
- No running engine card may add catalogue rows at the same time (Dependencies).

#### 1. Rules quoted first
All line hints are at board head ad881c008.
- RR-0696 item 7: "build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted". This supersedes the one-increment-at-a-time order of plan-protocol.md:32 for these rows.
- LC-60 (131:90): "Every CoA form ships coa_status = not_evaluated:coa_factor_unfitted:<form>". LC-60 rules coa_status only. Extending it to coa_form and coa_factor is this plan's own reading of RR-0696 item 7 and 78:1198 (derived).
- M-65 form map (78:1198, 78:1246-1250). The letters are D detached_house → single; H and S, the houseplex → multiplex; 2 house_with_secondary_suite → single_suite.
- The suite form word is suite. The authority is 131:78 and 78:1202-1203 (Q-4 answered 2026-10-20), not the question text at 78:1259. It is a ruled word, not a letter of the M-65 map.
- The kept Spec 78 names:
- coa_form, "text single / single_suite / multiplex" (78:1198);
- coa_factor (78:1199);
- coa_increment_sqm (78:1201);
- coa_status (78:1202);
- registry list "coa_form, coa_factor, coa_gfa_sqm, coa_increment_sqm, coa_status" (78:1244).
- INV-23 (78:1257, :1502): "no coa_* field feeds total_gfa_sqm, is_headline or any as-of-right field".
- M-341 (69a:486): "Layer 3 not-applicable reasons are a closed list." RULED 2026-10-22, build OWED.
- M-344 fact injection precedent (rows.js:357-360), a precedent and not a licence. The new facts hold no number until task-276.
- R-KM no exception paths (124a:1029).
- Changing an oracle case is a ruling (MCBYLAWS-QUEUE.md:107).
- Size: Spec 137:209.

#### 2. What is built
#### 2.1 Facts (catalogue "facts", appended)
- coa_factor_u: unit ratio.
- coa_unfitted_m2: unit m2.
- Each fact carries a per-type value map under the named key by_type:
- detached_house {not_evaluated:"coa_factor_unfitted:single"};
- detached_houseplex {…:multiplex};
- house_with_secondary_suite {…:single_suite};
- the three garden-suite types {…:suite}.
- No existing fact carries a per-type key. The existing fact keys are id, unit, source, flags, bounds_lv and needs_l2. So the generic line changes no stored value of any existing row.
- validateCatalogue reads a fact only for its name and unit (catalogue.js:57) and for bounds_lv and needs_l2 (catalogue.js:368-373), so an extra by_type key passes.
- The form word lives in the catalogue, not in building-types.json, so building_types_sha does not move.
- The rows.js line, written beside :360:
- Property access only. It adds no string and no number literal: arm L counts each repeat against the 68-string baseline (literal-scan.mjs:102-108). It adds no typeof test.
- It uses the existing isObject (rows.js:25) and has (rows.js:29) helpers and the named decl key by_type.
- A declared fact whose by_type is an object holding an object for inputs.buildingType gets that value.
- For an unmapped type or a non-object value, the line leaves the fact absent. An absent fact reads missing_input and fails closed, and the evaluator already fails closed on a null reason (evaluate-l3.mjs:457).
- Spread order lets the map override a caller facts entry.
- It names no CoA word.
- literal-allow.json is not edited.
- FIRST THING THE LANE PROVES, at commit C:
- The proof checks that validateCatalogue, the catalogue schema and lexicon checks, and literal arm L accept the new fact key and the rows.js line. Arm L shows zero excess on rows.js.
- The probe is a throwaway edit, reverted before C commits.
- It adds one test with a numeric stub fact: ratio × m2 gives m2 (dsl.mjs:521). This is a test only. The product is never run until task-276, because the evaluator returns the not_evaluated reason before combining units.
- If any check refuses: STOP. There is no other route without a ruling.

#### 2.2 Rows
- Eight expr rows, increment "6", appended after row 153, one formula switch each.
- Rules: ["M-65","LC-60","INV-23"]. Clauses: 10.20.40.40(1), the AOR clause of gfa_max_m2. Whether the clause cell is accepted is proven at C, else STOP.
- example_ids come from the new key.

| id | types | unit | expression | what it reads |
|---|---|---|---|---|
| coa_form | 3 principal | ratio (typed text in the report, §2.6) | coa_factor_u | the fact only |
| coa_factor | 3 principal | ratio | coa_factor_u | the fact only |
| coa_gfa_max_m2 | 3 principal | m2 | gfa_max_m2 × coa_factor_u | gfa_max_m2 AND the fact |
| coa_increment_sqm | 3 principal | m2 | coa_gfa_max_m2 − gfa_max_m2 | both |
| coa_status | 3 principal | ratio (typed text, §2.6) | coa_factor_u | the fact only |
| suite_coa_gfa_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_increment_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_status | 3 garden | ratio (typed text, §2.6) | coa_factor_u | the fact only |

- What each row stores (note (c)):
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form> (composite not_evaluated:coa_factor_unfitted:<form>), value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- The propagated status wins. arith ranks not_buildable first, then not_evaluated (evaluate-l3.mjs:66-71). A non-positive gfa becomes not_buildable on an envelope row (rows.js:415).
- Never a number, zero or a negative.
- The stored columns are status and reason without a prefix (rows.js:153-157). coa_form carries its word only in the reason. This is a recorded limit; it does not mean the form is unknown.
- The suite size rows READ NOTHING but the fact. The suite AOR is the split output suite_gfa_sqm, which is not a catalogue row (building-types.json split.outputs). Task-276 (CO.6) rewrites them.
- suite_coa_status stores not_evaluated:coa_factor_unfitted:suite. This is the single suite status (LC-60, 131:78). no_suite stays data only.
- The word rows (coa_form, coa_factor, coa_status, suite_coa_status) and the suite rows read only the facts.
- Task-276 and CO.6 replace these expressions in the same commit that fits u.
- The same line is repeated in the MB-120 prereg and in the Spec 78 note.
- Storage:
- Every row has value NULL with status and reason. A computed gfa_max_m2 gives not_evaluated with a reason, and an inherited not_buildable needs no reason. This satisfies 309:28 (value) and 309:41-42 (checks) with no schema change.

#### 2.3 Switchboard
- +8 formula rows, appended at 200 to 207, state on, with the ruling field in the form at switchboard.json:74-76.

#### 2.4 vocab.json
- layer3.not_applicable_reason = [no_coa_form, no_suite].
- Data only: M-341 (69a:486) names the words and the key. It is RULED, build OWED.
- No row emits them yet. The no_suite emission is homed on task-276 (an orchestrator line, see Orchestrator items).
- coa_factor_unfitted is already carried at vocab.json:473 (scenario_not_evaluated_reason). It is not added at field level, since nothing reads vocab.json:474.

#### 2.5 Spec note (prior text kept), in Spec 78 only
- Spec 78: one dated note, a separate line after :1244. The lines at :1244 and the rear-suite row that spec-notes-1b.logic.test.ts:196-217 reads are not edited. The note records:
- RR-0697: the size row is coa_gfa_max_m2, the same quantity as coa_gfa_sqm. RR-0697 covers the five principal rows. The suite names suite_coa_gfa_sqm, suite_coa_increment_sqm and suite_coa_status are Spec 78's own (78:1203-1205).
- The kept names are quoted from 78:1198-1202 and :1244.
- The rows and facts are data. The facts' source text is "catalogue per-type map (task-188)", recorded beside the M-344 precedent (rows.js:357-360).
- The suite size rows read only the fact until CO.6.
- Task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u.
- 78:1251 and :1259 are stale against 131:78; the note records them and edits neither.
- M-341 stays build OWED. A 69a note is made by the card that emits the words.
- The display word for no_coa_form and no_suite is owed by whichever row first emits them.
- Spec 69a is not edited. A 69a note would move Spec 133: generate-bylaw-handbook.mjs:128 prints the dated-note count on each rule line, and M-341 carries none at 133:1264. If the lane finds a gate that requires a 69a note: STOP.
- Spec 133:
- It is unchanged, 0 bytes moved. It is at 139,949 against 140,000 (122_split_manifest.json:69).
- The generator reads the registers 69a and 131 and only checks that Spec 78 exists (generate-bylaw-handbook.mjs:136-147).
- Its --check runs as the last generator of D, after the Spec 78 edit. If it would move: STOP.

#### 2.6 Word-row typing (seed-report-v2.mjs)
- The generator types a non-status row by its unit (seed-report-v2.mjs:75-76, :114, and rowType :127-130). So the ratio rows coa_form, coa_status and suite_coa_status would publish as number, against 78:1198 and :1202, which say text.
- Add a small named text-row list, read by both typeOfRow and rowType, holding those three ids.
- coa_factor stays payload only (PAYLOAD_ONLY, seed-report-v2.mjs:142).
- The :235-237 pending suite_coa_* entries stay as they are. The seed-report-v2 --check at B and at the end gate proves it; any move is a STOP.

#### 3. Work guard (note (a))
- +24 stored rows on A0175's six types (5 × 3 + 3 × 3): 373 → 397. W3b: 397 × 5 = 1,985.
- Quote the header at launch (increment5-work-guard.logic.test.ts:8-9: "1,695 x 1.10 = 1,864.5, rounded up" to 1,870). If the rule is not × 1.10: STOP.
- No timing is read to set the bound, so a missing or stale timing record has no path in this card. By the operator's word (RR-0906, with RR-0904) the bound is re-set now, without a recorded 100-lot first-open timing; RR-0906 replaces RR-0902's parking of task-188.
- The re-pin, counts and not time (increment5-work-guard.logic.test.ts:3):
- bound = measured stored rows × runs × 1.10, rounded up to the next ten (the header form: 1,864.5 gave 1,870);
- 397 × 5 = 1,985, 1,985 × 1.10 = 2,183.5, so 2,190;
- measured text 1,985; room 205 row-runs (41 stored rows).
- The room is written in the header with the old and new bound and the derivation, in the MB-117 form (:12-13), and the re-pin comment at :20 records them too.
- The 100-lot first-open timing is owed to task-524 and is not done here: before reports are switched on it must be recorded, on the real route, on a head holding task-495, and be under 30 s (the derived figure below). RR-0707's 40-second rule stays named.
- What the lane writes at commit D in increment5-work-guard.logic.test.ts. A new header entry after :13, in the MB-117 form: MB-120 (task-188, named re-pin; RR-0906, with RR-0904) · measured text refreshed: 397 x 5 = 1,985 (+24: the eight CoA rows on A0175's six types); bound 1,870 -> 2,190 (1,985 x 1.10 = 2,183.5, rounded up to the next ten; 205 row-runs of room, which is 41 more stored rows on A0175's six types); counts, not time: set WITHOUT a recorded 100-lot first-open timing; that timing is owed to task-524 (it carries O3; task-496 never did), to be recorded on a head holding task-495 and under 30 s (derived: RR-0750 item 2's 35 s less 5 s) before reports are switched on; RR-0707's 40 s stays. The :20 line becomes W3 = { runs: 5, rows_times_runs: 2_190, measured: 1_985 }, and its comment starts with the short form, followed by the existing history: 397 stored rows (A0175, six types) x 5 runs after MB-120 (+24: the eight CoA rows; bound 1,870 -> 2,190 set without a recorded first-open timing, owed to task-524 before reports are switched on; RR-0906). Neither line claims a p95; the word measured is used only for stored-row counts. The MB-116 entry at :10-11 stays as history.
- If task-524's p95 is 30 s or more, the orchestrator reports it as a report-speed question against the 40 s line (RR-0707) before reports are switched on; this card does not wait for it.
- Decision, logged under the six-criteria rule and not asked (MORNING-DECISIONS.md:820, RR-0839): the 30 s figure is derived, not ruled. The check list ends at 35 s (RR-0750 item 2), less a 5 s margin. It is now the pass line of task-524's timing; the timing's place before reports are switched on is the operator's word (RR-0906, with RR-0904).

#### 4. Data source and when it holds a value (trap 8)
- The facts are catalogue data, read at run time from layer3-catalogue.json through the rows.js by_type line. They never hold a number until task-276 replaces them, in the same commit that fits u.
- coa_gfa_max_m2 and coa_increment_sqm also read gfa_max_m2 of the same run. Where it is computed, they store not_evaluated:coa_factor_unfitted:<form>. Otherwise they store its status (§2.2).
- The other six rows always store not_evaluated:coa_factor_unfitted:<form>, value NULL. Nothing is derived at read.
- Until the dev recompute, stored records are out_of_date. That is a miss, never served (report-page.ts:40-50). The page text is unchanged. Lots compute live at open while the web is off (maxbld-web.ts:22).
- The stamps that move are catalogue and switchboard (project.ts:333-334), plus the shape and layer2 parts if they change. The 100-lot first-open timing (task-524, owed before reports are switched on) is the measure of the live compute with 24 more rows; this card does not measure it.
- The recompute owner is a line on task-504 or a new database card in its form, named at O1 (Not in scope).

#### 5. Tests first (commit C red, then D green)
New test coa-mechanism.logic.test.ts (SPEC LINK Spec 78 P5.10a; 131 LC-60). Its fixture coa-rows.json is a hand key, never an engine run.
- K1, the hand key, per note (c). Each principal type × 5 rows and each garden type × 3 rows store status not_evaluated, reason coa_factor_unfitted:<own form>, value NULL.
- Never borrowed: a planted multiplex word on house_with_secondary_suite is red.
- For both coa_gfa_max_m2 and coa_increment_sqm there are three planted gfa_max_m2 cases: not_buildable, not_evaluated and computed. Each gives its exact stored status, value NULL, never 0, and coa_status stays unfitted.
- coa_form, coa_factor, coa_status and suite_coa_status never store status computed or a non-NULL value.
- K2 runs runAllRows on the real catalogue over golden-25. It covers at least one lot per principal type and one per garden type.
- It asserts status not_evaluated, the exact reason coa_factor_unfitted:<form>, and value NULL wherever gfa_max_m2 is computed.
- It lists the size-row status per lot and type.
- It includes at least one principal lot whose gfa_max_m2 is not_buildable. The lane names that lot from the golden-25 key at C.
- The garden key lines: suite_coa_status per garden type reads the suite word.
- L1 (INV-23, first half): no non-coa_ row expression in the real catalogue references a coa_* or suite_coa_* row, or either fact. A planted gfa_max_m2 copy reading coa_increment_sqm is red.
- L2 (INV-23, second half):
- coa_gfa_max_m2's expression is exactly gfa_max_m2 × coa_factor_u. A planted addon_main_gfa_m2 × coa_factor_u, or a literal, is red.
- suite_coa_gfa_sqm and suite_coa_increment_sqm reference only coa_unfitted_m2. This is a shape test only, stated as such: they read no AOR yet. A planted extra reference is red.
- L3 (the unfitted state; "applies" and any number unreachable):
- Every by_type value of both facts on the real catalogue is a {not_evaluated} object (the object-shape lock), and no row or revision reads lv(u_*).
- The three suite rows and the four word rows reference only the facts.
- A planted number for one type's coa_factor_u turns that size row computed: red.
- L3 is scoped to the unfitted state. Task-276 amends L3 in the same commit that fits u.
- R1 (reachability):
- Every row L1 to L3 check is one that runAllRows (rows.js) materialises for its types. A lock fed an id with no materialised row fails. Planted: delete one CoA row from the catalogue → red.
- R1 also checks that a caller-supplied coa_factor_u is ignored (the map overrides it), and that an unmapped type reads missing_input (planted: a type with no map entry, red).
- V1: layer3.not_applicable_reason equals [no_coa_form, no_suite] (a data lock).
- T1, the generated-type lock: in the generated catalogue-fields.json, coa_form, coa_status and suite_coa_status have type text.
- C also holds the §2.1 proof: the validator and arm L zero-excess on rows.js, the throwaway probe reverted, and the stub-fact ratio × m2 test.
- C is refused at K1, L1, L2, L3, R1, V1 and T1. Save red.out.
- Exact command, for C and again at D: npx vitest run src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts. At C, red.out keeps the failing lines. At D, the PASS line to capture is "Test Files  1 passed (1)".

Re-pins (named; bases re-read at launch, STOP if different):

| file | value |
|---|---|
| layer3-catalogue.logic.test.ts:126 | rows 154 → 162 (154 + 8) |
| layer3-catalogue.logic.test.ts:129-131 (bands) | keep the i ≥ 150 band bounded to i < 154 (exactly house_with_secondary_suite); new band rows 154-158 = coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status on the three principal types; new band rows 159-161 = suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status on the three garden types; each asserts exact ids, increment '6' and its own type list |
| layer3-catalogue.logic.test.ts:32 (three seed sha pins) | catalogue and switchboard re-computed; buildingTypes asserted unchanged |
| switchboard.logic.test.ts:41 and its title | 200 → 208; the 208 switchboard ids asserted by name |
| determinism.logic.test.ts:76-77 and its title | 373 → 397 (5 × 3 + 3 × 3 = 24) |
| customer-report-compute.logic.test.ts:315 | 419 → 443 (+24) |
| runner-plan.logic.test.ts:116, :143, :144 | 2 × 419 → 2 × 443 |
| runtime-loader.logic.test.ts:122 | 25 × 419 → 25 × 443 |
| increment5-work-guard.logic.test.ts:8-13, :20 | §3 (2,190, set without a recorded timing; timing owed to task-524) |

- Green by grep (any other red is a STOP):
- scenario-census (it reads permitted and the principal row only);
- golden-25;
- increment5-fitted-family;
- increment5-fitted-pitched P7 (appended rows);
- the D-3 scope guard;
- coa-tier.logic (untouched);
- src/tests/spec-notes-1b.logic.test.ts (the Spec 78 note is a separate line after :1244);
- src/tests/surfaces/new-row-zero-code.golden.test.ts (FE-24). The rows reach the page only when task-518, task-132 or task-135 declares them.
- Exact command at D: npx vitest run followed by the files of the table above and the green-by-grep list. PASS line: "Test Files  N passed (N)" with no failed.

#### 6. Generated outputs
Each --write is followed by its --check. A non-zero exit restarts the sequence. One end gate runs all checks once more before the loop record.

| output | generator and exact command |
|---|---|
| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write, then --check |
| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write, then --check |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | hand-edit of inputs.table_version only (the tree hash checked at coa-scorecard.mjs:558-574), every other byte equal, else STOP; then the --check commands |
| catalogue-fields.json, report-v2.decl.json | node scripts/surfaces/_schema/seed-report-v2.mjs --write, then --check (+8 fields; presentation and rulings byte-equal, else STOP) |
| schema md / json / types | node scripts/analysis/report-schema.mjs --write, then --check |
| web_landing.sample.json and the 104 goldens | npx tsx scripts/surfaces/report-capture.ts and npx tsx scripts/surfaces/report-page-capture.ts (the named writers), each then with --check; gated below |
| field inventory md / json | listed, expected unchanged: node scripts/analysis/report-fields.mjs --check only; non-zero is a STOP |
| maxbld-field-lineage.json | expected unchanged: node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check only; non-zero is a STOP |
| row-labels.json | listed, expected unchanged (an authored input; labels owed are not a finding) |
| 133_bylaw_handbook.md | node scripts/generate-bylaw-handbook.mjs --check only, 0 bytes, the last generator of D (§2.5) |
| loop record round-93 | loop-gate.mjs, written once, last |

- The table_version order (integration#3):
- catalogue, switchboard, vocab final;
- --write and --check of layer2-input and amendment-index;
- the hand re-bind of the three files;
- the --check commands.
- The coa-expected files match mcbylaws/protected-paths.json:38 (coa-expected/**). Their edit needs the owner's y. protected-paths.json has no entry naming docs/reports/storage-gates/MB-27L2-G-STOR.json at the head; the lane re-checks the list at launch.
- Declared fields:
- The eight rows are switched on, so they are declared fields now (136:121).
- They enter catalogue-fields.json as status planned (seed-report-v2.mjs:114), as detail rows. None is listed in row-presentation.json; the lists ship empty for them.
- The seed-report-v2 --check is the GEN-ROW-NO-LABEL run. Labels owed are not a finding.
- The end gate runs the report-field arm if the loop gate carries it.
- Golden gate (the two writers kept):
- Each golden and the landing sample moves by exactly one line, the scripts/surfaces/_schema/report-v2.decl.json fingerprint (the line that moved in commit 7441fe00f; e.g. entered.admin.json:3248, web_landing.sample.json:5822).
- Any other changed line is a STOP and a page change against acceptance #5.
- The lane checks this with git diff --stat and git diff on the fixture dirs and the sample before the --check runs.
- Witness chain only:
- rows.js and the catalogue are in the descriptor's fingerprint_inputs (descriptor :145-156) but not among task-507's four witness-fingerprinted files (task-507 card §4). So no witness recapture is owed.
- The goldens' decl-fingerprint line is a separate matter, covered by the golden gate above.
- The lane re-checks computeSourceFingerprint at launch. If a witness recapture is owed: STOP.

#### 7. Commits
- O1, the orchestrator: the Description; the queue rows MB-120 and MF-123; the claims (round ids for the MF and MB preregs, and round-loop1-93 before launch); the recompute owner line (task-504 or a new database card); the dependency edits; plan review; then OPT (RR-0695).
- A: prereg-MF-123-1.json and MF-123.json, with the task file. `docs(135_mcfrontend_decisions_register): MF-123 prereg and panel record (task-188 commit A)`
- B: prereg-MB-120-1.json alone, with the task file.
- Its rules[] holds RULED rows only (R-KG).
- It carries the expected moves: K1, K2, the eight rows, the counts and the work bound 2,190, set without a recorded timing, with the 100-lot first-open timing owed to task-524 before reports are switched on. It also carries the line that task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u.
- The seed-report-v2 --check runs green here.
- `docs(69a_mcbylaw_register): MB-120 prereg 1, committed alone with the task file (task-188)`
- C: the red tests, the fixture and the §2.1 proof. Refused at K1, L1, L2, L3, R1, V1 and T1; red.out saved.
- D, in this order:
- catalogue (facts, rows) → switchboard → rows.js → vocab → seed-report-v2.mjs text-row list;
- the Spec 78 note → re-pins;
- the §6 generators in order;
- the lane writes a 5-10 item PASS or FAIL list against the actual diff (00_engineering_standards.md:288);
- the end gate (all --check once more, the green run);
- the Spec 133 --check, the last generator;
- the panel → the loop record, last.
- `feat(78_optimal_lot_configuration): MB-120 the CoA answer rows per option, not evaluated until the factor is fitted (task-188)`
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token in any subject or trailer.
- The process lines of task-189 and task-190 (acceptance #1 to #8 of each) are covered here:
- #1 prereg committed alone: B.
- #2 failing tests in the plan: §5.
- #3 write_scope in the brief: O1.
- #4 plan panel with the lens set: O1 plan review.
- #5 fold validated by a grounder: O1 plan review and FOLD-CHECK.md.
- #6 red first, then green: C then D.
- #7 output panel record with the work: D panel and the output review.
- #8 McFrontend queue row first: O1 (MF-123) and A.
- Pushes are not this card's. They are the operator's and the push station's (Spec 137 §7.5).
- Then: the station suite (RR-0751), the output review, a separate grounder, close BUILT, fold.

#### 8. Report-line table

| id | read by | binding card |
|---|---|---|
| coa_status, coa_gfa_max_m2, coa_increment_sqm on detached_house | o1, o2 "Can you build bigger?" | task-518 |
| the same on detached_houseplex and house_with_secondary_suite | o3, o4 | task-132 |
| suite_coa_* on the garden types | o5 | task-135 |
| coa_form, coa_factor | the See details lineage only (payload) | the same cards |
| renovation options o6 to o8 | none: renovation rows are task-191 | task-138 binds nothing from this card |

- All eight are detail rows; none is a headline row.
- The per-form display words are owned by task-518, task-132 and task-135. report-presentation.json status_text carries the bare key and the suite key only (:25, :28). It is not edited now.

#### 9. Size (GUESS; task-130 ran +5 to +15%)
- Part 1, about 63,000: seeds 13,500; rows.js 1,500; seed-report-v2.mjs 1,000; vocab 800; test and fixture 38,000; Spec 78 note 8,000; labels 0 (listed only).
- Part 2, about 54,000: re-pins and pins 24,000; declaration group 12,000; version-only 5,000; preregs and panels 13,000.
- Total about 117,000. STOP at D over 160,000.

#### 10. Carried from task-189 and task-190
- Carried:
- the per-form rows (never borrowed);
- the golden-25 key lines (K2), including the garden-type lines;
- the suite rows on the garden types, storing not_evaluated:coa_factor_unfitted:suite (§2.2).
- Their acceptance lines are the card's. Their process lines are covered by §7.
- Dropped, each to a named home:
- the suite AOR read and the no_suite emission: task-276 (CO.6; an orchestrator line on task-276);
- the page words: the section cards;
- Spec 78 :1251 and :1259 are stale against 131:78. They are not edited; the Spec 78 note records them.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: D moves every count once; a second engine card that moves the same counts may not run beside it (Dependencies); a moved base is a STOP.
2: applies, §6 and the Files line: every generated output with its writer and exact command; seed-report-v2.mjs itself is on the Files line.
3: applies, §7: ids MB-120 and MF-123 only; the token classes stated.
4: applies, §0: launch head after task-345 folds; every base and cited rule line re-read; no line cited in a running lane's file.
5: not applicable, this card adds catalogue rows only and no key to scripts/surfaces/_schema/report-page.json.
6: not applicable, this card adds and edits no client component file under any chk3 glob.
7: applies, §5 table and the green-by-grep list (spec-notes-1b, new-row-zero-code).
8: applies, §4.
9: applies, §6: the goldens and the landing sample are written by the two capture scripts under the one-line golden gate.
10: applies, the Files line is in the Description only.
11: applies, §7: round-93 is written once, last.
12: not applicable, this card changes no page layout at 375px, tablet or desktop width.
13: applies, the Description: page text unchanged ("Not yet available" on o4-o8 by RR-0762 D2; "not yet estimated" on o1-o3 is the page's current text); stored reason LC-60.
14: applies, §10 and Not in scope (OPT-LANE-ENGINE.md §4 and §6 items).

Acceptance:
- Eight new rows and two facts in the by-law catalogue.
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form>, value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- Never a number, zero or a negative.
- The no-borrow, INV-23, unfitted-state (never computes), reachability and text-type locks each go red on their planted case and green on the build.
- Every count change is a named re-pin. The work bound becomes 2,190 by the header's derivation (397 × 5 = 1,985, × 1.10 = 2,183.5, rounded up to the next ten), set without a recorded timing (RR-0906, with RR-0904). The 100-lot first-open p95 is owed to task-524: it must be recorded on a head holding task-495 and be under 30 s (a derived figure) before reports are switched on; RR-0707's 40-second rule stays. No p95 is claimed here.
- Every generator --check is green. Spec 133 is unchanged.
- Nothing on the report page changes: each golden and the landing sample moves by the decl-fingerprint line only.

Questions: none (grounder ruling Dunlin-Rule-P188, note (i): the 30 s figure under MD:820 and RR-0839, now task-524's pass line; the bound set without a recorded timing by the operator's word RR-0906, with RR-0904, which replaces RR-0902's parking of task-188; Q-4 answered at 131:78; the rounding by the header form; Spec 133 choice (a); word-row typing by 78:1198 and :1202).

Plan review round 1: 73 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-188/GROUNDER-PLAN.md; triage docs/reports/reviews/task-188/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded Any other changed li
plan-compliance-agents-s5-1to3#2 MED folded Re-read each cited r
plan-compliance-agents-s5-1to3#4 MED folded Task-496's recompute
plan-compliance-bylaw-133-p1#2 MED folded The propagated statu
plan-compliance-bylaw-133-p1#3 MED folded Each golden and the
plan-compliance-bylaw-133-p1#5 MED folded no_suite stays data
plan-compliance-bylaw-133-p2#2 HIGH folded Spec 69a is not edit
plan-compliance-bylaw-133-p2#5 MED folded 397 × 5 = 1,985, 1,9
plan-compliance-bylaw-133-p3#1 HIGH folded the suite rows on th
plan-compliance-bylaw-133-p3#2 MED folded Where it is computed
plan-compliance-inc-1#1 HIGH folded Golden gate (the two
plan-compliance-inc-1#2 HIGH folded the suite AOR read a
plan-compliance-inc-1#3 MED folded The recompute owner
plan-compliance-ms-1#1 HIGH folded This is the single s
plan-compliance-ms-1#4 MED folded Quote the header at
plan-compliance-ms-1#5 MED folded - [ ] #8 Nothing on
plan-compliance-plan-protocol#3 MED folded At C, red.out keeps
plan-compliance-step-132#1 HIGH folded The generator reads
plan-compliance-step-132#3 HIGH folded (the line that moved
plan-compliance-step-132#4 MED folded The dev recompute. I
plan-compliance-step-132#5 MED folded - [ ] #3 coa_gfa_max
plan-compliance-surface-136#1 MED folded The eight rows are s
plan-engineering-eng-all#2 MED folded K2 runs runAllRows o
plan-error-paths#1 MED folded For both coa_gfa_max
plan-error-paths#2 MED folded It asserts status no
plan-error-paths#3 MED folded an unmapped type rea
plan-error-paths#5 MED folded No timing is read to
integration#1 HIGH folded It is unchanged, 0 b
integration#2 MED folded arm L counts each re
integration#3 MED folded hand-edit of inputs.
integration#4 MED folded arith ranks not_buil
integration#5 MED folded So the ratio rows co
reality-check#1 HIGH folded T1, the generated-ty
reality-check#2 HIGH folded coa_form, coa_factor
reality-check#3 MED folded The stored columns a
reality-check#4 MED folded A non-positive gfa b
reality-check#5 MED folded That is a miss and i
regression#1 HIGH folded The room is written
regression#2 HIGH folded It includes at least
regression#3 MED folded Spread order lets th
regression#4 MED folded keep the i ≥ 150 ban
regression#5 MED folded M-341 stays build OW

## Implementation Notes
2026-11-19 (BL-R7b, draft-20): self-fold resolved from the snapshot. sequence.json CO.2 entry reads 'Replaces SL-COA-LOCK' and the fold line 'FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))' is the fold of the lock item SL-COA-LOCK into CO.2; CO.2 is the target, not a folded task. CO.2 stays its own task (docs/reports/plan-import/raw/2026-11-19/sequence.json#CO.2; import report 2026-11-19-import-report.md:122).

DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays its own engine card with task-189. Until it lands the build-bigger field on the report shows Not yet available.

DATED NOTE 2026-12-02 (board record by the orchestrator): Q-COA and Q-COAN are RULED. RR-0696 item 7, operator, verbatim '7y': build the CoA answer rows now, each option showing Not yet evaluated until the CoA factor is fitted (~/Buildo-scratch/lanes-20261117/inc-plan/coa/SITTING.md:24 option (a)). RR-0697, verbatim '8. a 10 a': item 8 (a): the size row is coa_gfa_max_m2, the other four keep the Spec 78 names, and Spec 78 records the mapping to coa_gfa_sqm (SITTING.md:25 option (a)).

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the Committee of Adjustment answer per option (the rest of task-124 is named beside it). Joined into it: task-189, task-190 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md sections 4 and 6, from lines 241 and 324 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all four of the planner's questions answered or dropped (RR-0694, RR-0864, RR-0867; Spec 137 rule 9 and RR-0696 item 4; LC-60; RR-0839) and found nine plan defects, all folded in v2; the module retirement and the grammar route are out (~/Buildo-scratch/lanes-20261207/mcengine188/grounder-planner-check.txt, grounder-work-guard.txt and planner-handback-v2.txt). Planning only: this card launches after task-345 folds (RR-0863).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v3 posted, the fold of plan review round 1 (docs/reports/reviews/task-188/GROUNDER-PLAN.md). The plan grounder's fold check step 1 passed on conditions B1 to B8, all applied by the planner; no question for the operator. Posted on the operator's word of 2026-12-07 (RR-0894 list, 'Do all these tasks'). Next: the grounder's triage, the round record, the fold check on the posted text. Launch order unchanged: after task-345 folds unless the operator rules otherwise; the 100-lot timing check on dev with the operator present comes before the build.

DATED NOTE 2026-12-07 (board record by the orchestrator): the dependency edge to task-187 is removed; task-187 carries the dead label (RR-0852) and the plan's Dependencies text already says it is dropped. Flagged by the plan grounder Dunlin-Rule-P188 at the triage step as the orchestrator's edit.

2026-12-07 taken on the board at lane launch (lane mcengine188, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine188, branch wf2/mcengine188), RR-0240

DATED NOTE 2026-12-07 evening (board record; RR-0904, operator, verbatim: "1"; RR-0906, operator, verbatim, confirming it: "1 was for task 188 - selecting option one"): task-188 proceeds now and raises the work bound 1,870 → 2,190 without the recorded 100-lot first-open figure. The timing becomes a check that must pass before reports are switched on; task-524 carries it, measured on the real route. RR-0906 replaces RR-0902's parking of task-188; the 40-second rule RR-0707 stands. The §3 gate and acceptance #6 of PLAN-188-v3 are set aside by this word (PLAN-188-v4). The grounder's note (a) at docs/reports/reviews/task-188/GROUNDER-PLAN.md:114 stays as history. Lane mcengine188 had built nothing. Next: a grounder re-read of the changed text and a re-stamp of GROUNDER-PLAN.md and FOLD-CHECK.md (RR-0359), then the lane merges this named board commit.

2026-12-07 lane mcengine188, session 2 (stage 2): board commit ec9039cf9 merged (28e059388, plan v4). Launch bases re-read at 28e059388 and equal to the plan: catalogue rows 154 (facts 27), switchboard 200, determinism 373, customer compute 419, runner-plan 2 x 419, runtime-loader 25 x 419, work guard W3 runs 5, bound 1,870, measured 1,865, W1 evaluated_per_lot 1,100 and runner_calls_per_lot 5,000, header :8-9 '1,695 x 1.10 = 1,864.5, rounded up'; the cited rule lines 131:78, 131:90, 78:1198-1205, :1244, :1246-1251, :1257, :1259, :1502 and 69a:486 read as the plan quotes them; every section 6 --check green at launch; coa-expected/** protected (mcbylaws/protected-paths.json:38), no entry names MB-27L2-G-STOR.json; the witness fingerprint reads the step, descriptor, notes and compute files only (witness-chain.mjs:170-181), so rows.js and the catalogue owe no recapture. Commit A: prereg-MF-123-1.json (round 256, claimed in ~/Buildo-scratch/ids/round-256) and docs/reports/panels/MF-123.json.

2026-12-07 commit B: prereg-MB-120-1.json (round 257, claimed in ~/Buildo-scratch/ids/round-257), increment 1 (the revert-round increment, as prereg-MB-119-2.json), rules M-65, LC-60 and M-341 (RULED register rows only; the Spec 78 invariant 23 is carried by the rows, the card and the tests, not as a rules token: not a register row, the prereg-MB-117-2.json lesson). Every CoA total copied by script from prereg-MB-119-2.json. It carries the expected moves (K1, K2, the eight rows, the counts, the work bound 2,190 set without a recorded timing, the timing owed to task-524 before reports are switched on) and the line that task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u. Deviation recorded for the output grounder (plan section 5 K2, prior plan text kept): no golden-25 principal line has a not_buildable gfa_max_m2 (an engine probe over the 25 lots and three principal types: 72 computed, 3 not_evaluated on A0166 unlimited_in_arithmetic; expected.jsonl holds no not_buildable), so the K2 not_buildable line is A0175 with its frontage planted at 3 m, which the engine turns not_buildable on all three principal types; A0166 is the K2 not_evaluated line.

2026-12-07 commit C (red attempt): the new test coa-mechanism.logic.test.ts (K1, K2, L1, L2, L3, R1, V1, T1, the catalogue checks and the stub product) and its hand key src/tests/fixtures/layer3/increment-6/coa-rows.json, staged alone with the task file before any seed or code edit; the section 2.1 proof was run first as a throwaway: the build files staged and the McBylaws gate run with --staged gave no arm L verdict on rows.js (zero excess) and failed only on the loop record not yet written; validateCatalogue on the edited seeds returned [] (lane folder probe/armL-staged.out); the files were then restored from HEAD by git show for the red attempt.

2026-12-07 STOP at commit D (lane mcengine188, stage 2; prior plan text kept): the red attempt C was refused by the related run, 14 failed and 2 passed of 16 (the L1 no-read lock and one more are green on the parent by design; their plants are red) (lane folder red.out). D was then built in the worktree (catalogue facts and rows, switchboard, rows.js line, vocab, the seed-report-v2 text-row list, the Spec 78 note, every re-pin, the Layer 2 input and amendment index at table_version edc07d995c8a, the three hand re-binds, seed-report-v2 --write and --check green, both captures with each golden and the landing sample moving by the decl-fingerprint line only). It is NOT committed: node scripts/analysis/report-schema.mjs --check exits 1 with RS-1 FAIL (3): scenarios.cards[].coa_form, coa_status and suite_coa_status 'type text ≠ number (row ... has unit ratio)'. RS-1 (scripts/analysis/report-schema.mjs:195) requires every catalogue-bound field whose row has a unit to be typed number, so plan section 2.6 (the word rows typed text, lock T1) cannot pass it; report-schema.mjs runs in .husky/pre-commit, so D would be refused, and report-schema.mjs is not on the Files line. A ruling is owed (plan section 2.1 form: no other route without one); options in the lane REPORT.md.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D; deviation, plan 2.6 and T1 unchanged): RS-1 at report-schema.mjs:195 refused type text for rows with a unit, which would refuse commit D at the .husky/pre-commit report-schema --check (RS-1 FAIL 3: coa_form, coa_status, suite_coa_status). The rule is an implementation shortcut from adb8b332e (MB-10), not from a spec or ruling, and Spec 78:1198 and :1202 type these rows text. Smallest change: RS-1 skips the number check for ids in one shared text-row list, report-v2-seed/text-rows.json, read by both seed-report-v2.mjs and report-schema.mjs; the unit check at :196 is unchanged. These files join the Files line by dated note on the task-500 precedent: report-schema.mjs, src/tests/report-schema.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/text-rows.json. Route ruled by a separate grounder (lane folder grounder-rs1-block.txt.last: route (a) compliant, route (b) rejected, no operator question). The seed's inputs_sha256_16 now also hashes text-rows.json (the same list as every other seed input), so the decl provenance line and the one fingerprint line of each golden move as before: numstat of the 104 goldens and the landing sample unchanged (one line each). Two RS-1 cases in report-schema.logic.test.ts: the listed row coa_form typed text passes and FAILs once off the list; the unlisted gfa_flat_m2 typed text FAILs.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D; deviation, plan section 6 'field inventory md / json: expected unchanged' not met in the letter; no content moves): node scripts/analysis/report-fields.mjs --check exited 1 (report-fields DRIFT, both inventory files) after the planned vocab edit (section 2.4, layer3.not_applicable_reason). The inventory stamps the sha of scripts/seeds/bylaw/vocab.json (report-fields.mjs:94 reads it; the sha is a listed input of the inventory). --write changes exactly one line in each file, that sha, 4963665b3644145a -> b4ec1e907197f848, and no field row moves (diff: lane folder s3/report-fields-write.diff; the stage-4 run equals it, s4-report-fields.diff). The plan's own sibling cards run this inventory as a writer-then-check output because it pins input shas (task-507 section 9, task-130 section 9). The report-fields.mjs --write was run, then --check green (report-only RF-4, RF-7, RF-9 as at HEAD). The two inventory files were already on the Files line, so no Files-line change. Same treatment as task-500's decl provenance-hash deviation (lane-level, dated note, accepted by the output grounder), and as the RS-1 note above. Ruled by a separate read-only grounder 2026-12-07 (lane folder grounder-inventory-block.txt.last); no operator question (RR-0839). End gate after it: lineage, layer2-input, amendment-index, seed-report-v2, report-schema (RS-0 to RS-11 PASS), both captures, report-fields and the Spec 133 handbook --check all exit 0; each of the 104 goldens and the landing sample moves by one line (lane folder s4-endgate.out).

2026-12-07 commit C (red evidence, stage 3 re-run after the RS-1 change): the test, the fixture, report-schema.logic.test.ts and the task file staged alone, build files at HEAD; the related run refused it: Test Files 2 failed, Tests 15 failed | 34 passed (the 14 coa-mechanism locks red as at stage 2, plus the RS-1 listed-row case; the unlisted-row case passes at HEAD as a regression lock) (lane folder red3.out). Per plan section 7, C is the refused attempt with red.out kept; the tests land in D.

2026-12-07 commit D, PASS or FAIL against the staged diff (plan section 7; 00_engineering_standards.md:288), before the green run:
1. PASS: catalogue 154 -> 162 rows (rows 154-158 the five principal rows, 159-161 the three suite rows, increment 6) and facts 27 -> 29 (coa_factor_u ratio, coa_unfitted_m2 m2), each by_type holding {not_evaluated: coa_factor_unfitted:<form>} with the words single, multiplex, single_suite and suite.
2. PASS: switchboard 200 -> 208, the eight formula switches appended, state on.
3. PASS: rows.js gains one line beside the M-344 injection, property access only, no string or number literal, no typeof, no CoA word.
4. PASS: vocab.json gains layer3.not_applicable_reason [no_coa_form, no_suite], data only.
5. PASS: the three word rows are typed text through one list, report-v2-seed/text-rows.json, read by seed-report-v2.mjs and report-schema.mjs (RS-1 skips the number check only for listed ids; the unit check unchanged).
6. PASS: Spec 78 gains one dated note after :1244, prior text kept; Spec 69a and Spec 133 untouched (handbook --check up to date).
7. PASS: named re-pins only: catalogue 162 and bands, the two seed sha pins, switchboard 208, determinism 397, customer compute 443, runner-plan 2 x 443, runtime-loader 25 x 443, work guard 2,190 with measured 1,985 (W1 evaluated_per_lot 1,100 and runner_calls_per_lot 5,000 unchanged).
8. PASS: generated outputs regenerated by their writers and green on --check (end gate, lane folder s4-endgate.out); the three table_version hand re-binds at edc07d995c8a.
9. PASS: page unchanged: each of the 104 goldens and the landing sample moves by one line, the decl fingerprint.
10. PASS: no migration, no grammar change, building-types.json and literal-allow.json untouched; panel record docs/reports/panels/MB-120.json.

2026-12-07 STOP at commit D (lane mcengine188, stage 4; prior plan text kept): with every build file, the inventory regeneration, the MB-120 panel record and loop record round-93 staged, the commit attempt was refused by the pre-commit related run: Test Files 2 failed | 211 passed | 2 skipped (215); Tests 3 failed | 3820 passed | 16 skipped (lane folder green.out, the refused attempt). (1) src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts:150, W6 'the catalogue geometry inputs and facts are read once': expected { geometry_inputs: 1, facts: 1 }, received facts: 37 (MB-114, task-82, 92f89d5da): the planned rows.js line reads seeds.catalogue.facts once per row inside l3Env, while the runner's shared static env already holds every fact once (staticEnv factDecls, rows.js:303-304). (2) src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts:71 and :75: detached_house rows expected 65, received 70 (+5, the five principal CoA rows), a count pin re-pinned by name in MB-113 and MB-116 that plan section 5 does not list. Neither file is on the Files line. Plan section 2.1 says a refusal is a STOP with no other route without a ruling, and section 5 says any other red is a STOP. Nothing committed; a ruling is owed (lane REPORT.md).

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D, stage 4; deviation, plan 2.1 and section 5 design unchanged, no amendment): the pre-commit related run refused D with 3 failures in 2 files. (1) increment5-split-speed.logic.test.ts:150, W6 (MB-114, 92f89d5da; RR-0707's 40 s): the rows.js line in l3Env read seeds.catalogue.facts once per row (facts: 37, expected 1). The line now reads Object.values(fixed.factDecls), the runner's shared static env built once (rows.js:303-304, staticEnv); it holds the same fact objects, 29 facts and no duplicate id, in list order (lane probe: Object.keys of the map equals the list order), so behaviour is identical and W6 is not loosened. The plan quotes no line text and its 2.1 bullets (property access only, no literal, uses isObject and has, by_type, map overrides, missing_input) still hold. Arm L zero-excess (scanScope on rows.js: no verdict; baseline 68 strings), validateCatalogue [] and the golden gate (105 files, each numstat 1/1) and the end gate set (lineage, layer2-input, amendment-index, seed-report-v2, report-schema RS-0..RS-11, both captures, report-fields, Spec 133) were re-proved (lane folder files s5/). (2) increment3-building-type.logic.test.ts:71 and :75: 65 -> 70, named re-pin (+5 CoA rows on detached_house: coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status), as MB-113 (9d25bbe05) and MB-116 (2230db3cb) re-pinned it; plan section 5's re-pin table did not list it (trap 7 miss). src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts joins the Files line by this note (task-500 precedent; task-518 GROUNDER-r1b deviation 2). increment5-split-speed.logic.test.ts is unchanged and not on the Files line. Ruled by a separate read-only grounder 2026-12-07; no operator question (RR-0839). Sweep of the other count pins the grounder named (increment3-units-branches :264 counts golden lots; increment5-fitted-suite :165 counts building-type split outputs; retired-rows :63 and seed-p5-9-p5-12 :52 count retired names and logic variables; the materializeParcels/buildParcelRows callers hold no per-type row-count pin): none counts catalogue rows, so no other re-pin. Correction to the grounder's suggested text: the catalogue holds 29 facts, not 61.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D, stage 6; no plan change): src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts (the 65 -> 70 count pin of the stage-4 note) is now declared on the Files line itself. The stage-4 note alone did not do it: check-task-files reads the card's Files: line, not its notes, and refused commit D naming this path. One path appended, by the backlog CLI, in the stage-3 form used for the RS-1 paths.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1/CO.2
- docs/specs/01-pipeline/131_lot_configuration_policy.md#L90 sha256=5a9a66acc6be
- docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1192 sha256=5568c40b26a9
- docs/specs/01-pipeline/69a_mcbylaw_register.md#L480 sha256=038af3f9a3c7
- ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1 sha256=d135bbb42913
- docs/reports/reviews/task-188/GROUNDER-PLAN.md
- docs/reports/reviews/task-188/TRIAGE-PLAN.md
- docs/reports/reviews/task-188/seat-integration-1.md
- docs/reports/reviews/task-188/seat-reality-check-1.md
- docs/reports/reviews/task-188/seat-regression-1.md
- compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- backlog/docs/increments/doc-4 - Increment-1-requirements.md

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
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

### backlog/docs/increments/doc-4 - Increment-1-requirements.md lines 1-113 of 121 (cut at 12 KB)
~~~
---
id: doc-4
title: Increment 1 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The report page parts are built once and shared by every scenario: the REPORT core, the web v21 page (ReportPage, Daylight keys), the mobile binding and host, the summary, the See-details sheets, the lot-view drawing component, the picture and image selection, the ad slot, What we checked, Add lot size, the admin preview and the Daylight tokens. The two detached cards o1 and o2 bind the size, storeys, footprint and homes fields; every cost, CoA, neighbour, setback, coverage, FSI, height and wall-height part renders ruled pending text because no field is declared or served. The customer producer returns null for every lot until MB-44, so everything renders on goldens and the admin preview only. Not built: the gallery, the side view, summary photos, the units switch, the heart, share, the extra lot rows.
counts: {"BUILT":29,"BUILT-NO-DATA":38,"NOT BUILT":11}

- F-REPORT-CORE REPORT core: buildTree/assertTree/viewOf, buildPage/assertPage/pageViewOf, declaration and layout table: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-WEB ReportPage (web v21 report page, Daylight keys) + ReportPageToggles client island: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-MOBILE Mobile REPORT binding + host: reportProps, ReportPageHost (bottom sheet), lot route mount: ON ORIGIN (origin/wf1/mb-rulings); the customer producer answers null for every lot (miss text) until MB-44
- F-REPORT-TREE ReportView (admin and pdf tree renderer: field list, Picture figure, ad Slot, What we checked): ON ORIGIN (origin/wf1/mb-rulings)
- F-SUMMARY Options-at-a-glance summary (FE-41): heading + one linked item per option (label, title, Max build, value, unit): ON ORIGIN (origin/wf1/mb-rulings)
- F-LOTVIEW Lot view panel "From above" (drawing part, server-built 0..1000 frame) + eligibility rule + one-lot reader: PARTLY: drawing component, rule and reader are ON ORIGIN; the reader is not wired into any response and the table parcel_lot_view is the pipeline task MB-109 (absent)
- F-DETAILS-SHEET See details as a sheet with its own address (FE-43): Detail dialog, PanelLink, Back; layout key details_view: ON ORIGIN (origin/wf1/mb-rulings)
- F-IMAGES Report image selection and the option picture (one image per option; no gallery): PARTLY: selection logic and figure are ON ORIGIN; "Not wired yet" (the server read of media sets is deferred, default images only); no image asset is drawn
- F-ADSLOT Ad slot (R-17 disclosure, R-34 outside the card): root slots[], ad section, per-scenario slot key: PARTLY: slot and flat-roof section built; no live offers served; no houseplex slot
- F-CHECKED What we checked (loading state): checked tree, paced lines, Skip, ready line: PARTLY: web and admin renderer built; the mobile binding maps lifecycle loading to its approved text only (no checked lines in ReportBinding)
- F-LOTSIZE Add lot size: box C1, after-entry line C2, sheet H0 (width + depth, ft/m), POST /api/parcels/lot-size, FORM descriptors: ON ORIGIN, entry switch OFF (queue Status BUILT: the 324 DB job and the push are the next steps)
- F-PREVIEW Admin report preview (/admin/report-preview) + internal preview producer (stored rows -> v21 page payload): ON ORIGIN (origin/wf1/mb-rulings) (admin only)
- F-DAYLIGHT Daylight B tokens: named report-* keys on web (globals.css) and mobile (tailwind.config.js) + contrast test: ON ORIGIN (origin/wf1/mb-rulings)
- F-LOOKUP Lookup route page hand-off: /api/parcels/lookup returns parcel payload + `page` view + meter; web report route: PARTLY: route, whitelist and meter ON ORIGIN; page = null for every customer lot; web report route answers not found while MAXBLD_WEB_LIVE is false

## Scenario
Detached house (Option 1 pitched roof, Option 2 flat roof)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 1.3 GAP.11 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.11 | Footprint (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.12 | Lot coverage (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.13 | Floor space index (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.14 | Front setback (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.15 | Rear setback (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.16 | Side setbacks (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.17 | Building depth (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.18 | Main wall height (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.19 | Homes (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| B13 | How? panel | details | text |  | BUILT-NO-DATA |
| B14 | "Did the neighbours build bigger?" question | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 | BUILT-NO-DATA |
| B15 | MOST RECENT row and the project mini cards | main | NOT-BOUND | 1.3 GAP.7 | BUILT-NO-DATA |
| B16 | Option 2 neighbours pointer | main | text |  | BUILT-NO-DATA |
| R+18 | From above fallback line when the lot cannot be drawn (irregular shape, unclear edges, setbacks not evaluated) | main | ruled after the brief | MF-83 | BUILT |
| A0 | Page frame (page, every scenario) | main | text |  | BUILT |
| A1 | Page title (page, every scenario) | main | text |  | BUILT |
| A2 | Address (page, every scenario) | main | NOT-BOUND | 1.3 | BUILT-NO-DATA |
| C1 | Lot-size box (after the first visible option) (page, every scenario) | main | not traced | MF-19 | BUILT |
| C2 | After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 | BUILT |
| D1 | Ad after the flat-roof card (page, every scenario) | main | not traced | MF-61 MF-20 | BUILT-NO-DATA |
| D2 | Ad after the houseplex card (page, every scenario) | main | not traced | MF-61 | NOT BUILT |
| E1 | Coming soon (page, every scenario) | main | text |  | BUILT-NO-DATA |
| F1 | About this lot (heading) (page, every scenario) | main | text |  | BUILT |
| F2 | Lot size (page, every scenario) | main | AVAILABLE | 1.3 1.1 | BUILT |
| F3 | Frontage × depth (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F4 | Zone (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F5 | Heritage (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F6 | Ravine protection area (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F7 | Corner lot (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F8 | Backs onto a laneway (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| G1 | Not-legal-advice line (page, every scenario) | main | text |  | BUILT |
| G2 | Footer: sources and data date (page, every scenario) | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| G3 | Footer: by-laws change line (page, every scenario) | main | text |  | BUILT |
| G4 | Footer: copyright (page, every scenario) | main | text |  | BUILT-NO-DATA |
| H0 | Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 | BUILT |
| R+3 | Units switch (sq ft / m2 and ft / m), default imperial (page, every scenario) | main | ruled after the brief | MF-83 | NOT BUILT |
| R+4 | See details opens as its own sheet with its own address; Back closes (page, every scenario) | details | ruled after the brief | MF-83 | BUILT |
| R+5 | Processing screen before the report (thinking page) (page, every scenario) | main | ruled after the brief | MF-62 1.3 | BUILT |
| R+6 | Page states: loading, error, not found, rate limited, miss (page, every scenario) | main | ruled after the brief | MF-12 MF-14 MF-74 | BUILT |
| R+7 | Status word for a number with no row: "Not yet evaluated" (page, every scenario) | main | ruled after the brief | CO.3 | BUILT |
| R+8 | Lot rows under About this lot: through lot, irregular, sixplex area, holding zone, exception, zoning ambiguous (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+9 | Lot rows: abuts a major street; neighbourhood details (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+11 | Heart on the option picture (favourite option) (page, every scenario) | main | ruled after the brief | MF-55 LS.4 | NOT BUILT |
| R+12 | Share link button (page, every scenario) | main | ruled after the brief | MF-56 | NOT BUILT |
| R+13 | FSI cap line in See details (options with headline below the by-law shape) (page, every scenario) | details | ruled after the brief | MB-88 MF-83 | NOT BUILT |
| R+14 | See details opens with the settings note (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+15 | Heritage, ravine, corner and confidence parts and the not-evaluated reason in See details (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+16 | Gallery model slide carries no dimension labels (page, every scenario) | main | ruled after the brief |  | NOT BUILT |
| R+17 | App chrome: bottom tab bar (Lookup, Tracked Lots, Account) and Save / Track this lot (page, every scenario) | main | ruled after the brief | LS.3 LS.4 MF-49 | BUILT-NO-DATA |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
~~~
(read the rest at backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-188 (this task)
- docs/reports/reviews/task-188/FINDINGS-PLAN.md
- docs/reports/reviews/task-188/FOLD-CHECK.md
- docs/reports/reviews/task-188/GROUNDER-PLAN.md
- docs/reports/reviews/task-188/TRIAGE-PLAN.md
- docs/reports/reviews/task-188/seat-integration-1.md
- docs/reports/reviews/task-188/seat-reality-check-1.md
- docs/reports/reviews/task-188/seat-regression-1.md
- docs/reports/lanes/2026-11-19/BL-R7b/REPORT.md (lane report naming task-188)
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)
### task-94 (dependency)
- docs/reports/reviews/task-94/FINDINGS-PLAN.md
- docs/reports/reviews/task-94/FOLD-CHECK.md
- docs/reports/reviews/task-94/GROUNDER-PLAN.md
- docs/reports/reviews/task-94/QUESTIONS-RULED.md
- docs/reports/reviews/task-94/TRIAGE-PLAN.md
- docs/reports/reviews/task-94/seat-integration-1.md
- docs/reports/reviews/task-94/seat-reality-check-1.md
- docs/reports/reviews/task-94/seat-regression-1.md
- docs/reports/lanes/2026-11-30/BL-MB94/REPORT.md (lane report naming task-94)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
- task-94 CO.1 CoA records, one commit: land the owed Q-MF7 dated note (CoA rows after... · status: BUILT
  final summary: Landed: three dated notes (M-246, prior text kept) for CO.1: N1 the owed Q-MF7 note as a Record under Row NOT-DOING-coa-ufit (.cursor/MCBYLAWS-QUEUE.md:1388; Status line unchanged, row stays DROPPED); N2 the Q-4 stale-suite note in the Spec 78 rear-suite add-on cell (78_optimal_lot_configuration.md:1241); N3 the coa_gfa_max_m2 to coa_gfa_sqm name map as a reading (78:1234). Q-COA and Q-COAN stay open (built default, plan section 8 A). Lock: one describe block in src/tests/spec-notes-1b.logic.test.ts, red (pre-commit refused, 3 failed on the (b) checks) then green in work commit ba6cfbc78 (20 passed). No code, seed, catalogue, vocab or migration change. AC #1, #3, #7, #8 not applicable (plan premises 7 and 11; QUESTIONS-RULED.md point 1). Output review cdf0c9a21 (code-review lens run by the orchestrator, RR-0612 item 1).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile, 3 rejected; grounder docs/reports/lanes/2026-11-30/BL-MB94/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MB94/TRIAGE.md
