---
id: TASK-526
title: >-
  COST.P9 Cost wording lands in the specs: computed at each open, not stored
  (Spec 88, FE-39, Spec 69a, policy doc status; RR-0934, RR-0939)
status: BUILT
assignee:
  - '@lane-mcrecords526'
created_date: '2026-12-08T17:12:00Z'
updated_date: '2026-12-09T02:49:00Z'
labels:
  - COST
  - LANE-RECORDS
dependencies: []
references:
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - docs/reports/lanes/2026-12-09/mcrecords526/REPORT.md
  - docs/reports/lanes/2026-12-09/mcrecords526/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcrecords526/TRIAGE.md
type: record
ordinal: 204210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Record card, cut out of task-79 on the planner's recommendation (PLAN-79-v1 O0, ~/Buildo-scratch/lanes-20261208/planners/PLAN-79-v1.md; RR-0477 own card). Lands the operator's cost direction in the specs: cost is computed on the server at each open by Spec 88's one cost function on the stored size and the live rates, and is not stored (McStorage policy v2 rule P9; its open point 3 answered yes). Operator, verbatim, RR-0934: "yes - ground this and update the spec in this card with the direction P9's and update the spec itself as well.  Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions". RR-0939: "get the update to the spec I dont care which card". Four dated notes with prior text kept (Spec 88, Spec 135 FE-39 with its Current reading restated, Spec 69a P9 row, the policy doc status and point 3 mark) and the generated Spec 136 (Spec 133 if it moves); a pre-registration commit alone first, then the notes. Records only: no code, no migration, no database step. STOP if scripts/surfaces/_schema/surface-rule-map.json moves (then the text rides task-79). The Current reading note may not carry the date 2026-12-08 (the generator refuses a reading that cites its own date): land on a later day. The note texts and steps are in the Implementation Notes (PLAN-79-v1 sections 2 and 5, as the planner wrote them).

Files: docs/specs/01-pipeline/88_parcel_cost_model.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, backlog/docs/doc-16 - McStorage-policy-v2.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The four dated notes and the policy doc status land with prior text kept
- [x] #2 FE-39 Current reading restates the notes; every generator check is green; surface-rule-map.json unchanged
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## 2. Part S: the spec text (lands first)
Five edits, each a dated note with prior text kept:
- S-A. Spec 88: a new paragraph after :98.
- S-B. Spec 135 FE-39: a ruling note before the old reading, and the old reading restated.
- S-C. doc-16: a status update after :8, and a mark on :140.
- S-D. Spec 69a: a new "| | *Dated note ...*" row after :698, in the same five-cell form as :698. The M-67 text is unchanged.
- The MB-94 queue note goes to the orchestrator (§6 O1), not the lane.

Text (the lane places it; <D> is the landing date and must not be 2026-12-08, see S-B):

S-A (Spec 88, after :98):
Dated note 2026-12-08 (M-246, prior text kept; Spec 88 sections 2.3 and 2.4; Spec 69a M-67; McStorage policy v2 rule P9, backlog/docs/doc-16 - McStorage-policy-v2.md:38, amendment A-S88; RR-0934, operator, verbatim: "yes - ground this and update the spec in this card with the direction P9's and update the spec itself as well.  Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions"; RR-0939, operator, verbatim: "get the update to the spec I dont care which card"; ruled 2026-12-08, written <D>): for an opened lot the price is rate x escalation x adjustment x the lot's size, by the same exported lineCost (premium 1 for a scenario line, section 2.6 note 2026-11-12), on the size in the lot's stored Layer 3 record and the rates read from archetype_cost_rates and logic_variables.cost_escalation_index at that open. It is computed on the server at each open, joined by (parcel, option), and is not stored in the Layer 3 record or anywhere. M-67 stands: Layer 3 produces sizes only; the formula, the rates and the line definitions (SCENARIO_COST_LINES and the parcel_cost_lines rows) stay Spec 88's, and the producer calls lineCost without editing a Spec 88 file. The batch capture of the scenario lines into parcel_cost_menu (J10) stays for the bounded cohort as the sameness check of the producer's price and is not read by the report page. The rate in force is the live archetype_cost_rates row read at the open, never a copy or an earlier capture; the 13-line menu (premium-inclusive, stored per lot) is not the customer price. The notes dated 2026-11-09 (:98, :119) stand for the capture; nothing in them is withdrawn.

