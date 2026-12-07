reality-check seat, task-496, PLAN-496-v3 (board head 7560a30ab). I ran no database command and wrote no file. Row dumps were read with awk, cut, sort and wc on stdout only. Findings are listed first. Every figure I did reproduce is listed after them.

### reality-check#1 MED: AUDIT_WANT lists 8 asserted pairs and cites the catalogue as :139-151, but the catalogue has 9 asserted pairs and runs to :152. The pitched main-wall pair is missing.
Evidence: git show cc64627fb:scripts/seeds/bylaw/layer3-catalogue.json, lines 140-154. The kinds read: asserted at :140, :141, :142, :145, :146, :149, :150, :151 and **:152 pitched_fitted_main_wall_above_max (row main_wall_height_fit_pitched_m, reason fitted_main_wall_above_max, kind asserted)**. Expected at :144 and :148. Warn at :143, :147, :153 and :154. Plan lines 135-137 name the eight asserted pairs up to :151 and stop there. Plan line 135 says "catalogue at PIN (layer3-catalogue.json:139-151)".
Fix: in section 3 AUDIT_WANT (plan lines 135-138), widen the range to :139-152 and add `main_wall_height_fit_pitched_m / fitted_main_wall_above_max (:152)` to the "0 for every asserted pair" list. Then state that the warn rows (:143, :147, :153, :154) are out of the pin, or pin them. Without this, the c3 audit query as planned would not check one asserted pair. The "audit counts 0" card note (plan line 281) needs the same count.

### reality-check#2 LOW: Section 1 asks for "the 37 declared settings values" on dev's start state, but dev has 36 at that point (340 absent). Section 3 c1 says 36.
Evidence: plan line 64 ("the 37 declared settings values") against plan line 158 ("The 36 settings present before 340"). The descriptor at pin has 37 config.logic_variables entries, including compute_maxbld_scenarios_max_detail_keys and houseplex_min_units. MB119-RECAP teststack/c3-run1-meta.json config has 37 keys. 37 minus the 340 key gives 36.
Fix: plan line 64 should read "the 36 declared settings values present before 340 (37 after)".

### reality-check#3 LOW: The run-time anchor "about 4,200 s" has no source in the plan. The measured step durations are lower.
Evidence: plan line 141 ("about 4,200 s") and §5 plan lines 235-236 name the 7,416 s and 3,705.9 s figures only. Measured:
- MB119-RECAP cap/docs/reports/golden/compute_maxbld_scenarios/post/standalone.json duration_ms is 3683635, which is run 1 of MB119 from a 415 start.
- MB118-RECAP duration_ms is 3705888 (plan figure reproduces).
- MB119 teststack/job.log:629 shows 804,899 rows at the 22:41:41 poll, 4,226 s after the 21:31:15 c2 start. This is probably where 4,200 s comes from.
- MB119 job.log:669 gives 7416s for c2, and it includes the rerun.
Also, card line 41 still says "about 98 minutes by an earlier note, unverified", and the plan never says that figure is superseded.
Fix: in §5, add "MB119 run 1 3,683.6 s (cap golden duration_ms 3683635); c2 start to rows complete 4,226 s (job.log:629)" and say 4,200 s is that bound. Add one sentence that the card's 98 minutes is superseded.
The estimate is fair. MB118 run 1 went from 625k to 797k rows with 172,890 inserts, and this run has 180,574, about 4% more. MB119 run 1 is a second data point. The residual risk is the plan's own "dev-equals-test UNVERIFIED".

### reality-check#4 LOW: "the board is 138 commits ahead of origin/wf1/mb-rulings" does not reproduce. It is 140.
Evidence: git rev-list --count origin/wf1/mb-rulings..7560a30ab gives 140 (origin/wf1/mb-rulings is e256c0d85, HEAD is 7560a30ab). Plan line 9 says 138, and §3 rehearse.zsh uses "gate --ci over 138 commits" (plan line 241 section 5).
Fix: change to 140, or say "about 140".

