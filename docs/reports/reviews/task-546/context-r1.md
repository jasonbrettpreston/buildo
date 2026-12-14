# Review context for task-546 (no plan id) written 2026-12-11 by backlog-brief.mjs (round 1)

## Task
task-546 TOOLS.BUDGET - the commit hook documents-only and registry time limits are both re-pinned to measured numbers (RR-1105, RR-1106)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS

## Description
Why:
- Today lane mctools540 (task-540) measured the hook on a quiet machine. Docs-only: 26.13 s and 25.81 s on its change, 26.00 s on the unchanged head, against the 25.3 s limit.
- Registry: 38.21 s, 36.49 s and 38.44 s on the same runs, against 37.5 s. A fourth quiet run of 26.41 s docs-only and 37.59 s registry is in NEXT.md ("Quiet-host measure 11:34", load 2.28).
- Evidence files: ~/Buildo-scratch/lanes-20261211/mctools540/measure-quiet-1.out, measure-quiet-2.out, measure-control-HEADlist.out and NEXT.md.
- The committed evidence (docs/reports/generated/precommit-budget.json) reads docs-only 22.84 s and registry 33.33 s. The host is slower today. The cause is NOT VERIFIED.
- RR-1105 (MORNING-DECISIONS.md:6002-6005). Operator, verbatim: "1." Ruled: "the commit hook's documents-only time limit (25.3 s) takes the same rule as the registry limit: the median of seven warm measures plus 10%, on its own small settings card with a migration, rehearsed on the test stack, then run on dev on his typed GO. The exact number is a measured one, brought to him (the number itself is not ruled). Whether task-540 waits or takes another route was asked and not answered: it waits (no other route is ruled)."
- RR-1106 as quoted above.
- The rule comes from RR-1073 (:5739-5742, "1 yes") and RR-1074 (:5744-5747, "1 yes 2 yes"). RR-1074 item 1 says a re-measure "may lower the number but not raise it without asking him again". Both limits go up, so both numbers are brought to him first.

What today:
- Seed scripts/seeds/logic_variables.json:
  - Docs-only key tooling_precommit_budget_docs_only_s, :9777-9786: default :9778, min :9780, max :9781, description :9782, all 25.3. The description has no re-pin history ("23.0 s x 1.10").
  - Registry key tooling_precommit_budget_registry_s, :9787-9796: default :9788, min :9790, max :9791, description :9792, all 37.5. The description holds the history 27.5, 33.2, 37.5.
- Both limits are read from the seed file only (scripts/analysis/gates/variables.cjs:22,24,30; scripts/analysis/precommit-budget.mjs:105-115 and :127). The database rows are never read by a gate.

What the change is:
1. Seven warm quiet measures on a clean board-head tree, as in section 5 of my first draft. Each run gives both docs_only_s and registry_s, so one set of seven runs serves both keys. M_docs = median of the seven docs_only_s x 1.10, rounded up to 0.1 s. M_reg = median of the seven registry_s x 1.10, rounded up to 0.1 s. Both numbers are brought to the operator before anything is written.
2. Seed, both keys: default = min = max (:9778, :9780, :9781 and :9788, :9790, :9791) set to M_docs and M_reg. Descriptions (:9782 and :9792):
   - The registry description keeps its history and gains one sentence for this re-pin, the same form task-539 used. Task-539 cut 334's longer history to one sentence per re-pin and kept the same dated text in the seed, the migration and the 124a note.
   - The docs-only description gains the same kind of history, as the first re-pin of that key: 23.0 s x 1.10 on 2026-10-18, then re-pinned from 25.3 to M_docs on D (migration 345). Both name the seven measures, the runs set aside with reasons, the method, RR-1105, RR-1106, RR-1073, RR-1074 and migration 345.
3. One migration, migrations/345_precommit_budget_remeasured.sql, with two UPDATEs in the form of 344, one per key. Each sets the value and a description byte-identical to the seed. The DOWN is comment-only and restores 25.3 and 37.5 with their current descriptions.
4. 124a note appended to the end of docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:517, in the form of task-539's note. It quotes RR-1105 and RR-1106 with their questions and verbatim answers, the seven measures for each key, the method, and the headroom. It says that both numbers were brought to him. R-EC at :840 stays unchanged.
5. Regenerate the generated outputs by their writers (see Files).
6. Re-pin the tests that pin either number (listed below).

Database:
- The migration is written, not applied. The job is rehearsed on the test stack, then run on dev once, on the operator's typed GO (one GO for both rows). Steps are in section 5 below.
- Task-539's registry row on dev is already 37.5 after the dev run (commit bd0c63bc9 set INC1B-MIG334 and TOOLS539-MIG344 DONE). The job's c1 must record that.

Not in scope: the hook text and stage list (task-540), scripts/analysis/precommit-budget.mjs, the evidence json, the 20 reports that print an old row 52, any limit other than these two.

Files: scripts/seeds/logic_variables.json, migrations/345_precommit_budget_remeasured.sql, src/tests/migration-345-precommit-budget.infra.test.ts, src/tests/migration-344-precommit-budget.infra.test.ts, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Tests that pin the numbers (grep of 37.5 and 37500 over src, scripts/analysis, scripts/hooks, .husky, docs/specs/00-architecture and the 124 spec; hits like 59.6 or 37.5 in other contexts excluded):
- src/tests/hooks-composition.infra.test.ts:409: local `budgets = { docs_only_s: 25.3, registry_s: 37.5 }`. Re-pin both, or read the seed.
- src/tests/hooks-composition.infra.test.ts:432: evidence with `docs_only_s: 26` must be refused. With M_docs above 26 this goes red. Re-pin the 26 to a value above M_docs. There is no equivalent over-limit pin for registry_s there. Line 433 uses an unpinned error and is unaffected.
- src/tests/migration-344-precommit-budget.infra.test.ts:
  - :35 compares migration 344's UP value to the seed default and to 37.5. The seed default changes, so this goes red. Rework 344's test so it checks 344's own file as history (its value 37.5 and its own description) and no longer compares it to the live seed.
  - :43-44 pins the seed registry key at 37.5 (default, min, max). Move this to the new 345 test with M_reg, or change it to read the seed.
  - :46-47 pins the seed docs-only key at 25.3. Same move.
  - :53 RED check (replaces 37.5 with 33.2 in 344): fine once :35 is reworked. Lines :39, :69 and :75-76 (the DOWN restores 33.2) concern the 344 file itself and stay.
  - The header comment :5-6 states that the docs-only budget stays 25.3. Update the comment.
- docs/reference/logic-variables-registry.md has a row per key (:1157 docs-only, the registry row beside it). Both regenerate.
- src/tests/control-panel.logic.test.ts:855 lists key names only. No pin.
- The scripts/analysis/precommit-budget.mjs:189 fixture (docs_only_s: 25.3, registry_s: 27.5) is not live and stays.
- Other hits: only 124a prose at several lines (history) and migration files 267 and 334, which are history and stay.

The step reports on the Files line are the ones task-539 listed (29 paths, copied from its card); the planner confirms the set.

