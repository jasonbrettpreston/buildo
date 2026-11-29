# BL-MCAPP269 report (task-269, MF-51, McApp card 3) - STOP POINT 2: migration and red tests exist; the rehearsal is next

Status line (Spec 137 rule 3): BL-MCAPP269 lane · task-269 RUNNING · commit 0 landed; migration 335 and the red tests T1, T2, T3, T10 written and shown red; the test-stack rehearsal is owed (not authorised to the lane)

## Landed
- Commit 0: 1d866ef50 (child of the board head bade22736), through the real hooks (commit0.out: GATE OK, POLICY CHECKS OK). Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json (round 208; rules FE-05, FE-18, FE-31, FE-36, FE-38, FE-54; totals unchanged from MF-87, round 207), docs/reports/panels/MF-51.json, and the task file (one note via the backlog CLI). Nothing was refused.
- Id claims: ~/Buildo-scratch/ids/mig-335/owner and ~/Buildo-scratch/ids/round-208/owner, each reading "lane BL-MCAPP269 task-269 MF-51 ... 2026-11-28".

## Written, not committed (worktree)
- migrations/335_user_tracked_lots.sql (D1): user_id FK auth.users ON DELETE CASCADE, parcel_id varchar(20) FK parcels(parcel_id) ON DELETE CASCADE, created_at, jurisdiction NOT NULL DEFAULT 'Toronto, ON', favourite_scenario_key NULL, PK (user_id, parcel_id), index (user_id, created_at DESC), index (parcel_id) for the cascade, RLS on, no policy; UP block plus comment-only DOWN. node scripts/validate-migration.js on it: rc 0.
- supabase/tests/rls_class_b.test.sql: plan 6 -> 8; the transient grant, a zero-rows read and a no-policy line for user_tracked_lots, beside parcel_user_inputs.
- T1 src/tests/db/user-tracked-lots.db.test.ts (new), T2 src/tests/parcels-tracked.infra.test.ts (new), T3 src/tests/parcel-routes.security.test.ts (the three tracked verbs join ROUTES; a new describe block), T10 pin in src/tests/customer-report-read.logic.test.ts (importers: + src/lib/parcels/tracked.ts).
- The task file carries a second note (red proofs), staged but not committed.

## Red evidence (lane dir)
- red-t10.out: red proof 1. The T10 pin alone was staged, with the other new tests parked (park/, MANIFEST.sha256; restored, hashes equal). The pre-commit related run refused it: "Test Files 1 failed (1); Tests 1 failed | 38 passed (39)", failing "T10 importers ... the non-test importers are the flow file and the compute entry".
- red-server.out: red proof 2. T1, T2, T3 staged. The hook refused at `npm run typecheck`, BEFORE the related run: TS2307 "Cannot find module '@/lib/parcels/tracked'" (T1) and "Cannot find module '@/app/api/parcels/tracked/route'" (T2, T3), plus two TS7006 that follow from the missing module. Plainly: this red is a compile-time refusal, not a behavioural one. The hook runs tsc on the whole tree before the related run, so a test of a module that does not exist yet can only be shown red this way through the hook. The behavioural red/green of T2 and T3 will show in the related run of the work commit.
- T1 is a *.db.test.ts. The pre-commit hook never runs those (.husky/pre-commit header: "never run here at all"; npm run test:db is their only path), and the brief's standing rules 2 and 7 forbid the lane a DB connection. So T1 has no behavioural red from the lane. It is owed at the rehearsal: test:db on a throw-away container before and after migration 335.

## Departures from the plan (for the grounder)
1. Step 1 (the read-only count on the test stack, plan sections 4 and 7) was NOT run. Brief standing rule 2 says "no DB connection or write (... test stack 127.0.0.1:55322)". The plan says nothing waits on the count. It is owed to whoever may connect.
2. Migration 335 adds a second index, idx_user_tracked_lots_parcel (parcel_id), so the parcels ON DELETE CASCADE does not scan the table. The plan names only the (user_id, created_at DESC) index.
3. The interfaces the red tests fix, not spelled out in the plan:
   - addTrackedLot returns 'added' | 'already' | 'not_found'. It runs SELECT 1 FROM parcels, then INSERT ... ON CONFLICT DO NOTHING.
   - removeTrackedLot returns 'removed' | 'absent'.
   - listTrackedLots(db, uid, { access }) returns { lots, count, jurisdiction }. Its SQL uses alias t, a LEFT JOIN LATERAL and ANY($2::text[]).
   - The window read is a new SELECT DISTINCT subject_key FROM usage_events beside readParcelToolUsage.
   - POST and DELETE take a strict body { parcel_id }.
   - The three option-name content keys are option_name_o1, option_name_o2 and option_name_o3.
   - The decision date is formatted through the existing formatDateDmyFixed at noon UTC, so a DATE never slips a day in Toronto.
