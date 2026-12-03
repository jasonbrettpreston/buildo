---
id: TASK-492
title: >-
  McApp card: the phone loading animation for detached lots, the approved
  Processing demo played on the landed data (task-481 Phase B as its own card)
status: BUILT
assignee:
  - '@lane-mcapp492'
created_date: '2026-12-03T14:17:00Z'
updated_date: '2026-12-03T16:26:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-481
references:
  - docs/reports/reviews/task-492/GROUNDER-PLAN.md
  - docs/reports/reviews/task-492/TRIAGE-PLAN.md
  - docs/reports/reviews/task-492/seat-integration-1.md
  - docs/reports/reviews/task-492/seat-reality-check-1.md
  - docs/reports/reviews/task-492/seat-regression-1.md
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
  - docs/reports/lanes/2026-12-03/mcapp492/REPORT.md
  - docs/reports/lanes/2026-12-03/mcapp492/GROUNDER.md
  - docs/reports/lanes/2026-12-03/mcapp492/TRIAGE.md
priority: high
type: build
ordinal: 185210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: on a detached lot not opened before, the phone plays the approved loading animation for about 39 seconds: the city, the lot lifts, eight options build on a turntable that never reverses, option 6 zooms out, the counters roll and land only on this lot's real numbers, the cover is the report top with real values or "Not yet evaluated", the branded ready line, then View report. This is Phase B of task-481, as its own card (operator, RR-0691, verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."; RR-0693: a new card only when it replaces part of a running card).

