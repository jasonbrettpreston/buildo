---
id: TASK-570
title: >-
  McAdopt data card: the houseplex pitched-roof height when the main wall limit
  does not apply, each reading tested against the answer keys first (MB-122;
  RR-1324, RR-1325)
status: BUILT
assignee:
  - '@lane-mcbylaw570'
created_date: '2026-12-23T01:43:00Z'
updated_date: '2026-12-23T21:05:00Z'
labels:
  - LANE-ENGINE
  - McBylaws
  - McAdopt
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-570/GROUNDER-PLAN.md
  - docs/reports/reviews/task-570/seat-integration-1.md
  - docs/reports/reviews/task-570/seat-reality-check-1.md
  - docs/reports/reviews/task-570/seat-regression-1.md
  - docs/reports/reviews/task-570/TRIAGE-PLAN.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mcbylaw570/REPORT.md
  - docs/reports/lanes/2026-12-23/mcbylaw570/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mcbylaw570/TRIAGE.md
  - docs/reports/red-evidence/MB-122/teststack-counts.md
  - docs/reports/lanes/2026-12-23/mcbylaw570/GROUNDER-2.md
type: build
ordinal: 241210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Why: the field check of 2026-12-22 found the pitched-roof height fit (height_fit_pitched_m) filled on only 332 of the 1,921 stored houseplex lots; the detached house has it on 1,901. On 1,368 houseplex lots it is refused with the reason condition_unknown:unlimited_or_unregulated_in_comparison: the roof allowance row (scripts/seeds/bylaw/layer3-catalogue.json:379) reads the main wall height limit, which for these lots is a ruled not applicable (Spec 69a M-190: an RM houseplex has no main-wall cap), and the comparison (scripts/analysis/bylaw/evaluate-l3.mjs:204, :331) refuses any operand that is not a number. No card owned it. task-495 proved the pitched fit on five golden houseplex lots only. Operator ruling RR-1340 now decides the reading: reading (b). The data check of 2026-12-23 (~/Buildo-scratch/lanes-20261222/card570/DATA-CHECK-P3.txt) found the 1,368 lots are 1,366 RM and 2 RT, that roof_pitch_a is stored not applicable on all of them (so reading (a) has no pitch source), and that no answer key, CoA application or permit gives a roof form with a height.

