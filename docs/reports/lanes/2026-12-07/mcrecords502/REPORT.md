# REPORT: lane mcrecords502, task-502 (MF-124), stage 1 part 1 (C0, C2, C2b) — 2026-12-07
STATUS: done (stage 7: task-502 closed BUILT in the closing commit, records only; not folded, the lane claim kept for the fold)

## Landed (worktree ~/Buildo-wt-mcrecords502, branch wf2/mcrecords502; every commit through the real hooks, none bypassed, nothing pushed, no DB touched)
- 8cf4a2655 C0: prereg-MF-124-1.json (round 254, claimed ~/Buildo-scratch/ids/round-254 by mkdir; CoA totals copied by script from prereg-MB-119-2.json) and docs/reports/panels/MF-124.json, alone with the card. chk3: no ledger row owed (the new files are tests or a migration, chk3-nothing-new.mjs:23).
- 43ce2f204 C2: migration 341 (written, not applied), report-images.json, select.ts (role filter, selectConcepts, lotBandOf), five seed rows (92.90, 185.81, 278.71, 371.61, 464.52; group MaxBLD Report), groups generator + json, effect json (5 derived not-read badges), registry, inventory pair, control-panel re-pin, Spec 126 11a.7 dated note (492 chars), and the five tests. rule-lists-by-kind.md regenerated: no change.
- ee37b9e96 C2b: 29 scorecards, rows 1 (322 -> 323) and 53 (25 -> 30 not read), numstat 2/2 each.
- STATION PASS on ee37b9e96 (~/Buildo-scratch/push-station/pass/ee37b9e967cc87f36524e208f2bbd32ba974a4d1.pass).

## Red then green (rule 18)
- red-a.out (docs/reports/lanes/2026-12-07/mcrecords502/): tests + card only staged, the selector tests parked aside: the migration-341 text test refused at its assertions (5 failed, 1 passed); the db test skipped (no harness in the related run).
- red-b.out: the selector, regression and property tests staged: refused at typecheck (selectConcepts, lotBandOf, ImageSet.role absent at the parent).
- green-c2.out: the C2 hook tail, 76 passed, 7 skipped (db test). One plant in the first C2 attempt was wrong (ON DELETE RESTRICT matched a header comment first); fixed to the full REFERENCES fragment before C2 landed.

## Deviations (recorded in the card notes)
- scripts/steps/_schema/programme-items.json, refreshed by the groups generator, left at HEAD: not on the Files line; the 340 precedent b10aeffc1 did not move it.
- sql:lint: sqlfluff is not installed on this host and the station has no sql:lint leg; owed (UNVERIFIED). validate-migrations.sh and check-migration-down-comments.sh pass.
- The Spec 126 note sits after the task-267 note (the last 11a.7 note on this tip); task-345 and task-503 notes are not on this tip, so the fold may need to order them.
- The db test arms (f) and (g) have not run against a database (no DB in a lane): they run in the rehearsal (DBTESTS in j341.zsh).

## Job MF124-341 (lane folder job/; the orchestrator places them in ~/Buildo-scratch/dbjobs/_gen)
- j341.zsh (PIN=ee37b9e96), snap341.sql (11 fields), restore341.sql (refuses while concept/blueprint/linked rows exist), README.txt.
- UNVERIFIED: the Postgres deparse strings pinned in POST new_checks, fk and indexes are hand-written; re-pin from the rehearsal log if they differ.

## Left (plan section 6 order): see NEXT.md
1 orchestrator rehearsal; 2 lane C3 (schema.ts + relations.ts media_assets from the introspect, the two 127 surface files, typecheck); 3 station, output review (code-review lens), grounder; 4 operator typed GO, dev/PASS.txt; close and fold.