type: build

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-111-1.json, docs/reports/panels/MF-111.json, mobile/src/lib/buildFrame.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, scripts/surfaces/_schema/bindings.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_report.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, src/tests/surfaces/surface-conformance.logic.test.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, mobile/src/lib/schemas.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, src/tests/surfaces/report-checked.logic.test.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/reportPage.ts, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useParcelLookup.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-failure.logic.test.ts, docs/reports/policy/policy-ledger.json, mobile/src/components/ErrorBoundary.tsx, mobile/__tests__/ErrorBoundary.behaviour.test.tsx, src/tests/property/buildFrame.property.test.ts, mobile/__mocks__/react-native-svg.js

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0704 "1 y 2. y 3. y 4,. y 5. y 6. y" (1: the animation shows the report's own option names, read from the report; 2: the counter reads this lot's real number only to know where to roll and rests on the report's own text; 3: one look at the playing mock today). RR-0696 "11. y" (one look at the playing mock before the phone wiring, a look and not a GO). RR-0667 item 4 (the turntable never reverses), RR-0668 Q7 (reduced motion shows the still cover), RR-0669 (a number that has not arrived does not land), RR-0578 (the full length even when the report is early), RR-0579 (the by-law wheel), RR-0580 (the roller).

Scope: from PLAN-481 Phase B (~/Buildo-scratch/lanes-20261201/mcapp481/PLAN-481-v3.md) and the planner block PHONE 3: the animation component built from existing kinds, registered and wrapped in the error boundary; the option, by-law and ready-line content; the loading goldens; the host page wiring. The data rows it plays are already on the board (task-481: mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildScene.ts).

Not in scope: the web loading mode (a line on task-287); the compute worker and the compute phases (their own card, RR-0668); any database step.

Before the phone wiring: the operator's one look at the playing mock (~/Buildo-scratch/lanes-20261203/mock-animation/loading-animation-mock.html), a look and not a GO.

Queue row: MF-111 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the planner's estimate is 110,000 to 140,000 characters, two review parts; the plan states the measured size and where to cut if it is over.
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
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Plan id: PLAN-492-v1

PLAN-492-v1 for task-492, "McApp card: the phone loading animation for detached lots" (task-481 Phase B as its own card). Queue row MF-111.

Planner: a read-only planner (not the lane and not the grounder). I wrote no file. I ran no test, hook, generator, checkout or database command, and I opened no env file. I used git reads, grep, awk and wc. I also ran in-memory `node -e` reads of committed JSON (report-presentation.json, prereg-MF-109-1.json, rule-lists.json, mcbylaws/protected-paths.json, the generated slices and loading_checked.web.json).

Head read: wf2/board 7b0f48378 (/Users/brettpreston_macmini/Buildo-wt-board; `git rev-parse --short HEAD` = 7b0f48378). The task-492 card file and the task-493 card file are untracked in this worktree (`git status`), so neither is on the board commit yet.

## 0. What moved since the PHONE 3 block (2 Dec) and PLAN-481-v2/v3

- **The data rows are on the board, unchanged since task-481.**
  - mobile/src/constants/buildAnimation.ts (185 lines) holds BUILD_TIMING :12, BUILD_STOPS [118,108,100,92,80,68,56,44] :59, BUILD_CAMERA :66, BUILD_SEQUENCES :127 and BUILD_BPR_MARK :171.
  - mobile/src/lib/buildScene.ts (446 lines) holds marks :48, optionAt :54, turnStart :60, cityLayer :151, piecesAt :275, thetaAt :309, PHONE_VIEW :326, camAt :352, rollerAt :384, modelSVG :398 and thumbSVG :442.
  - Last commits: da70dddc5 and 86f85ed52.
  - Test mobile/__tests__/buildScene.logic.test.ts: S1 :41, S4 :69-79, S9 :126, S10 :140.
- **New fact: the engine draws SVG markup strings, not component nodes.**
  - cityLayer, modelSVG and thumbSVG return `<path>`, `<g>`, `<ellipse>` and `<circle>` text (buildScene.ts:151-160, :398-438, :442-446).
  - The only SVG kinds on the phone today are Svg, SvgPolygon and SvgLine (SurfaceRenderer.tsx:21, :29; bindings.json:82).
  - So the approved picture cannot be drawn from existing kinds without either a new react-native-svg part or a change to the engine. This is Open Question 1. The PHONE 3 block and PLAN-481-v2 B1 ("built from existing kinds only") did not see this.
- **New fact: a binding module may draw only through its own COMPONENTS table.**
  - The table's keys must equal mapping.mobile.<archetype>. Its values must be library parts (surface-conformance.logic.test.ts:789-852: MOBILE_PARTS :797, MOBILE_HOSTS :801, mobileMappingProblems :803).
  - A component of our own (BuildAnimation) or the app's ErrorBoundary inside a COMPONENTS table fails C-8m ("is not an imported library part", :836) unless the host list is widened. That widening is a change to a RULED lock (FE-31), so it is part of Open Question 1.
- **Moved lines, re-read at 7b0f48378:**
  - The stale comment is at ReportBinding.tsx:475 ("the dates line from its delay_ms"). It was cited as :422-423 and then :423.
  - checkedProps is at RB:489, reportScreenState at RB:580, SCREEN_CONTENT_KEYS at RB:564.
  - In useParcelLookup.ts: TICK_MS :138, useReportScreen :177, linesDone :203, running :205, the tick :207-211, the give-up :213, ready :221, the Reduce Motion announcement :222, the lineElapsedMs return :239.
  - The REPORT mapping pin is at surface-conformance.logic.test.ts:872. The mobile module list pin is at :862.
  - p2#5 is still at reportChecked.behaviour.test.tsx:390 (`OWN["checks.label"]`, double quotes).
- **The checked view grows at the view level, not in the tree.**
  - viewOf adds `paced` and `href` to `tree.checked` at core.ts:400-403 (ViewChecked :31). The tree schema is not involved there: scripts/surfaces/_schema/report-tree.schema.json $defs.checked has additionalProperties false (:30-62), and its $comment (:5) says "Extended only by a dated note, a register row and a lock".
  - So this plan adds its `story` member in viewOf, next to paced/href. Effects:
    - report-tree.schema.json is not edited.
    - The fingerprint restamp of about 117 goldens is avoided (report-checks.mjs:22-28 FP_FILES includes report-tree.schema.json).
    - Of the goldens, only the five loading props goldens change, because only they hold the view's `checked` (loading_checked.web.json keys are harness/spec/surface/state/target/response_fixture/rendered_tree/fingerprint, with no "paced"; "paced" appears only in props/{checking,holding,ready,miss_lines,error_lines}.mobile.json).
  - Correction to PHONE 3 item 6: miss_lines.mobile.json changes too, because its `checked` member is the core's output (report-mobile.logic.test.ts:47-50). The `loading` and `miss` props goldens stay byte-equal.
- **Where the checked view is parsed:**
  - lookup-flow.ts:45-56 readFastChecked parses the view through the strict CheckedViewSchema (src/app/api/parcels/lookup/types.ts:198-214, `.strict()` at every level). If types.ts is not changed with core.ts, every fast read returns `checked: null` and the lines disappear. parcel-lookup-gate.infra.test.ts:704-706 pins that strict parse.
  - The phone mirror mobile/src/lib/schemas.ts:435-446 is a plain z.object, which strips unknown keys. It must gain `story` or the phone never sees it.
- **The contract whitelist names every checked member.**
  - contract_parcels_lookup.descriptor.json:175-189 lists the members. The why line (:666) states the count, which consumer-parcel-lookup.infra.test.ts:152-153 pins. :140-141 pins that census/contracts.json equals the descriptor.
- **Rules and tools since 2 December:**
  - RR-0704 (MD:3631) answers PLAN-481-v3 open questions 1 to 3.
  - RR-0696 item 11 (MD:3589): one look before the phone wiring.
  - RR-0691 (MD:3564): no phases.
  - RR-0690 decision 4: the orchestrator writes queue rows (PLAN-82-v3 §0 form).
  - MD item 34(b): folds are merge commits. MD item 37: on a test-only skip the round line goes only in the closing commit.
  - The exempt list now has the props goldens, the 127 pages and rule-lists-by-kind.md (rule-lists.json:255).
- **Ids and queue.**
  - .cursor/MCFRONTEND-QUEUE.md:5 reads "Next free id: **MF-111**". No MF-111 row is there yet (grep).
  - ~/Buildo-scratch/ids/MF-111/owner reads "task-492 (phone loading animation), lane mcapp492, claimed by the orchestrator 2026-12-03".
  - The rounds ledger tops at round-230. The newest MF prereg is prereg-MF-110-1.json; the shape to copy is prereg-MF-109-1.json (round 230, rules FE-05/18/31/35/36/41/54/61, 7,821 characters).
- **The card's Files line would refuse every code commit.**
  - The card's first "Files:" line (Description) reads "(set at the plan stage; ...)". check-task-files reads the FIRST Files line and parses its entries (check-task-files.mjs:4-9, :62-70). Until the orchestrator replaces it, every code commit is refused.
- **Phone tests still do not run at commit.** .husky/pre-commit has no mobile step (grep). RR-0704 item 5 is built by task-493 (LATER, untracked), not here. The phone suite runs only at pre-push and at the station (.husky/pre-push-checks.sh: mobile-typecheck and mobile-tests steps).

## 1. Rules quoted first

- **Spec 126 §0b item 4** (126:75): "Existing components only. Every build reuses the existing components, bindings and patterns; ... a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built."
- **fe.31** (136:124, RULED, lock surface-conformance.logic.test.ts): "every string from content ... library imports only in binding modules ... Every build reuses existing components ...; a new library, component kind or binding is an operator ruling first; an element in a Stitch export or scratch mock with no source is left out."
- **fe.46** (136:169, OWED; cited in words only): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
- **fe.05** (136:46, RULED, lock report-no-maths.logic.test.ts): "every number from McBylaws; no maths in the UI."
  - report-no-maths also scans every bindings.json module (report-no-maths.logic.test.ts:15-17, :96-104, :230-245).
  - So BuildAnimation.tsx, once it is a module, must carry no arithmetic, Math, toLocaleString, or numeric literal other than 0 and 1 (:7-10).
- **fe.18** (136:85): every displayed field binds to a closed source.
- **fe.33** (136:130): one render smoke per archetype per platform.
- **fe.35** (136:136; Spec 135:57): one root-only checked object on a loading tree; "each line a content template (... no digits)".
- **fe.36** (136:139): navigation is a route; a view is never swapped by local state.
- **fe.41** (136:154): summary items are references to the option's parts, never a copied value.
- **fe.54** (136:193): "An unhandled state is a FAIL, not a blank screen."
- **Cited in words only (OWED; a commit message naming them fails `FAIL:C:owed`, cite-arms.mjs:163-166):**
  - fe.45 (136:166): the client is glass, but animation may stay client-side.
  - fe.47 (136:172): tunables are data.
  - fe.48 (136:175): scratch mocks are references, never copied into the repo.
  - fe.56 (136:199): locks are proven red.
  - fe.57 (136:202): accessibility, the 44 px floor and reduced motion. The floor is also at 00_engineering_standards.md:14.
- **Spec 99:25:** animation is one of the five client-side things.
- **Spec 99:101:** "Layer 5 (Reanimated SharedValues) NEVER drives routing, gating, or business logic."
- **Spec 90:39:** react-native-reanimated named. The app swaps it for a JS shim (mobile/metro.config.js:9-15).
- **Spec 100 §4 (100:139):** the phone parcel screen. Its loading-screen dated notes are at :133 and :151. This is the mobile rule home for the loading page; no other docs/specs/03-mobile file names a processing or loading animation (grep).
- **Spec 135, rules of the register (135:5-16):**
  - Rule 2: "A rule without a lock is not yet a rule".
  - Rule 3: status words.
  - The register is the authority (136:5).
- **Spec 137:**
  - Rule 3 (137:98) with the two-commit close (137:100).
  - Rule 9 (137:122): no database job by a build lane.
  - Rule 10 (137:125): a ruling enters as a verbatim dated note.
  - The RR-0679 lane practices (137:154).
- **Spec 08:**
  - :500 "Every lock is proven in BOTH directions".
  - :503 "The failing tests ... are written INTO the plan".
  - :528 "Red tests first, then the code, through the real hooks."
- **Queue process:**
  - .cursor/MCBYLAWS-QUEUE.md:107 "Quote the rule first".
  - :109 "Plan with the tests in it", with the prereg committed alone (:232 item 6).
  - 124a:992 R-IZ: nothing added the card or ruling did not name.
- **Rulings, verbatim** (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
  - RR-0704 (MD:3631): "1 y 2. y 3. y 4,. y 5. y 6. y". Reading at MD:3632:
    - item 1 = the animation shows the report's own option names, read from the report, one source;
    - item 2 = the counter may read this lot's real number only to know where to roll, always resting on the report's own text;
    - item 3 = one look at the playing mock today.
  - RR-0696 (MD:3589): "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y". Item 11 = one look at the playing mock before the phone wiring, a look not a GO (MD:3590).
  - RR-0667 (MD:3418): "... TASK 481 ... 2. yes 3. yes 4. yes 5. no 6. I think you are not understanding - the animation is a sample report ... 8. approved". Item 4 = the falling stops; item 5 was re-asked and settled by RR-0669 (MD:3424).
  - RR-0668 (MD:3423): "Q1. approved Q7. approved . Hold on - are we talking about the sample animation for the landing page or the one that runs on the phone - everytime - because that needs the real numbers...". Q7 = the still cover under Reduce Motion.
  - RR-0669 (MD:3427): "A - related point yes that's right". A = "Not yet evaluated"; a counter whose number has not arrived does not land and hands off (MD:3428).
  - RR-0674 (MD:3451): "Option 8 name: Houseplex (6 Units) - ..."
  - RR-0575 (MD:2971): "... 3. yes - the cover shold show it but the report will have not yet evaluate. ..."
  - RR-0578 (MD:2987): "... all options will show on the report but will say not yet evalauted. that's fine if the report build takes less time - the animation is important to run anyways till its length."
  - RR-0579 (MD:2992): "... We are keeping these calculations because these apply to all builds ..."
  - RR-0580 (MD:2997): "1. I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down.."
  - RR-0515 (MD:2673): "Any other sceanrios I should try - Good progress! While we make these changes let's start 1C". The reading at MD:2674 says "We need to mock this again" means a new mock before a build.
  - RR-0517 (MD:2681): "... Screen 3 - that's not the approved animation ... the previous one dimmed as they completed. Also this view report button only appears after the check are completed. ..." The approved artifact is what-we-checked-demo.html.
  - RR-0532 (MD:2747): "... W8 A (isnt it almost already built ...". W8 A = "the animation as one new component" (MD:2748).
  - RR-0534 (MD:2756): the cover is the approved report's own top, with the wordmark.
  - RR-0609 (MD:3128): "yes 8 options - the master will be the phone version."
  - RR-0519 (MD:2693): the counter as a search, "Finding the max build…".
  - RR-0691 (MD:3564): no phases.
  - RR-0693 (MD:3574): new cards only to replace part of a running card.
- **Principles served:** accurate (resting figures are server text only), standardized (one engine, one content home, one source for names), scalable (no new route and no database).

## 2. Facts found (executed reads)

**The engine and the frame.**
- The marks come from the table: T_FOLD 34,600, T_READY 35,850, STORY_MS 38,770 (buildScene.ts:48; S2).
- rollerAt(t, turn, target|null) (buildScene.ts:384) lands on target at the turn's last piece and rolls down if it has passed (S6, S7). With no target it never rests (S5).
- S9 pins the five geometry decimals of buildScene.ts by count (buildScene.logic.test.ts:126-139). **buildScene.ts is not edited by this plan.**

**The screen today.**
- checkedProps (RB:489-534) draws the label, the lines (tick and text when done, spinner and verb when not), and one end area: ready :502-509, holding :510-514, error :515-519, or miss → missProps.
- The ready line is one Text of `checked.ready.text` (RB:503).
- reportScreenState (RB:580-589) is total over the signals.
- useReportScreen holds the gate clock (useParcelLookup.ts:177-243): `linesDone` by `checked.min_ms` (:203), a 250 ms tick (:138, :207-211), the 60 s give-up (:213), and Reduce Motion showing all lines and announcing `checked.summary` (:222, :239).

**The host and the route.**
- ReportPageHost.tsx draws `checkedProps(...)` through SurfaceRenderer when a checked view and a non-view screen are present (:83).
- Its COMPONENTS is { View, SurfaceRenderer, BottomSheet, BottomSheetView, BottomSheetBackdrop } (:31), equal to bindings.json mapping.mobile.REPORT_HOST (:85).
- [parcelId].tsx calls useReportScreen(parcelId, semiParam) (:38) with `remembered` from the semi store (:36). playsStory(lotForm, remembered) exists and has no caller (lotForm.ts:77; grep: only lotForm.test.ts).

**Registration.**
- bindings.json lists the modules: SurfaceRenderer :17, ReportBinding :26, ReportPageHost :27. Owner binding_mobile_report is promoted (C-3, surface-conformance.logic.test.ts:180-196).
- The owner descriptor's owns.components (binding_mobile_report.descriptor.json:28-33) must list every module it owns (:186). The census copy of that descriptor is in census/mobile-product.json.
- reportScreens.golden.test.ts T4 / report-mobile.logic.test.ts:68-72 require every component of a props tree to be in mapping.mobile.REPORT.

**Texts.**
- report-presentation.json holds:
  - states.checked.ready "The Building Possibilities Report for {address} is ready." (:141);
  - page.title "The Building Possibilities Report" (:284);
  - summary.max "Max build:" and summary.not_evaluated "Not yet estimated" (:369);
  - the 16 page texts option.o1..o8.label and .title (:376 on).
- The phone content mobile_parcel_detail.content.json has 12 keys. The generated slice (mobile/src/generated/surfaces/mobile_parcel_detail.json) has 15 keys: those 12 plus the three lifecycle texts.
- No report text holds the wordmark "MaxBLD" (grep report-presentation.json, reportPage.ts).
- The tracked-lots slice already carries "tracked.not_evaluated": "Not yet evaluated" (mobile_tracked_lots.json).

**By-law card data.** BUILD_CARD_ROLL (14 pairs) and BUILD_CARD_SETTLED (4 pairs) are in src/lib/parcels/build-card.ts:17-39, pinned by src/tests/build-card.logic.test.ts. No consumer reads them (grep).

**The approved design** (what-we-checked-demo.html, RR-0517):
- The stage (svg plus overlays: wordmark, option label with "Max build" counter, the by-law card, the cover) is above a clipped facts window and the end area (ready line, View report) (:274-291).
- TIMING is at :303, READY_HTML (the name with ™) at :315, calm() at :977.
- The stage is `role="img"` with one aria-label (:275).

**Checks and gates.**
- **Arm C, McFrontend:**
  - A commit touching a frontend path needs `McFrontend-Task: MF-111`.
  - The newest prereg-MF-111-<k>.json must be in the PARENT commit's tracked tree (any earlier commit; cite-arms.mjs:83-101, :147-157).
  - Every rules[] id must be RULED (:159-162).
  - Every FE id cited in a message must be in rules[] and not OWED (:163-169).
  - Frontend globs (mcbylaws/protected-paths.json `frontend`): scripts/surfaces/**, src/lib/surfaces/**, src/tests/surfaces/**, mobile/src/components/surfaces/**. Not frontend: mobile/src/lib, mobile/src/hooks, mobile/app, mobile/src/constants, src/app/api, mobile/__tests__.
- **The loop arm.**
  - The direct-parent join applies only when a loop record lands (loop-gate-context.mjs:217-233 headPreregTask; :299-320 findPreregFor needs a record).
  - checkPreregHistory returns [] with no round commit (loop-prereg.mjs:91).
  - This card lands no loop record, so the prereg need not be the direct parent of the first build commit. It is still committed alone with the task file (RR-0666; loop-prereg.mjs:89, "the first commit may also hold the ONE backlog/tasks file its own Task: trailer names").
  - The prereg path is under scripts/analysis/bylaw-validation/** (layer23), so arm C's McBylaws half runs on it. It passes as the sole-prereg bootstrap with no cite (cite-arms.mjs:103-111, :187).
- **Push approval.** Push asks for the owner's tty "y" on any protected, layer23 or frontend path (gate.mjs:552-563 askTty; :566 isProtected; :571-582 push). The prereg path is both `protected` and layer23; every frontend path above also asks.
- **Commit messages.**
  - Types feat|fix|refactor|test|docs|chore with a `(NN_name)` scope (validate-commit-msg.sh:24).
  - Any staged `*.descriptor.json` needs a `Spec-diff:` trailer unless a docs/specs file is staged too (check-spec-diff.mjs:11-14).
- **Scope check.** check-task-files applies when a src, scripts, mobile or migrations path is staged. It always allows the task file, docs/reports/reviews/task-492/ and docs/reports/lanes/ (check-task-files.mjs:52, :69).
- **Generated pages at commit.** Pre-commit runs `generate-surface-registry.mjs --check` and `rule-lists.mjs page --check` (.husky/pre-commit:38, :44).
- **Non-null assertions.** non-null-assertion-comment.logic.test.ts:24-31: any undocumented `!` in a file not on its list turns the test red, and no number is ever raised. The new files carry none, or a why comment.

**Rule lists.** Every Files path below matches a row of scripts/analysis/rule-lists.json or the exempt list (rows read from the table; the exempt list is at :255):

| Path | Row |
|---|---|
| mobile/** | mobile |
| scripts/surfaces/** | surfaces (frontend globs) |
| src/lib/** | api-lib, surface-importers, compute-import |
| src/app/api/parcels/lookup/types.ts | api-lib, storage, compute-import |
| src/tests/** | tests (src/tests/surfaces also surfaces) |
| docs/specs/02-web-admin/** | specs-web-admin |
| docs/specs/03-mobile/** | specs-mobile |
| docs/specs/00-architecture/** | queue-records |
| prereg-MF-*.json and docs/reports/panels/** | panel-records |
| props/*.mobile.json, the two 127 pages, rule-lists-by-kind.md | exempt |

Unmatched: none (by reading; `rule-lists.mjs resolve` was not run).

**Conflicting open cards** (Files lines grepped in backlog/tasks):
- task-491 (LATER, LANE-REPORT, MF-108) shares ReportBinding.tsx, surface-conformance.logic.test.ts, reportScreens.golden.test.ts, Spec 135, Spec 136 and rule-lists-by-kind.md.
- task-493 (LATER, untracked) rewrites Spec 135 line 17 and regenerates 136.
- task-287 holds the web loading mode; its card has no Files line.
- No compute-worker card was found by path (UNVERIFIED).

## 3. The change, in build order

**Shared limits**
- No migration, database step, new route, new library or new setting.
- No timing literal outside buildAnimation.ts.
- BuildAnimation.tsx is maths-free (report-no-maths scans it): every subtraction, number parse, digit formatting and transform string comes from the pure library buildFrame.ts.
- Daylight report-* classes only.
- 44 px on every press.

**Step 0. The operator's one look at the playing mock (no commit; fe.48).**
- The mock is ~/Buildo-scratch/lanes-20261203/mock-animation/loading-animation-mock.html (97,504 bytes, 2026-12-03 09:23). It is built separately and is never copied into the repo (126:79).
- It is a look, not a GO (RR-0696 item 11; RR-0704 item 3).
- The lane does not wait for it for commits P, C1, C2 and S.
- **"The phone wiring" is commit W.** W is the first commit that makes a homeowner's phone play the animation: useParcelLookup.ts, ReportBinding.tsx, ReportPageHost.tsx, [parcelId].tsx, the content keys and the props goldens. W starts only after the look.
- His words, if any, go into W as a dated note (Spec 100 §4). If he changes the stops or the scales, commit D lands first: buildAnimation.ts and S4/S10 change together.

**P. The prereg** (alone with the task file): see §6.

**C1. The pure frame library (phone only, new file mobile/src/lib/buildFrame.ts).**
- elapsedAt(now, mark): never below 0.
- frameOf(t, view): composes the camera transform string from camAt, which option is up (optionAt, turnStart), the label's enter and exit times, the by-law card index into ROLL then SETTLED, and the cover, ready and open times from marks().
- counterAt(t, turn, targetText):
  - parses the server's figure text ("2,670") into a number for motion only (RR-0704 item 2);
  - returns rolling digits from rollerAt while not landed;
  - returns `{ rest: targetText }` once landed, which is the server text verbatim;
  - returns no landing when the number arrives after the turn ends (RR-0669) or never arrives (RR-0580).
- It imports buildScene.ts and buildAnimation.ts only and types no table number (the S9 form).
- buildScene.ts is untouched, so S9's count pin holds.

**C2. The one new component and its registration (RR-0532 W8 A; Open Question 1).** New file mobile/src/components/surfaces/BuildAnimation.tsx, a binding module owned by binding_mobile_report, archetype REPORT.

What it draws:
- It renders only through its own COMPONENTS table. The keys equal mapping.mobile.REPORT; per Open Question 1 that is the current ten plus react-native-svg's SvgXml.
- The city and the model are SvgXml of cityLayer() (cached) and modelSVG(...).
- The turntable angle, camera and pieces come from buildFrame.
- The option label shows the label and title text (props, server strings) and the counter: "Finding the max build…" while rolling, the server value and unit at rest.
- The by-law card shows id and title (props, server data).
- The cover shows the bpr mark (BUILD_BPR_MARK), the wordmark, the report name, the address, eight rows (label, title, value, unit, or "Not yet evaluated" or "Finding the max build…") and thumbnails (thumbSVG via SvgXml).

How it runs:
- requestAnimationFrame draws at t = elapsedAt(Date.now(), startAt) (a buildFrame call).
- It cancels the frame on unmount.
- It requests no frames in the background (AppState) and resumes at now − mark.
- Under reduceMotion it starts no loop and draws the still cover, calm() (DEMO:977; RR-0668 Q7).
- The stage is `accessibilityRole="image"` with one content label (DEMO:275).
- It never gates anything (Spec 99:101). The gate stays the hook's 250 ms clock (useParcelLookup.ts:138); TICK_MS is not changed.

Registration:
- bindings.json:
  - modules gains `{ path: mobile/src/components/surfaces/BuildAnimation.tsx, platform: mobile, archetypes: [REPORT], owner: binding_mobile_report, exports: [BuildAnimation] }` after :27;
  - mapping.mobile.REPORT gains "SvgXml" (:82).
  - The $comment line (:2, 15,615 characters) is NOT edited.
- SurfaceRenderer.tsx imports SvgXml from react-native-svg (:21) and adds it to COMPONENTS (:29), so its table still equals the union of mapping.mobile SEARCH, REPORT and LIST (C-8m).
- binding_mobile_report.descriptor.json owns.components gains the file (:29-32). The census mobile-product.json entry for binding_mobile_report is copied byte-equal.
- No new library (react-native-svg 15.16.0 is in mobile/package.json:62).

**S. The server's story member (one source for names and by-law ids; RR-0704 item 1, RR-0579).**
- core.ts viewOf (:400-403) gains, beside paced and href, `story`:
  - `options`: eight {label, title} read from ctx.content.page option.oN.label and option.oN.title, in key order o1..o8 (report-presentation.json:376 on). There is one home; no value is copied (fe.41).
  - `bylaws`: {roll, settled} from build-card.ts (14 and 4).
  - `ready`: {name, rest}. name is the content page.title; rest is the filled ready text after the name. Both are cut from the existing ruled sentence, which is unchanged (`checked.ready.text` stays as built).
- The tree is not changed: buildChecked, checkedProblems and report-tree.schema.json are untouched (FE-35's tree contract unchanged).
- types.ts CheckedViewSchema (:198-214) gains the strict `story` object. mobile/src/lib/schemas.ts CheckedViewSchema (:435-446) gains it as optional, so an older server parses to undefined.
- The contract whitelist (contract_parcels_lookup.descriptor.json:175-189) gains the new member names, with the count in the parity why (:666). census/contracts.json is copied equal.
- core.ts stays at zero report-no-maths findings: no `+` (template literals), no slice arithmetic (the string API only).
- Spec 126 §11a.7 dated note: a new line after :869, the MF-62 follow-up form. Operator words RR-0704 item 1 and RR-0579 verbatim; FE-35 register. Prior text kept.

**D. Only if the look changes them:** buildAnimation.ts BUILD_STOPS / BUILD_CAMERA, with S4 and S10 in buildScene.logic.test.ts in the same commit.

**W. The phone wiring (after Step 0).**
- **useParcelLookup.ts useReportScreen:**
  - story = playsStory(data.lotForm, remembered) && !reduceMotion;
  - storyDone = !story || elapsed ≥ marks().STORY_MS;
  - `running` continues until storyDone;
  - `ready` also needs storyDone (View report never before STORY_MS; RR-0578, RR-0517);
  - returns startAt (the mark) and story.
  - The give-up of 60 s is unchanged (> 38,770). No new typed number: STORY_MS is read from the table.
- **ReportBinding.tsx:**
  - storyRows(view): per option, the summary item.label, title, value and unit texts by role, and pending by isPending (RB:67). It is pure and reads by role and kind, never by name.
  - reportScreenState: ScreenSignals gains storyDone.
  - checkedProps: done lines carry the dim class, so the wheel dims finished checks (RR-0517). The ready line becomes two Texts: `checked.story.ready.name` (brand class, then the ™ key) and `checked.story.ready.rest`. When a view has no `story` (an older server), the existing single line stays.
  - SCREEN_CONTENT_KEYS (:564) gains the new keys.
  - The stale comment at :475 is corrected.
- **reportPage.ts:** the stage, label, card, cover and dim classes (Daylight report-* only).
- **ReportPageHost.tsx:**
  - For a story lot it draws `<Stage startAt reduceMotion options bylaws rows .../>` inside `<Boundary>` above the SurfaceRenderer tree. These are its COMPONENTS entries BuildAnimation and ErrorBoundary, which needs Open Question 1.
  - On a throw, the existing ErrorBoundary (mobile/src/components/ErrorBoundary.tsx, unchanged) shows its own failure view in the stage's place. The lines and the end area stay (fe.54).
  - The stage unmounts on error, give-up, miss and view.
- **[parcelId].tsx:** passes remembered and lotForm through to the hook, and the story signals to the host.
- **Content:** mobile_parcel_detail.content.json gains five keys, each with no digit:
  - "Finding the max build…" (RR-0519 item 1);
  - "Not yet evaluated" (RR-0669 A, RR-0575 item 3);
  - the stage's screen-reader label (DEMO:275);
  - "MaxBLD" (RR-0534);
  - "™" (DEMO:315).
- The slice is regenerated (`node scripts/surfaces/emit-mobile-surfaces.mjs --write`).
- The five loading props goldens (checking, holding, ready, error_lines, miss_lines): their `checked` member is rewritten by `npx tsx scripts/surfaces/report-page-capture.ts`, and their `props` member is regenerated from checkedProps (the task-480 d8d8eb04c form). loading.mobile.json and miss.mobile.json stay byte-equal.
- p2#5: single quotes at reportChecked.behaviour.test.tsx:390 (test only).
- Spec 100 §4 dated note: the story on the phone and his words at the look.

**N. Notes and regenerated outputs.**
- Spec 135 FE-05 dated note inside the row (135:27): the roller reads the server figure for motion only and rests on the server text. RR-0704 item 2 verbatim; BuildAnimation.tsx scanned at zero.
- Spec 90 dated note after :39: react-native-svg on a JS frame clock, because reanimated is a shim (metro.config.js:9-15).
- Spec 99 dated note at Layer 5 (:101): the frame clock is not a SharedValue and never gates.
- Regenerated: Spec 136 and surface-rule-map.json (`node scripts/surfaces/generate-surface-handbook.mjs --write`), rule-lists-by-kind.md (`node scripts/analysis/rule-lists.mjs page --write`), the 127 pages (`node scripts/violations/generate-surface-registry.mjs --write`), and the system map (`npm run system-map`, because new files carry Spec 135/126 SPEC LINKs; precedent 884ce675b).

**Not built:**
- The web loading mode (task-287). sampleScene.ts stays a drifting port of the phone rows; the card says so.
- The compute phases and the worker (own card).
- Any database step.
- The heart and footer date on the stage.
- Demo chrome: Replay, Skip, calm box (RR-0176, RR-0518 item 2).
- Any text with no source (fe.48).

## 4. Tests first: red, then green

**How red is shown.**
- Web tests: a refused commit attempt with only the test file and the task file staged. The pre-commit related run fails; it is saved as docs/reports/lanes/<date>/mcapp492/<step>-red.out.
- Phone tests: pre-commit runs no jest (.husky/pre-commit). Red is shown as the task-481 F8 form: `npm --prefix mobile run test:ci -- --coverage=false <one file>` on the parent, saved to <step>-red.out. The whole phone suite runs only through the hooks (pre-push) and the push station.
- If red cannot be shown for a case, the lane STOPS. It never drops a case (08:500).

**C1. mobile/__tests__/buildFrame.logic.test.ts (new; red = module absent). 10 cases, fixed.**
- F1: elapsedAt is never below 0 and equals now − mark.
- F2: the option up at t equals optionAt for 8 options, in order.
- F3: the label enters and exits within each turn.
- F4: a null target: the counter never rests and never repeats within a turn.
- F5: a target "2,670" present all turn: it lands at landAt and then returns `{rest: "2,670"}` verbatim.
- F6: a target arriving after the turn ends: no landing (hand-off).
- F7: a passed target rolls down.
- F8: a non-figure text ("Not yet available") gives no target.
- F9: the by-law index walks 14 roll then 4 settle.
- F10 (guard, red on a planted copy): the file types no number of the timing table.

**C2.**
- mobile/__tests__/buildAnimation.behaviour.test.tsx (new; fake timers and a requestAnimationFrame spy; red = module absent). 6 cases:
  - BA1: the frame is cancelled on unmount.
  - BA2: Reduce Motion requests no frame and draws the still cover with all eight rows.
  - BA3: the stage is role image with one label.
  - BA4: the resting counter text equals the server text verbatim.
  - BA5: in background no frame is requested; on active, t = now − mark.
  - BA6: "Not yet evaluated" shows at a pending option's turn end with the page in.
- surfaceRenderer.smoke.test.tsx, SR1: an SvgXml node renders through COMPONENTS. Red: "unmapped component".
- surface-conformance.logic.test.ts:
  - :862 the module list gains BuildAnimation.tsx;
  - :872 REPORT extras become ['Svg','SvgPolygon','SvgLine','SvgXml'];
  - C-8m holds on BuildAnimation.tsx.
  - Red: the pins committed before the module exists ("C-3 module ...: missing").
- Guards: report-no-maths, with BuildAnimation.tsx scanned at zero findings (its existing planted cases prove the scan), and C-3.

**S.**
- src/tests/surfaces/report-checked.logic.test.ts. 4 cases (red on the parent: no `story`):
  - CS1: story.options equals the 16 page texts in o1..o8 order, both houseplexes included.
  - CS2: story.bylaws equals BUILD_CARD_ROLL and BUILD_CARD_SETTLED.
  - CS3: `${name} ${rest}` equals checked.ready.text, name equals page.title, and ready.text is unchanged.
  - CS4 (guard): buildTree's checked carries no story; report-tree.schema.json is unchanged.
- mobile/__tests__/useParcelLookup.test.ts, SP1: the phone schema keeps `story` (red: stripped).
- Guards that must stay green: parcel-lookup-gate.infra.test.ts:704-706 (the strict parse) and consumer-parcel-lookup.infra.test.ts:140-153 (census equal, whitelist count).

**W.**
- mobile/__tests__/reportChecked.behaviour.test.tsx. 11 cases, each red on the parent (no story gate):
  - W1: page early: the ready line at T_READY, View report at STORY_MS and not before.
  - W2: page during the cover: rows fill, View report at STORY_MS.
  - W3: page late (after STORY_MS): holding shows and rows read "Finding the max build…"; on arrival the ready line and View report appear together.
  - W4: option pending: "Not yet evaluated".
  - W5: error or give-up: the stage is removed; error and Try again show.
  - W6: Try again: the still cover and holding, then ready.
  - W7: miss mid-story: the stage unmounts; the centred no-report screen shows.
  - W8: Reduce Motion: the still cover, all lines, no story gate.
  - W9: a semi lot and a stored lot get no stage.
  - W10: a throw in the stage is caught; the lines and the end area stay.
  - W11: the ready line is name (brand) plus rest.
  - p2#5 is a quote fix with no case change.
- mobile/__tests__/reportScreen.mount.behaviour.test.tsx. 3 cases (red): a story lot mounts the stage; a semi lot does not; a stored or cached lot does not.
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx. 2 cases (red): View report never before STORY_MS under an isFetching toggle; the gate reads no frame value.
- mobile/__tests__/useParcelLookup.test.ts. 3 cases (red) beside SP1: the story gate; a remount resumes from the kept mark; Reduce Motion skips the story gate.
- mobile/__tests__/reportScreens.golden.test.ts:
  - T1 against the re-captured props;
  - the ready end-area pin (:161) becomes the name, rest, open, dates keys;
  - the content-ref pins (:132-140) gain the new keys.
  - Red: the old pins on the new binding.
- src/tests/surfaces/build-animation-content.logic.test.ts (new). 3 cases:
  - BC1: no digit in the five new keys (red on a planted digit).
  - BC2: SCREEN_CONTENT_KEYS and the slice carry them (red).
  - BC3: the not-evaluated key reads "Not yet evaluated", never "Not yet available" or "Not yet estimated" (red on a planted copy).
- surface-conformance.logic.test.ts: MOBILE_HOSTS (:801) and mapping.mobile.REPORT_HOST gain BuildAnimation and ErrorBoundary. C-8m on ReportPageHost (red before the host edit).
- Guards: report-mobile.logic.test.ts (13 goldens, checked equals the core) and nav-by-route.logic.test.ts.

**Unedited guards (green before and after).** reportPage.behaviour, semiQuestionPage.behaviour, report-failure.logic, non-null-assertion-comment.logic, buildScene.logic (unless D), build-card.logic, lotForm.test, report-page.logic, web-daylight.logic, handbook-rule-map.logic.

## 5. Gates each commit meets

- **Every commit:** `Task: task-492` (check-backlog-task.mjs); a type and scope per validate-commit-msg.sh:24; every staged path on the Files line (check-task-files.mjs).
- **P:** the prereg and the task file only (the task file moves LATER → RUNNING). No FE id in the message. Arm C McBylaws half: the sole-prereg bootstrap (cite-arms.mjs:187). No McFrontend trailer is needed: no frontend path is staged.
- **C1:** phone files only. Not frontend, so arm C does not run. The hook runs no phone test; red and green go to out files.
- **C2, S, W, N** stage frontend paths, so each needs:
  - `McFrontend-Task: MF-111`;
  - prereg-MF-111-1.json in the parent tree (P);
  - docs/reports/panels/MF-111.json (arm P; committed in C2, the first frontend commit; `output` reads "OUTPUT review owed ..." in the MF-109 form);
  - only FE ids from rules[] in the message.
- **Descriptor commits:** C2 and S stage descriptors and carry `Spec-diff:` (or stage the spec note in the same commit; S does).
- **Arm Q:** the MF-111 row is present with Next free id MF-112 (orchestrator O1).
- **Push:** the owner's tty "y" (gate.mjs:566-582) because of the prereg (protected, layer23) and the frontend paths. The station runs the gate in --ci (no tty).

## 6. Ordered commits

- **O1. Orchestrator, on the board, before launch (decision 4):**
  - (a) commit the task-492 card (untracked now);
  - (b) through the backlog CLI, replace its first "Files:" line with the Files line below (check-task-files reads the first);
  - (c) the queue heading MF-111 "MaxBLD mobile app: the phone loading animation for detached lots (task-492) — RUNNING" after MF-110, and .cursor/MCFRONTEND-QUEUE.md:5 first value → MF-112 with an M-246 dated note;
  - (d) the plan review (integration, reality-check, regression, FOLD-CHECK, a separate grounder), then the launch gate. The OPT label goes on only after that (RR-0695).
- **Step 0. The look** (any time; W waits for it).
- **P.** prereg-MF-111-1.json in the prereg-MF-109-1.json shape:
  - round = the next free round at claim (mkdir in ~/Buildo-scratch/ids; round-230 is the newest taken);
  - task MF-111;
  - rules ["FE-05","FE-18","FE-31","FE-33","FE-35","FE-36","FE-41","FE-54"] (all RULED, 136);
  - rulings = §1;
  - expected_tests = §4;
  - expected_other_moves: the five loading props goldens, the slice, the 127 pages, Spec 136 and the rule map; "no by-law, lot-size or engine move";
  - totals copied from the newest prereg and named in $comment; no block copied from another prereg's moves.
  - Message: `docs(135_mcfrontend_decisions_register): MF-111 prereg 1, committed alone with the task file (task-492)`.
- **C1:** `feat(90_mobile_engineering_protocol): ...`. Red first (§4).
- **C2:** `feat(126_maxbld_surface_standard): ...`, with panels/MF-111.json. Red first. **Needs Open Question 1.** Station after.
- **S:** `feat(126_maxbld_surface_standard): ...`, with the Spec 126 note. Red first. src/app/api is on this commit, so the security items apply in review. Station after.
- **D** (only if the look changes the rows).
- **W:** `feat(100_mobile_parcel_cost_tool): ...`. Red first. Starts after Step 0. Station after.
- **N:** `docs(135_mcfrontend_decisions_register): ...`. Regenerated files in the same commit. Station after.
- **Review:** the review inputs, a separate grounder, TRIAGE.md, and fixes if any.
- **Close:** records only. The task file goes to BUILT with evidence. On a test-only skip, the "Review round" line goes only in this closing commit (MD item 37). No queue edit by the lane.

**Standing lane rules:**
- The lane merges no other lane and not the board. The orchestrator makes board merges into the lane (137:154).
- On a test-only skip, the round line goes only in the closing commit.
- The phone suite runs through the hooks and the push station only.
- mobile/node_modules must be the link to the board's packages. pre-push stops at mobile-typecheck without it (CLAUDE.md item 5, dated 2026-11-24).
- The station runs after each large commit (137:154).

## 7. Generated outputs and the integration check

**Generated, with generator commands:**

| Output | Command |
|---|---|
| mobile/src/generated/surfaces/mobile_parcel_detail.json | `node scripts/surfaces/emit-mobile-surfaces.mjs --write` |
| props `checked` member | `npx tsx scripts/surfaces/report-page-capture.ts` (props member from checkedProps) |
| Spec 136 and surface-rule-map.json | `node scripts/surfaces/generate-surface-handbook.mjs --write` |
| rule-lists-by-kind.md | `node scripts/analysis/rule-lists.mjs page --write` |
| 127 registry and review queue | `node scripts/violations/generate-surface-registry.mjs --write` |
| 00_system_map.md | `npm run system-map` |

census/mobile-product.json and census/contracts.json are hand-copied equal to their descriptors (consumer-parcel-lookup.infra.test.ts:140-141; C-3 at surface-conformance.logic.test.ts:186-191).

**What imports or pins what this plan changes, and which turn red:**
- SurfaceRenderer COMPONENTS and bindings.json: surface-conformance :862, :872 and C-8m (red, updated in C2); surfaceRenderer.smoke; reportScreens.golden T4; report-mobile.logic :68-72; report-no-maths module scan (guard).
- core.ts viewOf: report-checked.logic (red, CS1-CS3); report-mobile.logic :47-50 (red until the props `checked` is re-captured, same commit); parcel-lookup-gate.infra :704-706 (red if types.ts lags); readFastChecked lookup-flow.ts:45-56 (behaviour: null checked if types.ts lags).
- The contract whitelist: consumer-parcel-lookup.infra :140-153 (red if the count or the census lags).
- checkedProps / reportScreenState: reportScreens.golden, reportChecked.behaviour, gateStability, report-failure.logic (guard), report-page-capture.ts.
- useReportScreen: mount, gateStability, semiQuestionPage.behaviour (guard), useParcelLookup.test.
- The content keys: build-animation-content.logic (new), reportScreens.golden :132-140, the slice --check in surface-validate S-gen.
- MOBILE_HOSTS / REPORT_HOST: surface-conformance C-8m (red, W).
- non-null-assertion ceiling: no new `!` (guard).
- Spec edits: handbook-rule-map.logic (if 136 is not regenerated), and `rule-lists.mjs page --check` and `generate-surface-registry.mjs --check` at pre-commit.

## 8. Size, conflicts, risks

**Size** (non-exempt diff characters, estimated from real file sizes; UNVERIFIED until measured):

| Part | Files and estimates | Total |
|---|---|---|
| Part 1 (P, C1, C2) | prereg ~8,000 (MF-109 is 7,821); panel ~3,000 (MF-109 is 2,762); buildFrame.ts ~7,000; its test ~8,000; BuildAnimation.tsx ~14,000; its test ~11,000; SurfaceRenderer ~1,500 (13,593-char file); smoke ~2,500; bindings.json ~2,000 (lines :26-27 about 300; :82 about 200); binding descriptor plus census ~3,000; surface-conformance ~5,000 (:862 is 709 characters) | ~65,000-70,000 |
| Part 2 (S, W, N) | core.ts ~4,000; types.ts ~1,500; schemas.ts ~1,200; contract plus census ~5,000 (why line 784); report-checked test ~4,000; ReportBinding ~10,000 (45,278 file); reportPage ~2,500; useParcelLookup ~4,000; host ~4,000; [parcelId] ~1,200; content plus slice ~1,500; phone tests ~27,000; content test ~4,000; specs ~10,000 (135:27 is 1,458 chars, so the row diff is ~3,700; 126, 100, 90, 99 notes ~1,500 each; 136 and rule map ~1,000); system map ~1,000 | ~80,000-84,000 |

Total about 145,000-155,000 in two parts, at the ceiling. Exempt and outside the count: props goldens, 127 pages, rule-lists-by-kind.md.

**Where to cut if the measured range exceeds two parts:** STOP before S. Put to the operator a split at the C2|S line: task-492 keeps P, C1, C2; S, W and N go to a successor card. That is a new card, so it is his ruling (RR-0693, RR-0700). No phase, and no third part.

**Conflicts:**
- task-491 shares ReportBinding.tsx, surface-conformance, reportScreens.golden, Spec 135/136 and rule-lists-by-kind.md. The second to fold merges the board, regenerates and re-captures.
- task-493 rewrites Spec 135:17 and 136. This plan edits only 135:27, so regenerate at the fold. If task-493 lands first, phone red is shown by a refused commit instead.

**Risks:**
- SvgXml re-parses the model string every frame. The lane measures fps on a simulator: at least 30 fps, no gap over 100 ms. If that fails it STOPS and asks; Path, G, Ellipse and Circle would need an engine change and S9.
- C-8m changes are lock changes: done only under Open Question 1.
- Option names on the cover come from page texts during the turns and from summary refs once the page is in. They are identical texts from one registry.
- The cover reads "Not yet evaluated" while the opened report reads "Not yet estimated" or "Not yet available". This is as ruled (RR-0578 reading MD:2988; RR-0575 item 3).

## 9. Operator rulings and acceptance

- **Settled:**
  - names from the report (RR-0704 item 1);
  - counter motion (RR-0704 item 2, RR-0580, RR-0669);
  - the look (RR-0704 item 3, RR-0696 item 11);
  - eight options and the falling stops (RR-0609, RR-0667 item 4);
  - full length (RR-0578);
  - by-law ids (RR-0579);
  - still cover (RR-0668 Q7);
  - "Not yet evaluated" (RR-0669 A, RR-0575 item 3);
  - one new component (RR-0532 W8 A).
- **Not settled:** the drawing part and the host list (Open Question 1).
- **Acceptance mapped:**
  - DoD 1: §1.
  - DoD 2: §4.
  - DoD 3: §5 and §6.
  - DoD 4: the station pass.
  - DoD 5: Spec 126, 135 and 100 notes.
  - DoD 6: O1 and the fold under decision 4.
  - DoD 7: the close.
  - DoD 8: §3, nothing unnamed.
  - DoD 9: §1.
  - DoD 10: the close reply.
- **Walk after fold** (Release build, a never-opened detached lot): city, lift, eight options turning one way, option 6 zooming out, counters landing only on real numbers, the cover, the brand ready line, View report at about 39 s; Reduce Motion gives the still cover; a semi lot gets no stage.

Files: the 49 paths of the Files line in the card Description above (one list, kept in one place).

(The last two are touched only by commit D. The queue file is not on the line; the orchestrator writes the row.)

Operator steps:
- the look (Step 0);
- Open Question 1 before C2;
- "y" at push.

STATUS: ready

## 10. The question answered at the plan stage (RR-0708)
1. **May the phone animation use one more drawing part from react-native-svg, the library the app already has?**
   - The part is SvgXml. It would be added to the report's part list, and the report screen's host would be allowed to place the new animation and the app's existing error catcher.
   - Why it is needed: the approved animation's engine already on the board draws its city, houses and turntable as SVG text with curves, circles and groups (mobile/src/lib/buildScene.ts:151-160, :398-446). The report can draw only three SVG parts today (scripts/surfaces/_schema/bindings.json:82). The test lock lets a screen draw only listed library parts (src/tests/surfaces/surface-conformance.logic.test.ts:797, :801, :836).
   - Your RR-0532 W8 A (MORNING-DECISIONS.md:2747) approved "the animation as one new component". It did not approve a new drawing part. Spec 126:75 says a new component kind is your ruling.
   - Recommendation: yes. It adds no library, keeps the engine you will see in the mock unchanged, and is limited to the one animation file.
   - If you answer no, the engine must be rewritten into the three existing parts, and curves and circles cannot be drawn exactly. That is a larger card.

Answer: yes. RR-0708, operator, verbatim: "yes to all." The question was put to him in the same reply with the planner recommendation of yes (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, RR-0708; the orchestrator reads yes to all as covering it and has told him so).

## 11. UNVERIFIED (the planner could not confirm these by reading)
- The real diff sizes of both parts (§8); nothing was measured on a plan branch.
- That SvgXml in react-native-svg 15.16.0 renders the engine strings at 30 fps or better on the phone, and under jest-expo.
- Which whitelist names the `story` member adds that are not already present (label and title are present at contract_parcels_lookup.descriptor.json:165-189); the exact new count.
- That no other test compares a whole view.checked with toEqual (report-checked.logic.test.ts was read only in part).
- That report-fields.mjs --check and report-schema.mjs --check (.husky/pre-commit:35, :42) do not move when the view gains `story`.
- How the props member of the five loading goldens is regenerated (the capture carries it over, report-page-capture.ts:13-15; the task-480 commit says "regenerated from the binding" with no named command).
- Whether a compute-worker card exists with useParcelLookup.ts or lookup-flow.ts on its Files line (none found by path).
- That `rule-lists.mjs resolve` on the Files line exits 0 (matched by reading the table only).
- The next free round id at claim time.
- That the no-lotForm default of playsStory (lotForm.ts:77, "no lotForm plays") still holds when the fast answer carries lotForm null for an older server.

## 12. Folds of plan review round 1 (grounder Marsh-Rule-T6)
These folds are part of the plan. Where a fold says replace, delete or correct, the fold text stands and the earlier sentence it names does not. Where it says add, the text is added to the section it names.

F1. Answers plan-compliance-mobile-99-p2#1, plan-compliance-ms-1#3, plan-ux#1, reality-check#2, regression#2, regression#10, integration#11. Section 3 (C2 and W). Replace the single line "story = playsStory(data.lotForm, remembered) && !reduceMotion;" and the host sentence "For a story lot it draws ..." with: "The hook returns two flags. plays = checked !== null && checked.story !== undefined && playsStory(checking.data?.lotForm, remembered): it says the lot has a stage and it is true under Reduce Motion. story = plays && reduceMotionRead && !reduceMotion: it alone holds View report to STORY_MS. The host mounts the stage whenever plays is true and passes reduceMotion; under Reduce Motion the stage starts no frame loop and draws the still cover, all eight rows, and the existing hook rule is kept (lineElapsedMs is MAX, one announcement of checked.summary, View report waits for min_ms as reportChecked case C8). useReduceMotion starts false and settles asynchronously: until the first read has settled the stage requests no frame and story is false, so a Reduce Motion user never sees a frame or a held button. Add BA2b (reduceMotion flips true after mount: the loop is cancelled and the still cover shows) and one useParcelLookup case for the unsettled first read." Search phrase: mounts the stage whenever plays is true and passes reduceMotion

F2. Answers reality-check#1, regression#3, plan-error-paths#2, integration#4, integration#11. Section 3 W and section 4 W. Add: "The form and the story member come from the fast read (checking.data), never from report.data (undefined on a first visit). A lot with lotForm null keeps the committed default (playsStory(null) is true, lotForm.ts) but plays only when checked.story is present, so an older server, a stored lot and a cached lot (checked null) behave exactly as today. The existing reportChecked, reportScreen.mount and useParcelLookup cases carry a CHECKED fixture with no story and so are not re-timed: the lane runs them unedited at W and any case it must edit is named in W with a dated note. Add one case: a story lot whose fast read carries no story member shows the lines and View report at min_ms as today; add one case: a semi lot with only the fast read in has no stage at t=0." Search phrase: plays only when checked.story is present, so an older server

F3. Answers reality-check#3, regression#1, plan-ux#4, plan-error-paths#1, plan-error-paths#4. Section 3 C2 and W; Files line (add mobile/src/components/ErrorBoundary.tsx and its phone test). Replace "On a throw, the existing ErrorBoundary (...unchanged) shows its own failure view in the stage's place" with: "The stage fallback draws nothing and logs. This follows fe.54 (the lines and the end area stay, so the screen is not blank) and the operator's own pattern that an absent picture leaves only the space out (protected-paths.json dated note 2026-11-10: just the photo space should not show). ErrorBoundary.tsx gains one optional prop fallback; when it is given (null allowed) the boundary draws it instead of the full-screen card and the message is logged by the existing componentDidCatch only; with no prop the boundary is unchanged for every other screen. The host wraps the stage in the boundary with fallback null and a key of the attempt mark, so Try again or a second attempt after give-up draws the stage again. The frame body in BuildAnimation runs inside try/catch that calls logError, sets a failed flag and returns null (a boundary cannot catch a throw inside a frame callback); the render does no computation. W10 plants a throw in the render and BA1b plants a throw inside the callback; both assert no Something went wrong text and no error message on screen, the lines and View report still arrive at min_ms, and a second attempt remounts the stage." Search phrase: The stage fallback draws nothing and logs

F4. Answers integration#9, regression#4. Section 3 W (reportScreenState, storyDone). Add: "ScreenSignals gains storyDone as optional; an absent storyDone reads as done, so report-failure.logic ROWS and the golden :185 base signals stay green unedited. In the hook storyDone = !story || linesFull || an ending || elapsed >= marks().STORY_MS, so after an error or Try again View report never waits for an animation that is no longer on screen. Add one reportScreenState row: storyDone false with the page in gives checking, true gives ready." Search phrase: an absent storyDone reads as done, so report-failure.logic

F5. Answers plan-compliance-mobile-98#1, plan-compliance-mobile-99-p1#1, plan-compliance-ms-1#1, plan-compliance-plan-protocol#1, plan-compliance-surface-136#3, reality-check#4, regression#5, integration#13. Section 9, section 10 and C2. Replace "Not settled: the drawing part and the host list (Open Question 1)" with: "Settled on the orchestrator's reading: RR-0708 operator, verbatim: yes to all. The question about SvgXml was put in the same reply with the planner recommendation of yes; the ruling text does not name SvgXml and the file records Reading (mine, not a ruling): yes to all also covers the SvgXml part. The orchestrator acts on that reading and has told the operator. The widening is limited to the REPORT part list (SvgXml) and the host list (BuildAnimation, ErrorBoundary) and is not limited to one file by the lock alone, so C2 adds a lock that SvgXml is imported only in BuildAnimation.tsx and SurfaceRenderer.tsx. C2 carries the RR-0708 words verbatim, with that reading line, in a Spec 126 dated note. The module's COMPONENTS table carries all eleven REPORT keys (the ten current plus SvgXml) imported from react-native, react-native-safe-area-context and react-native-svg, and the unused ones are marked in a why comment so lint stays green." Search phrase: Settled on the orchestrator's reading: RR-0708 operator, verbatim

F6. Answers integration#5, plan-security#2, regression#6. Section 3 C1 and C2. Add: "buildFrame.ts wraps each engine string in an svg root before it reaches SvgXml: svg viewBox 0 0 PHONE_VIEW.W PHONE_VIEW.H around cityLayer and modelSVG (thumbSVG already has its own root and is used as is), because the parser keeps only the last top-level element. Add test F11: the wrapped model string parses and contains the disc, plinth, lot and shadow layers. Add guard BA7: every xml value passed to SvgXml in BuildAnimation.tsx comes from buildFrame (cityLayer, modelSVG or thumbSVG) and no props or content value is concatenated into it (a planted copy goes red); fe.62 refusal of raw svg in page rows stays stated." Search phrase: wraps each engine string in an svg root before it reaches SvgXml

F7. Answers integration#1, integration#2, integration#7, integration#8, integration#15, regression#8. Section 4 and 7 (re-pins). Add: "Every re-pinned line is named: surface-conformance.logic.test.ts :427 (18,8,37 becomes 19,8,37, dated note), :862 (module list), :872 (REPORT extras plus SvgXml), :801 (MOBILE_HOSTS) and :916 (the host non-library count 4 becomes 6; the seat wrote :919, read at :916 at the board head); reportScreens.golden.test.ts :262 (REPORT list plus SvgXml), :132 (derived refs: checked.ready.text is no longer referenced once the ready line is name plus rest, so the pin gains checked.story.ready.name and checked.story.ready.rest), :161 (the end-area keys) and the kids pins unchanged; src/tests/fix-tune.logic.test.ts :81 (95 becomes the new count), :84 (the last-three pin) and the slice(77,81) pin, each with a dated note in S. Add a layout note: the stage never pushes View report below the nav shell on a small phone and the host keeps the scroll plus pinned end layout. The task-491 merge list names :427, :262, :916 and :132 as well as :862, :872." Search phrase: Every re-pinned line is named: surface-conformance.logic.test.ts :427

F8. Answers integration#2, integration#6, plan-compliance-ms-1#5, plan-compliance-step-132#6, integration#9. Section 0 and section 6 O1(b). Replace O1(b) and the section 0 claim that every code commit is refused with: "The card Files line is already in place (49 paths); O1(b) is dropped. The orchestrator adds these paths to that line before launch: src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-failure.logic.test.ts (only if an edit proves needed), docs/reports/policy/policy-ledger.json, mobile/src/components/ErrorBoundary.tsx, its phone test mobile/__tests__/ErrorBoundary.behaviour.test.tsx, src/tests/property/buildFrame.property.test.ts, and mobile/__mocks__/react-native-svg.js only if the jest fallback of F11 is needed." Search phrase: The card Files line is already in place (49 paths)

F9. Answers integration#6. Section 3 C2 and section 5. Add: "C2 adds a row to docs/reports/policy/policy-ledger.json: rule chk3-new-component, item mobile/src/components/surfaces/BuildAnimation.tsx, ruling MD:2026-11-26:2747 (RR-0532), quote: W8 A (isnt it almost already built (34 characters, above the 12 minimum; RR-0708's yes to all. is 11 and is not used). The C2 message carries an Operator-Ruling trailer with that ruling id (never M-246). Precedents are the PageTableBinding, WallBinding and OpeningBinding rows. mobile/src/lib/buildFrame.ts and the tests are not matched by chk3." Search phrase: ruling MD:2026-11-26:2747 (RR-0532), quote: W8 A

F10. Answers integration#10. Section 3 W. Replace "their props member is regenerated from checkedProps" with: "report-page-capture.ts carries props over unchanged (props: old(name).props), and no command writes it. The lane writes the five props members with a one-off script saved under docs/reports/lanes/<date>/mcapp492/ that calls checkedProps on each golden's checked view, and T1 (reportScreens.golden.test.ts :120) proves the result. It touches checking, holding, ready, error_lines and miss_lines only." Search phrase: carries props over unchanged, and no command writes it

F11. Answers reality-check#9, regression#11. Section 6 (order) and section 8 Risks. Replace the simulator fps sentence with: "Ordered step M, before commit W and after C2: the lane measures the frame rate on a device Release build on a never-opened detached lot (the city string is cached and the thumbs are static, so only modelSVG is re-parsed per frame), at least 30 fps with no gap over 100 ms, and saves the numbers to docs/reports/lanes/<date>/mcapp492/fps.out. W does not start without them. If the measure fails the lane STOPS and asks: Path, G, Ellipse and Circle would need an engine change and S9. If SvgXml cannot render under jest-expo the lane adds a mock at mobile/__mocks__/react-native-svg.js (named on the Files line) and says so in the C2 note." Search phrase: Ordered step M, before commit W and after C2

F12. Answers plan-compliance-inc-1#1, plan-compliance-mobile-98#3, plan-compliance-mobile-99-p1#2, plan-compliance-ms-1#2, plan-compliance-plan-protocol#3, plan-compliance-step-132#1, reality-check#10. Section 8. Replace the Total line and the cut paragraph with: "Estimate, not measured (the card asks for the measured size; a read-only planner cannot produce it): about 145,000-155,000, above the card band of 110,000 to 140,000, and the buildFrame and BuildAnimation estimates are low (task-481 Phase A engine code was 53,293 diff characters), so a 10 to 15 percent overrun passes 160,000. The source of 160,000 as a ceiling is not in the repo specs (UNVERIFIED); the stop line is the card's 140,000 until the operator names another. HARD STOP: after C2 the lane measures the Part 1 diff characters with git diff --stat on the lane branch and saves the figure; if Part 1 plus the Part 2 estimate (at least 81,000) exceeds 140,000 the lane STOPS before S and puts the C2|S split to the operator (S, W and N to a successor card, his ruling under RR-0693). No third part. The F3, F6 and F9 additions are inside these estimates." Search phrase: HARD STOP: after C2 the lane measures the Part 1 diff

F13. Answers regression#7. Section 3 W and Not built. Add: "The Spec 100 section 4 note also carries the task-481 F16 item: the pre_ms and started_at note deferred from Phase A. The animation does not answer or hide the ten-second search wait (RR-0578 keeps the animation to its length; the wait is its own card, RR-0668), and the plan says so in that note." Search phrase: the task-481 F16 item: the pre_ms and started_at note

F14. Answers plan-compliance-step-132#5, plan-ux#2, reality-check#5, reality-check#6, reality-check#11. Section 3 C2 and content. Replace the cover row text list and the five-key list with: "Cover rows read the label and title (story.options), then the value and unit from the page when it is in, and Not yet evaluated (RR-0669 A, RR-0575 item 3; the same words stand in report-presentation status text) when no number is in, including while the page is still out at the cover. Finding the max build is the running counter's label only (RR-0519 item 1), the digits roll under it, and no unit shows until the counter rests. storyRows is empty while the view is null and the stage keeps showing with the page in and storyDone false. Four content keys, each with no digit: Finding the max build, Not yet evaluated, MaxBLD (RR-0534) and the trade mark sign (RR-0534 pasted reference). The stage screen-reader label and the by-law card header are not built until ruled (PILE)." Search phrase: Finding the max build is the running counter's label only

F15. Answers plan-compliance-ms-1#4. Section 3 C2. Add: "Option label and title on the cover come from story.options for the whole story, never from the summary refs; the page supplies value, unit and pending only. CS1 pins story.options to the 16 page texts." Search phrase: come from story.options for the whole story

F16. Answers plan-compliance-mobile-98#4. Section 3 Step 0. Add: "RR-0704 item 3 asks for the look today: the orchestrator puts it to the operator at launch, records his words as a dated note before W, and C2 is not gated by it (the mock is not part of any phone screen until W)." Search phrase: puts it to the operator at launch, records his words

F17. Answers plan-error-paths#3, plan-error-paths#5, plan-error-paths#6, plan-compliance-step-132#3, reality-check#7, reality-check#8. Section 3 C1/C2 and section 4. Add: "elapsedAt clamps to the range 0 to marks().STORY_MS; the frame loop requests no further frame once t reaches STORY_MS and the drawn state is the cover (BA8). Add BA9 (background 5 minutes, resume: the end frame draws). C1 adds F11: a figure text the parse cannot read (empty, null, a unit inside the digits, a lone punctuation glyph) gives no target, hand-off and never a rest (the F8 behaviour); F12 and F13: a number arriving between the peak and landing, and one arriving after landing inside the turn (the digits may jump; pinned as accepted motion); F14: marks().STORY_MS is below the hook's give-up (REPORT_GIVE_UP_MS). The walk wording reads: the camera steps out during option 5's turn and option 6 holds the zoomed-out scale." Search phrase: elapsedAt clamps to the range 0 to marks().STORY_MS

F18. Answers plan-engineering-eng-all#5. Section 4 C1. Add: "src/tests/property/buildFrame.property.test.ts (fast-check is a root dependency; mobile gains no dependency): elapsedAt is never below 0 and never above STORY_MS for any input, and the roller never decreases on its rise before the peak." Search phrase: fast-check is a root dependency; mobile gains no dependency

F19. Answers plan-engineering-eng-all#6. Section 4 S. Add: "CS5: a story the strict schema refuses makes readFastChecked return checked null with the problem named (the existing path), and the route logs it; the screen then shows the lifecycle text as today." Search phrase: a story the strict schema refuses makes readFastChecked return checked null

F20. Answers plan-compliance-mobile-90#3, plan-compliance-mobile-90#6, plan-compliance-mobile-90#7, plan-compliance-mobile-99-p1#4, plan-compliance-mobile-99-p1#5, plan-compliance-mobile-99-p2#2, plan-compliance-plan-protocol#2, plan-compliance-surface-136#1, plan-compliance-surface-136#5, plan-engineering-eng-all#2, integration#14, regression#9. Sections 1, 3, 4 and 5. Add one block: "(a) Spec 99 pattern: story is a member of the fast read's existing query data (the parcel-checking entry) and startAt is the existing pick mark (PICK_MARKS), so no new store or bridge. (b) The Spec 99 Layer 5 note says: the frame clock is not a SharedValue and never gates; the hook's wall-clock storyDone, read from the table (STORY_MS), does gate View report like linesDone. (c) gateStability also asserts the stage mount does not flip with isFetching. (d) RR-0704 items 4 (Spec 135 line 17 history), 5 (phone tests at commit) and 6 (the CLAUDE.md sentence) are task-493's and are not built here. (e) The by-law ids and titles are typed reference data in build-card.ts, pinned to bylaw-provisions.json (RR-0579), carried in the checked view as data, not a node; the Spec 126 note names that source for id and title and CS2 pins them to the file. (f) Acceptance names the McFront proof suite src/tests/surfaces/mcfront-proof.infra.test.ts green at C2, S and W. (g) The S commit also runs the related-test command on core.ts as the hook does (Spec 00_engineering_standards 10.2). (h) The stage sits inside the host below the top bar and takes no inset of its own; on a tablet it is centred at the phone width; the lines and ready text stay outside the image-role node, the announcement stays Reduce Motion only, and the stage adds no press target under 44 px. (i) Line corrections: REPORT_HOST is bindings.json :84, owns.components is :29-33, and the scope check runs only when the task file is staged." Search phrase: story is a member of the fast read's existing query data

F21. Answers integration#12. Section 3 S. Add: "viewOf emits story only when the target is mobile; CS4 also pins that web, admin, pdf and the landing demo views carry no story." Search phrase: viewOf emits story only when the target is mobile

F22. Answers integration#3. Section 3 S. Add: "The contract whitelist gains exactly: story, options, title, bylaws, roll, settled, name, rest (id, label and text are already present). The count goes from 95 to 103 in the parity why (:666), fix-tune.logic.test.ts :81, and consumer-parcel-lookup.infra.test.ts :153 by reading; the lane confirms the exact number at S." Search phrase: The contract whitelist gains exactly: story, options, title

## 13. Left for the operator (not folded)
1. The stage screen-reader label wording: the demo's own text says it is not this lot, which conflicts with RR-0668 and RR-0669 (real numbers). Yes or no to this label: Building your report. Recommendation: yes; it names no figure. Rests on 136:175 (fe.48 drops wording with no source) and reality-check#5.
2. The by-law card header (the demo's Zoning By-law 569-2013 and Toronto): yes or no to leave it out and show only id and title. Recommendation: yes, leave out (the card Scope names id and title, and a digit header breaks the no-digit content rule BC1).
3. The word on the opened report for a pending option (Not yet estimated or Not yet available) against the cover's Not yet evaluated (RR-0575 item 3: the report will have not yet evaluate): yes or no to leave it to task-491. Recommendation: yes; it is a report-card word (core.ts:548 area), not this card.
4. Pre-approve the split: yes or no that if the C2 measure shows the card over 140,000 the lane stops before S and S, W, N go to a successor card. Recommendation: yes; it rests on RR-0693 (a new card only for part of a running card) and removes a wait.

Plan review round 1: 77 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-492/GROUNDER-PLAN.md; triage docs/reports/reviews/task-492/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded HARD STOP: after C2
plan-compliance-mobile-98#1 MED folded Settled on the orche
plan-compliance-mobile-98#3 MED folded HARD STOP: after C2
plan-compliance-mobile-99-p1#1 MED folded Settled on the orche
plan-compliance-mobile-99-p1#2 MED folded HARD STOP: after C2
plan-compliance-mobile-99-p2#1 HIGH folded mounts the stage whe
plan-compliance-ms-1#1 MED folded Settled on the orche
plan-compliance-ms-1#2 MED folded HARD STOP: after C2
plan-compliance-ms-1#3 HIGH folded mounts the stage whe
plan-compliance-plan-protocol#1 MED folded Settled on the orche
plan-compliance-plan-protocol#3 MED folded HARD STOP: after C2
plan-compliance-step-132#1 MED folded HARD STOP: after C2
plan-compliance-step-132#5 MED folded Finding the max buil
plan-compliance-surface-136#1 MED folded story is a member of
plan-compliance-surface-136#3 MED folded Settled on the orche
plan-engineering-eng-all#5 MED folded fast-check is a root
plan-error-paths#1 HIGH folded The stage fallback d
plan-error-paths#2 HIGH folded plays only when chec
plan-error-paths#3 MED folded elapsedAt clamps to
plan-error-paths#4 MED folded The stage fallback d
plan-ux#1 HIGH folded mounts the stage whe
plan-ux#2 MED folded Finding the max buil
plan-ux#4 HIGH folded The stage fallback d
integration#1 HIGH folded Every re-pinned line
integration#2 HIGH folded Every re-pinned line
integration#4 HIGH folded plays only when chec
integration#5 HIGH folded wraps each engine st
integration#6 HIGH folded The card Files line
integration#7 MED folded Every re-pinned line
integration#8 MED folded Every re-pinned line
integration#9 MED folded an absent storyDone
integration#10 MED folded carries props over u
integration#11 HIGH folded mounts the stage whe
integration#15 MED folded Every re-pinned line
reality-check#1 HIGH folded plays only when chec
reality-check#2 MED folded mounts the stage whe
reality-check#3 HIGH folded The stage fallback d
reality-check#4 MED folded Settled on the orche
reality-check#5 MED folded Finding the max buil
reality-check#9 MED folded Ordered step M, befo
reality-check#10 MED folded HARD STOP: after C2
regression#1 HIGH folded The stage fallback d
regression#2 HIGH folded mounts the stage whe
regression#3 HIGH folded plays only when chec
regression#4 MED folded an absent storyDone
regression#5 MED folded Settled on the orche
regression#6 MED folded wraps each engine st
regression#7 MED folded the task-481 F16 ite
regression#8 MED folded Every re-pinned line
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 taken on the board at lane launch (lane mcapp492, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp492, branch wf2/mcapp492), RR-0240

2026-12-03 session 1 (lane mcapp492): commit P, the prereg prereg-MF-111-1.json (round 232, claimed in ~/Buildo-scratch/ids/round-232), committed alone with this task file.

2026-12-03 C1: buildFrame.logic.test.ts red with the module absent (docs/reports/lanes/2026-12-03/mcapp492/C1-red.out), green 28 of 28 with buildScene.logic (C1-green.out); the property test red by a refused commit (C1-property-red.out).

2026-12-03 C1 landed: mobile/src/lib/buildFrame.ts (the pure frame) and BUILD_STAGE in buildAnimation.ts (the demo's stage drawing constants as data, so buildFrame types no number; BUILD_STOPS and BUILD_CAMERA unchanged). Test numbering: fold F6's case is F11; fold F17's F11-F14 run on as F12-F15.

2026-12-03 C2: BuildAnimation.behaviour red with the module absent (C2-red.out), SR1 red on the old renderer (C2-SR1-red.out), the conformance pins red by a refused commit (C2-conformance-red.out).

2026-12-03 C2 landed: BuildAnimation.tsx (binding module, owner binding_mobile_report, COMPONENTS = the eleven REPORT parts), SvgXml on the REPORT list and in SurfaceRenderer's table, the two-file SvgXml import lock, the stage class table BUILD_STAGE_LAYOUT in reportPage.ts (moved forward from W: the component needs its classes), the policy-ledger chk3 row, panels/MF-111.json and the Spec 126 §11b.2 note. The stage's screen-reader label is a prop the host gives (plan section 13 item 1 is the operator's); the by-law card shows id and title only (item 2 not built). Phone tests green 92 of 92 (C2-green.out); no react-native-svg mock was needed.

2026-12-03 fold F12 measure after C2: the Part 1 review diff is 90,300 characters (check-lane-close --review-diff, head 7457f9328; docs/reports/lanes/2026-12-03/mcapp492/PART1-SIZE.txt); with the Part 2 estimate of at least 81,000 the card passes 140,000, so the lane stops before S and the C2|S split goes to the operator (plan section 13 item 4). W is not started (the operator's look at the playing mock and the device frame-rate measure are owed).

2026-12-03 CUT (operator ruling RR-0716, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim: "yes to all", item 2 as put: "Split task-492 at its size stop?"; after the lane measured the Part 1 review diff at 90,300 characters, PART1-SIZE.txt): this card closes on commits P (c60baa2b7), C1 (8785ec645) and C2 (7457f9328). S, D, W and N are NOT built here; they are the successor card task-499, which also carries the operator's review of the mock (RR-0714). What moved to task-499, by plan section: section 3 S (the story member in viewOf, types.ts and schemas.ts, the contract whitelist and census, the Spec 126 §11a.7 note), D (the rows if the look changes them), W (useReportScreen story gate, ReportBinding storyRows, storyDone, dim lines and the two-part ready line, SCREEN_CONTENT_KEYS, the stale comment at RB:475; ReportPageHost mounting the stage inside the boundary; [parcelId].tsx; the content keys and the slice; the five loading props goldens; p2#5; the Spec 100 §4 note) and N (the Spec 135 FE-05, Spec 90 and Spec 99 notes and the regenerated Spec 136, rule map, rule-lists page and system map); section 4 S (CS1 to CS5, SP1) and W (W1 to W11, the three mount cases, the two gateStability cases, the useParcelLookup cases, reportScreens.golden T1 with the :132 and :161 pins, build-animation-content BC1 to BC3, MOBILE_HOSTS and REPORT_HOST with C-8m on the host); section 6 S, D, W, N; section 7 the outputs S, W and N regenerate; section 9 the walk after fold; step M of fold F11 (the device frame-rate measure). By fold: whole to task-499: F1, F2, F4, F10, F11, F13, F16, F19, F20, F21, F22. In part (the built half stays here): F3 (built: the try/catch in the frame callback that logs and draws nothing, BA1b; moved: the ErrorBoundary fallback prop, its phone test, the host wrap keyed by the attempt mark, W10); F5 (built: SvgXml on the REPORT list, the two-file import lock, the Spec 126 note with RR-0708 and the reading line, the eleven-key table; moved: the host list BuildAnimation and ErrorBoundary); F7 (built: surface-conformance :427, :862, :872, reportScreens.golden :262; moved: :801, :916, reportScreens.golden :132 and :161, fix-tune.logic :81, :84 and the slice pin, the layout note); F14 (built: cover cells read Finding the max build, the server value and unit, or Not yet evaluated, and the counter's running label with no unit until rest; moved: the four content keys and the slice); F15 (built: cover names from the options prop for the whole story; moved: CS1, which pins them to the page texts). Built whole here: F6, F9, F17, F18; F12 applied (the stop); F8 needed no change (the Files line was in place). Plan section 13 items 1 to 3 stay open and go with task-499; item 4 is answered by RR-0716. Acceptance (Definition of Done): moving in part, #2 (tests red then green), #3 (through the real hooks), #4 (named tests green) and #5 (rulings recorded: the Spec 126 §11b.2 note is here; the Spec 126 §11a.7, Spec 135, Spec 100, 90 and 99 notes move); staying whole with this card, #1, #6, #7, #8, #9 and #10. None moves whole. RR-0714 (the operator's review of the mock, verbatim in MORNING-DECISIONS.md) changes two things the C1 data rests on, and those changes are task-499's, not this card's: his point 3 (more plate rotation, forward and back, smooth; the C1 frame reads BUILD_STOPS, which only fall, RR-0667 item 4) and his point 6 (number late and no number: roll up, then a check mark and Max BUILD Determined as a success; the C1 counter has rolling, rest and Not yet evaluated only). C1 and C2 are not changed for them.

2026-12-03 output review round 1: context-r3.md, the review diff 90,300 characters (P, C1, C2), one lens input part (in-out-code-review-p1.txt, 91,658 characters); the code-review lens ran after RR-0718 and RR-0719 (out-code-review-p1.txt, 8 findings: 2 MED, 5 LOW, 1 NIT; FINDINGS.md). grounder owed.

2026-12-03 departures from the approved demo, recorded for the operator to confirm or reverse at his look on task-499 (the grounder found them unrecorded): (1) no block glow: the stage draws no block outline; the blockGlow timing row in mobile/src/constants/buildAnimation.ts is unused; (2) at the fold the model fades out instead of flipping into its cover cell, and all eight cover cells are dealt; (3) the stage height is fixed (STAGE_ASPECT, the phone view), not grown over the checks panel. Carried to task-499 also: the untested case from out-code-review-p1#1, where an effect re-run while the app is backgrounded asks for one frame and the loop then runs on in the background.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed BUILT on the built range (2026-12-03) under RR-0716 (operator, verbatim: "yes to all"; item 2 as put: "Split task-492 at its size stop?"). Landed: c60baa2b7 P prereg-MF-111-1.json (round 232); 8785ec645 C1 buildFrame.ts and BUILD_STAGE (buildFrame.logic F1-F15, property test); 7457f9328 C2 BuildAnimation.tsx, SvgXml on the REPORT list, registration, the two-file SvgXml lock, the Spec 126 §11b.2 note (BA1-BA9, SR1, conformance pins); b89bafa4c the Part 1 size record (90,300 characters); b21b73b6b the cut note; 3f930539f output review round 1 inputs and output. Station PASS on b89bafa4c. S, D, W and N are task-499's, with RR-0714.
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-03/mcapp492/GROUNDER.md; triage docs/reports/lanes/2026-12-03/mcapp492/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