S-B (Spec 135 FE-39). Insert the ruling note immediately before the 2026-11-22 reading:
Dated note 2026-12-08 (M-246, prior text kept; FE-39 · McFrontend queue · lane mcrecords79; RR-0934, operator, verbatim: "<the RR-0934 words as in S-A>"; RR-0939, operator, verbatim: "get the update to the spec I dont care which card"; policy doc-16 amendment A-FE39 cost sentence, policy text, not operator words; ruled 2026-12-08, written <D>): the cost sentence "cost comes from the Spec 88 scenario lines, joined by the producer (M-67 kept, EI-D8)" reads "cost comes from Spec 88's lineCost on the record's size and the current Spec 88 rates, computed on the server at each open and joined by (parcel, option); no price is stored (M-67 kept)". SUPERSEDED, prior text kept: that sentence as written; the 2026-11-20 statement that the cost sentence is NOT amended and waits for open point 3; and the sentence of the 2026-11-22 Current reading "The cost sentence is not amended; it waits for open point 3 of doc-16 section 7." The reading is restated by the next note.

Then REPLACE the 2026-11-22 reading note with one reading note in the strict form. The generator's own refusal says "restate it" (generate-surface-handbook.mjs:84). RR-0384 asks that each line reflect its notes. The old reading's cost sentence is kept above by quotation.
Dated note <D> (M-246, prior text kept; FE-39 · McFrontend queue · lane mcrecords79; RR-0384, operator, verbatim: "Approved"; lane text restating the notes dated 2026-11-20, 2026-12-01, 2026-12-08 of this row, not an operator word and not a ruling): Current reading: One record per lot and option, computed on first open (or track, or owner input) and stored with its stamp; a record whose stamp differs is never served and is recomputed (ST-5 as amended). Cost is never stored: it is computed on the server at each open by Spec 88's lineCost on the record's size and the current Spec 88 rates (premium 1) and joined by (parcel, option); M-67 is kept. When the web live switch flips, engine numbers go to every paying user at once, not testers only (operator "4 a"). A value with no stored field shows Not yet available, and the cost tiles show it until the cost run (RR-0661 A2, RR-0656 item 2). The amendment texts are policy text of doc-16, not operator words. (from notes dated 2026-11-20, 2026-12-01, 2026-12-08). The cell text above is kept.
- Dating: the ruling note carries 2026-12-08, the ruling date (grounder draft A form, with "written <D>"). The reading carries <D>.
- If <D> is 2026-12-08, the reading would cite its own date (:94): STOP and land on a later day.
- The lane names in both notes are the lane that writes them. If the record card carries Part S, its lane name goes there.

S-C (doc-16). Add after the status paragraph at :8, without editing the old words:
[UPDATE 2026-12-08 by RR-0934 and RR-0939: open point 3 is answered yes. The cost wording (A-S88, rule P9, the A-FE39 cost sentence) lands in Spec 88, Spec 135 FE-39 and a Spec 69a McStorage note by <card>. "Three WAIT" now reads "Two WAIT" (the A-ST3 ceiling clause, A-ST5b); prior text kept.]
Append to section 7 point 3 (:140): [ANSWERED 2026-12-08 by RR-0934: yes]

S-D (Spec 69a, a new row after :698):
| | *Dated note 2026-12-08 (M-246, prior text kept; McStorage rule P9 · McBylaws queue · lane mcrecords79; RR-0934, operator, verbatim: "<the RR-0934 words>"; RR-0939, operator, verbatim: "get the update to the spec I dont care which card"):* P9 is ruled: cost is computed on the server at each open by Spec 88's lineCost on the record's size and the current rates, and is not stored. M-67 stands unchanged. SUPERSEDED, prior text kept: "P9. Cost (WAITS open point 3) ... Spec 88 and M-67 stand as written until the operator rules" in the note at :698, and its Lock "WAITS open point 3". | <remaining cells in the :698 form; last cell: "Landed <D> (<card>); P9 ruled 2026-12-08"> |