4. Red proof 1 used a park (copy out, restore, hash check), as card 2 did. Reason: tsc reads unstaged files too.

## Rehearsal (stop point 2): what I intend, and why I did not run it
The brief does not authorise the lane to run it. Standing rule 2 says no DB connection to the test stack. Rule 7 says no DB writes. Also:
- the job blocks take SUITE.lock and the dblock, which lane-guard B2 refuses;
- the job needs a job worktree and a hooks worktree, and lanes may not add worktrees.
So the rehearsal belongs to the DB lane or the orchestrator. The form is the MF19-324 job (~/Buildo-scratch/dbjobs/MF19-324, RUN.md):
1. Build the job folder ~/Buildo-scratch/dbjobs/MF51-335/ from MF19-324:
   - blocks c1-c4, r-release, r-restore and job.zsh;
   - MIGN=335, NEED_APPLIED up to 334, PRE "user_tracked_lots absent", POST (the 5 columns, the PK, 2 FKs, 2 indexes, relrowsecurity true, 0 policies), GENSCHEMA=1;
   - pin the commit that carries the migration, and pin BLOCKS.sha256;
   - job tree ~/Buildo-wt-dbj-335 and hooks tree ~/Buildo-wt-dbj-335hk.
2. Run the rehearsal: `cd ~/Buildo-scratch/dbjobs/MF51-335 && JOB_TARGET=teststack zsh -f rehearse.zsh`. It does c1, c2 (migrate.js --only=335 --dry-run, then --only=335), c3, then the hooks: db:generate in the hooks tree, `node scripts/analysis/step-validate.mjs --staged` and `node scripts/analysis/mcbylaws/gate.mjs --ci --base <origin tip>`, and T1 through test:db on a throw-away container. Then r-restore, then REHEARSAL.pass.
3. After that pass, the operator's typed GO: `export JOB_TARGET=dev GO='OPERATOR-GO MF51-335'`, then c1..c4. Then npm run db:generate (the five files under src/lib/db/generated/), which will also write the known drift of 305, 325 and media_assets.
The open order question: the job pins a commit. A commit that carries T1 needs src/lib/parcels/tracked.ts to pass typecheck. So either (a) the pin is a migration-only commit (migration + pgTAP + task note, the red tests parked), and T1 runs at the rehearsal from the hooks tree once the library exists, or (b) the rehearsal waits until the server step S1/S2 lands, so T1 runs green against the real library.

## Owed, and by whom
- The orchestrator or DB lane: the rehearsal job above, the step-1 count, and the T1 red/green through test:db.
- The operator: the typed GO for migration 335 on dev, after REHEARSAL.pass. Coming once the rehearsal passes.
- The lane, on the word to go on: S1 to S5, M1 to M7, T5 to T9, the current-checks, and the work commit (stop point 3).

No push, no DB connection, no env file read, no suite run, no worktree change.

STATUS: blocked
Question: may the lane commit a migration-only pin (option a), so the DB lane can build and rehearse MF51-335 while the lane builds the server and the phone, or should the rehearsal wait for the S1/S2 commit (option b)?

## Resume 2026-11-28 (orchestrator answer (b): build S1-S5, commit the server work, stop with its sha)

### Built and staged (24 paths, see status-server.txt); NOT committed
- S1 `src/lib/parcels/tracked.ts` and `readCountedParcelRefs` in `src/lib/entitlements/index.ts`.
- S2 `src/app/api/parcels/tracked/route.ts` and `types.ts`.
- S3 the three contract descriptors: `contract_parcels_tracked` rebuilt as the QUERY, plus `_add` (C-072) and `_remove` (C-073). The census rows of `contracts.json` equal the descriptors byte for byte.
- S4 the sweep job descriptor and its census row, plus dated notes in Spec 114 section 2 and Spec 115.
- S5 the regenerated files:
  - `src-sql-ledger.json` (--write: 96 files; user_tracked_lots is uncatalogued, skipped, until db:generate);
  - `consumer-registry.json` (--write: 991 rows, adding the 9 coa_applications and parcels reads of tracked.ts);
  - `127-surface-registry.md` and `127-surface-review-queue.md` (176 rows).