## Stage 2 (2026-12-07, resume after the rehearsal c3 refusal; files only, no database, no commit)
Cause (teststack/job.log line 75): ERROR operator is not unique: text || "char", from the POST trigger check (tgenabled is type "char", concatenated uncast).
Printed before the refusal and compared with each pinned want (job.log 68-74): cols, col_count, new_checks and fk printed text equal to the want byte for byte; no re-pin needed.

Changed job files (lane folder job/; the repo is unchanged, so no commit and no station run):
- job/j341.zsh sha256 59edd5a5f0e3101ef25aecb5c8b98fe835c5a76a8716d7c81133731785ecfbd8
  - POST trigger: t.tgenabled::text, and order by t.tgname collate "C".
  - POST fk and PRE kind_check_name: order by conname collate "C" in string_agg (single row today; deterministic if more appear).
  - Comments on new_checks and fk now cite the rehearsal log lines that confirmed them. No want string changed.
- job/restore341.sql sha256 dc595116086ccc54208a796f5c51fcddbcbbb21c8bb196f8b9bd8d2182680ba7
  - The DO guard also refuses while any of the five band settings differs from the value 341 inserted (restore338.sql form; seat finding 2).
- job/README.txt sha256 2be29a2fa71f1220ccbff3e7242615abc3540493799b3a95b385554f0e1c5f61 (what changed and the sha256 list).
- job/snap341.sql unchanged, sha256 d4c6fda552c8b229282cc9ccc7ace6ac62c94f3cd9b26099bbe69385e2b76e30.
Checked: zsh -n j341.zsh passes; sourcing it gives 14 POST and 7 PRE triplets; the expanded trigger query reads as above.

Hand read of the checks that never ran (catalog types):
- PRE, all ran at c1 and passed; the only change is the order by above.
- indexes: pg_indexes.indexname is name, indexdef is text; name || text resolves like conname || text, which ran at new_checks. Want text is UNVERIFIED (not reached); it follows the c1-proven report_order_300 format.
- policies: string_agg(name) with ordering; the identical PRE query passed at c1.
- every_row_main: boolean cast to text gives true; true on 0 rows (0 = 0).
- concept_rows, blueprint_rows, links, json_null: plain count(*); no concatenation.
- band_edges: variable_key is varchar(100) (092:28), variable_value an unconstrained DECIMAL (092:29), so 92.90::text prints 92.90; the CASE yields text; order by varchar collate "C". The j339 POST new_rows used the same form and passed.
- mig_checksum_is_pin: checksum is text; migrate.js sha256 of the LF text equals shasum -a 256 of the file (no CR bytes); the 335/338/339 jobs used the same form.
- snap341.sql ran at c1 and at r-restore (both lines equal); job_c3_extra reads run/bk-media.copy, the name c1.zsh:46 writes.

Re-run-safety seat findings (IDEMPOTENCY-LENS.md), per finding:
1 LOW migration plus ledger row not atomic (migrate.js:292-303): no job change. It is in the repo's migrate.js and the shared c2 block; c1 and c2 fail closed and r-restore recovers that window.
2 LOW r-restore deletes edited band settings with no guard: CHANGED restore341.sql (value guard, the restore338.sql precedent). The normal path is unaffected: the rows hold the 341 values, or are absent (count 0).
3 LOW TERM or INT between c1.zsh:34 and :38 leaks the SUITE.lock: no change. This is the shared _common c1 block and lib.zsh, which this lane may not change.
4 LOW SIGKILL leaves the running claim: no change. Shared common.zsh and night_start.
5 LOW rehearse.zsh fail exits leave the stack post-341 with no pointer to r-restore: no change. This is the shared rehearse.zsh, and the orchestrator runs r-restore as it did today.
6 NIT mig:16 Idempotent wording: no change. Changing the migration moves its blob, PIN, MIG_SHA and the station result for one comment; offered to the output review as a note.
7 NIT r-restore.zsh:22 re-run advice: no change (shared block).
8 NIT no lock_timeout in 341; suite_release order: no change. media_assets has 0 rows on the test stack (c1 copy count); the dev count is printed at c1. The release order is shared.
Seat notes outside the eight: the guard function is not SECURITY DEFINER (for task-485, no change here); the snap does not hash the trigger state, and the POST trigger check now covers the enabled flag and the function name.

