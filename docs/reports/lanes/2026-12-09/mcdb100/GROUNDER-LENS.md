GROUNDER-LENS for MB42-342 (Sonnet-Rule-J342). I read the cited lines myself. I wrote nothing, ran nothing and opened no env file.

Rulings on all 21 findings. Where a finding has no line number, the group number is the label.

IDEM#1 (two NITs): VALID. NO ACTION. The refusals sit at c1.zsh:15 and :28 and at common.zsh:29-34.
IDEM#2 (three LOW): VALID. NO ACTION. sizeleg ends in ROLLBACK and RUN.md:43-44 covers the kill case. An empty parcels table on the stack fails safe through r-restore. Whether the stack has parcels is UNVERIFIED.
IDEM#3 MED (restore.sql.txt:14, the DROP with no lock_timeout): VALID but lowered to LOW. DEFER. Details are under the lock ruling below.
IDEM#3 LOW (r-restore.zsh:4 "Safe to re-run" is true only after a STOP that names r-restore): VALID. NO ACTION. r-restore is a standard copy, and the standing rule is that standard forms stay unedited. This is a wording gap.
IDEM#3 NIT (second r-restore refused at common.zsh:29): VALID. NO ACTION.
IDEM#4 NIT: NOT VALID as a defect. NO ACTION. NOBLOCK fails closed, because rehearse.zsh:81 keeps RC and :112 fails on it.
IDEM#5 LOW (no trap; the hooks tree is never removed): VALID. NO ACTION. See the worktree ruling below.
IDEM#5 NIT (stale evidence files survive a new rehearsal): VALID. NO ACTION. introspect/ is written only on a compare failure, and a re-run needs rehearse2.out anyway.
IDEM#6 MED (rehearse.zsh:89-90): NOT VALID as a blocker. Lowered to NIT. NO ACTION. Evidence is below.
IDEM#6 LOW (tsenv checks host and port only): VALID. NO ACTION. c1 checks the database name through WANT_HP.
IDEM#7 MED (migration locks parcels and auth.users, no lock_timeout): VALID but lowered to LOW. DEFER, as a RUN.md edit only. See below.
IDEM#7 LOW (the DOWN is comment-only): VALID. NO ACTION. restore.sql.txt supplies the row guard and the ledger delete.
IDEM#7 NIT (no IF NOT EXISTS): NOT VALID as a defect. NO ACTION. job.zsh and c1.zsh:28 catch a re-run.
IDEM#8 (two LOW): VALID. NO ACTION. The psql URL is visible in `ps` only for the run's duration, in the shared night3/lib.zsh. The drizzle log content is UNVERIFIED but low risk.
IDEM#9 LOW (RUN.md): VALID. DEFER. It is the orchestrator's edit and it does not change the pin. Details below.
IDEM#10 NIT (the job.zsh:25-29 expected strings were never compared with a live database): VALID. NO ACTION. c3 fails safe through r-restore, and a miss is re-pinned from the rehearsal log.
IDEM#11 NIT (T3 header mentions 23502, test expects 23514): VALID. NO ACTION. It is a comment in task-97's file, which is pin-bound.

IDEM#6, the evidence on whether the scrub is needed
- Step-validate touches a database only through getDataValidatorPool (step-validate.mjs:5968-5974, which requires scripts/lib/resolve-db.js). That function is reached only from runDataValidatorsForWrite (:6018-6024).
- runDataValidatorsForWrite is called only inside `if (opts.write)` (:6406-6416). rehearse.zsh:89 passes `--staged` with no `--write`, so no pool is created. The comment at :326-330 says the same: the pool is lazy, only for write validators.
- The one child process it spawns is vitest (runVitest, :1340-1375). It strips DATABASE_URL and SUPABASE_DATABASE_URL from the child's env at :1368-1369, and the targets contain no .db.test.ts files.
- grep of step-validate.mjs finds resolve-db at :5971 only, and no `pg` import and no other DATABASE_URL use outside comments.
- gate.mjs has no database access. Its imports are all static analysis (git, policy, cite, panel, literal-scan, db-target). db-target.mjs only scans files for non-local targets and connects to nothing. The only external arm is scripts/analysis/mcbylaws-loop/loop-gate.mjs, and a grep for resolve-db, pg and DATABASE_URL in it returns 0.
- MB94-343/rehearse.zsh:84-85 ran the same two commands with no scrub. MB94-343/teststack/timings.txt line 8 records "step-validate --staged rc=0; gate.mjs --ci --base cbfee7ba1 rc=0", and the 343 REHEARSAL.pass was written on that basis.
- No gen/rehearse.zsh change is needed. Optional hardening is to prefix both commands with $DBENV, moved up from line 92. I do not rule it, because it would change rehearse.zsh. rehearse.zsh is not in BLOCKS.sha256, but it is hashed into REHEARSAL.pass as rehearse_sha256, and the seat would have to re-read it.
- The rehearsal is not blocked.

