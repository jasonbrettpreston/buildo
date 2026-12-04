# Review context for task-142 (7.2) written 2026-12-04 by backlog-brief.mjs (round 3)

## Task
task-142 Migration 338 (nearby Committee of Adjustment reach settings): correct the secondary-suite description, then rehearse the job on the test stack
status: RUNNING · milestone: m-9 · assignee: @lane-mcdb142 · labels: 7, plan:7.2, plan:J3, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:RH, comp:GO, comp:ID, comp:STO, comp:AV3, comp:HS, comp:BYL, LANE-RECORDS, R04

## Description
What it brings: migration 338 (the seven nearby Committee of Adjustment reach settings, written by task-487 and not recorded as applied anywhere the job runs; c1.zsh:28 is the run-time guard) carries the secondary-suite neighbours family the operator approved, in the migration, the settings seed and the generated registry; then the job MF110-338 is rehearsed on the test stack so that task-143's typed GO on dev can be asked.

type: build

Files: migrations/338_nearby_coa_reach_settings.sql, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/tests/migration-338-nearby-coa-reach.infra.test.ts

The change: in migrations/338_nearby_coa_reach_settings.sql:21 and scripts/seeds/logic_variables.json:10556 the description of nearby_coa_reach_m_secondary_suite replaces "(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached, a duplex; RR-0685 and RR-0686 Q3, for the neighbours only)" with the approved sentence "(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only)"; the two copies stay byte-identical. Generated: docs/reference/logic-variables-registry.md (npm run logic-vars-docs) and the seed hash in docs/reference/maxbld-report-field-inventory.md and .json (node scripts/analysis/report-fields.mjs --write). The infra test gains one red-first case that pins the approved sentence in both copies. Outside the repo: the lane re-emits the job constants (PIN, BRANCH, the secondary-suite md5) in its own folder; the orchestrator rehearses (JOB_TARGET=teststack zsh -f rehearse.zsh in ~/Buildo-scratch/dbjobs/MF110-338).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0734 (:3804) "For the migration we are talking about the COa fields - if so yes - 2. ground this first." (the sentence above, as put; item 2, the table copy, was answered at RR-0735); RR-0691 (:3564) "Yes - 2 unit - semi detached but not converted house should join the secondary suite neighbours."; RR-0696 (:3589) "6y" (as put: the description is corrected before the rehearsal); RR-0709 (:3655) "1 yes" (test-stack rehearsal); RR-0735 (:3809) "Follow the McLane protocol"; RR-0733 (:3798) "Teh migrations should run now tonight".

Plan: ~/Buildo-scratch/lanes-20261203/plans/PLAN-142-v4.md.

Not in scope: the neighbours family code and its test (task-500); the Spec 126 item 12 dated note (the orchestrator's own docs commit before the GO); J4, the MB-90 cost-rate refresh (open question Q3 of the plan); the dev run (task-143, the operator's typed GO); production.

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: about 17,000 characters of review diff, one part (plan section 6)

## Acceptance criteria
- #1 The job ran end to end on the test stack first — "Rehearse every DB job before the go." (docs/specs/00-architecture/08_agents.md:533)
- #2 The real commit hooks ran on the rehearsal captures with rc 0 — "Then the real commit hooks run on the rehearsal captures" (docs/specs/00-architecture/08_agents.md:533)
- #3 The Idempotency lens ran on the job — "Idempotency lens (mandatory)" (.cursor/MCBYLAWS-QUEUE.md:245)
- #4 The night is sized with a measured test write; the exact G-STOR figure is not produced for this seven-row settings write (RR-0743, operator, verbatim: yes task 142) — "exact G-STOR plus a measured test write" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75)

## Implementation Plan
#### PLAN-142-v1: migration 338, the secondary-suite description corrected, then the job rehearsed on the test stack

Task: task-142 (type build). Planned lane: mcdb142 (worktree and branch as `backlog-lane.mjs` makes them; the 487 form gives /Users/brettpreston_macmini/Buildo-wt-mcdb142 on wf2/mcdb142, UNVERIFIED until launch). Board head read: 7d3836d13294e578c88288b3d71a9795781f26d3. origin/wf1/mb-rulings = 7fec3208e (board 3 ahead). Planner wrote these two files only; ran no database, no test, no job file.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

The Files line is in the Description (DESC-142-v1.md) and is not repeated here.