- Migration 335, the pgTAP lines, T1, T2, T3, the T10 pin, `context-r2.md`, and the task file with the interface and departure notes.
- Checks run by me on that tree, all clean:
  - `npm run typecheck`;
  - `surface-validate` (converted 20, parked 8, 118 goldens, 479 strings);
  - `rule-lists page --check`: current;
  - `emit-mobile-surfaces --check`: ok;
  - `spec-split-check`: clean;
  - `generated-docs`: PASS;
  - `src-sql-ledger --check`: fresh.

### Commit attempt: REFUSED (green-server.out:6-13)
    drift docs/specs/01-pipeline/55_source_parcels.md is STALE — run npm run target-files
    (the same for 65_enrich_parcels.md, 67_maxbuild_bylaw_derivation.md and 78_optimal_lot_configuration.md)
- Cause: the consumer registry now lists tracked.ts as a reader of parcels columns. The target-files generator turns that into one generated "consumers:" line in each of the four pipeline specs. This is the same mechanism commit 263007eee hit for the preview page.
- Departure, plainly: I ran `node scripts/analysis/generate-target-files.mjs --help` to read its usage. It ignored the flag and WROTE the four specs. They are in the worktree, unstaged, one line each (+4 -4): the consumer list gains `src/lib/parcels/tracked.ts`. That is the generator's own output, so I left it in place. To undo, write each file back from HEAD with `git show HEAD:<path> > <path>`.
- Blocker: those four paths are not on the task's Files line. The commit-msg hook `scripts/hooks/check-task-files.mjs:71-72` would refuse them ("is outside the Files: line of task-269"). I did not stage them and did not route around the check.
- What is needed: a ruling adding docs/specs/01-pipeline/55_source_parcels.md, 65_enrich_parcels.md, 67_maxbuild_bylaw_derivation.md and 78_optimal_lot_configuration.md to the Files line (generated lines only), as card 2's ledger ruling did. With that, I stage the four files and commit; nothing else changes.

### Index (orchestrator item 2)
Kept. There is no written rule; there is precedent, quoted in the migration comment:
- migrations/305_parcel_user_inputs.sql:55-56: "-- The erasure path: ON DELETE SET NULL looks rows up by author." / "CREATE INDEX idx_parcel_user_inputs_entered_by".
- migrations/109_fk_hardening.sql:66-69: "covers FK lookups ... No additional index needed".
Searches that found no rule: grep -niE "index.*(foreign key|fk)|(foreign key|fk).*index" over docs/specs/00_engineering_standards.md, docs/specs/00-architecture/114_rls_policy_catalog.md, scripts/validate-migration.js and tasks/lessons.md. The only hits are standards :109 and :128, which say a DB test catches index errors; neither requires an index. The output grounder rules it.

### Other departures (also in the task notes)
- T2 case N (the names lock) moves to the phone commit. It reads mobile_tracked_lots.content.json, which M5 creates.
- The db:generate schema files are not touched; they follow with job MF51-335.

STATUS: blocked
Question: may the four generated pipeline-spec paths (55, 65, 67, 78 under docs/specs/01-pipeline/) be added to the task-269 Files line, so the server commit can land?

## Server commit LANDED: 4b1482035 (child of commit 0 1d866ef50), through the real hooks (green-server.out)
- Related run: Test Files 63 passed | 7 skipped (70); Tests 1532 passed | 30 skipped (1562). T1 (*.db.test.ts) is skipped there by design; its run is owed at the MF51-335 rehearsal through test:db.
- D-85 applied through the backlog CLI: the plan's one Files line gained the four 01-pipeline spec paths (only that plan line changed), plus a note citing D-85. Each spec diff is +1/-1, and the only entry added is src/lib/parcels/tracked.ts in the generated consumers line.
- Attempts before the landing, each fixed within the Files line:
  1. report-fields drift: `node scripts/analysis/report-fields.mjs --write`, the flag the tool itself prints (source :898-899). The inventory lists the new list whitelist under the report-only RF-4 until M2.
  2. system-map drift: my own Spec 115 dated note cited the T1 path, which the map row picks up, and 00_system_map.md is not on the Files line. I reworded the note to name "case (c) of the task-269 T1 db test", with the path kept in the job descriptor's evidence, and restored the map; npm run system-map then showed no diff.
  3. One T2 failure that was my own test bug: storedReads() also counted the POST's SELECT 1 existence check. I fixed the helper only; no code changed.