What: build reading (b), ruled by the operator in RR-1340. Where the by-law gives a houseplex lot no main wall height limit and sets an overall height limit, the pitched-roof peak is the overall height limit less one storey height (ceiling minimum plus floor assembly, 2.512 m) for each wall storey not built. It is written as an edit of three catalogue rows: roof_allowance_pitched_m (the datum, with height_fit_pitched_m left unchanged because it already adds the allowance back), and main_wall_height_fit_pitched_m (the wall, so the report's peak and wall are a pair), plus one switchboard reading row with confidence and evidence and one register row. Where the main wall limit is a number, every row is unchanged. The stored pitched floor area and roof_pitch_a stay as they are. Before any edit the readings are run on the answer keys and the result table is committed: (b) in full on every key, (c) as today's red output, (a) once as a finding (no pitch source). A key that (b) contradicts stops the card and goes to the operator.

Ruling: RR-1324, operator, verbatim: "Also I don't want to lost the real databse gaps - can we add a card for this as part of the adoption process - this would also use another lane.  We need a better understanding of this - ie renovations - did all teh cards from this increment run.  etc. Mcincrement,McBylaws and McProof - completely different process. These have to be fixed - how- when etc." RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name" RR-1325 accepted this card in these words: "1. By-law card, new, small: the houseplex pitched-height rule. It needs a by-law reading tested against the answer keys first." RR-1221: nothing is cut. RR-1238: sized at registration. RR-1326, operator, verbatim: "Why doesn't a real lot have both roof types - they can build either in all cases." RR-1340, operator, verbatim: "2. definitely b", answering which reading of the pitched-roof peak holds on the 1,368 houseplex lots (1,366 RM, 2 RT) where the by-law sets an overall height limit and no main wall height limit: (a) keep the wall-plus-rise formula, (b) the peak is the overall height limit less any dropped storey, (c) no pitched option on these lots. RR-1221: nothing is cut. RR-1238: sized at registration.

Not in scope: the undecided by-law cells that need the Layer 2 resolver (the design-option cells and the front-yard chain, McBylaws queue rows near :43-44), which keep their own queue rows; any dev database write; the recompute (task-571); the report page and the report schema (their bindings, ids and units do not change); the 6 RM not buildable lots, the 207 RD lots refused for no cited rafter span and the other 8 houseplex lots refused for their own reasons, which stay as they are (different causes, not the main wall limit); Spec 69a M-499 text (a Layer 2 storage statement; this card adds a dated note, no text change); roof_pitch_a (stays not applicable).

Size at registration (RR-1238), re-priced 2026-12-23 at the plan fold (Plan-Grounder-H4 D8, RR-1358): expected about 212,000 bytes of review diff, high about 234,000, stop 240,000. R 55,200, D 46,100, G 34,600, F 44,000. Earlier figures 192,000 / 212,000 / 215,000.

Ids (claimed in ~/Buildo-scratch/ids): MB-122, MF-160, M-521; at launch round-302, round-303, round-loop1-96. Queue: the McBylaws queue (MB-122) and the McFrontend queue (MF-160, the report declaration and its goldens move by one seed-hash line); both rows are written at launch.

Source: the field check and the trace of 2026-12-22 (~/Buildo-scratch/lanes-20261222/field-db-check/FIELD-DB-CHECK.txt, GAP-TRACE.txt) and the ruling of Gap-Grounder-R7 (~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt). Database counts below are the trace's and were not re-run by the grounder.

Files: scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/fixtures/layer3/increment-5/fitted-pitched.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, src/tests/property/pitched-peak-height-limit.property.test.ts, src/tests/mcbylaws-conflicts.logic.test.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/133_bylaw_handbook.md, docs/specs/01-pipeline/122_split_manifest.json, docs/specs/00-architecture/00_system_map.md, scripts/analysis/bylaw/_schema/bylaw-rule-map.json, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-122-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-122-2.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-160-1.json, docs/reports/panels/MB-122.json, docs/reports/panels/MF-160.json, docs/reports/red-evidence/MB-122/, docs/reports/loop-records/1/round-96.json, docs/reports/reviews/task-570/, backlog/decisions/decision-371 - RR-1340-*
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The rule is quoted with file:line in the plan: RR-1340 (MORNING-DECISIONS.md:7290, the verbatim line; :7289 is its heading), Spec 69a M-190 (:315), M-186 (:305), M-183 (:300), M-461 (:610), M-478 (:627), M-481 (:630), M-499 (:648), M-475 (:624), M-201 (:343) and the dated-note row form of section 1a (:136-141, precedent :697-704); evaluate-l3.mjs:77-78 (arith passes an open operand), :115-116 (min passes an unlimited or unregulated operand), :202-204 (compare refuses a non-number; the refusal is :204), :331 (not applicable reads as unregulated), :349-354 (an absent target is a refusal unless optional), :494-500 (readRegulated; :498-499 return false for unlimited, unregulated and an optional absent); the three catalogue rows (layer3-catalogue.json:379, :385, :387) and the fitted-family texts (:236); and the McBylaws queue :107 (Process 1; the plan names it by its words, standard B8).
- [x] #2 Before any edit, reading (b) is run on every answer key: the golden-25 lots (the six RM lots first), the five example lots, fitted-pitched.json, the CoA expected sets and the real CoA decisions on the affected lots, and the edge inputs (not applicable, unregulated, unlimited, undecided, absent, no overall limit, a dropped storey, 4-storey lots). Reading (c) is the red run on the parent and reading (a) is shown once as open (no pitch source). The result table is committed with the query that finds the affected lots.
- [x] #3 The pitched peak is never above height_max_m, proven by a test independent of the catalogue (H - dropped x 2.512), and (b) contradicts no answer-key lot. If a key contradicts it, the card stops and the operator is asked in his terms; it does not fall back to (c).
- [x] #4 The switchboard reading row reading:pitched_peak_at_overall_height_limit has id, ruling (RR-1340), reason, confidence (medium) and evidence, and the switchboard confidence test is green with the new reading count.
- [x] #5 The changed rows are proven by tests that are red before the edit and green after, on the real hooks; every existing key line and every regulated lot is byte-unchanged; the regulated-lot differential test reproduces the stored peak; gfa_* rows and roof_pitch_a do not move.
- [x] #6 The affected lots are counted by reason before and after on the test stack, read-only, with one test-stack-only run in a job folder outside the repo; no dev write. Predicted: 1,368 lots move to computed on height_fit_pitched_m, roof_allowance_pitched_m and main_wall_height_fit_pitched_m, with peak = height_max_m on each; the other houseplex rows do not move.
- [x] #7 RR-1340 is recorded verbatim in the new register row M-521, a decision-log entry (backlog/decisions) and the switchboard evidence; M-461 and M-499 each carry a dated note as a separate dated-note row below the table (Spec 69a section 1a, M-246 form, 69a:136-141), their own text unchanged and no long row rewritten.
- [x] #8 The two named non-changes are tested and reported: the stored pitched floor area equals the flat floor area by the formula, and roof_pitch_a stays not applicable (RM) or unregulated (RT).
- [x] #9 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [x] #10 M2: not applicable on this card, with the reason: its commits change no stored value, golden value, binding, part or text of the page (the goldens move by one seed-hash line). The report draws the new peak and wall only after the recompute of task-571, which carries M2 (its acceptance #8).
- [x] #11 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [x] #12 M4: not applicable, no report binding is added or changed by this card.
- [x] #13 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected) and what it reused.
- [x] #14 M6: the integration seat and the reality-check seat answers are on record as finding lines, each ruled by the grounder.
- [x] #15 M7: no mock page file, mock-only text or trial data is in the diff.
- [x] #16 The fitted-family own texts for height_fit_m and main_wall_height_fit_m (layer3-catalogue.json:236) are edited so they are true on the (b) lots; the family test F4 and the catalogue pin stay green.
- [x] #17 No guard is added for an unlimited pitched peak (no overall limit with a numeric storeys cell) or for a wall above the peak (no new word, RR-1329). Both are tested (E7; wall is at most the peak and the peak at most height_max_m on every computed case) and counted on the test stack. A count above 0 for either stops the card for the operator, one item, in his terms.
- [x] #18 The M-201 gap is reported, not fixed: the test-stack run counts unlabelled RM houseplex lots by stored height_m (M-201, 69a:343, RATIFIED, lock src/tests/bylaw-m201-rm-houseplex-height.logic.test.ts, is already ruled, so no new ruling is needed).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-570-v3 (task-570, MB-122 with MF-160, lane mcbylaw570; planner read-only at wf2/board 35733fc7c, 2026-12-23; v2 plus the one fold of Plan-Grounder-H4: D1 to D9 and every CONFIRMED finding)
Ticket: MB-122 · lane mcbylaw570 · stage plan
Rule: RR-1340, operator, verbatim (MORNING-DECISIONS.md:7290), quoted in section 1.
Scope: three catalogue rows, two fitted-family own texts, two audit why texts, one switchboard reading row, one register row and two dated-note rows, one property test, the tests and the files their writers move.
Done-condition: acceptance #1 to #18 each met with its evidence (section 17); suite green on the tip through the real hooks; test-stack counts recorded; no dev write.
max_fix_rounds: 2
Domain: Backend/Pipeline. Execution provider: claude.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 7: every count or list pin moves in C2 only (P1 :94-97 titles and counts, P2 count line, switchboard length, slices and ids[218] in two tests, reading count, two seed hashes); none moves twice.
2: applies, section 8: every generated output is on the Files line with its writer and check (handbook, rule map, table_version outputs, report declaration, report and page goldens, landing sample).
3: applies, section 7: commit messages name the new register row and the OWED design-option row in words; C0a and C0b cite no id at all; only prereg-held ids appear later.
4: applies, sections 1 and 13: every line cite was read at 02c041cef and re-read at 35733fc7c; no commit between them touches scripts/, src/, mobile/, migrations/ or docs/specs/.
5: not applicable, no page-table key is added or removed; the declaration moves only by its seed-input hash line.
6: not applicable, the card adds no file under any chk3 component glob; it adds no component at all.
7: applies, sections 6 and 13: every red test and every exact-list or count pin was found by grep and is on the Files line or named not changed.
8: applies, section 2: the switch reads the Layer 2 cell main_wall_height_m of the pitched run (l2Options.runs.pitched over l2), a number only where the by-law sets a wall limit; the (b) branch reads the height_m cell through height_max_m.
9: applies, section 8: the report goldens are rewritten by report-capture.ts, the page goldens and the landing sample by report-page-capture.ts; each carried-over member keeps its writer.
10: applies, section 0: the Files list is written once, in the Description; no plan line starts with it.
11: applies, section 7: the loop round record is written once, last, in C4 (round-96).
12: not applicable, no UI change: no component, page, layout or breakpoint is touched by this card.
13: applies, section 3.5: the lots that stay not evaluated keep their existing words; the page shows Not yet evaluated (standard rule 6); no new word.
14: applies, section 15: the carried items of the scope ruling, Choice-Grounder-R3 and Plan-Grounder-H4 are in the plan or its not-built list.
15: applies, section 14: docs/specs/02-web-admin/mcadopt-standard.md is applied whole: both seat questions, checklist A1 to F1 with result lines, M1 to M7.

Failure paths
null: applies, section 3.4 and T5 E4, E10: a missing main wall or height cell is not optional on these rows, so readL2 returns missing_input:absent_target and the rows stay not evaluated; they never take (b).
link expired: not applicable, the card has no link, token or signed address anywhere; it changes seed rows read from disk.
request fails: not applicable, no network request is made; the step reads committed seed files and stored Layer 2 cells.
row absent: applies, T5 E4, E8 and E10: an absent wall or height cell refuses with missing_input:absent_target; an open storeys limit refuses terminal_not_allowed.
user not entitled: not applicable, a catalogue row has no user or entitlement path; entitlement lives in the report API, untouched.
Reduce Motion: not applicable, no animation or motion code is touched; the card changes by-law rows and their tests only.
read error: applies, T5 E3, E11 and section 3.4: an undecided wall or height cell returns its own not-evaluated reason through regulated(); validateCatalogue (P7) refuses a malformed row.

Database: adds no table, the card edits three seed rows, two family texts and two audit texts and adds one seed switch; stored rows move only in task-571's recompute on the operator's typed GO.
Ids claimed: MB-122, MF-160

## 1. Rules quoted first

## RR-1340 (2026-12-23, operator ruling: the pitched peak where the by-law limits overall height but not wall height)
Ruling: RR-1340 "2. definitely b"
MORNING-DECISIONS.md:7290 is the verbatim line; :7289 is its heading. Asked (:7291): (a) keep the wall-plus-rise formula; (b) the peak is the overall height limit, less any dropped storey; (c) no pitched option on these lots.

## RR-1326 (2026-12-22, both roof types on every lot)
Ruling: RR-1326 "that is accurate - it should read what the lot can deliver - however, we assume if its not a vacant lot that an existing house has 6 removation options. Why doesn't a real lot have both roof types - they can build either in all cases. please explain."
MORNING-DECISIONS.md:7206, the whole verbatim line.

## RR-1221 (2026-12-20, nothing is cut)
Ruling: RR-1221 "we need to work all this work"

## RR-1238 (2026-12-21, no split after the plan)
Ruling: RR-1238 "seperating a card after the plan"

## RR-1329 (2026-12-22, reuse)
Ruling: RR-1329 "re-use existing components"
Binding reading: no new operator, evaluator edit, refuse word, grammar change, guard or component.

## RR-1327 (2026-12-22, the recompute)
Ruling: RR-1327 "1 yes 2 yes 3 yes"
Item 3 rules the storage line yes for task-571's job only.

## RR-1324 and RR-1325 (2026-12-22, the card exists, as a McAdoption card)
Ruling: RR-1324 "can we add a card for this"
Ruling: RR-1325 "ensure they are listed as Mcadoption cards"

## RR-0544 (2026-11-28, larger cards)
Ruling: RR-0544 "we also creating larger cards/tasks. This works better with out process so keep that in mind."
MORNING-DECISIONS.md:2809 (heading :2808); cited by the scope ruling for the three-row scope and the peak and wall pair.

## RR-1292 (2026-12-22, move on a grounded, reversible recommendation)
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree- we shouldnt be waiting for me"
MORNING-DECISIONS.md:7062 (heading :7061).

## RR-1311 (2026-12-22, the decision model)
Ruling: RR-1311 "keep with our decision model - make the decision - inform me and make it reversible"
MORNING-DECISIONS.md:7158 (heading :7157). RR-1292 and RR-1311 are the authority of every orchestrator decision here (the Spec 133 cap, the size line, item P1); none is an operator ruling, each carries its undo.

RR-1341 (MORNING-DECISIONS.md:7294) is an orchestrator decision list, not a ruling; the card's size line supersedes its item 4. Choice-Grounder-R3 (~/Buildo-scratch/lanes-20261222/card570/CHOICE-GROUNDER-R3.txt) ruled K1 to K8 and N1 to N7 (section 15). Plan-Grounder-H4 (docs/reports/reviews/task-570/GROUNDER-PLAN.md) ruled D1 to D9 and every plan finding; this v3 folds each CONFIRMED ruling.

Register (docs/specs/01-pipeline/69a_mcbylaw_register.md, at 02c041cef, re-read unchanged at d223a4784 and 35733fc7c):
- M-190 (:315): "The main-wall family is mapped by provision; an RM houseplex has no main-wall cap"
- M-186 (:305): "An RT building's walls rise to the height limit; no flat-roof setback and no dormer rule apply."
- M-183 (:300): "An exemption that removes every candidate answers" (the RM houseplex exemption that leaves no wall cell)
- M-201 (:343): "An unlabelled RM lot gives a houseplex 12.0 m (verified review finding)." RATIFIED 2026-10-18; lock src/tests/bylaw-m201-rm-houseplex-height.logic.test.ts.
- M-461 (:610): "The pitched roof is taken at the steepest pitch the height limit allows, capped in R by the stored roof slope cap." Its OP-1 flat-or-shallow threshold and Q-T61 (a) sit in the same row.
- M-478 (:627): "Where a roof row's stored height is below its main-wall limit, the wall limit is not binding and the walls are bounded by the height"
- M-481 (:630): "carries a confidence (high, medium, medium-low or low) and an evidence pointer"
- M-475 (:624): "Layer 3 never reads `not_evaluated:no_candidate` as unregulated."
- M-499 (:648): "the RM houseplex no-candidate cells are re-stored as unregulated by absence (no pitched RM option)"
- M-520 (:703): "The fitted house has seven catalogue rows, not four"
- M-246 (:410): "A dated note may be appended inside a row's status cell" (the in-row form; the separate-row form is section 1a).
- Section 1a (:136-141): "A dated note on a row above is a row below whose first cell is empty and whose text starts `*Dated note <date> (M-n; <source>):*`." Precedent rows :692-702 and :704 (the :704 note is task-495's, MB-116, the same kind of pitched-row card).
- M-404 (:552), M-425 (:573), M-459 (:608), M-477 (:626), M-240 (:404): the S-1 storey arithmetic, the disclosed maximum, storeys under the wall limit, the attic datum, absence per target.
- The Phase 2 design-option storage row (69a :542) reads OWED; it is named in words only.
Evaluator (scripts/analysis/bylaw/evaluate-l3.mjs, at 02c041cef, re-read unchanged at d223a4784 and 35733fc7c): :77-78 arith passes an open operand; :115-116 min passes an unlimited or unregulated operand (max at :119-120); :202-204 the compare, its refusal at :204 condition_unknown:unlimited_or_unregulated_in_comparison (today's on the 1,368 lots); :207 the compare rounds at 9 places; :228 and3 is lazy; :331 not_applicable reads as unregulated with na; :349-354 an absent target is soft only when optional, else missing_input:absent_target (:354); :494-500 readRegulated, :498 returns ne or nb as it stands, :499 false for unlimited, unregulated and absent; :544-545 if returns an undecided condition as it stands.
Rows (scripts/lib/compute/maxbld/rows.js, at 02c041cef, re-read unchanged at d223a4784 and 35733fc7c): :98 a read row's readings are inherited; :113-114 a row's own reading is one static string; :186 unlimited shapes to status unlimited; :187 not_applicable to not_applicable; :368 optional_targets is read from the row; :423 a terminal refuse row refuses unlimited or unregulated.
Catalogue (scripts/seeds/bylaw/layer3-catalogue.json, at 02c041cef, re-read unchanged at d223a4784 and 35733fc7c): :153-154 the audit entries pitched_fitted_height_above_max and pitched_fitted_main_wall_above_max (audit indices 13, 14); :236 fitted_family; :244 height_max_m = l2(height_m); :245 storeys_max; :249 the wall_storeys revision under reading:rm_houseplex_no_main_wall_limit; :254 half_span_a_m; :255 roof_pitch_a; :264 gfa_pitched_a_m2 (the threshold test regulated(pitched_roof_slope_min) and roof_pitch_a below it); :379 roof_allowance_pitched_m, :385 height_fit_pitched_m, :387 main_wall_height_fit_pitched_m.
Switchboard (scripts/seeds/bylaw/switchboard.json, at 02c041cef, re-read unchanged at d223a4784 and 35733fc7c): 218 rows (indices 0 to 217); :29 reading:rm_houseplex_no_main_wall_limit (medium); :199 reading:pitched_fit_kept_slope (medium); :200 reading:pitched_fit_attic_recount (medium-low).
Process 1, Quote the rule first (R-IZ (2)). Recipe: docs/specs/00-architecture/08_agents.md:523-543 (MCINC-1 to MCINC-8).

## 2. What the rows do today
- roof_allowance_pitched_m today is the 3.1 text with its inner if(regulated(main_wall_height_m); X; Y) replaced by X; main_wall_height_fit_pitched_m today is the 3.3 text with its innermost if(regulated(main_wall_height_m); X; Y) replaced by X.
- height_fit_pitched_m (unchanged) = if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(height_m) and lv(s2_first_floor_above_grade_m) + wall_storeys_fit_pitched × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m) + roof_allowance_pitched_m > height_max_m; refuse(fitted_height_above_max); lv(s2_first_floor_above_grade_m) + wall_storeys_fit_pitched × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m) + roof_allowance_pitched_m))
- Data source of the switch (trap 8): the pitched run's Layer 2 cell main_wall_height_m (cellOf reads l2Options.runs.pitched over l2): not_applicable on an RM houseplex (10.80.40.10(2), M-190), unregulated on RT (M-186). readL2 gives {unregulated, na}; arith passes it; the allowance is stored not_applicable (RM) or unregulated (RT); roof_pitch_a is open too; height_fit_pitched_m meets the open value at :204 and stores not_evaluated condition_unknown:unlimited_or_unregulated_in_comparison.
- The data check of 2026-12-23 (dev, read-only, rows stale at catalogue_sha 0f006042313a, not re-run by the grounder; it printed no host line, so the lane's C1 run prints host and current_database()): 1,368 lots, 1,366 RM and 2 RT; heights 10 m on 1,355, 12 m on 7, 11 m on 4, 10.5 m on 2; storeys 3 on 1,357, 4 on 11; gfa_pitched_m2 equals gfa_flat_m2 on all 1,368. Where the wall cell is a number the rows compute (332 lots: 330 at the height limit exactly, 2 RD lots at 2.51 m under it; the DATA-CHECK-P3 Q3 table, whose prose 329 is a slip).
- Settings (scripts/seeds/logic_variables.json): s1_ceiling_min_m 2.3, s1_floor_assembly_m 0.212, s2_first_floor_above_grade_m 0, so c + f = 2.512.

## 3. The change
3.1 roof_allowance_pitched_m, new expression (exact):
if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(main_wall_height_m); l2(main_wall_height_m) − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m) + roof_pitch_a × half_span_a_m; height_max_m − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m)))
Other fields: reading becomes reading:pitched_peak_at_overall_height_limit; rules gain M-190, M-186, M-478, RR-1340 and the new register row id; clauses gain 10.80.40.10(1) and 10.60.40.10(1) (the height limit read on the (b) branch).
3.2 height_fit_pitched_m: unchanged (expression, reading kept_slope, rules); it adds the allowance back, so it carries (b) by inheritance.
3.3 main_wall_height_fit_pitched_m, new expression (exact; the guard text is unchanged and an inner if is nested in its else branch):
if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(main_wall_height_m) and l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); if(regulated(main_wall_height_m); l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)); lv(s2_first_floor_above_grade_m) + wall_storeys_fit_pitched × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m))))
Other fields: reading becomes reading:pitched_peak_at_overall_height_limit; rules gain M-190, M-186, RR-1340 and the new register row id.
The family test's pitched-member guard (tagged(): no gfa_flat_m2 or gfa_max_m2 token, the pitched design option and types, an on formula switch) holds for both new texts (read).
3.4 Branch behaviour:
- wall cell a number: regulated() is true, the old text runs, value byte-unchanged (T6).
- not_applicable (RM), unregulated (RT), unlimited: regulated() is false (:499) and (b) runs; in the wall row the guard's and3 stops at the false (:228) and the inner if takes (b).
- undecided or malformed cell: regulated() returns ne (:498), if returns it (:545); the three rows keep the cell's own reason (M-475).
- absent cell: no edited row nor the :249 revision lists main_wall_height_m in optional_targets (rows.js :368), so missing_input:absent_target (:354); (b) is not taken.
- ridge b leads: the outer refuse runs first, unchanged.
- no overall limit: with the storeys cell open, storeys_max refuses terminal_not_allowed (rows.js :423); with a numeric storeys cell the allowance is unlimited (:77-78) and the peak status unlimited (rows.js :186). No guard; tested (E7), counted (q2); above 0 stops the card for the operator (acceptance #17).
- height cell absent or undecided on the (b) branch: the three rows stay not evaluated (E10, E11).
- wall above the peak: impossible whenever height_storeys is not numeric (n ≤ storeys_max = floor((H − s2 − f − parapet) ÷ (c + f)), so peak − wall ≥ parapet ≥ 0); no guard; tested (T2, T18), counted (q3).
3.5 Words: no new refuse word, no vocab edit. Lots that stay not evaluated keep their existing word; the page shows Not yet evaluated.
3.6 The reading row, appended at index 218 after the last switch, so no slice before 218 shifts:
{"id":"reading:pitched_peak_at_overall_height_limit","kind":"reading","state":"on","ruling":"RR-1340; M-190; M-186; M-478; M-481; M-521","reason":"where the by-law gives a lot no main wall height limit and sets an overall height limit, the pitched peak is the overall height limit less one storey height (ceiling minimum plus floor assembly) for each wall storey not built and the main wall is the stack of the built storeys; no roof pitch is read or stored; where a main wall limit applies the kept slope (reading:pitched_fit_kept_slope) holds and the figures do not change","confidence":"medium","evidence":"RR-1340 (MORNING-DECISIONS.md:7290, operator, verbatim: 2. definitely b) and RR-1326 (MORNING-DECISIONS.md:7206); M-190 (69a:315, no main-wall cap for an RM houseplex), M-186 (69a:305, RT has no main-wall rule), M-478 (69a:627, the walls bounded by the height); M-461 (69a:610) and M-477 (69a:626) for the regulated branch; the data check of 2026-12-23 (task-570): the kept-slope formula returns the height limit on 330 of 332 computed lots and 2.51 m under it on 2; 0 of 210 RM multiplex CoA applications give a roof form; raise with CoA-wide RM houseplex notices that give a roof form (examiner Q8(a))"}
The ruling field names M-521 (a file field, not a commit message). The evidence cites no confidence-register line C8 to C19 (D5 at bylaw-switchboard-confidence.logic.test.ts:103-110).
3.7 Reading inheritance (N1, ruled: the default): reading is one static string per row (rows.js :113-114). On every lot the allowance and wall rows list reading:pitched_peak_at_overall_height_limit in place of reading:pitched_fit_kept_slope, and the peak row lists both. Status, value, reason, flags and clauses of every row on every regulated lot and every key line are byte-unchanged (T6, widened to compare flags and clauses); the stored switches lists are the one named exception (N1, a decision under RR-1311, reversible: set the two reading fields back). The shown confidence word is the weakest reading word (project.ts:531) and both readings are medium, so it does not change.
3.8 Algebra. Let n = min(wall_storeys; storeys_max), w = wall_storeys_fit_pitched, H = height_max_m, c + f = 2.512, s2 = 0, f = 0.212.
- allowance A = H − n × 2.512 − 0.212 − 0; peak = s2 + w × 2.512 + 0.212 + A = H − (n − w) × 2.512; wall = s2 + w × 2.512 + 0.212; peak − wall = H − n × 2.512 − 0.212 (the same rise for any w).
- w ≤ n by the wall-storeys row's own refuse, so peak ≤ H; the height guard compares at 9 places (:207), so floating noise does not refuse; the audit pitched_fitted_height_above_max stays 0. By the wall_storeys revision (:249), n = storeys_max on these lots.
- Six golden RM houseplex cases (n = w = 4): peak 12, 11, 12, 11, 11, 11 (A0179, A0289, A0399, A0457, A0461, A0562); wall 4 × 2.512 + 0.212 = 10.26. One dropped storey on A0289 (w = 3): peak 8.488, wall 7.748.
- The 1,368 lots (no storey dropped in stored data): peak = H; wall 7.748 on 1,357 lots and 10.26 on 11; rise 2.252 (10 m, 3 storeys), 2.752 (10.5 m), 1.74 (12 m, 4 storeys), 0.74 (11 m, 4 storeys).
- Every test and query compares peak, wall and allowance to 1e-9, never by equality (the 3-storey wall is 7.747999999999999 and the allowance 2.2520000000000002 in doubles); count queries round at 9 places as the compare does (evaluate-l3.mjs:207); T3 key lines use tolerance_m; 7.748 in sections 3.8 and 11 and in T5 E5 is a rounded display value.
3.9 The two fitted-family own texts (layer3-catalogue.json:236, fitted_family.pitched.own; N5 ruled: edit), exact new strings:
- own.height_fit_m: "the flat text with wall_storeys_fit_pitched for storeys_fit and the roof allowance for the parapet: the peak at the kept slope where a main wall limit applies, and the overall height limit less the storeys not built where none does (RR-1340)"
- own.main_wall_height_fit_m: "the main wall limit lowered by the storeys not built (RR-0708 ruling 1: the slope is kept and the peak lowered); where no main wall limit applies, the built storeys stacked (RR-1340)"
F4 pins no own text (section 13, K10); T17 locks the new texts.
3.10 The three types. Rows :379, :385 and :387 serve detached_house, detached_houseplex and house_with_secondary_suite, and (b) is chosen by the wall cell alone, as the wall_storeys revision (:249) already does for all three. The wall cell is open on RT lots for every type (ABS-2, absence-rulings.json:62; M-186) and wherever it is unlimited, so the other two types move on RT lots and open-cell lots only. No restriction is added (RR-1329). T5 gains E1d and E1s: the RT form (wall cell unregulated) on detached_house and on house_with_secondary_suite, expected (b) as E1. q1, q2, q3, q4 and the before/after differential run for all three types. The prediction names the non-houseplex rows that move: all three fields on RT lots, detached_house and house_with_secondary_suite. Any non-houseplex row outside that set that moves goes to a grounder. The count of non-houseplex rows that move goes to the operator as one item at C3 (RR-1340 was asked on houseplex lots).
Decided (pending operator item P1, a decision under RR-1311, the default built): (b) stays on all three types. If he says no, the two other types go back to refusing by one data edit, a type guard in the three expressions or houseplex-only row copies, each needing his word under RR-1329; the claim then reads other rows do not move. The lane does not revert at C3; it stops and asks. Unverified: how many detached_house and suite rows sit on RT lots (the C1 q1 run counts them).
3.11 The two audit why texts (layer3-catalogue.json:153-154, audit indices 13 and 14, outside the P7 parent slice 0 to 7): the why of pitched_fitted_height_above_max (:153) reads: the height to the peak never exceeds height_max_m (at the kept slope where a main wall limit applies, and as height_max_m less the storeys not built on the (b) branch); the why of pitched_fitted_main_wall_above_max (:154) reads: never exceeds l2(main_wall_height_m) where that limit applies; on the (b) branch the wall is the built storeys stacked and is counted against the peak (q3); both refused and counted, never clipped (0 of 75 golden cases). The audit counts do not change, T16 P6 (it reads kinds, not whys) stays green and the catalogue sha re-pin already moves.

## 4. Register text plan (lands in C2 with its tests and red evidence, B4)
4.1 Spec 69a, one new row M-521 appended after the last line (:704, the task-495 dated-note row), in the section 1a table. Title: Where the by-law sets an overall height limit and no main wall height limit, the pitched peak is that limit less one storey height for each wall storey not built, and the pitched main wall is the stack of the built storeys (reading b). Body: the operator ruling verbatim (RR-1340, MORNING-DECISIONS.md:7289-7290; the three readings as asked at :7291; RR-1326 verbatim, :7206); decision-371 (backlog/decisions, RR-1340; the card's decision file, acceptance #7); the three rows and their new expressions by row id; the two family texts and the two audit whys; the reading row, medium, with its raise condition; on regulated lots the allowance and wall rows list the new reading in place of kept_slope, and on (b) lots the peak row keeps its own kept_slope label (labels under N1); the three types (3.10); the edge rules of 3.4 (undecided and absent stay not evaluated; ridge first; regulated lots unchanged; no guard for an unlimited peak or a wall above the peak, both counted); the flat-or-shallow threshold text of 4.3; the two dated-note rows that follow are M-499's and M-461's, placed after M-521 on purpose. Enforced by: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts P8 (T1 to T11, T17) and src/tests/property/pitched-peak-height-limit.property.test.ts (T18). Conflict check (M-381 form): M-190, M-183, M-186 (M-186 and LC-20 state the RT limit; the (b) wall is the built storeys stacked, below it), M-240 (absence per target, ABS-7); M-461 (the pitch rule applies only with a wall limit, as M-478 says) and M-478; M-481; M-499 (read as its 4.2 note says; the Layer 2 option row is the OWED design-option row, named in words); M-520; M-404, M-425, M-459, M-477; M-475 (undecided stays undecided); M-201 (untouched; its gap is reported, acceptance #18). Status: RULED 2026-12-23, lock landed in its own commit.
4.2 Dated-note row for M-499, appended after the M-521 row (section 1a form; M-499's row :648 is not touched):
| | *Dated note 2026-12-23 (M-246, prior text kept; M-499 · MB-122 · McBylaws queue · lane mcbylaw570, task-570; RR-1340, operator, verbatim: "2. definitely b"):* Layer 3 now fits a pitched peak from the shared not-applicable cell and the overall height limit (reading b, M-521); this row's Layer 2 storage statement is unchanged. The words no pitched RM option describe the Layer 2 option cell only; Layer 3 now fits a pitched RM house under RR-1326 and RR-1340; the Layer 2 option row is the OWED design-option row. |
4.3 Dated-note row for M-461, appended after the M-499 note row (M-461's row :610 is not touched):
| | *Dated note 2026-12-23 (M-246, prior text kept; M-461 · MB-122 · McBylaws queue · lane mcbylaw570, task-570; RR-1340, operator, verbatim: "2. definitely b"):* the steepest-pitch rule applies where a main wall limit exists; where none applies the pitched peak is the overall height limit less one storey height for each wall storey not built (M-521). The flat-or-shallow threshold of M-461 (OP-1, Q-T61 (a)) is not read by reading (b). Where pitched_roof_slope_min is open (RM houseplex, RT) the pitched form was already offered before this card (gfa_pitched_m2 is computed on all 1,368 lots). Where a numeric threshold is stored the form still refuses, because roof_pitch_a is open and the compare refuses (edge E12 plants a numeric pitched_roof_slope_min on A0289 houseplex and expects the three rows not evaluated). |
The two note rows sit after the M-521 row on purpose, as the pooled tail notes at :692-702 and :704 do; the register parser (bylaw-register.mjs:159) and the handbook count them as M-521's notes, so Spec 133 shows +2 dated notes under M-521 and none under M-461 or M-499, and the numstat +4/-3 and +15/-0 include them. Each note names its own row id first. M-521's row says so in words. Cell layout as the :704 row; no long row is rewritten (acceptance #7).
4.4 Spec 78 P5, dated note 2026-12-23 beside the kept-slope reading note: the (b) branch of the two rows, the family texts, the reading row, the three types, the predicted 1,368 lots, and task-571.
4.5 Spec 133 is regenerated (node scripts/generate-bylaw-handbook.mjs --write), never hand-edited; the writer also writes scripts/analysis/bylaw/_schema/bylaw-rule-map.json. Spec 133 is 139,949 bytes against a cap of 140,000 (docs/specs/01-pipeline/122_split_manifest.json, generated_size_caps 133). The cap is raised from 140,000 to 142,000 bytes by a reviewed hand-edit. The new why records the arithmetic: the regenerated size measured at C2 by --write, rounded up to the next 1,000, plus 1,000; M-521's handbook entry is the only growth, shown by the changed-line check (numstat +4/-3), so the generator copies no register text. If the measured size is over 141,000 the lane reports to a grounder (E2). max_lines stays 2400. The why is not an operator ruling; the authority is RR-1292 and RR-1311, pasted in section 1. spec133-bylaw-handbook.logic.test.ts:231-233 needs max_bytes between the file size and twice it; 142,000 is. Undo: revert the value and the why.
4.6 Card dated notes (backlog CLI, before the fold check): this fold's notes (acceptance #5 and #6 readings, the size line, two on task-571); during the lane, its findings only.

## 5. The result table, before any edit (acceptance #2), committed in C1
- Helper: the harness of increment5-fitted-pitched.logic.test.ts (rowsOf(lot, type, edit, s) at :30, seeds() from golden25-harness, R.runRow injection as at :115-124 and :280-293). Reading (b) runs on the parent through an in-memory seeds copy holding the section 3 text (B_ROWS); (c) is the parent's real output; (a) is run once (T11). No new script (RR-1329).
- Data: fitted-pitched.json gains b_table (one entry per golden case, 75) and b_edges (E1 to E12 with E1d and E1s). Columns: case, zone, key source, wall cell state, H, n, w, (c) today's status and reason of height_fit_pitched_m, (b) allowance, peak and wall, (a) result, verdict (unchanged, new value, stays not evaluated).
- Rendered record: docs/reports/red-evidence/MB-122/result-table.md, from b_table, b_edges and the C1 test-stack counts.
- Keys: golden-25 (75 cases; the six RM houseplex cases first; RD and R byte-unchanged); the five INC5-P lots (A0175, A0561, A0097, A0553 ridge refused, A0166 no footprint) unchanged; the 18 lines of fitted-pitched.json unchanged; bylaw-golden-lots (Layer 2 untouched; the no-limit basis only); the CoA expected sets (expected-172, expected-4d, cumulative, floors) hold Layer 2 variance verdict totals and none of the three fields (a grep of the four sets finds 0 at 35733fc7c), so a Layer 3 pitched peak cannot contradict them; permits give lower bounds only.
- Real decisions: A0289 approved 8.5 m under its 11 m peak. A0428 and A0497: (b) peak 11.00 m on each; the CoA variance rows read pending while the application decision is Approved (DATA-CHECK-P3 Q4); q6 reads coa_notice_variances and records required, proposed and state per lot; if a required height differs from the stored height_max_m (A0226/26EYK shows 9.5 required against 10 stored) the card stops as a key contradiction (D4). They are real-database lots, so they sit in the red-evidence record (q6), not in b_table.
- Edge inputs (on A0289 houseplex unless named): E1 wall cell unregulated (the RT form); E1d and E1s the same on detached_house and house_with_secondary_suite; E2 unlimited; E3 undecided (s not_evaluated, reason no_candidate, the real undecided Layer 2 word M-475 protects); E4 absent (deleted from l2 and the pitched run); E5 one dropped storey (wall_storeys_fit_pitched injected 3); E6 ridge b leads (gfa_pitched_m2 injected above gfa_pitched_a_m2); E7 height_m unlimited with height_storeys a number 4; E8 height_m unlimited with height_storeys not_applicable (as stored); E9 a numeric wall cell 7.5; E10 height_m absent; E11 height_m undecided; E12 a numeric pitched_roof_slope_min. 4-storey lots: the six golden cases (n = 4).
- STOP rule (acceptance #3): if a key line contradicts (b), the card stops and the operator is asked in his terms, one item; it never falls back to (c).
- affected-lots.sql, committed in C1 (SELECT only). Each shape is parse-tested by the lane at C1, read-only, on the test stack (127.0.0.1:55322, default_transaction_read_only on), host and current_database() printed, before any count is recorded; the planner had no database, so the plan panel reviews the text. The 1,368 census is the dev data check of 2026-12-23 above. Tables and columns: parcel_maxbld_scenarios parcel_id, building_type, field_id, status, value, reason, flags (migrations/309_parcel_maxbld_scenarios.sql:22-31; a value exists exactly on a computed row, :41; field ids are catalogue rows in long form, :6-7); parcels.id (migrations/011_parcels.sql:6), zoning_class (migrations/165_parcels_zoning_columns.sql:36), zoning_overlays (165:70; the keys height_overlay.applied and height_overlay.height_max_m are those Layer 2 reads, scripts/lib/bylaw-resolution.js:371-372); coa_applications application_number (migrations/009_coa_applications.sql:7), decision (009:13), zoning_dominant_parcel_id (migrations/166_permits_coa_zoning_columns.sql:51); coa_notice_variances application_number (migrations/252_coa_notice_variances.sql:38), item_ordinal (:39), decision (:42; pending allowed by migrations/284_coa_notice_values_batch_family.sql:36), target (:49), required_value (:52), proposed_value (:54), retired_at (:63).
```sql
SET default_transaction_read_only = on;
SELECT inet_server_addr() AS host, current_database() AS db, current_setting('default_transaction_read_only') AS ro;
-- q1
SELECT s.building_type, p.zoning_class, s.field_id, s.status, s.reason, count(*) AS n
FROM parcel_maxbld_scenarios s JOIN parcels p ON p.id = s.parcel_id
WHERE s.field_id IN ('roof_allowance_pitched_m', 'height_fit_pitched_m', 'main_wall_height_fit_pitched_m', 'roof_pitch_a', 'gfa_pitched_m2', 'gfa_pitched_a_m2')
GROUP BY 1, 2, 3, 4, 5 ORDER BY 1, 2, 3, 4, 5;
-- q1b, q2, q3, q4, q8 (a value is present only on a computed row; compares round at 9 places)
WITH f AS (
SELECT parcel_id, building_type,
  max(value) FILTER (WHERE field_id = 'height_fit_pitched_m') AS peak,
  max(value) FILTER (WHERE field_id = 'main_wall_height_fit_pitched_m') AS wall,
  max(value) FILTER (WHERE field_id = 'height_max_m') AS hmax,
  max(value) FILTER (WHERE field_id = 'half_span_a_m') AS span,
  max(value) FILTER (WHERE field_id = 'storeys_max') AS smax,
  max(value) FILTER (WHERE field_id = 'wall_storeys') AS ws,
  max(value) FILTER (WHERE field_id = 'wall_storeys_fit_pitched') AS w,
  bool_or(field_id = 'height_max_m' AND status = 'unlimited') AS h_open,
  bool_or(field_id = 'roof_pitch_a' AND status <> 'computed') AS pitch_open
FROM parcel_maxbld_scenarios
WHERE field_id IN ('height_fit_pitched_m', 'main_wall_height_fit_pitched_m', 'height_max_m', 'half_span_a_m', 'storeys_max', 'wall_storeys', 'wall_storeys_fit_pitched', 'roof_pitch_a')
GROUP BY 1, 2)
SELECT building_type,
count(*) FILTER (WHERE least(ws, smax) = w AND round(peak, 9) <> round(hmax, 9)) AS q1b,
count(*) FILTER (WHERE h_open AND smax IS NOT NULL) AS q2,
count(*) FILTER (WHERE round(wall, 9) > round(peak, 9)) AS q3,
count(*) FILTER (WHERE round(peak, 9) > round(hmax, 9)) AS q4,
count(*) FILTER (WHERE pitch_open AND span > 0 AND (peak - wall) / span < 0.1) AS q8
FROM f GROUP BY 1 ORDER BY 1;
-- q5
SELECT s.status, s.value AS stored_height_max_m, count(*) AS n, array_agg(p.id ORDER BY p.id) AS lot_ids
FROM parcels p JOIN parcel_maxbld_scenarios s ON s.parcel_id = p.id AND s.building_type = 'detached_houseplex' AND s.field_id = 'height_max_m'
WHERE p.zoning_class = 'RM' AND (COALESCE(p.zoning_overlays #>> '{height_overlay,applied}', 'false') <> 'true' OR p.zoning_overlays #>> '{height_overlay,height_max_m}' IS NULL)
GROUP BY 1, 2 ORDER BY 1, 2;
-- q6
SELECT a.application_number, a.decision AS application_decision, v.item_ordinal, v.target, v.required_value, v.proposed_value, v.decision AS variance_state, s.value AS stored_height_max_m
FROM coa_applications a
JOIN coa_notice_variances v ON v.application_number = a.application_number AND v.retired_at IS NULL
JOIN parcel_maxbld_scenarios s ON s.parcel_id = a.zoning_dominant_parcel_id AND s.building_type = 'detached_houseplex' AND s.field_id = 'height_max_m'
JOIN parcel_maxbld_scenarios r ON r.parcel_id = s.parcel_id AND r.building_type = s.building_type AND r.field_id = 'roof_pitch_a' AND r.status <> 'computed'
WHERE v.target IN ('height_m', 'main_wall_height_m')
ORDER BY 1, 3;
-- q7 (saved per run by psql -o into the job folder; the two files compared by diff outside the database)
SELECT parcel_id, building_type, field_id, status, round(value, 9) AS v9, reason, flags
FROM parcel_maxbld_scenarios ORDER BY 1, 2, 3;
```
- q1: counts by type, zone, field, status and reason for the six fields, taken in run 1 (C1 tree) and run 2 (C2 tree); the RT rows of all three types shown apart. q1b: lots where height_fit_pitched_m differs from height_max_m at 9 places; expected 0 where no storey is dropped. q2: height_max_m unlimited (= l2(height_m), :244) with storeys_max computed, which under an unlimited height means a numeric height_storeys cell (:245). q3 wall above peak; q4 peak above height_max_m. q5: unlabelled means the lot has no mapped height value (HT): the height overlay column (the lane reads it in information_schema; A0289 gets its 11 m from zoning_overlays.height_overlay), not the label string; q5 saves the lot ids with stored height_m and counts by stored height_m. q6: the variance rows against the stored height_max_m (stop as above). q7: for every parcel, building type and field outside the three fields, status, value rounded at 9 places and reason are equal in run 1 and run 2; the three fields differ only on the predicted set (no clauses column is stored; switches, trace and the shas are the named exceptions). q8 counts (b) lots whose rise (stored peak less stored wall) over half_span_a_m is under 0.1 and reports it with the result table; no stop, because the operator ruled the peak (RR-1340) and q8 discloses that ruling. Unverified: the stored threshold cell on these lots, which C1 reads.
- Customer outcome of an M-201 gap: on an unlabelled RM lot that stores 10 m where M-201 gives 12 m, the report goes from a dash to a plausible but one-storey-low peak and wall (10.00 m and 7.748 m on 3 storeys against 12 m and 10.26 m on 4); it is reported with the result record, not fixed here (acceptance #18); task-571 carries the dev count.

## 6. Tests (T1 to T18; red on the parent, green after, through the real hooks: pre-commit typecheck, lint and the related run; pre-push the full suite)
New tests sit in increment5-fitted-pitched.logic.test.ts, describe 'P8: reading (b), RR-1340', unless another file is named. A lock is green both ways.
T1 the six RM houseplex peaks from the cells alone. T1 reads n and w from a pinned literal table (A0179, A0399: n 4, w 4, H 12; A0289, A0457, A0461, A0562: n 4, w 4, H 11; E5: n 4, w 3, H 11), c and f from scripts/seeds/logic_variables.json (2.512 only as the pinned sum), H from cellOf(input, 'height_m'); each peak equals (1e-9) H − (n − w) × (c + f), never from a catalogue row. On all 75 cases and every edge with both numbers, peak ≤ height_max_m (1e-9), the bound read from the cell (acceptance #3). Red on the parent (condition_unknown). Plant: + lv(s1_parapet_m) on the (b) branch breaks the bound, red.
T2 the walls: the six are 10.26 (1e-9); on all 75 cases and every edge with both numbers, wall ≤ peak and 0 ≤ peak − wall ≤ H. Red on the parent (wall null). Plant: the (b) wall reading min(wall_storeys; storeys_max) for w, on E5, red.
T3 P1 key lines: fitted-pitched.json gains six lines (the RM houseplex cases; the two changed fields derived by hand as in 3.8, the others copied from the parent run and held by T6). T3 re-pins increment5-fitted-pitched.logic.test.ts :94 (describe title), :95 (it title), :96 (length) and :97 (distinct lots) to 24 lines on 15 golden lots, was 18 on 10; A0179 is already in the key as a detached_house line, so the six new houseplex lines add five new lots (A0289, A0399, A0457, A0461, A0562); the counts in the fixture $comment follow; section 7 C2, the C0a prereg expected_repin and the red-run record carry 24 and 15, never 16. Red on the parent. Plant: one peak + 0.01 beyond tolerance_m, red.
T4 P2 count line (:148, :155): height not evaluated 6 becomes 0; 69 computed, 6 refused unchanged; title re-pinned. Plant: the allowance row reverted, red.
T5 it.each over b_edges: E1, E1d, E1s and E2 take (b) with the not_applicable values; E3 the three rows not_evaluated with the reason no_candidate (not the compare's word); E4 missing_input:absent_target; E5 peak 8.488, wall 7.748 (1e-9); E6 the three refuse fitted_ridge_runs_other_way; E7 the peak and allowance status 'unlimited', value null (pinned exactly); E8 storeys_max terminal_not_allowed and the three not evaluated; E9 in T6; E10 missing_input:absent_target; E11 the cell's reason; E12 not evaluated. Red on the parent: E1, E1d, E1s, E2, E5, E7; the rest are locks; the C1 table records each actual reason, and a word other than the one named goes to a grounder (E2). Plants: main_wall_height_m in optional_targets takes (b) on E4, red; E3 turned not_applicable takes (b), red; E7 with a numeric height_m takes a number, red.
T6 the differential. On all 69 numeric-wall cases (63 is kept only for P4 and T7), on E9 and on the five INC5-P lots, {status, value, reason, flags, clauses} of the three rows under the real catalogue equal those under an in-memory copy of today's text (OLD_ROWS); on all 75 cases every gfa_* row and roof_pitch_a likewise (acceptance #5). The stored side: the run 1 value of every row outside the three fields, and of the three fields on the 332 computed lots, equals its run 2 value to 1e-9 (q7). A lock. Plants: the wall row's inner branches swapped, red; roof_pitch_a = height_max_m ÷ half_span_a_m, red.
T7 P4 re-scope (:218-226): the kept-slope identity runs only where cellOf(input, 'main_wall_height_m') !== null; n stays 63; unscoped it goes red after C2. Plant: drop the filter, red.
T8 the reading row (kind reading, state on, ruling has RR-1340 and M-521, confidence medium, evidence names RR-1340, M-190, M-186, M-478, M-461 and M-477 and no C8 to C19); on A0175 detached_house (a regulated case) the switches of roof_allowance_pitched_m and main_wall_height_fit_pitched_m list the new reading and not kept_slope; on A0289 houseplex (a (b) case) the same two rows list the new reading, and height_fit_pitched_m lists both kept_slope and the new reading; on all 75 cases the weakest confidence word of the peak and the wall is equal under OLD_ROWS and the real catalogue. Plant: confidence high, red.
T9 the two non-changes: on the six cases gfa_pitched_m2 = gfa_flat_m2 = gfa_pitched_a_m2 and roof_pitch_a not_applicable; on E1 unregulated (acceptance #8). A lock. Plant: roof_pitch_a given a formula number, red.
T10a B_ROWS on the parent reproduce b_table and b_edges; (c) is the parent output. C1. Plant: one character of B_ROWS, red. T10b the catalogue rows equal B_ROWS; C2; red on the parent. Plant: any byte, red.
T11 reading (a) has no pitch source: on A0289 houseplex and E1 roof_pitch_a holds no number. A lock. Plant: roof_slope_max 1.0 injected gives a number, red.
T12 layer3-catalogue.logic.test.ts :52 and :69: PINNED_SHA of the catalogue and switchboard bytes, named re-pin (MB-122).
T13 switchboard.logic.test.ts :39 title two hundred and nineteen rows, :41 toHaveLength(219), :44 ids.slice(208, 218), :45 unchanged; beside the slice, ids[218] equals reading:pitched_peak_at_overall_height_limit and the row has kind reading and state on.
T14 increment6c-best-fit.logic.test.ts :149 title 219 switches, :150 toHaveLength(219), :152 ids.slice(208, 218), :153 slice(208, 218).every formula; the same ids[218] assertion (id, kind reading, state on).
T15 src/tests/bylaw-switchboard-confidence.logic.test.ts :109: READINGS.length + 23 (named re-pin, was + 22). T12 to T15 are red after the seed edit until re-pinned.
T16 locks that stay green unedited: P6 audit counts (height_above_max 0, main_wall_above_max 0); P7 (ten rows, medium or medium-low readings, the validateCatalogue list; PARENT_SHA unmoved: rows 141, 147, 149, audit entries 13 and 14 and switch 218 lie outside rows 0-139, audit 0-7 and switches 0-182); the Spec 133 cap test; the report golden checks; F4 (acceptance #16); the M-201 lock. New in P8: M-521 and each of the two dated-note rows appears exactly once in 69a (a count of the three first-cell patterns).
T17 the family own texts: both new texts contain RR-1340 and the words where no main wall limit applies (or where none does); the other three own texts keep their parent sha. Red on the parent. Plant: revert one text, red.
T18 src/tests/property/pitched-peak-height-limit.property.test.ts, fast-check, SPEC LINK engineering standards 12.12 and M-521, over random H, n, w with w at most n and the c and f of logic_variables.json, run through the same R.runRow injection as T5: peak at most H, wall at most peak, peak minus wall equal to H less n(c+f) less f, all to 1e-9, no NaN (precedent src/tests/property/reno-best-fit.property.test.ts, task-191). Red on the parent (no (b) branch). Plant: the parapet term on the (b) branch, red.
Red evidence: before C2 the new tests run on the C1 tree with only test files changed, into docs/reports/red-evidence/MB-122/red-run.txt (T1, T2, T3, T4, T5 E1 E1d E1s E2 E5 E7, T8, T10b, T17, T18 red; the locks green).

## 7. Commits (each leaves the suite green; review-diff bytes as the close measures them: net git diff with three lines of context, exempt paths out; against expected about 212,000, high about 234,000, stop 240,000)
C0a records 1: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-122-1.json alone as the only layer23 path (the prereg-MB-121-1.json form; round 303; rules only those RULED at C0a's parent: M-190, M-183, M-186, M-240, M-461, M-478, M-481, M-499, M-520, M-404, M-425, M-459, M-477, M-475, M-381, M-246, M-201, M-321, R-MA; the OWED design-option row and M-521 named in words; rulings with quotes; expected_totals copied by script; expected_tests T1 to T18; expected_repin T3 (24 lines on 15 lots), T4, T7, T12 to T15), the task file and the decision file (backlog-decision.mjs, which also appends the card's dated note). Trailer Task: task-570; no id in the message (the sole-prereg rule, panel.mjs and cite-arms.mjs). About 12,000; running 12,000.
C0b records 2: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-160-1.json (the prereg-MF-134-1.json form; round 302; rules FE-05, FE-06, FE-18, FE-24, FE-30, each RULED with its lock landed; no page part is bound), docs/reports/panels/MF-160.json and the task file; a layer23 path, so alone; trailers Task: task-570 and McFrontend-Task: MF-160; no id in the message (precedent 259cc7ed3). About 7,500; running 19,500.
C1 result table: docs/reports/panels/MB-122.json (plan string; output string owed), fitted-pitched.json (b_table, b_edges with the five new edges), the pitched test (B_ROWS, OLD_ROWS, T10a), docs/reports/red-evidence/MB-122/ (result-table.md, affected-lots.sql, the run 1 counts) and the context file under docs/reports/reviews/task-570/. The review room is the default 120,000 characters (a larger bound needs --max-chars and a ruling, deepseek-review.js:36); the largest single changed-file diff is the catalogue at about 30,000 bytes with context, the handbook diff is +4/-3 lines, so no file is over the room; if one is, a grounder rules the exempt row (E2). Trailers Task and McBylaws-Task; suite green. About 27,700; running 47,200.
C2 build: the two seed files (3.1, 3.3, 3.6, 3.9, 3.11); the pitched test (T1 to T9, T10b, T11, the once-each count, T17, P1 :94-97, P2 and P4 re-pins); the T18 property test; the six key lines; T12 to T15; Spec 69a (M-521 and two note rows at the tail); the Spec 78 note; the manifest cap (142,000); the regenerated handbook and rule map; the table_version outputs; the declaration, 72 report goldens, 40 page goldens and the landing sample; red-run.txt. Trailers Task: task-570, McBylaws-Task: MB-122, McFrontend-Task: MF-160 (the declaration, goldens and sample are frontend paths; both panels in its own tree, both preregs in its parent). About 124,400; running 171,600.
C3 test-stack evidence: docs/reports/red-evidence/MB-122/teststack-counts.md and the output strings of the two panel records. teststack-counts.md carries only the counts printed by the committed affected-lots.sql and the run's host line, no scratch prose and no scratch paths. About 5,000; running 176,600.
C4 the loop round record docs/reports/loop-records/1/round-96.json, written once by the tool, last. Exempt; running 176,600 (commit estimates; the section 16 group sum is 179,900 with the F floor), under the expected 212,000.

## 8. Generated files that move (writer, check, changed lines)
- docs/specs/01-pipeline/133_bylaw_handbook.md and scripts/analysis/bylaw/_schema/bylaw-rule-map.json: node scripts/generate-bylaw-handbook.mjs --write, then --check; about +4/-3 and +15/-0.
- docs/reference/bylaw-layer2-input.json: node scripts/generate-bylaw-layer2-input.mjs --write, then --check; 1 line (table_version).
- docs/reference/maxbld-amendment-index.json: node scripts/analysis/phase3/generate-amendment-index.mjs --write, then --check; 1 line.
- expected-172.json, expected-4d.json and docs/reports/storage-gates/MB-27L2-G-STOR.json: table_version re-bound by hand to the value the Layer 2 writer prints; 1 line each (precedent 7cdc9f5e9).
- scripts/surfaces/_schema/report-v2.decl.json: node scripts/surfaces/_schema/seed-report-v2.mjs --write, then --check; 1 line (provenance.inputs_sha256_16); catalogue-fields.json, the rulings and presentation files do not move.
- src/tests/fixtures/surfaces/report/ (72 files): npx tsx scripts/surfaces/report-capture.ts, then --check; 1 line each.
- src/tests/fixtures/report-page/ (40 files) and web_landing.sample.json: npx tsx scripts/surfaces/report-page-capture.ts, then --check; 1 line each.
- git diff --numstat on C2 shows exactly these counts; any other generated path that moves is restored and named (B2).
- Step goldens: no recapture expected (precedent 2230db3cb moved none); the fast step check and step-validate --staged confirm; a stale capture goes to E2.

## 9. Ids (mkdir in ~/Buildo-scratch/ids, an owner file naming lane mcbylaw570 and its branch; each confirmed free at the board head)
- Claimed now: MB-122, MF-160 and M-521 (owner files read: task-570, lane mcbylaw570).
- At launch: round-302 (MF prereg), round-303 (MB prereg), round-loop1-96; the job folder ~/Buildo-scratch/dbjobs/MB122-RECAP. The decision id comes from backlog decision create (expected decision-371); the Files line carries a glob, so a different slug needs no re-point; a different number goes to a grounder (E2).
- Queue rows: MB-122 and MF-160 (the MF-134 form; next free moves to MF-161), written by the orchestrator at launch; no queue file is on the Files line.

## 10. The lane's process steps (MCINC-1 to MCINC-8 and checklist E)
1. Copy checklist A to F into NEXT.md; claim the launch ids; C0a, then C0b.
2. MCINC-1: the answer key is the golden-25 key plus the six hand lines; nothing is built before C1.
3. C1 (the result table, the parse test of every query shape and the run 1 counts); the wide related run at the first edit (E1): npx vitest related on the two seed files, the register and the handbook.
4. Before the first test run, the Pre-Review Self-Checklist, 5 to 10 items, PASS or FAIL printed per item in the response. Then the new tests on the C1 tree (red-run.txt); the C2 edits; the generators in section 8 order; spec-split-check --check; typecheck and lint; the full suite at VITEST_MIN_FORKS=8 VITEST_MAX_FORKS=8.
5. MCINC-7: the job MB122-RECAP on the test stack only (127.0.0.1:55322, JOB_TARGET=teststack, through ~/Buildo-scratch/dbjobs/_common/tsenv.zsh), in the MB121-RECAP form: one job folder holding two runs; c1 preflight and start-state copy; run 1 at the C1 tree and affected-lots.sql; run 2 at the C2 tree and affected-lots.sql; the q7 diff; the rerun-zero proof; r-restore byte-equal; storage reported. Then step-validate --staged and gate --ci. No dev connection.
6. C3; the station before the output review (E3); the reviewer file committed before any fix; C4 the loop round last.
7. Close: the close commit stages docs/reports/lanes/<date>/mcbylaw570/ with REPORT, TASK, one compliance output per attached list, GROUNDER.md whose Grounder is not the lane, and TRIAGE.md; TRIAGE-PLAN.md holds one outcome line per CONFIRMED id (folded, task, ruling, wontfix or pile; pile and wontfix only for LOW and NIT); the Final Summary holds one Plan review round line and one line per CRITICAL, HIGH or MED finding. Then fold dry run, fold by the tool, queue row BUILT; the operator pushes.

## 11. Predicted test-stack counts (acceptance #6, #17, #18; one job folder, two runs)
- q1: the three fields move to computed on the 1,368 houseplex lots; on the other two types they move on RT lots and open-cell lots only (3.10); no row outside the predicted set moves, for all three building types; the switches lists of the allowance and wall rows change on every lot (3.7); computed on houseplex height_fit_pitched_m goes from 332 to 1,700 of 1,921.
- Stop rule, relative, not 1,368: the test-stack copy may hold a different lot count, so stop if q1 after is not 0 or the computed rise on the three fields is not exactly the q1 before count; a before count other than 1,368 is reported as the stale start state.
- q1b: 0 before (regulated lots) and after. q2, q3, q4: 0 expected; any above 0 stops the card for the operator, one item, in his terms (acceptance #17); a regulated value that moves stops it for a grounder.
- q5 (ids saved): reported prominently, before and after; M-201 is ruled and RATIFIED, so it is a report, not a ruling (acceptance #18); task-571 carries the dev count.
- q6: A0428, A0497, A0226 and every height_m variance on the affected lots; a required height unlike the stored limit stops the card before C2.
- q7: rows outside the three fields, and the three on the 332 computed lots, equal in both runs to 1e-9.
- q8: counted and reported (the 11 lots at 11 m with 4 storeys have a 0.74 m rise); no stop.

## 12. What stays for task-571 and the operator
- task-571 (MB-123): the dev recompute in ~/Buildo-scratch/dbjobs/MB123-GO on the operator's typed GO, the storage line per RR-1327 item 3, the dev counts, the report values that change on dev, M2 (its acceptance #8), the M-201 count on dev. Before its write, task-571 re-runs q2, q3 and q4 on dev read-only and stops, one item to the operator, on a count above 0.
- First open: a lot opened before task-571 stores the new peak and wall by the first-open policy (report-record.ts P4), because C2 re-binds table_version and catalogue_sha; this is the ruled first-open path, not a bypass of the typed GO, which covers the bulk recompute; task-571's data check counts the records already carrying them.
- Operator only: the typed GO; the push; a key contradiction or a q2 to q4 count above 0; item P1 (3.10); one item at a time. FYI, decided by the orchestrator under RR-1292 and RR-1311, logged, each reversible: the Spec 133 cap 142,000 (undo 4.5); the size line 212,000 / 234,000 / 240,000 (undo section 16); (b) on all three types (undo 3.10); the note rows after M-521 (undo: move them under :610 and :648, about 50,000 bytes more); the edited family texts; the two prereg commits.

## 13. Readers named not changed (every other reader is on the Files line)
- scripts/analysis/bylaw-validation/coa-scorecard.mjs: not changed, reads 69a rows and the Layer 2 input as text by id
- scripts/analysis/bylaw/dsl.mjs: not changed, imports the catalogue only for its lexicon, untouched here
- scripts/analysis/bylaw/legacy.mjs: not changed, reads Spec 78 anchors; a dated note moves no anchor
- scripts/analysis/bylaw/maxbld-trace-lib.mjs: not changed, reads Spec 78 and 69a as text to resolve cites
- scripts/analysis/bylaw/universe.mjs: not changed, reads 69a rows by pattern; the new row keeps the form
- scripts/analysis/gates/rule-map.mjs: not changed, reads the handbook and rule map as text after their writer
- scripts/analysis/mcbylaws/register-conflicts.mjs: not changed, parses register rows; M-521 uses the M-381 form
- scripts/analysis/phase3/generate-amendment-index.mjs: not changed, the amendment-index writer, run in C2 with --check
- scripts/analysis/report-schema.mjs: not changed, reads ids, units and bindings, none of which moves (M3)
- scripts/analysis/spec-split-check.mjs: not changed, reads the manifest; only a cap value and its why move
- scripts/analysis/step-validate.mjs: not changed, reads Spec 78 step headings; a dated note adds none
- scripts/generate-bylaw-layer2-input.mjs: not changed, the Layer 2 input writer, run in C2 with --check
- scripts/lib/compute/compute-maxbld-scenarios.js: not changed, runs any catalogue row by its expression (RR-1329)
- scripts/lib/compute/resolve-bylaws.js: not changed, imports the Layer 2 input for units; only table_version moves
- scripts/surfaces/_schema/seed-report-v2.mjs: not changed, the declaration writer, run with --write in C2
- scripts/surfaces/house-details-golden-capture.ts: not changed, reads report goldens that move by one hash line
- scripts/surfaces/report-page-capture.ts: not changed, the page golden and sample writer, run in C2 with --check
- src/app/admin/report-preview/goldens.ts: not changed, imports report goldens whose shape holds; one hash moves
- src/lib/placements/preview.ts: not changed, imports report goldens whose shape holds; one hash moves
- src/lib/report-projection/project.ts: not changed, reads catalogue building types and live seed hashes
- src/lib/report-projection/seed-shas.ts: not changed, computes seed hashes live; no pinned value to update
- src/lib/report-projection/settings-sha.ts: not changed, hashes settings declarations; no setting row moves
- src/lib/surfaces/maxbld-landing.ts: not changed, imports the landing sample, which keeps its shape
- src/lib/surfaces/report/data.ts: not changed, imports report golden data whose shape holds; one hash moves
- docs/reference/maxbld-report-v2-schema.md: not changed, a report-schema.mjs output whose inputs do not move (M3)
- docs/reference/maxbld-report-v2.sample.json: not changed, a report-schema.mjs output whose inputs do not move (M3)
- docs/reference/maxbld-report-v2.schema.json: not changed, a report-schema.mjs output whose inputs do not move (M3)
- docs/reference/maxbld-report-v2.types.ts: not changed, a report-schema.mjs output whose inputs do not move (M3)
- mobile/src/lib/conceptFit.ts: not changed, the type names the field only; no basis in concept-fit-rules.json reads it (a grep at 35733fc7c finds 0; C1 re-checks)
- mobile/__tests__/fixtures/engine/fit.parity.json: not changed, the parity fixture holds fixed numbers, no row text or hash
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, F4 pins own keys and inputs_rows and needs non-empty own strings (:303-312, :105)
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts: not changed, reads the suite type, whose golden pitched-run wall cells are all numbers
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts: not changed, reads the flat audit entry fitted_main_wall_above_max only
- src/tests/steps/compute_maxbld_scenarios/increment6-suite-size.logic.test.ts: not changed, reads fitted_family.headline_pairing, not the pitched own texts
- src/tests/steps/compute_maxbld_scenarios/: not changed, the other tests load the seeds and read switch rows by id; none pins the switchboard length or tail
- src/tests/steps/resolve_bylaws/: not changed, these read Layer 2 seeds and input by unit and count; Layer 2 is untouched
- src/tests/steps/enrich_parcels/: not changed, this reads a seed path by name; no field it pins moves
- src/tests/surfaces/: not changed, these read the declaration and goldens through their writers' checks
- src/tests/backlog/: not changed, these read backlog and rule-list paths by pattern; no pin moves
- src/tests/mctest/: not changed, this reads a seed path by name for the test-stack harness
- src/tests/fixtures/: not changed, every other fixture holds no edited row text, switch count or seed hash
- src/tests/: not changed, the root tests read seeds, register, handbook or manifest values this card does not move
- mobile/__tests__/: not changed, the phone tests hold no catalogue row text, seed hash or switch count
- docs/reports/golden/enrich_parcels/: not changed, these goldens name seed paths; their fingerprints skip the by-law seeds
- tests/e2e/: not changed, the end-to-end flow reads a page path by name; no route or text moves

## 14. McAdopt standard (docs/specs/02-web-admin/mcadopt-standard.md, applied whole)
Seat questions (standard section 3, pasted unchanged into the two seat prompts at plan and output altitude): Integration (backward: the readers of what this card moves; forward: fit with the later cards); Reality check (instruments: report-schema.mjs and its outputs, the page table and its declaration, real stored data read only). The card shows no new field; two shown fields change on 1,368 lots after task-571.
A1 sections 7 and 16: re-priced 212,000 / 234,000 / 240,000 (was 192,000 / 212,000 / 215,000); plain group sum 179,900.
A2 sections 8 and 13: result: unexplained 0 on the final Files line.
A3 section 9: result: MB-122, MF-160, M-521 claimed; rounds at launch.
A4 section 15: result: settled by Scope-Grounder-B2, Choice-Grounder-R3 and Plan-Grounder-H4; P1 a decided default with its undo.
A5 section 0: result: the §7.6 line present.
B1 section 13: result: listed; a folder line only where one reason holds.
B2 section 8: result: listed in writer order with changed-line counts.
B3 Description: plain paths, writer folder entries and the decision glob; no system map, no queue file; result: final line in the hand-back.
B4 sections 4 and 7: the register row, its tests and red evidence in C2; no id in any message; result: planned.
B5 section 16: result: size by group with context and the stop; no split.
B6 sections 10 and 11: result: MB122-RECAP, two runs in one job folder; the dev apply is task-571.
B7 section 0: result: Known traps and failure paths present.
B8 whole plan: result: none cited by path or line; acceptance 1 carries the line.
B9 section 7: result: every prereg rule read RULED (Spec 69a, 124a, 131, 135); OWED row and M-521 in words.
B10 not applicable, no migration: no step report refresh and no DB job constants.
C1 the lens prompt measured, the bound set once; result: done at plan review.
C2 plan-readers, then the plan-prep dry run; quotes under ## RR-NNNN ( headings; result: done.
C3 seats asked as standard section 3; both seat answers are the Seat lines of GROUNDER-PLAN.md, form Seat: <name> <repo path> sha256:<12 hex>, one per seat (integration, reality-check, regression), each finding ruled there; result: three Seat lines present.
C4 result: Plan-Grounder-H4 ruled every finding before the fold.
C5 one planner fold, replacing text, length before and after (57,138 bytes before); LOW and NIT findings not folded would be TRIAGE-PLAN.md pile lines (none: every CONFIRMED id is folded); result: this v3.
C6 a plan edit wipes the review block and the post step runs again; result: owed.
D1 queue row before the final re-issue and fold check; result: owed to launch.
D2 card notes before the fold check, never after; result: owed (this fold's notes).
D3 fold check and re-issue (the launch gate reads the Seat lines of GROUNDER-PLAN.md); save dry run then save; plan-prep commit dry run then real; result: owed.
D4 name scan of the brief; result: owed.
D5 launch dry run, launch, one Agent call with the BRIEF-FILE line; one Task trailer per card; result: owed.
E1 section 10 step 3; result: planned. E2 sections 7, 9 and 11, an off-list path, size over the stop or a contradiction to a grounder; result: planned. E3 section 10 step 6; result: planned. E4 reviewer brief with the close rules; a re-issued record takes the next number; result: planned. E5 section 10 step 7, close with the lanes folder and TRIAGE lines through the push line; result: planned. E6 no board write after the push line until the operator pushes; result: planned.
F1 every count from a file read at 02c041cef and re-read at 35733fc7c; unverified items marked; result: kept.
M1. The plan answers trap 15 and applies this file whole: section 0 line 15 and this section.
M2. Not applicable on this card: its commits change no stored value, golden value, binding, part or text of the page (the goldens move by one seed-hash line); the report draws the new peak and wall only after task-571's recompute (or a first open, section 12), and task-571 carries M2 (its acceptance #8).
M3. report-schema.mjs --check stays green (C2); RS-13 strict not applicable, no option accepted; RS-14 holds, no binding of the 12 standard elements moves.
M4. Not applicable, no binding changes; the shown fields already trace.
M5. Lines added and removed in mobile/src, src/lib and src/components: none planned; reused: the evaluator, rows.js, the test harness, the generators; deleted: nothing.
M6. Both seat answers are on record as finding lines, the Seat lines of GROUNDER-PLAN.md, each ruled by Plan-Grounder-H4.
M7. No mock page file, mock-only text or trial data is in the diff.

## 15. Carried items, ruled choices and not built
Ruled by Choice-Grounder-R3: N1 the default (3.7), the switches lists the named exception (undo: the two reading fields back); N2 no guard for an unlimited peak, E7 and q2, above 0 to the operator (undo: a guard later as a data edit); N3 the Spec 133 cap, now 142,000 with the arithmetic (4.5; D6 replaces 150,000); N4 the decision id at launch, a glob on the Files line; N5 family texts edited (3.9, T17; undo: restore them); N6 no guard for a wall above the peak, T2, T18 and q3; N7 two prereg commits.
Ruled by Plan-Grounder-H4 (not by the planner): A0428 and A0497 are not a contradiction: they are variance requests above the by-law limit 11 m, which is (b)'s peak; the variance state is recorded by q6; a required limit different from the stored one stops the card. D2 no type restriction, count and stop (P1); D3 the threshold a count (q8) and a stated note, no stop, no guard; D7 the note rows after M-521.
Carried: (a) once (T11), not built; (c) the red run; the absent case tested (E4); the count line and P4 re-pinned by name; the 4-storey lots are the six golden cases; M-499 and M-461 texts unchanged; M-201 reported by q5 (acceptance #18); the 0.74 m rise reported in the result table and by q8.
Not built: the design-option and front-yard resolver cells; the 6 RM not buildable lots, the 207 RD rafter-span lots and the 8 other refusals; roof_pitch_a; any dev write; the report page and schema.

## 16. Size by group, with context (Plan-Grounder-H4 D8; the card's size line)
- R 55,200: three catalogue rows with context 14,200; family texts 12,500; the two audit why texts with context 5,000; switchboard row 3,800; M-521 row plus two note rows at the tail 19,700.
- D 46,100: tests 17,000 plus T18 4,500, edge test code 1,200, T8 widened 700, ids[218] pins 400 and the once-each count 400; fixture 11,800 plus five new b_edges 2,500; pin tests 7,600.
- G 34,600: Spec 78 note 16,000; manifest cap 6,100; handbook 5,500; rule map 1,500; table_version outputs 4,500; declaration and sample 1,000.
- F 44,000 is the standard's floor (A1: floor added); the named parts sum 40,200 and the 3,800 left is the floor's margin, not a priced file; the red-evidence queries (about 2,500 more) sit inside it.
- Plain sum R 55,200 + D 46,100 + G 34,600 + F 44,000 = 179,900 (was 163,500). Expected (1.3 R + D + G + F) × 1.08 = about 212,000; high (1.67 R + D + G + F) × 1.08 = about 234,000; stop 240,000 (the high rounded up), decided by the orchestrator under RR-1311 (undo: restore 192,000 / 212,000 / 215,000); under the 350,000 ceiling; no split, nothing cut.

## 17. Acceptance met (each line, its section and test)
- #1: section 1 (every listed cite, corrected lines, 69a :136-141 and :692-704, :236; Process 1 by its words).
- #2: section 5 (result table, b_edges E1 to E12, q6, affected-lots.sql in C1), T10a, T11, T5.
- #3: T1 (literal n and w, the cell H), T18 and the section 5 STOP rule.
- #4: section 3.6, T8, T13, T14, T15.
- #5: T1 to T5 red then green (red-run.txt), T3, T6 (with the stored side by q7), T16; read as values, statuses, reasons, flags and clauses, the switches lists the named exception (3.7, card note).
- #6: sections 10 step 5 and 11 (q1, q1b and q7 for all three types, one job folder with two runs, test stack only; card note).
- #7: sections 4.1 to 4.3 (M-521 verbatim with decision-371, two section 1a note rows, no long row rewritten), the C0a decision file, 3.6 evidence.
- #8: T9. #9: section 0 trap 15 and section 14 A1 to F1. #10: M2. #11: M3. #12: M4. #13: M5. #14: M6 and C3. #15: M7.
- #16: section 3.9, T17, T16 (F4 and T12 green).
- #17: sections 3.4, 11 and 12 (q2, q3, q4 on the test stack; task-571's dev re-run), T5 E7, T1, T2, T18; no guard.
- #18: section 11 q5 and section 5 (customer outcome; reported, not fixed; M-201 lock in T16).

## 18. Conflicts
- K1 to K8 are ruled by Choice-Grounder-R3 and applied above; the corrected lines were re-read and match.
- K9 The grounder's acceptance #1 text says :498-499 return false for an optional absent; the code returns false for any absent value (:499), and an absent value reaches regulated() only when the target is optional (:349-354). Same effect; the code wins.
- K10 F4 (increment5-fitted-family.logic.test.ts:303-312) pins own keys, copied, extra, inputs_rows and inputs; familyViolations (:105) needs only non-empty own strings; the texts are not pinned.
- N1 changes the stored switches lists of two rows on every lot; acceptance #5 is read as values, statuses, reasons, flags and clauses, and a card dated note says so.
- The query shapes are parse-tested by the lane at C1 on the test stack, not by the planner before the plan lock (no database here); the fold check rules whether that meets agents-s7-s11#2.
- q6's stop names A0226/26EYK (9.5 required against 10 stored on dev); if the test stack holds the same rows, the card stops at C1 for a grounder, as D4 says.

Plan review round 1: 55 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-570/GROUNDER-PLAN.md; triage docs/reports/reviews/task-570/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded the stored switches
plan-compliance-agents-s5-1to3#3 MED folded q6 reads coa_notice_
plan-compliance-agents-s7-s11#2 MED folded Each shape is parse-
plan-compliance-agents-s7-s11#3 MED folded 330 at the height li
plan-compliance-bylaw-133-p1#1 MED folded in place of reading:
plan-compliance-bylaw-133-p1#3 MED folded T1 reads n and w fro
plan-compliance-ms-1#1 MED folded (T6, widened to comp
plan-compliance-ms-1#3 MED folded The cap is raised fr
plan-compliance-plan-protocol#1 MED folded The shown confidence
plan-compliance-plan-protocol#3 MED folded (2.512 only as the p
plan-compliance-step-132#1 MED folded a required height un
plan-engineering-eng-all#1 MED folded T18 src/tests/proper
plan-error-paths#1 MED folded Stop rule, relative,
plan-error-paths#2 MED folded by the first-open po
integration#1 MED folded to 24 lines on 15 go
reality-check#1 MED folded carry 24 and 15, nev
reality-check#2 MED folded taken in run 1 (C1 t
reality-check#3 MED folded T5 gains E1d and E1s
reality-check#4 MED folded unlabelled means the
regression#1 HIGH folded Decided (pending ope
regression#2 MED folded A0179 is already in
regression#4 MED folded The words no pitched
regression#5 MED folded on A0175 detached_ho
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-23 (orchestrator; RR-1340, operator, verbatim: "2. definitely b", answering the orchestrator's question on the 1,368 houseplex lots, 1,366 RM and 2 RT, where the by-law sets an overall height limit and no main wall height limit: is the pitched-roof peak the overall height limit, reading (b), the peak less any dropped storey; earlier RR-1326, operator, verbatim: "Why doesn't a real lot have both roof types - they can build either in all cases."): this card is no longer held. It builds reading (b) by the McBylaws and McIncrement route: tests first, a switchboard reading row with confidence and evidence, a test-stack run, and a dev run only in task-571 on the operator's typed GO.

Dated note 2026-12-23 (scope grounder Scope-Grounder-B2; not a ruling beyond RR-1340): scope is three catalogue rows, not two. main_wall_height_fit_pitched_m joins because it reads the same not applicable cell and the report shows the peak and the wall as a pair (RR-1221, RR-0544); undo: revert that one row. roof_pitch_a stays not applicable (no pitch source; the peak is the datum). Reading (a) is shown once as a finding and not built; (c) is today's behaviour and is the red run. No new refuse word. The generated table_version outputs join the Files line because every file under scripts/seeds/bylaw/ is hashed.

Dated note 2026-12-23 (scope grounder Scope-Grounder-B2; RR-1238): size re-priced now, expected about 112,000 and high about 118,000, stop 150,000; a split after the plan is not allowed.

Dated note 2026-12-23 (Choice-Grounder-R3, a grounder under RR-1292 and RR-1311, reversible; not a ruling beyond RR-1340): corrections to the scope ruling of 2026-12-23. (1) Acceptance 1's evaluator lines are corrected to :77-78, :115-116, :202-204, :331, :349-354 and :494-500, and RR-1340's verbatim line is MORNING-DECISIONS.md:7290 (:7289 is its heading). (2) The scope ruling's C4 said the report declaration and the page fixtures do not move; they move by one seed-hash line each (scripts/surfaces/_schema/report-v2.decl.json, 72 files under src/tests/fixtures/surfaces/report, the page goldens, web_landing.sample.json; precedent 7cdc9f5e9), and they are McFrontend paths, so the build commit carries McFrontend-Task: MF-160 with its prereg and panel record (precedent: MB-121 with MF-134). The bindings, ids and units do not move, so the "Not in scope" line stands. (3) The scope ruling's concern that an absent main wall cell would take reading (b) is refuted: none of the three rows lists main_wall_height_m in optional_targets, so an absent cell gives missing_input:absent_target (evaluate-l3.mjs:349-354). Undo: restore the old lines.

Dated note 2026-12-23 (Choice-Grounder-R3 under RR-1292 and RR-1311; each reversible): (1) the dated notes on M-461 and M-499 go in as two separate dated-note rows (Spec 69a section 1a, M-246 form), not in-row rewrites of 7,000-byte lines; undo: rewrite in-row, about 65,000 bytes more. (2) The fitted-family own texts of the peak and wall members are edited (RR-1221); undo: restore them. (3) No guard for an unlimited peak or a wall above the peak: tests and a test-stack count only; a count above 0 stops the card for the operator. (4) Spec 133's size cap is raised to 150,000 bytes by a reviewed hand-edit with a new why that names this card; undo: revert the value and the why. (5) The two preregs go in two commits (the MB prereg alone, then the MF prereg with its panel), as task-191 did, because a commit with two prereg files has two layer23 paths and the sole-prereg exemption needs one. (6) The size is re-priced to the line in the Description; this supersedes item 4 of RR-1341 (112,000 expected, stop 150,000).

Dated note 2026-12-23 (orchestrator decision under RR-1292 and RR-1311, Plan-Grounder-H4 D4/D5; reversible): acceptance #5 is read as values, statuses, reasons, flags and clauses. The stored switches lists of roof_allowance_pitched_m and main_wall_height_fit_pitched_m are the one named exception, because those two rows now list reading:pitched_peak_at_overall_height_limit (N1). Undo: set the two reading fields back to reading:pitched_fit_kept_slope.

Dated note 2026-12-23 (orchestrator decision under RR-1292 and RR-1311, Plan-Grounder-H4 D4; reversible): acceptance #6 is read as one test-stack job folder, MB122-RECAP, holding two runs (run 1 on the C1 tree, run 2 on the C2 tree; the MB121-RECAP form), because the copied start state is stale (catalogue_sha 0f006042313a). q1, q1b and q7 are counted for all three building types.

Dated note 2026-12-23 (orchestrator decision under RR-1292 and RR-1311, Plan-Grounder-H4 D8; reversible): the size line is re-priced to expected about 212,000, high about 234,000, stop 240,000, from R 55,200, D 46,100, G 34,600 and F 44,000 (plain sum 179,900). Undo: restore 192,000 / 212,000 / 215,000.

Dated note 2026-12-23 (orchestrator decisions under RR-1292 and RR-1311, Plan-Grounder-H4 D2, D6, D7; each reversible): (1) reading (b) stays on all three building types. The operator is told the count of non-houseplex rows that move as one item (P1). Undo: one data edit, a type guard or houseplex-only row copies, each needing his word under RR-1329. (2) The Spec 133 cap is 142,000 bytes. Undo: revert the value and its why. (3) The two dated-note rows sit after M-521. Undo: move them under :610 and :648.

2026-12-23 taken on the board at lane launch (lane mcbylaw570, worktree /Users/brettpreston_macmini/Buildo-wt-mcbylaw570, branch wf2/mcbylaw570), RR-0240

Dated note 2026-12-23 (M-246, prior text kept; RR-1340 · task-570 · Backlog; operator, verbatim: "2. definitely b")

Dated note 2026-12-23 (lane mcbylaw570, session note): C0a landed at 2213b5e5e (prereg-MB-122-1.json round 303, decision-371 RR-1340); C0b lands prereg-MF-160-1.json round 302 and docs/reports/panels/MF-160.json, every CoA total copied by script from prereg-MF-158-2.json (round 301).

Dated note 2026-12-23 (lane mcbylaw570; Sonnet-Grounder-C1-570, read-only, no stop): S1 q6 returned A0166/26EYK and A0399/24EYK (required 9.5 against the stored houseplex 10 and 12): both detached-dwelling applications, A0166's lot outside the (b) set, A0399's detached-house limit 9.5; not a key contradiction. S2 E1d and E1s carry the full RT form (wall cell and pitched_roof_slope_min unregulated) with locks E1d-rm and E1s-rm. S3 run 1 is the stored state of the test stack (its catalogue and switchboard shas equal the tip seeds), run 2 the test-stack recompute at the build tree.

Dated note 2026-12-23 (lane mcbylaw570): red run of the P8 tests and T18 on the result-table tree b398cfabd, test and task files only staged (docs/reports/red-evidence/MB-122/red-run.txt).

Dated note 2026-12-23 (lane mcbylaw570): the build commit lands reading (b): the two catalogue rows, the two own texts and audit whys, the reading row at switchboard index 218, the new register row and its two dated-note rows, the Spec 78 note, the Spec 133 cap 142,000 (measured 140,371), the regenerated handbook and rule map, the table_version outputs (6d15523be87c), the declaration, 72 report goldens, 41 page goldens with the landing sample, and red-run.txt.

Dated note 2026-12-23 (lane mcbylaw570): the first build attempt was refused by the loop gate (oracle_moved_with_code, oracle_door_prereg_missing, record_missing): the gate joins the build round to the prereg its parent adds, and the result-table commit sits between prereg 1 and the build. prereg-MB-122-2.json (round 313, claimed) lands alone below the build commit with the oracle-door entries of the re-pinned confidence-test line, as prereg-MB-115-2.json did; the loop round record is written into the build commit, as task-191's round-95 was.

Dated note 2026-12-23 (lane mcbylaw570; grounder Sonnet-Grounder-C2-570, STOP: yes): the build is staged, not committed. The loop gate needs a new MB-122 prereg added by the commit directly below the build (loop-gate-context.mjs findPreregFor, head-prereg) listing the re-pinned confidence-test line; prereg-MB-122-2.json (round 313, claimed) is written but is not on the Files line, and the lane may not edit the Description. Round-96 moves into the build commit and C4 drops (ruled). The system map went alone in 580595f8f. Ruling: ~/Buildo-scratch/lanes-20261223/mcbylaw570/GROUNDER-C2.md.

Dated note 2026-12-23 (lane mcbylaw570): stop lifted. Orchestrator answer: the lane widens the Files line on its own card copy (the RR-0570 route; precedent ae587ec1e), as Sonnet-Grounder-C2-570's first ruling ruled the prereg in; the Files line now names scripts/analysis/bylaw-validation/coa-expected/prereg-MB-122-2.json, nothing else in the Description changed. The grounder's lift is in GROUNDER-C2.md (third answer). Order: prereg 2 with this file, then the loop round record written last, then the build commit; the C4 record commit drops (ruled).

Dated note 2026-12-23 (lane mcbylaw570): the build commit carries the loop round record round-96 (increment 1, revert), written last by the loop tool after the index was final, as task-191's round-95 was.

Dated note 2026-12-23 (lane mcbylaw570): the build attempt with the round record was refused by the decision-log arm K (FAIL:K:no-conflict-check:M-521): the new register row used a plain 'Conflict check' sentence, not the bold marker register-conflicts.mjs reads, and its type search (houseplex, exception, detached) returns 15 rows. Remedy as the refusal names: the row's conflict paragraph now carries the marker and names each of the 15 rows and every applied rule with its own verdict (all no conflict); arm K passes on the row; no other text changed.

Dated note 2026-12-23 (lane mcbylaw570): the build attempt's related run failed three new P8 tests, each a test fault: the T1 plant expected a peak value above the limit, but the peak row's asserted bound refuses it (fitted_height_above_max), which the test now asserts; the T5 E4 plant made main_wall_height_m optional on the three rows only, but wall_storeys and the other rows reading it also report absent_target, so the plant now marks every row reading it; the once-each count looked for '| M-521 |' but the register row is '| **M-521** |'. Test-only fixes before any review.

Dated note 2026-12-23 (lane mcbylaw570): MB122-RECAP run 2 PASSED on the test stack (2026-12-23 15:00:09, start state restored). The C3 commit lands docs/reports/red-evidence/MB-122/teststack-counts.md (before and after counts for the three types, the q7 diff by key, the four RT lots of the two other types by address, the five q8 lots with the plan D3 note, the rerun-zero proof, the golden compare note) and the output strings of the two panel records.

Dated note 2026-12-23 (lane mcbylaw570; grounder Sonnet-Grounder-C3-570, STOP: no): the station suite on 960b4380c failed one test, src/tests/mcbylaws-conflicts.logic.test.ts '--text prints one candidate id per line': the CLI searches the live register and the new reading (b) row holds the three type words, so it joins the candidate list. Fix: the test-only one-line re-pin adding M-521, in the form of 88cf52112; the Files line on this card copy gains that test path by the standing route (ae587ec1e). Ruling saved in the lane dir as GROUNDER-C3.md.

Dated note 2026-12-23 (lane mcbylaw570): STATION PASS on 56f97c948. Output review round 1 inputs committed: the single-form review diff (check-lane-close.mjs --review-diff task-570, 223,478 bytes, under the 240,000 stop), the TASK file and the lane report.

Dated note 2026-12-23 (lane mcbylaw570): output review round 1 ruled (GROUNDER.md, 12 CONFIRMED, none above LOW); TRIAGE.md outcomes checked by check-lane-close --outcomes (12 ids); no fix after the review; closing.

Dated note 2026-12-23 (lane mcbylaw570): the close check refused one path off the Files line, the regenerated system map of 580595f8f (landed alone, grounder-ruled); remedy as the refusal names: the Files line of this card copy declares it (the standing route, as for prereg 2 and the conflicts test). The Final Summary gains the review round block line the close check names.

Dated note 2026-12-23 (lane mcbylaw570): the close check then refused GROUNDER.md's Diff-sha256: the review diff is cut by the Files line, and declaring the system map widens it, so the reviewed diff no longer equals the task range. Remedy in the review-form rule: a re-review on in-out-single-2.txt (never over the first) at the new tip, its text saved as GROUNDER-2.md; round 1's TRIAGE outcomes carry over. Status back to RUNNING until that close.

Dated note 2026-12-23 (lane mcbylaw570): GROUNDER-2.md (13 CONFIRMED, none above LOW) on input 2; TRIAGE.md adds review#13 (piled); outcomes checked (13 ids); closing BUILT.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcbylaw570, MB-122 with MF-160, reading (b) of RR-1340): where the pitched-run main wall cell is not a number (the RM houseplex, no main-wall cap; RT, no main-wall rule), roof_allowance_pitched_m is the overall height limit less the wall storeys at the storey rule, one floor assembly and the first floor above grade, so the unchanged peak row gives the height limit less 2.512 m per storey not built, and main_wall_height_fit_pitched_m is the built storeys stacked; reading row reading:pitched_peak_at_overall_height_limit (medium); two own texts and two audit whys; register row M-521 with the M-499 and M-461 dated-note rows; Spec 78 P5 note; Spec 133 regenerated (cap 142,000).

Work commits: C0a 2213b5e5e, C0b 03badce6b, C1 b398cfabd (result table), 580595f8f (system map), 8b7047cdd (prereg 2, round 313), C2 0fe0227f4 (build, round-96 inside), C3 960b4380c (test-stack counts, panel output strings), 56f97c948 (conflicts CLI re-pin, station fix); review records e5f304b96, f25dcb442, f7387bfc3 (Files line declares the system map), 5ad4d3a47 (input 2), GROUNDER-2.md.
Plan review round line: round 1 at the plan (lens set and three seats, every finding ruled in GROUNDER-PLAN.md and TRIAGE-PLAN.md); output review round 1 (single form, Sonnet-Reviewer-570; round 1 on in-out-single.txt, GROUNDER.md; round 2 re-read on in-out-single-2.txt at 5ad4d3a47 after the Files line declared the system map, GROUNDER-2.md): 13 findings CONFIRMED, 0 CRITICAL, 0 HIGH, 0 MED, 3 LOW (review#6 wontfix, review#10 and review#12 piled), 10 NIT piled; 3 dropped. No fix after the review.
Size: 232,331 bytes (check-lane-close --review-diff at 5ad4d3a47; 223,478 before the system map was declared), under the 240,000 stop.
Station: FAIL 960b4380c (mcbylaws-conflicts --text candidate list, fixed by the test re-pin 56f97c948), PASS 56f97c948.
Red then green: red-run.txt (23 failed on the result-table tree, T10a and T6 green as locks); green at 0fe0227f4 (pre-commit related run 293 of 293) and the station.
Test stack (MB122-RECAP run 2, PASS 2026-12-23 15:00:09, start state restored; no dev write): 4,116 rows of 1,372 lots move on the three pitched rows only (detached_houseplex RM 1,366 and RT 2, detached_house RT 2, house_with_secondary_suite RT 2) to computed; q1b, q2, q3, q4 = 0 for the three types; q8 0 to 5 (plan D3, the five lots in teststack-counts.md); no computed value moved; rerun writes zero.
M3 (#11): report-schema.mjs --check current at close; RS-13 WARN (12). M5 (#13): mobile/src +0 -0, src/lib +0 -0, src/components +0 -0; reused: the evaluator, the fitted family, the existing logic variables and the MB121-RECAP job form.
Pending operator item P1 (default built, a decision under RR-1311): the RT lots of the detached house and the house with a secondary suite move with the houseplex; a no reverts them by one data edit under RR-1329.
Departures (each grounder-ruled, card notes): the loop round record lands in the build commit and C4 drops; prereg 2, the conflicts test and the system map join the Files line of this card copy; the system map lands alone.
Hand-overs: task-571 runs the dev recompute on the operator typed GO, carries M2, and re-counts dev (review#12 wording).
Validation (the reviewer's, GROUNDER.md "## Validation"): plan, findings, descriptors (none), milestone (acceptance lines only), exploit (none), red-green (red-run.txt and the test-stack run).

Review round 2: 0 fixed, 0 task, 0 ruling, 1 wontfix, 12 pile; grounder docs/reports/lanes/2026-12-23/mcbylaw570/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcbylaw570/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
