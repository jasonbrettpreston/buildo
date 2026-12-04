---
id: TASK-500
title: >-
  Committee of Adjustment answer and neighbours on the report page (the page
  half of task-487; joins tasks 218 and 219)
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T14:37:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - R04
milestone: m-3
dependencies:
  - TASK-487
priority: high
type: build
ordinal: 910
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Nothing on the report page changes with this card, on web or on the phone. The answer to "Did the neighbours build bigger?" reaches the page only on the successor card (commit 4 of the first plan, not yet created).

What it brings, after the cut at commit 3 (RR-0748):
- The written rule. Spec 126 gets the dated note that task-487 left owed: the five neighbour families, the wider refused pattern, the reach printed in both units and the none-approved sentence.
- The selection code. The secondary-suite neighbours now also take in 2 Unit - Semi-detached and any linked permit whose work type is Second Suite (New). Converted House stays out (src/lib/report-projection/neighbours.ts).
- The source. One new binding source, coa_neighbours, joins the closed set. It comes with its contract file, its register row in Spec 135 and a lock test. No report field binds to it yet.

What a person sees: nothing. An admin sees no change either. A developer sees the new source in binding-sources.json and the regenerated handbook, rule map and system map. Every report golden, page golden and the landing sample changes one fingerprint line only.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0748 (:3881): "can you load up the mock 8 for me. task 495 y task 500 sure.  Task 501 - I have no idea about this! Child process for what? what are we talking about? does it meet the five principles?" The question was "task-500: raise to about 260,000 in four parts, or cut after its third commit (my recommendation: the cut)". Reading (:3884): "task 500 sure" is read as yes to the cut after commit 3; he may reverse it.
- RR-0751 (:3899): "yes to both - how do we resolve the sixth issue  A comment word tripped a lock after review, The biggest: a whole Running that scan before the review, in forcing a full round 2 on task-489". Item 1 as put: the lane runs the full station suite before its output review.
- RR-0690 (:3559): "Approved My suggestion (UNVERIFIED recommendation): the permit's \"Second Suite (New)\" work type is the strongest signal ... just validate that these will work".
- RR-0691 (:3564): "Yes - 2 unit - semi detached but not converted house should join the secondary suite neighbours."
- RR-0685 (:3533) and RR-0686 (:3539): the families, the patterns and cards_max.
- RR-0667 (:3418): "ASK 1 approved. ... DEFAULTS APPROVED".
- RR-0706 (:3639): "They all get the same treatment even the About the Lot".
- RR-0696 (:3589): "6y". Task-142 corrected migration 338's description; it is folded (e579854ed).
- RR-0732 (:3792), operator, verbatim: "yes yes (RR-0693)" to creating this card.
- RR-0731 (:3786), operator, verbatim: "all tasks should have lane labels".

Replaces (RR-0693): the page half of task-487, commits 0 to 3 only. Tasks 218 and 219 (dead) join here. Task-124's neighbours words are named beside it.

Plan: PLAN-500-v2.
- Queue row MF-110. Pre-registration prereg-MF-110-2, round 240. Register id FE-65.
- Size (GUESS from measured analogs): about 82,000 characters raw and about 136,000 calibrated. That is two review parts at about 80,000 (Spec 137:209).

Not in scope:
- C4, the read and the answer on the page. This is the successor card, "not yet created; the orchestrator creates it on the operator's word (RR-0693)". It covers the stored read, the projection, the page table flags and parts, the page texts, the goldens' content, the landing fills and their tests.
- The project cards strip, Most recent/Swipe, Option 2's pointer, the How? steps and the McTest row. These go to a later successor; Q-D and Q-E go with them.
- The build-bigger answer (task-188).
- The migration 338 database steps (task-143).
- The pilot read.
- Q-A's by-law rows.
- The live web mount (task-287).
- Production.

Depends on: task-487 (BUILT). Tasks 489 and 142 are folded (af56aba22, e579854ed). Task-495 is running and also regenerates the goldens and the landing sample, so whichever card folds second re-runs the captures.