Generated outputs of Part S (each --write is followed by its --check):
- node scripts/surfaces/generate-surface-handbook.mjs --write rewrites Spec 136. The fe.39 line gets the new reading text, and its Status line moves from "+4 dated notes" to "+5".
- scripts/surfaces/_schema/surface-rule-map.json is expected UNCHANGED. A move is a STOP: it is a scripts path, and the record card could not carry it.
- node scripts/generate-bylaw-handbook.mjs --check covers Spec 133. If it moves, run --write; Spec 133 is on the Files line.
- Every other --check the pre-commit runs stays green, among them mcbylaws gate.mjs --staged and spec-split-check.mjs.
- Tests green by file: npm run test -- src/tests/surfaces/handbook-rule-map.logic.test.ts. FE-39 stays in READING_IDS, and the notes count holds.

## 5. Can Part S close and fold on its own, sooner? Yes.
- It is records only:
- Specs 88, 135 and 69a, doc-16, generated Spec 136 (and Spec 133 if it moves), the card and the review context;
- no src, scripts, mobile or migrations path, so check-task-files does not fire;
- no layer23 or frontend path, so cite-arms does not fire;
- no DB step and no operator question, so it has its own card under RR-0477.
- Tool requirements for such a card:
- type record;
- status LATER or WAITS at launch (backlog-lane.mjs:65);
- names no code file (codeTypeError);
- a Files line is optional (no code staged), but it is written anyway: the five doc paths and the context dir;
- the brief gives the record-only lens set "compliance only" (backlog-lane.mjs:195);
- a separate grounder (GROUNDER.md);
- check-lane-close.mjs;
- fold by the fold tool, prereg step first (S1), then S2.
- Review: one part, about 32,000. It does not wait on mig-NNN, the cost lines or any DB job.
- STOP condition: if generate-surface-handbook --write moves surface-rule-map.json (a scripts path), the record card cannot carry it. Part S then rides task-79.

2026-12-09 taken on the board at lane launch (lane mcrecords526, worktree /Users/brettpreston_macmini/Buildo-wt-mcrecords526, branch wf2/mcrecords526), RR-0240

2026-12-09 S1, the pre-registration (lane mcrecords526, PLAN-79-v1 section 4 S1, the ST.N1 form of e397aae12): committed alone with this card and the launch context file docs/reports/reviews/task-526/context-r1.md (sha256 524f915f9aa2), which carries the note texts S-A to S-D. Expected moves of S2: Spec 88, one dated paragraph (S-A); Spec 135 FE-39 Status cell, the ruling note dated 2026-12-08 placed before the 2026-11-22 reading and that reading replaced by one reading dated 2026-12-09 restating the notes dated 2026-11-20, 2026-12-01, 2026-12-08 (S-B); doc-16, one status line after the title line 8 and a mark on section 7 point 3 (S-C); Spec 69a, one new row after :698 (S-D); generated Spec 136, the fe.39 line only (the new reading text, +4 dated notes to +5); Spec 133 only if its --check moves. Expected unchanged: scripts/surfaces/_schema/surface-rule-map.json (a move is a STOP) and docs/specs/00-architecture/00_system_map.md (the notes carry no backtick code path). Cites re-read at the worktree head 5422fa767 (after the task-79 fold c9fbc07ea): none of this card's line cites moved (Spec 88 :98, :119, :140; Spec 135 :61; doc-16 :8, :38, :140; Spec 69a :127, :698; generate-surface-handbook.mjs :84, :94, :97; backlog-lane.mjs :65, :195); outside this card's text, the policy cite in doc-16:38 of lineCost's export (parcel-cost.js:578) now reads :601 after task-79 (policy text, not edited here).

