---
id: TASK-570
title: >-
  McAdopt data card: the houseplex pitched-roof height when the main wall limit
  does not apply, each reading tested against the answer keys first (MB-122;
  RR-1324, RR-1325)
status: LATER
assignee: []
created_date: '2026-12-23T01:43:00Z'
updated_date: '2026-12-23T14:57:00Z'
labels:
  - LANE-ENGINE
  - McBylaws
  - McAdopt
milestone: m-3
dependencies: []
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

Size at registration (RR-1238), re-priced 2026-12-23 before the plan goes on the card, by the method of the McAdopt standard (mcadopt-standard.md:36: expected 1.3 R + D + G + F, high 1.67 R + D + G + F, times 1.08, the stop the high figure rounded up) and measured as the close measures it (the net git diff of the covered, non-exempt paths with three lines of context, check-lane-close.mjs --review-diff): R 48,800 (three catalogue rows with their context 14,200, the fitted-family texts 12,500, one switchboard row 3,700, the new register row and two dated-note rows 18,400), D 36,400 (tests, fixture, pin tests), G 34,300 (Spec 78 note, manifest cap, handbook, rule map, table_version outputs, declaration and sample), F 44,000. About 192,000 bytes of review diff expected, high about 212,000 (stop and report), stop 215,000, under the 350,000 ceiling; the plain group sum is about 160,000. No split after the plan (RR-1238, RR-1221).

Ids (claimed in ~/Buildo-scratch/ids): MB-122, MF-160, M-521; at launch round-302, round-303, round-loop1-96. Queue: the McBylaws queue (MB-122) and the McFrontend queue (MF-160, the report declaration and its goldens move by one seed-hash line); both rows are written at launch.

