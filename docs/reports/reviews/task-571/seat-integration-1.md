### integration#1 HIGH: the dev input guard and the F3 equality check leave out the evaluator the step loads
scripts/lib/compute/maxbld/rows.js:8 "const l3 = require('../../../analysis/bylaw/evaluate-l3.mjs');"
- **Gap:** P:46 (F3) and P:149 (INPUTS_STILL) watch only scripts/seeds/, scripts/lib/, docs/reference/bylaw-layer2-input.json, scripts/compute-maxbld-scen* and migrations/.
- **What the step also loads:** rows.js lines 8-9 load evaluate-l3.mjs and evaluate.mjs, and catalogue.js:6 loads dsl.mjs. All three sit under scripts/analysis/bylaw/, which neither pathspec names.
- **Consequence:** a board change to the DSL or evaluator after PIN passes INPUTS_STILL, but the 1,921 lots would be computed by code the rehearsal never ran. END_FP eafde500 is only checked in the rehearsal, never at GO time.
- **Change:**
- Add scripts/analysis/bylaw/ to the F3 diff and to INPUTS_STILL.
- Add the same path to the keys.cjs and seedShas derivation at the origin tip.
- Add a dry test d12 that plants a one-byte change in dsl.mjs and shows the guard red.

### integration#2 HIGH: F3 will fail literally on the permitted field of Options 7 and 9 to 13, which have no stored rows
src/lib/report-projection/project.ts:308 "building_type: s.kind === 'option' && scenario ? (scenario.split('/')[0] as string) : null,"
- **The problem:** o7 and o9-o13 carry scenario renovation_addition in report-page.json, so the building type is renovation_addition. Each of those sections binds catalogue:permitted, which is not a reno_* field.
- **Why no rows exist:** the step makes renovation rows only on an owner entry (the step's own comment on the renovationApplies line reads "no owner entry, no renovation row"). The census shows six stored types and no renovation_addition rows.
- **The plan's list misses it:** the by-design list D (P:280) names only catalogue reno_*, and P:312 predicts "F3 0 once G1 is ruled". FIELD-DB-CHECK covered options 1 to 6 only, so nothing tested this.
- **Result:** the rehearsal data check would FAIL F3 on six pairs, and dev c1 refuses without datacheck=PASS or RULED (P:224).
- **Change:**
- Add to D: permitted on o7 and o9 to o13, with the source project.ts:308 and the step comment on the renovationApplies line.
- Make bindings.cjs write the building type per pair.
- Make d03 plant a renovation_addition pair and show it is classed by-design.
- Correct P:312.

### integration#3 HIGH: the 10 GiB disk floor is below what the same step used on the test stack
scripts/lib/compute/maxbld/rows.js:163 "trace: toList(result.trace),"
- **Plan figures:** P:132 sets DISK_NEED to 10 GiB, with a peak of about 5 GB (copies, dumps, 2.3 GB of table growth).
- **MB122-RECAP evidence:** it measured 13 GiB used in one run. Its run 2 filled the host disk, and OrbStack stopped the container with "No space left on device". After that it raised the floor to 18 GiB and added an in-run guard (DISK_STOP, DISK_VAC, cap_stop). scripts/mctest/nightly.mjs:5 skips below 60 GB free.
- **Why the step is that heavy:** every row's content_sha moves because the shas moved. All 851,003 rows are rewritten, each carrying trace jsonb. P:88 and P:358 name only the "MB119 disk check", which is the 6 GiB form.
- **Why it matters on dev:** the step's timeout is 90 minutes (descriptor step_timeout), against a 66-72 minute estimate. A dev container that stops mid-run leaves a mixed table.
- **Change:**
- Port MB122's DISK_NEED 18 GiB and its in-run guard, not MB119's.
- Add WAL and OrbStack volume growth to the peak line.
- Print the c2 elapsed time against the 90 minute step limit.

### integration#4 MED: the rehearsal leaves the test stack holding dev's rows with no SUITE.lock between p0 and c1
scripts/mctest/nightly.mjs:6 "then the lot sweep on the test stack only"
- **The gap:** P:195-197 order p0, then pf and dc-before, then c1.
- MB119's p0 releases SUITE.lock at its end (p0.zsh:102).
- c1 takes it again about 6 minutes later.
- Nightly mctest and the station suite of lane mcshell565 read the test stack and skip only on SUITE.lock or a running suite process. In that window they see the fingerprint 228fcf9d rows and the 0f006042 shas.
- **Other readers:** tests/e2e/scenarios.json:617 samples lots from the stored cohort. task-544 step (1) reads stored main and side rows on the test stack.
- **What P:188 covers:** the start condition is checked once, before p0.
- **P:197 is silent on release:** it says the driver keeps SUITE.lock after c4, but MB119's c4 releases it. The plan does not say who re-takes it, or who releases it after the home restore.
- **Not scheduled:** the push of task-570 is a 96-commit station suite (60-90 minutes, same lock and stack). It cannot overlap the 100 minute rehearsal, and the plan does not order the two.
- **Change:**
- The driver takes SUITE.lock under its own owner file before p0 and holds it until after the home restore and the fingerprint check. MB122 job.zsh does this (SOWN). Block-level takes and releases are no-ops under the driver's owner.
- Add the order rehearsal, then push station, then GO, to section 5.1.
- Name task-544 as barred from the test stack in that window.

### integration#5 MED: the saved data check does not compare the layer 2 stamp that the report reader compares
src/lib/report-projection/project.ts:592 "if (rows.some((r) => r.layer2_table_version !== stamp.table_version)) moved.push('layer2');"
- **The reader's rule:** freshnessOf marks a lot out_of_date when any row's layer2_table_version differs from the lot stamp, or its catalogue_sha or switchboard_sha differs from the running code's shas.
- **What the plan checks:** FAIL F1 (P:302) covers catalogue and switchboard only. MB119's c3 line layer2_version_is_lotpair is not in the P:90-95 list of c3 checks.
- **Why it matters:** that verdict is what the finished report shows per lot, and it is the reason this card exists.
- **Change:**
- Add to DC8 and FAIL F1: count of rows where layer2_table_version differs from bylaw_resolution_lot_stamps.table_version, which must be 0 on all 1,921 lots.
- Carry layer2_version_is_lotpair into c3.
- Add one line to d1 giving the expected freshnessOf verdict per lot (current, or out_of_date with the moved parts), so a later code move after PIN shows as a data-check line.

### integration#6 MED: the lane's read-only contact with dev before the GO has no ruling for this card
docs/specs/00-architecture/137_mcqueue.md:122 "The DB writer is ONE lane, runs on an operator go, and holds the DB lock."
- **What the plan does:** P:166 has the lane run pf.zsh with JOB_TARGET=dev, and again "by the lane before GO" (P:75). d1 reads dev after c4.
- **Precedent:** the MB119 look at dev was RR-0862. Its recorded reading says: one read-only query set, by the orchestrator only, for task-496 only, "no lane". RR-1367 gives a GO for the run, not for a lane's earlier reads.
- **Change:** add one of these to the plan and the card notes.
- A dated note asking the operator to rule on a lane's pre-GO read-only dev preflight (BEGIN READ ONLY, no lock, only while the dblock is free).
- Or have the orchestrator run pf on dev and hand back PREFLIGHT.out, as RR-0862 allowed.
- The plan also needs to say whether the lane may run pf and dc-before on dev while mcshell565 or any lane is mid-station.

### integration#7 MED: the INPUTS_STILL guard is too wide and will force avoidable 90 minute re-rehearsals
scripts/lib/compute/compute-maxbld-scenarios.js:46 "const INPUT = require('../../../docs/reference/bylaw-layer2-input.json');"
- **Over-wide:** the step's real file inputs are the three seeds (lines 39-41), the layer 2 input file (line 46) and scripts/analysis/bylaw/ (see integration#1). P:149 instead diffs all of scripts/lib/ (which holds unrelated libraries) and all of migrations/.
- **When it bites:** the board is 96 commits ahead of origin. Lane mcshell565's fold and any other fold before the push can touch scripts/lib or add a migration. Each hit refuses at GO and costs a re-pin plus a rehearsal (P:227: about 90 minutes), in which the operator must first remove the hooks tree.
- **Change:** replace the path diff with a derived-values guard.
- Run keys.cjs, seedShas and tree_pair at the origin tip (no DB).
- Require equality with TREE_SHAS, KEYS_END and TREE_TV.
- Require byte-equality of the layer 2 input file and the files the step loads.
- Keep the path diff only as the listing for the refusal message.
- Keep migrations/ as a reported item, not a refusal, unless a migration touches parcel_maxbld_scenarios or logic_variables for the step's 37 names.

### integration#8 MED: the dev port claim in the host-guard section contradicts the two-target blocks
scripts/analysis/lot-map-data-check.mjs:11 "Only the rehearsal stack (host 127.0.0.1 or localhost, port 55322) is accepted"
- **The contradiction:** P:142 says a grep of the folder for the dev port finds 0 block files, copying MB122's REPORT form. MB122 was test-stack only.
- **Why it fails here:** expect.zsh in the MB119 form carries WANT_HP=127.0.0.1:54322/postgres in its dev arm, and pf and d1 run on both targets, so the grep cannot be 0.
- **What the guard must say instead:** the port appears only in expect.zsh's dev case arm. start.zsh, status.zsh, rehearse.zsh, p0.zsh and undo.zsh must contain no dev port at all. rehearse.zsh and p0 must assert JOB_TARGET=teststack and hp 127.0.0.1:55322/postgres before any write.
- **Change:** replace P:142's claim with that rule, and add a dry test (d13) that greps each named file. Model the test-stack-only refusal on lot-map-data-check.mjs:11.

### integration#9 MED: the restore file's source is ambiguous and the MB119 form deletes migration rows
migrations/340_compute_maxbld_scenarios_max_detail_keys.sql:20 "a step-owned <slug>_max_detail_keys cap"
- **What P:87 says:** the restore file is "MB119 restore.sql.txt form" with the pipeline filter, "never MB122's unfiltered form".
- **What MB119 restore.sql.txt holds:** a DO guard, and DELETE FROM schema_migrations and logic_variables for 339 and 340 gated by @@APPLY_339@@ and @@APPLY_340@@. c1 resolves those from c1-migs.txt, which this job no longer writes. A wrong 1 on dev removes the live 340 row and its setting.
- **What P:161 d09 checks:** only "0 placeholders" and the pipeline filter.
- **Change:**
- State that restore.sql.txt is MB122's migration-free file plus MB119's pipeline = 'compute_maxbld_scenarios' filter.
- Make d09 assert the resolved file has zero DELETE FROM schema_migrations lines, zero DELETE FROM logic_variables lines, zero @@ and zero DO guard.
- Make r-restore and the c1 MIGS_STATE check assert 339 and 340 at 1|1 before and after.

### integration#10 MED: the Option 5, 6 and 8 fields are excluded wholesale, so later switch-on cards will find gaps this check should list now
src/lib/report-projection/project.ts:335 ".filter((s) => s.kind === 'option' && typeof s.scenario === 'string')"
- **The exclusion:** D (P:282) puts Options 5 and 6 "while hidden" on the by-design list, and B is built from the sections that bind a field. o5, o6 and o8 have no scenario and no bound catalogue fields in report-page.json.
- **What the data shows:** FIELD-DB-CHECK:92 records that bylaw_side_setback_m has no row for garden-suite or laneway. The signed table's hidden_totals list above-and-side fields for option-5 and option-6 (3 each).
- **Effect:** the data check would pass while the cards that switch on o5 or o8 (and task-205's sixplex part) find unfilled fields and need a second recompute or a layer 2 job.
- **Change:**
- Make d1 report, as LISTED not FAIL, per garden-suite or houseplex_6 type, the fill of every field in H for options 5 and 6, and the unstored o8 types as "not stored, owner task-205".
- Put that table in data-check-dev.md.
- Name in section 9 which later card consumes it.
- Add a dated note on task-205 that its recapture starts from this run's end fingerprint, not the 12-07 one.

### integration#11 MED: lot ids in the committed record can break the size line
docs/reports/red-evidence/MB-122/affected-lots.sql:31 "SELECT s.status, s.value AS stored_height_max_m, count(*) AS n, array_agg(p.id ORDER BY p.id) AS lot_ids"
- **The plan's size:** P:38 puts data-check-dev.md at about 10,000 to 15,000 bytes, with stop at 80,000.
- **What it must hold:** P:299 says the DC9 lot ids are saved, a 173-pair per-option table, the H rows, the share-drop list and #14. The q5 shape lists every RM unlabelled lot, about 1,366 ids, which is already about 10 KB. LAYER 2 GAP and OTHER lists are unknown (P:315 UNVERIFIED).
- **Change:**
- Commit counts and the first 20 ids per class in data-check-dev.md.
- Write the full id lists to docs/reports/lanes/<date>/mcdata571/ (exempt) and name their sha256 in the record.
- Re-state the Size line from the first dc-before.

### integration#12 MED: nothing in the hooks sees a stale pre-registration, so the plan must say what a later edit does
scripts/analysis/mcbylaws/cite-arms.mjs:183 "const l23 = paths.filter((p) => classify(policy, p).layer23);"
- **What the hooks check:** runBylaws returns [] when no layer23 path is staged, so C0 (P:58-61) is judged by no hook. The card has no prereg JSON. Whether this form is accepted is left to G2 (P:55, P:467).
- **The hole:** C0 fixes the BLOCKS and KEYS digests and the query text before any run. P:227 says any block, keys or datacheck edit after the rehearsal changes BLOCKS. A dry-run fix or a G1 ruling after C0 therefore leaves predictions.md and data-check.sql describing bytes that never ran. The gap is invisible to the hooks.
- **Change:**
- State in section 2 that any change after C0 means a new pre-registration commit before the next rehearsal, the way MB-122 did prereg 2. Its predictions.md carries the superseded digests.
- Make rehearse.zsh refuse unless the C0 commit exists and the folder's data-check.sql.txt sha256 equals the committed file's.
- Have the grounder rule G2 before the first pin, since the queue's process rule 2 calls for a pre-registration of rules and expected moves.

### integration#13 LOW: dependence on files in the MB119-GO2 folder that the operator is told to remove
scripts/hooks/check-lane-close.mjs:1720 "const dir = path.join(process.env.HOME || '', 'Buildo-scratch/dbjobs');"
- **What the plan reads from MB119-GO2:** the F7 start copy, pin-cc64627fb.json, byte-copied blocks and the dev PASS.txt (P:50, P:117, P:74).
- **Retention:** MB119 PASS.txt says some of its files are "kept until task-503 folds, then removed by the operator". The F7 copy and REHEARSAL.pass are not on that list. check-lane-close reads every dbjobs/<job>/REHEARSAL.pass, so the pass file must stay.
- **Fingerprint caveat:** F7 is a test-stack copy from 12-07, equal to dev only by md5 over parcel_id, building_type, field_id and content_sha (compute-maxbld-scenarios.js:170 shows content_sha covers the row). It was never compared with pf dev's q7 dump.
- **Change:**
- Copy F7 and the other inputs into MB123-GO/keys with sha256 files, and have p0 read that copy.
- Add a note that the operator may not remove MB119-GO2's REHEARSAL.pass or teststack copy.
- Add to the V1 step a dev against F7 q7 comparison (P:219).

### integration#14 LOW: a downstream step keys its stored cost lines to the content_sha this run rewrites
scripts/lib/compute/compute-parcel-cost-estimates.js:544 "AND (e.v->>'l3_content_sha') IS DISTINCT FROM s.content_sha"
- **What it does:** compute_parcel_cost_estimates measures a stored scenario cost line as stale when its l3_content_sha differs from the row's content_sha. The recompute changes content_sha on every row.
- **What the plan says:** cost is priced at open and not stored. FIELD-DB-CHECK says 0 of 416,187 menus carry scenario keys today.
- **The unchecked reader:** the plan neither names this step as a reader nor checks that count at pf and again at d1.
- **Change:**
- Add pf and d1 lines: count of parcels.parcel_cost_menu scenario keys (must be 0) and no running compute_parcel_cost_estimates row in pipeline_runs.
- Add this file to section 15 as a reader named not changed.
- Say task-277 (cost at open) is unaffected only while that count stays 0.

### integration#15 LOW: the predicted houseplex figure does not add up from the plan's own numbers
docs/reports/red-evidence/MB-122/teststack-counts.md:33 "| detached_house | RT | main_wall_height_fit_pitched_m | unregulated |  | 2 |"
- **The arithmetic:** P:313 predicts height_fit_pitched_m on houseplex rises from 332 to "about 1,698 (+1,366)". With 1,366 RM plus 2 RT houseplex lots and P:314 saying all transitions go to computed, it is 332 + 1,368 = 1,700.
- **The RT question:** the RT rows in the MB122 counts include unregulated states with no value. If the 2 RT houseplex lots end valueless, 1,698 is right and P:314 is wrong.
- **Change:**
- Read the RT houseplex end status from MB122 run2/q7-diff.out.
- Write one exact figure per field in predictions.md from that file, not a typed estimate. Pre-registered counts must be exact.

### integration#16 NIT: the cite for the always-allowed folders is wrong, and the Files check is not exercised by these commits
scripts/hooks/check-task-files.mjs:82 "const always = (f) => isTask(f) || f.startsWith("
- **Wrong cite:** P:64 and P:431 cite check-task-files.mjs:70; the line is 82 and the file is in scripts/hooks/.
- **Not exercised:** the check returns 0 unless a src, scripts, mobile or migrations path is staged (line 49), so records-only commits are never judged against the Files line.
- **Where the Files line matters:** it is enforced only by the launch gate. The rule-lists red-evidence row accepts the five red-evidence paths.
- **Change:** correct the cite, and state which gate reads the Files line for this card.

### integration#17 LOW: later cards and side lanes the plan does not sequence against this run
tests/e2e/scenarios.json:617 "those with a stored Layer 3 row that is computed with a value (the 1,921-lot cohort in parcel_maxbld_scenarios)"
- **task-544:** its read-only checks (storeys, proof lots' side.storeys) run on the test stack, and its dev load is a second DB job. Rule 9 (137_mcqueue.md:122) allows one at a time under the lock.
- **Drills and stress runner:** they sample the stored cohort (the cited line).
- **task-205:** its card is replaced for these lots (default). The plan adds no dated note naming that, and the card stays WAITS on a Layer 2 night.
- **task-496:** the card still reads RUNNING though its job passed on 12-07.
- **task-277:** its "J10 captured price" sameness test would need to be re-read against the new content_sha. This is covered by #14 while the stored count is 0.
- **Parts shaped only for this card:** the INPUTS_STILL and PUSHED guards and the pinned C0 digests are tied to one PIN and one origin tip. bindings.cjs, dcgen.cjs and dccmp.cjs live outside the repo, so every later switch-on card that binds a field must rebuild the check.
- **Change:**
- Add a one-line note on each of 544, 205 and 496.
- Add a sequencing line for 544.
- Make dcgen.cjs take the page table path and the head as parameters.
- Name the folder path as the home of the data check in section 9, so later cards cite it.
