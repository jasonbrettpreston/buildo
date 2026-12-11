---
id: TASK-546
title: >-
  TOOLS.BUDGET - the commit hook documents-only and registry time limits are
  both re-pinned to measured numbers (RR-1105, RR-1106)
status: LATER
assignee: []
created_date: '2026-12-11T17:59:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
priority: high
type: fix
project: McIncrement
ordinal: 217210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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

Files: scripts/seeds/logic_variables.json, migrations/345_precommit_budget_remeasured.sql, src/tests/migration-345-precommit-budget.infra.test.ts, src/tests/migration-344-precommit-budget.infra.test.ts, src/tests/hooks-composition.infra.test.ts, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The seed key tooling_precommit_budget_docs_only_s holds default = min = max = M_docs. The key tooling_precommit_budget_registry_s holds default = min = max = M_reg. Each description names the seven warm measures, the runs set aside with reasons, the method (median x 1.10, rounded up to 0.1 s), RR-1105, RR-1106, RR-1073, RR-1074 and migration 345. The registry description keeps its 27.5 to 33.2 to 37.5 history.
- [ ] #2 Migration 345 holds exactly two UPDATEs, one per key, each setting the seed value and a description byte-identical to the seed. The DOWN is comment-only and restores 25.3 and 37.5 with their current descriptions. The new infra test locks all of this, with RED plants for a wrong value, a drifted description, a missing or third key, and an uncommented DOWN. It was red by a refused commit that staged the test alone, then green.
- [ ] #3 The 124a note is appended on line 517 in the full dated form. It quotes RR-1105 and RR-1106 with their questions and verbatim answers, the measures for both keys, the method and the headroom. The date is the same in the seed, the migration and the note. No 124a line moves, and R-EC at :840 is unchanged.
- [ ] #4 The older tests are re-pinned in the same commit: hooks-composition :409 and :432, and the migration-344 test (:35, :43-47, header comment). Each was proven red against the old pins and then green.
- [ ] #5 The generated outputs are regenerated by their generators, and their --checks pass in the hook. In the 29 reports, only rows 1, 52 and 53 move, with no database read. Any other moved line stops the lane (see NOT VERIFIED item 5 of the first draft for row 52).
- [ ] #6 #52 (precommit-budget.mjs --check) is green on the unchanged hook: committed docs_only_s 22.84 <= M_docs and registry_s 33.33 <= M_reg. No path on task-540's Files line is changed except src/tests/hooks-composition.infra.test.ts.
- [ ] #7 Job <JOB> is rehearsed on the test stack with the real hooks before the output review. REHEARSAL.pass exists. The restore equals c1's own fingerprint on key, value, description and ledger for both rows.
- [ ] #8 On his typed GO in his own terminal (one GO), dev applies migration 345. c3 shows both dev rows equal to the seed (value and description, by seedcheck.cjs on both keys), and the ledger checksum equal to the pinned blob.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->