- Spec-diff trailer: "N-A generated tables only (Specs 55, 65, 67 and 78 ...); Specs 114 section 2 and 115 ... gain dated notes, no rule text changes". This is the orchestrator's form, plus a mention of the two dated notes so the trailer is accurate.
- The generated db schema (src/lib/db/generated/) is not in this commit; it follows with job MF51-335.
- Step-1 count (orchestrator): 1,921 of 496,536 lots have stored rows. The walk addresses are in STEP1-COUNT.txt.
- Next: the orchestrator builds and rehearses MF51-335 on 4b1482035. The lane resumes for M1-M7 and T5-T9, and re-adds T2 case N with the content file.

STATUS: ready

## Resume 3 (2026-11-28): phone parts NOT started; NEXT.md written (standing rule 10)
Card 2's phone conversion (6fce4c969) was 88 files and about 9,500 lines. This run has used most of its context on commit 0, the red proofs and the server commit. Starting the conversion here would risk stopping halfway through a park-and-red round, so I handed back first. NEXT.md holds the full build map: the contract the server fixed, steps M1-M7 in order, the tests, the red method, the pins that may move, and the system-map lesson. The worktree is clean at 4b1482035. No new id claimed.

STATUS: blocked
Question: resume the phone parts in a fresh-context run of this lane (from NEXT.md), or split them across two runs (M1/M3/M2/M4/M5 with T5-T7 and T9 first, then M6 with T8 and M7)?

## Resume 4 (2026-11-28): the phone parts, STOP POINT 3
Commits on wf2/mcapp269, each through the real hooks; the tree is clean at a48bebfc5:
- f68480cde (3 files): the D-86 fix asked mid-run. Migration 335 gains REVOKE ALL ... FROM anon, authenticated, and the MF-51 queue row names migration 335. Hook log: commit-revoke.out. Rehearsal 2 passed on it (orchestrator).
- 4444fe564 (47 files), commit A: M1, M3, M2, M5, M4, with T5, T6, T7, T9 and T2 case N; D-87 (one glob in rule-lists.json). Red: red-phone.out (23 failed of 54) and red-server-a.out (a refused attempt, 10 failed). Green: phone-tests-green.out (524 passed) and green-a.out (related run 149 passed).
- a48bebfc5 (32 files), commit B: M6 with T8, M7, and D-90 (one mock line in the gateStability test). Red: red-phone-b.out (6 failed of 90). Green: phone-tests-green-b.out (29 suites, 541 passed) and green-b.out. Phone tsc is clean (mobile-typecheck-b.out).
- Current-checks: current-checks-b.out. emit ok, registry clean, rule-lists page current, tracked goldens ok, surface-validate current.

Departures (also in the task notes):
1. Content keys carry a page prefix (tracked.option_name_o1..o3), because the content schema needs a dotted key.
2. The contract whitelist names its wire keys flat, so contract refs can resolve. The wire shape is unchanged.
3. The descriptor owns no component (C-4). binding_mobile_list owns TrackedBinding.tsx. render.projection is none.
4. mapping.mobile.LIST gains Svg, SvgPolygon and SvgLine.
5. The content file leaves out the mock strings no golden draws: Your favourite, New, and the dash.
6. Each size line is one template, so the value is not drawn bold.
7. Search an address uses navigate (fe.51). The nav allow entry #12 is removed.
8. One typed cast in TrackedBinding.tsx: the nested template inside "Largest option: {v}".
9. Pins found by the hooks that came from 4b1482035: the descriptor count 174 -> 176, and rule-lists-table (D-87).
10. The report descriptor's outputs.why and sharing gain dated notes. The REPORT answer stays none.
11. Spec 136 fe.38 note not written: Spec 136 is generated from sources outside the Files line.
12. Pins that did not move: scenarios.json :358/:502 (W7 not built; the phone row still waits on MF-82), non-null-assertion (the pin allows a lower count), and policy-ledger (a row was added).
13. reportScreens.golden T8 loop is not red on the parked tree: the old backProps ignores the new argument. The behaviour T8 cases are red.