2026-12-09 S1 cite precision (lane mcrecords526): the generator lines named in section 2 did not move since the plan's head cbfee7ba1, but they point near, not at, the refusals: the "restate it" refusal is generate-surface-handbook.mjs:89 (the card says :84, the doc comment of readingOf), the own-date refusal is :99 (the card says :94), the 800-character refusal is :102; the LATER-or-WAITS refusal is backlog-lane.mjs:66 (the card says :65). No text of this card's notes depends on these numbers.

2026-12-09 S2 (lane mcrecords526): the notes S-A to S-D land as written in section 2, the landing date <D> = 2026-12-09, <card> = task-526, the lane name in the FE-39 and 69a notes = mcrecords526. Placement, recorded as deviations: S-A sits at the end of Spec 88 section 2.4 (after the 2026-11-09 scenario-line-shape note, before 2.5), not directly under :98, because :98 heads a table (:100-:105) that a paragraph would split, and so the cites :98 and :119 inside S-A stay true; S-C's status line is a new line after the title line 8 (doc-16 is updated through backlog doc update, which also set updated_date), and point 3 is now :141. Generated: Spec 136, the fe.39 line only (the new reading, +5 dated notes); Spec 133 moved (its --check was stale after the 69a row): the m.516 line +10 to +11 dated notes, because the new 69a row sits in the continuation rows after :698 as the plan places it. scripts/surfaces/_schema/surface-rule-map.json unchanged; the system map regenerated in memory is identical to the committed file. Cost table (RR-0934 'the most up to date cost table'): the table the notes name is archetype_cost_rates (migration 205:14, seed 205:25, HOUSEPLEX added by 298:30), read whole at each run by readCostContract (scripts/lib/compute/compute-parcel-cost-estimates.js:92-98); the older table is trade_sqft_rates (migration 096:28, the Spec 83 lead cost model), which the parcel cost code does not read; the stored 13-line parcel_cost_menu is the other older price, and S-A says it is not the customer price. Not fixed by this card: the rows of archetype_cost_rates are dated 2026-06-30 (205:25-37) and the rate refresh is MB-90, still WAITS (.cursor/MCBYLAWS-QUEUE.md:853).

2026-12-09 output review round 1 inputs (lane mcrecords526): fresh context docs/reports/reviews/task-526/context-r2.md (backlog-brief.mjs); the whole review diff of check-lane-close.mjs --review-diff task-526 (75,325 characters, six files) cut by rule-lists.mjs lens-input into: compliance surface-136 p1 and p2, compliance plan-protocol (one part), engineering eng-all p1 and p2. The station is not run from this session (orchestrator: no full suite from the lane session); it is owed on the work head 5f97e93d3 before the close.

2026-12-09 output review round 1 outputs (lane mcrecords526): five DeepSeek lens outputs filed unedited (compliance surface-136 p1 4 findings and p2 4, compliance plan-protocol 0, engineering eng-all p1 0 and p2 3; 11 findings: 1 HIGH, 5 MED, 5 LOW) and FINDINGS.md from rule-lists.mjs findings. The lane does not rule its own findings: grounder owed (a separate grounder writes GROUNDER.md in docs/reports/lanes/2026-12-09/mcrecords526/). Status stays RUNNING.

2026-12-09 review round 1 fixes (lane mcrecords526; grounder Sonnet-Rule-OG526, GROUNDER sha256 1dbdd13ed484, 4 CONFIRMED, 7 REJECTED), each by the grounder's fix line: p1#1 and p2#3 (one edit) the Lock cell of the new Spec 69a row names OWED task-277 (ST.C1, cost at open) and keeps that the WAITS Lock of P9 at :698 is answered by the ruling; p1#2 the P9 cite reads doc-16 :40 (not :38) in Spec 88 :127 and Spec 69a :699; correction of the S2 note above: doc-16 section 7 point 3 is now :142, not :141 (the S2 insert added two lines above it); p2#1 the new Spec 69a row marks waiting item (2) of the 2026-11-20 ST-5 row at :697 SUPERSEDED by RR-0934, quoting it, the old text left in place. Cites re-read at the head after the edit: doc-16 :40 is the P9 row, :142 point 3; Spec 69a :697 holds item (2), :698 the P1 to P12 note, :699 the new row; Spec 88 :98, :119 the 2026-11-09 notes, :127 the new note. Both handbook --check green with no move (Specs 136 and 133 unchanged by the fix); the system map unchanged in memory. The round 1 grounder file is kept outside the lane folder (round 2 re-makes the review files under the same names; the task-519 and task-527 form).