Files: backlog/tasks/task-500 - Committee-of-Adjustment-answer-and-neighbours-on-the-report-page-the-page-half-of-task-487-joins-tasks-218-and-219.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-2.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, src/lib/report-projection/neighbours.ts, src/tests/report-neighbours.logic.test.ts, src/tests/property/report-neighbours.property.test.ts, scripts/surfaces/_schema/binding-sources.json, scripts/surfaces/_schema/coa-neighbours-contract.json, scripts/analysis/report-schema.mjs, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/00_system_map.md, docs/reports/panels/MF-110.json, docs/reports/red-evidence/MF-110/neighbours-source-lock-red.txt, docs/reports/policy/policy-ledger.json, src/tests/surfaces/report-neighbours-source.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/fixtures/surfaces/report/, src/tests/fixtures/report-page/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json
<!-- SECTION:DESCRIPTION:END -->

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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-500-v2: task-500, cut after commit 3 (C0 to C3): the neighbours family, the Spec 126 note and the coa_neighbours source. No page change.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head: 1f0f963fcce3c39dea93257411de0ddc871d86f2 (wf2/board). Every cite below was re-read at this head. This was a read-only plan: nothing was written, run or tested.
- Lane: mcreport500. Type: build. Domain: Cross-Domain (selection code, binding set, register and generated files; no page, read or renderer code).
- Change from v1: C4 is removed by RR-0748 (MD:3881, reading :3884). Section 12 lists what moved.

Short names:
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md
- S135 = docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
- HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md
- S137 = docs/specs/00-architecture/137_mcqueue.md

## 0. Order, shared files and what moved since v1

Tasks 489 and 142 are folded (af56aba22, e579854ed), so the "launch after task-489" condition is met. The lane can launch now.

Effect of the folds on C0 to C3 cites:
- report-schema.logic.test.ts: task-489 changed only :190-210 (Q-7 scope). The RS-1 block is still at :56-74.
- migration 338 (:21) and scripts/seeds/logic_variables.json (the nearby_coa_reach_m_secondary_suite entry, :10551) now describe the widened family in words: "2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included". C2's family and C3's contract must match these words. The grounder checks that they do.
- Unchanged since v1 (no commit in 818fb013c..1f0f963fc): neighbours.ts, binding-sources.json, report-schema.mjs, S126, S135, HB, report-binding.logic.test.ts, rule-lists.json, policy files, the loop scripts.
- The field inventory changed in task-142. This card does not touch it.

Corrected cites:
- coa-scope-classifier.js: the 2 Unit line is :277, not :276 (scripts/lib/coa-scope-classifier.js:277).
- report-schema.mjs: the contract_id lines are :161-162 (confirmed).
- report-binding.logic.test.ts: :50-53 (confirmed).
- S135 Next free id: :17, still FE-65.

New fact (not in v1):
- binding-sources.json is a fingerprint input of every golden: FP_FILES (scripts/surfaces/report-checks.mjs:22-28) and PAGE_FP_FILES (scripts/surfaces/report-page-capture.ts:26).
- The landing sample carries the same hash (web_landing.sample.json:5775, written at report-page-capture.ts:150).
- So C3 moves one fingerprint line in each of the 73 report goldens, the 32 page goldens and the landing sample. The props files carry no such hash and do not move.

Other holders:
- task-495 (RUNNING, MF-115) has the goldens and web_landing.sample.json on its Files line. Whichever card folds second re-runs the captures of section 6. Nothing is hand-merged (S137:218).
- task-501 (RUNNING) holds no C0 to C3 path.

No database step on this card.

## 1. Rulings (verbatim; each line number is the MD line that carries the words)

Size and the cut:
- RR-0748 (:3881): "can you load up the mock 8 for me. task 495 y task 500 sure.  Task 501 - I have no idea about this! Child process for what? what are we talking about? does it meet the five principles?" Reading (:3884): "task 500 sure" is read as yes to the cut after commit 3.
- S137:209: "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card". Also "a size ruling is made once per card". RR-0748 is this card's size ruling.

Order of work:
- RR-0751 (:3899): "yes to both ...". Item 1 as put: the full station suite runs before the output review.

The secondary-suite neighbours family:
- RR-0690 (:3559), RR-0691 (:3564), RR-0685 (:3533), RR-0686 (:3539), as quoted in v1 section 1.

How the report is built:
- RR-0667 (:3418): "ASK 1 approved. ... DEFAULTS APPROVED". ASK 1 is the coa_neighbours source. DEFAULTS is the none-approved sentence.
- RR-0706 (:3639): "They all get the same treatment even the About the Lot". This is the reach in both units (question 6).
- RR-0646 (:3300), RR-0655 (:3348), RR-0656 (:3352): as v1.

Card records:
- RR-0693 (:3574), RR-0731 (:3786), RR-0732 (:3792): as v1.

Migration 338's description:
- RR-0696 (:3589) "6y". Done by task-142 (e579854ed).

