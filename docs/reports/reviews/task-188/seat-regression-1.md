### regression#1 HIGH: The work-guard gate in the plan ("no room under 40 s") is looser than the intent of task-494, task-495 and the grounder's own rule, and the timing it waits on cannot cover the new rows.
Evidence:
- task-494 card :406 and :609 say a later card re-pins W3 "by its own ruling: that is the guard working".
- task-495 :87 and :500-503 kept 1,870 with 25 row-runs of room and said "The 40 seconds is carried by a count bound only". It put the O3 100-lot timing on task-496, "on a head holding task-495".
- task-130 (7441fe00f, MB-117) also kept 1,870, with 5 row-runs of room. The test header (increment5-work-guard.logic.test.ts:8-14) shows each earlier card refreshed the measured text and left the bound alone. The "measured x 1.10, rounded up" rule is only a header comment.
- grounder-work-guard.txt §4 found no ruling on re-pinning. It proposed a standing rule: re-pin only while the last recorded 100-lot first-open p95 is under 30 s, otherwise stop and ask. That is a proposal, not a ruling, and it admits the 6-criteria text is read from memory.
- The same file says the O3 timing has NOT been run. It will be measured at 373 rows per lot, not 397. The 24 new rows read nothing, so their time cost is unmeasured.
- PLAN-188-v2 §3 says only "if it shows no room under 40 s: STOP". It does not say what happens when no timing is on record, and it names no number.
- Headroom: room goes from 5 row-runs (1,870 minus 1,865) to 199 (2,184 minus 1,985), about 39 stored rows. A later card adding up to 39 rows would pass W3 unnoticed.
Fix: Rewrite the §3 gate. Re-pin only if a recorded task-496 O3 p95 exists and is under 30 s (the 5 s margin under the 35 s check list, RR-0750). If there is no timing, or it is 30 s or more, STOP and ask the operator. Say the 30 s figure is the grounder's proposal and needs the operator's yes or no. Record the old and new bound and the derivation in the re-pin comment in the same form as MB-117. Add that W1 (evaluated_per_lot 1,100, runner_calls_per_lot 5,000, test header :20-ish) is re-read and reported at launch, and that the room left after the re-pin is written in the header.

### regression#2 HIGH: Acceptance #1 and plan §4 say every CoA row reads "not evaluated, CoA factor not fitted" on every lot, but the evaluator gives the two size rows a different status whenever gfa_max_m2 is not buildable or not evaluated.
Evidence:
- evaluate-l3.mjs:66-78 (arith): "nb dominates; then ne". If gfa_max_m2 is not_buildable, `gfa_max_m2 × coa_factor_u` returns nb, a not_buildable row with value NULL and no CoA reason.
- If gfa_max_m2 is ne(X) and the fact is ne(coa_factor_unfitted:form), `nes[0].reason` is the first operand's, so the row reads X, not the CoA reason.
- Only when gfa_max_m2 is computed does the row read the fact's reason.
- coa_increment_sqm (coa_gfa_max_m2 minus gfa_max_m2) inherits the same result.
- The object-fact branch (evaluate-l3.mjs:453-458) came in b6778f0df (MB-31). Its only user today is the neighbour facts nbr_all_n, nbr_q_n, nbr_q_bad_n and nbr_q_est_mean_m when the averaging-distance cell fails (neighbour-facts.js:79). Reusing it for coa_factor_u and coa_unfitted_m2 changes no existing row, because only the new rows read the new facts.
- Plan §2.2 does state the nb/ne carry-over, but §4 ("every row reads not_evaluated"), Acceptance #1 and the Description do not. task-189's key line said "CoA size and increment NULL, coa_status = not_evaluated:coa_factor_unfitted:<form>".
- Houseplex lots under the 2-unit floor (task-508) and tiny lots have a not_buildable gfa_max_m2, so these lots will exist on golden-25 or dev.
Fix: Restate Acceptance #1 and §4 as follows. coa_status, coa_form, coa_factor and the three suite rows always read the unfitted reason. The size and increment rows read that reason only where gfa_max_m2 is computed, otherwise they carry gfa_max_m2's status (78:1257). Make K2 list, per golden lot and type, the expected status of the size row, and add a golden-25 key line for at least one not_buildable principal lot.