Source: the field check and the trace of 2026-12-22 (~/Buildo-scratch/lanes-20261222/field-db-check/FIELD-DB-CHECK.txt, GAP-TRACE.txt) and the ruling of Gap-Grounder-R7 (~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt). Database counts below are the trace's and were not re-run by the grounder.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The rule is quoted with file:line in the plan: RR-1340 (MORNING-DECISIONS.md:7290, the verbatim line; :7289 is its heading), Spec 69a M-190 (:315), M-186 (:305), M-183 (:300), M-461 (:610), M-478 (:627), M-481 (:630), M-499 (:648), M-475 (:624), M-201 (:343) and the dated-note row form of section 1a (:136-141, precedent :697-704); evaluate-l3.mjs:77-78 (arith passes an open operand), :115-116 (min passes an unlimited or unregulated operand), :202-204 (compare refuses a non-number; the refusal is :204), :331 (not applicable reads as unregulated), :349-354 (an absent target is a refusal unless optional), :494-500 (readRegulated; :498-499 return false for unlimited, unregulated and an optional absent); the three catalogue rows (layer3-catalogue.json:379, :385, :387) and the fitted-family texts (:236); and the McBylaws queue :107 (Process 1; the plan names it by its words, standard B8).
- [ ] #2 Before any edit, reading (b) is run on every answer key: the golden-25 lots (the six RM lots first), the five example lots, fitted-pitched.json, the CoA expected sets and the real CoA decisions on the affected lots, and the edge inputs (not applicable, unregulated, unlimited, undecided, absent, no overall limit, a dropped storey, 4-storey lots). Reading (c) is the red run on the parent and reading (a) is shown once as open (no pitch source). The result table is committed with the query that finds the affected lots.
- [ ] #3 The pitched peak is never above height_max_m, proven by a test independent of the catalogue (H - dropped x 2.512), and (b) contradicts no answer-key lot. If a key contradicts it, the card stops and the operator is asked in his terms; it does not fall back to (c).
- [ ] #4 The switchboard reading row reading:pitched_peak_at_overall_height_limit has id, ruling (RR-1340), reason, confidence (medium) and evidence, and the switchboard confidence test is green with the new reading count.
- [ ] #5 The changed rows are proven by tests that are red before the edit and green after, on the real hooks; every existing key line and every regulated lot is byte-unchanged; the regulated-lot differential test reproduces the stored peak; gfa_* rows and roof_pitch_a do not move.
- [ ] #6 The affected lots are counted by reason before and after on the test stack, read-only, with one test-stack-only run in a job folder outside the repo; no dev write. Predicted: 1,368 lots move to computed on height_fit_pitched_m, roof_allowance_pitched_m and main_wall_height_fit_pitched_m, with peak = height_max_m on each; the other houseplex rows do not move.
- [ ] #7 RR-1340 is recorded verbatim in the new register row M-521, a decision-log entry (backlog/decisions) and the switchboard evidence; M-461 and M-499 each carry a dated note as a separate dated-note row below the table (Spec 69a section 1a, M-246 form, 69a:136-141), their own text unchanged and no long row rewritten.
- [ ] #8 The two named non-changes are tested and reported: the stored pitched floor area equals the flat floor area by the formula, and roof_pitch_a stays not applicable (RM) or unregulated (RT).
- [ ] #9 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #10 M2: not applicable on this card, with the reason: its commits change no stored value, golden value, binding, part or text of the page (the goldens move by one seed-hash line). The report draws the new peak and wall only after the recompute of task-571, which carries M2 (its acceptance #8).
- [ ] #11 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [ ] #12 M4: not applicable, no report binding is added or changed by this card.
- [ ] #13 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected) and what it reused.
- [ ] #14 M6: the integration seat and the reality-check seat answers are on record as finding lines, each ruled by the grounder.
- [ ] #15 M7: no mock page file, mock-only text or trial data is in the diff.
- [ ] #16 The fitted-family own texts for height_fit_m and main_wall_height_fit_m (layer3-catalogue.json:236) are edited so they are true on the (b) lots; the family test F4 and the catalogue pin stay green.
- [ ] #17 No guard is added for an unlimited pitched peak (no overall limit with a numeric storeys cell) or for a wall above the peak (no new word, RR-1329). Both are tested (E7; wall is at most the peak and the peak at most height_max_m on every computed case) and counted on the test stack. A count above 0 for either stops the card for the operator, one item, in his terms.
- [ ] #18 The M-201 gap is reported, not fixed: the test-stack run counts unlabelled RM houseplex lots by stored height_m (M-201, 69a:343, RATIFIED, lock src/tests/bylaw-m201-rm-houseplex-height.logic.test.ts, is already ruled, so no new ruling is needed).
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-23 (orchestrator; RR-1340, operator, verbatim: "2. definitely b", answering the orchestrator's question on the 1,368 houseplex lots, 1,366 RM and 2 RT, where the by-law sets an overall height limit and no main wall height limit: is the pitched-roof peak the overall height limit, reading (b), the peak less any dropped storey; earlier RR-1326, operator, verbatim: "Why doesn't a real lot have both roof types - they can build either in all cases."): this card is no longer held. It builds reading (b) by the McBylaws and McIncrement route: tests first, a switchboard reading row with confidence and evidence, a test-stack run, and a dev run only in task-571 on the operator's typed GO.

Dated note 2026-12-23 (scope grounder Scope-Grounder-B2; not a ruling beyond RR-1340): scope is three catalogue rows, not two. main_wall_height_fit_pitched_m joins because it reads the same not applicable cell and the report shows the peak and the wall as a pair (RR-1221, RR-0544); undo: revert that one row. roof_pitch_a stays not applicable (no pitch source; the peak is the datum). Reading (a) is shown once as a finding and not built; (c) is today's behaviour and is the red run. No new refuse word. The generated table_version outputs join the Files line because every file under scripts/seeds/bylaw/ is hashed.

Dated note 2026-12-23 (scope grounder Scope-Grounder-B2; RR-1238): size re-priced now, expected about 112,000 and high about 118,000, stop 150,000; a split after the plan is not allowed.

Dated note 2026-12-23 (Choice-Grounder-R3, a grounder under RR-1292 and RR-1311, reversible; not a ruling beyond RR-1340): corrections to the scope ruling of 2026-12-23. (1) Acceptance 1's evaluator lines are corrected to :77-78, :115-116, :202-204, :331, :349-354 and :494-500, and RR-1340's verbatim line is MORNING-DECISIONS.md:7290 (:7289 is its heading). (2) The scope ruling's C4 said the report declaration and the page fixtures do not move; they move by one seed-hash line each (scripts/surfaces/_schema/report-v2.decl.json, 72 files under src/tests/fixtures/surfaces/report, the page goldens, web_landing.sample.json; precedent 7cdc9f5e9), and they are McFrontend paths, so the build commit carries McFrontend-Task: MF-160 with its prereg and panel record (precedent: MB-121 with MF-134). The bindings, ids and units do not move, so the "Not in scope" line stands. (3) The scope ruling's concern that an absent main wall cell would take reading (b) is refuted: none of the three rows lists main_wall_height_m in optional_targets, so an absent cell gives missing_input:absent_target (evaluate-l3.mjs:349-354). Undo: restore the old lines.

Dated note 2026-12-23 (Choice-Grounder-R3 under RR-1292 and RR-1311; each reversible): (1) the dated notes on M-461 and M-499 go in as two separate dated-note rows (Spec 69a section 1a, M-246 form), not in-row rewrites of 7,000-byte lines; undo: rewrite in-row, about 65,000 bytes more. (2) The fitted-family own texts of the peak and wall members are edited (RR-1221); undo: restore them. (3) No guard for an unlimited peak or a wall above the peak: tests and a test-stack count only; a count above 0 stops the card for the operator. (4) Spec 133's size cap is raised to 150,000 bytes by a reviewed hand-edit with a new why that names this card; undo: revert the value and the why. (5) The two preregs go in two commits (the MB prereg alone, then the MF prereg with its panel), as task-191 did, because a commit with two prereg files has two layer23 paths and the sole-prereg exemption needs one. (6) The size is re-priced to the line in the Description; this supersedes item 4 of RR-1341 (112,000 expected, stop 150,000).
<!-- SECTION:NOTES:END -->