Database job and order with task-540 (drafter):
Job (draft name TOOLS<card>-345; the form is TOOLS539-344, from ~/Buildo-scratch/dbjobs/TOOLS539-344/RUN.md):
- c1 (no write): checks the tree and the 345 blob, the host, the target (D-83 on dev), and that 092, 267, 316 and 344 are applied. 344 must be applied on dev, since task-539's dev run is DONE. Checks 345 is not applied. Counts the rows of both budget keys (one each). Copies the before-image of BOTH rows (key, value, description). Runs snap.sql, which hashes key, value and description of both budget rows plus the ledger row of 345 (filename and checksum), never updated_at (migrations/100_updated_at_triggers.sql:40). Takes SUITE.lock and the dblock.
- c2 (write): `migrate.js --only=345 --dry-run`, checked by the run list (exactly [345]), then the real run from the pinned tree. It writes run/c2.done only after exit 0.
- c3 (no write): refuses without run/c2.done. Runs `seedcheck.cjs tooling_precommit_budget_docs_only_s tooling_precommit_budget_registry_s`; both rows must equal the seed in value and description. The ledger checksum equals the pinned blob.
- c4: releases the lock.
- r-restore: restores BOTH rows' value and description from c1's before-image, deletes only 345's ledger row, then requires the fingerprint to equal c1's. It refuses if a row holds a value other than M, the old pin or c1's (task-539's rule, widened to both rows).
- Rehearsal on the test stack: c1 to c3, the real hooks in a hooks tree, then r-restore; REHEARSAL.pass only on fingerprint equality. Since 344 is applied on the test stack as well, one migration is exercised.
- The shared _common blocks may now fit one migration (NOT VERIFIED, I did not diff them). Task-539 needed lane-written two-migration copies only because 334 and 344 both ran.
- The dev commands are typed by the operator in his own terminal, as in TOOLS539-344: `export JOB_TARGET=dev GO='OPERATOR-GO <JOB>'; zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh`.

Order with task-540: unchanged by the second key.
- Task-540 reads both limits from its own tree's seed (variables.cjs:22,24,30; precommit-budget.mjs:105-115, :127). Merging the fold unblocks it. The dev run is not needed, and the second key changes nothing there.
- It must commit or set aside its staged hooks-composition.infra.test.ts before the merge, since the fold now changes :409 and :432. Its own staged hunks are at :108 and :696+, which do not overlap.
- It then re-measures quiet. Its loaded runs (27.45, 29.26, 27.42, 28.92 docs-only; 39.5 to 43.2 registry) would exceed limits near 28.6 and 40.9 if the host is loaded, so the quiet rule stands.
- Same-day order: this card lands first on the current hook text.
- The coordinator claims migration 345 in the id ledger; task-543 takes 346.

The numbers M_docs and M_reg: the orchestrator takes the seven warm quiet measures and brings both numbers to the operator before anything is written (RR-1106, RR-1074); they are then sent to the planner. Migration number 345 is claimed in the id ledger for this card.

Text: drafter Sonnet-Draft-Budget2 (read-only), ~/Buildo-scratch/lanes-20261211/cards/DRAFT-BUDGET2-handback.txt and DRAFT-BUDGET2-amend-handback.txt; its text, not a ruling. The plan is made and reviewed before any lane.

## Acceptance criteria
- #1 The seed key tooling_precommit_budget_docs_only_s holds default = min = max = M_docs and tooling_precommit_budget_registry_s holds default = min = max = M_reg, the two numbers the operator saw before anything was written (RR-<n>). Each description names the seven warm measures, the runs set aside with reasons, the method (median x 1.10, rounded up to 0.1 s), RR-1105, RR-1106, RR-1073, RR-1074, RR-<n> and migration 345. The registry description keeps its 27.5 to 33.2 to 37.5 history. The one-line check prints SAME for seed, migration 345, the 345 test and 124a:517.
- #2 Migration 345 holds exactly two UPDATEs, docs-only then registry, each setting the seed value and a description byte-identical to the seed. The DOWN is comment-only and restores 25.3 with the migration 267 description and 37.5 with migration 344's description. The new infra test locks all of this, with RED plants for: a wrong value per key, a drifted description per key, a missing key, a third key, an INSERT, an uncommented DOWN line, a missing DOWN marker, and a DOWN that does not restore 25.3 or 37.5. It was red by a refused commit that staged the test alone, then green.
- #3 The 124a note is appended at the end of line 517 in the full dated form. It quotes RR-1105, RR-1106 and RR-<n> with their questions and verbatim answers, gives the measures for both keys, the method and the headroom over 22.84 s and 33.33 s, and supersedes the "docs-only budget stays 25.3 s" sentence and the 37.5 s pin. The date is the same in the seed, the migration and the note (locked by the 345 test). No 124a line moves, and R-EC at :840 is unchanged.
- #4 The migration-344 test is reworked in the same commit as the seed, to check 344's own text as history: value 37.5, its own description by sha256, and a comment-only DOWN to 33.2. It no longer reads the seed, its seed pins move to the 345 test, and its header comment is updated. It was proven red against the new seed before the rework (red-1b.out: :35, :36, :44, :47), then green. src/tests/hooks-composition.infra.test.ts is not changed by this card. It stays green, and its re-pin goes to task-540 in the fold message.
- #5 The generated outputs are regenerated by their generators, and their --checks pass in the hook. In the 29 reports exactly rows 1 (326 to 327) and 52 move, with no database read. Row 52 then reads "docs-only 22.84 s <= M_docs s; registry-input 33.33 s <= M_reg s; measured 2026-12-10T23:29:28.131Z ..., hook sha matches". Row 53 stays "222 take effect at cutover, 30 not read". Any other moved line stops the lane.
- #6 #52 (precommit-budget.mjs --check) is green on the unchanged hook: committed docs_only_s 22.84 <= M_docs and registry_s 33.33 <= M_reg. No path on task-540's Files line is changed.
- #7 Job TOOLS546-345 (shared c1, common, rehearse, c4, r-release, r-restore, tsenv and seedcheck; lane-written c2 and c3 with run/c2.done) is rehearsed on the test stack with the real hooks before the output review. REHEARSAL.pass exists and names migration 345's sha256. The restore equals c1's own fingerprint on key, value, description and ledger for both rows. RUN.md states that the test stack does not hold 344.
- #8 On his typed GO in his own terminal (one GO), dev applies migration 345. c1 records 344 applied and the dev rows at 37.5 and 25.3. c3 shows both dev rows equal to the seed (seedcheck 2/2) and the 345 ledger checksum equal to the pinned blob.

## Implementation Plan
#### PLAN-546-v1: TOOLS.BUDGET. The commit hook's documents-only and registry time limits are both re-pinned to measured numbers (RR-1105, RR-1106). Board HEAD cf88ee8188c24b09689a10e89d14094c9a4ce83f.

Type fix. Lane mctools546, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools546/. Every cite was re-read at cf88ee818. The precedent is task-539 (plan PLAN-539-v3, commits a6c1b482a and 58715c9e3, job TOOLS539-344). Its plan review findings are folded in from the start (section 10). The two numbers are written M_docs and M_reg everywhere in this plan. D is the lane's commit 1 date. RR-<n> is the operator's answer on the two numbers. MD is the date of the measures.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

