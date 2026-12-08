Grounder: Sonnet-Rule-O188
Lane: mcengine188
Ruled: out-code-review-p1.txt sha256:e4046e076e53 findings:6
Ruled: out-code-review-p2.txt sha256:cb5e0685e48a findings:5

## Findings

Cites are read at head 7c06c6c97 (the fix commit; every cited line number is the same as at 53d5ce707, since the fix replaced line 128 in place). The findings quote rows.js at :361 and :362; at this head the same text sits at :364 and :362 to :363. The p2#2 cite is issued at the fix commit's text, which the lane wrote exactly as ruled.

out-code-review-p1#1 REJECTED scripts/lib/compute/maxbld/rows.js:303 "const factDecls = {};" the map cannot be absent: staticEnv builds it as an object literal here, returns it as factDecls at :310, shared.env() is its only source (:333), and l3Env has one caller (:408); a missing catalogue would throw earlier in staticEnv, so the container guard asked for adds a path that cannot run.
out-code-review-p1#2 CONFIRMED scripts/lib/compute/maxbld/rows.js:364 "has(f.by_type, inputs.buildingType)" LOW because the line reads the raw type while the engine runs an absent type as detached_house (:440), so a direct run with no type gets bt_units_floor but no CoA fact, which reads missing_input (value NULL, fail closed, only the reason word differs from not_evaluated:coa_factor_unfitted:single); plan 2.1 says only an unmapped type leaves the fact absent, and an absent type is not an unmapped type, so a fallback to detached_house would be consistent with the plan and with Spec 78 (D to single), not wrong; but both production callers pass buildingType (the scenario compute module's runAllRows call, spread with buildingType: bt.id), so the path is reached only by a direct call in a test; fold: pile (a rows.js edit would force the whole-range round 2 for an unreached path).
out-code-review-p1#3 REJECTED scripts/surfaces/_schema/seed-report-v2.mjs:133 "if (TEXT_ROWS.has(rowOf(name))) return ['text'];" the three lookups share one key space, the catalogue row id: rowOf (:129) maps the payload name (_sqm) to the catalogue id (_m2), :80 reads r.id of a catalogue row, and report-schema.mjs:198 forces f.name to equal p.ref before :199 reads p.ref; none of the three listed ids ends in _sqm.
out-code-review-p1#4 REJECTED src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts:190 "expect(unfittedBreaches(readJson(" the test-time check asked for exists: this L3 lock runs unfittedBreaches (:76) over both facts and all six principal and garden types (:19 and :20), and fails on any type whose by_type value is missing or has the wrong form word, so a misspelt key fails here.
out-code-review-p1#5 CONFIRMED scripts/analysis/report-schema.mjs:98 "text_rows: readJson(root, TEXT_ROWS_PATH)," LOW because the second declaration of the path is real, but a moved or renamed file throws in both readers (readJson is JSON.parse of readText; seed-report-v2.mjs:78 is readFileSync) and the seed hashes the file into its inputs sha, so drift is loud and no value moves; fold: pile (moving it under decl.inputs edits report-schema.mjs and the decl, non-test code, for style).
out-code-review-p1#6 CONFIRMED src/tests/report-schema.logic.test.ts:77 "expect(inp.text_rows).toEqual(['coa_form', 'coa_status', 'suite_coa_status']);" NIT because the exact list is the lock for the three word rows of plan 2.6 (T1) and a legitimate new row would be a deliberate edit of this line; fold: pile.
out-code-review-p2#1 CONFIRMED src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts:32 "const btOf = (s: Json, t: string): Json =>" LOW because the cast can hide an undefined only for a type id missing from the seed, and every caller passes ids from the fixture lists, so a missing type fails at the next property read in the same test; fold: pile (test only).
out-code-review-p2#2 CONFIRMED src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts:128 "r.value, r.reason]).toEqual([t, id, c.status, null, reason]);" MED because the actual reason was forced to null for the not_buildable plant while the key slot is c.reason, so the engine's reason was never read on the one case that plants not_buildable (the fixture coa-rows.json holds reason null there, so the assertion was vacuous, not contradicted); fold: fix, in test files only: pass r.reason on every case, so the line reads expect([t, id, r.status, r.value, r.reason]).toEqual([t, id, c.status, null, reason]); a test-only fix, so round 1 stands with no round 2 once the fix commit's station pass is committed as STATION.pass.
out-code-review-p2#3 CONFIRMED src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts:106 "scripts/lib/compute/compute-max' + 'bld" LOW because the split is harmless and not needed: the standing split-names rule is about command lines, and other tests write the whole module path in a file (src/tests/customer-report-compute.logic.test.ts); fold: pile (test only).
out-code-review-p2#4 CONFIRMED src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts:121 "'%s:the size and increment rows on a planted gfa_max_m2" NIT because only the rendered case name lacks a space; fold: pile.
out-code-review-p2#5 REJECTED src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts:73 "the same 47 field ids and content shas as the increment-2 seeds" the mismatch is not from this range: at merge 28e059388 the same title stood above a 65 pin, so the 47 names the increment-2 field-id set and is not a count of the rows the pin holds.

## Deviations (b)

1 RS-1 text-row list: ACCEPT, report-schema.mjs:199 skips only the number check for listed ids and the unit check at :200 stays; the route was ruled by a separate grounder (lane folder grounder-rs1-block.txt.last) and is recorded in the card note of 2026-12-07 commit D.
2 Field inventory stamp: ACCEPT, one sha line moves in each of the two inventory files and no field row, as in the card note and grounder-inventory-block.txt.last.
3 W6 line reading fixed.factDecls: ACCEPT, rows.js:364 reads the map staticEnv builds once (:303 and :304), the same 29 fact objects in list order; the card note states 29, not the 61 the ruling wrote.
4 The 65 to 70 pin and its Files line entry: ACCEPT, the path is on the Files line itself since commit D (check-task-files reads that line).
5 Commit C red evidence as red3.out with no red commit: ACCEPT, plan section 7 says C is the refused attempt with the red output saved, and the card note of commit C records it.

## Round form (c) (d) (e)

(c) In form: two parts, 131,074 characters, within about 80,000 per part and two parts at most (Spec 137:209); the output lens set for a build is code-review only (rule-lists.mjs lensSet, README lens table: compliance is output_off for build); context-r2.md was first committed in 53d5ce707 and context-r1.md belongs to the plan round.
(d) Compliant: da969d998 is the last commit touching code; 53d5ce707 changes only docs/reports files and the card, so the station pass stands on the code at HEAD.
(e) Nothing for the operator.

## Validation
- plan: the task-188 card, section 2.1 (lines 213 to 229), section 7, notes lines 575 to 599
- findings: FINDINGS.md Ruled lines; out-code-review-p1.txt and out-code-review-p2.txt sha256 first 12 characters e4046e076e53 and cb5e0685e48a
- descriptors: none
- milestone: none
- exploit: none (no security lens owed on output; scripts/analysis/rule-lists.mjs:278 to 286)
- red-green: the card note of commit C (red3.out not opened); no test was run