### reality-check#5 LOW: The plan has no disk budget. The 6 GiB floor is a c1-only check against a peak that is close to it, and the rehearsal's extra writes are not counted.
Evidence: plan line 54 gives 35 GiB free, and `df -h ~/Buildo-scratch` shows 35Gi free at 92% used, so that figure reproduces. Plan line 160 requires "disk at least 6 GiB" (same as MB119 expect.zsh DISK_NEED = 6 GiB). Sizes read:
- pre-inc6-table.copy is 670,461,011 bytes (this is the pre-go2 copy, about 670 MB).
- pre-mb119-table.copy (797,215 rows) is 1,033,755,210 bytes, so the 804,899-row pre-p0 post copy is about 1.04 GB.
- c1-rows.tsv is 143 MB. c3-rows.tsv is 199 MB.
- VACUUM temp: MB119 job.log:660 shows 1,115,987,968 bytes after, so about 1.1 GB.
- Pre-vacuum table was 2,220,122,112 bytes after two runs (job.log:657). The copies and row dumps are 0.67 + 0.14 + 0.2 GB. The table grows by roughly 1.5 to 2 GB during the step, plus WAL.
- Rehearsal peak is therefore about 5 to 7 GB, which is near the floor.
Fix: add one line in section 3 or §5 giving the budget, for example "rehearsal writes about 2.1 GB of files plus table growth to about 2.2 GB plus VACUUM temp 1.1 GB; 35 GiB free is ample; c1 floor 6 GiB". Consider raising DISK_NEED for the rehearsal.

### reality-check#6 LOW: Several figures are taken from the test stack and read as dev's. The plan flags this for the fingerprint and start state but not for the census, END_FP or storage.
Evidence:
- compare-dev-test-20261117.out:1-10 compares only the start fingerprint and row counts, dated 2026-11-17, three weeks old.
- CENSUS_WANT (MB119 PASS.txt:7), END_FP (PASS.txt:12) and the Layer 2 storage figure 698.08 come from the test stack only. 698.08 is the same in MB118 and MB119 c1-storage.out. Dev's Layer 2 size was never read, and row counts say nothing about bloat.
- content_sha includes settings_sha (compute-maxbld-scenarios.js:696, over declared setting values), layer2_table_version and switchboard_sha (:134-166). END_FP on dev therefore holds only if dev's setting values and lot stamps equal the test stack's. The c1 checks SETTINGS_WANT and LOT_TV cover this.
- I checked that migration 338 (dev applied, test stack held) creates nearby_coa_* keys, and that "coa_reach" does not appear in the compute module, the step index, the descriptor or the seeds directory. The plan's "compute does not read 338" claim holds.
- Storage: 1,762.61 is over the 1,650 line by 112.61 MiB. It is only a pass or fail question if dev's Layer 2 is more than 112 MiB smaller, which is unlikely. Q1 as written is fine.
Fix: in §9 Q1 or §1, add that dev's Layer 2 storage and END_FP are expected equal to the test stack's and are checked at c1 and c3. Include the Layer 2 table sizes in the Q2 read list at plan line 69, which only says "storage MiB".

### reality-check#7 NIT: The storage sum silently drops a fourth measured figure. The "five lot-12389 moves" description says "value/unit 2" without saying why.
Evidence:
- The storage line in MB119 PASS.txt:10 reads 1064.29|0.24|3.49|698.08 sum=1762.61. The 3.49 is the street index (c3.zsh:82-83 sums fields 1, 2 and 4). The plan §9 line 294 shows the sum without naming the exclusion.
- The "value/unit 2" count is the two value rows, gfa_max_m2 and addon_main_gfa_m2. Their value goes from 76.6122 to NULL with the unit m2 unchanged. The other three moves keep value \N.
Fix: add "(street index 3.49 not in the sum, c3.zsh:83)" at plan line 294. Add "value/unit 2 = the two rows whose value goes to NULL" at plan line 129.

## Reproduced (each recomputed from its source)

