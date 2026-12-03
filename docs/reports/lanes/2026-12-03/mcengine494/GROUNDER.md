# Grounder ruling: task-494, round 1
Grounder: Hazel-Rule-W8
Lane: mcengine494

Ruled: out-code-review-p1.txt sha256:8af25d6a640c findings:3
Ruled: out-code-review-p2.txt sha256:ae25afd2e163 findings:6

out-code-review-p1#1 REJECTED scripts/lib/compute/maxbld/split.js:283 "emit(o.gain, 'computed', c.total - alone.value, null, lower" The plan did not make the list drive the six success emits. Plan section 3.1 (task file lines 270-277) shows the new code with "the six computed emits unchanged (:256-261)". The list was planned to drive only the refusal fan-out and the checks. Test C12 in increment5-fitted-suite.logic.test.ts:151-152 pins outputs.emit to exactly the six names in order. The parent-hash pin (split-six-parent.json) fixes the six success results hash for hash. S4 pins 14 results per type and per refusal path. A changed or extended emit list therefore fails C12 or S4 and cannot pass the suite. A runtime assert would be an optional hardening, not a defect.
out-code-review-p1#2 CONFIRMED scripts/lib/compute/maxbld/split.js:213 "const emit = toList(o.emit);" LOW: if decl.outputs is absent, o.emit throws a raw TypeError instead of the fail-closed message. The step still stops, and the parent also dereferenced o.* unguarded, so the effect is wording only. Optional fix: add an isObject(o) guard that throws a splitResults message. That is a non-test edit, so it is recorded and not fixed in round 1.
out-code-review-p1#3 REJECTED scripts/lib/compute/maxbld/split.js:268 "const id = a.row ?? path[a.path_row];" The claim that earlier lots were pushed first has no effect. out is local to splitResults, and the throw at lines 269 and 287 aborts the whole call, so nothing is stored for any lot. Fold F7 asked for exactly this form: shape checked before the loop, ids resolved in the loop and thrown when not a string or when ev.got has no result. Test S6 (increment5-fitted-suite.logic.test.ts:212) pins the at_choice row-absent stop. The docstring "checked once before any lot" overstates by one phrase only.
out-code-review-p2#1 CONFIRMED src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:100 "(f === 'units_flat' && !UNITS_FLAT_ALLOW.has(p.key))" MED: fold F2 (task file line 664) rules R2b as the allow-list entry "o3.row.units_flat", and RR-0716 item 7 says yes to the four rules as put. The test does not check the section, only the key string. A units_flat part in o4 or o1 that carries the key o3.row.units_flat passes. The planted o4 case at about line 169 uses the key o4.row.planted, so it never exercises the allow-list. Fix, test-only: change the condition to `(f === 'units_flat' && !(s.id === 'o3' && p.key === 'o3.row.units_flat'))`, then add a planted case, for example planted('o4','units_flat','o3.row.units_flat'), that must contain the R2b o4 line, and assert that the real o3 part still passes.
out-code-review-p2#2 CONFIRMED src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts:52 "const ids = atChoiceIds().all;" LOW: searchOf(decl, per) reads the watched ids from the global seeds and not from decl. This is vacuous only for a planted decl that changes at_choice, and no current planted case does that (the W2 plant adds a crossing on an existing at_choice row). Optional test-only fix: atChoiceIds(decl-shaped seeds).all. Recorded.
out-code-review-p2#3 CONFIRMED src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:44 "(copy.rules_add as string[]).filter((x) => !base.rules.includes(x))" LOW: a copy without rules_add throws a TypeError that names no row. The test still goes red, only the message is poor. Optional test-only fix: use ((copy.rules_add as string[] | undefined) ?? []). Recorded.
out-code-review-p2#4 CONFIRMED src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:105 "Object.values(row.design_option)[0] : null;" NIT: the roof is read as the first value of design_option, not roof_form by name. Every current row carries one key, so there is no wrong result today. Optional test-only fix: read row.design_option.roof_form. Recorded.
out-code-review-p2#5 CONFIRMED src/tests/fixtures/layer3/increment-5/fitted-suite.json:9 "3 x 52.332 + (52.332 - (58.01 - 48.016)) = 199.33;" LOW: I computed 156.996 + 42.338 = 199.334, which is 0.004 from the stored 199.33. The check text is a rounded narrative, and the tested value is the stored one. The fix is to restate the check text only, which is a fixture text edit with no code effect. Recorded.
out-code-review-p2#6 CONFIRMED src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts:73 "two calls on the same parcel give one hundred and sixty-five equal rows" NIT: the assertions at lines 74-75 are now 339, and the title says 165. This was already stale before commit D (312). switchboard.logic.test.ts:39 still says "ninety-seven rows" against 183. Titles only, recorded.