#### RR-1073 (2026-12-10) (:5739-5742)
Asked (my message before): "Decision for you: how should the lane get past the 33.2-second limit? 1. Raise the limit on its own small card. This is the plan's recommendation. It is a settings change plus a database migration, so it is rehearsed on the test stack first and then needs your typed GO on dev. The new number would be a measured one that I bring you. 2. Another route you name."
Operator, verbatim: "1 yes"
Ruled: yes to option 1: the commit hook time limit (33.2 s, registry) is raised on its own small card: a settings change plus a database migration, rehearsed on the test stack first, then run on dev on his typed GO. The new number is a measured one, brought to him. (The number itself is not ruled.)

#### RR-1074 (2026-12-10) (:5744-5747)
Asked (my messages before, repeated in the last): "1. May the commit hook's time limit go from 33.2 to 37.5 seconds? (37.5 is the middle of the seven warm measurements (34.07) plus 10%. The docs-only limit stays at 25.3. A quiet-machine re-measure could later lower the number but never raise it without asking you again.) 2. May the same database job also put the waiting 33.2 change (migration 334) on dev? (The reason: if it is left waiting, a later run of it would set the limit back to 33.2. The job is still rehearsed on the test stack first and still needs your typed GO on dev.)"
Operator, verbatim: "1 yes 2 yes"
Ruled: 1 yes: the commit hook's registry time limit goes from 33.2 s to 37.5 s (the median of the seven warm measures, 34.07 s, plus 10%, rounded up to 0.1 s); the docs-only limit stays 25.3 s; a quiet-machine re-measure may lower the number but not raise it without asking him again. 2 yes: the same database job (task-539) also applies the waiting migration 334 on dev; the job is rehearsed on the test stack first and runs on dev on his typed GO.

#### RR-1105 (2026-12-11) (:6002-6005)
Asked (my message before): "Your options 1. Give the documents-only limit the same rule as the other: middle measure plus 10%. That comes to about 28.6 s; I would bring you the exact number from seven measures. Like yesterday, it is a small settings card with a migration, rehearsed on the test stack, then your typed GO on dev. This is my recommendation. 2. Restart the Mac and re-measure once. ... 3. Something else you name."
Operator, verbatim: "1."
Ruled: option 1: the commit hook's documents-only time limit (25.3 s) takes the same rule as the registry limit: the median of seven warm measures plus 10%, on its own small settings card with a migration, rehearsed on the test stack, then run on dev on his typed GO. The exact number is a measured one, brought to him (the number itself is not ruled). Whether task-540 waits or takes another route was asked and not answered: it waits (no other route is ruled).

#### RR-1106 (2026-12-11) (:6007-6010)
Asked (my message before): "The registry limit you set yesterday (37.5 s) was over in three of four quiet measures today ... Should this card re-pin both limits by the same rule? 1. Yes, both on one card. One migration and one typed GO. ... 2. No, documents-only only, as you ruled. Either way I bring you the measured numbers before anything is written, as RR-1074 requires for a raise."
Operator, verbatim: "1"
Ruled: yes, both on one card: the documents-only limit and the registry limit are re-pinned by the same rule (median of seven warm measures plus 10%), one migration, one typed GO. The measured numbers are brought to him before anything is written.

Also in force:
- RR-0477 (MORNING-DECISIONS.md:2496): a database step goes on its own card.
- Spec 137 Rule 9 (docs/specs/00-architecture/137_mcqueue.md:122): every database job is rehearsed on the local test stack first, with the real commit hooks, then runs under the operator's go.
- Spec 137 :212, dated note 2026-12-10 (RR-1060): `--review-diff` refuses a range that adds a migration when no test-stack REHEARSAL.pass names that migration's sha256. So the rehearsal comes before the output review.
- Spec 137 :209: review parts of about 80,000 characters each, two parts at most. Queue rows are written by the orchestrator on the board (RR-0690 decision 4).
- The seed text (scripts/seeds/logic_variables.json:9782, :9792): "a change is a reviewed seed + migration commit".

#### 1. The numbers M_docs and M_reg (gate G0: nothing is written until the operator has seen both)

