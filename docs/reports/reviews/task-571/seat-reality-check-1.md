### reality-check#1 HIGH: `permitted` on the renovation sections is empty by design but is not on the by-design list, so F3 fails a good run
src/lib/report-projection/project.ts:359 "never a permitted row (layer3-catalogue.json), so an option of one of them"
- The page table binds `permitted` (rule reason_text) on o7 and o9 to o13. Their building types (renovation_addition, _expand, _interior, _basement_underpinned, _basement_finish) never store a permitted row. project.ts:358-359 and :670-673 say the page reads the option's own size field instead.
- Real data agrees: zero renovation rows on dev (GAP-TRACE gap 2, FIELD-DB-CHECK) and q3c = 0 on the test stack.
- Plan section 7 lists D as "renovation figures made at the pick: o7, o9 to o13 catalogue reno_*". That names the reno_* fields only. DC1 runs per (option, building type, field), so (o9, renovation_addition, permitted) has no stored row and trips F3. That is 6 option sections with a by-design gap flagged as a real one.
- The rehearsal DATA-CHECK would then be FAIL, and dev c1 refuses (5.4).
- Change: make D rule 1 read "every catalogue field the page binds on a renovation building type, `permitted` included (project.ts:358-359, :670-673; renovation rows need an owner entry, compute-maxbld-scenarios.js:195-205)". Make the dry test d03 plant `permitted` on o9 and expect PASS. Also confirm F9's "catalogue o7 9, o9 to o13 2 each" counts `permitted` in each (verified: o7 = 8 reno_back_* plus permitted, each of o9 to o13 = 1 size field plus permitted).

### reality-check#2 MED: the expected-added-row spec lists one coa field with non-"not evaluated" rows; there are two
scripts/seeds/bylaw/layer3-catalogue.json:395 "coa_gfa_max_m2 − gfa_max_m2"
- P:43 says every one of the 24 new keys is not evaluated. P:218 (V3) excepts only `coa_gfa_max_m2`, with 19 rows.
- MB42-RECAP teststack/PASS.txt line 11 shows two fields at 5,744 of 5,763: `coa_gfa_max_m2` and `coa_increment_sqm`. Both are 19 rows short.
- `coa_increment_sqm` is the expression `coa_gfa_max_m2 − gfa_max_m2`, so it is non-evaluated on the same 19 type-rows.
- If keys/q7-v3-want.json is written from the plan text, V3 fails a correct run (19 added rows would not match the want). If it is written from the files, the plan text is wrong.
- Whether those 19 rows carry a value or are not_buildable is not in the saved files. UNVERIFIED.
- Change: correct F2 and 5.3 to "coa_gfa_max_m2 and coa_increment_sqm, 19 rows each, status and value taken from MB42-RECAP". Pin the exact 19 type-lot rows in q7-v3-want.json. State in predictions.md which of them hold a value, so V0 does not report them as value on 0 lots.

### reality-check#3 MED: the predicted houseplex pitched-height count is off by 2
docs/reports/red-evidence/MB-122/result-table.md:47 "houseplex computed 332 (R 5, RD 327)"
- P:313 predicts `height_fit_pitched_m` on houseplex rises from 332/1,921 to "about 1,698 (+1,366)".
- MB122 moves 1,366 RM and 2 RT houseplex rows in that field (q7-diff.out lines 1 and 2; result-table.md:47 gives 1,368).
- 332 + 1,368 = 1,700, not 1,698.
- predictions.md is pinned in C0 before any run. A pinned 1,698 fails a correct run, or the lane "reads" the 2-lot difference, which the plan forbids.
- The same rows are 332/1,921 = 17.3% before and 1,700/1,921 = 88.5% after. That matches the 88.5% the 12-22 check already shows for `footprint_fit_pitched_m2` on houseplex.
- Change: pin 1,700 exactly (not "about"). Add the equivalent exact after-counts for `main_wall_height_fit_pitched_m` and `roof_allowance_pitched_m` on houseplex. Their rows move 1,366 + 2 each, from not_applicable or unregulated. The 332 baseline there is not in the saved files, so read it from pf.