### regression#3 MED: The generic "per-type map" line beside rows.js:360 drops the guards the M-344 numeric injection has.
Evidence:
- rows.js:357-360 (c79fb7c5f, MB-27 increment 4, the E7 fail-closed revision): `if (btRow && typeof btRow.units_floor === 'number') facts = {...facts, bt_units_floor: ...}`.
- Its comment says "read from its declared source ... never from the caller".
- The `typeof number` check means a missing or non-numeric value leaves the fact absent. readName then returns missing_input, so the row fails closed.
- bt_units is set separately (neighbour-facts.js:64). No existing fact has a per-type map, so no existing fact changes value or status.
- A generic line differs in three ways:
- A type missing from the map must leave the fact absent. The renovation_* types and any new type must not get a default.
- A map value that is a number would flow through as computed, which breaks "applies unreachable". Only L3 catches it, and only on the catalogue file, not at injection.
- The line must overwrite any caller-supplied inputs.facts entry of the same id. The `{...facts, id}` spread order does that, but no test pins it.
- The M-344 dated note and the fact's `source` text still say "building_types.units_floor". The plan edits 69a only under M-341.
Fix: Make the line accept only `{not_evaluated: <non-empty string>}` per-type values, and leave the fact absent for a type not in the map. Keep the numeric bt_units_floor line unchanged. Add to R1/L3: a caller-supplied coa_factor_u is ignored, and an unmapped type reads missing_input. Add a one-line dated note under M-344 in 69a. The new facts' `source` must say "catalogue per-type map (task-188)".

### regression#4 MED: The catalogue row-count re-pin is under-specified, and the old band test would reject the new rows.
Evidence:
- layer3-catalogue.logic.test.ts:126-135: `i >= 150` asserts increment '6' and building_type exactly ['house_with_secondary_suite'], so rows 154-161 would fail it.
- The plan adds "a new index band i >= 154" but the eight rows have two type sets: five on the three principal types and three on the three garden types.
- The same test requires clauses, rules and example_ids to be non-empty on every row (:141-143). Plan §2.2 says the clause cell is "proven at C".
- The pins are purposeful tripwires. 154 and the band layout date from the MB-27 oracle, 373 and 419 are MB-115/116/117 row counts, and 200 is the switchboard. Each earlier card moved them by exactly its own rows.
- All of them are exact `toHaveLength`. The 373, 419, 443 and 25 x 443 pins move together by +24.
- Nothing in the plan says why 24 is right for the core's 419 rows other than the earlier cards' pattern (+4 in both counts).
Fix: Replace the single band with two bands, each asserting exact ids. Rows 154-158 are the principal five (coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status). Rows 159-161 are the garden three. Give each its own type list. Keep the existing `i >= 150` band bounded to `i < 154`. In the re-pin comment, give the derivation (5 x 3 + 3 x 3 = 24) for each of 397, 443, 2 x 443 and 25 x 443, in the MB-117 form. Add that the 208 switchboard ids are asserted by name.

### regression#5 MED: Folding task-189 and task-190 drops task-190's not_applicable:no_suite emission and its eight process acceptance lines. Dropping the dead task-187 edge loses no guard.
Evidence:
- task-190 Description: "suite_coa_* = not_evaluated:coa_factor_unfitted:suite on the garden-suite building types ... not_applicable:no_suite where no suite; the main-building coa_* stay separate; key lines".
- Plan §2.4 and §10 make no_suite data only, and no row emits it. K2 covers the principal types only ("one per lot per principal type"). task-190's key lines for the garden types are not in K1/K2.
- The suite size rows read only `coa_unfitted_m2` (never the suite AOR), which weakens task-190's size rows to shape-only (the plan says so, with "CO.6 rewrites them"). The plan must show task-276 carries that line; I did not see task-276.
- task-189 and task-190 Acceptance #1-#8 (prereg alone, tests in the plan, write_scope, lens-set panel, grounder fold, red first, OUTPUT panel record, McFrontend queue row) are not among task-188's five acceptance lines. task-188's Definition of Done keeps all ten. The plan's "their acceptance lines are the card's" is true only for the DoD.
- task-187 (headline catalogue row, "is_headline"): dead by RR-0852 (note at task-187 :101). No CoA row reads that row, since the plan reads gfa_max_m2. Dropping the edge loses no code guard. The card still reads status RUNNING (grounder-planner-check.txt), so the edge removal is an orchestrator edit.
Fix: Add garden-type key lines (suite_coa_status per garden type, with an expected 'suite' word) to K2. State that a garden lot with no suite choice reads the unfitted reason, not no_suite, until the CO.6 card (task-276) lands the split output. Paste into task-188 the eight process lines, or say they are covered by §7 (A, B, C, D, O1, the output review). Have the orchestrator remove the task-187 dependency from the card and set task-187 off RUNNING.