Owed:
- Orchestrator: the station suite on a48bebfc5, then the output review.
- Operator: the dev GO for migration 335; the phone walk (plan section 8).
- Lane, when told: npm run db:generate against dev and the generated schema commit.

STATUS: ready

## Resume 5 (2026-11-28): station fail on a48bebfc5 fixed in f5c85b8ff
- Cause: __tests__/semiQuestionPage.behaviour.test.tsx loads the report route, which now imports useTrackedLots. It failed to load with "AsyncStorage is null".
- The whole phone run (all 70 suites, phone-tests-all.out) found no other failing suite. After one mock line in that test: 70 suites and 1121 tests passed.
- The Files line gained that path through the CLI, citing D-90 (extended).
- There is no shared jest setup in mobile/: the package.json jest block names none, and __mocks__ holds node-module mocks only. So the line goes in the test.
- Current-checks: current-checks-c.out (all clean). Commit hook: green-c.out.
- db:generate is not run: migration 335 is not on dev yet.

STATUS: ready

## Resume 6 (2026-11-28): the db:generate step is BLOCKED (permission denied)
- package.json: "db:generate": "drizzle-kit introspect". drizzle.config.ts writes ./src/lib/db/generated and reads process.env.DATABASE_URL; it falls back to localhost:5432/buildo, which is not dev.
- The command I tried, in the allowed form:
  cd ~/Buildo-wt-mcapp269 && DOTENV_CONFIG_PATH=$HOME/Buildo/.env node -r $HOME/Buildo/node_modules/dotenv/config node_modules/drizzle-kit/bin.cjs introspect
- The session's permission check refused it ("Unauthorized Access"). Nothing ran. No database was reached, no file was written, and the tree is clean at f5c85b8ff.
- I did not route around the refusal. The schema commit, the src-sql-ledger refresh and the current-checks after it are not done.
- A brief standing rule also says "no DB connection" for this lane. The operator or the orchestrator must run this read, or the operator must allow it.

STATUS: blocked

## Resume 7 (2026-11-28): station fail on f5c85b8ff (main test arm), three groups
- G3, fixed in 0aa6d63d5. Cause: src/tests/surfaces/surface-goldens.ts:41-53 MOBILE_GOLDEN_TESTS had no entry for mobile_tracked_lots, so buildGoldens threw (4 admin-media.golden tests). Also surface-validate.logic.test.ts still held card 2's exact string (converted 20, 118 goldens, 479 strings). Fix: the map entry, the two convertedIds pins and the measured validator string. The hook's related run passed both files (admin-media 9, surface-validate 51): green-g3.out.
- G2, cause found, NOT fixed. Migration 335 adds a file to migrations/, so row 1 of each step scorecard reads "migrations count=317" where the committed report reads 316. A fresh `--step=<slug> --fast` run (no --write) differs from the committed block in that one row only, measured for load_ravines, refresh_snapshot and enrich_parcels. This is the honest result of this card. The precedent is 2fd17001d, the scorecard refresh after migration 334 (--all --fast --write, 49 files).
  - The 29 failing report paths are in g2-report-paths.txt.
  - 42 reports carry count=316 in all; the 13 others are not checked by the test.
  - They are not on the Files line, so they need a logged decision before I regenerate.
- G1, still red. user_tracked_lots stays uncatalogued until the schema commit from dev.
- Current-checks after 0aa6d63d5: clean (current-checks-g3.out).

STATUS: blocked

## Resume 8 (2026-11-28): G2 scorecards and the dev schema
- e18c0f9ee (29 reports + task file): the Rule 13 scorecard refresh under D-91.
  - Each report was run alone with `step-validate --step=<slug> --fast --write` (no --all, no database).
  - All 29 moved in row 1 only (count 316 -> 317; numstat 1/1, g2-numstat.out). They are exactly the 29 the test refused.
  - Not committed: 13 more reports with count=316. Their fresh run also moved 8 to 11 (registry) fleet rows (g2-multi.txt), so they were restored to HEAD. The test does not check them.
  - The first attempt was refused: the registry check read the unstaged schema files. They were parked, then restored, hash checked (park-schema/).