## Stage 3 (2026-12-07, resume after the second rehearsal; files only, no database, no commit, no suite)
Cause (rehearse2.out; rehearse.zsh:44 greps ^+.*"word" on schema.diff): EXPECT_SCHEMA named "role", which drizzle-kit writes unquoted (role: text().default('main').notNull(), schema.diff line 1413).

Changed: job/j341.zsh sha256 4dc129ac37b591f31ba646d8264ba47f9472673025d927a6ab9581ee22a51bc7
- EXPECT_SCHEMA="media_assets concept_asset_id media_assets_role_known media_assets_role_kind_pair media_assets_blueprint_order media_assets_concept_asset_fk". Replayed in the rehearse.zsh:44 form against teststack/schema.diff: six of six found. Added lines (diff line numbers): pgTable("media_assets" 1401 (the new table entry; no removed line names media_assets); uuid("concept_asset_id" 1414; check("media_assets_role_known" 1441 and check("media_assets_role_kind_pair" 1440 (these CHECKs exist only with the role column, so they prove it); uniqueIndex("media_assets_blueprint_order" 1416; name: "media_assets_concept_asset_fk" 1421. Form: j335 (table, column, constraint and index names).
- New: export BUILDO_TEST_DB_NO_STORAGE=1 (see DBTESTS below).
- job/README.txt sha256 fab7653a8d995d3ab4640f3a52340ca429a8eaa26507a7c08ade1453a50f0d54. snap341.sql d4c6fda5... and restore341.sql dc595116... unchanged.
Checked: zsh -n passes; sourcing gives 14 POST and 7 PRE triplets and BUILDO_TEST_DB_NO_STORAGE=1.

The rest of the rehearsal after that point, read by hand (none has run):
- git add of schema.ts and relations.ts (rehearse.zsh:46): the HK tree shows both modified (relations.ts 267+/195-); add will stage both.
- step-validate --staged: PASS expected. The staged paths are only src/lib/db/generated/schema.ts and relations.ts; none starts with a REGISTRY_INPUT_PREFIXES entry (step-validate.mjs:438-444: scripts/lib/step/, scripts/lib/sql-witness/, scripts/steps/_schema/, scripts/analysis/gates/, step-validate.mjs, scripts/manifest.json), so it exits clean ("no converted/pending step touched"), as MF51-335 did with a full rewrite (2179+/2594-).
- gate.mjs --ci --base <merge-base>: PASS expected, UNVERIFIED. ci() (gate.mjs:644-650) judges the committed range merge-base 5784c2010..PIN (12 commits: 3 lane commits plus board commits), not the working tree, so the rewritten schema.ts does not enter it; each lane commit passed the real commit-msg gate, and MF47-322, MF19-324, MF51-335, MF110-338, MB118-339 passed this leg in the same form.
- DBTESTS: would have FAILED without the change. src/tests/db/media-assets.db.test.ts arm (d) requires the Storage tables or BUILDO_TEST_DB_NO_STORAGE=1; the testcontainer image has no Storage tables (BL-SFX8 db-green.out:1552 "the Storage tables are absent on this DB"; MF-37 re-ran T5 with the flag, run-mf37-db.zsh:156-159, commit 3a463bce3 "T5 5/5 with BUILDO_TEST_DB_NO_STORAGE=1"). rehearse.zsh runs that leg as cd HK && env -u ... BUILDO_TEST_DB=1 (plain env, not CLEANE) after source of job.zsh, so the export reaches it. With it: arm (d) records the gap and returns (arm count still 7). Arms (a), (b), (c), (e) are the MF-37 arms re-pinned to 13 columns and the role index (c3 printed the same 13 columns and the same index text, so they match); (f) and (g) read by hand against migration 341: every expected code matches the trigger (check_violation = 23514, 341:59 and :63, BEFORE INSERT so it fires before the CHECKs), the CHECKs (23514), the unique indexes (23505) and the FK RESTRICT (23503). The infra text test passed in the C2 hook run (green-c2.out). The harness migrates its own container from the HK tree's migrations (341 included).
  Alternative if the orchestrator prefers not to carry the export in the job file: export it in the shell that runs rehearse.zsh; the job-file form is pinned in the digest and recorded.
- r-restore: proven twice on the test stack (both orchestrator runs PASS, fingerprint equal to c1); unchanged since.
- REHEARSAL.pass: written when R1..R4 are 0; reads only PIN, MIG, MIG_SHA, the M14 pass and timings.

What the whole-file introspect means:
- For the staged checks: nothing; step-validate ignores the generated paths and gate --ci reads commits only. Precedents MF47-322, MF19-324, MF51-335 passed with the same kind of rewrite. The rewritten file is never committed by the rehearsal (the HK tree is detached and kept).
- For C3: the regenerated schema.ts cannot be committed whole. It drops the two MANUAL PATCH blocks at PIN schema.ts:4-16 (the bytea customType for bylaw_resolution_lots and the auth.users stub usersInAuth that relations.ts imports) and reorders about 4,700 lines. C3 hand-follows media_assets only: copy the mediaAssets pgTable block (schema.diff lines 1401-1443) into PIN schema.ts in the generator's order and the media_assets entries of the regenerated relations.ts (uploaded_by to usersInAuth, the concept_asset_id self-link), keeping both MANUAL PATCH blocks; then typecheck. The introspect's index lines carry drizzle-kit's op-class labels as written (int4_ops on a text column, uuid_ops on position): copied as the generator writes them (hand-follow, not edited), and noted for the output review. The relations.ts output is not saved in teststack/ (only schema.diff); C3 needs the HK tree's relations.ts from the next run, so copy it aside before the HK tree is removed again.

## Stage 4 (2026-12-07, resume after the third rehearsal; live-DB leg 11 of 13, arms (f) and (g) failed)
Cause of "invalid input syntax for type json" (hooks-dbtests.log 657-690, inTxn :37, the profiles upsert):
- migration 226:68-82 prevent_is_admin_self_escalation and its trigger, BEFORE UPDATE ON profiles, casts current_setting('request.jwt.claims', true)::json when is_admin changes. The upsert changes ADMIN's is_admin (the on_auth_user_created trigger, 226:43-45, made the row with the default).
- arm (c) asUser(null) sets request.jwt.claims to '' with set_config(..., true); after its rollback Postgres keeps the custom setting defined with an empty value on that pooled connection, so ''::json fails at the next inTxn. Arms (a) to (c) ran before any claim existed (NULL::json is NULL, no raise); arm (d) returns before inTxn under BUILDO_TEST_DB_NO_STORAGE=1; arm (e) uses pool.query only; so (f) and (g) are the first inTxn calls after (c).
- Fix: inTxn runs SELECT set_config('request.jwt.claims', '{}', true) after BEGIN, the D-33 form of admin-placements.db.test.ts:48-50 (also parcel-user-inputs.db.test.ts:38, user-tracked-lots.db.test.ts:36). '{}'::json ->> 'role' is NULL, so the trigger's condition is NULL and it does not raise, as in those tests. No migration changed.
- UNVERIFIED: arms (f) and (g) have still never run green (no DB in a lane). Red is the rehearsal log above.

C3 = b8ccecc2a80e64bebca88ed5c16bf54d94f70e2e (through the real hooks: GATE OK, POLICY CHECKS OK, typecheck and lint clean, related run 7 skipped (db test, no harness); hook output c3-commit.out in this folder):
- schema.ts: introspect-r3/schema.ts lines 209-252 (the mediaAssets block) verbatim, after the parcels block (its place in the introspect). Both MANUAL PATCH blocks kept; the uploaded_by FK uses the existing users alias.
- relations.ts: mediaAssetsRelations (concept self-link, usersInAuth) verbatim minus offers: many(offers) (offers is not in this file, as in the MF51-335 precedent bd4cfbad8, which left advertisers/offers/placements/media_assets out); many(mediaAssets) on usersInAuth; the import.
- 127-surface-registry.md and review queue regenerated: media_assets now existing (55 existing, 21 net-new, 274 tables).
- Card note appended by the backlog CLI. npm run typecheck clean.
- Note on the introspect copies: the brief's sha256 labels are swapped. On disk schema.ts is cff815f4...956a and relations.ts is 6cc0a189...d38e (contents match their names).
STATION PASS on b8ccecc2a: ~/Buildo-scratch/push-station/pass/b8ccecc2a80e64bebca88ed5c16bf54d94f70e2e.pass (sha256 f884899db4a93fd1ed3388747f012c92402977ef2a580c510b577a6df2768a62). Station log: station-c3.out.
Current-checks on b8ccecc2a: emit-mobile-surfaces --check ok (8 surfaces, 55 goldens); generate-surface-registry --check clean; rule-lists page --check current. No descriptor moved, so no golden re-stamp.

Job files (job/):
- j341.zsh sha256 e37ccd4a20d4c11c1ddce18533074916054e2845bec3f2291f03d80df173b370: PIN=b8ccecc2a80e64bebca88ed5c16bf54d94f70e2e; header comment; EXPECT_SCHEMA='' with GENSCHEMA=1 kept. Reason: at C3 schema.ts already holds the media_assets block, so the introspect adds no line naming it and every earlier word would refuse at rehearse.zsh:44 (replayed with git diff --no-index -U0 of C3 schema.ts vs introspect-r3/schema.ts: 0 of 6). Hand check after the rehearsal: grep -cE '^[-+].*(media_assets|concept_asset_id)' teststack/schema.diff must print 0 (replay 0; the third rehearsal diff at ee37b9e96 printed 20). MIG_BLOB/MIG_SHA do not move (git diff ee37b9e96 b8ccecc2a -- migrations/ empty). zsh -n ok; 14 POST, 7 PRE triplets.
- README.txt sha256 e1cd7a9e6faedd6400d6d871e7ecd1b4eb025c8214aa2bd0f68a6ce8edbbdc08. snap341.sql d4c6fda5... and restore341.sql dc595116... unchanged.
- c1.zsh:19 checks only that PIN is an ancestor of the branch; the rehearse guard needs ~/Buildo-wt-dbj-341 at PIN.
Operator lines (a session may not add or remove a worktree):
  git -C ~/Buildo worktree remove --force ~/Buildo-wt-dbj-341hk
  git -C ~/Buildo worktree remove --force ~/Buildo-wt-dbj-341
  git -C ~/Buildo worktree add --detach ~/Buildo-wt-dbj-341 b8ccecc2a80e64bebca88ed5c16bf54d94f70e2e
  ln -s ~/Buildo/node_modules ~/Buildo-wt-dbj-341/node_modules && ln -s ~/Buildo/mobile/node_modules ~/Buildo-wt-dbj-341/mobile/node_modules

## Stage 5 (2026-12-07, after rehearsal 4 PASS at b8ccecc2a; no database, no push, no close)
Commits (through the real hooks, records only; no code moved, so the job pin b8ccecc2a and the rehearsal stand; c1.zsh:19 checks PIN is an ancestor of the branch):
- 170869f6a review inputs: card note (stage 5 review material: OP-LABELS and seat addendum 3), context-r3.md (backlog-brief.mjs round 3), TASK, in-out-code-review-p1/p2.txt (lens-input, default bound, whole review diff 50 files 166,951 chars).
- 5d3386af0 lens outputs out-code-review-p1/p2.txt (one bare call per part, exit 0 each) and FINDINGS.md.
Review files (docs/reports/lanes/2026-12-07/mcrecords502/), sha256:
- out-code-review-p1.txt 9fe903c35d8a89bba1b7033f5a02c579cd0c631f8f22f792332fcc03bbc8c855 (4 findings: MED 2, LOW 2)
- out-code-review-p2.txt 28defc281e3bb825a2ba65cbc8228d212849994515ec6f29485489fbb1905d7a (4 findings: LOW 4)
- in-out-code-review-p1.txt a02eb3098d2bda9d4cb4d65f9a18b8c3ea5164893d6dee77fa5783f4a3afcde6
- in-out-code-review-p2.txt afe8115a59fef7584c4ed4b2acb4d5ba12b50aab27c5113cb792158ebc81e387
- FINDINGS.md 89fd05414b015b531ac7da8a53bd3bb2e94320788de73a3c4c2221c25384b913
- TASK ed6352afdfa9beabf7b9f4ded9ace11483b5dec6d043c3986bf029fff42b995c
- docs/reports/reviews/task-502/context-r3.md 69150dcf31421c9adb487cd70732681df55fad7d062c6a27c2e33472945a3643
Open item OP-LABELS (finding for the grounder; FINDINGS.md section): the 4 schema.diff lines are the .op() labels of schema.ts:1075-1076 only. drizzle-kit 0.31.10 bin.cjs:17988-18017 joins pg_opclass ON opc.oid = ANY(i.indclass) under DISTINCT ON (table, index, k.i) with no ORDER BY, so a multi-column index gets labels drawn arbitrarily from its own opclass set; neither introspect is right (fitting: uuid_ops,int4_ops; text_ops,jsonb_ops,text_ops,int4_ops). With labels stripped the block is byte-equal in committed, r3 and r4 (18bc59c02f0ec754). r3 vs r4 whole file: only these 2 lines differ. 23 other multi-column index lines in the committed file carry misfit labels (e.g. :442, :444, :2204, :3287). Nothing reads labels (package.json:18 introspect only; parsers generate-surface-registry.mjs:131-153, code-link.mjs:82-89 read the column object; src-sql-ledger.mjs:71). Precedent BL-MCAPP269 GROUNDER.md:58 REJECTED the same kind. Lane recommendation: keep the block, with the card note; schema.ts not changed.
Current-checks on 5d3386af0: emit-mobile-surfaces --check ok (8 surfaces, 55 goldens); generate-surface-registry --check clean; rule-lists page --check current. The review diff regenerated after the commits is byte-equal to the reviewed one.
UNVERIFIED: sql:lint (sqlfluff absent); the dev run (operator GO owed); that other introspects on dev draw the same labels as the test stack.

## Stage 6 (2026-12-07, records only, no code change, no close)
- GROUNDER.md: GROUNDER-r1.md copied byte for byte to docs/reports/lanes/2026-12-07/mcrecords502/GROUNDER.md; sha256 98af094d73d6dc1cad938fdc339a218f461bb19f7ec056d55ab48aee154268b7, equal to the grounder's.
- TRIAGE.md: the three outcome lines exactly as the grounder gave them (p1#3 wontfix, p1#4 wontfix, p2#1 pile).
- check-lane-close.mjs --outcomes docs/reports/lanes/2026-12-07/mcrecords502: "checked 3 ids", rc 0 (before staging, after staging, after the commit).
- Card note (backlog CLI): the six deviation rulings in plain words; sql:lint owed by the plan and not run (plan sentence "validate-migrations and sql:lint are named and green on this commit.", card :389, also :377); Spec 126 note order settled at the fold; the seat addendum 3 wording correction (j338/j339 set GENSCHEMA=0, this job keeps 1) recorded, job comment j341.zsh:53 left unedited.
- Commit dd3178217 (real hooks: GATE OK, POLICY CHECKS OK; no related-tests run, no src/scripts staged; hook output s6-commit.out in this folder): GROUNDER.md, TRIAGE.md, the card file. Form copied from task-518 05683bda4 (records-only grounder + TRIAGE commit: subject form, body naming the byte-for-byte copy with sha prefix, outcomes check result, Task trailer), plus the McFrontend-Task: MF-124 trailer this lane's commits carry (5d3386af0).
- Covered paths since STATION PASS on b8ccecc2a: only the card, the lane report folder and context-r3.md (git diff --name-only b8ccecc2a dd3178217). No code, migration, schema.ts or job file moved; job pin b8ccecc2a, rehearsal 4 and digest 2bdb76e9b126 stand.
- Current-checks on dd3178217: emit-mobile-surfaces --check ok (8 surfaces, 55 goldens); generate-surface-registry --check clean (182 rows); rule-lists page --check current.
- Worktree: one untracked entry mobile/node_modules (the node_modules link), not committed.
UNVERIFIED: sql:lint (sqlfluff absent); the dev run and dev/PASS.txt (operator GO owed; the grounder notes no code it found writes dev/PASS.txt, c4.zsh only releases locks); dev database state; the 23 misfit op-label count; SUITE.lock state at GO time.

## Stage 7 (2026-12-08, the close; records only, no database, no push, no fold)
Dev run (operator's own typed GO in his own terminal, RR-0920 (c), MORNING-DECISIONS.md:4751-4752), read only: ~/Buildo-scratch/dbjobs/MF124-341/dev/job.log sha256 69a61214cfcefb8dd3b497b3a9dad5cead7cca82b90b5a69ee0992b6b2b6db09: c1 PASS, c2 PASS (341 applied, OK 46 ms, mig_recorded 1), c3 PASS (every POST check equal to its want: 13 cols, five CHECKs, FK, trigger, two indexes, one policy, every_row_main true, 0 concept, 0 blueprint, 0 links, five band edges with sq ft, json_null 5, checksum = pin, seedcheck 5/5; rows before 0, after 0), c4 locks released. No dev/PASS.txt exists (no block writes one); job.log and the dev folder files stand in.
Acceptance: 2, 3, 4, 9 ticked on job.log (9: the dev cols line equals schema.ts:1060-1073, 13 columns in order, type, nullability, default); 5 to 8 on the db test arms (f) and (g) green in rehearsal 4 (13 of 13) and the selector, regression and property tests (C2 hook green-c2.out, station PASS b8ccecc2a); 10: no page path in the review range, select.ts imported by tests only (git grep). Acceptance 1 left unticked: its heading names dev/PASS.txt, which does not exist. dev media_assets holds 0 rows, so "every earlier row reads main" holds on no rows.
DoD 1, 2, 3, 4, 5, 7 ticked; 6 (MF-124 queue row, orchestrator on the board), 8, 9 (no principles line on the card) and 10 left, as the task-188 and task-518 closes did.
Card, through the backlog CLI: three dated notes (RR-0920 (c) verbatim; the dev run evidence; sql:lint not run and the Spec 126 note order at the fold, both accepted by the grounder); references to REPORT.md, GROUNDER.md, TRIAGE.md in docs/reports/lanes/2026-12-07/mcrecords502/; the Final Summary with the round line "Review round 1: 0 fixed, 0 task, 0 ruling, 2 wontfix, 1 pile; ..." (no MED line: all three confirmed ids are LOW); status BUILT.
Closing commit form copied from task-188 daae44441 (subject, one body paragraph, Spec-diff and Task trailers) with the task-518 694ad3c39 Operator-Ruling trailer line, and this lane's McFrontend-Task: MF-124.
UNVERIFIED: sql:lint (sqlfluff absent); the Spec 126 11a.7 note order (fold); the 23 misfit op-label count on other tables; dev/PASS.txt (never written).