**Counts and per-type figures** (plan lines 36-45, 125, 127, 181-182)
- 1,921 lots in both row dumps. 624,325 and 804,899 lines in c1-rows.tsv and c3-rows.tsv respectively.
- 1,921 x 325 = 624,325. 1,921 x 419 = 804,899. 1,921 x 94 = 180,574. 419 - 325 = 94.
- Per-type counts from the dumps: start 52/52/61/52/56/52 (sum 325), end 65/69/74/69/73/69 (sum 419). Per-type deltas 13+17+13+17+17+17 = 94.
- KEYS_OLD (MB118-RECAP inc6-517df6c22.json) per_type matches the start counts. KEYS_NEW (MB119-RECAP patched-a8e422cdb.json) matches the end counts.
- The copies' sha and shape: pre-inc6-table.copy has 624,325 lines, 17 columns, sha 2b337c84 (matches .sha256). pre-mb119-table.copy has 797,215 lines, 17 columns. pre-mb118-table.copy has 624,325 lines.

**RUN1_WANT 1921|180574|624325** (plan lines 128, 185)
- Descriptor counters at pin: records_total = matched.processed, records_new = written.e1.inserted, records_updated = written.e1.updated. Total is the lot count, new is inserted rows, updated is rows rewritten.
- Real runs:
- D7 (inc6 c3-runs.out): 1921|0|624325.
- MB118 (c3-runs.out:4468): 1921|172890|624325.
- MB119 (c3-runs.out:4470): 1921|7684|797215.
- Each updated figure equals all old rows. MB118 c3-rowcheck.out says "sha 624325". MB119 c3-rowcheck.out says "sha 797215".
- MB118 added 172,890 = 1,921 x 90 (415 - 325), and MB119 added 4 more.
- The plan statement "updated counts content_sha rewrites, not value moves" is true.

**The five lot-12389 moves** (plan lines 36-45)
- An awk join of inc6 recap teststack/c1-rows.tsv and MB119 c3-rows.tsv gives: matched old 624,325, sha moves 624,325, value/unit 2, status 5, flags 5, added 180,574, missing 0. Same as the plan's rowcheck line.
- The five keys and their before/after reproduce exactly:
- gfa_max_m2: computed to not_buildable, 76.61219999999999 to \N.
- unit_area_m2: not_evaluated to not_buildable.
- addon_main_gfa_m2: computed to not_buildable, 76.61219999999999 to \N.
- addon_suite_gfa_a_m2 and addon_suite_gfa_b_m2: not_evaluated to not_buildable.
- Value/unit 2 means exactly the two NULL-ed values. Status 5 and flags 5 cover all five. No other move exists.
- Lot 12389 is not in the golden-25 fixture at pin (0 hits in inputs.jsonl, manifest.json and expected.jsonl). It is a cohort lot.
- It is the only lot that gains a houseplex gfa_max_m2 not_buildable: the count goes from 6 to 7. Lot 12389 is named as "lot 12389's case" in task-508's plan (docs/reports/reviews/task-508/plan-engineering-eng-all.txt:8 and in-plan-compliance-bylaw-133-p1.txt:986, "0 units, lot 12389's shape: F = 30"). One lot is plausible for the houseplex minimum.
- inc6 c3-rowcheck.out says D7 had 0/0/0 moves. MB118 c3-rowcheck.out says 2/5/5. MB119 c3-rowcheck.out says 0/0/0.
- D7's end rows and MB118's start rows are identical in columns 1-7, with the same md5 of cut -f1-7. So MOVES_WANT holds from either the 419a9d75 or the f93ab24c start.

**Lot 173273, detached_house, c3-rows.tsv**
- All ten values reproduce: rear_yard_fit_m 16.01135972461274 (16.01136 at 5 places), wall_storeys_fit 2, main_wall_height_fit_m 5.236. Seven pitched rows:
- depth_fit_pitched_m 13.950320514387904 (13.95032)
- height_fit_pitched_m 5.976000000000001
- main_wall_height_fit_pitched_m 3.476
- rear_yard_fit_pitched_m 15.249679485612095 (15.24968)
- roof_allowance_pitched_m 3.2520000000000007
- storeys_fit_pitched 2
- wall_storeys_fit_pitched 1
- Lot 173273 is in the golden-25 manifest (manifest.json:28), so it is a golden lot.