### reality-check#4 MED: the 5-point drop rule is too loose for a recompute whose expected moves are known exactly
src/lib/report-projection/project.ts:381 "const COMPUTED = 'computed';"
- The rule (P:307) lists a field only if its filled share falls more than 5 points below dc-before. 5 points is 96 of 1,921 lots.
- The recompute moves 4,116 rows, all not_evaluated/not_applicable/unregulated to computed, never the other way (q7-diff.out). Outside the three pitched fields and the 8 new coa fields, every (option, type, field) count of lots with a value must be exactly equal before and after.
- Today a defect that blanks 90 lots in `gfa_max_m2` (4.7%) passes silently. A cumulative loss under 5 points also passes.
- The baseline is "the previous pass" = dc-before only. In the rehearsal it is read from F7's test-stack file; on dev it is pf's live read. The two baselines are different files, and the rehearsal's no-drop result says nothing about dev's rows.
- The 12-22 counts are never used as an independent baseline. Examples: depth_fit_m 5,730/5,763; `height_fit_pitched_m` 4,130/5,763; `suite_interior_pitched_sqm` 1,899/1,921; `permitted` 5,751 + 12.
- Change: replace "more than 5 points" with an exact rule. Add F5: lots-with-value after != before for any (option, type, field) other than height_fit_pitched_m, main_wall_height_fit_pitched_m and roof_allowance_pitched_m on houseplex and the 3 types at RT. Predict the exact after-counts. Keep the 5-point list only as a second, extra warning. Pin the 12-22 counts as a second baseline and print dev's dc-before beside them.

### reality-check#5 MED: gap-hidden pairs for options 5, 6 and 8 are in neither F2/F3 nor the LISTED set
src/lib/report-projection/project.ts:23 "The stored set is the page table's own: the types its option sections draw"
- The page table binds nothing on o6 and o8 (o8 parts have only pending size.badge and size.value). o5 binds only `nbr_answer` (read at read time).
- None of the three has a scenario, so no stored type belongs to them.
- Section 7 builds H from the "From above / from the side" and "Max build size" rows of option-5/6 and r1..r6. That needs a building type that the page table does not give; P:277 already marks the option-to-section map UNVERIFIED for r1..r6 and garden 5/6.
- D line 3 is "Options 5 and 6 while hidden" and does not name o8.
- Real data shows the one real gap here (GAP-TRACE gap 6): the garden types store `addon_depth_fit_m` etc. and have zero `depth_fit_m` rows. H pairs for o5 and o6 will read 0 lots.
- F2/F3 apply only to B, and "LISTED" names only "H count mismatches". A 0-lot H pair is neither FAIL nor listed, so the one real o5 gap is invisible in DATA-CHECK.txt.
- Change:
- State that o8 binds no field and o5 only `nbr_answer`, so B is empty for o5, o6 and o8.
- Add a LISTED line: "H pairs with value on 0 lots, by option and type, with owner (task-135/task-78; o6 MB-107/task-300)".
- The data check needs no new field set; it must only print the pairs, not judge them.

### reality-check#6 MED: dev has no check that the compute gate will let the step run
scripts/lib/source-version.js:419 "return { skip: true, reason: 'no_upstream_changes', ...base };"
- The step is gated. It skips when no upstream run, completed or not, has finished since its own last completed run, and when completed upstream runs reported zero changes (source-version.js:406-419).
- Dev's own last completed run was 2026-12-07 17:31. Resolve_bylaws last ran 11-17 (GAP-TRACE gap 7).
- MB122-RECAP's PREFLIGHT q12 was exactly this read ("none = run 1 would be a gated skip"). The test stack passed it only because of stranded running and failed upstream rows (resolve_bylaws running 2, link_parcel_abutments failed 1).
- The plan's pf list (section 4) has no such read. It runs c1, takes the lock and the 1 GB copy, then c2 would write nothing. It would STOP at "rows_back 851,003" with the lock held, after about 1 h of polling or at the first poll.
- On dev, MB119 ran with `upstream_non_completed` 3 and `upstream_stale_running` 2 on 12-07. Whether dev still holds them is UNVERIFIED.
- Change: add to pf and to c1's refusals an "upstream gate" read. It is the source-version.js query with dev's own and upstream slugs, run read-only, expecting non_completed > 0 or completed_with_changes > 0. If it reads zero, c1 REFUSES before the lock (a grounder rules on the bypass). The rehearsal must also read it on the test stack.

