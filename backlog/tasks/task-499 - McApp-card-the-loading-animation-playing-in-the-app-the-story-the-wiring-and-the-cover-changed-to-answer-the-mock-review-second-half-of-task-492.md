---
id: TASK-499
title: >-
  McApp card: the loading animation playing in the app, the story, the wiring
  and the cover, changed to answer the mock review (second half of task-492)
status: LATER
assignee: []
created_date: '2026-12-03T16:13:00Z'
updated_date: '2026-12-04T18:28:00Z'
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
What it brings: the phone's loading animation plays in the app for a detached lot opened for the first time. It is built to the approved Mock 10 (RR-0757, "Mock Approved"), on the frame library and stage component that task-492 landed (commits 8785ec645 C1 and 7457f9328 C2). It adds:
- the data and engine changes of the mock's table;
- the number states, the check list and the hold;
- the server's story member;
- the wiring into the report screen;
- the cover.
This is the second half of task-492 (its parts S, D, W and N), cut at that card's size stop (RR-0716).

type: build

What a person sees, in outline. Times are wall clock from the pick and come from the mock's measured numbers. Points marked SW are switch points the operator still decides (plan section 12); the recommended arm is described.
- 0 to 4.3 s: the city approach. The camera comes down from the city to the street to a typical lot. An amber outline glows round the block (0.45 to 2.75 s) and the lot tint comes in (1.9 s).
- 3.9 to 5.05 s: the city sinks and fades. The lot lifts onto its plinth on the turntable, with a soft, light shadow.
- 4.9 to 6.98 s: the by-law card ("Zoning By-law 569-2013 · Toronto") comes in, rolls 14 rules, ticks 4 and leaves.
- 0 to 6.94 s, below the drawing: section one of the check list. The report's own check lines load and tick. The lot area, Committee of Adjustment, ravine and heritage lines show as a plain tick and their label, with no figure, and only when the report sent that line (SW-TICK).
- 7.24 s: Option 1's name comes in with its first new block.
- Each option: one smooth move of 3.05 s, turn and zoom together, to the operator's angle and scale, then a 0.4 s hold. The plate's centre stays still on the screen.
- Angles: 116, 130, 90, 70, 40, 10, 0, 100.
- Scales: 6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7.
- The blocks build piece by piece. The "Max Build:" counter rises, slows at the end (SW-ROLLBACK) and lands with the last block. A tick and "Achieved" pop and pulse two or three times:
- with this lot's number: the number at 24 pt, then a small "Achieved";
- number not yet in: "Achieved" at 24 pt in the number's place;
- no number for this option: "Achieved" at 22 pt.
- Options start at 7.24, 11.05, 14.30, 17.85, 21.36, 24.77, 27.88 and 31.39 s. The list follows each one: "k of 8 · name", with one check row under it that ticks the zone by-law, then Height, Setbacks, Lot coverage, Building depth, Best build fit, 3D concepts and Blueprints ("n of 7").
- 34.28 s: the build's last frame holds still while the list finishes. The last tick is at 35.00 s.
- 35.30 to 35.90 s: the list window closes and the stage grows over it.
- From 35.62 s, the fold:
- the white card rises at about 35.68 s;
- the live model shrinks into its cell and the seven others are dealt.
- The cover shows:
- MaxBLD;
- the Lot Intelligence icon and "The Building Possibilities Report™" (SW-ICON);
- the address;
- eight cells, each with this lot's value, "Loading…" while the report is out, or "Not yet evaluated".
- 36.87 s: the ready line (the report name, branded, then the rest of the sentence).
- 39.79 s: View report, or later if the report arrives later.
- Only the MAXBLD mark sits at the bottom left of the stage. The bottom right stays blank.
- If the lookup fails, gives up or finds no report: the drawing goes away, and the screen shows the failure and the check lines as it does today.
- Reduce Motion: the still cover and the ticked list (up to 19 rows). View report shows when the report is in and the landed minimum has passed (SW-MOTION).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0757 (:3939): "Mock 10 (1) B:these four lines as plain check marks (2) Remove the icon + Lot Intelligence - we don't want either - just leave blank. Mock Approved"
- RR-0756 (:3929): "Mock 9 - (1) P3: count line, one check row under it (2) Section One ends when Option 1 show (7.24s) (3) No number: Achieved 22pt (4) My only concerns - will the Lot area in the checks - be available so this is accuracte in the animation, as well as teh COa decisions and the ravine lot and heritage checks. We could just have checkmarks for these - we need to validate this (5) The report icon and the branding - can we add this like the logo which sits in the bottom let hand side of the window - can we add the icon + branding report branding to the bottom right - show be small and top aligned with the MAXBLD logo on the left that's it - looking great!" (Item 5 is reversed by RR-0757 (2).)
- RR-0750 (:3893): "Mock 8 (1) N3 Achieved at the number's zie, regular weight -approved for Number early, but for No Number just reduce the font size slighly but not small (2) List ends at 35s (3) New plan - Original List runs 10 seconds - For each Option the list - the checklist is working on that option - like our animation in the window before option 1 - state the zone bylaw and the check marks Height, setbacks, lot coverage, building depth, best build fit, 3D concepts, blueprints. It needs to show this is the option it is working one. The timing has to be right. Let's do three options. The first section is the orginal and then we follow the build in the animation." ("10 seconds" is changed by RR-0756 (2).)
- RR-0747 (:3875): "MOCK 7 (1) I like C2: two lines, Achieved Small - the only change here is that with no number the Achieved should remain small or without the bold the issue - add a few possibilities here (2) L1:Icon in the first line (3) The bottom bubble check list (a) refers to only 5 house types - need to update this to 8 (b) Teh list finishes in 10 seconds - can we slow it down alittle bit (c) can we add to the checks - we want this to run for 39 seconds - can we add the zone, run through some relevant by-laws for the build, 3D Concepts for each build types, Blue prints for each build types, different maps, lot type, neighborhood check, abutting major street map, ravine map, heritage map, mass map, weve go the lot area - also add some other lot figures, build side views, building top views etc. Come up with three new checklists. Looks great!"
- RR-0739 (:3830): "Mock review (1) the logo on the report is way too large and takes up more than half the report - it needs to be hald the size and the smae size as the title (2) Empasis C\" Headline number works great - the issue is that achieve drops down a line below it - which doesn tlook good and then when achieve replaces the headline number it is smaller - it needs to be the same size. Provide three options to make this work. Also provide three optins for the logo. We want Option 3: four storey bloacks 6.7 m (3) teh bloacks transitios in the garden suiote and laneway suite need to be improved glitchy. Looking good !"
- RR-0732 (:3792): "yes yes (RR-0693). 4. Titles shoudl eb Garden Suite + Detached House and Laneway Suite + Detached House. 3. Hold for .4 seconds 2. No fade 1. Accept Other Notes - The Building Possibilites Report now has spacing between the line s- it should not and the icon is too small - it should span the title not just the middle line Possibilities. Loading works best. O4 - there is a glitch with the building blocks (2) The Max BUILD: 234 sq ft Achieved line needs to be more promient - can you create three options for emphasis. Almost there"
- RR-0730 (:3762): "Move over the built - just a brief hold. yes to all. If I push now - are we going to make a folding error like last time"
- RR-0729 (:3756): "1. yes 2. please explain 3. I selected the Plate Held: from the options selector and teh Option 8 at 100 degrees option and Move over the whole option (no hold) - what is the different between the Move over the build and move over the whole option (no hold) ? Max Build with a capital B is fine"
- RR-0728 (:3751): "Nice progress! (1) Commitee of Adjustment decisions nearby (2) Alert: label style (3) Option 8 at 100 (4) Rating scale O1 6.5, O2 9, O3 7, O4 5.5, O5 4.7, O6 6.6, O7 8, O8 6.7. (4) Counter: counter Numbers need to be realistic ie larger espcially for those without a report (b) slower near the end (c) Lands with the last block. Small Issues with the Rendering per option: O1 building block (2 and 3 ) hidden behond right house (user) O2 blocks 3 &4 hidden behond right house (user) O3 - lower block hits left house and a rendering issue - not smooth some inner blacks have an issue (b) four unit houselpex but shows six blocks the same as the six plex - should be slightly smaller as well be still larger than neighboring houses. O5 - Title - This is actually a Garden Suite + House (b) The house needs to be slightly larger than the neighbors (c) all houses should be aligned - check this - (d) the house itslef needs to be oranage (part of the build) (e) hieght of the garden suite needs to be lower than the main house O6 - exact same issues as O5 except title is laneway suite + house 07- as the blocks come out of the house for the renovation there is a small glitch 08 - fine. the icon on the final screen needs to be updated to the lot intelligence icon - and the title - should match the title blaock for height - aligned. It also doesn't include numbers - it just says finding the max build - if the report still hasnt arrived - they should say "calculating" or something. Move over the whole option (no hold) approved" ("no hold" is replaced by RR-0730; the O3 scale by RR-0739.)
- RR-0726 (:3741): "Mock 3 Review: Teh ideal turntable angles for the animation are - OPT 1 - 116, OPT 2 - 130, OPT 3- 90, OPT 4 - 70, OPT 5 - 40, OPT 6 - 10, OPT 7 - 0, OPT 8 -100. Scale - between 5.5 and 7 depending on the option. Teh big issues is the rotating plate should stay centered on teh vertical axis - it looks strange if the plate moves from the user viewpoint. Does this make sense? Also the transitions need to be smooth. Zoom should be slow and work with the option. Other points: teh checklist now says 212 nearby decisions. We need to reference these as COA of Committee of adjustments decisions. For the Max Build counter - the counter speed - its too fast and it should slow down as it gets closer to the actual number or Achieved number. Teh achieved checkmark looks the best. We need to integrate the" Max Build:" - should be the same colour and size of the achieved. Also if should say "Acheived" with capital and lower case - teh Max Build and Achieved should flash together - so should the number sq ft. when and if it arrives. They function like an alert - not just the achieved but together.. net net the plate should not appear to move for the user but the zoom , scale and rotation can take place smoothly..." (The scale range is changed by RR-0728 (4).)
- RR-0720 (:3711): "Mock 2: (1) Rotation - this looks terrible it is swaying back and forth it looks imprecise. Teh movement needs to be intentional and the rotation needs to be paired with a zoom change (2) Secondary suite option looks good (3) Did we figure out the 0 for commitee of adjustments in the check - this should be linked to the nieghborhood - the number. (4) The late and no Number - the existing test Max Build: Need to stay - the same as Number Early - Max Build: ACHEIVED (Blinkng) - for the number early - we should also add this ACHIEVED (Blinking) beside the actually sq footage number ie Max Build: 12234 sq footage ACHIEVED (Blinking) There could be a better word - we want to convey that we figured out the max build - achieved Optimization Completed - perhaps with a check mark. Overall: Positive direction we just need to make it more exciting - while engaging the user in the options."
- RR-0714 (:3680): "The animation (1) Overall Impression : Boring - lost its dynamic feel (2) Up to 10 seconds - its looks great - but then very slow and boring - doesn't look like the options are being built. (3) Rotation - we need more rotation of the plate both forward and backwards to make it more dynamic but it needs to be smooth. (4) The first option starts with white blaocks but then builds from scratch block by block (that is exciting) however, when we move to option 2 hich only replaces the roof only the roof - it needs to be showing more of this build bloacks (b) there is a glitch in Option 4 build in the center of the build (5) We also have pauses - with nothing happening on each opotion for a number of seconds (this is with the Number early) - this could be substitued for more dynamic movement (6) Number late and No number options looks terrible - I think we need to rool the number up and then if we dont have the final number we a check mark - Max BUILD Determined - it should look like a success and be dynamic (7) Why does the line check says 0 commitee of adjustemtns applications nearby? (8) Also if you look at the original - the shadow under the plate is too intense in this version - needs to be diluted significantly - you can hardly see it. Ensure the shading is appropriate. Review complete" (Point 3 replaces RR-0667 item 4. Point 6 replaces RR-0669's hand-off with the tick and "Achieved", the word of RR-0726.)
- RR-0716 (:3690): "yes to all" (item 2 as put: "Split task-492 at its size stop?").

Still in force:
- RR-0704 (:3631) "1 y 2. y 3. y 4,. y 5. y 6. y": item 1, names from the report; item 2, the counter reads the real number only to roll and rests on the report's text.
- RR-0668 (:3423) Q7: the still cover; the phone shows real numbers.
- RR-0575 item 3 (:2971); RR-0578 (:2987); RR-0579 (:2992); RR-0580 (:2997).
- RR-0708 (:3649): SvgXml, on the orchestrator's reading.
- RR-0533 (:2752); RR-0545 (:2819).
- RR-0601 to RR-0603 (:3094, :3098, :3102): the samples drive the rolling motion only and never rest.
- RR-0176: Reduce Motion keeps the landed minimum.

Gate: met. Mock 10 is approved with RR-0757's changes (~/Buildo-scratch/lanes-20261204/mock-animation-v10/REPORT.md and loading-animation-mock-v10.html; a reference, never copied, fe.48).

Not in scope:
- the report page and its option titles (SW-NAMES);
- the opened report's pending word;
- the web landing animation and the web loading mode (task-287);
- the compute worker (task-505, held, RR-0761);
- any database job or migration;
- any visual idea beyond Mock 10;
- the bottom-right report mark (removed, RR-0757 (2)).

Depends on: task-492 (BUILT, folded).

Lane: the phone lane, label LANE-PHONE, McFrontend queue, row MF-114 (claimed, ~/Buildo-scratch/ids/MF-114/owner). Lane mcapp499.

Size: about 180,000 review characters in three parts (plan section 7). The one size ruling is asked (SW-SIZE).

Files: backlog/tasks/task-499 - McApp-card-the-loading-animation-playing-in-the-app-the-story-the-wiring-and-the-cover-changed-to-answer-the-mock-review-second-half-of-task-492.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-114-1.json, docs/reports/panels/MF-114.json, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, src/tests/property/buildFrame.property.test.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, mobile/src/lib/schemas.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/census/contracts.json, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, src/lib/parcels/what-we-checked.ts, src/tests/report-checked-producer.logic.test.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, src/tests/surfaces/report-checked.logic.test.ts, src/tests/fix-tune.logic.test.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/components/ErrorBoundary.tsx, mobile/__tests__/errorBoundary.behaviour.test.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/surfaces/_schema/bindings.json, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useParcelLookup.test.ts, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md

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
Plan id: PLAN-499-v2 for task-499 (MF-114), lane mcapp499. It folds plan review round 1 (grounder Board-Rule-K7, docs/reports/reviews/task-499/GROUNDER-PLAN.md: 65 CONFIRMED, 70 REJECTED, 14 CONFLICT). The planner is read-only. I wrote no file and ran no test, hook, generator, checkout, node, Python or database command. I used Read, grep, sed, wc, shasum and git reads.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
(UNVERIFIED: computed by a whitespace squash in the shell. The orchestrator replaces it with the line backlog-brief.mjs --planner prints if they differ.)

## 0. Read head
- Board wf2/board 1e9d41ed7. git diff 9f6f1ecac..1e9d41ed7 shows no change under mobile, src, scripts, .husky or docs/specs, so every cite of v1 holds. The grounder read at 14404c748.
- The data and engine files are byte-equal to what Mock 10 was built on (buildAnimation.ts e59117340930, buildScene.ts b6b7c47d70ea, build-card.ts eb335640d428, report-presentation.json f2fc1da60f0a).
- Landed by task-492:
- buildFrame.ts (elapsedAt :30, counterAt :54, coverCellsOf :68, frameOf :147);
- BuildAnimation.tsx (COMPONENTS :28, frame loop :81-102, arrivedRef :73-77);
- BUILD_STAGE (buildAnimation.ts:190-196) and BUILD_STAGE_LAYOUT (reportPage.ts:211-243);
- tests S1-S10, F1-F15, BA1-BA9 (with BA1b and BA2b), the property test.
- Carried from task-492:
- its S, D, W and N parts and folds (the card notes, :750);
- the seven piled review findings (TRIAGE.md:4-10);
- step M;
- plan section 13 items 1 and 2.
- Running or open cards that share paths. This plan cites no line in their files (trap 4); whichever card folds second merges the board, regenerates and re-pins.
- task-390 (RUNNING): src/tests/surfaces/surface-conformance.logic.test.ts.
- task-506 (RUNNING, LANE-REPORT): report-presentation.json, report-page.json, report-v2-seed/page-text.json, the directory src/tests/fixtures/report-page/ (holds the five props goldens this card rewrites), src/tests/fixtures/surfaces/report/ and 00_system_map.md. The mobile slice is generated from report-presentation.json, so it is regenerated after every board merge. task-499 leaves every FP_FILES input untouched (report-checks.mjs:22-28: report-presentation.json, report-tree.schema.json, report-v2.decl.json, ad-contract.json, binding-sources.json).
- CS1 and BC5 are a cross-pin with task-506: they pin to page texts in its files, and the lane re-runs both after each board merge.
- task-317 (LATER, dead): names ReportBinding.tsx, useParcelLookup.ts, ReportPageHost.tsx and the content file.
- Record fix outside this plan: DoD #2 cites 08_agents.md:462 for "Every lock is proven in BOTH directions". That sentence is at :500, and the real-hooks line is at :528. Through the CLI, the orchestrator corrects DoD #2 and #3.

## 1. Rules quoted first
- Spec 126 §0b item 4 (126:75): "Existing components only. ... a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built." No component kind and no library is added. ErrorBoundary joining the report host list is SW-HOST.
- Spec 126 §0b item 5 (126:76): the UI does no maths. All arithmetic stays in mobile/src/lib.
- Spec 126 §0b item 8 (126:79), fe.48: the mock is a reference and is never copied.
- fe.35 (136:136): each line is a content template with no digits, filled with a server value; never "checked" when there is no result.
- fe.05 (136:46): "every number from McBylaws; no maths in the UI".
- fe.44 (136:163): "the conversion factor is content/settings, never code".
- Spec 137 §7.1 (137:209): parts of about 80,000, two at most; one size ruling per card.
- Spec 08 :500 ("Every lock is proven in BOTH directions") and :528.
- Spec 99:101: Layer 5 never gates. The hook's wall clock gates; the frame clock does not.
- Spec 98:128: the fresh-build proof.
- Spec 90:32: "Rendering the UI at 60fps" (SW-FPS).
- Principles:
- accurate: lot figures are server text only, and a line shows only when the server sent it;
- standardized: one engine, one data file, names from the report;
- observable: frame errors are logged;
- scalable: no route, no database job, no library;
- understandable: every tunable is a named data row.

## 2. What the approved mock settles (not asked)
- Form B: a tick and the label, no figure, for the area, ravine, heritage and decisions lines. The labels are Lot area, Committee of Adjustment decisions, Ravine protection area and Heritage (REPORT.md F7).
- Nothing at the bottom right (RR-0757 (2)). The MAXBLD mark sits at the bottom left: 16 pt in, 14 pt up, 13 px, weight 800, opacity 0.88 (DEMO:125). BLD takes the report-amber key, not a raw hex, so the Daylight contrast lock covers it. The landed top-left wordmark (reportPage.ts:214) is moved.
- The by-law card header "Zoning By-law 569-2013 · Toronto" comes from data (build-card.ts), so content keeps no digit.
- Task-492's three simplifications are reversed by the approved design (RR-0757, RR-0533): block glow, the flip into the cover cell, and stage growth.
- Waiting word "Loading…" (RR-0732). Label "Max Build:" in the animation only (RR-0729).
- Dated line for the headline forms: Mock 10 row A2, approved, gives N3 to number late and C2 to number early; the no-number form is 22/28. This supersedes the reading of RR-0750 (1) that tied N3 to number early.
- No fade between options (RR-0732 "No fade"): the label swap keeps its landed text motion, and the model never fades between options (S15).

## 3. The data changes (REPORT.md section 4 table)
Final values are written into the rows. "x2" means each in.d is doubled; an out.d never is. Options 1 to 8 are the indices 1 to 8 of BUILD_SEQUENCES.

| # | Landed file:line | Old | New |
|---|---|---|---|
| P1 | buildAnimation.ts:130-166 every in.d; :37 retimeDrop | as landed; d 120, step 190 | every in.d x2 (below); retimeDrop d 240, step 380, u 520 |
| P2 | :134-136 Option 2 | f4 grow, roofF2 only | f1 kept; f2 drop 6 d 600 u 520; f3 drop 6 d 960 u 520; f4 grow [..,8.4,8.5] d 1360 u 600; roofF2 drop 5 d 1800 u 440; out roofP lift 6 d 0 u 340, f3 lift 7 d 60 u 340, f2 lift 7 d 120 u 340 |
| P3 | :58-59 | swing | withdrawn |
| P4 | buildScene.ts:403, :434 | no blur | filter softer (stdDeviation 2.2) on the disc shadow; soft (0.45) on the piece shadows, not on iso thumbs (DEMO:279-280); defs in the model svg root |
| P5 | buildScene.ts:414 | tint 0.24 | tint x fill; fill from 1 to 0.22 by eInOut over 900 ms from options.start - 200 (DEMO:831) |
| P6 | buildScene.ts:405 | no rim | arc at 18.5 m round the turntable centre through -30, -24, -18 degrees, stroke #b9ae9b, 1.6, round caps; source build-v10.mjs:52 and REPORT.md section 4 row P6 |
| C1 | buildAnimation.ts:59 | [118,108,100,92,80,68,56,44] | [116,130,90,70,40,10,0,100] |
| C4 | buildScene.ts:352-376 camAt | lot frame centre | from the options blend, the target is the plate centre (0, -dz) |
| C5 | :69 opts.s; :343-346 fitScale | cap 7.5 | rest scales [6.5,9,6.7,5.5,4.7,6.6,8,6.7]; Option 1 starts from lot.s 4.6 |
| C6 | :72 fy | 0.5/0.3/0.54 | plate held at 0.672 of a 424 pt stage |
| C7 | :23; buildScene.ts:309-321 thetaAt | turn plus drift | one move per option, angle and log-scale by smootherstep over 3,050 ms, then a 400 ms hold; no drift |
| L1 | :191 swapAt | 180 | max(180, the first new block's d): 240, 600, 400, 500, 560, 520, 180, 240 |
| R1 | buildScene.ts:384-393 rollerAt | free rise and eInOut | from swapAt + 120 to landAt(k), quartic ease-out to the target, never above it (SW-ROLLBACK) |
| R2 | none | | no figure: the target is the sample from the blocks (section 6 S14); motion only |
| A1/A2 | none | | C2 / N3 24/30/400 / none 22/28/400 |
| T1 | summary.max | Max build: | phone content key, animation only |
| K2 | mock CSS | 14 px rows | 13 px under 380 pt |
| Z1 | buildScene.ts:431-433 | footprint/centre sort | separating-plane order with a topological pass (mock V5_SORT; eps 0.05 as data) |
| D1 | :115 EXIST; :121 n2 | front walls at 7.0 | e1 [0.9,6.7,6,17,0,3], e2 [..,3,6], eroof [..,6,8.4]; n2 [8.5,14.3,6,19,0,6.8], n2r [..,6.8,9.0] |
| D2+G3 | :138-142 Option 3 | six boxes | f1 [0.9,6.7,6,14.6,0,3.1] from f1 d 400 u 640; f2 [..,3.1,6.2] from f2 d 400 u 640; b1 [0.9,6.7,15,24,0,3.1] grow [0.9,6.7,14.6,14.65,0,3.1] d 1280 u 620; b2 [..,3.1,6.2] grow d 1280 u 620; roofF [0.7,6.9,5.8,24.2,6.2,6.7] drop 5 d 2160 u 440; out roofF2 lift 6 d 0, f4 d 40, f3 d 80 (u 340) |
| G1 | :144-147 Option 4 | b2 into d 40 | f2 from f1 d 500 u 600; f3 from f2 d 500 u 600; su slide [0,-14] d 1100 u 640; roofP drop 5 d 2000 u 460; out roofF lift 6 d 0 u 340, b1 into [0.9,6.7,14.6,14.65,0,3.1] d 0 u 460, b2 into [..,3.1,6.2] d 0 u 460 |
| D3+G2+G5 | :149-153 Option 5 | existing house | h1 [0.9,6.7,6,20,0,3.5] from su d 560 u 620; h2 [..,3.5,7.0] from f2 d 560; hroof y [..,7.0,9.4] from roofP d 560; g1 [1.2,6.4,26,32.5,0,2.7] grow [..,0,0.05] d 800 u 560; g2 [..,2.7,4.9] grow [..,2.7,2.75] d 1360 u 400; groof x [..,4.9,6.1] grow [..,4.9,4.95] d 1760 u 400; out f3 into [0.9,6.7,6,20,7.0,7.0] d 560 u 620 |
| D4+G6 | :155-157 Option 6 | EXIST + suite | h1, h2, hroof kept; l1 [0.9,6.7,27.6,36.4,0,3] from g1 d 520 u 760; l2 [..,3,5.9] from g2 d 520 u 760; lroof [0.8,6.8,27.5,36.5,5.9,6.3] grow [..,5.9,5.95] d 2000 u 420; out groof lift 5 d 0 u 340 |
| D5 | :159-161 Option 7 | grows inside wall | e1 from h1, e2 from h2, eroof from hroof (d 0 u 600); a1 [1.2,6.4,17,23,0,3] grow [..,17,17.05,0,3] d 600 u 700; a2 [..,3,5.7] d 840 u 700; aroof [1.1,6.5,17,23.1,5.7,6.1] drop 4 d 1800 u 420 |
| P1 | :130-132 Option 1 | 120/420/610/820 | 240/840/1220/1640 |
| P1 | :163-167 Option 8 | 160..1080 | f1 320, f2 440, f3 560, b1 1280, b2 1420, b3 1560, roofF 2160 (f1-f3 re-timed as drops at 240/620/1000) |
| T2/T3 | option titles | | SW-NAMES |
| W1 | none | | Loading… in a cover cell while the page is out |
| I1/I2 | :171 BUILD_BPR_MARK | report mark | SW-ICON: BUILD_LI_MARK inline 1em, gap .3em, the title one block |
| F2-F7 | :19 facts | | section one plus P3 sections (section 4) |
| F3 | BUILD_TIMING | | list end 35,000, beat 300; hold 34,280-35,300 (derived); story 39,790 |
| B1 | | | removed |

New data rows in buildAnimation.ts (the engine types none; S9/F10):
- BUILD_CAMERA: stops, restScales, pinY 0.672, stageH 424, holdMs 400.
- BUILD_TIMING: list { end 35000, beat 300 }; lotTint gains fadeTo 0.22, fadeLead 200, fadeDur 900.
- BUILD_STAGE:
- alert { period 400, low 0.35, roomPulses 3 } (the pop is bylaw.checkDur);
- roll { lead 120 };
- rim; blur { soft 0.45, softer 2.2 }; sort { eps 0.05 };
- listWin rows 6, rowH 28 (mock ROW_H, DEMO:791), height 186, with the clip at 168 and the sub indent at 26;
- stageGrow { dur 600 }.
- BUILD_ROLLER: sampleStoreyM 3.0 and sampleSqftPerM2 10.7639. The latter is recorded as a dated FE-44 deviation in Spec 135 (commit N):
- it is motion only and is never shown (RR-0601 to RR-0603);
- BC6 pins it equal to the setting parcels_sqm_to_sqft (scripts/seeds/logic_variables.json:8182-8186, bounds pinned to 10.7639).
- Why not read the setting directly: the phone slice's config read is per key in the surface schema (continue_wait_ms), and widening that schema is outside the card.
- BUILD_LI_MARK (SW-ICON).
- In build-card.ts: BUILD_CARD_HEADER { name, place }.

## 4. The wiring
D (engine; marks and the counter stay as landed):
- buildScene.ts:
- thetaAt and camAt (C4-C7);
- the sort (Z1);
- P4-P6;
- sampleOf(k);
- firstInAt(k) and an ISO_VB export.
- D leaves marks() and rollerAt as landed. F changes marks, rollerAt and buildFrame together with their re-pins, so no commit leaves a counter test red.

F (frame and stage):
- marks() becomes { T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790 }:
- HOLD_AT = T_FOLD - fold.clear;
- HOLD_MS = list.end + list.beat - HOLD_AT;
- STORY_MS = T_READY + readyMove + hold + HOLD_MS.
sceneAt(wall) is the identity below HOLD_AT, HOLD_AT during the hold, and wall - HOLD_MS after it.
- rollerAt follows R1.
- buildFrame:
- frameOf reads sceneAt;
- the swap uses firstInAt;
- alertOf(t, k, row, arrivedAt) returns rolling, or achieved in form number, late or none. The form is fixed at the landing and never changes later in the turn.
- arrivedAt is wall time and is compared only against landings (all at or before 33,750 ms, so the hold never touches it).
- listAt(t, lines, options) gives the section rows:
- Section one uses the server's lines in the server's order (Q5).
- Form B keys take the plain label.
- A short list of n lines uses the first n of the ten slots, with f = 6,940 divided by the end of slot n. So section one still ends at 6,940 ms and the still list holds up to 19 rows.
- A line the server did not send has no row (SW-TICK).
- Also added: blockGlowOf, flipOf, stageGrowOf.
- Removed: STORY_OPTIONS, bar, StageFrame.t, thumbXmlOf.
- THUMB_ASPECT comes from ISO_VB. The rest form carries its own unit.
- BuildAnimation.tsx draws through its COMPONENTS table only:
- the alert unit, the block glow, the flip and stage growth;
- the bottom-left mark and the cover;
- the list window, drawn outside the screen-reader-hidden drawing layer as plain Text rows under the label checks.label (SW-READER).
- Under Reduce Motion, the list is a stillList, its own named container in BUILD_STAGE_LAYOUT. It has auto height inside the screen's scroll view: 19 rows at 28 pt need 532 pt, which is more than the 424 pt stage, so it is not clipped to the stage. Its rows sit in order above View report.
- start() reads AppState.currentState before it asks for a frame.
- The stage is keyed by parcelId plus the attempt mark, so arrivedRef and rowsRef reset per lot and per attempt.
- reportPage.ts classes:
- alert: 15/20/600, 24/30/700, small 15/20/600, N3 24/30/400, none 22/28/400, tick 18 / 20;
- list rows (13 px under 380 pt), the indented row, stillList, the bottom-left mark (report-amber), the cover L1;
- no shadow-report-card and no second amber key, so report-colours stays green.
- Line 2 is one Text with numberOfLines 1 and adjustsFontSizeToFit, minimumFontScale 12/15.

S (server story member):
- core.ts viewOf adds story, on the mobile target only:
- options: the 16 page texts;
- bylaws: { header, roll, settled };
- ready: { name, rest };
- zone (SW-NAMES leaves options as the report's own).
- types.ts gains a strict story.
- mobile/src/lib/schemas.ts:435 makes story optional with a catch to undefined, so a bad story drops only the animation and the lookup still parses.
- The contract whitelist gains ten names appended after href: story, options, title, bylaws, header, roll, settled, name, rest, zone. The why count and fix-tune :81 go from 95 to 105. slice(77,81) is unchanged, and slice(-3) is re-pinned to name, rest, zone (fix-tune :84). census/contracts.json is copied equal.
- what-we-checked.ts:
- LOT_SQL (:79-91) reads p.zoning_zn_string;
- zoning_zn_string is nullable and optional on LotRow, so cast test rows still compile;
- a trimmed empty zone string is read as null;
- the wire carries zone (core.ts CHECKED_KEYS :113 gains it; the tree does not).
- The ledger regenerated by src-sql-ledger.mjs --write (scripts/steps/_schema/src-sql-ledger.json, the what-we-checked.ts entry, :2811).
- The consumer registry row for parcels.zoning_zn_string with consumer what-we-checked.ts and source src_sql, written by consumer-registry.mjs --write, checked by its --check (also run by step-validate --staged --fast at pre-commit).

W (wiring):
- useParcelLookup.ts useReportScreen (:177-243):
- plays = checked !== null && checked.story !== undefined && playsStory(checking.data?.lotForm, remembered);
- story = plays && the Reduce Motion read has settled && !reduceMotion, latched at the settled read (SW-MOTION). useReduceMotion returns { on, read }; this is a change on the change list.
- storyDone = !story || linesFull || an ending || stageFailed || now - mark >= marks().STORY_MS;
- ready needs storyDone;
- running also requires storyDone, so the one setNow interval keeps ticking after an early page, and View report shows at 39.79 s (regression#1);
- REPORT_GIVE_UP_MS stays 60,000.
- At an ending (gaveUp, an error this try, or a miss), the stage unmounts on gaveUp, an error and a miss. checkedProps then draws the full lines as today (C4, C5, C6b), and after Try again linesFull draws them all (C7).
- A failed stage sets storyDone: the ErrorBoundary catch or the stage's failed flag calls onFailed. checkedProps then draws the lines, so a failed drawing never leaves a blank area or holds View report.
- ReportBinding.tsx:
- reportScreenState gains optional storyDone (absent reads as done);
- checkedProps(checked, lineElapsedMs, screen, stage = false): with stage true it draws only the end area, and the ready line as name plus rest; with stage false it is unchanged, so the five props goldens keep their props member;
- SCREEN_CONTENT_KEYS (:575) gains every new key (reportPage.behaviour :166-169 stays green by that);
- the stale comment at :485-486 is corrected.
- ReportPageHost.tsx (:31, :83): COMPONENTS gains BuildAnimation and ErrorBoundary (SW-HOST). When plays and no ending, it draws <ErrorBoundary fallback={null} key={parcelId plus mark}> around the stage above the tree.
- [parcelId].tsx passes remembered, lotForm, the story signals and storyDone.
- The useSettledRedirect line and its target-string deps stay verbatim, and remembered stays out of them.
- The needsSemiQuestion(data call stays verbatim (search-routing.logic :149, semiQuestionPage.behaviour).
- ErrorBoundary.tsx gains an optional fallback prop and an onFailed prop. With neither it is unchanged, and it carries no legacy dark token.
- bindings.json REPORT_HOST gains BuildAnimation and ErrorBoundary.
- W edits lines above useParcelEntitlement (:321), so it re-pins the entitlement call-site cite in the same commit: contract_parcels_entitlement.descriptor.json :364, :368, :404 and their census twins in census/contracts.json go to the new line. search-reports-left.logic :137 and fix-tune D15 read that line. Re-pinning is smaller than holding the hook's net line count.
- New code in D, F, S and W uses no non-null assertion, or documents each one; only task-441 edits that list.
- In N, the Spec 99 dated note:
- names the pattern story and storyDone follow: a derived render gate with a stable signal per Spec 99 6.5 and no store;
- states that the Spec 99 note touches nothing in its sections 3, 4 or 5, so no section 7 row and no amendment are owed.

Not built:
- the web loading mode (task-287); sampleScene.ts;
- the heart and footer date on the stage;
- Replay, Skip and the calm box;
- the bottom-right mark;
- the report titles (SW-NAMES);
- the opened report's pending word;
- the ten-second search wait (Spec 100 note, F13);
- a feature flag (SW-FLAG).

## 5. Content keys (mobile_parcel_detail.content.json; slice regenerated)
None holds a digit except the ruled word "3D concepts" (RR-0750):
- build.max, build.achieved, build.unit, build.loading, build.not_evaluated, build.wordmark, build.tm;
- build.count {k} of {n} · {title};
- build.option_done {label} · {title};
- build.check_on {check}… {j} of {n};
- build.check_done {check} · {j} of {n};
- build.zone_named {bylaw}: {zone}. build.zone_bare draws the by-law name alone with no colon, used when the zone is null or trimmed empty;
- the seven check names; the four plain labels; build.a11y (SW-READER).

## 6. Tests first: red, then green
- Phone: red with `npm --prefix mobile run test:ci -- --coverage=false <file>` on the parent, saved to docs/reports/lanes/<date>/mcapp499/<step>-red.out.
- Root: a refused commit.
- A case that holds both before and after its commit is labelled green at red, proven by a planted fault (Spec 08:500): its red is shown on a planted copy, never by deleting code.
- If red cannot be shown for a case, the lane STOPS.

D (buildScene.logic):
- S3 is re-pinned. turnStart(k) = options.start + (k - 1) x options.each (3,450 = the 3,050 move + the 400 hold).
- thetaAt reaches 116, 130, 90, 70, 40, 10, 0, 100 at turnStart(k) + 3050 and holds through the 400 ms.
- Option 1 to 2 rises and 2 to 3 falls. The other way: the landed falling stops fail the rise check.
- The RR-0667 item 4 pin is retired with a dated RR-0714 (3) note.
- S4 is re-pinned: one way per turn, resting on restScales.
- S4b: the plate centre is held, ts equals (0, -dz) and fy x 424 equals 0.672 x 424. Red on the landed camAt.
- S9 is re-pinned to an explicit literal list (a planted 0.22 goes red).
- S10: [116,130,90,70,40,10,0,100].
- S11: firstInAt = [240,600,400,500,560,520,0,240]; titles [7240,11050,14300,17850,21360,24770,27880,31390]. Red: a wrong-value row planted in a copy (Option 2 d 300 gives 10750), not a missing export.
- S12: no two pieces of one option overlap by more than 0.5 m³ at any 16 ms frame of options 2 to 7. Red: the landed Option 4 row (the 144 m³ overlap).
- S13: the Z1 sort has no cycle on options 1 to 8.
- S14 pins the eight samples to the values the rows give: [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484] (per footprint, area x round(top / 3.0), x 10.7639). Red: a planted storey height of 2.8 m changes Option 1.
- S15: an option change carries no model opacity fade. Model opacity is 1 from 7,000 ms to the fold.
- S16: the lot tint fill is 1 at 6800 ms and 0.22 at 7700 ms. Red on the landed tint.

F (buildFrame.logic, buildAnimation.behaviour, the property test):
- S2: marks() is the five values above (red: 38,770).
- S5, S7, F5, F7, F12, F13: re-pinned under SW-ROLLBACK (recommended arm). The straight quartic rise never goes above the target and never rolls back, and RR-0580's roll-back is retired with a dated note citing RR-0728 (4) and Mock 10 R1. Under the other arm only S5 and F12 change.
- F1, F15: 39,790 is below 60,000.
- F3: the swap is at firstInAt.
- F4, F6, F8, F14: no figure rolls to the sample, then shows the achieved form. A planted rest on the sample goes red.
- F16: the hold. frameOf at 34280 equals frameOf at 35000 and at 35299.
- F17: section one starts [0, 800.77, 1372.75, 1944.73, 2516.70, 3965.71, 4385.16, 4804.62, 5719.78, 6253.63] and ticks [648.24, 1220.22, 1792.20, 2364.18, 2936.15, 4308.90, 4728.35, 5147.80, 6062.97, 6940.00] (±0.01). The list's section start is the title time; the mock's extra 0.06 s is its 320 ms fade.
- F17b: eight lines also end at 6,940.
- F18: section starts [7240,...,31390]; last ticks [10750,14000,17550,21060,24470,27580,31090,35000].
- F19: drift is 200 ms at most.
- F20: the alert forms and the pulses (3 when the room is 1,200 ms or more, else 2; never below 0.35).
- F21: the still list has up to 19 rows (10 + 8 + 1 on a full list).
- F22: the plain labels; a missing line gives no row.
- F23: block glow, flip and growth times.
- F24: the listWin numbers (6, 28, 186, 168).
- F11: re-pinned (the filters and the rim).
- BA2 is re-pinned: still cover, eight cells, Loading… in place of the finding word.
- BA7 is re-pinned to the new xml sites. The sites are now model, city, tick, thumbs and BUILD_LI_MARK; markXmlOf is retired (I1).
- BA9 is re-pinned: eight Loading… in place of Finding the max build (W1).
- The cover kind finding becomes loading (coverCellsOf, F8 :90), and the TEXTS finding prop becomes loading (:33).
- BA4 and BA6 are re-pinned.
- BA10 (nothing at the bottom right): green at red.
- BA11: no BUILD_BPR_MARK path (SW-ICON).
- BA12: a mount in the background asks for no frame.
- BA13: the classes.
- BA14: the stage keyed by parcelId plus mark resets the arrival.
- The property test has one fast-check property per new pure function:
- rollerAt is never above the target and never falls;
- sampleOf is positive;
- thetaAt and camAt equal the stop and scale through each hold;
- sceneAt never falls and is at most the wall time;
- listAt ticks never fall;
- alertOf's form is constant after the landing.
- Guards: report-no-maths at zero (green at red), F10 by explicit list.

S:
- report-checked.logic: CS1-CS5 as in v1. CS4 is green at red.
- CS6 builds its own in-test response for the zone (string, null, trimmed empty). It edits no src/tests/fixtures/surfaces/report/loading_checked file, because those goldens and fingerprints are shared with task-506.
- report-checked-producer:
- PT1 a detached-lot row with every input present yields all four keys (area, ravine_in or ravine_out, heritage_in or heritage_out, decisions);
- PT2: the zone read; trimmed empty gives null.
- build-card.logic: the header.
- useParcelLookup SP1: a malformed story parses to undefined and the lookup still returns.
- fix-tune :81 and :84 are re-pinned.
- Guards: parcel-lookup-gate.infra, consumer-parcel-lookup.infra, src-sql-ledger.logic, gate-consumer-registry.infra, report-lot-size-rule.logic, lookup-flow.

W:
- reportChecked.behaviour: C1 to C13 keep a no-story fixture: the suite strips story from the ready.mobile.json checked member. They pin the landed non-story screen, which older servers, semi lots and stored lots still get. The story path has its own cases:
- W1: page at 5 s, nothing else re-renders, View report at 39.79 s and not before;
- W2-W11 (task-492);
- W12: error at 20 s, no stage, lines and Try again;
- W13: the 60 s give-up, no stage, failure text;
- W14: a miss mid-story, no stage, centred no-report;
- W15: Try again on a story lot, all lines, no story restart;
- W16: a throw in the stage, storyDone, lines drawn;
- W17: under Reduce Motion the gate keeps min_ms (SW-MOTION), and a mid-story flip draws the still cover but keeps the latched gate.
- reportScreen.mount: M1-M3, and M4 the route always passes storyDone.
- gateStability: the two cases, plus a case that an isFetching toggle never flips plays or storyDone.
- useParcelLookup: the story gate; resume from the kept mark (a reopen at 50 s draws the clamped cover); Reduce Motion; the unsettled first read.
- errorBoundary.behaviour EB1: fallback null draws nothing and calls onFailed; with no prop it is unchanged (green at red). The tracked name is errorBoundary.behaviour.test.tsx with a lowercase e.
- reportScreens.golden T1 (stage false), :132, :161.
- build-animation-content.logic:
- BC1 (green at red);
- BC2-BC3;
- BC4: BUILD_LI_MARK equals the web house mark;
- BC5: the plain labels equal the page texts;
- BC6: the sample factor equals the setting.
- surface-conformance: MOBILE_HOSTS, REPORT_HOST, C-8m.
- search-reports-left.logic: green on the re-pinned cite.

Stays green, unedited: reportPage.behaviour, semiQuestionPage.behaviour, search-routing.logic, routerHygiene.lint and spec99.mandates.lint, report-failure.logic, report-colours.logic, report-mobile.logic, non-null-assertion-comment.logic, lotForm.test, report-page.logic, web-daylight.logic, handbook-rule-map.logic, nav-by-route.logic, mcfront-proof.infra, report-no-maths.logic, report-lot-size-rule.logic, daylightApp.test stays green.

## 7. Commits in order (GUESS, non-exempt review characters)
Each generated page is regenerated in the commit that changes its inputs. Check forms per commit, from .husky/pre-commit (:23, :38, :44, the system-map test at :47):
- S: src-sql-ledger.mjs --check, consumer-registry.mjs --check, generate-surface-registry.mjs --check (127 pages), the system-map test.
- W: emit-mobile-surfaces.mjs --check (slice), report-page-capture.ts --check (props goldens), generate-surface-registry.mjs --check, the system-map test.
- N: rule-lists.mjs page --check and the Spec 136 handbook generator with the rule map.

The commits:
- O (orchestrator, on the board): the card edit, the DoD cite fix and the MF-114 row; then the review and the launch gate.
- 0. P, about 9,000: `docs(135_mcfrontend_decisions_register): MF-114 prereg 1, committed alone with the task file (task-499)`.
- Two paths. The round is the next free one, re-read from ~/Buildo-scratch/ids at commit 0.
- rules FE-05, FE-06, FE-18, FE-31, FE-32, FE-33, FE-35, FE-36, FE-41, FE-54.
- D, about 24,000: `feat(90_mobile_engineering_protocol): ...`. buildAnimation.ts rows, buildScene.ts (not marks, not rollerAt), buildScene.logic S3, S4, S4b, S9-S16. Phone only.
- F, about 42,000: `feat(126_maxbld_surface_standard): ...`. marks, rollerAt, buildFrame.ts, BuildAnimation.tsx, reportPage.ts, buildFrame.logic, buildAnimation.behaviour, the property test, panels/MF-114.json, build-card.ts and its test. McFrontend-Task: MF-114. Station after.
- HARD STOP (section 8).
- S, about 28,000: `feat(126_maxbld_surface_standard): ...`. core.ts, types.ts, schemas.ts, the contract and census, what-we-checked.ts, the ledger and registry, the producer, checked and fix-tune tests, the Spec 126 §11a.7 note (Spec-diff), and the 127 pages. Station after.
- M (no commit; section 8).
- W, about 70,000: `feat(100_mobile_parcel_cost_tool): ...`.
- The hook, binding, host, route, ErrorBoundary, bindings.json, the entitlement descriptor and census cites, content plus slice, the tests, the Spec 100 §4 note, fps.out and the 127 pages.
- The five props goldens are written by report-page-capture.ts in its write form (`npx tsx scripts/surfaces/report-page-capture.ts`). It rebuilds checked from viewOf and carries props over unchanged, and T1 proves props with stage false.
- Station after.
- N, about 7,000: `docs(135_mcfrontend_decisions_register): ...`. The Spec 135 FE-05 note and the FE-44 deviation, the Spec 90 and 99 notes, Spec 136 plus the rule map, and the rule-lists page.
- Review and close.

Size: one size figure, about 180,000.
- Part 1 is P and D (about 33,000).
- Part 2 is F and S (about 70,000).
- Part 3 is W and N (about 77,000).
This needs three parts (SW-SIZE).

## 8. Size stop and device step
- HARD STOP after F: `check-lane-close.mjs --review-diff task-499 | wc -c` goes to PART1-SIZE.txt. Whether the five props goldens count is measured here.
- SWITCH SW-SIZE (Q1). Recommended arm: the stop line is 240,000 (the measure plus about 105,000 for S, W and N). Other arm: the stop line is 160,000; over it, the lane STOPS before S and the F|S split goes to the operator.
- M, before W: a Release build on a phone, on a never-opened detached lot. M makes no built-with-no-patch claim (Spec 98:128); it measures frame rate only. The filters and rim are checked by eye; if they fail, the lane STOPS and asks.
- SWITCH SW-FPS (Q10). Recommended arm: a recorded floor of at least 30 fps with no gap over 100 ms (task-492 F11), with the measured rate also recorded against Spec 90:32's 60. Other arm: 60 fps is the bar, and below it the lane STOPS for an engine change.

## 9. Spec 136 rules fe.01-fe.65
As v1 (each binding rule met, each other one stated), with these changes:
- fe.35: met. RR-0757 (1) overrides the decisions figure for the four plain lines. A line the server did not send has no row (SW-TICK).
- fe.44: met by the recorded deviation and BC6 (section 3).
- fe.54: met. The stage unmounts at an ending and a failed stage releases the lines (W12-W16).
- fe.57: met. The list is readable outside the drawing layer (SW-READER).
- fe.31: met. Under SW-HOST the host list widens by ruling.

## 10. Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
- 1: applies, section 6 S: fix-tune :81 and :84 with the contract why count, all re-pinned in S.
- 2: applies, section 7: the slice, props goldens, 127 pages, system map, ledger, registry, rule map and rule-lists page, each with its generator in the commit that changes its inputs.
- 3: applies, section 7: messages name FE rows only from the prereg rules.
- 4: applies, section 0: the head restated; no line cited in task-390's or task-506's files.
- 5: not applicable, this card adds no page-table key and edits neither report-presentation.json nor report-page.json.
- 6: not applicable, no new file is created under a chk3 component glob; ErrorBoundary is an existing owned file.
- 7: applies, section 6: every turned-red pin is named (S2-S16, S5, S7, F1-F24, BA2, BA4, BA6, BA7, BA9, fix-tune :81 and :84, golden :132 and :161, MOBILE_HOSTS, REPORT_HOST, the entitlement cite).
- 8: applies, section 4 W: plays and story read the fast read (checking.data); story is latched at the settled Reduce Motion read.
- 9: applies, section 7 W: the props member is carried over by report-page-capture.ts, and T1 proves it.
- 10: applies, Description Files line: written once.
- 11: not applicable, this card writes no loop round record or other tool-numbered record.
- 12: applies, section 4: 360, 390 and 560 widths; tablet centred at the phone width; 13 px rows under 380 pt; the still list scrolls.
- 13: applies, sections 2 and 5: Loading… (RR-0732), Not yet evaluated (RR-0669 A), Achieved (RR-0726), Max Build: (RR-0729), build.zone_bare.
- 14: applies, sections 0 and 4: F13, F19, the piled p1 findings and items 13.1 and 13.2 are placed.

## 11. UNVERIFIED
- The sizes; whether the props goldens count in the review diff.
- SvgXml drawing feGaussianBlur on the phone, and the frame rate with filters.
- adjustsFontSizeToFit matching the mock's no-wrap result.
- That zoning_zn_string is filled for detached lots, in the mock's form.
- That core.ts strayKeys accepts zone once CHECKED_KEYS gains it.
- The Z1 port giving no cycle (S13 proves it at D).
- That a real detached lot carries all four section-one lot lines (RR-0756 (4); PT1 proves the producer, not the data).
- The S14 samples are computed by this plan from the rows, not read off the mock page.
- The known-traps line hash.

## 12. Switch points (each waits for the operator; the recommended arm is built)
- SW-SIZE (Q1): sections 7 and 8.
- SW-ICON (Q9). Recommended: the cover keeps the house icon before the title, because RR-0757's Ruled line limits the removal to the bottom-right mark and RR-0747 (2) L1 places it. Other arm: the cover title stands alone; BUILD_LI_MARK, BC4 and BA11 drop, and BUILD_BPR_MARK is still retired.
- SW-FPS (Q10): section 8.
- SW-NAMES (Q4). Recommended: the animation reads the report's own names (RR-0704 item 1), and the RR-0732 title words go as a line on the next open report-lane card. Other arm: the report's titles change on a card the operator names, and this card does not touch them.
- SW-HOST (Q8). Recommended: ErrorBoundary joins REPORT_HOST with BuildAnimation. Other arm: the host does not list ErrorBoundary, and the stage relies on its own try/catch only (a render throw reaches the app's full-screen boundary).
- SW-OPEN: Q5 to Q8 stay open questions. The orchestrator's reading of Mock Approved is not counted as his answer.
- SW-FLAG (Q11). Recommended: no feature flag, recorded as an exception under DoD 8; the server's story member is the off switch (no story, no stage). Other arm: one PostHog flag read at the route, and plays also needs it on.
- SW-TICK (Q12). Recommended: a check that did not run has no row (fe.35). Other arm: the row shows its label with no tick, in the quiet class.
- SW-ROLLBACK (Q13): section 6 F.
- SW-MOTION (Q7). Recommended: under Reduce Motion, View report waits for the landed minimum (RR-0176, C8), and the story gate is latched. Other arm: View report shows once the report is in.
- SW-READER (Q3). Recommended: the stage label is Building your report, the list sits outside the hidden drawing layer, and the ready line is announced at storyDone. Other arm: the list stays inside the drawing layer and only the ready line is announced.

STATUS: ready
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0768 · task-499 · Backlog; operator, verbatim: "yes. I believe the animation card for semi")

Dated note 2026-12-04 (M-246, prior text kept; RR-0769 · task-499 · Backlog; operator, verbatim: "1. yes 2. yes 3. 1) we do not need the compliance reviews of the content itself - just the coding of it")

Dated note 2026-12-04 (M-246, prior text kept; RR-0771 · task-499 · Backlog; operator, verbatim: "A yes B yes C 30 Additional Question - server's off is enough.")
<!-- SECTION:NOTES:END -->
