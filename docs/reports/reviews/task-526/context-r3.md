# Review context for task-526 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 3)

## Task
task-526 COST.P9 Cost wording lands in the specs: computed at each open, not stored (Spec 88, FE-39, Spec 69a, policy doc status; RR-0934, RR-0939)
status: RUNNING · milestone: none · assignee: @lane-mcrecords526 · labels: COST, LANE-RECORDS

## Description
Record card, cut out of task-79 on the planner's recommendation (PLAN-79-v1 O0, ~/Buildo-scratch/lanes-20261208/planners/PLAN-79-v1.md; RR-0477 own card). Lands the operator's cost direction in the specs: cost is computed on the server at each open by Spec 88's one cost function on the stored size and the live rates, and is not stored (McStorage policy v2 rule P9; its open point 3 answered yes). Operator, verbatim, RR-0934: "yes - ground this and update the spec in this card with the direction P9's and update the spec itself as well.  Just ensure we are using the most up to date cost table (we had a previous one) - we have had issues before using older versions". RR-0939: "get the update to the spec I dont care which card". Four dated notes with prior text kept (Spec 88, Spec 135 FE-39 with its Current reading restated, Spec 69a P9 row, the policy doc status and point 3 mark) and the generated Spec 136 (Spec 133 if it moves); a pre-registration commit alone first, then the notes. Records only: no code, no migration, no database step. STOP if scripts/surfaces/_schema/surface-rule-map.json moves (then the text rides task-79). The Current reading note may not carry the date 2026-12-08 (the generator refuses a reading that cites its own date): land on a later day. The note texts and steps are in the Implementation Notes (PLAN-79-v1 sections 2 and 5, as the planner wrote them).

Files: docs/specs/01-pipeline/88_parcel_cost_model.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, backlog/docs/doc-16 - McStorage-policy-v2.md

## Acceptance criteria
- #1 The four dated notes and the policy doc status land with prior text kept
- #2 FE-39 Current reading restates the notes; every generator check is green; surface-rule-map.json unchanged

## Implementation Plan
(none)

## Implementation Notes
#### 2. Part S: the spec text (lands first)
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

#### 5. Can Part S close and fold on its own, sooner? Yes.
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

## References
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md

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
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer) — "These look great - teh 13 are perfect. Task 430 becomes three small things: stop the clipping, make each line reflect its notes, and add these 13 lines. Item 9 stays a pointer, so the page does not grow by copying tables." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1901)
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
- RR-0656 costs read Not yet available — "1. yes 2. yes 3. yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3352)
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
(no milestone file for "none" under backlog/milestones)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

(no linked documents)

## Decisions naming this task
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer) (names RR-0384) — "These look great - teh 13 are perfect. Task 430 becomes three small things: stop the clipping, make each line reflect its notes, and add these 13 lines. Item 9 stays a pointer, so the page does not grow by copying tables." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1901)
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0656 costs read Not yet available (names RR-0656) — "1. yes 2. yes 3. yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3352)

## Prior reviews and lane reports
### task-526 (this task)
- (none)

## Dependencies
- (none)