2026-12-09 output review round 2 (lane mcrecords526): after STATION PASS on 9ca06f2ff (third run) and the Review round 1 line 6e81bcbc1; fresh context docs/reports/reviews/task-526/context-r3.md; the whole review diff of check-lane-close.mjs --review-diff task-526 (75,726 characters, six files) cut by lens-input into compliance surface-136 p1 and p2, compliance plan-protocol, engineering eng-all p1 to p3 (p3 new in this round); the same names as round 1, overwritten. Six DeepSeek outputs filed unedited: 12 findings (1 HIGH, 3 MED, 8 LOW) in FINDINGS.md. The lane does not rule them: grounder owed.

2026-12-09 dated note (lane mcrecords526, the close): the separate grounder Sonnet-Rule-OG526R2 ruled output review round 2 at e8d932e04: 12 ids, 0 CONFIRMED, 12 REJECTED (the lens HIGH surface-136-p2#1 and the three lens MEDs among them), 0 CONFLICT; no CRITICAL, HIGH or MED open, so no ruling:RR-0385 line is owed and no round 3. GROUNDER.md is its file placed byte for byte by save-report (sha256 36e6718e9e7b); TRIAGE.md carries the round 2 header and no outcome line; check-lane-close.mjs --outcomes: checked 0 ids. Acceptance at the close: #1 ticked (evidence: 5f97e93d3 S-A Spec 88, S-B Spec 135 FE-39, S-C doc-16 status and point 3, S-D Spec 69a, prior text kept; 9ca06f2ff round 1 fixes); #2 ticked (evidence: FE-39 Current reading dated 2026-12-09 restates the notes dated 2026-11-20, 2026-12-01, 2026-12-08; surface-handbook and bylaw-handbook --check green; scripts/surfaces/_schema/surface-rule-map.json unchanged; STATION PASS on 9ca06f2ff, the handbook-rule-map lock green in it). Definition of Done 1, 3, 4, 5, 7, 8 ticked; 2 left open (records only: no test was written, none was owed); 6 left to the orchestrator (the queue row on the board); 9 left open (the card names no principles); 10 is the reply's. Station: runs 1 and 2 on 9ca06f2ff FAILED on three test-runner worker timeouts in src/tests/backlog/backlog-lane.logic.test.ts (every reported test passing), run 3 PASSED; after it only records changed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcrecords526/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-OG526 on the outputs of 8d747b46e, sha256 1dbdd13ed484, saved once by save-report and moved out before any commit, never committed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcrecords526/TRIAGE-r1.md (fix 9ca06f2ff, STATION PASS on 9ca06f2ff at the third run; two earlier runs on the same head FAILED with 3 worker timeouts in src/tests/backlog/backlog-lane.logic.test.ts, all reported tests passing, kept as station-run1-9ca06f2ff.fail and station-run2-9ca06f2ff.fail)

Landed on wf2/mcrecords526 (records only): c166521f8 S1 pre-registration with the launch context; 5f97e93d3 S2 the notes S-A to S-D (Spec 88, Spec 135 FE-39 with its Current reading restated, doc-16 status and point 3, Spec 69a P9 row) and the generated Specs 136 and 133; 58556cf7d and 8d747b46e review round 1 records; 9ca06f2ff round 1 fixes; 6e81bcbc1 the round 1 line; e8d932e04 review round 2 records; the round 2 grounder and triage commit. Hooks green on every commit; STATION PASS ~/Buildo-scratch/push-station/pass/9ca06f2ff7f83febd0406147e08782c80889a059.pass (third run; runs 1 and 2 on the same head failed on test-runner worker timeouts, kept on record). surface-rule-map.json and the system map unchanged. Open, outside this card: the archetype_cost_rates rows are the 2026-06-30 seed and the rate refresh MB-90 still waits.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-09/mcrecords526/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcrecords526/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