IDEM#7 and IDEM#3, the lock questions
- Test stack: it does not matter. Nothing else writes to the stack's parcels or auth.users during the rehearsal, and the table is empty. rehearse.zsh waits on SUITE.lock and on running vitest processes (:42-44), so no suite is writing at the same time.
- Dev (task-163): the exposure is real but small. The create takes a lock on parcels and a lock on auth.users, and with no lock_timeout it could queue behind a long writer, and sign-in writes would then queue behind it. RUN.md:48 already tells the operator not to run a parcels-writing pipeline during c2. It does not name auth.users.
- Precedent: migration 343 has `SET LOCAL lock_timeout = '5s'` (migration.pinned.sql:19 in MB94-343, and migrations/343 in the job tree). 342 has none. migrations/342 is task-97's file, so adding one is a task-97 fix commit and a commit re-pin. That is out of proportion for an empty table with a lock window of milliseconds. restore.sql.txt has no lock_timeout in 343 or in 342.
- Ruling: do not edit the migration, and do not add a lock_timeout to restore.sql.txt before the rehearsal. In gen/RUN.md, extend line 48 to read: "... takes locks on parcels AND auth.users (the two user foreign keys); run it in a quiet window with no pipeline writing parcels and no sign-in load, and if c2 hangs more than a minute, stop and tell the orchestrator before killing it". Also add to the Recovery section: "r-restore's DROP TABLE also locks parcels and auth.users; the same quiet window applies". This is a RUN.md edit only. RUN.md is not in BLOCKS.sha256, so it is not a re-pin and not a rebuild.
- The operator may instead choose a `SET LOCAL lock_timeout='5s'` in gen/restore342.sql. That is a rebuild of the BLOCKS digest. It does not move the commit pin. I judge it not worth doing.

IDEM#9, who fills RUN.md
- RUN.md is not in BLOCKS.sha256. The file lists 15 entries (c1 to c4, r-release, r-restore, common, job, tsenv, seedcheck, snap, restore, migration, sizeleg, schemacmp). Editing RUN.md changes neither the digest nor the pin.
- The only difference between the live RUN.md and gen/RUN.md is line 58. The orchestrator already filled the digest there (e6a71ca77e8a) in the live copy, and gen/ still says "the orchestrator fills this after build342.zsh".
- The orchestrator owns the other lines:
- Line 3: change the status to "BUILT and PINNED (digest e6a71ca77e8a), REHEARSAL pending".
- Line 5: replace the literal `@PIN@` with 15af5a2b79c89648add871e2bf9dbb83d6a303d2. This matches `git worktree list`, where ~/Buildo-wt-dbj-342 is at 15af5a2b7.
- Line 59: fill it from REHEARSAL.pass after the pass.
- The edits must be made in both gen/RUN.md and the live copy, so a later copy from gen/ does not erase them. They should be made before the operator's dev run, because the operator reads RUN.md.

IDEM#5, the worktree and who runs rehearse.zsh
- The orchestrator runs rehearse.zsh. The script's own header (line 6) and RUN.md:30-33 say so, and the redirect goes to rehearse.out. A lane or review session must not run it, and no session adds or removes a worktree by hand.
- 343 was made the same way. MB94-343/rehearse.zsh:71 runs `git -C $WT worktree add --detach $HK $PIN` with the same refuse-if-exists guard at :31. Its teststack/hooks-worktree.log exists, and ~/Buildo-wt-dbj-343hk is registered and kept. The 342 hk tree does not exist today and there is no 342hk entry in the worktree list, so the guard at line 35 passes.
- Cleanup is the operator's job in his own terminal (`git worktree remove --force ~/Buildo-wt-dbj-342hk`). The lack of a trap is the same as 343. If a kill leaves the lock at step `verified`, the fix is r-restore by hand, and the RUN.md:44 rule about sending the hold contents to the orchestrator covers it. Optionally add one RUN.md line for that case. It is not required.

FIX NOW items: none.
Rebuild and re-pin before the rehearsal: no. Nothing in gen/ blocks changes, and BLOCKS.sha256 stays at digest e6a71ca77e8a. The RUN.md edits (lines 3, 5, 48, 59 and the Recovery line) are text-only, made by the orchestrator. No seat re-read of code is owed. The seat may glance at the RUN.md delta.

REHEARSAL: MAY RUN (no CRITICAL or HIGH. IDEM#6 cannot reach a non-test database, because step-validate opens a pool only under --write and gate.mjs has no database path.)

UNVERIFIED: whether the test stack holds parcels (sizeleg needs a lot); the lock-level claims for DROP TABLE (from Postgres internals, not tested); the drizzle-kit connection-failure log text.

STATUS: ruled. 0 FIX NOW. 21 findings: IDEM#6 MED lowered to NIT; IDEM#3 MED and IDEM#7 MED lowered to LOW and DEFERRED as RUN.md lines; IDEM#9 DEFER (orchestrator fills RUN.md, not in the pin); all others NO ACTION. Rehearsal may run.