#### 1. Rulings (verbatim; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, cited MD:line)
- RR-0734 (MD:3804), the sentence: "For the migration we are talking about the COa fields - if so yes - 2. ground this first." Item 1 as put: use the planner's proposed sentence for migration 338's secondary-suite family. The sentence is quoted on the task-142 card (note 2026-12-03) and in the runbook (RUNBOOK.md, Job 1 (b)); the two are byte-identical.
- RR-0691 (MD:3564): "Yes - 2 unit - semi detached but not converted house should join the secondary suite neighbours."
- RR-0690 (MD:3559), his message carried: "the permit's \"Second Suite (New)\" work type is the strongest signal, because it is the City's label, not ours. ... Adding it as a third way into the secondary-suite family would catch suites the description text misses."
- RR-0685 (MD:3533) Q3: "teh two 2 unit detached should be classified as a detached house iwth a secondary suite." RR-0686 (MD:3539): "Q3 yes neighbors only".
- RR-0696 (MD:3589): "1y 2y 3y 4y 5y 6y ...". Items 5 and 6 as put (the orchestrator's reading, MD:3590, not his words): tasks 142 and 143 stay the database cards for 338; 338's secondary-suite description is corrected before its rehearsal.
- RR-0709 (MD:3655): "1 yes ..." (item 1 as put: rehearse 338 on the test stack; dev only on his own typed GO).
- RR-0733 (MD:3798): "Teh migrations should run now tonight". RR-0735 (MD:3809): "Follow the McLane protocol ... accept the table copy for migration 338, as on migrations 335 and 336? ... yes".

#### 2. The change, byte-exact (one replacement per file, the same 130 bytes to the same 243 bytes in each)
Old fragment (once in each file at 7d3836d13):
(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached, a duplex; RR-0685 and RR-0686 Q3, for the neighbours only)
New fragment (the RR-0734 sentence, unchanged):
(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only)
- migrations/338_nearby_coa_reach_settings.sql:21 (inside the SQL literal of 'nearby_coa_reach_m_secondary_suite'; the fragment holds no ' so no SQL doubling).
- scripts/seeds/logic_variables.json:10556 (the "description" of nearby_coa_reach_m_secondary_suite; the fragment holds no " or \ so no JSON escaping).
- docs/reference/logic-variables-registry.md:981: not edited by hand; regenerated (section 4).
The decoded description goes from 814 to 927 bytes; seed and migration stay byte-identical (the existing test, src/tests/migration-338-nearby-coa-reach.infra.test.ts:39). Full old and new lines are in Appendix A. Nothing else in any line moves; the other six descriptions, values, bounds, header and DOWN are untouched.

#### 3. Is editing a migration already on origin but never applied allowed?
Yes. No repo rule forbids editing a committed migration that no database has applied; every rule found is about an APPLIED file:
- docs/runbook/README.md:108: "**DRIFT = an applied file's checksum changed.** Do NOT apply — investigate."
- docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:209: "migration 282's evidence_kinds closed-set check is fixed by a new migration 290; the applied 282 is never edited".
- scripts/migrate.js:19: "--verify      exit non-zero if any checksum differs from what was applied".
- migrations/338:31 "Forward-fix is the normal path." is the DOWN convention for after an apply.
Searched (grep at 7d3836d13): CLAUDE.md, scripts/CLAUDE.md, docs/specs, .cursor/MCBYLAWS-QUEUE.md, scripts/hooks, scripts/analysis/mcbylaws; validate-migrations.sh and check-migration-down-comments.sh check UP/DOWN form only. The job tooling expects such an edit: dbjobs/_common/common.zsh tree_ok, "(the lane changed it: re-pin MIG_BLOB, MIG_SHA, PIN and re-rehearse)". The guard that it is unapplied where the job runs: c1.zsh:28 refuses unless `mig_338_unapplied 0` on the target (test stack and dev). The task-487 card item 3 (RR-0691 follow-up) says the same: "Update the seed and migration 338 description ... before the operator's typed GO for the DB job (migration is not applied)." Not verifiable here: that no other database (cloud, another laptop) applied 338; README:109 "Nothing applies migrations AUTOMATICALLY".

#### 4. Commits, in order (lane mcdb142)
R. Red (not a commit; the A3 precedent, c67aebc19 message "Red: the tests alone refused the commit"). Add to src/tests/migration-338-nearby-coa-reach.infra.test.ts one constant and one case, after line 81's case:
   const SECONDARY_SUITE_FAMILY = '<the new fragment of section 2, exactly>';
   it('the secondary-suite description carries the family approved by RR-0734 (RR-0691), in the seed and the migration', () => {
     expect(SEED.nearby_coa_reach_m_secondary_suite?.description).toContain(SECONDARY_SUITE_FAMILY);
     expect(read(MIGRATION)).toContain(sql(SECONDARY_SUITE_FAMILY));
     expect(read(MIGRATION)).not.toContain('2 Unit - Detached, a duplex;');
   });
   Stage the test alone and commit: the pre-commit related run (.husky/pre-commit:85) must refuse with 1 failed (this case). Keep the console in the lane folder as red evidence. Stop if it passes or anything else fails.
C1. Green, one commit: the test above; migration :21 and seed :10556 per section 2; then the generators, each by its own write mode, never by hand:
   - `npm run logic-vars-docs` (scripts/generate-logic-vars-docs.mjs) -> docs/reference/logic-variables-registry.md :981 only.
   - `node scripts/analysis/report-fields.mjs --write` -> docs/reference/maxbld-report-field-inventory.md :108 and .json :189, the seed's sha256 header only (4d6656052409aaf6 -> ab4ca512880a10a5 predicted).
   Before staging: `node scripts/generate-logic-vars-docs.mjs --check`, `node scripts/analysis/report-fields.mjs --check`, `node scripts/generate-logic-variable-groups.mjs --check` all pass; `git diff --stat` names exactly the six Files-line paths plus the card file; `git diff -U0` shows one changed line in each of migration, seed, registry, inventory .md, inventory .json. Stop on any other moved file.
   The card file (backlog/tasks/task-142 - ...md) rides in C1 (always allowed, check-task-files.mjs:70) with its dated note and status per Spec 137 §4 rule 3.
   Message: subject `fix(126_maxbld_surface_standard): migration 338 and the seed: the secondary-suite neighbours family text the operator approved (task-142)`. Body names the change in words, the generators, the red result. Trailers: `Operator-Ruling: RR-0734 (MD:2026-12-03:3804, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3804, "For the migration we are talking about the COa fields - if so yes - 2. ground this first.")`, `Task: task-142`, and the Co-Authored-By line. No M-n, LC-n, R-XX, INV-n or BOOT-1 token (cite-parse.mjs:11); RR ids and MF-110 do not match it.
   The seed is a protected path (mcbylaws/protected-paths.json:36): the push asks the operator's y (gate.mjs push, :580-583). No Operator-Ruling trailer is required (no ledger row added; policy-checks.mjs:4); it is carried as the A3 precedent did.
J. Outside the repo, after C1 (the lane's own folder; RUNBOOK says the re-emit is the lane's, j338.zsh:2): write ~/Buildo-scratch/lanes-20261203/mcdb142/jobs/ with
   - j338.zsh = ~/Buildo-scratch/lanes-20261202/mcreport487/s2/jobs/j338.zsh with only: lines 1-2 (comment: lane mcdb142, task-142, PIN is the C1 commit), line 5 `BRANCH=wf2/mcdb142; PIN=<full sha of C1>` with its [src: git rev-parse C1], line 18 the secondary_suite md5 82c003a077d321c7d878268b352a35af -> the md5 of the C1 seed description (predicted 6e0790677b626ed6425279eb17c213d2), taken by node md5 of `git show C1:scripts/seeds/logic_variables.json`, never typed from this plan.
   - new_rows.txt: the same one md5 replaced.
   - restore338.sql, snap338.sql: copied unchanged (cmp equal to the 487 originals).
   Check: `zsh -n j338.zsh` only. The 487 folder is not edited.
Then the McLane close (Spec 137 §7.2): station on C1, review range by `check-lane-close.mjs --review-diff task-142`, grounder, close at BUILT. The lane runs no database; acceptance #1, #2, #3 and #4 stay open for the orchestrator's rehearsal record (section 8).

#### 5. Every pin and generated output that moves (found by grep at 7d3836d13)
| Path:line | Moves | By |
|---|---|---|
| migrations/338_nearby_coa_reach_settings.sql:21 | +113 bytes; blob be1e7943f052 -> 9446b3dd57b0, sha256 4e78bd1d02e9 -> 9d7ba292805e (predicted) | hand, C1 |
| scripts/seeds/logic_variables.json:10556 | +113 bytes; sha256 4d6656052409 -> ab4ca512880a (predicted) | hand, C1 |
| docs/reference/logic-variables-registry.md:981 | +113 bytes | scripts/generate-logic-vars-docs.mjs (`npm run logic-vars-docs`); drift: .husky/pre-commit:29, src/tests/logic-vars-registry.infra.test.ts |
| docs/reference/maxbld-report-field-inventory.md:108, .json:189 | seed hash 4d6656052409aaf6 -> ab4ca512880a10a5 (predicted) | scripts/analysis/report-fields.mjs --write; drift: .husky/pre-commit:35 |
| src/tests/migration-338-nearby-coa-reach.infra.test.ts | +1 case (7 -> 8); no file pins that count | hand, R/C1 |
| (outside repo) j338.zsh:5, :18; new_rows.txt | PIN, BRANCH, one md5 | lane, J |
| (outside repo) MF110-338/blocks/job.zsh MIG_BLOB, MIG_SHA; BLOCKS.sha256 | filled from the C1 tree | build338.zsh, section 8 step 5 |
Does not move (checked): src/tests/db/nearby-coa-reach-settings.db.test.ts (reads the seed, :16, :39); scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-1.json:44 (describes the test, still true); src/features/admin-controls/generated/logic-variable-groups.json (keys only) and logic-variable-effect.json (no description); docs/reference/bylaw-code-findings.md:19 (seed hash already stale at 1c773b85efa08cea, staleness report-only: src/tests/bylaw-s8-check.infra.test.ts:118); scripts/steps/_schema/staleness-disposition.json:398 (seed "descriptive", "nothing hashes it"); no migration count changes, so no Rule 13 scorecard refresh (MD item 30's cause was the count). Staging the seed makes step-validate --staged select the whole registry (step-validate.mjs:445), as at A3.

#### 6. Measured size
Six repo files plus the card. Hunks with 3 context lines, measured from the 7d3836d13 lines: migration 4,284 + 944 = about 5,200 chars; registry 6,509 + 955 = about 7,500; seed 945 + 945 = about 1,900; inventory about 600; test about 1,800. About 17,000 characters of review diff: one part, under the 80,000 bound (Spec 137 §7.1).

#### 7. Known traps
1: not applicable, only C1 moves a test count (the infra test, 7 to 8 cases) and no file pins that count (grep for the test name finds prereg-MF-110-1.json:44 text only).
2: applies, section 5 table (registry with generate-logic-vars-docs.mjs; inventory .md and .json with report-fields.mjs --write) and the Files line.
3: applies, section 4 C1 message (no M-n, LC-n, R-XX, INV-n, BOOT-1; RR ids and MF-110 do not match cite-parse.mjs:11) and section 9 commit message.
4: applies, every cite re-read at 7d3836d13; live worktrees mcengine494, mcreport497, mctool493, mcweb474 are BUILT and change none of these paths since their merge-base.
5: not applicable, no page-table key is added or removed; the change is one admin description string in a settings row.
6: not applicable, no new file is created; the only test change is a new case inside an existing infra test file.
7: applies, section 5 (grep of the old sentence, of 338, of the seed hash 4d6656052409 and of the migration hashes; every hit listed as moving or not).
8: applies, section 8 step 10: the text reads from logic_variables.description, written only when migration 338 inserts the row (c2 on the test stack, then on dev after the GO); ON CONFLICT DO NOTHING and the seed loader never rewrite an existing row, so c1 requires the seven keys absent.
9: not applicable, there is no capture and no golden member in this change; no fixture or golden file is written.
10: applies, the Files line is written once, in DESC-142-v1.md, and this plan refers to it.
11: applies, section 8 step 8: rehearse.zsh writes REHEARSAL.pass once per pin; a second try needs the operator to remove ~/Buildo-wt-dbj-338hk (rehearse.zsh:24).
12: not applicable, no UI file changes; the admin panel shows the longer description text through its existing field.
13: applies, section 2: the copy is the RR-0734 sentence byte for byte, as quoted on the task-142 card.
14: applies, section 10 (not built): the family code and its test (487 card item 3) go to task-500; the Spec 126 item 12 note (487 F5, item 5) is section 9's orchestrator commit.

#### 8. Rehearsal, by the orchestrator, after the lane is closed BUILT and folded
1. Fold (Spec 137 §7.4: merge --no-ff, board first parent, generated files regenerated, real hooks). Do NOT push before step 8: rehearse.zsh:48 takes BASE = merge-base(PIN, origin/wf1/mb-rulings); a pushed pin makes the gate range empty. Stop if `git -C /Users/brettpreston_macmini/Buildo-wt-board merge-base --is-ancestor <C1> origin/wf1/mb-rulings` succeeds.
2. Spec 126 item 12 note commit (section 9). Not in the pin; must land before the GO is asked.
3. Pin = C1 (the commit that writes the migration on its branch; RUNBOOK (a), MF86-336 RUN.md:4). Check: `git rev-parse C1` equals PIN in the lane's j338.zsh; C1 is an ancestor of wf2/mcdb142 (c1.zsh:19); the line-18 md5 equals node md5 of the C1 seed description; restore338.sql and snap338.sql cmp equal to the 487 copies. Then `cp ~/Buildo-scratch/lanes-20261203/mcdb142/jobs/{j338.zsh,restore338.sql,snap338.sql} ~/Buildo-scratch/dbjobs/_gen/`. Expect three files.
4. `git -C /Users/brettpreston_macmini/Buildo-wt-board worktree add --detach /Users/brettpreston_macmini/Buildo-wt-dbj-338 <C1>`; `ln -s ~/Buildo/node_modules ~/Buildo-wt-dbj-338/node_modules`; `ln -s ~/Buildo/mobile/node_modules ~/Buildo-wt-dbj-338/mobile/node_modules`. Expect `git -C ~/Buildo-wt-dbj-338 status --porcelain` empty but node_modules. Do not make ~/Buildo-wt-dbj-338hk (rehearse.zsh:24, :36).
5. Write ~/Buildo-scratch/dbjobs/MF110-338/build338.zsh = MF86-336/build336.zsh with its comment naming task-142 and its last line `build MF110-338 338`; `zsh -f` it. Expect `MF110-338 digest <12 hex>`; blocks/job.zsh holds no @BLOB@ or @SHA@; its MIG_BLOB and MIG_SHA equal `git -C ~/Buildo-wt-dbj-338 hash-object migrations/338_nearby_coa_reach_settings.sql` and its shasum (predicted 9446b3dd57b0, 9d7ba292805e). Never run _gen/build.zsh (it re-pins four old jobs, build.zsh:16).
6. Acceptance #3, the Idempotency lens (.cursor/MCBYLAWS-QUEUE.md:244, "D DB nights | Idempotency lens (mandatory)"): a separate seat reads blocks/job.zsh, migration.pinned.sql, restore.sql.txt, snap.sql.txt and the DB test's re-apply case (nearby-coa-reach-settings.db.test.ts:50-57); output kept in MF110-338/. Stop on a finding that the re-run or the restore is not safe.
7. Read-only: `ls -A ~/Buildo-scratch/dblock-teststack` empty; no ~/Buildo-scratch/SUITE.lock; ~/Buildo-scratch/mcbylaws/inc5/m14/REHEARSAL.pass present (rehearse.zsh:21-23). All three hold today.
8. `cd ~/Buildo-scratch/dbjobs/MF110-338 && JOB_TARGET=teststack zsh -f rehearse.zsh`
   Pass evidence (the MF86-336 rehearse.out form): `c1 rc=0` and c1.console "rehearsal gate: target 127.0.0.1:55322 is the test stack"; `c2 rc=0` "338_nearby_coa_reach_settings.sql applied"; `c3 rc=0` "logic_variables rows N = c1 M + 7; other rows unchanged (snap field 2 equal)"; `step-validate --staged rc=0; gate.mjs --ci --base <9 hex> rc=0`; `live-DB tests (testcontainers) rc=0 ... Test Files 1 passed (1) Tests 3 passed (3)`; `r-restore rc=0`; `REHEARSAL.pass written`. REHEARSAL.pass: target=127.0.0.1:55322/postgres, hooks_rc=0, origin_tip=<C1>, migration=338_nearby_coa_reach_settings.sql sha256=<MIG_SHA>, restore=PASS fingerprint_equal_c1=yes. Exit 2 = refused, nothing written. Exit 1 = REHEARSAL.fail; run `cd ~/Buildo-scratch/dbjobs/MF110-338/blocks && JOB_TARGET=teststack GO='OPERATOR-GO MF110-338' zsh -f r-restore.zsh` (r-release.zsh if before c2) and stop; a second try needs the operator to remove 338hk.
9. Write MF110-338/RUN.md in the MF86-336 form.
10. Record on task-142 (board record, dated note): blocks digest, REHEARSAL.pass sha256, timings.txt, the lens output path. Acceptance #4 (exact G-STOR plus a measured test write): the measured write is 7 logic_variables rows (5,397 bytes of description text) and one schema_migrations row, c3's count; see Q4. Then ask the operator (task-143).
What his typed GO covers on dev (task-143): `cd ~/Buildo-scratch/dbjobs/MF110-338/blocks`; `export JOB_TARGET=dev GO='OPERATOR-GO MF110-338'`; `zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh`. c1 refuses without a REHEARSAL.pass of the same blocks digest, a test-stack target, hooks_rc 0, origin_tip = the job tree's HEAD (= C1, common.zsh:76) and its table_version (rehearsal-gate.zsh:41-51); it checks D-83 (c1.zsh:22), the seven keys absent and 338 unapplied, takes ~/Buildo-scratch/dblock/HELD and copies logic_variables (the table copy RR-0735 accepted). It writes the 7 rows and the 338 ledger row on dev; no table or column changes. It does not cover production, J4, task-500's page read or any recompute; r-restore on dev only after a STOP that names it, by the operator.

#### 9. The Spec 126 item 12 note (orchestrator's own docs commit)
File docs/specs/02-web-admin/126_maxbld_surface_standard.md: insert after line 1209 (the last bullet of item 13), before the blank line 1210, these two lines (prior text kept, nothing else moves):
>
> Dated note 2026-12-03 (M-246, prior text kept, items 12 and 13 unchanged; MF-110 · McFrontend queue · task-487 (the settings half, BUILT, migration 338 at c67aebc19) and task-142 (the description correction and the rehearsal); operator, verbatim, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`: RR-0667 :3418 "ASK 3 Approved." and "DEFAULTS APPROVED"; RR-0685 :3533 "Q1 y", "Q5 - can we should all of them to a maximum of 10." and "teh two 2 unit detached should be classified as a detached house iwth a secondary suite."; RR-0686 :3539 "Q2. yes Q3 yes neighbors only", "Q4 approved Q5 approved"; RR-0690 :3559 "the permit's \"Second Suite (New)\" work type is the strongest signal"; RR-0691 :3564 "Yes - 2 unit - semi detached but not converted house should join the secondary suite neighbours."; RR-0734 :3804 "For the migration we are talking about the COa fields - if so yes - 2. ground this first."): migration 338 (`migrations/338_nearby_coa_reach_settings.sql`) seeds seven keys in "MaxBLD Report", not the five above: the four reaches above (bounds 50 to 3000 m); a fifth reach `nearby_coa_reach_m_renovation_expand` 400 for Option 7 (residential applications whose `scope_tags` holds addition, mixed project types included; RR-0656 item 3, RR-0685 Q1); `nearby_coa_since_date` stored as a number written YYYYMMDD, 0 = all years, in place of NULL (bounds 0 to 99991231; RR-0686 Q2); and `nearby_coa_cards_max` 10, bounds 1 to 10 (the strip shows up to 10 cards, the summary counts every decided application in reach; RR-0685 and RR-0686 Q5). The fifth key, its 400, the reach bounds and the cards setting rest on ASK 3 as put to him (PLAN-487-v1 Q2). For the neighbours only, the secondary-suite family is: `scope_tags` holds secondary-suite, or `structure_type` 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; the houseplex family is `structure_type` 3+ Unit - Detached, not tagged secondary-suite. "Refused" also reads Not Approved and Disapproved (`refus|disapprov|not\s+approv`, tested before the approved pattern; RR-0685 Q4, RR-0686 Q4). Reading "the reaches are a starting point" in RR-0654 is the orchestrator's (:3345), not his words.
Commit: subject `docs(126_maxbld_surface_standard): item 12 dated note: the seven neighbour settings of migration 338 and the neighbour families (task-142)`; trailer `Task: task-142` and the Co-Authored-By line; no card staged; no M-n token in the message (the note text's M-246 is in the spec file, not the message). Stop on any hook refusal and report its text.

#### 10. Not built here
- The family code: src/lib/report-projection/neighbours.ts secondary-suite family (tag OR 2 Unit - Detached today) gains 2 Unit - Semi-detached and the permit work type with its test: task-500 (its Rulings line names RR-0690 and RR-0691). Until then the description says more than the code (Q5).
- J4 (the MB-90 cost-rate refresh absorbed from 7.4, card planNote): not in this plan (Q3).
- The DB test, the generators, the 487 job folder: unchanged.

#### 11. Open questions (yes/no; recommendation; cite)
Q1. The Spec 126 item 12 note is the orchestrator's commit before the GO, and task-500's line "The Spec 126 item 12 note task-487 left owed" is struck when it lands? Yes (task-142 note 2026-12-03 "The Spec 126 item 12 note is the orchestrator own commit before the typed GO"; 487 F5 "lands before the operator's typed GO for Job 1").
Q2. BRANCH in j338.zsh is the lane branch wf2/mcdb142, not wf2/board? Yes (MF86-336 RUN.md:4 pinned on its lane branch; both hold C1 after the fold; c1.zsh:19 needs only ancestry).
Q3. J4 leaves task-142 for its own database card? Yes (RR-0477, 137_mcqueue.md:152: "Keep anything with a database step or its own operator question on its own card.").
Q4. Acceptance #4 is met by the measured 7-row write with no G-STOR record, since ST-3 scopes the sizing to "Every Layer 2 night, and every Layer 3 write night" (McSTORAGE-RULINGS.md:79)? Yes; MF86-336 recorded none (its RUN.md).
Q5. The GO may be asked while the description names the permit work type and the semi-detached rows that the family code (task-500) does not yet read? Yes (RR-0696 item 6 orders the description before the rehearsal; RUNBOOK (b) last paragraph).
Q6. Keep the approved sentence byte for byte though it cites RR-0691 and not RR-0690 (where the work type came in)? Yes (RR-0734 approved that sentence; a change goes back to him).

#### 12. Could not verify
- The pipeline step descriptor that lists the seed as a fingerprint input (the scripts/*.descriptor.json named by RUNBOOK's UNVERIFIED list, its line 165): the read was refused by the lane-guard hook, text: "BLOCKED by lane-guard B1: command text carries a forbidden name written whole (com...ios); PROTOCOL.md:41. Keep it in a file and run node /Users/brettpreston_macmini/Buildo-scratch/panel-tools/guard.mjs --file <path>." Not read another way. staleness-disposition.json:398 says nothing hashes the seed, and A3 changed the seed without a witness recapture.
- The predicted hashes and md5 (computed in memory from 7d3836d13 with the fragment replaced); the lane and the orchestrator recompute from C1.
- Whether 338 was ever applied on the test stack or dev (c1.zsh:28 checks at run time) or anywhere else.
- The lane's worktree and branch names until launch; whether the pre-commit related run alone gives the red (A3 precedent says it does).

#### 13. Folds from plan review round 1 (grounder Cedar-Rule-P8, docs/reports/reviews/task-142/GROUNDER-PLAN.md; each fold replaces the earlier text it names)
- F1 (plan-compliance-step-132#5; replaces the first bullet of section 12 and adds to section 5's list of what does not move): a description-only edit of the seed moves no stored row stamp. One step descriptor lists scripts/seeds/logic_variables.json as an input (its line 165); scripts/steps/_schema/staleness-disposition.json:398-400 marks that seed descriptive, nothing hashes it; the settings hash is built from setting values only (settingVals, scripts/lib/compute/maxbld/catalogue.js:75-84). Whether a gate pins the seed file's bytes is shown by the lane's own pre-commit whole-registry run at C1; if that run names a pin, the lane stops and reports it.
- F2 (integration#1; replaces the card-file sentence of section 4 C1 and the close sentence after J): C1 carries the card file only with a dated note and a status that is not finished (never BUILT, DONE or MERGED). The close at BUILT is a second commit, records only, that names the card alone (scripts/hooks/check-lane-close.mjs:29 refuses a path staged in the closing commit itself). The card is assigned to the lane by the launch tool before C1.
- F3 (integration#7; added to section 8 step 1): the branch wf2/mcdb142 and its worktree are kept after the fold until the dev run of task-143 is done, because c1.zsh:19 checks ancestry against that branch at the dev run.
- F4 (reality-check#1): the sentences Rehearse every DB job before the go and Then the real commit hooks run on the rehearsal captures are at docs/specs/00-architecture/08_agents.md:533 (item 7), not :495; every cite of :495 for them in this plan and in acceptance #1 and #2 reads :533.
- F5 (reality-check#2): the Idempotency lens row is at .cursor/MCBYLAWS-QUEUE.md:245, not :244; section 8 step 6 and acceptance #3 read :245.
- F6 (reality-check#3; replaces the figure sentence of section 8 step 10 and the head sentence of section 2): 5,397 bytes is the total of the seven descriptions after the change (5,284 today, plus 113). The line cites and hashes of section 2 were read at 7d3836d13 and re-read at board head 239ca590e, where they hold.
- F7 (reality-check#4; replaces the RR-0734 quotation in the C1 Operator-Ruling trailer of section 4, in the Spec 126 note text of section 9 and on the card; both plan lines are corrected in place): RR-0734 is quoted whole wherever it is called verbatim: For the migration we are talking about the COa fields - if so yes - 2. ground this first. Its item 2 (the table copy) was left open there and answered at RR-0735 (MD:3809).
- F8 (reality-check#5; replaces the RR-0690 wording of section 1 and of the section 9 note text): the words quoted under RR-0690 are the orchestrator's UNVERIFIED suggestion, which the operator approved with Approved and Decisions 1 to 10 yes; they are not his own words and are not labelled verbatim.
- F9 (reality-check#7; replaces the heading claim of section 3 and the card's What it brings wording): migration 338 is not recorded as applied anywhere the job runs; that is not proof it was never applied, and c1.zsh:28 (mig_338_unapplied must be 0) is the run-time guard that refuses the job if it was.
- F10 (plan-compliance-inc-7#1, plan-compliance-ms-7#1, plan-compliance-plan-protocol#1, plan-compliance-step-132#1, ruled CONFLICT; answered by the operator): acceptance #4 is met by the measured seven-row test write; the exact G-STOR figure is not produced for this job. RR-0743 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3851), operator, verbatim: "yes task 142" (asked: is the measured seven-row write enough for the storage-sizing line, or is the exact storage figure produced too). This card only; ST-3 stands for Layer 2 nights and Layer 3 write nights. Q4 of section 11 is answered yes by that ruling, not by the plan.

#### Appendix A. Full lines (old at 7d3836d13; new = old with the fragment replaced)

A.1 migrations/338_nearby_coa_reach_settings.sql:21 OLD
  ('nearby_coa_reach_m_secondary_suite', 400, NULL, 'MF-110 (task-487; Spec 126 item 12; the seven settings approved by RR-0667 ASK 3; the reaches are a starting point, RR-0654): how far, in whole metres from the subject lot centroid, the report looks for decided Committee of Adjustment applications of the secondary-suite family (scope_tags holds secondary-suite, or structure_type 2 Unit - Detached, a duplex; RR-0685 and RR-0686 Q3, for the neighbours only) for "Did the neighbours build bigger?" on Option 4. Starting value 400. Bounds 50 to 3000. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 338. Checked by neighbourSettings (src/lib/report-projection/neighbours.ts), the bounds check before the neighbours read of task-487 Phase B: a missing or bad value shows the neighbours as not yet available, never a default of its own.'),

A.1 NEW
  ('nearby_coa_reach_m_secondary_suite', 400, NULL, 'MF-110 (task-487; Spec 126 item 12; the seven settings approved by RR-0667 ASK 3; the reaches are a starting point, RR-0654): how far, in whole metres from the subject lot centroid, the report looks for decided Committee of Adjustment applications of the secondary-suite family (scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only) for "Did the neighbours build bigger?" on Option 4. Starting value 400. Bounds 50 to 3000. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 338. Checked by neighbourSettings (src/lib/report-projection/neighbours.ts), the bounds check before the neighbours read of task-487 Phase B: a missing or bad value shows the neighbours as not yet available, never a default of its own.'),

A.2 scripts/seeds/logic_variables.json:10556 OLD
    "description": "MF-110 (task-487; Spec 126 item 12; the seven settings approved by RR-0667 ASK 3; the reaches are a starting point, RR-0654): how far, in whole metres from the subject lot centroid, the report looks for decided Committee of Adjustment applications of the secondary-suite family (scope_tags holds secondary-suite, or structure_type 2 Unit - Detached, a duplex; RR-0685 and RR-0686 Q3, for the neighbours only) for \"Did the neighbours build bigger?\" on Option 4. Starting value 400. Bounds 50 to 3000. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 338. Checked by neighbourSettings (src/lib/report-projection/neighbours.ts), the bounds check before the neighbours read of task-487 Phase B: a missing or bad value shows the neighbours as not yet available, never a default of its own.",

A.2 NEW
    "description": "MF-110 (task-487; Spec 126 item 12; the seven settings approved by RR-0667 ASK 3; the reaches are a starting point, RR-0654): how far, in whole metres from the subject lot centroid, the report looks for decided Committee of Adjustment applications of the secondary-suite family (scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only) for \"Did the neighbours build bigger?\" on Option 4. Starting value 400. Bounds 50 to 3000. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 338. Checked by neighbourSettings (src/lib/report-projection/neighbours.ts), the bounds check before the neighbours read of task-487 Phase B: a missing or bad value shows the neighbours as not yet available, never a default of its own.",

A.3 docs/reference/logic-variables-registry.md:981 is regenerated by npm run logic-vars-docs; expected NEW = the old line with the same fragment replaced (never hand-edited).

Plan review round 1: 9 folded, 0 task, 4 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-142/GROUNDER-PLAN.md; triage docs/reports/reviews/task-142/TRIAGE-PLAN.md
plan-compliance-inc-7#1 HIGH ruling RR-0743
plan-compliance-ms-7#1 HIGH ruling RR-0743
plan-compliance-plan-protocol#1 HIGH ruling RR-0743
plan-compliance-step-132#1 HIGH ruling RR-0743
integration#1 MED folded The close at BUILT i
reality-check#1 MED folded every cite of :495 f
reality-check#3 MED folded 5,397 bytes is the t
reality-check#4 MED folded RR-0734 is quoted wh
reality-check#7 MED folded migration 338 is not

## Implementation Notes
DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): the reach-settings job of this card is the same work as task-487's migration 338 (draft-12 joined task-487 as that migration); read task-487 before planning this card.

DATED NOTE 2026-12-02 (board record by the orchestrator): NOT retired. RR-0696 item 5, operator, verbatim '5y': tasks 142 and 143 stay as the database cards for migration 338 (a database step sits on its own card, Spec 137 rule 9). Before the rehearsal: migration 338's secondary-suite description is corrected to RR-0691's family (RR-0696 item 6).

2026-12-03 order label R04 added (the job is migration 338 of task-487, the neighbours step); records pass, RR-0731, RR-0732. RR-0709 allows its test-stack rehearsal; the description correction of RR-0696 item 6 is not yet in the migration file.

2026-12-03 This card now carries the description correction and the rehearsal as one card (RR-0735, operator, verbatim: "Follow the McLane protocol"; RR-0733, verbatim: "Teh migrations should run now tonight"; RR-0696 item 6, verbatim: "6y", the description is corrected before the rehearsal; RR-0709 allows the test-stack rehearsal). The sentence the operator approved (RR-0734, verbatim: "For the migration we are talking about the COa fields - if so yes"): "(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only)". The old title words "only if count shown" are dropped: the count is shown (task-487 built the settings). Type set to build: the correction changes the migration file, the seed and the registry doc. The Files line and the plan are set at the plan stage. The Spec 126 item 12 note is the orchestrator own commit before the typed GO.

Dated note 2026-12-04 (M-246, prior text kept; RR-0743 · task-142 · Backlog; operator, verbatim: "yes task 142")

2026-12-04 taken on the board at lane launch (lane mcdb142, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb142, branch wf2/mcdb142), RR-0240

2026-12-04 lane mcdb142 session 1: red step (plan section 4 R): one case added to src/tests/migration-338-nearby-coa-reach.infra.test.ts pinning the RR-0734 sentence in the seed and the migration; the commit attempt with the test and card alone is the red evidence (lane folder red.out).

2026-12-04 lane mcdb142: red recorded (pre-commit related run refused: 1 failed, 7 passed; lane folder red.out). Green C1: the RR-0734 sentence replaces the old fragment once in migrations/338_nearby_coa_reach_settings.sql:21 and scripts/seeds/logic_variables.json:10556 (130 to 243 bytes each); registry regenerated by npm run logic-vars-docs (line 981), inventory seed hash 4d6656052409aaf6 to ab4ca512880a10a5 by report-fields.mjs --write; the three --check runs pass; migration blob be1e7943f to 9446b3dd5 as the plan predicted.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#7/J3
- ~/Buildo-scratch/lanes-20261117/dbjobs-review/REPORT.md#L7 sha256=c5dfcdbc403c
- ~/Buildo-scratch/lanes-20261117/dbjobs-review/REPORT.md#L9 sha256=655517b4533f
- ~/Buildo-scratch/queues-20261113/MB-MERGE-PLAN-20261117.md#L15 sha256=993e10db739c
- ~/Buildo-scratch/lanes-20261117/dbjobs-review/REPORT.md#L4 sha256=ae6357f3f602
- docs/reports/reviews/task-142/GROUNDER-PLAN.md
- docs/reports/reviews/task-142/TRIAGE-PLAN.md
- docs/reports/reviews/task-142/seat-integration-1.md
- docs/reports/reviews/task-142/seat-reality-check-1.md
- docs/reports/reviews/task-142/seat-regression-1.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-7 backlog/docs/increments/doc-10 - Increment-7-requirements.md
- compliance:ms-7 backlog/milestones/m-9 - increment-7-semi-detached-(renovation-only)-[7].md

## Documents
- backlog/docs/increments/doc-10 - Increment-7-requirements.md

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line — "yes task 142" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3851)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-9 Increment 7: semi-detached (renovation only) [7]

### Description

Increment 7: semi-detached (renovation only)

### Problems
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 7 is semi-detached (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Semi means renovation only in increment 7 (origin:.cursor/MCBYLAWS-QUEUE.md:866) "(semi = renovation only, increment 7)"
- What the customer sees: renovation cards on a semi half (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3425) "Semi-detached: renovation only (uses the renovation cards of increment 6"
- Semi scope ruling (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "for semi"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 7.26: S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t (~/Buildo-scratch/plan-gen/out/finalplan.json:21143) "S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- inc-plan/7 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/7/SITTING.md (the increment plan reviewed under the protocol)
- inc-semi BUILD-PLAN.md: ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md (semi build plan)
- optimize-7 DECISIONS-7.md: ~/Buildo-scratch/lanes-20261117/optimize-7/DECISIONS-7.md (increment 7 sitting)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- The increment 7 ON word comes before the single Layer 3 recapture (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:628) "the increment 7 ON word comes BEFORE the single Layer 3 recapture"
- J3 reach-settings migration is required (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:634) "J3 MB-94(d) reach-settings migration is required"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 2 (ONE-SITTING.md): J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:12) "J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w"
- Open question 22 (ONE-SITTING.md): Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:37) "Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Semi renovation: same path as group 6 from the owner footprint and storeys; the one-lot semi time is measured in 7.26 (~/Buildo-scratch/plan-gen/sequence.json (task 7.26)) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0080 2026-11-15: Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- RR-0081 2026-11-15: One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0182 2026-11-18: Increment 1·B builds A.6 (reports-left line, app search page) and C.12 (help link) as their own tasks; the search identifies two-or-more parcels, a mis-typed address, or a possible semi lot; the search portion and the semi question page are done now with the wiring (link) to the report; the semi calculation stays in Increment 7 (7.25). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- RR-0184 2026-11-18: The semi question page is designed like the other small pages (small-pages-v8 Daylight): a mock from the v8 template for operator approval, then built (SRCH.SEMI). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:801) "also need a semi question page similar to a min page"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)
- NIGHT: At most one Layer 2 night per increment; close only when green in the loop (MCINC-5, MCINC-6) (origin:docs/specs/00-architecture/08_agents.md:491)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)

### Documents
- Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md#L21) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#7
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L114-L114 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#7

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-10 - Increment-7-requirements.md lines 1-31 of 31
~~~
---
id: doc-10
title: Increment 7 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 7 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The semi question page (R+26) is built on mobile; the semi renovation cards, the wall-distance input, and the semi-half disclosure are not built.
counts: {"BUILT":1,"BUILT-NO-DATA":0,"NOT BUILT":4}

- F-SEMI Semi question page (S-093): one-question LIST binding, lot-form read, route param carry: ON ORIGIN (origin/wf1/mb-rulings)

## Scenario
Semi-detached: renovation only (uses the renovation cards of increment 6; the "Semi-detached houseplex" future block belongs to no increment)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| R+26 | Semi question page: is this house one half of a semi-detached pair | main | ruled after the brief | MF-84 | BUILT |
| R+27 | Renovation cards on a semi half, with costs, on the semi envelope | main | ruled after the brief | 7.25 | NOT BUILT |
| R+28 | Wall-distance input, override control and assumption line (semi) | main | ruled after the brief | MF-89 7.25 | NOT BUILT |
| R+29 | Semi-half disclosure: sixplex possible under the by-law but not practical (no card, no cost) | details | ruled after the brief | 8.15a MF-90 | NOT BUILT |
| R+30 | Semi houseplex and garden-suite add-on on a semi | main | ruled after the brief |  | NOT BUILT |

## Scenarios (matrix-verified.json)
- Semi-detached renovation only (the renovation cards on a semi-detached lot): cards renovation_* with renovation class semi_detached_house; rows per category 0_lot=51 1_maxbuild=4 2_cost=1 3_images_side_above=15 4_coa_project=1 5_facts_header_image=16 6_details=2 7_search=46 suite_extra=0
~~~
(read the rest at backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line (names task-142, RR-0743) — "yes task 142" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3851)

## Prior reviews and lane reports
### task-142 (this task)
- docs/reports/reviews/task-142/FINDINGS-PLAN.md
- docs/reports/reviews/task-142/FOLD-CHECK.md
- docs/reports/reviews/task-142/GROUNDER-PLAN.md
- docs/reports/reviews/task-142/TRIAGE-PLAN.md
- docs/reports/reviews/task-142/seat-integration-1.md
- docs/reports/reviews/task-142/seat-reality-check-1.md
- docs/reports/reviews/task-142/seat-regression-1.md
### task-141 (dependency)
- (none)

## Dependencies
- task-141 7.1 W1 session order: J3, J4, J5 first, then J1 after inc 7 build · status: WAITS
  final summary: (none yet)