- bd4cfbad8 (schema.ts, relations.ts, the two 127 reports, task file): the schema hand-followed from the operator's dev introspect.
  - This follows the MANUAL PATCH header and precedents 3bd0f4116 and 2ce28d6d0: only the user_tracked_lots block, its relations and the two many() lines are taken. tsc is clean and no export is removed.
  - The by-name list is in schema-diff.json.
  - Correction to the commit body: it says 153 older backup tables are gone on dev. The measured number is 172 (11 new).
- Still red: G1 (src-sql-ledger). Its catalog is docs/reports/witness/_catalog.json, a DB snapshot written by capture-witness.js, not schema.ts. user_tracked_lots stays uncatalogued until someone allowed to read a database recaptures it.
- Also owed and not run (it reads a database): npm run db:docs.
- Current-checks after bd4cfbad8: clean (current-checks-schema.out).

STATUS: blocked

## Resume 9 (2026-11-28): G1 pinned under D-92 in 2c0d6d3c0
- src/tests/src-sql-ledger.logic.test.ts gains one dated pin, as the test's own MF-19, SEMI-B and MF-83 lines did: user_tracked_lots stays uncatalogued until the witness catalog is recaptured.
- The expected list is now [mv_monthly_permit_stats, parcel_lot_view, user_tracked_lots], in the order src-sql-ledger --check emits.
- Red: the station run on f5c85b8ff. Green: the hook's related run on this commit, src-sql-ledger.logic 22 passed (green-g1.out).
- The MF-51 queue row and the card notes record what is owed after the DB job: the witness catalog recapture and npm run db:docs. Both read a database.
- The card notes carry the correction: 172 backup tables are gone on dev, not 153.
- The path was already on the Files line, so the D-92 card note was enough.
- Current-checks: clean (current-checks-g1.out).

STATUS: ready

## Resume 10 (2026-11-28): merged wf2/board (task-475 fold) before the output review
- acd676617 (records commit, hooks green): the task-269 card's pre-review note and docs/reports/reviews/task-269/context-r3.md, the round-3 review context written by backlog-brief.mjs. Both are this lane's review-prep records.
- b8ee5c8d3: merge of wf2/board 00ab2a065 (precedent 2af96802f). The hooks passed, including the related run (34 passed).
  - One conflict, in the task-269 card. updated_date takes the later stamp (board, 16:05). The notes keep the lane's notes, then the board's RR-0550 dated note.
  - scripts/analysis/rule-lists.json and src/tests/backlog/rule-lists-table.logic.test.ts auto-merged with both sides kept.
- Checks after the merge:
  - rule-lists validate: ok, 58 lists, 24 rows.
  - git diff wf2/board on the table: only the lane's row surface-contract-routes edit (+ src/app/api/parcels/tracked/route.ts). The test diff holds only the lane's EXPECTED_UNROUTED hunks.
  - rule-lists page --check: current. generate-surface-registry --check: clean (176 rows). emit-mobile-surfaces --check: ok (8 surfaces, 55 goldens). No generated file was stale.
- Scorecards: the board brought no migration (migrations/ unchanged, 317 files). Its only scripts/src/migrations paths are the table and its test, so no D-91 refresh was done.
- resolveTask (type build, letter 1-2) on the card's Files line gives unmatched [].
  - Lists: step-132, surface-136, eng-all, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2.
  - Output in resolver-r10.out.
- Tree clean (only the mobile/node_modules link).

STATUS: ready

## Resume 11 (2026-11-28 evening): output review round 1 (code-review lens), grounder owed
- context-r4.md by backlog-brief (rc 0). Diff: tools/make-diff-r4.mjs, base bade22736, launch+current Files (132 entries), board table exempt (14, incl. both 127 reports); 113 paths, 644,625 bytes, identical to the close check's literal form. lens-input rc 0, 9 chunks.
- 9 lens calls rc 0 (r4/run-lenses.sh). 49 findings: HIGH 1, MED 12, LOW 26, NIT 10 (BUG 5). FINDINGS.md from rule-lists findings.
- Records commit 96a05c99b through the hooks. Tree clean. Board table diff 00ab2a065..wf2/board: empty.
- Not ruled, not fixed, not closed: the grounder is owed.
STATUS: ready

