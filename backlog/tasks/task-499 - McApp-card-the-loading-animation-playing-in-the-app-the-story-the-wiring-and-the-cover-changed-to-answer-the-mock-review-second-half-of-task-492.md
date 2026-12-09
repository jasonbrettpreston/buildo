---
id: TASK-499
title: >-
  McApp card: the loading animation playing in the app, the story, the wiring
  and the cover, changed to answer the mock review (second half of task-492)
status: BUILT
assignee:
  - '@lane-mcapp499'
created_date: '2026-12-03T16:13:00Z'
updated_date: '2026-12-09T17:40:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-492
references:
  - docs/reports/reviews/task-499/GROUNDER-PLAN.md
  - docs/reports/reviews/task-499/TRIAGE-PLAN.md
  - docs/reports/reviews/task-499/seat-integration-1.md
  - docs/reports/reviews/task-499/seat-reality-check-1.md
  - docs/reports/reviews/task-499/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-04/mcapp499/REPORT.md
  - docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md
  - docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
priority: high
type: build
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the phone's loading animation plays in the app for a detached lot opened for the first time. It is built to the approved Mock 10 (RR-0757, "Mock Approved"), as the operator answered it (RR-0769 to RR-0772). It sits on the frame library and stage component that task-492 landed (8785ec645 C1, 7457f9328 C2). It adds:
- the data and engine changes of the mock's table;
- the number states;
- the fixed check list and the hold;
- the wiring into the report screen;
- the cover.
It is the second half of task-492 (RR-0716). The animation's check list is fixed content (RR-0770), so this card changes nothing on the server.

type: build