#### 1.1 How the check reads the pin
- Fast invariant #52 reads the seed file only. Its path: scripts/analysis/step-validate.mjs:2570, then checkPrecommitBudget, readBudgets (scripts/analysis/precommit-budget.mjs:105, :127), then gateVariable.
- gateVariable reads the seed file of the checkout it runs in, once, and caches it (scripts/analysis/gates/variables.cjs:22, :24, :30).
- No gate reads the database rows. They matter only for seed-to-database parity (dbjobs/_common/seedcheck.cjs).
- The values today: seed docs-only 25.3 (:9778, :9780, :9781) and registry 37.5 (:9788, :9790, :9791). Dev has both rows at those values after the TOOLS539-344 dev run (~/Buildo-scratch/dbjobs/TOOLS539-344/dev/job.log 19:11:56: "registry_value = 37.5", "seedcheck: 1/1", docs-only row equal to c1's).
- Committed evidence (docs/reports/generated/precommit-budget.json:3, :160, :161): measured 2026-12-10T23:29:28.131Z, docs_only_s 22.84, registry_s 33.33. `precommit-budget.mjs --check` at cf88ee818 prints "docs-only 22.84 s <= 25.3 s; registry-input 33.33 s <= 37.5 s ... hook sha matches".

#### 1.2 Who measures, and how (the orchestrator, before launch)
1. Use a throw-away tree: `git worktree add --detach ~/Buildo-wt-measure546 <board head>`, with node_modules linked as backlog-lane links them. The index is empty there, which --measure requires (precommit-budget.mjs:151).
2. Make one warm-up run first and set it aside as cold (the 539 cold run was 54.92 s with no TypeScript build info). Never count the first run in a tree.
3. Then make seven counted runs of `node scripts/analysis/precommit-budget.mjs --measure`, one at a time, each saved as measure546-<k>.out with `uptime` before and after.
4. A run counts only if the load at its start is below 1.5 and no station, suite, bisect or Chrome process is running (task-540's quiet standard, mctools540 NEXT.md "Background retry (load<1.5, no bisect/station)").
5. A run that breaks the rule is set aside and its reason written down, as task-539 did. Measure until seven runs count.
6. Each run ends with exit 1 while the pins are still 25.3 and 37.5. That is expected. The figures are read from its line "[precommit-budget] docs-only X s; registry-input Y s".
7. Each run overwrites the evidence json in the throw-away tree only. Earlier runs on that tree did not stop the later ones (mctools540 measure-quiet-2.out completed after measure-quiet-1.out turned red).
8. All runs are on the board hook (the timed stage list at the board head). Task-540's change is in the untimed tail (mctools540 NEXT.md: "Timed stage list identical to HEAD's evidence").

#### 1.3 The method (integer arithmetic, no floating-point rounding)
- For each key separately: sort its seven figures and take the median, the fourth value. Write it in hundredths of a second, h.
- M = ceil(h x 110 / 1000) / 10 s. Example: 26.00 s gives h = 2600, then 286000 / 1000 = 286, so M = 28.6. Floating point would give 28.600000000000005, and rounding up would wrongly give 28.7.
- One set of seven runs gives both keys (RR-1106).

#### 1.4 Stop rules before anything is brought to him
- If M_docs < 22.84 or M_reg < 33.33, stop. That pin would turn #52 red at every commit on the board's committed evidence. This is a new question for him.
- If either M is not above its current pin (25.3, 37.5), that key is not raised. Bring it to him, and the plan returns for a v2 with a different number of UPDATEs.

#### 1.5 Bringing the numbers to him, and where the lane takes them from
- The orchestrator sends him one message. It holds the seven docs-only figures and the seven registry figures, the runs set aside with their reasons, the two medians, M_docs and M_reg, and the headroom over the committed 22.84 s and 33.33 s.
- His answer is recorded as RR-<n> in MORNING-DECISIONS.md.
- If he names a number other than the method's, the method sentences in section 2 would be false. The plan then returns to the planner.
- The orchestrator records the outcome in two places:
  - ~/Buildo-scratch/lanes-20261211/mctools546/MEASURES.md: the .out paths, the figures, the set-aside runs, the medians, M_docs and M_reg, the load range, the measured head sha, and RR-<n> with its line and verbatim answer.
  - A dated note on this card, through the backlog CLI, with the same figures.
- The lane takes every figure from that card note and nowhere else. Launch is refused until the note and RR-<n> exist.

#### 1.6 Where the lane writes M_docs and M_reg, and the one-line check
- Seed: docs-only :9778, :9780, :9781 = M_docs; registry :9788, :9790, :9791 = M_reg; and the descriptions :9782 and :9792 (section 2.1).
- Migration 345: the two `SET variable_value =` lines, plus the header and the descriptions.
- The 124a note at the end of :517.
- The new test: two literal constants, `const M_DOCS = <M_docs>;` and `const M_REG = <M_reg>;`.
- The commit 1 subject.
- The check, run from the lane tree root after commit 1 is built and before it is staged. It must print SAME:
```
D=<M_docs> R=<M_reg> node -e 'const fs=require("fs"),s=require("./scripts/seeds/logic_variables.json"),d=s.tooling_precommit_budget_docs_only_s,r=s.tooling_precommit_budget_registry_s,D=+process.env.D,R=+process.env.R,up=fs.readFileSync("migrations/345_precommit_budget_remeasured.sql","utf8").split(/^-- DOWN/m)[0],t=fs.readFileSync("src/tests/migration-345-precommit-budget.infra.test.ts","utf8"),n=fs.readFileSync("docs/specs/01-pipeline/124a_step_standard_policy_appendix.md","utf8").split("\n")[516],bad=[[d.default,d.min,d.max].every(v=>v===D)||"seed docs",[r.default,r.min,r.max].every(v=>v===R)||"seed reg",up.split("SET variable_value = "+process.env.D+",").length===2||"mig docs",up.split("SET variable_value = "+process.env.R+",").length===2||"mig reg",t.includes("const M_DOCS = "+process.env.D+";")||"test docs",t.includes("const M_REG = "+process.env.R+";")||"test reg",n.includes("from 25.3 s to "+process.env.D+" s")||"124a docs",n.includes("from 37.5 s to "+process.env.R+" s")||"124a reg"].filter(x=>x!==true);console.log(bad.length?"MISMATCH "+bad.join(", "):"SAME in seed, migration 345, test and 124a:517")'
```
- Its output is saved as numbers-check.out in the lane folder.

#### 2. What changes (the Description's Files line is the list)

#### 2.1 Commit 1

**Seed, docs-only key (:9777-9786).** default, min and max become M_docs. The description becomes, exactly:
"McDonald's Airtight V3 EXT-1 part c (operator y 2026-10-18; Spec 124 R-EC, R-DJ (2)): the time budget (seconds) for the file-only stages of .husky/pre-commit on a docs-only commit, measured per stage on the Mac mini (23.0 s x 1.10 on 2026-10-18). Re-pinned from 25.3 to M_docs on D (migration 345): the median of seven warm measures by precommit-budget.mjs --measure on MD (<SET>), <MED_docs> s, x 1.10, rounded up to 0.1 s; operator, RR-1105 \"1.\" and RR-1106 \"1\" (MORNING-DECISIONS.md:6004, :6009), the rule of RR-1073 and RR-1074 (:5741, :5746), the number brought to him first (RR-<n>); a quiet re-measure may lower it, never raise it without asking him. Fast invariant #52 compares docs/reports/generated/precommit-budget.json against it. Pinned min = max = M_docs (R-CV form): read file-only by scripts/analysis/gates/variables.mjs gateVariable(), never tunable from admin; a change is a reviewed seed + migration commit. CONSUMED by scripts/analysis/precommit-budget.mjs."

<SET> is "seven runs on the board hook at <sha9>; <each set-aside run: value s and its reason>, set aside". It is the same text in both keys.

**Seed, registry key (:9787-9796).** default, min and max become M_reg. The description is today's text, with two changes:
- After the 344 sentence ("...never raise it without asking him."), one sentence is added: " Re-pinned from 37.5 to M_reg on D (migration 345): the median of seven warm measures by precommit-budget.mjs --measure on MD (<SET>), <MED_reg> s, x 1.10, rounded up to 0.1 s; operator, RR-1105 \"1.\" and RR-1106 \"1\" (MORNING-DECISIONS.md:6004, :6009), the number brought to him first (RR-<n>); a quiet re-measure may lower it, never raise it without asking him."
- "Pinned min = max = 37.5" becomes "Pinned min = max = M_reg".

The 27.5, 33.2 and 37.5 history stays, one sentence per re-pin (the task-539 form, reality-check#4).

**Migration 345.** The file is migrations/345_precommit_budget_remeasured.sql. The id is claimed in ~/Buildo-scratch/ids/mig-345/OWNER ("owner: task-546 ..., RR-1105, RR-1106"). It takes the 344 form:
- Line 1: "-- 345: tooling_precommit_budget_docs_only_s re-pinned from 25.3 to M_docs seconds and tooling_precommit_budget_registry_s from 37.5 to M_reg seconds (claimed ids/mig-345; task-546, lane mctools546)."
- History, one sentence per key and date.
- The measures (both lists of seven, the set-aside runs with their reasons, the medians and the arithmetic).
- RR-1105 "1.", RR-1106 "1" and RR-<n>, each with its line.
- "Written, not applied; rehearsed on the test stack first (MCINC-7); applied on dev by DB job TOOLS546-345 on the operator's typed GO (RR-1106: one migration, one typed GO)."
- The two SPEC LINK lines of 344.
- `-- UP`: two UPDATEs, docs-only first and registry second, each in exactly the 344 form: `UPDATE logic_variables\n   SET variable_value = <M>,\n       description = '<seed description, quotes doubled>'\n WHERE variable_key = '<key>';`
- `-- DOWN — manual rollback only, intentionally not transactional (matches migrations 159, 283, 294, 296, 316, 334 and 344).` It is followed by two commented UPDATEs:
  - docs-only: `variable_value = 25.3` with the migration 267 description. It is byte-equal to today's seed :9782 (migrations/267_gate_tooling_variables.sql:39).
  - registry: `variable_value = 37.5` with migration 344's UP description.

**New test, src/tests/migration-345-precommit-budget.infra.test.ts.** It reads text only, with no database. It takes the form of migration-344-precommit-budget.infra.test.ts, with its SPEC LINK header, and the constants M_DOCS and M_REG. It checks:
- (a) Each seed key is default = min = max = its M, type number, admin.hidden internal.
- (b) The two descriptions name "migration 345", RR-1105, RR-1106, RR-1073, RR-1074 and RR-<n>. The docs-only description holds "Re-pinned from 25.3 to <M_DOCS> on". The registry description holds "Re-pinned from 37.5 to <M_REG> on" and still holds "Re-pinned from 27.5 to 33.2 on 2026-11-20 (migration 334)" and "Re-pinned from 33.2 to 37.5 on 2026-12-10 (migration 344)".
- (c) The UP has exactly two UPDATEs, with keys exactly [docs-only, registry] in that order. Each value equals the seed default. Each description is byte-identical to the seed, quotes doubled. There is no INSERT, ALTER, DELETE or DROP.
- (d) A DOWN marker exists. Every DOWN line is a comment. The DOWN restores 25.3 with the 267 description and 37.5 with 344's UP description.
- (e) 124a:517 holds "Dated note <D>" with the D taken from the seed sentence, "from 25.3 s to <M_DOCS> s" and "from 37.5 s to <M_REG> s". This is AC3's date check.
- (f) RED plants, each on an in-memory copy and never a file edit:
  - a wrong docs-only value; a wrong registry value;
  - a drifted docs-only description; a drifted registry description;
  - a missing key (the second UPDATE removed); a third key;
  - an INSERT; an uncommented DOWN line; no DOWN marker;
  - a DOWN that does not restore 25.3; a DOWN that does not restore 37.5.

  The last two plants are task-539's output review folds (out-code-review-p2#1 and p2#2), built in from the start.

**Reworked test, src/tests/migration-344-precommit-budget.infra.test.ts.** These lines turn red when the seed moves:
- :35, `Number(m[1]) !== s0.default` (s0 is the seed, :33);
- :36, the description is compared with the seed;
- :44, the seed registry is pinned at 37.5;
- :47, the seed docs-only is pinned at 25.3.

The rework: 344 is checked as history and stops reading the seed.
- :35 compares with 37.5 only. Its message and the :53 expectation say "is not 37.5".
- :36 compares the sha256 of the escaped description with a constant: the sha256 of 344's committed description string (m[2] at cf88ee818). The :56 expectation is updated to match.
- The two `it` blocks at :43-48 leave this file. Their pins move to the 345 test with the M values.
- The header comment :4-8 says that since migration 345 (task-546) the live seed pins are locked by the 345 test, and this file locks 344's own text.
- The SEED import goes if it is unused. DOCS_ONLY (:16) stays, because the plant at :59 uses it.
- The lines :37-39, :69 and :72-76 (the DOWN to 33.2) are 344's own and stay.
- Lines are edited in place where possible (task-539's grounder cites :20, :31, :35, :37, :38, :59).

**124a dated note.** It is appended on the same line, at the end of 124a:517 (section 4). No 124a line moves. R-EC at :840 (moved block §B24, hash-locked) is not touched.

**Generated outputs, with their writers. Both --checks run in the hook (.husky/pre-commit-checks.sh:22, :28).**
- docs/reference/logic-variables-registry.md, rows :1157 and :1158: `node scripts/generate-logic-vars-docs.mjs`.
- docs/reference/maxbld-report-field-inventory.json and .md: the seed sha256 line moves (aa21a0796f74121a today): `node scripts/analysis/report-fields.mjs --write`.
- No other tracked file embeds the seed sha (grep at cf88ee818).

**The task file**: always allowed.

#### 2.2 Commit 2 (generated; precedents 58715c9e3, 282a58d58)
- The 29 reports that print `migrations count=326` are the 29 on the Files line, confirmed by grep. A 30th hit, docs/reports/lanes/2026-12-10/mctools539/in-out-code-review-p1.txt, is a review input and is not regenerated.
- Each report is regenerated alone with `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write`. The slug is the Scope column of the report's row 1. No --all, no `-r dotenv/config`, no database.
- Each output is saved. It must show that the data-validator did not connect or refused to connect.
- Expected: exactly two lines move per report (numstat 2/2, 58/58 in all):
  - Row 1: "... <= migrations count=326" becomes "... <= migrations count=327". migrations/ holds 326 .sql files today, and fastMigrationCount (step-validate.mjs:1709) counts them.
  - Row 52: today it holds stale text from 58715c9e3 ("docs-only 22.84 s <= 25.3 s; registry-input 33.19 s <= 37.5 s; measured 2026-11-20T19:37:21.468Z ..."). It becomes the live line (precommit-budget.mjs:130): "| 52 | (registry) | PASS | PRECOMMIT-BUDGET (R-EC): docs-only 22.84 s <= <M_docs> s; registry-input 33.33 s <= <M_reg> s; measured 2026-12-10T23:29:28.131Z on Bretts-Mac-Mini.local (darwin arm64, 12 cpu), hook sha matches |". The number is printed as JavaScript prints it, so a whole number has no ".0".
  - So row 52 is expected to move by more than its limits (registry 33.19 becomes 33.33, and the date changes). That is part of the row-52 move, not a stop.
  - Row 53 does not move. At cf88ee818 the gate's own functions (checkVariableEffect(loadVariableEffect()), a read-only run) print "VARIABLE-EFFECT (R-EO): 222 take effect at cutover, 30 not read; admin badges current", which is what the reports hold. This differs from task-539, where row 53 moved.
- Stop rule: if any other line moves, the lane stops, saves the diff in its lane folder, reports to the orchestrator and does not commit.
  - The orchestrator's pre-flight (section 3, step 0.5) finds any such drift before launch, so the rule should not fire.
- Rows 52 and 53 are (registry) rows, which stripRegistryRows in step-conformance.infra.test.ts strips. Only row 1 can turn a test red.
- The 20 other reports that print an old row 52 are left alone, as the precedents left them.

#### 2.3 Not on this card
- src/tests/hooks-composition.infra.test.ts. It does not turn red from this card:
  - The live case ('GREEN — live', :411) reads the seed: 22.84 <= M_docs and 33.33 <= M_reg.
  - The local `budgets` object (:409, 25.3 and 37.5) is used only with the committed evidence. At :427, 22.84/33.33 pass. At :432, 26 > 25.3 is refused.
  - So it stays green on the board after the fold.
  - It goes red only in task-540's tree, after its re-measure (a docs-only figure near 26 fails :427 against the local 25.3). It is on task-540's Files line, with task-540's staged hunks at :107 and :695+.
  - Its re-pin is therefore task-540's (section 3, step 3), as task-539 left the same object to task-538 (task-539 plan section 3 step 3; integration#2, regression#2).
  - If this card changed it, task-540's merge would have to set aside that file's worktree bytes as well. A plan does not change a file a running lane is changing.
- Nothing else on task-540's Files line, the evidence json included.
- scripts/analysis/precommit-budget.mjs; its selfTest fixture (:189, 25.3/27.5) is not the live pin.
- The R-EC row (124a:840).
- .cursor/MCBYLAWS-QUEUE.md: the orchestrator's board step (section 3).

#### 3. Order

0. Before launch (the orchestrator):
   1. The measures, the operator's RR-<n>, MEASURES.md and the card note (section 1).
   2. Pre-flight for the stop rule (resolves the drafter's row-52 worry before the lane):
      - In the throw-away tree at the board head, regenerate the 29 reports with the section 2.2 command and read `git diff --numstat`.
      - Expected: 29 x 1/1, row 52 only, still showing 25.3 and 37.5.
      - Any other moved row is drift on the board. It is put to the orchestrator and AC5 is amended before launch.
      - The tree is then removed by hand.
   3. Commit queue row TOOLS546-MIG345 on the board before the launch commit, in the TOOLS539-MIG344 form:
      - Its text must hold the lowercase words "migration 345". The id check matches `\bmigrations?\b ... 345` case-sensitively (scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:321-323), and gate --ci in the rehearsal and at pre-push raises FAIL:Q:id-no-row:mig-345 without it (integration#1).
      - Subject: "docs(137_mcqueue): queue row TOOLS546-MIG345 for task-546, written before its lane launch".
      - Trailers: Task: task-546; Operator-Ruling: RR-1105; RR-1106; RR-0690 decision 4.
      - First check that no running lane has .cursor/MCBYLAWS-QUEUE.md on its Files line.
   4. Tell task-543's planner that 345 is taken and it takes 346. ids/mig-346 is the coordinator's claim.
1. Lane mctools546: commit 1, then commit 2, both before any push. The station suite runs on commit 2.
2. The lane writes the job files (section 5) with the pin = commit 2. The orchestrator builds and rehearses. Then the output review in two parts, the grounder, the close and the fold.
3. On the fold, the orchestrator sends lane mctools540 (task-540) this message. It is recorded as a dated note on task-540's card. Checked read-only against ~/Buildo-scratch/lanes-20261211/mctools540/NEXT.md and `git status` in ~/Buildo-wt-mctools540:
   - (1) Your index holds three staged paths: hooks-composition.infra.test.ts, report-page-expiry-floor.logic.test.ts and your card. A non-fast-forward merge needs the index equal to HEAD.
     - Record their names and sha256 in your lane folder.
     - Unstage those three paths only. Their worktree bytes are kept (they are staged-only today, "M " and "A ").
     - Merge the named fold commit of task-546 with --no-ff, in the b4fe377aa form: "Merge board commit <fold sha> into wf2/mctools540: the fold of task-546 ... reaches this lane before commit 2 (Spec 137 section 7.4, a named board commit)".
     - Then re-stage the three paths and check their sha256.
     - The fold paths do not overlap your dirty or untracked files. The board commits since your base f20990daa add four backlog task files only.
     - Do not stash.
   - (2) Your stop rule and ceiling (your plan section 7, "The re-measure exceeds 37.5 or 25.3", and plan :262) become M_docs and M_reg (RR-1105, RR-1106, RR-<n>). RR-1105: you waited, and you now resume.
   - (3) In your hooks-composition R-EC describe:
     - Re-pin the local budgets object to { docs_only_s: M_docs, registry_s: M_reg }, or have it read the seed. It is line 409 at cf88ee818, line 410 in your tree after your one-line addition at :108.
     - Raise the over-budget case's `docs_only_s: 26` (line 432 at cf88ee818, 433 in your tree) above M_docs, for example M_docs + 1. Once the object holds M_docs > 26, the 26 case passes and that RED case goes red.
     - The live case reads the seed and stays green. The case that turns red on your re-measure is "RED — a hook edited after the measurement" (its pass-true expectation against the local object).
   - (4) Re-measure warm and quiet: never the first run in a worktree, load below 1.5, your commit-2-only tree (NEXT.md RESUME 1). Your evidence must be at or below M_docs and M_reg. If it is over, stop and report; no raise without asking him again (RR-1074 item 1).
   - (5) Grep for 25.3 and 37.5 once more before your commit 2.
4. The dev run on his typed GO does not wait for step 3, and step 3 does not wait for the dev run (#52 reads the seed in task-540's own tree). Task-546 is DONE after the dev run. Setting row TOOLS546-MIG345 DONE is the orchestrator's records step.

#### 4. The 124a dated note (appended on the same line, at the end of 124a:517)

" Dated note D (M-246, prior text kept, amends R-EC (§B24) and the 2026-12-10 note above; task-546 TOOLS.BUDGET, lane mctools546; operator, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6004`, entry "## RR-1105 (2026-12-11)", put to him: "<the RR-1105 Asked text, verbatim from :6003>"; operator, verbatim: "1."; and `MORNING-DECISIONS.md:6009`, entry "## RR-1106 (2026-12-11)", put to him: "<the RR-1106 Asked text, verbatim from :6008>"; operator, verbatim: "1"; and the numbers, `MORNING-DECISIONS.md:<line>`, entry "## RR-<n> (<date>)", put to him: "<his question>"; operator, verbatim: "<his answer>"): the docs-only budget `tooling_precommit_budget_docs_only_s` is re-pinned from 25.3 s to M_docs s and the registry-input budget `tooling_precommit_budget_registry_s` from 37.5 s to M_reg s, by the rule of RR-1073 and RR-1074 (the median of seven warm measures x 1.10, rounded up to 0.1 s), in the R-EB (b) form (seed `scripts/seeds/logic_variables.json` + migration 345, written not applied; DB job TOOLS546-345 applies 345 on dev on his typed GO, rehearsed on the test stack first); both numbers were brought to him before they were written. This note supersedes the sentence "The docs-only budget stays 25.3 s (warm runs 22.62 to 23.61 s)." and the 37.5 s pin of the note above. Measure: `node scripts/analysis/precommit-budget.mjs --measure`, empty index, Mac mini, MD, board hook at <sha9>, load <l1> to <l2>; seven warm runs docs-only <7 figures> s, registry-input <7 figures> s; set aside <each run and its reason>; medians <MED_docs> s and <MED_reg> s x 1.10, rounded up to 0.1 s. On 2026-12-11 lane mctools540 measured docs-only 26.13, 25.81, 26.00 and 26.41 s and registry-input 38.21, 36.49, 38.44 and 37.59 s on an unchanged timed stage list; the committed evidence (22.84 s and 33.33 s, 2026-12-10T23:29:28Z) is a faster host state, and the cause is not known. M_docs s leaves <H_docs> s (<p_docs> %) over the committed docs-only evidence and M_reg s leaves <H_reg> s (<p_reg> %) over the registry-input evidence: they bound the hook's stage list, not the hook's real time. A quiet re-measure may lower either, never raise it without asking him."

Notes on the note:
- The headroom and percentages are computed from 22.84 and 33.33 (regression#5).
- The "Asked" texts are copied byte for byte from the decisions file, including the "..." that is in them.

#### 5. Database job TOOLS546-345 (the TOOLS539-344 folder form; the lane writes files only)

#### 5.1 State on each target
- Dev holds 344 (dev/job.log 19:11:56: mig_recorded_344 = 1, registry 37.5).
- The test stack does NOT hold 344. The TOOLS539-344 rehearsal's r-restore deleted 344's ledger row and put the registry row back to 33.2 (teststack/job.log 2026-12-10 17:10:03, "mig_344_unapplied = 0"; r-snap.out field 4 = 1, meaning 334 alone).
- The drafter's "344 is applied on the test stack" is wrong. So 344 is required on dev only.
- 345 is two UPDATEs of existing rows and does not depend on 344's value.
- The docs-only row hashes the same on both targets (snap field 2 427597c3...).

#### 5.2 Which shared blocks fit (each diffed against task-539's copies in TOOLS539-344/gen)
- Fit as they are: _common c1.zsh, common.zsh, rehearse.zsh, c4.zsh, r-release.zsh, r-restore.zsh, tsenv.zsh, seedcheck.cjs.
  - task-539 changed c1, common and rehearse only to add migration 334: APPLY_334, a second blob in tree_ok, and the 334 line in the pass file.
  - One migration needs none of that. The PRE, PRE_DEV, BK, POST, SEEDKEYS and the copy hooks live in job.zsh.
  - seedcheck.cjs takes several keys.
  - r-restore deletes nothing itself beyond @@MIG@@ checks; the undo is restore.sql.txt.
- Do not fit as they are:
  - c2.zsh: it has no run/c2.done, its resume branch reads an already-recorded 345 as success (plan-error-paths#3), and its dry-run grep is the loose form.
  - c3.zsh: it has no c2.done refusal.
  - So the lane writes gen/c2-345.zsh. It is task-539's c2-344.zsh with the 334 branch removed (ONLY=$MIGN; WANT_RUN="run [$MIG]"; the check `grep -cF -- "--only=$ONLY: $WANT_RUN · "` = 1, by the run list only, integration#3). It keeps run/c2.done after exit 0, the "recorded but no c2.done: r-restore" branch, and drops the mig334 check.
  - The lane also writes gen/c3-345.zsh. It is _common/c3.zsh plus task-539's line `[ -e $RUN/c2.done ] || die r-restore ...` before the POST checks. The docs-only "equal to c1" block is not used, because both rows change and seedcheck covers both.

#### 5.3 What the lane writes in ~/Buildo-scratch/dbjobs/TOOLS546-345/
Every constant carries its source, in the j344.zsh form.
- gen/j345.zsh:
  - JOB=TOOLS546-345; GO_WANT="OPERATOR-GO TOOLS546-345"; MIG=345_precommit_budget_remeasured.sql; MIGN=345; BRANCH=wf2/mctools546; PIN=<commit 2 sha>; MIG_BLOB and MIG_SHA (git rev-parse of the blob at the pin; shasum -a 256 of the file).
  - NEED_APPLIED="092 267 316".
  - PRE: the docs-only row count is 1 and the registry row count is 1 (plan-error-paths#6).
  - PRE_DEV:
    - mig_344_applied 1 (filename='344_precommit_budget_registry_remeasured.sql');
    - dev_registry_value 37.5;
    - dev_docs_value 25.3.
    - Sources: TOOLS539-344/dev/job.log and c3-snap.out.
    - On dev, c1 thus records that task-539's run is in place.
  - BK pairs:
    - ledger (filename, checksum);
    - regrow (variable_value, description of the registry key);
    - docrow (the same for the docs-only key).
  - POST:
    - docs_value M_docs; registry_value M_reg (variable_value::text);
    - mig_recorded_345 1;
    - mig_checksum_is_pin MIG_SHA.
  - POST_DEV: mig_recorded_344 1.
  - SEEDKEYS='tooling_precommit_budget_docs_only_s tooling_precommit_budget_registry_s'; SEEDLESS=''; DBTESTS='' (the tests are text only); GENSCHEMA=0; EXPECT_SCHEMA=''.
- gen/snap345.sql: concat_ws('|', ...) of:
  - md5(key:value:description) of the registry row, or 'absent';
  - the same for the docs-only row;
  - md5 of the ledger rows like '344\_%' or '345\_%' (filename:checksum, collate "C");
  - their count;
  - the count of the two budget rows.

  It never hashes updated_at, which the BEFORE UPDATE trigger moves (migrations/100_updated_at_triggers.sql:40; reality-check#1).
- gen/restore345.sql, in one transaction:
  - It loads bk-regrow.copy and bk-docrow.copy into temp tables and refuses unless each holds exactly 1 row.
  - It refuses if either live row is missing.
  - It refuses unless the registry row holds M_reg, 37.5 or c1's value, and the docs-only row holds M_docs, 25.3 or c1's value. This is task-539's rule widened to both rows.
  - It restores both rows' value and description from the copies.
  - It deletes only `@@MIG@@`, 345's ledger row. It never touches 344's row on either target.
- gen/c2-345.zsh and gen/c3-345.zsh (5.2).
- build345.zsh, in the _gen/build.zsh build() form:
  - It refuses without the job tree at PIN holding the pinned blob.
  - It copies _common c1, c4, r-release, r-restore, common, tsenv, seedcheck and rehearse, and the lane c2/c3 copies as c2.zsh and c3.zsh.
  - job.zsh comes from j345.zsh, snap.sql.txt from snap345.sql and restore.sql.txt from restore345.sql; migration.pinned.sql is copied.
  - It pins every block and both .sql files in blocks/BLOCKS.sha256.
- RUN.md, in the TOOLS539-344 form, with:
  - the precedent's STOP line: r-release before the first write, r-restore after c2 started, the lock kept until then;
  - "The restore is exact for key, value, description and ledger; updated_at on both rows moves";
  - "The test stack does not hold 344, so the rehearsal runs 345 over the test stack's 33.2 registry row; dev holds 344, which PRE_DEV checks".
  - No c2 time-out (plan-error-paths#4, rejected).

#### 5.4 The orchestrator builds and rehearses (before the output review)
- Copy gen/ to _gen/.
- Make the job tree: `git worktree add --detach ~/Buildo-wt-dbj-345 <PIN>`, with both node_modules linked.
- Run build345.zsh.
- Rehearse with `zsh -f rehearse.zsh` on the test stack:
  - c1 to c3;
  - then the real hooks in ~/Buildo-wt-dbj-345hk (step-validate --staged and gate.mjs --ci --base <merge-base>; GENSCHEMA=0);
  - then r-restore.
- r-restore returns the stack to c1's own fingerprint: 33.2 and 25.3, 345's row deleted, 334 kept, 344 still absent.
- REHEARSAL.pass is written only on that equality. It names migration=345 with its sha256, which --review-diff needs.
- It starts only when dblock-teststack and SUITE.lock are empty. A second rehearsal keeps the first in teststack-r1.

#### 5.5 Dev (the operator types this in his own terminal, one GO for both rows)
```
cd ~/Buildo-scratch/dbjobs/TOOLS546-345/blocks
export JOB_TARGET=dev GO='OPERATOR-GO TOOLS546-345'
zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
```
- c1 refuses on dev without a current REHEARSAL.pass (rehearsal-gate.zsh) and without the D-83 PG triple.
- c3 shows both rows equal to the seed ("seedcheck: 2/2 keys equal the seed") and the 345 checksum equal to MIG_SHA.

#### 6. Tests red first, and commits

- **Red 1.** Write the 345 test with M_DOCS and M_REG filled in. Stage only it and the card. The seed, the migration, 124a and the 344 test stay untouched in the worktree, because the related run reads the worktree (regression#3). Attempt commit 1.
  - The refusal must name the new test (ENOENT on migration 345, and seed values 25.3/37.5 against the M constants), not an earlier stage. Save it as red-1.out.
- **Red 1b (AC4).** Write the seed edit, the migration and the note, with the 344 test still unchanged. Run that one file with the repo's run-specific-tests command (CLAUDE.md, Allowed Commands).
  - It must fail at :35, :36, :44 and :47. Save it as red-1b.out.
  - Then rework it (section 2.1) and run it green.
- Run the one-line check (1.6). Commit 1 then goes through the real hooks.
- **Red 2.** After commit 1, `node scripts/analysis/step-validate.mjs --step=assert_schema --fast` prints count=327 against the committed 326. Save it as red-2.out. Then commit 2.
- **Commit 1.**
  - Subject: `fix(124a_step_standard_policy_appendix): the commit hook documents-only and registry time limits are re-pinned to the measured M_docs s and M_reg s; seed and migration 345, written not applied (task-546)`.
  - Trailers:
    - `Task: task-546`
    - `Operator-Ruling: RR-1105 (MD:2026-12-11:6004, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6004, "1.")`
    - `Operator-Ruling: RR-1106 (MD:2026-12-11:6009, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6009, "1")`
    - `Operator-Ruling: RR-<n> (MD:<date>:<line>, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:<line>, "<verbatim>")`
  - The body names the budget rule in words.
- **Commit 2.**
  - Subject: `docs(124a_step_standard_policy_appendix): task-546 step report refresh after migration 345: 29 step reports, rows 1 and 52, generated`.
  - Body line: `Spec-diff: N-A generated step reports only, no spec rule text moves` (integration#4).
  - Trailer: `Task: task-546`.

#### 7. Size (estimate from task-539's measured diff)

- task-539's whole range was 108,801 characters over 37 paths. Its commit 2 alone was 80,446 characters (29 x about 2,774, three rows per report).
- Commit 1 here, about 54,000 characters:
  - seed about 6,600;
  - migration 345 about 8,600 (four descriptions);
  - new test about 7,000;
  - 344 test about 3,000;
  - 124a about 10,700 (old line 3,305 plus the new line);
  - registry doc about 7,000 (two rows, old and new);
  - inventory about 1,300;
  - card about 4,000.
- Commit 2, about 64,000 characters: 29 x about 2,200. There are two rows per report, and the row-52 hunk loses row 53 and its context.
- The total is about 118,000 characters in two parts cut at the file boundary:
  - part 1: commit 1's files, about 54,000;
  - part 2: the 29 reports, about 64,000.
- Both parts are under 80,000, so no size ruling is needed. If part 2 measures over 80,000, move reports into part 1 at a file boundary.

#### 8. Acceptance criteria

The card fields AC1 to AC8, as amended in the hand-back.

#### 9. UNVERIFIED

- That the station and the test stack are free when the rehearsal is wanted.
- That three Operator-Ruling trailers pass policy-checks (two passed on task-539).
- That no report row other than 1 and 52 has drifted since 58715c9e3. The orchestrator's pre-flight (3, step 0.5) settles this before launch. I did not run step-validate, because its --write and sidecar paths write files.
- That task-539's closed grounder cites in the 344 test (:20, :31, :35, :37, :38, :59) are re-checked by any tool after its close. :35's text changes on this card.
- That `git merge --no-ff` in task-540's tree is clean after unstaging. The path sets are disjoint by name; no merge was run.
- The figures, medians and load of the seven measures. They do not exist yet.
- That the dev rows are still 37.5 and 25.3 with 344 applied. c1's PRE_DEV checks this.

#### 10. Not built on this card (carried), and the task-539 lessons folded in

Carried:
- Task-540's hooks-composition re-pin, stop rule and re-measure (section 3, step 3).
- The old row 52 line in the 20 other reports.
- programme-items.json:390, the historical evidence text.
- The selfTest fixture in precommit-budget.mjs:189.
- DoD #8's stale cite 124a:988 (the quote is at :992; no 124a line moves).
- Closing row TOOLS546-MIG345 after the dev run.
- Task-543 moves to migration 346.
- A c2 time-out: not built, rejected on 539 (plan-error-paths#4).
- Test-stack parity with dev for 344: not this card.

Task-539 lessons folded in:
- the halt line and c2.done (plan-error-paths#3);
- restore to c1's own fingerprint (#5);
- row counts for both keys (#6);
- the queue row before launch, lowercase (integration#1);
- the task-540 message carries the stop rule (integration#2);
- the dry run checked by its run list (integration#3);
- the N-A form (integration#4);
- updated_at never hashed (reality-check#1);
- lane-copied blocks only where needed (reality-check#2);
- the true set-aside reasons (reality-check#3);
- one real date D (reality-check#4);
- the case that turns red named correctly (reality-check#5);
- the expected rows stated, with a stop rule (regression#1);
- warm, never the first run (regression#2);
- red 1 staged alone (regression#3);
- the supersede sentence (regression#4);
- the headroom stated (regression#5);
- the DOWN marker and DOWN-value plants (out-code-review-p2#1 and p2#2).

#### Known traps
1: applies, sections 2.2 and 6: the migrations count (row 1 of 29 reports) moves once, with commit 1's migration file, and is re-pinned once in commit 2; task-540's commits add no migration
2: applies, section 2.1 and 2.2: logic-variables-registry.md (generate-logic-vars-docs.mjs), the inventory json and md (report-fields.mjs --write) and the 29 reports (step-validate --step --fast --write) are on the Files line with their writers; precommit-budget.json is not moved
3: applies, section 6: subjects and bodies name the budget rule in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token; the placeholders are replaced by numbers before any commit
4: applies, sections 1 to 5: every cite re-read at cf88ee818; hooks-composition, a file running lane mctools540 changes, is cited only to show it stays green and in the one message to that lane about its own file
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample moves
6: not applicable, the only new file is a test under src/tests, which chk3 excludes; no client component glob is touched
7: applies, sections 2.1 and 2.3: grep of 25.3, 37.5 and both key names found the migration-344 test (:35, :36, :44, :47, re-pinned here), hooks-composition (green, task-540's), control-panel :855 (names only) and the selfTest fixture
8: applies, section 1.1: #52 reads the seed file only, at every commit, in the checkout it runs in; the dev rows hold M only after the GO run and until then hold 25.3 and 37.5, which c1 checks
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer
10: applies, card fields: the Files line is written once, in the Description, and the plan refers to it
11: applies, sections 1.5, 5 and 6: MEASURES.md, red-n.out, numbers-check.out, run/c2.done and REHEARSAL.pass are each written once, last; a second rehearsal keeps the first in teststack-r1
12: not applicable, there is no UI change; both variables are admin.hidden internal and are shown on no page
13: applies, sections 1.5, 1.6, 2.1 and 4: M_docs, M_reg, D and RR-<n> come only from the card's dated note of the measures and the operator's RR-<n>; the one-line check proves the same numbers in all four places
14: applies, section 10: the items task-539 carried are each in the plan or in the not-built list

## Implementation Notes
(none)

## References
- (none)

## Documents
- (none)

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
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)

## Prior reviews and lane reports
### task-546 (this task)
- (none)

## Dependencies
- (none)
