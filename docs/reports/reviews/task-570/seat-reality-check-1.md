### reality-check#1 MED: the key re-pin says 16 lots; the six RM lots add 5 new lots, so it is 15
Where: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts:97; Quote: expect(new Set((FIX.rows as Json[]).map((r) => r.lot)).size).toBe(10);
What is wrong: Plan T3 re-pins this line to 24 lines on 16 lots (was 18 on 10). The key's ten lots are A0175, A0561, A0170, A0097, A0179, A0553, A0375, A0182, A0094 and A0166, read from fitted-pitched.json. The six RM houseplex lots are A0179, A0289, A0399, A0457, A0461 and A0562. A0179 is already in the key, as a detached_house line. The new lots are only A0289, A0399, A0457, A0461 and A0562, so 10 + 5 = 15. A test written to 16 would fail on a correct fixture, or the writer would add a spurious lot to reach it.
What the plan must say instead: 24 lines on 15 lots, with the pin at :96-97 set to 24 and 15.

### reality-check#2 MED: the affected-lots queries cannot show the before/after movement that acceptance 6 predicts
Where: scripts/seeds/bylaw/layer3-catalogue.json:385; Quote: refuse(fitted_height_above_max); lv(s2_first_floor_above_grade_m)
What is wrong: Plan q1 selects houseplex rows where height_fit_pitched_m has a reason starting condition_unknown. That returns 1,368 before and 0 after, and the after-run never counts the computed rows. The plan's own prediction needs more than q1 gives:
- height_fit_pitched_m computed going from 332 to 1,700 of 1,921 needs a count by status and reason of all rows (the DATA-CHECK-P3 Q1 form).
- The same count is needed on roof_allowance_pitched_m and main_wall_height_fit_pitched_m.
- Peak equal to height_max_m on each lot has no query. q4 only tests peak above the limit, and q3 only wall above peak.
- "The other houseplex rows do not move" has no before/after row differential. The rerun-zero and r-restore proofs are not that.
- Acceptance 6 says one test-stack run. The plan runs the C1 tree and the C2 tree (two runs) plus a rerun. The two runs are needed, because the copied start state is stale (catalogue_sha 0f006042313a). The acceptance wording and the plan disagree.
What the plan must say instead: make q1 a by field, status and reason count of all rows of the three fields and their neighbours, taken before and after. Add a count of lots where the peak differs from height_max_m (rounded to 1e-9) and a row-by-row before/after differential of every other field. State that acceptance 6 means two runs, or fix the acceptance wording.

### reality-check#3 MED: the three rows serve three building types, but the data check, the counts and the keys cover houseplex only
Where: scripts/seeds/bylaw/layer3-catalogue.json:379; Quote: refuse(fitted_ridge_runs_other_way); l2(main_wall_height_m)
What is wrong: Rows :379, :385 and :387 are tagged for detached_house, detached_houseplex and house_with_secondary_suite.
- Where the stored main wall cell is not a number, the (b) branch also fires for the detached and suite types. The known case is an RT lot, where M-186 gives no main wall rule for any building. The same applies to any lot whose wall cell is unlimited or unregulated.
- The golden-25 key has a non-number wall cell only on the six RM houseplex cases. I checked every lot and type in inputs.jsonl, with the pitched-run override: 69 of 75 cases have a numeric wall.
- So no key line, no differential case and no query covers a detached_house or suite row on such a lot.
- q1 and the predicted "other houseplex rows do not move" are houseplex-only. After the recompute, detached_house or suite rows on the 2 or 3 RT lots may move, and nothing predicts or tests it.
What the plan must say instead: add one edge per building type, E1 (unregulated wall) on detached_house and on house_with_secondary_suite. Count the three fields for all three types before and after. Predict the movement for non-houseplex types by name. Say whether a moved detached or suite row stops the card.

### reality-check#4 MED: the M-201 count (q5) has no defined key, and the plan never says what the customer then sees
Where: docs/specs/01-pipeline/69a_mcbylaw_register.md:343; Quote: An unlabelled RM lot gives a houseplex 12.0 m (verified review finding).
What is wrong:
- q5 counts unlabelled RM houseplex lots (no HT value) by stored height_m, but it names no column. In the golden parcel rows HT is not in zoning_zn_string. A0289's label is (f12.0; u4; d0.8) and its height of 11 m comes from zoning_overlays.height_overlay. Unlabelled therefore has to mean no HT in the label and no height_overlay. Without that, q5 will count labelled HT 10 lots as gaps or miss real ones.
- This card sets the pitched peak to the stored limit. On a lot that should be 12.0 m but stores 10, the report goes from a dash to a plausible but wrong figures set: peak 10.00 m, wall 7.748 m, 3 storeys. M-201 and the golden fixtures give 12 m, 4 storeys, wall 10.26 m for the same lot type (A0179, A0399).
- The dev data check shows 1,355 of the 1,368 lots at 10 m and only 7 at 12 m. The six golden lots account for A0179 and A0399 at 12 and the four 11 m lots, so the 10 m bulk is unexplained.
What the plan must say instead: define q5 by the overlay and label columns, and save the lot ids with their stored height_m. State in the plan the customer outcome of an M-201 gap (a plausible but one-storey-low peak and wall). Report the q5 count prominently in the result record. It need not be fixed here.

### reality-check#5 LOW: the stored 3-storey wall will be 7.747999999999999, not 7.748
Where: scripts/seeds/bylaw/layer3-catalogue.json:387; Quote: refuse(fitted_main_wall_above_max); l2(main_wall_height_m)
What is wrong:
- The (b) wall is s2 + w × 2.512 + 0.212. In JS doubles (the evaluator does plain adds and multiplies) this is 7.747999999999999 for w = 3. For w = 4 it is 10.26. I computed it with node from the logic_variables defaults 2.3 and 0.212.
- The value is not rounded when stored. parcel_maxbld_scenarios.value is unconstrained NUMERIC (migrations/309_parcel_maxbld_scenarios.sql:28), so it holds the noisy number.
- Plan section 11 predicts "wall 7.748 on 1,357 lots", and T5 E5 says wall 7.748. An exact-equality count query or toBe(7.748) gives 0 or red.
- Peak and allowance are fine. The peak is exactly 10, 10.5, 11 and 12, and E5 gives 8.488. The allowance is 2.2520000000000002 and 2.7520000000000002 on the 3-storey lots. The guard compares at 9 places (evaluate-l3.mjs:207), so it cannot fire on noise.
What the plan must say instead: say the wall is compared to 1e-9 in every test and query, never by equality. Round the count queries at 9 places.

### reality-check#6 NIT: T6 says 63 numeric-wall cases; there are 69
Where: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts:221; Quote: if (num(r.height_fit_pitched_m) === null || num(r.main_wall_height_fit_pitched_m) === null) continue;
What is wrong: 69 of the 75 golden cases have a numeric pitched-run wall cell. The 6 non-numeric cases are the RM houseplex ones. The 63 is the number that are also computed. The 6 refused cases are A0553 houseplex and suite, A0166 on three types, and A0094 houseplex. They have numeric walls and are not in the 63. Because the P4 loop skips null peaks, n = 63 stays correct (T7). T6's differential over "the 63 cases with a numeric wall cell" silently leaves out 6 numeric-wall cases.
What the plan must say instead: run the T6 differential on all 69 numeric-wall cases. Reserve the number 63 for the P4 count of cases with both figures.