**Census and fingerprints**
- CENSUS_WANT (MB119 PASS.txt:7 and c3-census.out) matches: 11526/11502/24/38/6, P_ne 0, H_ne 6. 11526 = 1,921 x 6. 11502 + 24 = 11526. Tallies: 6 ambiguous_zone + 18 exception_not_authored = 24, and 6 unlimited_in_arithmetic = H_ne 6.
- The census in MB119 was derived at c1 from the 797k start. The plan correctly stops doing that, since the 624k start predates task-508.
- Fingerprints:
- 419a9d75f0092b84fcd453f59487d516 is the inc6 c1-fp.out and the 2026-11-17 dev compare. It names the dev start state, the pre-inc6 copy and START_FP.
- f93ab24c is the D7 end and MB118 start (a different 624,325-row state).
- 9ef9b208 is the MB118 end and MB119 start.
- 228fcf9d2344cf838c221a348bdf4f75 is the MB119 end (PASS.txt:12).

**Migrations**
- git rev-parse and shasum at cc64627fb: 339 blob 03d5ded5, sha256 ff0803427d5a... (matches dev job.log checksum, MB118-339/dev/job.log:57-58). 340 blob 49524e3c, sha256 26fdae454299a7f5...
- md5 of the seed descriptions I extracted: 339 is 6e03f8d83bff8017be4072234f05cbfc (value 2). 340 is 3126e7f3d4121ea9e037c2475009e2cd (value 50). The plan's 2|6e03f8d8 and 50|3126e7f3 match expect.zsh:19-22.
- Dev timestamps match MB118-339/dev/job.log (mig_recorded 19:28:51, c3 PASS 19:28:52) and MF110-338/dev/job.log:44-46 (338 applied 19:28:49).
- MB119 job.log:531 lists 338 among held. UNDO.txt:3 shows 313 rows.
- Pin and tree: 134 files in the a8e422cdb to cc64627fb diff. The commits since cc64627fb change only backlog, .cursor and review files. Blob equality of the capture tree to cc64627fb holds for the descriptor, compute module, step index.js, catalogue, bylaw-layer2-input.json, migration 340, golden-25 expected.jsonl and the status module. I did not check building-types.json, logic_variables.json, catalogue.js or migration 339 myself.

**Storage and timing**
- 1,064.29 + 0.24 + 698.08 = 1,762.61. 1,115,987,968 / 1,048,576 = 1,064.29.
- VACUUM FULL took 6 s (job.log:657-661), and the temp-disk figure of 1.1 GB matches the after-size.
- Other timing cites reproduce: c1 16 s (job.log:519), c2 7,416 s (:669), c3 7 s (:1178), c4 0 s, MB118 c1 15 s.
- POLL_MAX 180 x 60 s = 10,800 s = 3 h, and 3 h is 2.6 times 4,200 s. MB119 expect.zsh:44 has POLL_MAX 1560 (26 h), so the plan's change is correct.
- Declared settings 37 after 340 and 36 before. SETTINGS_WANT without 340's key is 36.

**Other figures**
- Population 1,897 plus 24 golden lots outside it equals 1,921 (MB119 PREFLIGHT.out:2; 1897|1921).
- Dev-vs-test compare: eight row counts SAME in compare-dev-test-20261117.out:3-10. Lot stamps 440093 match LOTS.
- Key files: KEYS_OLD inc6-517df6c22.json and KEYS_NEW patched-a8e422cdb.json exist.
- Card front matter lists TASK-486, 507, 508 and 130, priority high and label LANE-RECORDS, so the card cites in plan lines 278-279 hold.
- Cross-field claims: I found nothing that cannot both be true, apart from findings 2 and 4.

## UNVERIFIED
- Dev's current fingerprint, rows, lot stamps and run-gate row. No database was read. Dev equals test for the census, END_FP and Layer 2 size is unproven (finding 6).
- The 12389 moves being the only expected moves on dev. They are derived from test-stack dumps only.
- The memory floor and the MD:NNNN ruling cites (RR-0709, RR-0843, RR-0845, RR-0856). I did not open MORNING-DECISIONS.md.
- Blobs I did not hash: building-types.json, logic_variables.json, layer3-catalogue.json equals the catalogue file I did hash, and migration 339 at the capture tree. The grounder matched them.
- Unmeasured: the p0 and r-restore durations and the rehearsal hooks gate time. The plan itself says these are unmeasured.
- The line-number cites into MB119 c1.zsh, c2.zsh, common.zsh, rehearse.zsh and the step index.js:7835-7842. I did not read them.