## 2. Rules quoted first

Unchanged from v1 (S135 and HB unchanged since 818fb013c):
- HB fe.18 (:85), fe.31 (:124), fe.46 (:169; here RR-0667 ASK 1), fe.54 (:193).
- S126 item 12 (:1197-1203), item 13 (:1205-1207).
- RULED: FE-18 S135:40, FE-31 :53.
- OWED, never named in a message: FE-39 :61, FE-44 :66, FE-46 :68.
- fe.05, fe.06, fe.34, fe.44 bind the page answer. They move to the successor card.

## 3. What the page shows

Nothing changes on the page on this card. No page-table key, flag, part, text or renderer line moves.

The families are data in the new contract file. neighbours.ts holds no literals.

| Option | Family | Rule |
|---|---|---|
| o1, o2 | detached | structure_type SFD - Detached; exclude scope_tags secondary-suite |
| o3 | houseplex | structure_type 3+ Unit - Detached; exclude secondary-suite (RR-0685 Q3) |
| o4 | secondary_suite | includeAny: scope_tags secondary-suite, OR structure_type 2 Unit - Detached or 2 Unit - Semi-detached (coa-scope-classifier.js:277), OR a linked permit's work "Second Suite (New)" (scope.ts:401; permits.work, 001_permits.sql:11). Converted House is out (RR-0690, RR-0691; migration 338:21) |
| o5 | rear_suite | structure_type Laneway / Rear Yard Suite |
| o7 | renovation_expand | scope_tags addition with coa_type_class residential (RR-0685 Q1) |

o6 and o8 have no family (the PLAN-487-v1 Q6 default, RR-0667).

Patterns (data, contract file):
- approved: approv|conditional|condition|modified.
- refused: refus|disapprov|not\s+approv (RR-0686 Q4). Refused is tested first.

The contract also names the template keys (nbr.answer.some, nbr.answer.none_approved, nbr.answer.zero, nbr.since, nbr.family.<id>) and the setting key names. The texts themselves go into page-text.json on the successor card.

## 4. Tests first (red at the parent, then green)

T1 report-neighbours.logic.test.ts (C2):
- A permit_work condition matches the work of any linked permit.
- A 2 Unit - Semi-detached row and a Second Suite (New) permit row count under secondary_suite only.
- A Converted House row counts nowhere.
- A malformed pattern returns bad and never throws.
- A non-integer cardsMax gives bad (neighbours.ts:153).
- Red: NeighbourFilterField (neighbours.ts:51) lacks permit_work, and NeighbourPermit (:48) lacks work.

T2 report-neighbours.property.test.ts: the invariants are unchanged, with permit rows added to the generator.

T3 new lock src/tests/surfaces/report-neighbours-source.logic.test.ts (C3):
- A coa_neighbours member not in the contract fails RS-1.
- A family or option not in the contract fails.
- The rule neighbours_answer is named in the contract with coa_neighbours only. The projection pairing moves to the successor card.
- The contract's key names equal NEIGHBOUR_SETTING_KEYS (neighbours.ts:189).
- The F15 superset test is kept (report-neighbours.logic.test.ts:256).
- Red evidence: docs/reports/red-evidence/MF-110/neighbours-source-lock-red.txt. The rule-lists row loop-and-red-evidence-records allows it (rule-lists.json:219-220).

T4 report-binding.logic.test.ts:50-53: eight sources become nine. One re-pin with a dated comment, in the :48-49 form.

T5 report-schema.logic.test.ts (RS-1 block :56-74): RS-1 accepts coa_neighbours:answer and refuses two planted members.

Kept green, not edited:
- report-golden-parity (fingerprints refreshed by the captures).
- surface-validate.
- policy-checks-chk3.
- contract-binding.
- user-input-provenance.
- report-footer-date (each reads only its own source entry; checked by grep).

Red attempts: each code commit's tests are staged alone first. The refusal is saved as red.out, written once, last (trap 11).

## 5. Commits in order

Trailers on every commit:
- `Task: task-500`.
- `McFrontend-Task: MF-110` on frontend paths.
- `Operator-Ruling:` the section 1 lines the commit rests on.

Message rules:
- Name only prereg FE ids.
- Never FE-65, FE-39, FE-44 or FE-46.
- No M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71 token. Describe the register row in words (RR-0672).
- Check each message with `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`.

