---
id: TASK-499
title: >-
  McApp card: the loading animation playing in the app, the story, the wiring
  and the cover, changed to answer the mock review (second half of task-492)
status: LATER
assignee: []
created_date: '2026-12-03T16:13:00Z'
updated_date: '2026-12-04T17:05:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-492
priority: high
type: build
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the phone's loading animation plays in the app for a detached lot opened for the first time. It is built to the approved Mock 10 (RR-0757, "Mock Approved"), on the frame library and stage component task-492 landed (commits 8785ec645 C1, 7457f9328 C2). It adds:
- the data and engine changes of the mock's table;
- the number states, the check list and the hold;
- the server's story member;
- the wiring into the report screen;
- the cover.
This is the second half of task-492 (its parts S, D, W and N), cut at that card's size stop (RR-0716).

type: build

What a person sees, in outline. Times are wall clock from the pick; they come from the mock's measured numbers.
- 0 to 4.3 s: the city approach. The camera comes down from the city to the street to a typical lot. An amber outline glows round the block (0.45 to 2.75 s) and the lot tint comes in (1.9 s).
- 3.9 to 5.05 s: the city sinks and fades. The lot lifts onto its plinth on the turntable, with a soft, light shadow.
- 4.9 to 6.98 s: the by-law card ("Zoning By-law 569-2013 · Toronto") comes in, rolls 14 rules, ticks 4 and leaves.
- 0 to 6.94 s, below the drawing: the check list's section one. The report's own check lines load and tick. The lot area, Committee of Adjustment, ravine and heritage lines show as a plain tick and their label, with no figure.
- 7.24 s: Option 1's name comes in with its first new block.
- Each option makes one smooth move of 3.05 s, turn and zoom together, to the operator's angle and scale, then holds for 0.4 s. The plate's centre stays still on the screen. The angles are 116, 130, 90, 70, 40, 10, 0, 100. The scales are 6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7.
- Blocks build piece by piece. The "Max Build:" counter rolls up, slowing at the end, and lands with the last block. A tick and "Achieved" pop and pulse (2 or 3 calm pulses):
- with this lot's number: the number at 24 pt, then a small "Achieved";
- number not yet in: "Achieved" at 24 pt in the number's place;
- no number for this option: "Achieved" at 22 pt.
- Options start at 7.24, 11.05, 14.30, 17.85, 21.36, 24.77, 27.88 and 31.39 s. The list follows each one: "k of 8 · name", and one check row under it that ticks the zone by-law, then Height, Setbacks, Lot coverage, Building depth, Best build fit, 3D concepts and Blueprints ("n of 7").
- 34.28 s: the build's last frame holds still while the list finishes. The last tick is at 35.00 s.
- 35.30 to 35.90 s: the list window closes and the stage grows over it.
- From 35.62 s, the fold: the white card rises, the live model shrinks into its cell and the seven others are dealt. The cover shows:
- MaxBLD;
- the Lot Intelligence icon and "The Building Possibilities Report™";
- the address;
- eight cells, each with this lot's value, "Loading…" while the report is out, or "Not yet evaluated".
- 36.87 s: the ready line (the report name, branded, then the rest of the sentence).
- 39.79 s: View report, or later when the report arrives later.
- Only the MAXBLD mark sits at the bottom left of the stage. The bottom right stays blank.
- Reduce Motion: the still cover, the whole ticked list (19 rows) and View report when the report is in.

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0757 (:3939): "Mock 10 (1) B:these four lines as plain check marks (2) Remove the icon + Lot Intelligence - we don't want either - just leave blank. Mock Approved"
- RR-0756 (:3929): "Mock 9 - (1) P3: count line, one check row under it (2) Section One ends when Option 1 show (7.24s) (3) No number: Achieved 22pt (4) My only concerns - will the Lot area in the checks - be available so this is accuracte in the animation, as well as teh COa decisions and the ravine lot and heritage checks. We could just have checkmarks for these - we need to validate this (5) The report icon and the branding - can we add this like the logo which sits in the bottom let hand side of the window - can we add the icon + branding report branding to the bottom right - show be small and top aligned with the MAXBLD logo on the left that's it - looking great!" (Item 5 is reversed by RR-0757 (2).)
- RR-0750 (:3893): "Mock 8 (1) N3 Achieved at the number's zie, regular weight -approved for Number early, but for No Number just reduce the font size slighly but not small (2) List ends at 35s (3) New plan - Original List runs 10 seconds - For each Option the list - the checklist is working on that option - like our animation in the window before option 1 - state the zone bylaw and the check marks Height, setbacks, lot coverage, building depth, best build fit, 3D concepts, blueprints. It needs to show this is the option it is working one. The timing has to be right. Let's do three options. The first section is the orginal and then we follow the build in the animation." ("10 seconds" is changed by RR-0756 (2).)
- RR-0747 (:3875): "MOCK 7 (1) I like C2: two lines, Achieved Small - the only change here is that with no number the Achieved should remain small or without the bold the issue - add a few possibilities here (2) L1:Icon in the first line (3) The bottom bubble check list (a) refers to only 5 house types - need to update this to 8 (b) Teh list finishes in 10 seconds - can we slow it down alittle bit (c) can we add to the checks - we want this to run for 39 seconds - can we add the zone, run through some relevant by-laws for the build, 3D Concepts for each build types, Blue prints for each build types, different maps, lot type, neighborhood check, abutting major street map, ravine map, heritage map, mass map, weve go the lot area - also add some other lot figures, build side views, building top views etc. Come up with three new checklists. Looks great!" ((3) is changed by RR-0750 and RR-0756.)
- RR-0739 (:3830): "Mock review (1) the logo on the report is way too large and takes up more than half the report - it needs to be hald the size and the smae size as the title (2) Empasis C\" Headline number works great - the issue is that achieve drops down a line below it - which doesn tlook good and then when achieve replaces the headline number it is smaller - it needs to be the same size. Provide three options to make this work. Also provide three optins for the logo. We want Option 3: four storey bloacks 6.7 m (3) teh bloacks transitios in the garden suiote and laneway suite need to be improved glitchy. Looking good !"
- RR-0732 (:3792): "yes yes (RR-0693). 4. Titles shoudl eb Garden Suite + Detached House and Laneway Suite + Detached House. 3. Hold for .4 seconds 2. No fade 1. Accept Other Notes - The Building Possibilites Report now has spacing between the line s- it should not and the icon is too small - it should span the title not just the middle line Possibilities. Loading works best. O4 - there is a glitch with the building blocks (2) The Max BUILD: 234 sq ft Achieved line needs to be more promient - can you create three options for emphasis. Almost there"
- RR-0730 (:3762): "Move over the built - just a brief hold. yes to all. If I push now - are we going to make a folding error like last time"
- RR-0729 (:3756): "1. yes 2. please explain 3. I selected the Plate Held: from the options selector and teh Option 8 at 100 degrees option and Move over the whole option (no hold) - what is the different between the Move over the build and move over the whole option (no hold) ? Max Build with a capital B is fine"
- RR-0728 (:3751): "Nice progress! (1) Commitee of Adjustment decisions nearby (2) Alert: label style (3) Option 8 at 100 (4) Rating scale O1 6.5, O2 9, O3 7, O4 5.5, O5 4.7, O6 6.6, O7 8, O8 6.7. (4) Counter: counter Numbers need to be realistic ie larger espcially for those without a report (b) slower near the end (c) Lands with the last block. Small Issues with the Rendering per option: O1 building block (2 and 3 ) hidden behond right house (user) O2 blocks 3 &4 hidden behond right house (user) O3 - lower block hits left house and a rendering issue - not smooth some inner blacks have an issue (b) four unit houselpex but shows six blocks the same as the six plex - should be slightly smaller as well be still larger than neighboring houses. O5 - Title - This is actually a Garden Suite + House (b) The house needs to be slightly larger than the neighbors (c) all houses should be aligned - check this - (d) the house itslef needs to be oranage (part of the build) (e) hieght of the garden suite needs to be lower than the main house O6 - exact same issues as O5 except title is laneway suite + house 07- as the blocks come out of the house for the renovation there is a small glitch 08 - fine. the icon on the final screen needs to be updated to the lot intelligence icon - and the title - should match the title blaock for height - aligned. It also doesn't include numbers - it just says finding the max build - if the report still hasnt arrived - they should say "calculating" or something. Move over the whole option (no hold) approved" ("no hold" is replaced by RR-0730. The O3 scale is replaced by RR-0739.)
- RR-0726 (:3741): "Mock 3 Review: Teh ideal turntable angles for the animation are - OPT 1 - 116, OPT 2 - 130, OPT 3- 90, OPT 4 - 70, OPT 5 - 40, OPT 6 - 10, OPT 7 - 0, OPT 8 -100. Scale - between 5.5 and 7 depending on the option. Teh big issues is the rotating plate should stay centered on teh vertical axis - it looks strange if the plate moves from the user viewpoint. Does this make sense? Also the transitions need to be smooth. Zoom should be slow and work with the option. Other points: teh checklist now says 212 nearby decisions. We need to reference these as COA of Committee of adjustments decisions. For the Max Build counter - the counter speed - its too fast and it should slow down as it gets closer to the actual number or Achieved number. Teh achieved checkmark looks the best. We need to integrate the" Max Build:" - should be the same colour and size of the achieved. Also if should say "Acheived" with capital and lower case - teh Max Build and Achieved should flash together - so should the number sq ft. when and if it arrives. They function like an alert - not just the achieved but together.. net net the plate should not appear to move for the user but the zoom , scale and rotation can take place smoothly..." (The scale range is changed by RR-0728 (4).)
- RR-0720 (:3711): "Mock 2: (1) Rotation - this looks terrible it is swaying back and forth it looks imprecise. Teh movement needs to be intentional and the rotation needs to be paired with a zoom change (2) Secondary suite option looks good (3) Did we figure out the 0 for commitee of adjustments in the check - this should be linked to the nieghborhood - the number. (4) The late and no Number - the existing test Max Build: Need to stay - the same as Number Early - Max Build: ACHEIVED (Blinkng) - for the number early - we should also add this ACHIEVED (Blinking) beside the actually sq footage number ie Max Build: 12234 sq footage ACHIEVED (Blinking) There could be a better word - we want to convey that we figured out the max build - achieved Optimization Completed - perhaps with a check mark. Overall: Positive direction we just need to make it more exciting - while engaging the user in the options."
- RR-0714 (:3680): "The animation (1) Overall Impression : Boring - lost its dynamic feel (2) Up to 10 seconds - its looks great - but then very slow and boring - doesn't look like the options are being built. (3) Rotation - we need more rotation of the plate both forward and backwards to make it more dynamic but it needs to be smooth. (4) The first option starts with white blaocks but then builds from scratch block by block (that is exciting) however, when we move to option 2 hich only replaces the roof only the roof - it needs to be showing more of this build bloacks (b) there is a glitch in Option 4 build in the center of the build (5) We also have pauses - with nothing happening on each opotion for a number of seconds (this is with the Number early) - this could be substitued for more dynamic movement (6) Number late and No number options looks terrible - I think we need to rool the number up and then if we dont have the final number we a check mark - Max BUILD Determined - it should look like a success and be dynamic (7) Why does the line check says 0 commitee of adjustemtns applications nearby? (8) Also if you look at the original - the shadow under the plate is too intense in this version - needs to be diluted significantly - you can hardly see it. Ensure the shading is appropriate. Review complete" (Point 3 replaces RR-0667 item 4, "the turntable never reverses". Point 6 replaces RR-0669's "does not land and hands off": after the landing comes the tick and "Achieved", the word ruled by RR-0726.)
- RR-0716 (:3690): "yes to all" (item 2 as put: "Split task-492 at its size stop?").

Still in force:
- RR-0704 (:3631) "1 y 2. y 3. y 4,. y 5. y 6. y": item 1, names from the report; item 2, the counter reads the real number only to roll and rests on the report's text.
- RR-0668 (:3423) Q7: the still cover under Reduce Motion; the phone uses real numbers.
- RR-0575 item 3 (:2971); RR-0578 (:2987), the full length; RR-0579 (:2992), the by-law card's rule ids.
- RR-0708 (:3649): SvgXml, on the orchestrator's reading.
- RR-0533 (:2752): the earlier mock is the design, never a cut-down version.
- RR-0545 (:2819): Daylight.
- RR-0601 to RR-0603 (:3094, :3098, :3102): the samples are illustrative. They apply here only to the counter's rolling motion, which never rests on a sample.

Gate: the operator's look at the revised mock is met. Mock 10 was approved with RR-0757's two changes (~/Buildo-scratch/lanes-20261204/mock-animation-v10/REPORT.md and loading-animation-mock-v10.html, a reference that is never copied into the repo, fe.48).

Not in scope:
- the report page and its option titles (the RR-0732 title words go to the report card; Q4);
- the opened report's pending word (task-491);
- the web landing animation and the web loading mode (task-287);
- the compute worker (task-505, held, RR-0761);
- any database job or migration;
- any visual idea beyond Mock 10;
- the bottom-right report mark (removed, RR-0757 (2)).

Depends on: task-492 (BUILT, folded).

Lane: the phone lane, label LANE-PHONE, McFrontend queue, row MF-114 (claimed, ~/Buildo-scratch/ids/MF-114/owner). Lane mcapp499.

Size: the plan guesses about 165,000 review characters, which is over two parts. One size ruling is asked (plan section 12, Q1). The stop is named in plan section 8.

Files: backlog/tasks/task-499 - McApp-card-the-loading-animation-playing-in-the-app-the-story-the-wiring-and-the-cover-changed-to-answer-the-mock-review-second-half-of-task-492.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-114-1.json, docs/reports/panels/MF-114.json, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, src/tests/property/buildFrame.property.test.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, mobile/src/lib/schemas.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, src/lib/parcels/what-we-checked.ts, src/tests/report-checked-producer.logic.test.ts, src/tests/surfaces/report-checked.logic.test.ts, src/tests/fix-tune.logic.test.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/components/ErrorBoundary.tsx, mobile/__tests__/ErrorBoundary.behaviour.test.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/surfaces/_schema/bindings.json, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useParcelLookup.test.ts, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md

Commit 0 stages exactly two paths: the card file (the first path above) and scripts/analysis/bylaw-validation/coa-expected/prereg-MF-114-1.json.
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
Plan id: PLAN-499-v1 for task-499 (MF-114), lane mcapp499. The planner is read-only. I wrote no file and ran no test, hook, generator, checkout, node, Python or database command. I opened no env file. I used Read, grep, sed, wc, shasum and git reads.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
(UNVERIFIED: I computed this with a whitespace squash in the shell, not with backlog-brief.mjs --planner. The orchestrator replaces it with the printed line if they differ.)

## 0. Read head
- Board wf2/board 9f6f1ecac. Every cite below was re-read at this head.
- The data and engine files are byte-equal to what Mock 10 was built on:
- buildAnimation.ts sha256 e59117340930 (196 lines);
- buildScene.ts b6b7c47d70ea (446 lines);
- build-card.ts eb335640d428;
- report-presentation.json f2fc1da60f0a;
- report-page.json b007711417af.
These match REPORT.md section 4.
- Landed by task-492:
- mobile/src/lib/buildFrame.ts (206 lines): elapsedAt :30, counterAt :54, coverCellsOf :68, frameOf :147, STILL_FRAME :138, THUMB_ASPECT :202;
- mobile/src/components/surfaces/BuildAnimation.tsx (181 lines): COMPONENTS :28, the frame loop :81-102, counterOf :57;
- BUILD_STAGE (buildAnimation.ts:190-196);
- BUILD_STAGE_LAYOUT (mobile/src/constants/reportPage.ts:211-243; wordmark top-left at :214);
- tests: buildScene.logic S1-S10, buildFrame.logic F1-F15, buildAnimation.behaviour BA1-BA9 (and BA1b and BA2b), the property test.
- Carried from task-492:
- plan sections S, D, W and N with folds F1, F2, F4, F10, F11, F13, F16, F19, F20, F21, F22 whole, and F3, F5, F7, F14, F15 in part (cut note in the task-492 card notes, :750);
- the seven review findings piled on task-499 (docs/reports/lanes/2026-12-03/mcapp492/TRIAGE.md:4-10, out-code-review-p1#1 and #3-#8);
- step M (the device frame-rate measure);
- plan section 13 items 1 and 2, now settled or asked here (section 12).
- Running cards that share paths. This plan cites no line in their files (trap 4):
- task-390 (RUNNING) edits src/tests/surfaces/surface-conformance.logic.test.ts;
- task-506 (RUNNING, LANE-REPORT) edits scripts/surfaces/_schema/report-presentation.json. This plan does NOT edit that file. It is in report-checks.mjs FP_FILES (:22-28), so an edit would restamp every report golden's fingerprint;
- task-317 (LATER, dead) names ReportBinding.tsx, useParcelLookup.ts, ReportPageHost.tsx and the content file.
- Whichever of task-499 and task-390 folds second merges the board, re-pins and regenerates.

## 1. Rules quoted first
- Spec 126 §0b item 4 (126:75): "Existing components only. ... a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built." This plan adds no component kind and no library. BuildAnimation (RR-0532 W8 A) and SvgXml (RR-0708) are landed. The host list gains BuildAnimation and ErrorBoundary under the RR-0708 reading (task-492 F5).
- Spec 126 §0b item 5 (126:76): the server formats every value and the UI does no maths. All arithmetic stays in mobile/src/lib (buildScene.ts, buildFrame.ts). These are not binding modules, so report-no-maths does not scan them; it does scan BuildAnimation.tsx.
- Spec 126 §0b item 8 (126:79), fe.48: the mock is a reference and is never copied. Every value below is typed into the landed data file, with its row id from REPORT.md section 4.
- fe.35 (136:136): "each line a content template (report-presentation.json states.checked, no digits) filled with a server-formatted value"; "never 'checked'" on a lot with no result.
- fe.05 (136:46): "every number from McBylaws; no maths in the UI".
- Spec 137 §7.1 (137:209): "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; ... a size ruling is made once per card". §7.6 is the traps.
- Spec 08 :500, "Every lock is proven in BOTH directions"; :528, "Red tests first, then the code, through the real hooks."
- Spec 99:101: "Layer 5 ... NEVER drives routing, gating, or business logic." The frame clock never gates; the hook's wall clock does.
- Principles served:
- accurate: lot figures are server text only, and a figure line shows only when the server sent it;
- standardized: one engine, one data file, names from the report;
- observable: the frame errors are logged;
- scalable: no route, no database, no new library;
- understandable: every tunable is a named data row.

## 2. What the approved mock settles (and so is not asked)
- The four lines use form B: a tick and the label, no figure (RR-0757 (1)).
- The labels are "Lot area", "Committee of Adjustment decisions", "Ravine protection area" and "Heritage" (REPORT.md F7).
- A B line shows only when the server sent that line (the producer's own conditions, what-we-checked.ts:118-131), so a tick is never drawn for a check that did not run (fe.35). Settled by fe.35; not asked.
- Nothing is drawn at the bottom right (RR-0757 (2)). The MAXBLD mark moves to the bottom left, as the mock draws it (16 pt in, 14 pt up, 13 px, weight 800, "BLD" in #b45309, opacity 0.88; DEMO:125). The landed top-left wordmark (reportPage.ts:214) departs from the mock and is corrected.
- The by-law card header "Zoning By-law 569-2013 · Toronto" is shown, as the approved mock draws it. This settles task-492 plan section 13 item 2. The header comes from data (build-card.ts), not content, so content keeps no digit.
- Task-492's three simplifications are reversed by the approved design (RR-0757 "Mock Approved", RR-0533 no cut-down):
- the block glow is drawn (BUILD_TIMING.blockGlow);
- the live model flips into its cover cell;
- the stage grows over the list at the fold.
- The waiting word on the cover is "Loading…" (RR-0732 "Loading works best"; REPORT W1). "Finding the max build…" is no longer drawn anywhere.
- The label is "Max Build:" in the animation only (RR-0729, "Max Build with a capital B is fine"; REPORT T1). The report's summary.max is unchanged.
- The cover icon is the Lot Intelligence house mark, inline at 1em before "The", 18 by 18 (RR-0728, RR-0747 (2) L1).
- Its repo source is src/components/surfaces/web/staticIcons.tsx:18 (house: box 0 0 28 28, rect, d M7 20V12l7-5 7 5v8).
- The phone copy is a data row pinned equal to it (BC4).
- BUILD_BPR_MARK (buildAnimation.ts:171-185) is retired with its one use (I1).

## 3. The data changes, one by one (REPORT.md section 4 table)
Final values are written into the rows; no scale factor is kept in code. "x2" means each piece's arrival delay in.d is doubled (mock 2's pace). An out.d is never doubled. Options 1 to 8 are the BUILD_SEQUENCES indices 1 to 8.

| # | Landed file:line | Old | New (written into the row) |
|---|---|---|---|
| P1 | buildAnimation.ts:130-166 every in.d; :37 retimeDrop | as landed; retimeDrop d 120, step 190 | every in.d x2 (the values below); retimeDrop d 240, step 380, u 520 |
| P2 | buildAnimation.ts:134-136 (Option 2) | f4 grow + roofF2 only | f1 kept; f2 drop 6 d 600 u 520; f3 drop 6 d 960 u 520; f4 grow [.. 8.4, 8.5] d 1360 u 600; roofF2 drop 5 d 1800 u 440; out roofP lift 6 d 0 u 340, f3 lift 7 d 60 u 340, f2 lift 7 d 120 u 340 |
| P3 | :58-59 | swing | withdrawn; nothing |
| P4 | buildScene.ts:403, :434 | no blur | disc shadow filter "softer" (feGaussianBlur stdDeviation 2.2); piece shadow group filter "soft" (0.45), not on the iso thumbs (DEMO:279-280); the filter defs go into the model svg root (buildFrame wrap) |
| P5 | buildScene.ts:414 | lot tint 0.24 | tint x fill; fill = 1 to 0.22 by eInOut over 900 ms from options.start - 200 (DEMO:831) |
| P6 | buildScene.ts:405 | no rim mark | an arc at 18.5 m round the turntable centre through -30, -24, -18 degrees, stroke #b9ae9b, width 1.6, round caps |
| P7 | no landed row | | "Max Build:" + number + tick + "Achieved", one alert unit |
| C1 | buildAnimation.ts:59 BUILD_STOPS | [118, 108, 100, 92, 80, 68, 56, 44] | [116, 130, 90, 70, 40, 10, 0, 100] |
| C4 | buildScene.ts:352-376 camAt | target = the lot frame's centre | from the options blend (the landed O.start - reframeLead over reframeDur) the target is the plate centre (0, -dz) |
| C5 | buildAnimation.ts:69 opts.s; buildScene.ts:343-346 fitScale | one cap 7.5 | resting scales [6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7]; Option 1 starts from lot.s 4.6 |
| C6 | buildAnimation.ts:72 fy | 0.5 / 0.3 / 0.54 | plate held at 0.672 of a 424 pt stage height |
| C7 | buildAnimation.ts:23; buildScene.ts:309-321 thetaAt | eased turn plus drift | one move per option: angle and log-scale together by smootherstep, over the slot less 400 ms, then a 400 ms hold; no drift |
| L1 | buildAnimation.ts:191 label.swapAt | 180 ms | max(180, the option's first new block's d): 240, 600, 400, 500, 560, 520, 180, 240 |
| R1 | buildScene.ts:384-393 rollerAt | free rise, then eInOut | from swapAt + 120 to landAt(k), quartic ease-out to the target |
| R2 | no landed row | | the target with no figure is the sample from the blocks: per stack of blocks on one footprint, area x round(wall height / 3.0 m), summed, x 10.7639; motion only, never at rest |
| A1/A2 | no landed row | | C2 with a number; N3 (24/30, weight 400) for number late; 22/28, weight 400 for no number |
| T1 | report-presentation summary.max | "Max build:" | "Max Build:" as a phone content key, animation only |
| K1 | report-presentation lot decisions | | not used: form B replaces the line |
| K2 | mock CSS | rows 14 px | 13 px under 380 pt wide |
| Z1 | buildScene.ts:431-433 sort | footprint/height, else the centre point | separating-plane order with a topological pass (mock v5-parts.mjs V5_SORT, its E 0.05 as data) |
| N1 | :424 | | withdrawn (RR-0732); unchanged |
| D1 | buildAnimation.ts:115 EXIST; :121 n2 | front walls at 7.0 | e1 [0.9,6.7,6,17,0,3], e2 [..,3,6], eroof [..,6,8.4]; n2 [8.5,14.3,6,19,0,6.8], n2r [8.5,14.3,6,19,6.8,9.0] |
| D2+G3 | :138-142 (Option 3) | six boxes | f1 [0.9,6.7,6,14.6,0,3.1] from f1 d 400 u 640; f2 [..,3.1,6.2] from f2 d 400 u 640; b1 [0.9,6.7,15,24,0,3.1] grow [0.9,6.7,14.6,14.65,0,3.1] d 1280 u 620; b2 [..,3.1,6.2] grow [..,14.6,14.65,3.1,6.2] d 1280 u 620; roofF [0.7,6.9,5.8,24.2,6.2,6.7] drop 5 d 2160 u 440; out roofF2 lift 6 d 0 u 340, f4 lift 6 d 40 u 340, f3 lift 6 d 80 u 340 |
| G1 | :144-147 (Option 4) | b2 into d 40 | f2 from f1 d 500 u 600; f3 from f2 d 500 u 600; su slide [0,-14] d 1100 u 640; roofP drop 5 d 2000 u 460; out roofF lift 6 d 0 u 340, b1 into [0.9,6.7,14.6,14.65,0,3.1] d 0 u 460, b2 into [..,3.1,6.2] d 0 u 460 |
| D3+G2+G5 | :149-153 (Option 5) | existing house; suite to 7.3 | h1 [0.9,6.7,6,20,0,3.5] neu from su d 560 u 620; h2 [..,3.5,7.0] from f2 d 560 u 620; hroof gable y [..,7.0,9.4] from roofP d 560 u 620; g1 [1.2,6.4,26,32.5,0,2.7] grow [..,0,0.05] d 800 u 560; g2 [..,2.7,4.9] grow [..,2.7,2.75] d 1360 u 400; groof gable x [..,4.9,6.1] grow [..,4.9,4.95] d 1760 u 400; out f3 into [0.9,6.7,6,20,7.0,7.0] d 560 u 620 |
| D4+G6 | :155-157 (Option 6) | EXIST + lane suite | h1, h2, hroof kept (no arrival); l1 [0.9,6.7,27.6,36.4,0,3] from g1 d 520 u 760; l2 [..,3,5.9] from g2 d 520 u 760; lroof [0.8,6.8,27.5,36.5,5.9,6.3] grow [..,5.9,5.95] d 2000 u 420; out groof lift 5 d 0 u 340 |
| D5 | :159-161 (Option 7) | addition grows inside the wall | e1 [0.9,6.7,6,17,0,3] ctx from h1 d 0 u 600; e2 [..,3,6] from h2; eroof [..,6,8.4] from hroof; a1 [1.2,6.4,17,23,0,3] add grow [..,17,17.05,0,3] d 600 u 700; a2 [..,3,5.7] grow d 840 u 700; aroof [1.1,6.5,17,23.1,5.7,6.1] drop 4 d 1800 u 420; out as landed |
| (P1) | :130-132 (Option 1) | d 120 / 420 / 610 / 820 | f1 slide d 240; f2 drop d 840; f3 drop d 1220; roofP drop d 1640 |
| (P1) | :163-167 (Option 8) | d 160..1080 | f1 d 320, f2 d 440, f3 d 560, b1 d 1280, b2 d 1420, b3 d 1560, roofF d 2160 (f1, f2 and f3 are re-timed as drops at 240 / 620 / 1000, the engine's rule) |
| T2/T3 | report-presentation option titles | | not on this card (Q4): the animation reads the report's own names |
| W1 | no landed row | | "Loading…" in a cover cell until the page is in |
| I1 | buildAnimation.ts:171 BUILD_BPR_MARK | the report mark | BUILD_LI_MARK (the web house mark as data) |
| I2 | mock layout | | L1: icon inline 1em, gap .3em, the title one block with no gap between lines (RR-0732) |
| F1 | report-presentation limits | "5 house types" | not on this card: the line is the server's real count (types_evaluated) |
| F2+F4+F5 | buildAnimation.ts:19 facts | | P3 sections: per option the count line "{k} of {n} · {title}", ticked as "{label} · {title}", and one indented row (26 pt) cycling the zone line, then "{check}… {j} of 7" / "{check} · {j} of 7" for the seven checks |
| F3 | BUILD_TIMING (marks derived) | | the list's last tick at 35,000 ms; a beat of 300 ms; the build's last frame held from 34,280 to 35,300 ms (1,020 ms, derived); the story ends at 39,790 ms |
| F6 | facts | | section one = the landed facts x f, with f = (Option 1 title time - beat) / the facts' last end = 6,940 / 9,100, derived and never typed; last tick 6,940 ms |
| F7 | four lot lines | | form B (section 2) |
| B1 | | | removed (RR-0757 (2)) |

New data rows. They are all in mobile/src/constants/buildAnimation.ts, so the engine types none of them (S9/F10):
- BUILD_CAMERA: stops (C1 moves here as BUILD_STOPS), restScales, pinY 0.672, stageH 424, holdMs 400.
- BUILD_TIMING: list { end 35000, beat 300 }; lotTint { fadeTo 0.22, fadeLead 200, fadeDur 900 }.
- BUILD_STAGE: alert { pop 240 (= bylaw.checkDur, referenced), period 400, low 0.35, pulsesRoom 3 }; roll { lead 120 }; rim { r 18.5, angles [-30,-24,-18], width 1.6, colour }; blur { soft 0.45, softer 2.2 }; sort { eps 0.05 }; listWin { rows 6, rowH (mock ROW_H), height 186, subIndent 26 }; stageGrow { dur 600 }.
- BUILD_ROLLER: sampleStoreyM 3.0, sampleSqftPerM2 10.7639 (motion only; fe.44 note).
- BUILD_LI_MARK.
- In build-card.ts: BUILD_CARD_HEADER { name "Zoning By-law 569-2013", place "Toronto" }.

## 4. The wiring (what each file does)
- buildScene.ts:
- thetaAt and camAt rewritten as C4-C7.
- The sort replaced (Z1).
- P4-P6 in modelSVG.
- sampleOf(k) added (R2).
- landAt and firstInAt(k) exported.
- marks() becomes { T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790 }:
  - HOLD_AT = T_FOLD - fold.clear;
  - HOLD_MS = list.end + list.beat - HOLD_AT;
  - STORY_MS = T_READY + readyMove + hold + HOLD_MS (wall time).
- sceneAt(wall) = wall below HOLD_AT; HOLD_AT during the hold; wall - HOLD_MS after it.
- buildFrame.ts:
- frameOf(t) reads scene time sceneAt(t).
- The label swap uses firstInAt (L1). The counter follows R1.
- The alert unit, alertOf(t, k, row, arrivedAt), returns one of:
  - { kind: 'rolling', digits };
  - { kind: 'achieved', form: 'number' | 'late' | 'none', text?, unit?, tick, opacity };
  - 'number' when the figure arrived by the landing; 'none' when the page is in and the option is pending; 'late' when the page is out at the landing. The form never changes later in the turn (RR-0669 as amended by RR-0714 (6)).
- listAt(t, lines, options) returns the rows of the list window with state hide / on / done, opacity, shift, scroll offset and the still list.
- blockGlowOf(t), flipOf(t, cellRect) and stageGrowOf(t) are added.
- Section one rows take their text from the server's checked lines, in the server's order (Q5). The B keys (area, ravine_in/out, heritage_in/out, decisions) take the plain label.
- Removed: STORY_OPTIONS (p1#3), bar and StageFrame.t (p1#4), thumbXmlOf (p1#5; F11 calls thumbSVG).
- THUMB_ASPECT is computed from an ISO_VB export of buildScene.ts (p1#6).
- The rest form carries its own unit, so there is one source (p1#7).
- BuildAnimation.tsx draws, through its COMPONENTS table only:
- the alert unit;
- the list window (a View with the existing Text rows and the tick SvgXml; the window's label is "checks.label");
- the block glow (in the model xml);
- the flip (a transform on the model layer);
- stage growth (onLayout height in, a buildFrame height out);
- the bottom-left MAXBLD mark;
- the cover with BUILD_LI_MARK.
The start() effect reads AppState.currentState before asking for a frame (p1#1). It computes nothing.
- reportPage.ts BUILD_STAGE_LAYOUT gains these classes:
- alert: line 1 15/20 weight 600; number 24/30 weight 700; "Achieved" small 15/20 weight 600; N3 24/30 weight 400; none 22/28 weight 400; tick 18 / 20;
- list rows, with 13 px under 380 pt (K2);
- the indented row;
- the bottom-left mark;
- the cover title L1.
Line 2 is one Text with numberOfLines 1 and adjustsFontSizeToFit, minimumFontScale 12/15 (in place of the mock's fit1/fit2; UNVERIFIED equal).
- S (server):
- core.ts viewOf adds `story`, for the mobile target only (F21):
  - options: eight {label, title} from the page texts option.o1..o8 (RR-0704 item 1);
  - bylaws: { header, roll, settled } from build-card.ts;
  - ready: { name, rest }, cut from checked.ready.text (unchanged);
  - zone: the lot's stored zoning_zn_string, or null (Q2).
- types.ts CheckedViewSchema gains a strict story. mobile/src/lib/schemas.ts:435 gains it as optional.
- The contract whitelist and census gain the new member names. The why count and fix-tune.logic.test.ts:81 go from 95 to the new count (by reading, 95 + 10: story, options, title, bylaws, header, roll, settled, name, rest, zone; the lane confirms the number at S).
- what-we-checked.ts LotRow (:65-91) reads parcels.zoning_zn_string (Q2) and passes it through the checked wire. core.ts CHECKED_KEYS (:113) gains zone; buildChecked does not put it in the tree.
- W (wiring), task-492 W with its folds; changes in brackets:
- useParcelLookup.ts useReportScreen (:177-239):
  - plays = checked !== null && checked.story !== undefined && playsStory(checking.data?.lotForm, remembered);
  - story = plays && reduceMotionRead && !reduceMotion;
  - storyDone = !story || linesFull || an ending || elapsed >= marks().STORY_MS (now 39,790);
  - ready also needs storyDone;
  - REPORT_GIVE_UP_MS stays 60,000 (mobile_parcel_semi_question.json:5), above 39,790.
- ReportBinding.tsx:
  - reportScreenState gains storyDone as optional (absent reads as done).
  - checkedProps (:500) draws [for a story lot, only the end area: the list is the stage's] the ready line as name plus rest.
  - SCREEN_CONTENT_KEYS (:575) gains the new keys.
  - The stale comment at :485-486 is corrected.
- ReportPageHost.tsx (:31, :83): COMPONENTS gains BuildAnimation and ErrorBoundary. When plays, it draws the stage inside <ErrorBoundary fallback={null} key={attempt mark}> above the SurfaceRenderer tree.
- [parcelId].tsx passes remembered, lotForm and the story signals.
- ErrorBoundary.tsx gains an optional fallback prop; with no prop it is unchanged.
- bindings.json REPORT_HOST gains BuildAnimation and ErrorBoundary.
- The content keys (section 5) and the slice.
- The five loading props goldens.
- Not built:
- the web loading mode (task-287);
- sampleScene.ts, the web port (it drifts; said in the Spec 126 note);
- the heart and footer date on the stage;
- Replay, Skip and the calm box;
- the bottom-right mark;
- the report titles (Q4);
- the opened report's pending word (task-491);
- the ten-second search wait (task-481 F16 item, in the Spec 100 note, F13).

## 5. Content keys
These go in scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json. The slice is regenerated. None holds a digit except the ruled word "3D concepts" (RR-0750 verbatim).
- build.max "Max Build:"
- build.achieved "Achieved"
- build.unit "sq ft"
- build.loading "Loading…"
- build.not_evaluated "Not yet evaluated"
- build.wordmark "MaxBLD"
- build.tm "™"
- build.count "{k} of {n} · {title}"
- build.option_done "{label} · {title}"
- build.check_on "{check}… {j} of {n}"
- build.check_done "{check} · {j} of {n}"
- build.zone "{bylaw}: {zone}"
- seven check names: Height, Setbacks, Lot coverage, Building depth, Best build fit, 3D concepts, Blueprints
- four plain labels: Lot area, Committee of Adjustment decisions, Ravine protection area, Heritage
- build.a11y (Q3)

The {k}, {n} and {j} slots are filled in buildFrame (option order and check index, not lot figures).

## 6. Tests first: red, then green
How red is shown (task-492 form):
- Phone tests: `npm --prefix mobile run test:ci -- --coverage=false <file>` on the parent, saved to docs/reports/lanes/<date>/mcapp499/<step>-red.out.
- Root tests: a refused commit with the test file and the task file staged.
- If red cannot be shown for a case, the lane STOPS.

Expected values come from REPORT.md sections 2 and 3, recomputed from the rows in section 3.

D (buildScene.logic.test.ts; re-pins named):
- S2: marks() equals { T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790 }. Red: the old 38,770.
- S3: re-pinned to the new rule. thetaAt reaches each stop: 116, 130, 90, 70, 40, 10, 0, 100 at turnStart(k) + 3050, and it is constant through the 400 ms hold. The turn goes back at least once (2 to 3 falls, 1 to 2 rises). Proof the other way: the landed falling stops fail the "rises once" check. The RR-0667 item 4 pin is retired, with a dated note citing RR-0714 (3).
- S4: in each turn the scale moves one way and rests on restScales[k-1] at turnStart(k) + 3050. Option 6 rises from 4.7 to 6.6, so the "never zooms in" case is replaced by the RR-0728 scales. The other-way case is kept.
- S4b: the plate centre is held. For t from options.start + reframeDur to the fold every 16 ms, camAt(t).ts equals (0, -dz) and fy * 424 equals 0.672 * 424. Red on the landed camAt.
- S6/S7: re-timed to the new landAt: 2120, 2240, 2600, 2460, 2160, 2420, 2220, 2600.
- S9: re-pinned by an explicit list of the file's own literals (p1#8 form). A planted 0.22 or 18.5 goes red.
- S10: equals [116, 130, 90, 70, 40, 10, 0, 100]. Red: the old row.
- S11 (new):
- firstInAt = [240, 600, 400, 500, 560, 520, 0, 240];
- title times turnStart + max(180, firstInAt) = [7240, 11050, 14300, 17850, 21360, 24770, 27880, 31390].
- S12 (new): no two pieces of one option overlap by more than 0.5 m³ at any 16 ms frame of options 2 to 7, which are the G1/G2/G5/G6/D5 glitch fixes. Red on the landed rows.
- S13 (new): the Z1 sort gives a draw order with no cycle at every frame of options 1 to 8 (__CYC 0, the mock's own counter).
- S14 (new): sampleOf(k) > 0 for every k, and every sample has 3 or more digits.

F (buildFrame.logic and buildAnimation.behaviour):
- F1/F15: STORY_MS is 39790, below 60000.
- F3: the swap at firstInAt.
- F4/F6/F8/F14: re-pinned to RR-0714 (6). With no figure, the counter rolls to the sample and then shows the achieved form; it never rests on a number. Proof the other way: a planted rest on the sample goes red.
- F16, hold: frameOf(34280) equals frameOf(35000) and frameOf(35299), and frameOf(35300 + x) equals the scene at 34280 + x.
- F17, section one: the starts are [0, 800.77, 1372.75, 1944.73, 2516.70, 3965.71, 4385.16, 4804.62, 5719.78, 6253.63] and the ticks are [648.24, 1220.22, 1792.20, 2364.18, 2936.15, 4308.90, 4728.35, 5147.80, 6062.97, 6940.00] (±0.01). Section one's end is 7240.
- F18, sections: start(k) is [7240, 11050, 14300, 17850, 21360, 24770, 27880, 31390]; end(k) is the next start, and 35300 for Option 8. The last tick per option is end - 300: [10750, 14000, 17550, 21060, 24470, 27580, 31090, 35000]. The list's last tick is 35000.
- F19, drift: for each option, |list section start - title time| ≤ 200 ms (the model gives 0; the mock measured 0.05-0.06 s from the fade).
- F20, the alert forms:
- early '2,670' gives form number, at rest '2,670' with unit 'sq ft';
- pending gives form none;
- page out at landing gives form late, and it stays late when the page arrives 100 ms later;
- pulses: 3 when labEnd - landAt - 240 ≥ 1200, else 2; opacity never below 0.35.
- F21: the still list has 19 rows (10 + 8 count lines + Option 8's check row), all ticked.
- F22: the four B keys give the plain label, and a missing server line gives no row.
- F23: the block glow opacity is 0 before 450 ms and after 2750 ms. The flip transform runs from scene 34720 to 35360. The stage grows from 35300 to 35900 wall, and the list window is 0 at 35900.
- F11: re-pinned. The model xml carries the two filters and the rim path.
- BA4: re-pinned (the rest unit is the row's own).
- BA6: re-pinned (pending gives "Achieved" in the 22 pt class; the cover cell gives Not yet evaluated).
- BA10: nothing is drawn at the stage's bottom right. The only bottom element is the wordmark, with the bottom-left classes.
- BA11: the cover draws BUILD_LI_MARK, and no BUILD_BPR_MARK path.
- BA12: AppState background at mount means no frame is asked for (p1#1). Red on the landed start().
- BA13: the classes of the three forms equal the measured sizes (24/30/700 number; 15/20/600 small; 24/30/400 late; 22/28/400 none).
- Guards: report-no-maths at zero on BuildAnimation.tsx; F10 by explicit list (p1#8).

S:
- report-checked.logic.test.ts:
- CS1: story.options equals the 16 page texts, o1..o8.
- CS2: story.bylaws equals BUILD_CARD_HEADER, ROLL and SETTLED.
- CS3: `${name} ${rest}` equals ready.text, which is unchanged.
- CS4: story is on the mobile view only; web, admin, pdf and landing carry none; the tree and report-tree.schema.json are unchanged.
- CS5: a story the strict schema refuses gives checked null, named.
- CS6: zone is the lot's string, or null (Q2).
- report-checked-producer: the zone read.
- build-card.logic: the header pinned.
- useParcelLookup SP1: the phone schema keeps story.
- Guards: parcel-lookup-gate.infra (the strict parse), consumer-parcel-lookup.infra :152-153 (count from the descriptor), fix-tune :81 re-pin.

W (task-492 W1-W11 with folds, re-timed to 39,790):
- W1-W11 in reportChecked.behaviour (W1: View report at 39,790 and not before).
- The 3 mount cases.
- gateStability (2 cases plus the isFetching mount case).
- useParcelLookup (the story gate; resume from the kept mark; Reduce Motion skips the gate; the unsettled first read).
- ErrorBoundary.behaviour EB1: the fallback prop draws null and logs; with no prop it is unchanged.
- reportScreens.golden: T1, :132 and :161 pins.
- build-animation-content.logic:
- BC1: no digit but "3D concepts";
- BC2: SCREEN_CONTENT_KEYS and the slice;
- BC3: "Not yet evaluated" exact;
- BC4: BUILD_LI_MARK equals staticIcons house;
- BC5: the ravine and heritage plain labels equal report-presentation page lot.ravine and lot.heritage.
- surface-conformance: MOBILE_HOSTS and REPORT_HOST, C-8m on the host.

Stays green, unedited: reportPage.behaviour, semiQuestionPage.behaviour, report-failure.logic, report-mobile.logic, non-null-assertion-comment.logic, lotForm.test, report-page.logic, web-daylight.logic, handbook-rule-map.logic, nav-by-route.logic, mcfront-proof.infra, report-no-maths.logic.

## 7. Commits in order (size GUESS, non-exempt diff characters)
- O. Orchestrator, on the board:
- the card edit (DESC above, labels kept);
- the MF-114 row.
Then the plan review and the launch gate.
- 0. P (about 9,000), `docs(135_mcfrontend_decisions_register): MF-114 prereg 1, committed alone with the task file (task-499)`.
- Two paths: the card file and prereg-MF-114-1.json.
- Round = the next free (round-244 is the newest taken).
- rules ["FE-05","FE-06","FE-18","FE-31","FE-32","FE-33","FE-35","FE-36","FE-41","FE-54"], all RULED.
- Totals copied from the newest prereg.
- D (about 28,000), `feat(90_mobile_engineering_protocol): ...`: buildAnimation.ts, buildScene.ts, buildScene.logic, buildFrame.logic (the forced re-pins only). Phone only, not frontend. Red first.
- F (about 36,000), `feat(126_maxbld_surface_standard): ...`: buildFrame.ts, BuildAnimation.tsx, reportPage.ts, their tests, the property test, panels/MF-114.json (the first frontend commit), and build-card.ts header plus its test. `McFrontend-Task: MF-114`. Station after.
- HARD STOP (section 8).
- S (about 22,000), `feat(126_maxbld_surface_standard): ...`: core.ts, types.ts, schemas.ts, the contract plus census (`Spec-diff:` or the Spec 126 §11a.7 note staged), what-we-checked.ts, its tests, fix-tune. Station after.
- M (no commit): the device Release measure (section 8).
- W (about 60,000), `feat(100_mobile_parcel_cost_tool): ...`: the hook, binding, host, route, ErrorBoundary, bindings.json, content plus slice, the five props goldens (written by a one-off script saved under the lane folder, proven by T1; F10), the tests, the Spec 100 §4 note, fps.out. Station after.
- N (about 9,000), `docs(135_mcfrontend_decisions_register): ...`: the Spec 135 FE-05 note, the Spec 90 and Spec 99 notes, and the regenerated Spec 136 plus rule map, rule-lists page, 127 pages and system map.
- Review: in parts of at most 80,000 characters at --max 80000, then a separate grounder and TRIAGE.md.
- Close: records only.
- Total GUESS about 164,000. Part 1 = P + D + F (about 73,000); Part 2 = S (about 22,000) plus the start of W; Part 3 = the rest of W and N (about 69,000). That is three parts and needs Q1.

## 8. Size stop and device step
- HARD STOP after F: the lane measures `check-lane-close.mjs --review-diff task-499 | wc -c` and saves it as PART1-SIZE.txt.
- If Q1 is yes: the stop is 240,000 (the measure plus S+W+N, guessed at 91,000).
- If Q1 is no: the stop is 160,000. Over it, the lane STOPS before S and the C|S split goes to the operator. No phase, no third part.
- M, before W: a Release build on a phone, a never-opened detached lot, at least 30 fps, no gap over 100 ms. The numbers go to fps.out.
- The two blur filters and the rim mark are checked by eye (SvgXml filter support is UNVERIFIED).
- If either fails, the lane STOPS and asks. It does not substitute.

## 9. Spec 136 rules, fe.01 to fe.65: how the plan meets each one that binds
- fe.01, fe.02: met. The build phase is open; the stage is a declared binding module, and S, W and N stay declarations (descriptor, content, slice).
- fe.03: met. Goldens are re-captured and the locks proven both ways (section 6).
- fe.04: does not bind. It is a payload budget, and the story member is about 2 KB of server text; the measured size is recorded at S.
- fe.05: met. Server figures are rested on verbatim; the samples are motion only; maths stays in mobile/src/lib; report-no-maths stays at zero.
- fe.06: met. "Not yet evaluated" shows on pending cover cells; B lines only for checks that ran.
- fe.07: met by scope. The story is mobile only (F21, CS4); web parity is task-287.
- fe.08-fe.10: met. The Spec 126, 135 and 136 notes are in N; the generator is run.
- fe.11-fe.14: do not bind. Phase and admin scope; the report converts first; no admin work.
- fe.15: met. mcfront-proof.infra is green at F, S and W.
- fe.16: does not bind. A docs-location rule; no new spec file is made.
- fe.17: does not bind. Option cards are not drawn by this card.
- fe.18: met. Every shown string is content, the server's checked text or the story member.
- fe.19-fe.23: do not bind. No user input, ad, embed or conflict rule.
- fe.24: does not bind. No catalogue row is added.
- fe.25: does not bind. A database golden-lot run; none here.
- fe.26-fe.27: do not bind. Admin error budget; no parcels binding added (the zone is read in the producer and carried through the contract, fe.32).
- fe.28-fe.29: met. The tree is unchanged; report-tree.schema.json is not edited (CS4).
- fe.30: does not bind. No catalogue field.
- fe.31: met. COMPONENTS keys equal the mapping; the host list widened under RR-0708; C-8m green.
- fe.32: met. The story members are on the contract whitelist with the census equal.
- fe.33: met. SR1 and the props goldens per state.
- fe.34: does not bind. The page table is not changed.
- fe.35: met. One root checked object; templates have no digits; B lines only when sent; the zone is server-formatted.
- fe.36: met. View report stays the route push; no local view swap.
- fe.37: does not bind. Static web pages only.
- fe.38-fe.40: do not bind. Legacy, engine inputs, McTest (no case row added).
- fe.41: met. Names come from the page texts (CS1); no copied value.
- fe.42: does not bind. Not the lot-view drawing part.
- fe.43: does not bind. Sheets untouched.
- fe.44: met in part. The cover shows the server's unit text. The motion-only sample factor 10.7639 sits in the data file with a dated note; it is never shown.
- fe.45: met. Animation is one of the five client-side things.
- fe.46: met. No library; react-native-svg 15.16.0 is present.
- fe.47: met. Every tunable is a data row (section 3).
- fe.48: met. The mock is cited, never copied; the bottom-right mark is left out.
- fe.49-fe.52: do not bind. Scope fence, auth, tabs, ids are untouched.
- fe.53: met. The Spec 126 §11b.3 row is read before W (the lane cites it).
- fe.54: met. ErrorBoundary fallback null keeps the lines and end area; the error and Try again stay (W5, W10).
- fe.55: does not bind. No admin page.
- fe.56: met. Every lock is red first (section 6).
- fe.57: met. No press under 44 px; Reduce Motion gives the still cover; one stage label (Q3); the list window is labelled.
- fe.58: met. No server component on mobile.
- fe.59-fe.60: do not bind. Web plans and account pages.
- fe.61: met for the phone by intent. Daylight report-* classes only; the rule's lock is web.
- fe.62: met. No raw svg from props (BA7); the house mark is data pinned to the web icon.
- fe.63-fe.65: do not bind. Heart, footer date, CoA answer.

## 10. Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
- 1: applies, section 6 S (fix-tune :81 count) and section 4 S (the contract why count): both re-pinned in S, with the number confirmed at S.
- 2: applies, Files line in the Description. The slice, props goldens, Spec 136, rule map, rule-lists page, 127 pages and system map are listed with their generators in section 7 W and N.
- 3: applies, section 7. The messages name FE rows only from the prereg rules; other rows are named in words.
- 4: applies, section 0. Cites re-read at 9f6f1ecac; no line cited in surface-conformance (task-390) or report-presentation.json (task-506).
- 5: not applicable, this card adds no page-table key and does not edit report-presentation.json or report-page.json.
- 6: not applicable, no new file is created under a chk3 component glob; BuildAnimation.tsx has its row already.
- 7: applies, section 6. Every turned-red pin is named (S2, S3, S4, S9, S10, F1, F3, F4, F6, F8, F11, F14, F15, BA4, BA6, fix-tune :81, golden :132 and :161, MOBILE_HOSTS, REPORT_HOST).
- 8: applies, section 4 W. plays and story read the fast read (checking.data), never report.data; story is present only from a new server.
- 9: applies, section 7 W. The five props members are written by a one-off script saved under the lane folder, and proven by T1.
- 10: applies, Description Files line. Written once; the plan refers to it.
- 11: not applicable, this card writes no loop round record or other tool-written numbered record.
- 12: applies, section 4. The 360, 390 and 560 measures of the mock; the tablet stage centred at the phone width (task-492 F20 h); the 13 px rows under 380 pt.
- 13: applies, sections 2 and 5. "Loading…" (RR-0732), "Not yet evaluated" (RR-0669 A, RR-0575 item 3), "Achieved" (RR-0726), "Max Build:" (RR-0729), each with its source.
- 14: applies, section 0 and section 4. F13 (the Spec 100 note), F19 (CS5), the piled p1 findings and items 13.1 and 13.2 are each placed.

## 11. UNVERIFIED
- The review sizes in section 7 are guesses. Task-492's guesses ran 10 to 15 percent low.
- SvgXml in react-native-svg 15.16.0 drawing feGaussianBlur filters, and the 30 fps target with filters on.
- adjustsFontSizeToFit giving the mock's no-wrap result at 360, 390 and 560.
- The new whitelist count (95 + 10) and that no other test compares a whole checked view.
- That parcels.zoning_zn_string is filled for detached lots at load time, and its form matches "R (f7.5; d0.6) (x604)".
- That core.ts strayKeys accepts zone once CHECKED_KEYS gains it, with no other reader of the wire refusing it.
- The Z1 sort port (the mock's __sbox and __before) giving 0 cycles on the phone engine (S13 proves it at D).
- The known-traps line hash (computed by a shell squash, not by the tool).
- The sample sizes (3 or more digits) being "realistic" in the operator's sense of RR-0728 (4); the mock's samples were shown and approved.

## 12. Open questions for the operator (yes/no; only where no ruling or rule settles it)
- Q1 (blocks the launch, because it sets the stop): may task-499 run to three review parts, its one size ruling? Recommendation: yes. Precedents RR-0762 D1 (task-506, three parts) and RR-0748 (task-495, three parts); Spec 137 §7.1, "a size ruling is made once per card". A no cuts S, W and N to a fourth card, and the phone would still not play.
- Q2 (blocks commit S and the zone part of the list): show the lot's own stored zone after "Zoning By-law 569-2013:" (one added read of parcels.zoning_zn_string in the checks producer), and the by-law name alone when none is stored? Recommendation: yes. RR-0668 (the phone shows real numbers), fe.35 (server-formatted values), REPORT.md Q7 (the zone line is the mock's sample).
- Q3 (blocks commit W): the stage's screen-reader label reads "Building your report"? Recommendation: yes. Task-492 plan 13.1; fe.48 (the mock's label says "It is not this lot", which is wrong for the phone).
- Q4 (can wait; S reads the report's names either way): the animation plays the report's own option names (RR-0704 item 1), and the RR-0732 titles ("Garden Suite + Detached House", "Laneway Suite + Detached House") become a line on the report card? Recommendation: yes. RR-0704 item 1 (one source); RR-0694 (a gap is a line on an existing card); REPORT.md Q9.
- Q5 (can wait; built as recommended): section one plays the report's check lines in the report's own order, not the demo's? Recommendation: yes. Their text and order come from the report (fe.35 producer); the demo order is illustrative.
- Q6 (can wait; built as recommended and changeable as data): accept the one-second hold of the last frame (34.28 to 35.30 s), with View report at 39.79 s? Recommendation: yes. RR-0757 approved Mock 10 as shown; MD:785 "may change later".
- Q7 (can wait; built as recommended): Reduce Motion shows the still cover with the whole ticked list (19 rows) under View report? Recommendation: yes. DEMO:238; RR-0668 Q7.
- Q8 (can wait; already built in task-492): confirm that SvgXml is covered by RR-0708 "yes to all"? Recommendation: yes. The planner recommendation put in the same reply (MD:3650-3652).

STATUS: ready
<!-- SECTION:PLAN:END -->
