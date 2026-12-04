# Review context for task-500 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-500 Committee of Adjustment answer and neighbours on the report page (the page half of task-487; joins tasks 218 and 219)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-REPORT, McFrontend, R04

## Description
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

## Acceptance criteria

## Implementation Plan
#### PLAN-500-v2: task-500, cut after commit 3 (C0 to C3): the neighbours family, the Spec 126 note and the coa_neighbours source. No page change.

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

#### 0. Order, shared files and what moved since v1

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

#### 1. Rulings (verbatim; each line number is the MD line that carries the words)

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

#### 2. Rules quoted first

Unchanged from v1 (S135 and HB unchanged since 818fb013c):
- HB fe.18 (:85), fe.31 (:124), fe.46 (:169; here RR-0667 ASK 1), fe.54 (:193).
- S126 item 12 (:1197-1203), item 13 (:1205-1207).
- RULED: FE-18 S135:40, FE-31 :53.
- OWED, never named in a message: FE-39 :61, FE-44 :66, FE-46 :68.
- fe.05, fe.06, fe.34, fe.44 bind the page answer. They move to the successor card.

#### 3. What the page shows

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

#### 4. Tests first (red at the parent, then green)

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

#### 5. Commits in order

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

#### 6. Generated outputs (C3 only), each with its generator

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

#### 7. Pins that move (each once)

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

#### 8. Size (GUESS; basis: per-file diffs of 8bfca734b MEASURED today at 1f0f963fc)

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

#### 9. Questions for the operator

Q1 is answered by RR-0748 (MD:3881): the cut.

Q2 to Q5 belong only to the successor or later cards (section 12).

Q6. Should the Spec 126 note say the reach is printed in both units ("within 1,312 ft (400 m)") instead of item 13's "{reach} m"? Yes or no. The lane builds yes by default. It rests on RR-0706 (MD:3639) against S126:1205-1207.

#### 10. Failure paths

- A bad pattern or a bad family in the contract: selectNeighbours returns bad and never throws (T1). RS-1 and T3 refuse it.
- A non-integer cardsMax: bad (neighbours.ts:153).
- A contract that differs from migration 338's words: the grounder refuses it (section 0).
- The page failure paths (no settings, no centroid, a read that throws) move to the successor card.

#### 11. Not built here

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

#### 12. Carried to the successor card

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

#### 13. Queue row

Ids: MF-110 is already claimed (~/Buildo-scratch/ids/MF-110, owner task-487, 2026-12-01). It has no row in .cursor/MCFRONTEND-QUEUE.md. Next free id there is MF-117, which is not used. The orchestrator claims round-240 and FE-65 before launch. The folder holds up to round-239 (task-489) and FE-64, and S135:17 still says FE-65.

Heading: **MF-110 Report: the neighbours family, the Spec 126 note and the coa_neighbours source, no page change (task-500; RR-0748) — RUNNING** (E)

Dated note (one line): Dated note 2026-12-04 (M-246; MF-110 · McFrontend queue · task-500 · lane mcreport500 · stage 1; RR-0748, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3881, operator, verbatim: "task 500 sure" (read as yes to the cut after commit 3); RR-0751 (:3899), operator, verbatim: "yes to both"): row written by the orchestrator on the board (RR-0690 decision 4); id claimed in ~/Buildo-scratch/ids (MF-110, first claimed for task-487 on 2026-12-01; round-240 and FE-65 claimed before launch); commits 0 to 3 only: the pre-registration, the Spec 126 note, the widened secondary-suite family in the selection code, and the coa_neighbours binding source with its register row and lock; the full station suite runs before the output review; no user sees a change; the answer on the page is the successor card (not yet created; RR-0693).

#### Known traps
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

#### UNVERIFIED

- Whether a second chk3-binding-source ledger row for the same item is refused (fallback in C3).
- That report-schema --write, generate-surface-registry and target-files move nothing in C3.
- That round-240 and FE-65 stay unclaimed until the orchestrator claims them.
- That the measured size matches the GUESS.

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
- RR-0477 phone test now; batching rule adopted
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- (none)

## Prior reviews and lane reports
### task-500 (this task)
- docs/reports/lanes/2026-12-04/mcdb142/REPORT.md (lane report naming task-500)
### task-487 (dependency)
- docs/reports/reviews/task-487/FINDINGS-PLAN.md
- docs/reports/reviews/task-487/FOLD-CHECK.md
- docs/reports/reviews/task-487/GROUNDER-PLAN.md
- docs/reports/reviews/task-487/TRIAGE-PLAN.md
- docs/reports/reviews/task-487/seat-integration-1.md
- docs/reports/reviews/task-487/seat-reality-check-1.md
- docs/reports/reviews/task-487/seat-regression-1.md

## Dependencies
- task-487 McReport card 4: CoA answer and the neighbours' project cards, per option · status: BUILT
  final summary: Review round 1: 0 fixed, 0 task, 0 ruling, 3 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mcreport487/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mcreport487/TRIAGE.md

Landed (wf2/mcreport487): A0 ee817fddf (card note, field table), A1 c5a1e24db (prereg-MF-110-1.json, round 229), A2a 4669d4adc (selectNeighbours), A2b e35ef19fe (neighbourSettings, the seven key names and bounds, the operator's answers RR-0685 and RR-0686 as family and pattern data), A3 c67aebc19 (migration 338, the seven seed rows in MaxBLD Report, generator list, registry, report-field inventory, tests), 5ff4923c5 (Rule 13 scorecard refresh, row 1 only), 0c52067de (round 1 records). Every code commit went through the real hooks, red then green; station PASS on 5ff4923c5 (~/Buildo-scratch/push-station/pass/5ff4923c54f8b98ed553502cccde2ce9e1bb1af4.pass). Migration 338 is WRITTEN, NOT APPLIED: the orchestrator's test-stack rehearsal of job MF110-338 (job files in the lane folder s2/jobs, j338.zsh pinned to c67aebc19) and the operator's typed GO on dev are owed. The page half (wiring into the report read and page, acceptance #1's display and the rendering of #2) moves to a new card (RR-0691); acceptance #1 and #2 stay open for it.