What a person sees, in outline. Times are wall clock from the pick, taken from the mock's measured numbers. Points marked SW are still the operator's (plan section 12); the description shows the recommended arm, which is the one built.
- 0 to 4.3 s: the city approach. The camera comes down from the city to a typical lot. An amber outline glows round the block (0.45 to 2.75 s), and the lot tint comes in at 1.9 s.
- 3.9 to 5.05 s: the city sinks and fades. The lot lifts onto its plinth on the turntable, with a soft, light shadow.
- 4.9 to 6.98 s: the by-law card ("Zoning By-law 569-2013 · Toronto") comes in, rolls 14 rules, ticks 4 and leaves.
- 0 to 6.94 s, under the drawing: section one of the check list.
- It is the same ten lines for every lot, in the artifact's order, with the artifact's words and illustrative counts.
- The lot area, Committee of Adjustment, ravine and heritage lines show as a plain tick and their label.
- Nothing in the list is read from the server or from the lot searched (RR-0770).
- 7.24 s: Option 1's name comes in with its first new block.
- Each option makes one smooth 3.05 s move, turn and zoom together, to the operator's angle and scale, then holds for 0.4 s. The plate's centre stays still on the screen.
- Angles: 116, 130, 90, 70, 40, 10, 0, 100.
- Scales: 6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7.
- The blocks build piece by piece. The "Max Build:" counter rises, slows near the end and lands with the last block. There is no roll-back (RR-0769 (6)).
- A tick and "Achieved" then pop and pulse (SW-COUNT):
- this lot's number at 24 pt, then a small "Achieved";
- if the number is not yet in, "Achieved" at 24 pt;
- if there is no number for this option, "Achieved" at 22 pt.
- Options start at 7.24, 11.05, 14.30, 17.85, 21.36, 24.77, 27.88 and 31.39 s. The names are the report's own (RR-0772).
- The list follows each option: "k of 8 · name", with one check row under it. That row ticks the zone by-law (the by-law's name only), then Height, Setbacks, Lot coverage, Building depth, Best build fit, 3D concepts and Blueprints ("n of 7").
- 34.28 s: the last frame holds still while the list finishes. The last tick is at 35.00 s.
- 35.30 to 35.90 s: the list window closes and the stage grows over it.
- From 35.62 s, the fold: the white card rises at about 35.68 s, the live model shrinks into its cell, and the seven others are dealt.
- The cover shows:
- MaxBLD;
- the Lot Intelligence house icon with "The Building Possibilities Report™";
- the address;
- eight cells, each with this lot's value, "Loading…" while the report is out, or "Not yet evaluated".
- 36.87 s: the ready line, with the report name branded and then the rest. Screen readers hear "Building your report" for the drawing, then the ready announcement (RR-0771 A).
- 39.79 s: View report, or later if the report arrives later.
- Only the MAXBLD mark sits at the bottom left. The bottom right stays blank (RR-0769 (4)).
- If the drawing itself fails, the drawing goes away and the report screen shows its error state with no check lines (RR-0769 (12)).
- If the lookup fails, gives up or finds no report, the drawing goes away and the landed ending screen shows (SW-ENDING). An error or a give-up keeps the server's lines as far as they got (RR-0492 item 2); a miss shows the centred no-report screen.
- Reduce Motion: one still picture of the cover with the fixed list of check marks. View report shows after the same minimum wait as landed (RR-0771 B, RR-0176).
- No separate feature switch is built. The server not sending the check view is the off switch (RR-0771). This is recorded against docs/specs/00_engineering_standards.md:448.

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0772 (:4038): "yes Question: shall Option 6 become "Laneway Suite + Detached House" in the report itself. Just a question, in the future - we want the animation that runs to reflect the lot - ie corner lot - the animation would change slighty - everything is the same excpet the it's a corner lot. My question is from the search - how long until we know its a corner lot - would that delay the launch of the animation. The reason I ask these questions is if we need the corner lot animation anyways - we build the animation and then get the photos from here. This allwos for consistency in the build photos - which has been a problem. With the animation we can change the setting without changing the building." (Ruled: Option 6 in the report becomes "Laneway Suite + Detached House"; the animation takes the report's names. The corner-lot part is a question about the future, not a build instruction.)
- RR-0771 (:4032): "A yes B yes C 30 Additional Question - server's off is enough. Task 498 - run the lens for task-498"
- RR-0770 (:4026): "The checklist on the animation no longer pulls any live infromation or search specific"
- RR-0769 (:4020): "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it 2) yes if required 3. if we can show the real one -depending on the time 4. yes just bottom right 5. this isnt relevant because we just added chekcmark 6. retirn the roll back 7. Yes but they should be correct and keep laneway + detached house which is currently in the report for option6 8. keep the ones in the artifact - the order seemed fine 9. yes 10. I dont understand 11. I dont understadn what checked list 12. Just goes to error - check lines dont stay 13. whats teh decision implications between 30 and 60 4. run the lens for task-506 . Worktrees done"
- RR-0757 (:3939): "Mock 10 (1) B:these four lines as plain check marks (2) Remove the icon + Lot Intelligence - we don't want either - just leave blank. Mock Approved"
- RR-0756 (:3929): "Mock 9 - (1) P3: count line, one check row under it (2) Section One ends when Option 1 show (7.24s) (3) No number: Achieved 22pt (4) My only concerns - will the Lot area in the checks - be available so this is accuracte in the animation, as well as teh COa decisions and the ravine lot and heritage checks. We could just have checkmarks for these - we need to validate this (5) The report icon and the branding - can we add this like the logo which sits in the bottom let hand side of the window - can we add the icon + branding report branding to the bottom right - show be small and top aligned with the MAXBLD logo on the left that's it - looking great!"
- RR-0750 (:3893): "Mock 8 (1) N3 Achieved at the number's zie, regular weight -approved for Number early, but for No Number just reduce the font size slighly but not small (2) List ends at 35s (3) New plan - Original List runs 10 seconds - For each Option the list - the checklist is working on that option - like our animation in the window before option 1 - state the zone bylaw and the check marks Height, setbacks, lot coverage, building depth, best build fit, 3D concepts, blueprints. It needs to show this is the option it is working one. The timing has to be right. Let's do three options. The first section is the orginal and then we follow the build in the animation."
- RR-0747 (:3875): "MOCK 7 (1) I like C2: two lines, Achieved Small - the only change here is that with no number the Achieved should remain small or without the bold the issue - add a few possibilities here (2) L1:Icon in the first line (3) The bottom bubble check list (a) refers to only 5 house types - need to update this to 8 (b) Teh list finishes in 10 seconds - can we slow it down alittle bit (c) can we add to the checks - we want this to run for 39 seconds - can we add the zone, run through some relevant by-laws for the build, 3D Concepts for each build types, Blue prints for each build types, different maps, lot type, neighborhood check, abutting major street map, ravine map, heritage map, mass map, weve go the lot area - also add some other lot figures, build side views, building top views etc. Come up with three new checklists. Looks great!"
- RR-0739 (:3830): "Mock review (1) the logo on the report is way too large and takes up more than half the report - it needs to be hald the size and the smae size as the title (2) Empasis C\" Headline number works great - the issue is that achieve drops down a line below it - which doesn tlook good and then when achieve replaces the headline number it is smaller - it needs to be the same size. Provide three options to make this work. Also provide three optins for the logo. We want Option 3: four storey bloacks 6.7 m (3) teh bloacks transitios in the garden suiote and laneway suite need to be improved glitchy. Looking good !"
- RR-0732 (:3792): "yes yes (RR-0693). 4. Titles shoudl eb Garden Suite + Detached House and Laneway Suite + Detached House. 3. Hold for .4 seconds 2. No fade 1. Accept Other Notes - The Building Possibilites Report now has spacing between the line s- it should not and the icon is too small - it should span the title not just the middle line Possibilities. Loading works best. O4 - there is a glitch with the building blocks (2) The Max BUILD: 234 sq ft Achieved line needs to be more promient - can you create three options for emphasis. Almost there"
- RR-0730 (:3762): "Move over the built - just a brief hold. yes to all. If I push now - are we going to make a folding error like last time"
- RR-0729 (:3756): "1. yes 2. please explain 3. I selected the Plate Held: from the options selector and teh Option 8 at 100 degrees option and Move over the whole option (no hold) - what is the different between the Move over the build and move over the whole option (no hold) ? Max Build with a capital B is fine"
- RR-0728 (:3751): "Nice progress! (1) Commitee of Adjustment decisions nearby (2) Alert: label style (3) Option 8 at 100 (4) Rating scale O1 6.5, O2 9, O3 7, O4 5.5, O5 4.7, O6 6.6, O7 8, O8 6.7. (4) Counter: counter Numbers need to be realistic ie larger espcially for those without a report (b) slower near the end (c) Lands with the last block. Small Issues with the Rendering per option: O1 building block (2 and 3 ) hidden behond right house (user) O2 blocks 3 &4 hidden behond right house (user) O3 - lower block hits left house and a rendering issue - not smooth some inner blacks have an issue (b) four unit houselpex but shows six blocks the same as the six plex - should be slightly smaller as well be still larger than neighboring houses. O5 - Title - This is actually a Garden Suite + House (b) The house needs to be slightly larger than the neighbors (c) all houses should be aligned - check this - (d) the house itslef needs to be oranage (part of the build) (e) hieght of the garden suite needs to be lower than the main house O6 - exact same issues as O5 except title is laneway suite + house 07- as the blocks come out of the house for the renovation there is a small glitch 08 - fine. the icon on the final screen needs to be updated to the lot intelligence icon - and the title - should match the title blaock for height - aligned. It also doesn't include numbers - it just says finding the max build - if the report still hasnt arrived - they should say "calculating" or something. Move over the whole option (no hold) approved"
- RR-0726 (:3741): "Mock 3 Review: Teh ideal turntable angles for the animation are - OPT 1 - 116, OPT 2 - 130, OPT 3- 90, OPT 4 - 70, OPT 5 - 40, OPT 6 - 10, OPT 7 - 0, OPT 8 -100. Scale - between 5.5 and 7 depending on the option. Teh big issues is the rotating plate should stay centered on teh vertical axis - it looks strange if the plate moves from the user viewpoint. Does this make sense? Also the transitions need to be smooth. Zoom should be slow and work with the option. Other points: teh checklist now says 212 nearby decisions. We need to reference these as COA of Committee of adjustments decisions. For the Max Build counter - the counter speed - its too fast and it should slow down as it gets closer to the actual number or Achieved number. Teh achieved checkmark looks the best. We need to integrate the" Max Build:" - should be the same colour and size of the achieved. Also if should say "Acheived" with capital and lower case - teh Max Build and Achieved should flash together - so should the number sq ft. when and if it arrives. They function like an alert - not just the achieved but together.. net net the plate should not appear to move for the user but the zoom , scale and rotation can take place smoothly..."
- RR-0720 (:3711): "Mock 2: (1) Rotation - this looks terrible it is swaying back and forth it looks imprecise. Teh movement needs to be intentional and the rotation needs to be paired with a zoom change (2) Secondary suite option looks good (3) Did we figure out the 0 for commitee of adjustments in the check - this should be linked to the nieghborhood - the number. (4) The late and no Number - the existing test Max Build: Need to stay - the same as Number Early - Max Build: ACHEIVED (Blinkng) - for the number early - we should also add this ACHIEVED (Blinking) beside the actually sq footage number ie Max Build: 12234 sq footage ACHIEVED (Blinking) There could be a better word - we want to convey that we figured out the max build - achieved Optimization Completed - perhaps with a check mark. Overall: Positive direction we just need to make it more exciting - while engaging the user in the options."
- RR-0714 (:3680): "The animation (1) Overall Impression : Boring - lost its dynamic feel (2) Up to 10 seconds - its looks great - but then very slow and boring - doesn't look like the options are being built. (3) Rotation - we need more rotation of the plate both forward and backwards to make it more dynamic but it needs to be smooth. (4) The first option starts with white blaocks but then builds from scratch block by block (that is exciting) however, when we move to option 2 hich only replaces the roof only the roof - it needs to be showing more of this build bloacks (b) there is a glitch in Option 4 build in the center of the build (5) We also have pauses - with nothing happening on each opotion for a number of seconds (this is with the Number early) - this could be substitued for more dynamic movement (6) Number late and No number options looks terrible - I think we need to rool the number up and then if we dont have the final number we a check mark - Max BUILD Determined - it should look like a success and be dynamic (7) Why does the line check says 0 commitee of adjustemtns applications nearby? (8) Also if you look at the original - the shadow under the plate is too intense in this version - needs to be diluted significantly - you can hardly see it. Ensure the shading is appropriate. Review complete"
- RR-0716 (:3690): "yes to all" (item 2: "Split task-492 at its size stop?").

Still in force:
- RR-0704 (:3631) items 1 and 2;
- RR-0668 (:3423);
- RR-0492 item 2;
- RR-0575 item 3; RR-0578; RR-0579; RR-0708; RR-0533; RR-0545; RR-0176;
- RR-0601 to RR-0603 (:3094, :3098, :3102).

Gate: met (Mock 10 approved: ~/Buildo-scratch/lanes-20261204/mock-animation-v10/; a reference, never copied, fe.48).

Not in scope:
- any server, SQL or contract change (RR-0770);
- the report's own Option 6 title change (task-503, RR-0772);
- the opened report's pending word;
- the web landing animation and the web loading mode (task-287);
- the compute worker (task-505, held);
- any database job;
- the bottom-right mark;
- a separate feature switch (RR-0771);
- the corner-lot animation (a future question in RR-0772);
- any visual idea beyond Mock 10.

Depends on: task-492 (BUILT, folded).

Lane: the phone lane, label LANE-PHONE, McFrontend queue, row MF-114 (claimed). Lane mcapp499.

Size: about 154,000 review characters, content included, in two parts (plan section 8).

Files: backlog/tasks/task-499 - McApp-card-the-loading-animation-playing-in-the-app-the-story-the-wiring-and-the-cover-changed-to-answer-the-mock-review-second-half-of-task-492.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-114-1.json, docs/reports/panels/MF-114.json, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, src/tests/property/buildFrame.property.test.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/census/contracts.json, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useParcelLookup.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md

Commit 0 stages exactly two paths: the card file (the first path above) and scripts/analysis/bylaw-validation/coa-expected/prereg-MF-114-1.json.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Plan id: PLAN-499-v4 for task-499 (MF-114), lane mcapp499.
- It folds plan review round 1 (grounder Board-Rule-K7), the grounder's re-read of v3 (REREAD-499-v3.txt), and the operator's answers RR-0769 to RR-0772.
- The planner is read-only. I wrote no file and ran no test, hook, generator, checkout, node, Python or database command.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
(UNVERIFIED: computed by a whitespace squash in the shell. If backlog-brief.mjs --planner prints a different line, the orchestrator uses the printed one.)

## 0. Read head and what left the card
- Board wf2/board 6ba91d2a1 for my cites; the grounder re-read v3 at 7159aa3fb.
- Between 9f6f1ecac and 1e9d41ed7, nothing changed under mobile, src, scripts, .husky or docs/specs.
- buildAnimation.ts (e59117340930) and buildScene.ts (b6b7c47d70ea) are byte-equal to what Mock 10 was built on.
- Landed by task-492:
- buildFrame.ts, BuildAnimation.tsx, BUILD_STAGE and BUILD_STAGE_LAYOUT;
- tests S1-S10, F1-F15, BA1-BA9;
- lotForm.test PS1-PS7.
- What the phone still needs from the server for the animation. Both already reach the phone today:
- this lot's per-option numbers, units and pending marks, from the report page response's summary items (RR-0668, RR-0704 item 2; SW-COUNT);
- the report-arrived signal (pageIn).
The address and the ready sentence come from the existing response.
- Under the built arm of SW-NAMES-ROUTE nothing server-side remains, so commit S leaves the card:
- The server story member leaves the card. core.ts, types.ts, schemas.ts, the lookup contract descriptor and its census entry are not edited, and the lookup contract whitelist is not changed.
- The zone read, its ledger entry and its registry row leave the card, with what-we-checked.ts.
- The report-checked CS cases leave the card.
- The short-list rule leaves the card: the list always has the artifact's rows.
- The conditional lot-line producer test leaves the card.
- The five props goldens no longer change, because viewOf gains nothing.
- ErrorBoundary does not join the report host and its files leave the card (RR-0769 (12)).
- Shared paths. This plan cites no line in another card's files (trap 4).
- task-390 (RUNNING): surface-conformance.logic.test.ts.
- task-506 (RUNNING): report-presentation.json, report-page.json, page-text.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/ and 00_system_map.md.
- task-503: will carry the Option 6 report title (RR-0772, the orchestrator's reading).
- The mobile slice is regenerated after every board merge, and task-499 leaves every FP_FILES input untouched (report-checks.mjs:22-28).
- The option-name lock is a cross-pin with task-506 and task-503: BC5 reads page-text.json. It goes red on whichever of those cards folds second, and that fold updates the phone text.
- The second card to fold merges the board, regenerates and re-pins.
- Record fix: DoD #2 cites 08_agents.md:462 for the both-directions sentence, which is at :500; the real-hooks line is at :528. The orchestrator corrects DoD #2 and #3 through the CLI.

## 1. Rules quoted first
- Spec 126 §0b item 4 (126:75): existing components only. No new binding: BuildAnimation on the host is RR-0532 W8 A's one component.
- Spec 126 §0b item 5 (126:76): no maths in a binding module.
- Spec 126 §0b item 8 (126:79), fe.48: scratch mocks are design inputs only, never copied.
- fe.05 (136:46): "every number from McBylaws; no maths in the UI".
- fe.35 (136:136): checked lines are server templates filled with server values; no tick for a check that did not run.
- fe.44 (136:163): "the conversion factor is content/settings, never code".
- Spec 137 §7.1 (137:209): parts of about 80,000, two at most.
- Spec 08 :500 and :528.
- Spec 99:101.
- Spec 98:128.
- Spec 90:32.
- docs/specs/00_engineering_standards.md:448.
- RR-0492 item 2 (useParcelLookup.ts:174): the lines stay as far as they got at an ending.
- Principles:
- accurate: the per-option numbers are this lot's server text; the list is illustrative;
- standardized: one engine, one data file, names pinned to the report;
- observable: frame errors are logged and shown;
- scalable: no route, server, SQL or database change;
- understandable: every tunable is a named data row.

## 2. What the approved mock and his answers settle
- The animation's check list is fixed content, the same for every lot: its rows, words, order and ticks are the artifact's (RR-0770; RR-0769 (8)).
- Section one, in the artifact's order. Each entry is the loading words, then the done words:
1. Loading the lot / {n} lots scanned (n 496,536)
2. Pulling by-law results / {n} by-law rules searched (4,356)
3. Measuring the building / {n} buildings measured (427,077)
4. Loading permits and applications / {n} builds examined (194,110)
5. Loading zoning maps / {n} map areas checked (27,759)
6. Loading ravine areas / Ravine protection area
7. Loading heritage records / Heritage
8. Matching nearby applications / Committee of Adjustment decisions
9. Measuring the lot / Lot area
10. Matching by-law limits / {n} by-law checks across {t} house types (196, 8)
The source is the mock's STEPS and PLAIN10 at ~/Buildo-scratch/lanes-20261204/mock-animation-v10/src/template.html:341, :672, and done9 with 8 house types (:673).
- The zone line shows the by-law name alone, with no lot zone and no colon (RR-0770 governs RR-0769 (3)).
- Deviation notes owed in Spec 135 (commit N):
- FE-35: the story lot's list is not the server's checked lines and ticks checks that may not have run. RR-0757 (1) overrides the decisions figure for the four plain lines, and RR-0770 makes the whole list fixed. Cited: RR-0770, RR-0769 (5), RR-0757 (1), RR-0601 to RR-0603.
- FE-05: the list's counts are illustrative sample data. BuildAnimation.tsx stays maths-free and report-no-maths stays at zero. Cited: RR-0770, RR-0601 to RR-0603.
- The cover keeps the house icon; only the bottom-right mark is removed (RR-0769 (4)). The icon is copied from staticIcons.tsx:18 as BUILD_LI_MARK.
- The MAXBLD mark sits at the bottom left (DEMO:125). BLD takes the report-amber key, not a raw hex.
- The roll-back is retired (RR-0769 (6)).
- The one-second hold stands (RR-0769 (9)). The 18 Nov text beside it is at MORNING-DECISIONS.md:786.
- Mock 10 row A2, approved, gives N3 to number late and C2 to number early, and 22/28 to no number.
- No fade between options (RR-0732): the model is never faded between options. The label swap keeps its landed text motion, which is the landed look.
- The by-law card header is data.
- The three simplifications of task-492 are reversed by the approved design.
- The waiting word is Loading… and the label is Max Build:.
- Screen readers (RR-0771 A): one picture labelled Building your report, and the ready sentence announced for everyone.
- Reduce Motion (RR-0771 B): one still picture of the cover with the fixed check marks. View report waits for the landed minimum (RR-0176, C8). The gate is latched at the settled read.
- Frame rate (RR-0771 C): the pass mark is 30 frames a second with no stall over 100 ms. The measured figure is reported to the operator.
- No separate feature switch (RR-0771). It is recorded against docs/specs/00_engineering_standards.md:448 in the Spec 100 note. When the server sends no check view, plays is false and no stage is drawn. The producer skips the check view when its pace settings are missing or out of bounds (report-check-pace.ts:9).
- Option names (RR-0772: the animation takes the report's names). Checked against page-text.json:104-119 and report-presentation.json:384-399, which are identical:
1. Detached House (Pitched Roof)
2. Detached House (Flat Roof)
3. Houseplex
4. House with a Secondary Suite
5. Garden Suite + Detached house
6. Laneway Suite
7. Renovation (Expand Envelope)
8. Houseplex (6 Units)
Option 6 reads Laneway Suite until task-503 changes the report to Laneway Suite + Detached House; the animation then follows (SW-NAMES-ROUTE). Option 5's capital H is unanswered and stays as the report has it.

## 3. The data changes (REPORT.md section 4 table)
Final values are written into the rows. x2 doubles each in.d, never an out.d.

| # | Landed file:line | Old | New |
|---|---|---|---|
| P1 | buildAnimation.ts:130-166; :37 | as landed; retimeDrop d 120 step 190 | in.d x2; retimeDrop d 240, step 380, u 520 |
| P2 | :134-136 Opt 2 | f4, roofF2 | f2 drop 6 d 600 u 520; f3 drop 6 d 960 u 520; f4 grow [..,8.4,8.5] d 1360 u 600; roofF2 drop 5 d 1800 u 440; out roofP lift 6 d 0, f3 lift 7 d 60, f2 lift 7 d 120 (u 340) |
| P4 | buildScene.ts:403, :434 | no blur | softer 2.2 on the disc shadow; soft 0.45 on piece shadows, not iso (DEMO:279-280) |
| P5 | :414 | tint 0.24 | tint x fill, 1 to 0.22 by eInOut over 900 ms from options.start - 200 |
| P6 | :405 | no rim | arc 18.5 m, -30/-24/-18 degrees, #b9ae9b, 1.6, round caps; source build-v10.mjs:52 and REPORT.md section 4 row P6 |
| C1 | :59 | [118,108,100,92,80,68,56,44] | [116,130,90,70,40,10,0,100] |
| C4 | buildScene.ts:352-376 | lot frame centre | plate centre (0, -dz) from the options blend |
| C5 | :69; :343-346 | cap 7.5 | rest scales [6.5,9,6.7,5.5,4.7,6.6,8,6.7], from lot.s 4.6 |
| C6 | :72 | fy | plate at 0.672 of 424 pt |
| C7 | :23; :309-321 | turn plus drift | one smootherstep move of 3,050 ms, then a 400 ms hold |
| L1 | :191 | 180 | max(180, first new block d): 240,600,400,500,560,520,180,240 |
| R1 | :384-393 | free rise, eInOut | swapAt + 120 to landAt(k), quartic ease-out, never above the target |
| R2 | none | | with no figure, the target is the block sample (S14); motion only |
| A1/A2 | none | | C2 / N3 24/30/400 / 22/28/400 |
| K2 | mock CSS | 14 px | 13 px under 380 pt |
| Z1 | :431-433 | footprint/centre | separating plane plus topological pass (eps 0.05) |
| D1 | :115; :121 | walls 7.0 | e1 [0.9,6.7,6,17,0,3], e2 [..,3,6], eroof [..,6,8.4]; n2 [8.5,14.3,6,19,0,6.8], n2r [..,6.8,9.0] |
| D2+G3 | :138-142 Opt 3 | six boxes | f1 [0.9,6.7,6,14.6,0,3.1] from f1 d 400 u 640; f2 [..,3.1,6.2] from f2 d 400; b1 [0.9,6.7,15,24,0,3.1] grow [..,14.6,14.65,..] d 1280 u 620; b2 [..,3.1,6.2] d 1280; roofF [0.7,6.9,5.8,24.2,6.2,6.7] drop 5 d 2160 u 440; out roofF2 d 0, f4 d 40, f3 d 80 (lift 6 u 340) |
| G1 | :144-147 Opt 4 | b2 into d 40 | f2 from f1 d 500 u 600; f3 from f2 d 500; su slide [0,-14] d 1100 u 640; roofP drop 5 d 2000 u 460; out roofF lift 6 d 0 u 340, b1/b2 into [..,14.6,14.65,..] d 0 u 460 |
| D3+G2+G5 | :149-153 Opt 5 | existing house | h1 [0.9,6.7,6,20,0,3.5] from su d 560 u 620; h2 [..,3.5,7.0] from f2 d 560; hroof y [..,7.0,9.4] from roofP d 560; g1 [1.2,6.4,26,32.5,0,2.7] grow d 800 u 560; g2 [..,2.7,4.9] grow d 1360 u 400; groof x [..,4.9,6.1] grow d 1760 u 400; out f3 into [0.9,6.7,6,20,7.0,7.0] d 560 u 620 |
| D4+G6 | :155-157 Opt 6 | EXIST + suite | h1, h2, hroof kept; l1 [0.9,6.7,27.6,36.4,0,3] from g1 d 520 u 760; l2 [..,3,5.9] from g2 d 520; lroof [0.8,6.8,27.5,36.5,5.9,6.3] grow d 2000 u 420; out groof lift 5 d 0 u 340 |
| D5 | :159-161 Opt 7 | inside wall | e1/e2/eroof from h1/h2/hroof d 0 u 600; a1 [1.2,6.4,17,23,0,3] grow d 600 u 700; a2 [..,3,5.7] d 840; aroof [1.1,6.5,17,23.1,5.7,6.1] drop 4 d 1800 u 420 |
| P1 | :130-132 Opt 1 | 120/420/610/820 | 240/840/1220/1640 |
| P1 | :163-167 Opt 8 | 160..1080 | 320/440/560, b 1280/1420/1560, roofF 2160 (f1-f3 re-timed as drops at 240/620/1000) |
| I1/I2 | :171 BUILD_BPR_MARK | report mark | BUILD_LI_MARK inline 1em, gap .3em, the title one block |
| F2-F7 | :19 facts | | the fixed list (section 2) and the P3 sections (section 4) |
| F3 | BUILD_TIMING | | list end 35,000, beat 300; hold 34,280-35,300; story 39,790 |

New data rows in buildAnimation.ts:
- BUILD_CAMERA: stops, restScales, pinY 0.672, stageH 424, holdMs 400.
- BUILD_TIMING:
- list { end 35000, beat 300 };
- lotTint gains fadeTo 0.22, fadeLead 200, fadeDur 900.
- BUILD_STAGE:
- alert { period 400, low 0.35, roomPulses 3 };
- roll { lead 120 };
- rim; blur; sort { eps 0.05 };
- listWin rows 6, rowH 28 (mock ROW_H, DEMO:791), height 186, with the clip at 168 and the sub indent at 26;
- stageGrow { dur 600 }.
- BUILD_LIST: the ten section-one keys and counts.
- BUILD_CARD_HEADER.
- BUILD_CARD_PAIRS: pinned equal to build-card.ts by BC7.
- BUILD_ROLLER: sampleStoreyM 3.0 and sampleSqftPerM2 10.7639. The latter is recorded as a dated FE-44 deviation in Spec 135; BC6 pins it to the setting parcels_sqm_to_sqft.
- BUILD_LI_MARK.

## 4. The wiring
D (engine):
- buildScene.ts: thetaAt, camAt, Z1, P4-P6, sampleOf, firstInAt and the ISO_VB export.
- D leaves marks() and rollerAt as landed. F changes them, with buildFrame and their re-pins.

F (frame and stage):
- In buildScene.ts:
- marks() returns { T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790 };
- sceneAt holds the scene during the hold;
- rollerAt follows R1.
- buildFrame:
- frameOf reads sceneAt, and the swap uses firstInAt;
- alertOf returns either rolling, or achieved in one of three forms (number, late, none), fixed at the landing;
- arrivedAt is wall time and is compared only against landings (all at or before 33,750 ms);
- listAt(t) builds the fixed list from BUILD_LIST and the content templates only. It takes no checked view and no lot value (RR-0770; BC9);
- blockGlowOf, flipOf, stageGrowOf and readyParts are added;
- STORY_OPTIONS, bar, StageFrame.t and thumbXmlOf are removed;
- THUMB_ASPECT comes from ISO_VB, and the rest form carries its own unit.
- BuildAnimation.tsx, through its COMPONENTS table only, draws:
- the alert, glow, flip, growth, the bottom-left mark, the cover and the list window;
- the drawing and its list as one image node labelled from build.a11y.
Behaviour:
- Under Reduce Motion the list is a stillList, its own named container, with auto height in the screen's scroll view. Its 19 rows at 28 pt need 532 pt, more than the 424 pt stage.
- start() reads AppState.currentState first.
- The stage is keyed by parcelId plus the attempt mark.
- The frame catch calls onFailed. The render does no computation.
- reportPage.ts:
- the alert classes 15/20/600, 24/30/700, 15/20/600, 24/30/400 and 22/28/400, and the tick at 18 / 20;
- the list rows, the indented row, stillList, the bottom-left mark and the cover L1;
- no shadow-report-card and no second amber key.

W (wiring):
- lotForm.ts playsStory: no lotForm, no story. This revisits task-481 F9's default. It is guarded by the step M count (section 8).
- useParcelLookup.ts useReportScreen (:177-243):
- plays = checked !== null && playsStory(checking.data?.lotForm, remembered);
- story = plays && the settled Reduce Motion read && !reduceMotion, latched;
- storyDone = !story || linesFull || an ending || stageFailed || now - mark >= marks().STORY_MS;
- ready needs storyDone, and running also requires storyDone;
- the ready announcement fires at ready for every story lot;
- REPORT_GIVE_UP_MS stays 60,000;
- markStageFailed() is returned; stageFailed resets on Try again.
- A failed drawing goes to the report screen's error state:
- the landed frame try/catch now also calls onFailed;
- reportScreenState gains optional stageFailed, giving { lifecycle: 'error', screen: 'error' };
- the host draws the existing lifecycleProps('error') (ReportBinding.tsx:446-452: the error text and Try again) with no check lines (RR-0769 (12));
- no new binding.
- Endings: the stage unmounts on gaveUp, an error and a miss.
- SWITCH SW-ENDING. Built arm, the landed rule: for an error or a give-up on a story lot, checkedProps(stage false) draws the server's lines as far as they got, with the error end area (RR-0492 item 2, useParcelLookup.ts:174; C4, C5, C4b). A miss draws the landed centred no-report screen.
- Other arm: lifecycleProps('error') with no lines for an error or a give-up. That would be one condition in the host.
- After Try again, linesFull ends the story and the server lines show in full (C7).
- ReportBinding.tsx:
- reportScreenState gains optional storyDone and stageFailed.
- checkedProps(checked, lineElapsedMs, screen, stage = false). The host passes stage = plays, not story. Under Reduce Motion the stage still draws the still list, so the landed server lines never draw beside it. With stage, checkedProps draws only the end area and the ready line as the report name plus the rest.
- SCREEN_CONTENT_KEYS gains every new key.
- The comment at :485-486 is corrected.
- ReportPageHost.tsx:
- COMPONENTS gains BuildAnimation, and bindings.json REPORT_HOST gains it too.
- It draws the stage when plays and there is no ending.
- [parcelId].tsx:
- The useSettledRedirect line and its target-string deps stay verbatim.
- The needsSemiQuestion(data call stays verbatim.
- W edits lines above useParcelEntitlement (:321), so it re-pins the entitlement call-site cite in the same commit: contract_parcels_entitlement.descriptor.json :364, :368, :404 and their twins in census/contracts.json.
- New code in D, F and W uses no non-null assertion, or documents each one.
- In N, the Spec 99 note:
- names a derived render gate with a stable signal per Spec 99 6.5 and no store;
- states that the Spec 99 note touches nothing in its sections 3, 4 or 5.
- Not built:
- any server change;
- the report title change (task-503);
- a separate switch;
- the web loading mode;
- the heart and footer on the stage;
- Replay, Skip and the calm box;
- the bottom-right mark;
- the ten-second search wait.

## 5. Content keys (mobile_parcel_detail.content.json; slice regenerated)
No key holds a digit except the ruled word "3D concepts":
- build.max, build.achieved, build.unit, build.loading, build.not_evaluated, build.wordmark, build.tm;
- build.report_name;
- build.a11y "Building your report";
- the eight option labels and titles (SW-NAMES-ROUTE built arm);
- build.count, build.option_done, build.check_on and build.check_done;
- the seven check names;
- section one's ten loading words and ten done templates.

## 6. Tests first: red, then green
- Phone red: `npm --prefix mobile run test:ci -- --coverage=false <file>` on the parent, saved to docs/reports/lanes/<date>/mcapp499/<step>-red.out.
- Root red: a refused commit.
- A case that holds both before and after is labelled green at red, proven by a planted fault (Spec 08:500).
- If red cannot be shown for a case, the lane STOPS.

D (buildScene.logic):
- S3, re-pinned: turnStart(k) = options.start + (k - 1) x options.each. The stops are reached at turnStart(k) + 3050 and held. The RR-0667 item 4 pin is retired with a note citing RR-0714 (3).
- S4: re-pinned.
- S4b: the plate is held.
- S9: an explicit list.
- S10: the new stops.
- S11: firstInAt and the title times; red on a planted wrong value.
- S12: no overlap above 0.5 m³; red on the landed Option 4.
- S13: no sort cycle.
- S14 pins the eight samples to the values the rows give: [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484].
- S15: the model opacity stays 1 across every option change, from 7,000 ms to the fold. Red on a planted fade.
- S16: the lot tint state is 1 at 6800 ms and 0.22 at 7700 ms. Red on the landed tint, which stays at 1.

F (buildScene.logic re-pins and buildFrame):
- S2: the five marks.
- S5, S7, F5, F7, F12, F13 are re-pins citing RR-0769 (6). The rise is quartic, never above the target, and never rolls back. RR-0580's roll-back is retired by a dated note.
- F1, F15: 39,790 is below 60,000.
- F3: the swap.
- F4, F6, F8, F14: with no figure, roll to the sample, then show achieved.
- F16: the hold.
- F17:
- section one starts [0, 800.77, 1372.75, 1944.73, 2516.70, 3965.71, 4385.16, 4804.62, 5719.78, 6253.63];
- ticks [648.24, 1220.22, 1792.20, 2364.18, 2936.15, 4308.90, 4728.35, 5147.80, 6062.97, 6940.00];
- each section's start is the title time, and the mock's extra 0.06 s is its 320 ms fade.
- F18: the sections and last ticks, ending at 35,000.
- F19: drift of 200 ms at most.
- F20: the alert forms and the pulses.
- F21: the still list has 19 rows.
- F22: the list rows are the same for two different lots.
- F23: glow, flip and growth.
- F24: the listWin numbers.
- F25: readyParts.
- F11: re-pinned.
- BA1b, re-pinned: a throw in the frame calls onFailed once.
- BA2: re-pinned.
- BA7 is re-pinned to the new xml sites.
- BA9: re-pinned; the cover kind and TEXTS prop go from finding to loading.
- BA4 and BA6: re-pinned.
- BA10: green at red.
- BA11 to BA14 as in v3.
- BA15: one image node carries build.a11y.
- The property test: one fast-check property per new pure function.
- Guards: report-no-maths at zero, F10.

W:
- reportChecked.behaviour:
- C1 to C13 keep their lotForm-null fixture, which now plays no story.
- The story cases:
  - W1: page at 5 s; View report at 39.79 s.
  - W2-W11.
  - W12, error at 20 s: the server lines as far as they got, plus the error end area, and no stage (SW-ENDING built arm).
  - W13: the give-up, the same.
  - W14: a miss.
  - W15: Try again.
  - W16: a frame throw at 12 s shows report-error with no stage and no lines. Red on the landed binding.
  - W17: Reduce Motion. The still cover and still list, no server lines beside them, View report at min_ms, and a mid-story flip keeps the latched gate.
  - W18: the ready announcement.
- lotForm.test:
- PS5, re-pinned: no lotForm does not play.
- PS8 (new): a detached lotForm plays. The landed PS6 stays.
- reportScreen.mount: M1-M3, and M4 the route always passes storyDone.
- gateStability: an isFetching toggle never flips plays or storyDone.
- useParcelLookup: the gate, resume, Reduce Motion, the unsettled read, and stageFailed reset.
- reportScreens.golden: T1 unchanged; the content-ref pins gain the new keys.
- build-animation-content.logic:
- BC1: no digits (green at red).
- BC2: keys and slice.
- BC3: Not yet evaluated.
- BC4: the house icon.
- BC5: the option names, the report name, and the ravine and heritage labels equal the report texts.
- BC6: the factor equals the setting.
- BC7: BUILD_CARD_PAIRS equal build-card.ts.
- BC8 holds the ten rows and their counts as literals typed in the test, each with its mock cite (template.html:341, :672, :673), because the artifact lives outside the repo. Proof of fidelity is an eyes-on check of the phone's list against the mock frames check/sheet-listz-b.png at 5.0, 7.5 and 34.99 s, recorded in the W notes.
- BC9: listAt reads no checked value.
- surface-conformance: REPORT_HOST, C-8m.
- search-reports-left.logic: green on the re-pinned cite.

Stays green, unedited: reportPage.behaviour, semiQuestionPage.behaviour, search-routing.logic, routerHygiene.lint and spec99.mandates.lint, report-failure.logic, report-colours.logic, report-mobile.logic, non-null-assertion-comment.logic, report-page.logic, web-daylight.logic, handbook-rule-map.logic, nav-by-route.logic, mcfront-proof.infra, report-no-maths.logic, report-checked.logic, fix-tune.logic, parcel-lookup-gate.infra. daylightApp.test stays green.

## 7. Commits in order (GUESS, review characters, content included)
Each generated page is regenerated in the commit that changes its inputs.

Check forms per commit, from .husky/pre-commit (:23, :38, :44, :47):
- W: emit-mobile-surfaces.mjs --check, generate-surface-registry.mjs --check, the system-map test.
- N: rule-lists.mjs page --check and the Spec 136 generator.

Commits:
- O (orchestrator, on the board): the card edit, the DoD fix and the MF-114 row.
- 0. P, about 9,000: prereg-MF-114-1.json alone with the card. The round is the next free one, read from ~/Buildo-scratch/ids. Rules: FE-05, FE-06, FE-18, FE-31, FE-33, FE-35, FE-36, FE-54.
- D, about 30,000: buildAnimation.ts rows, buildScene.ts and buildScene.logic.
- F, about 48,500: buildScene.ts (marks and rollerAt), buildScene.logic.test.ts (S2, S5, S7), buildFrame.ts, BuildAnimation.tsx, reportPage.ts, buildFrame.logic, buildAnimation.behaviour, the property test and panels/MF-114.json. McFrontend-Task: MF-114. Station after.
- HARD STOP (section 8).
- M: no commit.
- W, about 57,500: the hook, lotForm and its test, the binding, the host, the route, bindings.json, the entitlement cites, the content file and slice, the tests, the Spec 100 note with the switch record, the Spec 126 note, fps.out and the 127 pages. Station after.
- N, about 9,000: the Spec 135 FE-05, FE-35 and FE-44 notes, the Spec 90 note (the 30 fps mark and the measured figure), the Spec 99 note, Spec 136, the rule map and the rule-lists page.

Size: one size figure, about 154,000, content included.
- The review tool splits at --max 80000: part 1 about 80,000, part 2 about 74,000.
- That is two parts with no size ruling.

## 8. Content in the review, the stop, and the device step
- Content stays in the two-part review. No exempt route is built. This is the smaller and compliant arm:
- the rule-lists-table test (:149-152) lets an exempt glob name only a generating check, which the hand-written content file and buildAnimation.ts lack (buildAnimation.ts also holds camera and timing rows);
- an exempt route would need a protected-path change and an owner card (task-498 is the fold command, not this).
- RR-0769 3(1) is still met. At output the compliance lists are switched off for every row (rule-lists.json output_off: surface-136, eng-all, step-132 and the others), so the content is read only by the code-review lens and gets no compliance review.
- The stop after F: `check-lane-close.mjs --review-diff task-499 | wc -c` goes to PART1-SIZE.txt. If that figure plus about 66,500 for W and N passes 160,000, the lane STOPS and asks.
- M, before W:
- Precondition: before the build, the lane records in fps.out the count of detached lots for which readLotForm returns null (no lot-form view row, src/lib/parcels/lot-form.ts:24-45). This comes from a read-only count the orchestrator runs on the dev database (Spec 137 rule 9: no database job by a build lane).
- If more than 1 percent of detached lots have no form row, the lane STOPS and asks before W. The other choice then is to keep playsStory(null) true and mark C1 to C13 non-story another way. The 1 percent line is my proposal.
- A Release build on a phone, on a never-opened detached lot. M makes no built-with-no-patch claim (Spec 98:128).
- The pass mark is 30 fps with no stall over 100 ms (RR-0771 C). The measured figure goes to fps.out and to the operator.
- The filters and rim are checked by eye.
- If the frame rate or the look fails, the lane STOPS and asks.

## 9. Spec 136 rules
As in v1, with these changes:
- fe.05 and fe.35: met by the deviation notes owed in N.
- fe.44: met by the deviation and BC6.
- fe.32 and fe.28-fe.29: not touched in the built arm.
- fe.54: met (W12-W16).
- fe.57: met by RR-0771 A and B.
- fe.31: met.
- fe.48: met. BC8 holds literals with mock cites, and the mock is never copied.

## 10. Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
- 1: applies, section 6 W: the reportScreens.golden content-ref pins and the entitlement cite, each re-pinned in W.
- 2: applies, section 7: the slice, 127 pages, system map, rule map and rule-lists page, each with its generator in the commit that changes its inputs.
- 3: applies, section 7: commit messages name FE rows only from the prereg rules.
- 4: applies, section 0: the head is restated; no line is cited in task-390's, task-506's or task-503's files.
- 5: not applicable, this card adds no page-table key and edits neither report-presentation.json nor report-page.json.
- 6: not applicable, no new file is created under a chk3 component glob; only test files are new.
- 7: applies, section 6: every turned-red pin is named (S2-S16, F1-F25, BA1b, BA2, BA4, BA6, BA7, BA9, PS5, golden content refs, REPORT_HOST, the entitlement cite).
- 8: applies, section 4 W: plays reads the fast read's lotForm and checked view; story is latched at the settled Reduce Motion read.
- 9: not applicable, no golden member is carried over or rewritten by this card any more.
- 10: applies, Description Files line: written once.
- 11: not applicable, this card writes no loop round record or other tool-numbered record.
- 12: applies, section 4: 360, 390 and 560 widths; tablet centred at phone width; 13 px rows under 380 pt; the still list scrolls.
- 13: applies, sections 2 and 5: Loading… (RR-0732), Not yet evaluated (RR-0669 A), Achieved (RR-0726), Max Build: (RR-0729), Building your report (RR-0771 A), the fixed list (RR-0770).
- 14: applies, sections 0 and 4: F13 (the Spec 100 note), the piled p1 findings, and items 13.1 and 13.2 are placed.

## 11. UNVERIFIED
- The sizes.
- SvgXml blur filters and frame rate on a phone.
- adjustsFontSizeToFit matching the mock.
- That the Z1 port has no cycle.
- The null-form lot count, measured at step M.
- That a throw in render (as opposed to the frame) reaches the app's own error screen.
- That output_off covers every compliance list for these files.
- That the pace-settings skip is the only path that sends no check view.
- The S14 samples, worked out from the rows.
- The known-traps hash.

## 12. Switch points still open (the built arm is the recommended one)
- SW-COUNT, the operator's open point and not a blocker.
- Built (the approved mock, RR-0668): the per-option counter rolls to this lot's real number from the report and rests on its text.
- Other arm: fixed sample numbers for every lot. This needs one fe.05 note and drops alertOf's number form.
- My reading, a recommendation: RR-0770 names the checklist, not the counter.
- SW-NAMES-ROUTE (how the report's names reach the phone).
- Built: the eight names and the report name are copied into phone content and pinned equal to page-text.json by BC5. When task-503 changes Option 6 in the report, BC5 goes red on the second fold, and that fold updates the phone text in the same change. No server change; the card stays at two parts.
- Other arm: a small server member carrying the names on the fast read (viewOf, mobile only), so the report's text flows to the phone with no hand edit. This brings back core.ts, types.ts, schemas.ts, the contract and census, and the fix-tune re-pins: about 20,000 characters, about 174,000 in all, over two parts.
- SW-ENDING: section 4 W.

STATUS: ready

Plan review round 1: 75 folded, 0 task, 16 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-499/GROUNDER-PLAN.md; triage docs/reports/reviews/task-499/TRIAGE-PLAN.md
plan-compliance-inc-1#5 MED folded The conditional lot-
plan-compliance-inc-1#6 MED ruling RR-0769
plan-compliance-mobile-90#1 HIGH ruling RR-0771
plan-compliance-mobile-98#3 MED folded M makes no built-wit
plan-compliance-mobile-99-p1#3 MED ruling RR-0772
plan-compliance-ms-1#5 MED ruling RR-0769
plan-compliance-plan-protocol#3 MED ruling RR-0769
plan-compliance-plan-protocol#6 MED folded The conditional lot-
plan-compliance-step-132#4 MED ruling RR-0769
plan-compliance-surface-136#1 MED folded recorded as a dated
plan-engineering-eng-all#2 HIGH ruling RR-0771
plan-engineering-eng-all#4 MED folded one fast-check prope
plan-error-paths#1 MED folded The server story mem
plan-error-paths#2 MED folded A failed drawing goe
plan-error-paths#3 HIGH folded Endings: the stage u
plan-error-paths#6 MED folded The zone line shows
plan-ux#2 MED folded Under Reduce Motion
plan-ux#3 MED ruling RR-0770
plan-ux#4 MED folded The zone line shows
integration#1 HIGH folded The zone read, its l
integration#2 HIGH folded The zone read, its l
integration#3 HIGH folded The five props golde
integration#5 HIGH folded Each generated page
integration#7 HIGH folded ErrorBoundary does n
integration#8 MED folded the lookup contract
integration#15 MED folded task-499 leaves ever
reality-check#12 MED folded The short-list rule
reality-check#15 MED folded The zone line shows
reality-check#18 MED folded part 1 about 80,000,
reality-check#19 MED ruling RR-0769
regression#1 HIGH folded ready needs storyDon
regression#2 HIGH ruling RR-0769
regression#3 HIGH folded BA7 is re-pinned to
regression#4 HIGH folded re-pins the entitlem
regression#5 MED folded C1 to C13 keep their
regression#6 HIGH folded Endings: the stage u
regression#7 MED folded A failed drawing goe
regression#8 MED ruling RR-0771
regression#9 MED ruling RR-0771
regression#10 MED folded D leaves marks() and
regression#11 MED folded green at red, proven
reread#2 CRITICAL ruling RR-0773
reread#3 CRITICAL ruling RR-0773
reread#4 MED folded the lane records in
reread#7 MED folded BC8 holds the ten ro
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0768 · task-499 · Backlog; operator, verbatim: "yes. I believe the animation card for semi")

Dated note 2026-12-04 (M-246, prior text kept; RR-0769 · task-499 · Backlog; operator, verbatim: "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it")

Dated note 2026-12-04 (M-246, prior text kept; RR-0771 · task-499 · Backlog; operator, verbatim: "A yes B yes C 30 Additional Question - server's off is enough.")

Dated note 2026-12-04 (M-246, prior text kept; RR-0772 · task-499 · Backlog; operator, verbatim: "yes Question: shall Option 6 become")

Dated note 2026-12-04 (M-246, prior text kept; RR-0770 · task-499 · Backlog; operator, verbatim: "The checklist on the animation no longer pulls")

Dated note 2026-12-04 (M-246, prior text kept; RR-0773 · task-499 · Backlog; operator, verbatim: "1. recommendation 2. recommendation")

Dated note 2026-12-04 (orchestrator, from the grounder's second re-read at 9290a9417; Board-Rule-K7; binding on the lane): (1) The 1 percent stop line of plan section 8 is measured against all parcels: the figure is the number of parcels for which readLotForm returns null over the number of all parcels. The lane runs no database read; the orchestrator takes the count read-only on the test stack before step M and gives it to the lane, and the lane quotes it in fps.out. Over 1 percent the lane stops and the operator decides. (2) The review range stop is lowered to 150,000 characters: between 150,000 and 160,000 the lane stops before making review inputs and reports the measured size, it does not start a third part.

2026-12-04 taken on the board at lane launch (lane mcapp499, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp499, branch wf2/mcapp499), RR-0240

2026-12-04 session 1 (lane mcapp499): commit 0, prereg-MF-114-1.json (round 246, claimed in ~/Buildo-scratch/ids/round-246) alone with this card; then D, F in plan order.

Dated lane note 2026-12-04 (lane mcapp499, grounder Board-Rule-K7 build ruling at 59a0675ff, build#1 and build#2): plan section 6 S12 is read with this scope: Options 3 to 7, every 16 ms frame from the turn start to landAt, pieces with opacity above 0.05, no two boxes intersect by more than 0.5 m3 (0.05 m edge tolerance), red on the landed rows; plus a recorded-overlap pin for the approved rows of Options 1, 2 and 8 (109.5, 12, 156.8 m3 within 260-400, 1370-1430, 250-470 ms, read on the 10 ms grid they were measured on). S6 is a named re-pin in D: rollerAt(land - 400, k, 4137) is not 4137 and the counter never falls on 16 ms steps to the landing; F makes no S6 change. The plan text is not rewritten.

Dated lane note 2026-12-04 (lane mcapp499, session 2, commit F): F built to plan sections 4 F and 6 F. Red on the parent: docs/reports/lanes/2026-12-04/mcapp499/F-red.out (the parent code whole: the three suites fail to load) and F-red-cases.out (the parent engine and frame with the new data rows: 42 failed, 19 passed; green at red: S1-S4b, S8-S16 (D's), F1, F2 (landed, unchanged) and BA7 (its own planted prop)). Choices made in the build, not ruled, for the grounder: (1) counterAt is replaced by alertOf (the plan's alertOf; F4-F8, F12-F14 re-pinned to it); (2) the cover's live cell target (BUILD_STAGE.cover.live x 0.75, y 0.8, scale 0.4) is a derived approximation of the mock's measured DOM position, UNVERIFIED on a phone; (3) BA10 to BA15 are named in the test file, as the v3 text was not to hand; (4) the stage grows over the list window as a band of the stage colour under the stage (stageExtra) while the window shrinks by the same points; (5) BUILD_ROLLER loses risePerSec and peakShare (no reader after R1); the task-492 roller property is retired with the peak share.

Dated lane note 2026-12-04 (lane mcapp499, commit F fix): the station on 571b98b61 failed two root tests the plan lists as staying green (docs/reports/lanes/2026-12-04/mcapp499/F-station-fail.txt): report-colours.logic MF-83 1b counts the card shadow class name in reportPage.ts and F's class-table comment named it (a third count); surface-conformance C-8m forbids JSX fragments and F's alertNode used three. Fixed in F's follow-up commit: the comment reworded, each alert line is one View of the table. No pin changed.

Dated note 2026-12-04 (RR-0784, operator, verbatim "1 yes"; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4109; with the task-498 precedent RR-0763 item 1): task-499 stays one card and its output review runs in four parts. The orchestrator's reading, recorded with the ruling: the 150,000 review-range stop of the dated note of 2026-12-04 item 2 is replaced for this card by a hard stop at 270,000 characters; if the measured range would pass 270,000 the lane stops and reports. Measured after F and its fix (88b8b03d4): 183,689. Step M order (lane): W is built before M, because at 88b8b03d4 no screen mounts the stage, so plan section 8's Release build on a never-opened detached lot needs W's wiring; plan section 7 already lists fps.out inside W's commit. Null-form count for M (orchestrator, read-only, test stack, 15:44): 0 of 496,536 parcels, recorded in fps.out.

Dated lane note 2026-12-04 (lane mcapp499, session 3, commit W): W built to plan sections 4 W, 5 and 6 W. Phone red on the parent code with the new tests: docs/reports/lanes/2026-12-04/mcapp499/W-red.out (the story suite fails to load: no build content) and W-red-cases.out (content in, code not: 16 failed, 115 passed; green at red: W9, W12, W13, W15, M4 and the two gate-stability story rows, which guard the landed path and the endings). Root red: W-red-root.txt (read from the parent with git show: 0 build.* content keys, REPORT_HOST without BuildAnimation, so BC2, BC5 and the REPORT_HOST case fail there); not shown by a refused commit, because the hook's related run reads the working tree. Green: W-green.out (192 passed over eight phone files). Choices made in the build, not ruled, for the grounder: (1) the hook returns a stage signal, plays and not after Try again (linesFull) and not after a failed stage, so Try again shows the server lines in full with no stage (plan C7 text; task-492 W6 had the still cover); (2) before the Reduce Motion read settles a playing lot holds the gate (story = latched, else the latch decision, else plays); (3) the stage draws still when Reduce Motion is on now or the latched story is off (a mid-story flip stills the drawing while the latched gate keeps View report at 39.79 s); (4) BC1 exempts the eight option labels and names as well as 3D concepts, because the report's own texts hold digits (Option 1, Houseplex (6 Units)); (5) the option labels are copied content like the names (pinned by BC5), not a template; (6) the ready line is a Text holding the branded name (content build.report_name, class checkReadyName) and the rest (data.derived.story.ready.rest, readyParts in the binding); (7) the hook's gate is two exported pure rules, storyLatchOf and storyDoneOf, tested in useParcelLookup.test (the plan's gate, resume, Reduce Motion, unsettled read and reset cases); (8) the story cases draw the real stage with one frame per 250 ms of the fake clock (requestAnimationFrame stubbed onto the redraw tick) so the file runs in seconds; BA1-BA15 keep the 16 ms frame; (9) reportScreens.golden is unedited: no golden draws the stage, so no content-ref pin moved. The entitlement call-site cite is re-pinned :321 to :354 (descriptor :364, :368, :404 and the census twins); the older :34 cites into the same file were already stale at the parent and are not touched.

Dated lane note 2026-12-04 (lane mcapp499, commit W fix): the station on 3b15c696e failed one root test the plan lists as staying green (docs/reports/lanes/2026-12-04/mcapp499/W-station-fail.txt): report-failure.logic loads ReportBinding.tsx with only @/constants/reportPage and the slice mocked, and W's binding imported two more phone modules (@/constants/buildAnimation, @/lib/buildFrame). Fixed without editing that test: the binding now imports types only from the frame library, writes the option and list keys as data (pinned to buildAnimation.ts by BC2 and to the slice by reportPage.behaviour), and storyDataOf (the readyParts split) moves to the host. No pin changed.

Dated note 2026-12-04 (RR-0790, operator, verbatim "a"; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4146; his answer to option A as put: "Raise the stop to 320,000 and review in five parts (recommended)"): the task-499 review-range stop is 320,000 characters (replacing the 270,000 of RR-0784 for this card) and its output review runs in five parts; no scope cut, the bindings.json dated note stays. Measured after W and its fix (a7ea6996d): 301,770. Step M (the phone) is still the operator to run.

Dated note 2026-12-04 (RR-0792, operator, verbatim "approved 2. The task-499 stop: I recommend 400,000 characters in up to seven parts."; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4159): the task-499 review-range stop is 400,000 characters and the output review runs in up to seven parts, replacing RR-0790 (320,000, five parts).

Dated lane note 2026-12-04 (lane mcapp499, commit L, the line weights; RR-0787, operator, verbatim "every image has really thick permiter lines" (MORNING-DECISIONS.md:4129); RR-0789 (:4135-4140, Mock 10 is the final animation); Mock 10 ~/Buildo-scratch/lanes-20261204/mock-animation-v10/loading-animation-mock-v10.html:116 ".stage svg path { vector-effect:non-scaling-stroke }"): the stage paths now keep the mock screen widths in points at any camera scale (BUILD_STAGE.lines: edges 0.7, lot outline 1.5, cover lot outline 1.3, block outline 1.5, trunks 1.2, city 0.5; rim 1.6): modelSVG writes each width as the screen width over the frame points per model unit (c.s x stage width / 358); the city width is the svg root prop strokeWidth (one string, parsed once; react-native-svg Svg.tsx passes it to the root G); the cover pictures are drawn at the cell points per unit (BUILD_STAGE.cover.thumb from the cover classes), rebuilt only when the stage is laid out again. The disc edge (an ellipse) and the tree crowns (circles) keep model-unit widths, as the mock lets them scale. Way chosen: the division, not vector-effect: the installed react-native-svg 15.16.0 does carry vector-effect from SvgXml (src/xml.tsx:476 camelCase, src/lib/extract/extractStroke.ts:18-24 and :87-88, apple/RNSVGRenderable.mm:522-525, android RenderableView.java:68-72), but its effect on a device is unproven here and no test can see it; the division is plain SVG, proven by F26-F28. Per frame it adds one multiply and divide for the scale and one divide per line class (seven). Red: L-red.out (no data rows), L-red-cases.out (rows in, code not: 3 failed, edges 3.6 pt at scale 9 against 0.7). Green: L-green.out (197 passed). Re-pins: F10 (BUILD_STAGE.lines.edge 0.7 equals the caption shares 0.7 by chance), BA7 (the pictures at the drawn scale). Not covered: the fold flip scales the live model by a transform (to 0.4), which scales its lines too; what the mock does there is UNVERIFIED.

Correction to the lane note above (commit L): RR-0789 is at MORNING-DECISIONS.md:4140-4144 (heading :4140, the verbatim line :4141), not :4135-4140.

Dated note 2026-12-04 (M-246, prior text kept; RR-0785 · task-499 · Backlog; operator, verbatim: "All of these are approved")

Session 5 (2026-12-05): station suite on 929b6a7e2 (merge of board 712777a37, the task-513 fix) PASS (~/Buildo-scratch/push-station/pass/929b6a7e2b5416996699ed209ff0dccbb804e0b1.pass, tip d3ca67d6c). Output review round 1: code-review lens on the whole diff (34 files, 367,681 characters, under the RR-0792 stop of 400,000), cut by lens-input into 5 parts, one bare call per part, context-r5. 21 findings (1 HIGH, 7 MED, 9 LOW, 4 NIT) in docs/reports/lanes/2026-12-04/mcapp499/FINDINGS.md; grounder owed. Step M (phone frame rate) still owed by the operator; no figure.

Lane note (session 6, 2026-12-05, review round 1 fix): the separate output grounder Finch-Rule-O499 ruled all 21 round 1 findings: 14 CONFIRMED (1 MED, 9 LOW, 4 NIT), 7 REJECTED. The one fix is out-code-review-p2#2 (MED, test-only): the S12 case for Options 1, 2 and 8 in mobile/__tests__/buildScene.logic.test.ts now also requires r.max > 0 and r.from < Infinity, so a run with no overlap (the start value of overlapRun) can no longer pass it. The other 13 CONFIRMED ids are LOW or NIT and are piled in TRIAGE.md with their reasons. The HIGH, out-code-review-p3#1 (the route passing r.stage and r.stageFailed into StoryStage), was REJECTED by the grounder: StoryStage requires two booleans (ReportPageHost.tsx:58) and the hook returns non-optional booleans (useParcelLookup.ts:205, :257), so the types match under strict mode, and the station run at 929b6a7e2 passed with the phone typecheck step. No app code changes in this round; review round 2 is skipped as a test-only fix with a later station pass (08_agents.md:366).

Dated note 2026-12-09 (orchestrator; RR-1018; grounder Sonnet-Rule-P510): Gap recorded on task-510 (dated note 2026-12-09): View report may sit under the shelf at the end of the loading screen. Step M's device look should check it.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcapp499: 59a0675ff commit 0; 62a00a4cc D; 571b98b61 F and 88b8b03d4 its fix; 5293c39f2 RR-0784 note; 3b15c696e W (the report screen mounts the loading animation) and a7ea6996d its fix; 259b41cd1 N (spec notes, Spec 136 regenerated); 754b094da L (stage line widths); f0a1fec9b output review round 1 records (code-review lens, 5 parts, 21 findings); 3ba533625 the test-only fix of out-code-review-p2#2; 87ffe1561 STATION.pass of 3ba533625. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: D, F, W and L red/green files in docs/reports/lanes/2026-12-04/mcapp499/. Station PASS on 3ba533625 (every step rc=0; mobile-tests 84 suites, 1397 tests); only records changed after it. Grounder Finch-Rule-O499 (separate): 14 CONFIRMED, 7 REJECTED (the HIGH p3#1 rejected, reason on the card); outcomes pre-check rc=0, 14 ids. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366; check-lane-close.mjs:606-617). DoD 1 plan section 1; 2 and 3 the red/green files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 plan Principles line. OPEN: Step M, the frame rate on the operator's iPhone (RR-0771 C, 30 frames a second), is the operator's own step; fps.out says not run; no figure invented.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
out-code-review-p2#2 MED fixed 3ba5336
<!-- SECTION:FINAL_SUMMARY:END -->
