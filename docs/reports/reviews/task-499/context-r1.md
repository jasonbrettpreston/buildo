# Review context for task-499 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492)
status: LATER · milestone: m-3 · assignee: none · labels: McApp, LANE-PHONE

## Description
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

## Acceptance criteria

## Implementation Plan
Plan id: PLAN-499-v1 for task-499 (MF-114), lane mcapp499. The planner is read-only. I wrote no file and ran no test, hook, generator, checkout, node, Python or database command. I opened no env file. I used Read, grep, sed, wc, shasum and git reads.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
(UNVERIFIED: I computed this with a whitespace squash in the shell, not with backlog-brief.mjs --planner. The orchestrator replaces it with the printed line if they differ.)

#### 0. Read head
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

#### 1. Rules quoted first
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

#### 2. What the approved mock settles (and so is not asked)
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

#### 3. The data changes, one by one (REPORT.md section 4 table)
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

#### 4. The wiring (what each file does)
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

#### 5. Content keys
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

#### 6. Tests first: red, then green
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

#### 7. Commits in order (size GUESS, non-exempt diff characters)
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

#### 8. Size stop and device step
- HARD STOP after F: the lane measures `check-lane-close.mjs --review-diff task-499 | wc -c` and saves it as PART1-SIZE.txt.
- If Q1 is yes: the stop is 240,000 (the measure plus S+W+N, guessed at 91,000).
- If Q1 is no: the stop is 160,000. Over it, the lane STOPS before S and the C|S split goes to the operator. No phase, no third part.
- M, before W: a Release build on a phone, a never-opened detached lot, at least 30 fps, no gap over 100 ms. The numbers go to fps.out.
- The two blur filters and the rim mark are checked by eye (SvgXml filter support is UNVERIFIED).
- If either fails, the lane STOPS and asks. It does not substitute.

#### 9. Spec 136 rules, fe.01 to fe.65: how the plan meets each one that binds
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

#### 10. Known traps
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

#### 11. UNVERIFIED
- The review sizes in section 7 are guesses. Task-492's guesses ran 10 to 15 percent low.
- SvgXml in react-native-svg 15.16.0 drawing feGaussianBlur filters, and the 30 fps target with filters on.
- adjustsFontSizeToFit giving the mock's no-wrap result at 360, 390 and 560.
- The new whitelist count (95 + 10) and that no other test compares a whole checked view.
- That parcels.zoning_zn_string is filled for detached lots at load time, and its form matches "R (f7.5; d0.6) (x604)".
- That core.ts strayKeys accepts zone once CHECKED_KEYS gains it, with no other reader of the wire refusing it.
- The Z1 sort port (the mock's __sbox and __before) giving 0 cycles on the phone engine (S13 proves it at D).
- The known-traps line hash (computed by a shell squash, not by the tool).
- The sample sizes (3 or more digits) being "realistic" in the operator's sense of RR-0728 (4); the mock's samples were shown and approved.

#### 12. Open questions for the operator (yes/no; only where no ruling or rule settles it)
- Q1 (blocks the launch, because it sets the stop): may task-499 run to three review parts, its one size ruling? Recommendation: yes. Precedents RR-0762 D1 (task-506, three parts) and RR-0748 (task-495, three parts); Spec 137 §7.1, "a size ruling is made once per card". A no cuts S, W and N to a fourth card, and the phone would still not play.
- Q2 (blocks commit S and the zone part of the list): show the lot's own stored zone after "Zoning By-law 569-2013:" (one added read of parcels.zoning_zn_string in the checks producer), and the by-law name alone when none is stored? Recommendation: yes. RR-0668 (the phone shows real numbers), fe.35 (server-formatted values), REPORT.md Q7 (the zone line is the mock's sample).
- Q3 (blocks commit W): the stage's screen-reader label reads "Building your report"? Recommendation: yes. Task-492 plan 13.1; fe.48 (the mock's label says "It is not this lot", which is wrong for the phone).
- Q4 (can wait; S reads the report's names either way): the animation plays the report's own option names (RR-0704 item 1), and the RR-0732 titles ("Garden Suite + Detached House", "Laneway Suite + Detached House") become a line on the report card? Recommendation: yes. RR-0704 item 1 (one source); RR-0694 (a gap is a line on an existing card); REPORT.md Q9.
- Q5 (can wait; built as recommended): section one plays the report's check lines in the report's own order, not the demo's? Recommendation: yes. Their text and order come from the report (fe.35 producer); the demo order is illustrative.
- Q6 (can wait; built as recommended and changeable as data): accept the one-second hold of the last frame (34.28 to 35.30 s), with View report at 39.79 s? Recommendation: yes. RR-0757 approved Mock 10 as shown; MD:785 "may change later".
- Q7 (can wait; built as recommended): Reduce Motion shows the still cover with the whole ticked list (19 rows) under View report? Recommendation: yes. DEMO:238; RR-0668 Q7.
- Q8 (can wait; already built in task-492): confirm that SvgXml is covered by RR-0708 "yes to all"? Recommendation: yes. The planner recommendation put in the same reply (MD:3650-3652).

STATUS: ready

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
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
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
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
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
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown (names RR-0532) — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-499 (this task)
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)
### task-492 (dependency)
- docs/reports/reviews/task-492/FINDINGS-PLAN.md
- docs/reports/reviews/task-492/FOLD-CHECK.md
- docs/reports/reviews/task-492/GROUNDER-PLAN.md
- docs/reports/reviews/task-492/TRIAGE-PLAN.md
- docs/reports/reviews/task-492/seat-integration-1.md
- docs/reports/reviews/task-492/seat-reality-check-1.md
- docs/reports/reviews/task-492/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-492)

## Dependencies
- task-492 McApp card: the phone loading animation for detached lots, the approved Processing demo played on the landed data (task-481 Phase B as its own card) · status: BUILT
  final summary: Closed BUILT on the built range (2026-12-03) under RR-0716 (operator, verbatim: "yes to all"; item 2 as put: "Split task-492 at its size stop?"). Landed: c60baa2b7 P prereg-MF-111-1.json (round 232); 8785ec645 C1 buildFrame.ts and BUILD_STAGE (buildFrame.logic F1-F15, property test); 7457f9328 C2 BuildAnimation.tsx, SvgXml on the REPORT list, registration, the two-file SvgXml lock, the Spec 126 §11b.2 note (BA1-BA9, SR1, conformance pins); b89bafa4c the Part 1 size record (90,300 characters); b21b73b6b the cut note; 3f930539f output review round 1 inputs and output. Station PASS on b89bafa4c. S, D, W and N are task-499's, with RR-0714.
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-03/mcapp492/GROUNDER.md; triage docs/reports/lanes/2026-12-03/mcapp492/TRIAGE.md