Validation (task-494).
- What commit D was to hold, and whether it holds only that: the plan's files are split.js (33 lines changed), building-types.json (declared emit, at_choice, total_row), layer3-catalogue.json (+9 rows and fitted_family), switchboard.json (+10), fitted-suite.json, split-six-parent.json, three new tests, the named re-pins, the report-v2 schema, types and decl, catalogue-fields and row-labels (the generated report-side files), panels/MB-115.json, and records. D also carries the evidence files red.out, red-attempt1-schema.out and six-outputs.out, loop-records round-88 and context-r2.md. All are records or planned files. I found no stray source change.
- What I read: all of split.js lines 195-295, the whole family test, the key parts of the suite and work-guard tests, the re-pin diffs of determinism and switchboard, and the stat of D. I did not read the full catalogue rows, the 8,423-line round-88 record, the generated report-v2 files, or the 100-plus surfaces fixtures (one-line changes each). I did not run any test.
- Counts the tests pin at the tip (from the re-pin diff):
  - catalogue rows 140 (was 131);
  - switchboard rows 183 (was 173);
  - stored rows per parcel 339 (determinism, was 312), which is 312 + 27;
  - core runtime rows 2 x 385 and 25 x 385 (was 334, +51 = 27 catalogue + 24 split outputs);
  - declaredIds length 14.
  All match the plan counts.
- The six existing outputs are proved unchanged by C12: the parent hashes were taken on 4202f9e64 before any edit (six-outputs.out, 25 sha256, one per lot over the first six results of the three types: row, status, value, unit, reason, flags, trace, switches). C12 recomputes them on the new code via byType(res, bt.id).slice(0, 6) and compares hash for hash, and it pins emit to the six names in order. The green.out run passed (11 files, 144 tests).
- Lane deviations:
  - Rounds 233, 234 and 235 in place of 231 and 232: within the plan. The ids were claimed elsewhere and the orchestrator claimed the new ones.
  - Prereg 2 correcting the increment: within the plan. The lane's own error was refused by the loop gate and remedied by the form the gate names, and prereg 1 was not edited.
  - Extra records commit: within the plan. It is the remedy the push station names for a dirty tree.
  - The layer3-catalogue.logic.test.ts rows 131 to 139 re-pin: a named re-pin with no count different from the plan, and it was recorded. It was not in the plan table, so this is a minor unlisted item, not an overreach.
  - Registry read that returned nothing: true, since the step is not among the 29 registry rows. No action.
  - First lens run discarded: correct, the prompt hash was refused and the outputs were re-made with the brief's flags.
  - RR-0722 raised the size limit for this card only (a Reading line, not a ruling beyond his words), and 173,794 characters in two parts fits that.
  - The orchestrator rule to run pwd first was not met, because the agent shell resets its directory. This is a process note, not a code issue.

Acceptance lines.
I did not receive the numbered text of the acceptance criteria in a form I could tick one by one. Against the Description scope items 1 to 7 and the DoD:
- Scope 1 (family declared as data): met. F1 and F2 pin fitted_family with seven rows, copies and two totals.
- Scope 2 (lock test written first, proven red then green): met. red.out shows 15 failed, and green.out shows pass.
- Scope 3 (Option 5 fitted rows read once at the choice): met. W2 pins zero search calls holding an at_choice row and one per type with a choice.
- Scope 4 (total row): met. Two totals and the reading row at medium (RR-0716 item 5).
- Scope 5 (split.js emits from the declared list): met in part. The list drives the refusal fan-out and the checks, as the plan's own section 3.1 shows. The six success emits stay fixed, and C12 pins them. This matches the plan as folded.
- Scope 6 (work-count guard): met. W1 and W3 hold with no wall clock.
- Scope 7 (switchboard reading row, answer key, label): met. The answer-key lines are in fitted-suite.json (see the p2#5 text nit), and the labels follow RR-0716 item 4.
- Report-line check: met. R1, R2, R2b and R3 plus R4 are built, with the p2#1 gap in R2b.
- DoD 3, "committed through the real hooks": met. The notes record GATE OK for D and the push station PASS.

Fix needed:
Round 1 must fix one finding. out-code-review-p2#1 (MED) is the only CONFIRMED CRITICAL, HIGH or MED item. The fix is test-only, in increment5-fitted-family.logic.test.ts: apply the section-and-key condition on line 100 and add the planted o4 case with key o3.row.units_flat (and keep o3 passing). No non-test code edit is needed, so no second review round is owed. p1#1 is REJECTED, so no emit assert is required. LOW and NIT items (p1#2, p2#2 to p2#6) are recorded. The only non-test optional edit is the p1#2 guard in split.js, which would owe a second round if made, so I advise recording it and not fixing it now.