Before launch (orchestrator, board):
- The MF-110 queue row (section 13).
- A join note on MF-71.
- This plan and the Files line on the card.
- Claim round-240 and FE-65 in ~/Buildo-scratch/ids. The lane makes neither id again (trap 11).

C0 (alone with the card file; loop-prereg.mjs:99 soleOrWithOwnTaskFile): prereg-MF-110-2.json, in the form of prereg-MF-106-2.json.
- Rules: FE-18, FE-31, FE-54.
- Expected moves:
  - binding-sources +1 source;
  - a new contract file;
  - S135 +1 row;
  - HB, rule map and system map regenerated;
  - the policy ledger +1 row;
  - in every report golden, page golden and the landing sample, the binding-sources fingerprint line only.
- Expected unchanged:
  - report-page.json, page-text, presentation, decl and the reference schema docs;
  - read-stored.ts and project.ts;
  - RECORD_SHAPE_SHA, settings_sha and the field inventory;
  - bindings.json, both renderers and the props files.

C1 (spec note): an S126 dated note beside items 9, 12 and 13, with the prior text kept. It carries:
- the fifth reach key;
- cards_max 1 to 10, default 10;
- since in the form YYYYMMDD, with 0 meaning all years (RR-0686 Q2, Q5);
- the widened refused pattern (Q4);
- the five families (RR-0685, RR-0686, RR-0690, RR-0691);
- the reach in both units (RR-0706; question 6);
- the none-approved sentence (RR-0667 DEFAULTS).
This is task-487 follow-up item 5. It is owed before task-143's typed GO.

C2 (family, red first):
- neighbours.ts: NeighbourPermit (:48) gains work. NeighbourFilterField (:51) gains permit_work, read in fieldValues (:88) from row.permits[].work.
- T1 and T2.
- No frontend path.

C3 (source and register):
- binding-sources.json gains coa_neighbours:
  - register FE-65;
  - resolver contract_id;
  - file scripts/surfaces/_schema/coa-neighbours-contract.json;
  - a $comment dated note quoting RR-0667 "ASK 1 approved.".
- The contract file holds the members, the families, the option map, the patterns, the template keys and the setting key names.
- report-schema.mjs: one contract_id line for RS-1 beside :161-162.
- S135:
  - the FE-65 row, RULED, with lock T3 and its red evidence;
  - Next free id moves to FE-66 by dated note.
  - Line 17 is one line of 7,350 characters (MEASURED). Any change rewrites it whole, about 14,700 diff characters. The note is kept short.
- policy-ledger.json: one chk3-binding-source row, item binding-sources.json, ruling MD:2026-12-01:3418, quote "ASK 1 approved." This is the form 8bfca734b used for its source (policy-ledger.json:46-51). The check alone would also pass on the existing row (lib.mjs:76-85; UNVERIFIED whether a second row for the same item is refused). If it is refused, drop the row and say so in the commit.
- docs/reports/panels/MF-110.json, the panel record.
- The generators of section 6.
- T3, T4, T5.
- SIZE STOP: run `node scripts/hooks/check-lane-close.mjs --review-diff task-500 | wc -c`.
  - If the result is over 160,000, stop and report. A size ruling is made once per card (S137:209), and RR-0748 was it.
  - The next cut would close on C0 to C2 and carry C3 to the successor card.