### reality-check#7 MED: "dev ends as the rehearsal ended" rests on input equality that INPUTS_FP does not fully check
scripts/compute-maxbld-scenarios.descriptor.json:45 "bylaw_resolution_units"
- The arithmetic holds: 419 × 1,921 = 804,899; 443 × 1,921 = 851,003; 24 × 1,921 = 46,104; 851,003 − 804,899 = 46,104; 1,372 × 3 = 4,116; per type 65/69/74/69/73/69 + 5/3/5/3/5/3 = 70/72/79/72/78/72.
- Dev's 12-22 start (804,899 rows, one sha set 0f006042/66c814b3, computed_at 12-07 16:29) equals the test stack's F7 copy only by row count, sha set and fingerprint 228fcf9d.
- F7 is a file in the MB119-GO2 teststack folder, not rows read from dev. It is the test stack's own MB119 rehearsal state, and its fingerprint matching dev's c3-fp is the only link.
- GAP-TRACE read dev's counts and shas on 12-22, not its fingerprint. The fingerprint check is first made in pf q5b, which is not yet run. UNVERIFIED.
- Differences between dev and the test stack that decide whether dev ends as the rehearsal ended:
- a) The test stack never ran this exact change. MB122 run 1 started at 851,003 rows (0 new, 851,003 rewritten). This card starts at 804,899, inserts 46,104 and rewrites 804,899. That is the MB119 shape (180,574 new + 624,325 rewritten). Equality with MB122 run 2 (V2, END_FP eafde500) holds only if every input is equal.
- b) INPUTS_FP hashes the rows of 4 tables over the 1,921 lots (results, option results, abutments, lot stamps). The step also reads `bylaw_resolution_units` and `bylaw_resolution_texts` (descriptor reads), which L2_COUNTS checks by count only. A changed text or unit with the same count passes. Add md5 over those two tables' content to q9b/INPUTS_FP.
- c) Test stack pipeline_runs ids are ~4482, dev ~4459 (PREFLIGHT, MB119). This is harmless, but the restore filter and c2's "one run row after PR0" must read the per-target PR0 (the plan does).
- d) Test stack MIGS_STATE is 326|347. Repo migrations 348 to 350 exist. 348 is settings only (a footprint ratio and descriptions), so it is probably not a compute input, but SETTINGS_WANT covers only the 37 descriptor variables. Say so, and record dev's schema_migrations next to the test stack's in pf.
- Change: widen INPUTS_FP and SETTINGS_WANT as above. Make "END_FP and V2 equal on dev" a c3 FAIL on a mismatch, not a note. Also store dev's q5b fingerprint in pf. A mismatch there would mean the dev start is not F7.

### reality-check#8 MED: the parcels check counts raw columns, not what the page reads
src/lib/report-projection/read-stored.ts:61 "CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot,"
- P:287 (DC2) counts raw non-null parcels columns and only "notes" the read guard.
- FIELD-DB-CHECK shows the guarded counts on the 1,921 lots: is_corner_lot and is_through_lot 1,918 of 1,921, while the raw booleans are 1,921 (NOT NULL). Three lots show the dash on screen and DC2 says 1,921.
- Bound parcels fields on o1 to o4 and o7, o9 to o13 are heritage, ravine and corner (yes_no). `lot` also binds through-lot, irregular, ambiguous, policy road, laneway.
- Change: DC2 must run the same CASE expressions as PARCEL_SQL (read-stored.ts:60-72) and report raw and guarded counts per column. The F2 rule compares guarded counts. Heritage true is 1 of 1,921 and sixplex true is 10 of 1,921, so the dash vs "No" distinction needs the guarded count.

### reality-check#9 MED: the saved check has no value ranges, so 130.5 m and 10,269 and 30,807 m² pass silently
src/lib/report-projection/project.ts:356 "const displayedSize = (rule: string, m2: number): number => (rule === 'area_m2' ? Math.round(m2)"
- DC1 columns (P:286) are in_scope, lots_with_row, lots_with_value and counts by status. They have no min, max or outlier list.
- Already known from the 12-22 reads and unchanged by this recompute (only the three pitched fields move): depth_fit_m maximum 130.5 m; a footprint maximum 10,269 m² and a GFA maximum 30,807 m² on some lot (field and lot not identified, UNVERIFIED).
- A lot at 30,807 m² draws as about 331,600 sq ft via displayedSize. It will be on screen unless it is hidden.
- Change: add DC10 per bound numeric field and type: min, max and 99th percentile. List the lot ids where footprint_fit_m2 or gfa exceeds `lot_size_sqm` x 1.0 (and gfa above footprint x storeys), where depth_fit_m exceeds `parcels.depth_m`, and where storeys are not 2 to 4. State in predictions.md that the three outliers are expected and are listed, not failed. Name which field and lot each is.