## Resume 12 (2026-11-28 evening): round 1 fix (test-only) and the grounder records
- Fix c936f0835: three edits of og/FIXES-269.json applied by split/join (tools/apply-fixes-269.cjs) to supabase/tests/rls_class_b.test.sql, with a CLI note on the card. Hooks green. The first attempt was refused only for the message scope "test(rls)"; it was re-sent as test(114_rls_policy_catalog).
- Parse evidence (libpg-query parseSync, no database): r4/pgparse-before.out "PARSE ERROR: syntax error at or near "$""; r4/pgparse-after.out "parsed OK stmts 24".
- OWED: the pgTAP run of supabase/tests/rls_class_b.test.sql on the test stack (supabase test db), by the orchestrator or the DB lane.
- Current-checks: emit, registry and rule-lists page all rc 0 (r4/current-checks-fix.out).
- 305777f4b: GROUNDER.md (byte for byte, sha256 5d9ac39873a6957f...) and TRIAGE.md (4 FIXSHA set to c936f0835, nothing else changed). check-lane-close --outcomes: "checked 26 ids", rc 0.
- Tree clean. Not done: STATION.pass of c936f0835, the board merge, BUILT, Final Summary.
STATUS: ready

## Resume 13 (2026-11-28 evening): board 3fbe55f59 (task-466 with migration 336 folded); merge not made
- Dry merge (git merge-tree, rc 1): 7 conflicts, none of them task or notes files: 127-surface-registry.md, 127-surface-review-queue.md, rule-lists-by-kind.md, scripts/surfaces/_schema/converted-surfaces.json, admin-media.golden.test.ts, surface-conformance.logic.test.ts, surface-validate.logic.test.ts. Each is a count, pin or list that both cards moved. Per the instruction I stopped and did not merge. Tip unchanged 305777f4b.
- Covered paths after R=b8ee5c8d3 (r4/covered-after-r.out): now 1, supabase/tests/rls_class_b.test.sql (test). After a merge: 12, 7 not under TEST_ROOT. A D-91 refresh to 318 adds the 29 scorecard reports, which are not exempt and not under TEST_ROOT. So a merge in the lane voids the test-only skip and owes round 2.
- D-91 says the second card to fold refreshes to 318 "on the fold tip before its suite". check-lane-close skips a fold whose staged task file is the lane's own blob (S3, :808-809).
STATUS: ready

## Resume 14 (2026-11-28 night): option A: merge of wf2/board a99a48fa6, D-91 refresh to 318, output review round 2
- Merge 06f93b606 (hooks GATE OK; the related run ran only system-map.infra, 13 passed). Eight conflicts, each resolved on the merged tree:

| File | Card 3 (HEAD) | Board (cards 7+8) | Merged | How |
|---|---|---|---|---|
| docs/reports/generated/127-surface-registry.md | 176 rows | 178 rows | 180 rows | generate-surface-registry.mjs (write), then --check clean |
| docs/reports/generated/127-surface-review-queue.md | generated | generated | 133 review cards | the same generator |
| docs/reports/generated/rule-lists-by-kind.md | sizes on card 3's specs | sizes on board specs | regenerated | rule-lists.mjs page --write, then --check current |
| scripts/surfaces/_schema/bindings.json $comment | base + card 3 note (+747 chars) | base + card 8 note (+364) | base + both notes | tools/resolve-union.mjs (both pure appends, checked) |
| scripts/surfaces/_schema/converted-surfaces.json $comment, converted | +card 3 note; 21 | +cards 7/8 note; 24 | both notes; 25 (union in file order) | tools/resolve-union.mjs |
| src/tests/surfaces/admin-media.golden.test.ts id list | 9 ids (+mobile_tracked_lots) | 12 ids (+4 web) | 13 ids, dated merge note | tools/resolve-union.mjs |
| surface-conformance.logic.test.ts S-desc | examined 35, converted 21, parked 7 | examined 39, converted 24, parked 8 | examined 39, converted 25, parked 7 | surface-validate.mjs --check (r4/surface-validate-merge.out) |
| same, S-screen/S-sbind | 21/126 goldens/511 strings | 24/136/581 | 25/144/613 | surface-validate.mjs --check |
| same, bindings [modules, promoted, mounts] | [18, 8, 31] | [17, 8, 34] | [18, 8, 35] | bindings.json lengths |
| same, descriptor walk | 176 | 178 | 180 | find scripts/surfaces -name '*.descriptor.json' |
| surface-validate.logic.test.ts stdout | card 3 stdout | board stdout | measured stdout | surface-validate.mjs --check |

  Each pin carries a dated merge note naming tasks 269, 466 and 468 (tools/resolve-pins.mjs). bindings.json was not on the orchestrator's list of expected conflicts; it is a pure union of two appended $comment notes.
