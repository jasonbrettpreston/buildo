---
id: TASK-138
title: >-
  R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed
  element...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-20T16:32:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:R6-CARD
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:FIT
  - comp:BLD
  - comp:HS
  - comp:STO
  - R09
  - LANE-REPORT
milestone: m-8
dependencies:
  - TASK-97
  - TASK-100
  - TASK-122
  - TASK-123
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-CARD
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L418 sha256=4153d4a4b736
  - >-
    ~/Buildo-scratch/mcfrontend/fields/REPORT-SCENARIO-TABLE-v4.md#L555
    sha256=06525b7973be
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 1080
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: R6-CARD Renovation card section (RA RI RB, RE RF; UB excluded until a designed element exists, panel X) in the page table: blurred until footprint, storeys, basement entered; binding to the on-demand owner-entry result; no Build bigger / CoA block (LC-49) + the existing-house input and the lawfully_existing_status yes/no question on the renovation cards (unanswered = relief applies with disclosure, M-192; no turns it off); this is the later ruling R-INC6-1 and amends the M-158 default for these cards only

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: [object Object]

Plan text at the snapshot: WAITING on 6c.9; ST-4 is A-ST4 (owner input stored on entry and stamped); the p95 <= 1 s read budget does not apply to an owner-input recompute
landingPush: with 1.3 (W): push 9 (8.33) if RES-R10/R11 are approved, else push 12 (L.11)
slicePart: (3) binding / (5) page part
planNote: integrate: landingPush with 1.3 (W): push 9 (8.33) if RES-R10/R11 are approved, else push 12 (L.11) (R6-CARD depends on 1.3, which is after J9 (8.28); the lane placement (push 7 or 8) precedes J9)
planNote: gaps: title + the existing-house input and the lawfully_existing_status yes/no question on the renovation cards (unanswered = relief applies with disclosure, M-192; no turns it off); this is the later ruling R-INC6-1 and amends the M-158 default for these cards only (closes R+24, R+25, delta #56, #57)
planNote: holistic: status WAITING on 6c.9; ST-4 is A-ST4 (owner input stored on entry and stamped); the p95 <= 1 s read budget does not apply to an owner-input recompute (the storage review that this status waited on is answered)
who (plan text): lane
element ids delivered: R+24, R+25
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
Dated note 2026-12-08 (task-79, PLAN-79-v5 section 8 O1; plan review ruled by grounder Sonnet-Rule-PG79, fold check PASS, evidence commit 5a9c86111): on cost, the renovation lines are RR-0944's six (back, back and up, expand envelope, gut job, basement renovation, basement underpinning; new basement disregarded), built on task-79; this card's 'RA RI RB RE RF; UB excluded' title is superseded on cost.

Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 sections 3 and 7; RR-0632, RR-0985): task-485 keys the main pictures by option and chooses them by the storeys the option states in its From the side storeys line. When this card adds that line for Option 7, its main picture shows. The renovation card pictures r1 to r5 are this card's; the saved tuner rows exist for interior 2, 3 and 4 storeys and none for corner lots. Two questions stay open here: which of the three saved set1 renovation phone files is the one to use (REPORT-4 Q4), and the Option 7 storey count against r1 to r4 (REPORT-5).

Dated note 2026-12-09 (orchestrator; RR-1022 MD:5432; PLAN-191-v2): task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), plus the capped reno_back_gfa_m2 (Back Size). reno_up_fit_gfa_m2, reno_back_distance_max_m and reno_ex_depth_m are supporting rows and are not drawn. Owed here: the page text of the depth-assumption flag word (Q2) and of the fitted height and main-wall refuse words; the R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures (Rear 13.5, Height 8.2, Main wall 5.3) do not follow the engine's formulas; the sample text is this card's. This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; PLAN-191-v3b): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. A very shallow Back is shown as computed (option B, the default); a No Back fits floor under 3 m (option A) is pending the operator and not built. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-1022; RR-1025; PLAN-191-v3d): this note supersedes the note of the same date above. task-191 adds the rows this card binds on the Option 7 main card: reno_back_depth_fit_m (Addition), reno_back_width_m (Width), reno_back_rear_yard_m (Rear), reno_back_footprint_fit_m2 (Footprint), reno_back_storeys (storeys), reno_back_height_m (Height), reno_back_main_wall_m (Main wall height), and the capped reno_back_gfa_m2 (Back Size). reno_ex_depth_m, reno_back_distance_max_m and reno_up_fit_gfa_m2 are supporting rows and are not drawn. Owed here: page text for the flag existing_depth_from_footprint_assumed and the reason words existing_depth_beyond_lot, no_back_room, back_below_min_depth (a Back under 3 m reads No Back fits, RR-1025), fit_inputs_missing, fitted_height_above_max and fitted_main_wall_above_max; feet and metres for the new length and area rows (metric is stored); the Option 7 "Not yet available" text on B12. The R+24 tag is retagged to task-138 by task-191 (TG3). The mock's illustrative Back figures do not follow the engine (A0175 before the cap: Rear 12.2, not 13.5; after the cap and the floor, A0175 shows No Back fits). This card depends on task-191.

Dated note 2026-12-09 (orchestrator; RR-0994 (2), operator, verbatim: "2. its just option7 - yes", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5269; RR-0991; PLAN-485-v8 sections 2 and 7; the note of 2026-12-08 is kept): task-485 stores the Option 7 main picture under o7/renovation_addition/back and the renovation pictures under o7/renovation_addition/back_and_up (r5), o7/renovation_expand (r4), o7/renovation_interior (r3), o7/renovation_basement_underpinned (r2) and o7/renovation_basement_finish (r1). The spellings back and back_and_up are proposed in PLAN-485-v8; the orchestrator's key-spelling decision governs. This card draws them. The Option 7 main picture shows once Option 7 states storeys.

