# MB-122 result table (task-570; RR-1340 reading (b)), run before any edit

Source: src/tests/fixtures/layer3/increment-5/fitted-pitched.json b_table and b_edges (written on the parent of the build commit, 03badce6b, by running the plan section 3 texts in an in-memory seed copy; locked by T10a in increment5-fitted-pitched.logic.test.ts). Columns: allowance, peak (height_fit_pitched_m), wall (main_wall_height_fit_pitched_m). (c) is today's output (the red reading); (a) has no pitch source wherever roof_pitch_a is open, so it is shown once as a finding and not built.

## Golden 25 (75 cases)

Unchanged: 69 cases (every regulated case: the wall cell is a number, byte-unchanged in status, value and reason). New value: 6 cases, the six RM houseplex cases:

| case | zone | wall cell | H | n | w | (c) peak | (b) allowance / peak / wall | (a) |
|---|---|---|---|---|---|---|---|---|
| A0179 detached_houseplex | RM | null:10.80.40.10(2) | 12 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 1.74 / 12 / 10.26 | no pitch source: roof_pitch_a not_applicable |
| A0289 detached_houseplex | RM | null:10.80.40.10(2) | 11 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 0.74 / 11 / 10.26 | no pitch source: roof_pitch_a not_applicable |
| A0399 detached_houseplex | RM | null:10.80.40.10(2) | 12 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 1.74 / 12 / 10.26 | no pitch source: roof_pitch_a not_applicable |
| A0457 detached_houseplex | RM | null:10.80.40.10(2) | 11 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 0.74 / 11 / 10.26 | no pitch source: roof_pitch_a not_applicable |
| A0461 detached_houseplex | RM | null:10.80.40.10(2) | 11 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 0.74 / 11 / 10.26 | no pitch source: roof_pitch_a not_applicable |
| A0562 detached_houseplex | RM | null:10.80.40.10(2) | 11 | 4 | 4 | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | 0.74 / 11 / 10.26 | no pitch source: roof_pitch_a not_applicable |

Each (b) peak equals H less (n - w) x 2.512 and is at most H; each wall is 4 x 2.512 + 0.212 = 10.26. The 18 lines of the McProof key (A0175, A0561, A0170, A0097, A0179, A0553, A0375, A0182, A0094, A0166) are unchanged under (b). The CoA expected sets (expected-172, expected-4d, cumulative, floors) hold Layer 2 variance verdicts and none of the three fields.

## Edge inputs (A0289 unless named)

| edge | type | (c) allowance / peak / wall | (b) allowance / peak / wall | verdict |
|---|---|---|---|---|
| E1 | detached_houseplex | unregulated / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / unregulated | 0.74 / 11 / 10.26 | new value |
| E1d | detached_house | unregulated / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / unregulated | 3.252 / 11 / 7.748 | new value |
| E1s | house_with_secondary_suite | unregulated / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / unregulated | 3.252 / 11 / 7.748 | new value |
| E1d-rm | detached_house | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | unchanged |
| E1s-rm | house_with_secondary_suite | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | unchanged |
| E2 | detached_houseplex | unlimited / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / unlimited | 0.74 / 11 / 10.26 | new value |
| E3 | detached_houseplex | not_evaluated:no_candidate / not_evaluated:no_candidate / not_evaluated:no_candidate | not_evaluated:no_candidate / not_evaluated:no_candidate / not_evaluated:no_candidate | unchanged |
| E4 | detached_houseplex | not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target | not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target | unchanged |
| E5 | detached_houseplex | not_applicable / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_applicable | 0.74 / 8.488 / 7.748 | new value |
| E6 | detached_houseplex | not_evaluated:fitted_ridge_runs_other_way / not_evaluated:fitted_ridge_runs_other_way / not_evaluated:fitted_ridge_runs_other_way | not_evaluated:fitted_ridge_runs_other_way / not_evaluated:fitted_ridge_runs_other_way / not_evaluated:fitted_ridge_runs_other_way | unchanged |
| E7 | detached_houseplex | not_applicable / not_applicable / not_applicable | unlimited / unlimited / 10.26 | new value |
| E8 | detached_houseplex | not_evaluated:terminal_not_allowed / not_evaluated:terminal_not_allowed / not_evaluated:terminal_not_allowed | not_evaluated:terminal_not_allowed / not_evaluated:terminal_not_allowed / not_evaluated:terminal_not_allowed | unchanged |
| E9 | detached_houseplex | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | unchanged |
| E10 | detached_houseplex | not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target | not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target / not_evaluated:missing_input:absent_target | unchanged |
| E11 | detached_houseplex | not_evaluated:no_candidate / not_evaluated:no_candidate / not_evaluated:no_candidate | not_evaluated:no_candidate / not_evaluated:no_candidate / not_evaluated:no_candidate | unchanged |
| E12 | detached_houseplex | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison / not_evaluated:condition_unknown:unlimited_or_unregulated_in_comparison | unchanged |

E1d and E1s carry the full RT form (the wall cell and pitched_roof_slope_min unregulated, absence-rulings.json RT rows; M-186); E1d-rm and E1s-rm keep the RM threshold 0.1 of 10.80.40.10(6) and stay not evaluated under both readings, so the other two types move on RT and open-cell lots only (plan 3.10). Ruled by Sonnet-Grounder-C1-570 S2. E5 injects wall_storeys_fit_pitched 3 (one dropped storey): peak 8.488, wall 7.748. E7 (no overall limit, a numeric storeys cell) gives an unlimited peak: no guard, counted by q2 (acceptance #17).

## Test stack, run 1 (read-only, affected-lots.sql)

Target 127.0.0.1:55322 (client), server host 192.168.107.6, database postgres, default_transaction_read_only on. Run 1 is the stored state: its catalogue_sha b55f342427630e1a and switchboard_sha 7dbf298dbda5ccba equal the canonical sha256 of the tip seed files (catalogue.js:141-148), which the result-table commit does not change, so the stored rows are the C1-tree output (Sonnet-Grounder-C1-570 S3). 851,003 rows.

- q1 (height_fit_pitched_m): detached_houseplex RM 1,366 and RT 2 not_evaluated condition_unknown:unlimited_or_unregulated_in_comparison (allowance and wall not_applicable on RM, unregulated on RT) = 1,368; houseplex computed 332 (R 5, RD 327). detached_house RT 2 and house_with_secondary_suite RT 2 lots condition_unknown (allowance and wall unregulated): the non-houseplex rows (b) moves. Every other row of the six fields is computed or refused for its own reason (RD rafter span 207, pitched_form_not_offered, ambiguous_zone, exceptions, not_buildable 6 per type on RM).
- q1b, q2, q3, q4, q8: 0 on all three types.
- q5 (M-201): 7 unlabelled RM houseplex lots, all store height_max_m 12 (M-201's 12 m): gap 0 on this stack.
- q6: two rows. A0166/26EYK (required 9.5, proposed 10.07, approved; stored houseplex limit 10): "To construct a new detached dwelling with an attached garage.", an RD lot whose pitch rows are not_evaluated unlimited_in_arithmetic, outside the (b) set. A0399/24EYK (required 9.5, proposed 11.41, approved; stored houseplex limit 12): a second-storey addition to an existing dwelling on an RM lot whose stored detached-house limit is 9.5. Neither contradicts (b) (Sonnet-Grounder-C1-570 S1, no stop). q6 compares with the houseplex limit only, so it flags detached-dwelling applications on RM lots; that is not a (b) defect. The plan's A0226/26EYK returns no q6 row here.