- D-91 refresh 05658e653: 29 reports, row 1 only (count 317 -> 318, numstat 1/1 each; r4/d91-318-refresh.out: 17 rc=2 and 12 rc=0, as in the first refresh (18 rc=2), with every file written). Migration 336 is data only (INSERT into logic_variables): no schema hand-follow. src-sql-ledger --check fresh.
- Current-checks (r4/current-checks-d91.out): emit 0, registry 0, page 0, surface-validate 0, rule-lists validate 0, src-sql-ledger 0.
- Round 2 records e9c285298: context-r5, 10 chunks (115 paths, 684,357 bytes, same as the close check's form). 52 findings: HIGH 1, MED 13, LOW 25, NIT 13. Round-1 GROUNDER.md/TRIAGE.md removed from the folder (kept in og/; committed copies at 305777f4b).
- OWED: the pgTAP run of rls_class_b on the test stack; a new station suite on e9c285298; the round-2 grounder; the Review round 1 line in the Final Summary before the close.
STATUS: ready

## Resume 15 (2026-11-28 night): re-make on wf2/mcapp269b, stopped at the third commit
- The gate needs `McFrontend-Task: MF-51` (cite-parse.mjs:30,41; cite-arms.mjs:149-150 arm C; panel.mjs:81-84 arm P, record docs/reports/panels/MF-51.json).
- Worktree ~/Buildo-wt-mcapp269b, branch wf2/mcapp269b, cut from 305777f4b; both node_modules linked; claimed.
- 30f77d0ef: the re-made merge. Its tree 69a31fafae88 is the same as 06f93b606's, and it carries the trailer. Hooks GATE OK.
- 3b60c8470: the re-made D-91 refresh. Its tree 88ea3c09726a is the same as 05658e653's. Hooks GATE OK.
- 85f051cd8: PARTIAL, not as written. tools/take-tree.cjs threw on the first path deleted in e9c285298 (GROUNDER.md: `git cat-file` on a missing blob). My loop did not stop on that error, so the commit ran with only the task file and FINDINGS.md staged. Its tree 10792643a4ca is not e9c285298's 0aeec27635c3.
- 23 paths are missing from it: the 20 lens in-/out- files, context-r5.md, and the GROUNDER.md and TRIAGE.md deletions.
- Both trees are clean. I stopped there.
STATUS: blocked

## Resume 16 (2026-11-28 night): wf2/mcapp269b completed; wf2/mcapp269 is DEAD at e9c285298 (never fold it)
- 46e3c896c is the completion of 85f051cd8: 21 paths taken from e9c285298 and 2 git rm (tools/take-tree2.cjs stops on the first error). `git diff --cached e9c285298 --stat` was empty. HEAD^{tree} = e9c285298^{tree} = 0aeec27635c33d1768cba3a6174ad48ff88de4fe. Hooks GATE OK.
- The gate step alone on wf2/mcapp269b (`gate.mjs --ci --base origin/wf1/mb-rulings`, origin 67089ff4b): rc 0, "GATE OK", no FAIL line (r5/gate-mcapp269b.out).
- Current-checks on wf2/mcapp269b (r5/current-checks-269b.out): emit 0, registry 0 (180), page 0, surface-validate 0, rule-lists validate 0, src-sql-ledger 0.
- The round-2 diff on the new tip is byte-identical to the round-2 material (115 paths, 684,357 bytes). The findings Ruled lines are identical. L = bade22736 is an ancestor of HEAD.
- Live branch: wf2/mcapp269b, tip 46e3c896c. Dead: wf2/mcapp269 at e9c285298.
STATUS: ready