Dated note 2026-12-09 (orchestrator; RR-1044, operator, verbatim: "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5567; RR-1045, operator, verbatim: "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build", :5573; RR-1047 item 1, operator, verbatim: "1. For option 7 it is blurred out because we dont know the stories - we need to wait for the user input. We could have a default 2 stories here.", :5586; RR-1048, operator, verbatim: "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation", :5592; RR-1049, operator, verbatim: "yes best fitted maximum", :5598; PLAN-485-v8 sections 2 and 3; the notes of 2026-12-08 and 2026-12-09 are kept): task-485 chooses each option's main picture by the storeys of that option's best-fit max build (the fitted building's storeys, RR-1049), read from the field the option's From the side storeys line binds. Option 7's storeys are not known until the user input (RR-1047 item 1). "We could have a default 2 stories here" is his proposal, not yet a build rule; this card's plan puts it to him. The stored candidates for Option 7's count are reno_back_storeys (layer3-catalogue.json), ex_storeys (an owner input) and env_storeys (building-types.json renovation facts and envelope_rows). Until this card binds Option 7's storeys line, Option 7 and r1 to r5 are stored and not drawn by task-485. RR-1048 (:5592, :5594) has three parts. (a) Choosing the main pictures of Option 7 and r1 to r5 once the user inputs are calculated is this card's (RR-1018): it binds Option 7's storeys, and task-485's reader serves the pictures. (b) Their side pictures are task-525's. (c) The top views drawn during the animation are task-537's. "The others" meaning r1 to r5 is a reading (:5594), not a ruling. The loader's half-storey rule (RR-1039: 1.5 picks the 2 storey version, 2.5 picks the 3) is for the animation; whether the pictures follow it is for this card's plan.

Dated note 2026-12-20 (orchestrator; RR-1218, operator, verbatim: "These two tasks need to be updated in light of the new mock - there are no blurred lines and how do these fit with the current options in the mock?"; RR-1219, operator, verbatim: "Look at task 137,138 and card B together and determine the optimal path."; RR-1222, operator, verbatim: "1 yes 2. I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent 3. yes 4. No 5. yes."; RR-1170 items 1b and 1bc, RR-1154 items 4 and 5, RR-1155, RR-1136, RR-0944, RR-0994, RR-1048, RR-1049, RR-1163, RR-1185, RR-1198, RR-0960, RR-1070; the earlier notes are kept): the design this card builds from is the phone report mock v24, ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v24.html (options option-r1 to option-r6, the house question, the renovation loader), and for the web report candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (RR-1070). Both replace the draft v3 pointer and the unapproved v4 candidate of the note of 2026-12-08. Nothing is blurred, on the phone and on the web (RR-1170 item 1b, RR-1218, RR-1222 item 5): before details the report shows the existing house, the prompt "Add house details to calculate" and the form; after them, six whole renovation options. This card builds task-137's words (task-137 is merged into this card, RR-1222 item 1): the six names as the mock spells them, the chip words Back + up, Back, Envelope, Gut job, Basement, Underpinning, the tile suffixes, the form and prompt words, "Existing house", "Add details", the field and error words, and "Not yet evaluated" for a waiting value. This card builds: the six renovation sections (Addition Back, Addition Back/Up, Expand Envelope · Full, Full Gut Job, Basement Reno · With Underpinning, Basement Reno · No Underpinning; the new basement is disregarded, RR-0944) each with the bubble figures, Size (up to) and Cost to Build (estimate) tiles with See details, the three concept views, the stored pictures chosen by the storeys entered as the best fitted maximum (RR-1049, RR-1163) under the task-485 keys, and "Not yet evaluated" where a value waits; no number such as Option 7 (the mock has none; Houseplex 6 Units is Option 8); the house-details entry (footprint in square feet stored as square metres, storeys in half steps, basement none, unfinished or finished), its route, its reading back and its stamping on entry, on the phone and on the web. The form does not ask the lawfully-existing question (RR-1222 item 4); the stored key and its unanswered behaviour stay. No Can you build bigger? block is built on the six now (RR-1222 item 2): it is relevant for Back, Back and up and Expand envelope only, waits for a future iteration, and joins task-276 as an owed row; Gut job and the two basement options keep the stored status not_applicable with reason no_coa_form. The task-191 Back figure rows (Addition, Width, Rear, Footprint, storeys, Height, Main wall height, Back Size) are shown on the Back option (RR-1222 item 3, read by the orchestrator and to be confirmed with the operator before this card's plan); the mock v24 draws them nowhere and candidate 5 draws them as blurred labels on the Back option's lot views, so the plan states where they sit and the operator looks. The category chips, the counts 6 / 6 / 4, the locked flag and the chip words belong to the page-table card (Card B, built after this card); the Locked and Unlocked closing chips to card C2 and task-537; the renovation loader and its top views to task-537 (RR-1048 c); the report layout and the locked chip state to card D; side pictures to task-525, built. Superseded in this card: its title and its "blurred until footprint, storeys, basement entered" rule; the codes RA RI RB RE RF UB; Option 7 as one option with five or six scenarios under it; the notes of 2026-12-09 about Option 7 blurred out until the storeys are known (RR-1047 item 1, withdrawn by RR-1170 item 1b) and about the Option 7 "Not yet available" text on B12; the 2-storey default stays the operator's proposal, not a rule. Open points for the plan: which ids the six sections take (it moves about 25 pins); where the Back figure rows sit; the web layout of six whole options.
<!-- SECTION:NOTES:END -->