### regression#6 LOW: Stored lots will read out of date after the push, as every earlier engine card allowed. The plan understates which stamps move and names no owner for the second recompute.
Evidence:
- project.ts freshnessOf (:325-333 region): a lot is out_of_date when a stored row's catalogue_sha or switchboard_sha differs from the tree. Further parts (layer2, settings, building_types, shape, input) are named in LOST (:300-308).
- report-page.ts:36-52: pageForVerdict returns null for out_of_date, so a stale record is never served, only recomputed on open. MAXBLD_WEB_LIVE is false (maxbld-web.ts:22), so no customer sees it.
- Earlier cards accepted the same window and promised nothing stronger. task-486 :193 and :464 say every lot reads out_of_date until the dev re-run. task-484 :90 says the same for a shape move. task-508 note (4) says "stops being served ... recomputed". I found no card promising it never happens.
- The plan §6 re-binds table_version in expected-172, expected-4d and MB-27L2-G-STOR, and adds eight fields to report-v2.decl. That may move the layer2 and shape parts too, but the Description names only the catalogue and switchboard stamps.
- Task-496's recompute (GO-2) is scheduled before this push. 24 new rows x 1,921 lots = 46,104 rows are never stored by it, so a second recompute is owed. The plan hands this to "the next database card" without naming one.
Fix: In the Description, list the stamps that move (catalogue, switchboard, and the shape and layer2 parts if they change). Say "never served, recomputed on open; web off". Name the owner of the second dev recompute (a line on a named database card) and say task-496's recompute is not re-run for this card.

Checked and holds:
- The object-fact path reuse (evaluate-l3.mjs:453-458) changes no existing row. Its only current producer is the failed-averaging-cell case of the neighbour facts (neighbour-facts.js:79), and the new facts are read only by the new rows.
- The M-344 numeric injection is untouched if the plan keeps its line and adds a separate one. No existing fact has a per-type map, so none changes value or status.
- The re-pin arithmetic is correct: 373 + 24 = 397, 397 x 5 = 1,985, and 1,985 x 1.10 = 2,183.5, rounded up to 2,184. The header rule is applied faithfully.
- building_types_sha stays still because the form word lives in the catalogue, as grounder item 6 asked.
- The "three seed sha pins" statement matches layer3-catalogue.logic.test.ts:32.
- Dropping the task-187 edge loses no guard (see regression#5).
- The M-341 data-only vocab words and the Spec 133 byte limit are covered by STOP lines.

UNVERIFIED:
- Whether the catalogue validator, schema, lexicon and arm L accept the new fact key and the rows.js line (the plan's own proof at commit C).
- Whether any golden-25 lot has a not_buildable or not_evaluated gfa_max_m2 on a principal type (I did not run the engine).
- Whether task-276 carries the suite size-row line and the not_applicable:no_suite emission.
- Whether the +8 report-v2 fields move RECORD_SHAPE_SHA.
- Whether the admin preview (admin-report-preview-live.logic.test.ts, not read) shows the lineage "moved" and "lost" text for these stamps.
- W1's current headroom (I did not read its assertion lines).
- Context file lines 488-964 (RR title list, not needed).
- One tool refusal: a Bash call containing the word for the banned interpreter was blocked by the hook, and I did not retry it.