### reality-check#10 MED: the plausibility cases the operator is asked about are counted, not listed
docs/reports/red-evidence/MB-122/affected-lots.sql:28 "count(*) FILTER (WHERE pitch_open AND span > 0 AND (peak - wall) / span < 0.1) AS q8"
- q8 returns a count. The plan expects "q8 houseplex 5" (0 to 5) but saves no ids. Section 7's "lot ids are saved" covers DC9 only.
- Operator item P1 is the 2 Roywood lots (290889 at 235-239 and 477106 at 251-257), each with detached_house and house_with_secondary_suite. That is 4 type-lot pairs. Before: not_evaluated and unregulated. After: peak 10.5, wall 7.748, allowance 2.752.
- 7.748 + 2.752 = 10.5, so the three values are consistent. Peak equals the stored `height_max_m` 10.5, which is the by-law limit with the ridge at the limit.
- The 2 RT houseplex rows (which also move) are not listed anywhere. DC9 covers RM only.
- A pitched roof whose peak is within 10% of the span above the wall reads as almost flat on screen. Those are the five lots.
- Change: d1 writes into DATA-CHECK.txt, for the operator:
- the 2 Roywood lots (both types) and the 2 RT houseplex rows, with peak, wall, allowance, limit and zone;
- the 5 q8 lots with parcel id, address, peak, wall, span and the rise ratio;
- which lot each row belongs to.
- Predict the ids from MB122-RECAP run2/q7.tsv and parcels.tsv so the rehearsal can check them. The dev q8 baseline (0 before) was measured on the test stack only. Dev's own q8 before is not in any saved file, so read it in pf. UNVERIFIED.

### reality-check#11 LOW: the c2 and rehearsal timings are scaled from the wrong run
scripts/compute-maxbld-scenarios.descriptor.json:225 batch_size_from_config
- P:232 gives c2 66 to 72 min as 3,752 s x 1.057 = 3,966 s. 3,752 s is MB119's rehearsal c2.
- MB122-RECAP's own run of this step, same 851,003 rows, took 4,106.9 s (cap.out "completed in 4106.9s", 68.4 min). The rerun took 4,201.0 s. That is already above 3,966 s before any VACUUM FULL.
- Dev's MB119 step took 3,735.6 s for 804,899 rows (dev/cap.out), a first insert-heavy run. The all-rewrite MB122 run is 10% slower per row.
- The 2 h 20 min of MB122 (12:39:56 to 14:59:35) is two step runs (4,107 + 4,201 s), a golden capture and two VACUUM FULLs. A single run is half of it. That is the only basis the plan has for 90 to 100 min, and it is not written down.
- Estimate from the measured file: c2 about 4,107 s (68.5 min) + VACUUM FULL 1 to 2 min = 70 to 71 min, up to about 75 min with 46,104 inserts and the larger index. The rehearsal is p0 4 + pf 3 + c1 2 + c2 71 + c3 3 + d1 3 + hooks 5 + restore 1 + home 4 = about 96 min, so 95 to 105 min. The dev GO is 2 + 71 + 3 + 3 = about 80 min (P:253 says 75 to 80).
- Change: cite cap.out 4,106.9 s as the basis in section 5.6 and 6. Use "70 to 75 min" for c2, "about 80 to 85 min" for the dev GO and "95 to 105 min" for the rehearsal. State that RR-1325's 65 to 75 min is c2 alone.

### reality-check#12 LOW: the predicted storage is about 5 MiB low for dev
docs/specs/01-pipeline/69a_mcbylaw_register.md:696 "the more storage is this an issue for run time?"
- The plan predicts "about 1,809 MiB" for dev, taken from the test stack's 1,808.84 (1,110.52 + 0.24 + 3.66 + 698.08).
- Dev's non-table figures at 12-07 were pop 0.27, records 3.49 and L2 699.34 (dev PASS.txt).
- Dev's expected end is 1,110.52 + 0.27 + 3.49 + 699.34 = about 1,813.6 MiB. Dev's table grows 46.3 MiB, as on the test stack (1,064.20 to 1,110.52).
- The line is still 1,650 and the result is over it by about 164 MiB, so the verdict is unchanged: OVER-LINE, reported and passed under RR-1327 item 3.
- If VACUUM FULL fails (lock_timeout 60 s on a busy session), the table sits at about 2.2 GiB (c2-size-before 2,323,709,952 on the test stack). The plan should say whether that is a STOP.
- Change: write "about 1,813 MiB" and add "if the VACUUM FULL is refused, the figure is about 2,200 to 2,400 MiB and c2 STOPs, not passes".