After C3 (the lane's order of work):
1. The full station suite on a clean, quiet worktree: no other full suite or dev-DB writer running (CLAUDE.md, R-CQ). This runs BEFORE the output review inputs are made (RR-0751 item 1, "yes to both"). It is not run from a session (S137:215, B6).
2. `--review-diff task-500`, then the output review in parts at --max 80000.
3. The grounder. Its brief carries the current form from the close check (RR-0751 item 2).
4. The review records, written once, last.
5. The two-commit close.
6. The fold as a merge commit with the board as first parent (S137:218).

## 6. Generated outputs (C3 only), each with its generator

1. `node scripts/surfaces/generate-surface-handbook.mjs --write`: HB and surface-rule-map.json (its $comment names this generator).
2. `node scripts/analysis/rule-lists.mjs page --write`: rule-lists-by-kind.md (header line 1).
3. `npm run system-map`: 00_system_map.md.
4. `npx tsx scripts/surfaces/report-capture.ts`: the 73 report goldens. Only the binding-sources fingerprint line moves (report-capture.ts:21).
5. `npx tsx scripts/surfaces/report-page-capture.ts`: the 32 page goldens and the landing sample fingerprint (:42, :150).
   - The capture carries response_fixture over unchanged (:5).
   - The props files carry no binding-sources hash and are not rewritten.
6. Checks, each expected to show no change:
   - `node scripts/analysis/report-schema.mjs --write`. The schema docs count fields per used kind (maxbld-report-v2-schema.md:16), and no field binds coa_neighbours yet.
   - report-page-capture --check.
   - generate-surface-registry --check.
   - `npm run target-files`. 8bfca734b's new source moved no spec block.
   - Any of these that does move joins the Files line by dated note.
7. A diff review of every golden: only the binding-sources.json fingerprint line moves.

## 7. Pins that move (each once)

- C3: report-binding :50-53 (8 to 9). RS-1 cases are added in report-schema.logic (:56-74).
- Unchanged:
  - BRIEF_IDS and the fe05 count (report-page.logic.test.ts:64; it was :61 in v1);
  - RECORD_SHAPE_SHA;
  - surface-conformance;
  - the B2 list;
  - the field inventory;
  - report-footer-date;
  - report-shell-fields STORED_SOURCE.
- No count moves in two commits.

## 8. Size (GUESS; basis: per-file diffs of 8bfca734b MEASURED today at 1f0f963fc)

Measured in 8bfca734b:
- S135 22,360;
- system map 11,019;
- HB 4,568;
- binding-sources 3,473;
- report-schema.mjs 2,946;
- surface-rule-map 853.

Out of the review diff (exempt, rule-lists.json:255):
- the goldens;
- the page goldens;
- the props;
- rule-lists-by-kind.md.

| Commit | Characters |
|---|---|
| C0 (prereg and card note) | 9,000 |
| C1 | 6,000 |
| C2 | 9,000 |
| C3 (S135 18,000 with the line-17 rewrite; system map 11,000; HB 4,600; rule map 900; binding-sources 3,500; report-schema 3,000; contract 4,000; T3 7,000; T4/T5 2,500; panel 1,500; red evidence 1,000; ledger 500; landing line 800) | 58,000 |
| **Total raw** | **about 82,000** |

Calibrated (tasks 491 and 497 ran about 65 percent over): about 136,000. That is two review parts at about 80,000 (S137:209), within the ceiling with about 24,000 to spare. The C3 size stop (section 5) measures it.

## 9. Questions for the operator

Q1 is answered by RR-0748 (MD:3881): the cut.

Q2 to Q5 belong only to the successor or later cards (section 12).

Q6. Should the Spec 126 note say the reach is printed in both units ("within 1,312 ft (400 m)") instead of item 13's "{reach} m"? Yes or no. The lane builds yes by default. It rests on RR-0706 (MD:3639) against S126:1205-1207.

## 10. Failure paths

- A bad pattern or a bad family in the contract: selectNeighbours returns bad and never throws (T1). RS-1 and T3 refuse it.
- A non-integer cardsMax: bad (neighbours.ts:153).
- A contract that differs from migration 338's words: the grounder refuses it (section 0).
- The page failure paths (no settings, no centroid, a read that throws) move to the successor card.

## 11. Not built here

- C4 (section 12).
- The project cards strip, Swipe/Scroll, o2's pointer, the How? steps and the McTest row.
- The build-bigger answer (task-188).
- The DB jobs (task-143) and the pilot read.
- Q-A's by-law rows.
- The live web mount (task-287).

Task-487 follow-up items:
- 1 → successor.
- 2 → C2 and T3.
- 3 → C2 and the contract. The migration and seed text is done (e579854ed).
- 4 → the strip card.
- 5 → C1.

## 12. Carried to the successor card

Not yet created; the orchestrator creates it on the operator's word (RR-0693).

The work:
- read-stored.ts REACH_SQL, NEIGHBOURS_SQL and readCoaNeighbours. PARCEL_SQL is now :33, readStoredPage :157 and readStoredRecord :180.
- report-page.ts and report-compute.ts.
- project.ts: the source, the rule pairing, the values, the flag pairs and the lineage.
- format.ts, the rule constant.
- page-text.json: the templates and family words (q.neighbours :36; NYA :103).
- seed-report-v2.mjs, the decl, the presentation and report-page.json (the 12 flags and the o3 to o8 parts).
- The reference schema docs, src-sql-ledger.json, consumer-registry.json and the Spec 55 block.
- factories.ts.
- The response fixtures and landing fills (trap 5), and the props member (trap 9).

Tests:
- T6 customer-report-read: the flags pins, now :167 and :180.
- T7 admin-report-preview-live: :134 and B2.
- T8 report-page.logic and .ui.
- T9 customer-report-compute.
- T10 db coa-neighbours.
- New since v1: report-shell-fields.logic.test.ts STORED_SOURCE must admit coa_neighbours (the 8bfca734b form).

Acceptance lines:
- The answer on web and phone, o1 to o5 and o7.
- NYA for o6, o8 and missing settings or read.
- The 375 px wrap in the QA box (ReportPage.tsx QA at about :261-271; re-read).
- The three sentences with the reach in both units.

Section 3 field table, layout, failure paths and generator steps 2 to 11 of v1.

Questions Q2 to Q5 of v1, and v1's UNVERIFIED items on `when` pairs, the logger fence, the RS-2 whitelist and query time.

## 13. Queue row

Ids: MF-110 is already claimed (~/Buildo-scratch/ids/MF-110, owner task-487, 2026-12-01). It has no row in .cursor/MCFRONTEND-QUEUE.md. Next free id there is MF-117, which is not used. The orchestrator claims round-240 and FE-65 before launch. The folder holds up to round-239 (task-489) and FE-64, and S135:17 still says FE-65.

Heading: **MF-110 Report: the neighbours family, the Spec 126 note and the coa_neighbours source, no page change (task-500; RR-0748) — RUNNING** (E)

Dated note (one line): Dated note 2026-12-04 (M-246; MF-110 · McFrontend queue · task-500 · lane mcreport500 · stage 1; RR-0748, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3881, operator, verbatim: "task 500 sure" (read as yes to the cut after commit 3); RR-0751 (:3899), operator, verbatim: "yes to both"): row written by the orchestrator on the board (RR-0690 decision 4); id claimed in ~/Buildo-scratch/ids (MF-110, first claimed for task-487 on 2026-12-01; round-240 and FE-65 claimed before launch); commits 0 to 3 only: the pre-registration, the Spec 126 note, the widened secondary-suite family in the selection code, and the coa_neighbours binding source with its register row and lock; the full station suite runs before the output review; no user sees a change; the answer on the page is the successor card (not yet created; RR-0693).

## Known traps
1: applies, section 7 (report-binding :50-53 moves once, in C3; no count moves in two commits; the C4 pins moved to section 12).
2: applies, section 6 (binding-sources.json is a fingerprint input, report-checks.mjs:22-28 and report-page-capture.ts:26, so C3 moves every report golden, page golden and the landing sample, each with its generator and on the Files line; schema docs and target-files checked unchanged).
3: applies, section 5 (only prereg FE ids; FE-65 described in words; no FE-39, FE-44, FE-46, M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71; gate.mjs --commit-msg).
4: applies, section 0 (every cite re-read at 1f0f963fc; the folds' moved cites corrected; task-495 holds the goldens and landing sample, with no line cited in them and the second fold re-runs the captures).
5: not applicable, C0 to C3 add no page-table key, flag or part; report-page.json is untouched and the 12 flags moved to the successor card.
6: not applicable, the contract file and tests are outside the chk3 component globs (policy-config.json:3-8); the binding-sources finding gets its ledger row in C3.
7: applies, sections 4 and 7 (grep found the only exact source-list pin at report-binding :53; the other binding-sources readers read single entries; kept-green list stated).
8: not applicable, no flag is added on this card; the nbr_read/nbr_unread pair and its data source moved to the successor card.
9: applies, section 6 step 5 (the capture carries response_fixture over unchanged, report-page-capture.ts:5; only the fingerprint moves; the props files are not rewritten, so no member needs a writer).
10: applies, the Files list is in the card Description only; this plan refers to it.
11: applies, sections 4 and 5 (red.out and review records written once, last; round-240 and FE-65 claimed once, by the orchestrator before launch).
12: not applicable, no UI change on this card; the 375 px and tablet layout moved to the successor card with the answer.
13: applies, section 5 C1 (the note's sentence copy comes from S126 item 13 and RR-0667 DEFAULTS; no placeholder is shown on this card).
14: applies, sections 11 and 12 (task-487 follow-up items 1 to 5, the F15 superset test and every C4 item are mapped; the strip, How? and McTest are on the not-built list).

## UNVERIFIED

- Whether a second chk3-binding-source ledger row for the same item is refused (fallback in C3).
- That report-schema --write, generate-surface-registry and target-files move nothing in C3.
- That round-240 and FE-65 stay unclaimed until the orchestrator claims them.
- That the measured size matches the GUESS.
<!-- SECTION:PLAN:END -->
