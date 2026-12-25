---
id: TASK-578
title: >-
  McAdopt card: the category chips and option rail as the mock draws them, and
  the swipe-up page showing one option at a time, driven by those chips
  (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)
status: BUILT
assignee:
  - '@lane-mcnav578'
created_date: '2026-12-23T15:43:00Z'
updated_date: '2026-12-25T14:05:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-565
references:
  - docs/reports/reviews/task-578/GROUNDER-PLAN.md
  - docs/reports/reviews/task-578/TRIAGE-PLAN.md
  - docs/reports/reviews/task-578/seat-integration-1.md
  - docs/reports/reviews/task-578/seat-reality-check-1.md
  - docs/reports/reviews/task-578/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-24/mcnav578/REPORT.md
  - docs/reports/lanes/2026-12-24/mcnav578/GROUNDER.md
  - docs/reports/lanes/2026-12-24/mcnav578/TRIAGE.md
  - docs/reports/lanes/2026-12-24/mcnav578/FIX-CHECK.md
  - docs/reports/red-evidence/MF-165/m2-compare.txt
priority: high
type: build
ordinal: 249210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the category chips and option rail as the mock draws them, and the swipe-up page showing one option at a time, driven by those chips (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)

This card is ADOPT.NAV, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1352, RR-1354 and RR-1357 (card set: orchestrator decision RR-1357, Placement-Grounder-Q9), so that every behaviour of the approved mock sits on exactly one card.

Why: RR-1350 and RR-1352 say the chips drive the option and the page; the app has a plain ScrollView of chips that only select (RB:1290) and a scrolling list of every option.

What: the three category chips as the centred loop; the option rail (toggles, locks, the renovation two rows); one shown-option state; the swipe-up panel with two stops; the page shows exactly the shown option; the options sheet from the address goes.

Ruling: RR-1350: "When you press rental build, two chips appear 6 Units and Flat roof and we you press them the animation changes depending on the option." and "Depending on the option selected the siwpe up page changes as per the mock". RR-1349: "also ensure the settings button is capture and the chips for Rental Build, New Build and Renovate Existing".

Not in scope: the viewer's move (576); the per-option page contents (OPTPAGE); the hint and the hold (576); the top bubble (565).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock v34, pinned by sha at this card's plan; the mock's own code is the guide for the port, adapted to the phone and never pasted (RR-1354, RR-1278).

Size: R 130k (mock about 25k x 1.8 = 45k, one-option page conversion and deleted list code 40k, hidden-option rule and every-combination fixtures 25k, comparison map and harness 20k), D 15k, G 5k, F 44k: expected about 252,000, high about 304,000, stop 305,000. Sized at registration, RR-1238; RR-1270 item 1.

Order (Placement-Grounder-Q9, orchestrator decision RR-1357): 574, 565, ADOPT.NAV, 575, 576, ADOPT.VIEWER-2B, 566, ADOPT.OPTPAGE, 567, 568, ADOPT.SHEETS, 577, 537, ADOPT.SAVE, then the switch-on cards. The cards share ReportBinding.tsx, ReportPageHost.tsx and reportPage.ts, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-165, round-308. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): RB, RH, mobile/src/constants/reportPage.ts, mobile/src/lib/reportSizing.ts, the page-table report-page.json (category chips data from 564), mobile/__tests__ (behaviour, goldens), scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, the page-text keys.

Source: the whole-mock inventories and the placement text in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt); every planner and every integration seat is given them (RR-1357).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

Files: mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/hooks/useReportShell.ts, mobile/src/lib/reportSizing.ts, mobile/src/constants/reportPage.ts, mobile/src/constants/railFit.ts, mobile/app/(auth)/report-compare.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/tailwind.config.js, src/app/globals.css, src/lib/surfaces/web/theme.generated.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/emit-mobile-surfaces.mjs, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, mobile/__tests__/reportNav.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportShell.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportSizing.logic.test.ts, mobile/__tests__/fixtures/report-sizing.mock.json, mobile/__tests__/fixtures/rail-fit.mock.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/report-compare.logic.test.ts, src/tests/property/report-compare.property.test.ts, src/tests/property/report-rail.property.test.ts, src/tests/surfaces/report-units.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/surfaces/report-failure.logic.test.ts, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-categories.logic.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-165-1.json, docs/reports/panels/MF-165.json, docs/reports/red-evidence/MF-165/p1-red.txt, docs/reports/red-evidence/MF-165/p1-generators.txt, docs/reports/red-evidence/MF-165/p2-red.txt, docs/reports/red-evidence/MF-165/p3-red.txt, docs/reports/red-evidence/MF-165/p4-red.txt, docs/reports/red-evidence/MF-165/p5-red.txt, docs/reports/red-evidence/MF-165/p6-red.txt, docs/reports/red-evidence/MF-165/p7-red.txt, docs/reports/red-evidence/MF-165/p8-red.txt, docs/reports/red-evidence/MF-165/m2-compare.txt, docs/reports/red-evidence/MF-165/schema-strict.txt, docs/reports/lanes/2026-12-24/mcnav578/TASK, docs/reports/lanes/2026-12-24/mcnav578/NEXT.md, docs/reports/lanes/2026-12-24/mcnav578/REPORT.md, docs/reports/lanes/2026-12-24/mcnav578/TRIAGE.md

Dated note 2026-12-24 (plan review round 1, Plan-Grounder-W8, docs/reports/reviews/task-578/GROUNDER-PLAN.md; orchestrator decision under RR-1238 and RR-1292, reversible): the acceptance lines below are read as amended here; the lines themselves are kept as written:
- #9: the words "Rental Build option-3 (the 2 to 4 unit houseplex, pitched)" become "Rental Build opens o3 in its stored roof form (flat on 78 percent of lots)" (reality-check#2).
- #11: the 0.3 s top move moves to task-585 #16 (F1). The rail's 44 and 96 height, its top per category and the hide stay here.
- #12: unchanged text. Add a dated card note that RR-1382 (operator) supersedes its Rental targets as drawn today (A1, m90#5).
- #13: moved whole to task-585 #14 (F1).
- #14: the pitched-only literal is cited as M:6761, not M:6763 (reality-check#10).
- #16: the renovation part (fitRows at 360) moves to task-585 #14 (F1).
- #17: "shows the chip row empty" becomes "the rail row is empty and the three category chips stay drawn" (reality-check#4, B1). Add a dated note that RR-1382 supersedes its o8 mention.
- #19 (all of it), the panel part of #21 and the handle and panel-stop rows of #22 are already task-585 #9, #10 and #11. The panel part of #20 is task-585 #12. The cross-fade part of #20 moves to task-585 #15 (F1).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [x] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the chips, rail and page touches.
- [x] #4 M4: every field the chips, rail and page shows traces to the signed field table or a page-text key; no literal in a binding.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the chips, rail and page is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [x] #8 The three category chips are New Build, Renovate Existing, Rental Build in that order (CAT_ORDER, M:6454-6457) as the three-copy loop: the pressed chip is the category of the shown option, not the last tap (syncChips M:6861); the chosen chip slides to the centre over 420 ms by the shorter way and settles to the middle copy 140 ms after a hand scroll (CCT M:6858, M:6875-6880); under Reduce Motion it moves at once; the edges fade; test: __v12.state().cats (cat, on, rect) at each option id.
- [x] #9 A press opens the category's first option: New Build option-1, Rental Build option-3 (the 2 to 4 unit houseplex, pitched), Renovate Existing option-r1 after house details else the renovation question ren-0; pressing the chip already shown, at rest, only re-syncs (chipOpen M:6260, click M:7031-7032); test: __v12.chipOpen and the mock at chip=ren&details=entered and hd=0 and 1.
- [x] #10 The chips and the rail are hidden and inert while a loader or closing plays (v13-hide, M:8174-8184, 8248) and shown again at landing with the panel (task-576 lands them).
- [x] #11 The option rail sits under the picture card, 44 high (96 for the renovation rows), its top following the card's height with a 0.3 s move, hidden at ren-0 and during loaders (M:6790-6812, 6522-6525).
- [x] #12 New Build shows Flat roof, Secondary suite and the rear chip (Garden suite, or Laneway suite on a lane lot: REAR M:6251); Rental Build shows 6 Units and Flat roof; the targets are the mock's map (railModel M:6766-6783: o1/o2/o4/o4F/o5/o6; option-3/3F/8/8P); every combination offered is tested at lane 0 and 1; test: __v12.state().rail.chips (key, text, on, lock, why, to).
- [ ] #13 Renovate Existing shows two rows of three, ADD ON: Back + up (option-r2), Back (option-r1, key back.text), Envelope (option-r3); INSIDE: Gut job (option-r4), Basement (option-r6), Underpinning (option-r5); each chip's aria-label is the full option title; pressing the chip already on only recentres; no sideways scroll (REN_GROUPS M:6763-6765, click M:7026).
- [x] #14 A locked combination is dimmed to 40 percent with a lock glyph in place of the check and aria-disabled, and a tap shows a white pill (role status) above the rail for 2.6 s with a 260 ms fade: 'Flat roof is not offered with the {rear}' (key report.flat_rear_not_offered) and 'The {rear} comes with a pitched roof only.' (page-text key to be added; the mock holds it as an English literal, M:6763) (lockNote M:6855).
- [x] #15 The pressed state is the amber fill with a check glyph and aria-pressed and follows the shown option; the look values come from design tokens (chipHTML M:6784-6789, CSS M:1396-1399).
- [x] #16 The rail centres the chosen chip as near as the ends allow, the last visible chip cut part-way, over 380 ms, edge fades only where more chips lie beyond (railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847); at width 360 the renovation rows step tighter (fitRows M:6813).
- [x] #17 Where an option is hidden by the ready list (today o5, o6, o8) its toggle chip is not offered, the other toggles keep the mock's targets, and a category whose options are all hidden shows the chip row empty (OPERATOR Q2 default).
- [x] #18 The shown option is one value; roof twins share one page (option-1/2, 3/3F, 4/4F, 8/8P; baseId M:6255): the page changes only its title and the bubble figures between twins (o.rf).
- [ ] #19 The swipe-up panel has two stops, rest and full: a handle (22 px, role button, aria-expanded, key panel.handle.more); a drag locks to vertical after 6 px, clamps FULL minus 20 to rest plus 40, and on release a velocity above 0.3 px/ms decides, otherwise the nearer stop; 300 ms ease-out (1 ms under Reduce Motion); tap or Enter or Space on the handle toggles; Escape or Back returns it to rest before anything else; content scrolls only at full and resets at rest; a drag at full moves the panel only when pulled down from the top (panelTo M:6911-6918, grab M:6906-6950, M:7041).
- [x] #20 The swipe-up page is the one article of the shown option under the rail (detHTML M:6341-6347), replacing the scrolling list and the options sheet from the address; an option change cross-fades the page 260 ms out and 300 ms in with a 120 ms delay, slides the panel to rest if it was up, and re-renders the rail smoothly inside a category and at once across categories (choose M:6951-6972, setPanel M:6884-6901).
- [ ] #21 At the renovation question the page is the form, the panel cannot be dragged or opened, and the rail is hidden (M:6912, 6931).
- [x] #22 Tests: the comparison pairs the chips, rail, handle and the panel stop at every option, lane 0 and 1, widths 360, 390, 768 and text 100 to 200; the map gains cats, rail, handle.
- [x] #23 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [x] #24 The checklist stages A to F are in the plan (RR-1242).
- [x] #25 The category nav carries the page-text key for its accessible name 'Categories' (M:6495); the shown option is host state shownOption added by task-565, driven here.
- [x] #26 The set shell comparison rows for o3 and o7 that task-565 left ruled open (the shown option is the first in summary order, mobile useReportShell) read green once the chips drive shownOption (owed row from task-565, RR-1018)
- [x] #27 The bar pill holds the address and the lot heart only, centred together as the mock (M:924, M:1609, M:1692), once this card removes the options button from the pill; the set shell topbar#heart rows at 390, 360 and 768 that task-565 left ruled open read green (owed row from task-565 output review, RR-1373, RR-1018)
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
Planned at board head 1c5644b91; folded at board head ab620c72e under Plan-Grounder-W8 (docs/reports/reviews/task-578/GROUNDER-PLAN.md: 123 folds and Design rulings A1 to L1). Mock sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Known traps block
1: applies, P5 adds three colour tokens. The golden colour count in reportScreens.golden.test.ts moves from 43 to 46 in the same commit as the report-colours MAP test. P1 moves the page-table pins in report-schema.logic and report-categories.logic; P7 re-pins UNSHOWN.summary and golden:547. Each pin is re-pinned in the commit that moves it.
2: applies, P1 lists each generated output with its generator. Slice: emit-mobile-surfaces. The 40 report-page goldens and web_landing.sample.json: report-page-capture. The 8 page props goldens: the props write. docs/reference/maxbld-report-v2-schema.md: report-schema --write. Registry and review queue: the registry generator. System map: system-map. theme.generated.json: emit-web-theme --write, run in P5 after the globals.css edit. Spec 136: generate-surface-handbook --write, run in C1.
3: applies, C4 checks every commit message for these tokens before each commit.
4: applies, every cite was re-read at head ab620c72e for this fold, and C0 re-reads them at lane launch. No cite names a file that a running lane is changing. The lane checks the list of running lanes at launch.
5: applies, P1 adds the rail key to the page table and regenerates all 40 report-page goldens, web_landing.sample.json and the page props goldens. The fingerprint is PAGE_FP_FILES in scripts/surfaces/report-page-capture.ts:28.
6: applies, P4 adds the new file mobile/src/constants/railFit.ts and adds its row to the PHONE list in report-units.logic.test.ts. The new test file reportNav.behaviour.test.tsx needs no ledger row because no chk3 glob covers mobile/__tests__.
7: applies, every red test and count pin is on the Files line or is named under readers with its reason. C2 runs the whole property folder and every reader before the station.
8: applies, the data sources for the flags:
- P5 reads the stored roof arm and the lane from view.scenes (mobile/src/lib/schemas.ts:458). scenes holds a value once the report read has returned, and it holds one roof form per option.
- The projection sends one roof arm per option (roofArmOf, src/lib/report-projection/project.ts:220). The other form's rows are stored on 1,700 lots for o3 and 1,899 for o4, so Coming soon is a display choice for lack of a server read.
- The server read of both roof arms is Part A of task-586 (MB-124, MF-171; RR-1393); the phone read is the owed line task-575 #29.
- P3's shown option reads view.sections, which hold a value only after the read.
9: applies, the 32 report-page goldens for admin, pdf and web change only in the page-table fingerprint line. Their named writer is report-page-capture --write, run in P1.
10: applies, the Files line is written once, in the Description. This plan refers to it and never repeats it.
11: applies, the panel MF-165.json and the lane REPORT.md are each written once, last, at C5.
12: applies, every build part states its 375px and tablet (768) layout. P4 and P5 each carry one 375 wide layout test (the loop and the rail neither wrap nor clip). P8 compares at 360, 390 and 768 and states that 375 is covered by the P4 and P5 tests, because the mock phone widths are 390 and 360.
13: applies, every placeholder text is a mock text quoted below. The Coming soon form is drawn from the mock's own CSS .v4-chip.soon and .soon-t (M:934-935) and the key soon.h (M:3284), under RR-1382 and RR-1388 item 3.
14: applies, F19 and F13 of the earlier fold are on the not-built list: F19 goes to task-585 #9 (panel) and F13 to task-579 (option page contents).
15: applies, the McAdopt standard is applied whole, with M1 to M8 answered below in the standard's own form (Design ruling C1).
16 (named trap, report-no-maths): applies in P3, P4, P5 and P7. src/tests/surfaces/report-no-maths.logic.test.ts scans SurfaceRenderer.tsx, ReportBinding.tsx, ReportPageHost.tsx and BuildAnimation.tsx. In those files it bans arithmetic, compound operators, Math, Number, parseInt, .reduce, .toFixed, string + joins and any numeric literal except 0 and 1. All rail and loop numbers and all centring, slide and fade maths therefore go in useReportShell.ts, reportSizing.ts, railFit.ts or reportPage.ts, never in the four scanned files.
17 (named trap, option-literal-scan): applies in P3, P5 and P7. src/tests/surfaces/option-literal-scan.logic.test.ts fails on any quoted 'o1' to 'o13' or 'ad_o1' to 'ad_o13' in a non-test .ts or .tsx file under mobile/src, src/lib, src/components or src/app. Every option id must come from the page table, the slice or the view. The baseline does not move.
18 (named trap, report-mobile props rule): applies in P4 and P5. The props judge is scripts/surfaces/screen-checks.mjs propsProblems, mirrored in reportScreens.golden textProblems and in src/tests/surfaces/report-mobile.logic.test.ts:30.
- The new loop ScrollView and rail nodes carry no numeric or string prop, only booleans and {action} objects.
- The SurfaceRenderer action wrapper throws the event away, so onScroll is a new optional action that carries the offset to the host, after the house_footprint case as precedent (act.onScroll?.()).
- SurfaceRenderer sets scrollEventThrottle itself from a constant exported by reportSizing.ts, and the full-title label is a content ref, so scripts/surfaces/_schema/bindings.json stays off the Files line (Design ruling H1).

Failure paths
null: applies, P5 and P6 draw the stored roof form's chip pressed with the Coming soon tag and the other form's chip in the dashed soon look, never a false on or off. P7 draws the task-565 null mark for a null option value.
link expired: not applicable, the rail and the chips read only the report already loaded, so no link or token is followed here.
request fails: applies, P7 keeps the task-565 error screen. P4 and P5 mount no chip tree and no rail tree while a request is loading or has failed or the closing plays, as the mock's .v13-hide does (M:8174-8184, M:8248).
row absent: applies, P3 keeps the shown option on a drawn section and falls back to the first drawn option in summary order. With no drawn option, shownOption is null, no rail and no panel are drawn, and the chips are dimmed by the zero rule (Design ruling B1); tests: the 4 all-hidden lots, the 7 lots with Rental hidden and New Build shown, a press on a zero chip is a no-op.
user not entitled: not applicable, the entitlement gate sits before the report page; this card draws nothing for a user who has no report.
Reduce Motion: applies, P4 and P5 make the 420 ms and 380 ms scrolls, the edge fades and the 0.25 s rail opacity instant through motionOf. The page cross-fade is on task-585; P7 changes the page at once.
read error: applies, P3 and P7 reuse the task-565 read-error screen unchanged, and the chips are not drawn on it.

Database: adds no table, the card changes phone drawing, one page-table list and the comparison tool only

Ids claimed: MF-165

(round-308 is owned in the ids ledger but is not a token the tool reads. The register entries are dated notes on FE-45 (RR-1385 item 2) and FE-41 (Design ruling K1), so no FE id is claimed.)

Mock and Ruling quotes (each checked with the quote tool)
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var CAT_ORDER = ['nb', 'ren', 'rent'];"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "ccAnim = 0, CCT = 420;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (Math.abs(x - chips.scrollLeft) > 0.5) chips.scrollLeft = x; }, 140);"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (cat === 'nb') return 'option-1'; if (cat === 'rent') return 'option-3';"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var RAIL_H = 44, RAIL_H2 = 96, GAP = 6"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var a = rail.scrollLeft, ts = performance.now(), T = 380;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "}, 260); }, 2600); }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".oc.on .oc-in { background:#FCEBD0; box-shadow:inset 0 0 0 1.5px #C9821E }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".oc.lk .oc-in { color:rgba(29,27,24,.4); cursor:default }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "id="chips" aria-label="Categories""
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "' comes with a pitched roof only.'"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function baseId(id) { return id === 'ren-0' ? 'ren-0' : id.replace(/(F|P)$/, ''); }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function panelKey(id) { return id === 'ren-0' ? 'question' : baseId(id); }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "{ duration: 300, delay: 120, easing: 'linear', fill: 'backwards' }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var REAR = LANE ? 'option-6' : 'option-5'"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (curId === want && !P) { syncChips(); return; }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "@media (max-width:370px) { .v11-rail.two .v11-rin { padding:0 12px }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v4-app .oc { flex:none; height:44px;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ""soon.h":{"mock":"Coming soon""
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v4-chip.soon { color:var(--t3); background:transparent; border-style:dashed"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ""report.6_units":{"mock":"6 units""
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ""report.flat_rear_not_offered":{"mock":"Flat roof is not offered with the {rear}"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v11-chips.ctr { -webkit-mask-image:linear-gradient(90deg, transparent, #000 18px"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v11-rail.fr { -webkit-mask-image:linear-gradient(90deg, #000 calc(100% - 24px)"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v11-rail { transition:opacity .25s ease-out, top .3s cubic-bezier(.2,.8,.2,1) }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v4-app .v11-chips.ctr .v9-chip { flex:none; padding:0 18px; font:600 15px/20px var(--sans) }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (b.dataset.why) { lockNote(b.dataset.why); return; }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "renderRail(id, prevId && catOf(prevId) === catOf(id) ? 'smooth' : 'instant');"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (catOf(id) === 'ren' && id !== 'ren-0' && !st.hd) id = 'ren-0';"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (id === 'ren-0') return null;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v11-rail.two .v11-rin { display:grid; grid-template-rows:44px 44px; row-gap:8px;"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v13-hide { opacity:0 !important; visibility:hidden !important; pointer-events:none !important }"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "rail.classList.toggle('off', !m);"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "now inside each option at its end"
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".col > aside.spon:not(.ph-spon) { display:none }"
- Ruling: RR-1382 "Operator, verbatim: "2.""
- Ruling: RR-1382 "show both chips (6 Units, Flat roof) as the mock draws them, marked"
- Ruling: RR-1382 "and not pressable, until their data exists"
- Ruling: RR-1382 "task-578 draws both Rental Build chips as the mock draws them"
- Ruling: RR-1382 "each becomes pressable on the card that switches its data on"
- Ruling: RR-1388 "3 the roof toggles with no stored second roof form show Coming soon"
- Ruling: RR-1385 "A roof chip whose roof form has no stored data"
- Ruling: RR-1385 "is drawn in the RR-1382 Coming soon form, not pressable"
- Ruling: RR-1386 "each have their own swipe pull up like the mock each with the siwtchable ad slots"
- Ruling: RR-1356 "where an option is hidden in the app, its chip is hidden, because it would do nothing"
- Ruling: RR-1356 "the report's three category chips go back to the mock's plain words"
- Ruling: RR-1350 "When you press rental build, two chips appear 6 Units and Flat roof and we you press them the animation changes depending on the option."
- Ruling: RR-1347 "the app should mirror the mock 100%"
- Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
- Ruling: RR-1349 "also ensure the settings button is capture and the chips for Rental Build, New Build and Renovate Existing"
- Ruling: RR-1238 "seperating a card after the plan"
- Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add"
- Ruling: RR-1354 "its an incredibly easy guide to getting this right the first time"
Labels: RR-1382 (2.), RR-1388 item 3, RR-1386, RR-1356 item 1, RR-1350, RR-1347, RR-1349 and RR-1329 are operator words. RR-1356 item 2, RR-1381 items 3 and 4 and RR-1385 items 2 to 4 are orchestrator decisions. RR-1385 item 1 is now the operator's under RR-1388 item 3.
The asked choice of RR-1382 was to show both chips, 6 Units and Flat roof, as the mock draws them, marked Coming soon and not pressable, until their data exists.

Re-use map (RR-1329)
- Category chip loop: the existing categoryChipsProps (ReportBinding.tsx:1463), its ScrollView key report-cats, and the catChip, catText and chipOn classes (reportPage.ts:367-385). The three copies are drawn in the same ScrollView. No new component.
- Scroll motion (420 ms slide, 380 ms rail centring): the requestAnimationFrame pattern of the useReportShell bubble roll, and the ease (smootherstep) export at mobile/src/lib/buildScene.ts:972, which is the mock's one easing curve. The maths lives in useReportShell.ts (trap 16).
- Scroll, layout and ref hooks: SurfaceRenderer ACTION_PROPS (SurfaceRenderer.tsx:267) gains the optional onScroll and onLayout actions; the offset reaches the host as a plain number. The ref is passed through derived data. No new component name (E8). No test pins ACTION_PROPS.
- Rail chips: the SurfaceRenderer Button and Text nodes, using the Check and Lock icons already in ICONS. The classes go in reportPage.ts beside catChip.
- Lock note pill: the cost-note toast pattern already in ReportPageHost.tsx (costNoteOpen state, role status). The hold and fade numbers go in the reportSizing.ts motion block.
- Pressed amber look: three tokens added to the existing report-* family in tailwind.config.js and globals.css.
- Coming soon form: catChipOff and catTextOff (reportPage.ts:383-384, from the mock's .v4-chip.soon), plus one tag Text with the .soon-t values (M:935).
- Shown option: host state in ReportPageHost (the id plus the stored roof form), started from useReportShell shownOptionOf and written only by chooseOption (Design ruling L1).
- Rail data: a new rail list in the existing page table, carried into the slice by the loader precedent (emit-mobile-surfaces.mjs:129-139). The table already holds the rear-by-lane rule data. The viewer card (rule B10, SCOPE-GROUNDER-V7 :275, :387) reads it from this list, not from a second list.
- Ads of an option: one pure helper in ReportBinding.tsx that uses the page table's ad id naming (ad_ followed by the option id, as a template literal, matched by prefix). No server change (RR-1385 item 3).
- Text-fit table: one new constants file, mobile/src/constants/railFit.ts, pinned to a captured fixture. Reason: no existing table holds the mock's measured rail widths at 360 and at each text size. The capture follows the reportSizing fixture pattern.
- Comparison: ELEMENT_MAP, SHELL_PRESS and the RULED_* lists in report-compare.mjs, and the probes in measure.ts, are extended.
- New test file mobile/__tests__/reportNav.behaviour.test.tsx. Reason: reportPage.behaviour is about 1,500 lines and navigation is a new area. It reuses the reportShell.behaviour render helpers.

Rental Build rail, P6 (RR-1350, RR-1382, RR-1388 item 3)
- 6 units is drawn in the .v4-chip.soon look with the .soon-t tag Coming soon, aria-disabled, not pressable and never on.
- Flat roof: at an o3 stored flat (1,497 of 1,910 lots, 78 percent) the chip is drawn pressed (amber, check, aria-pressed true, aria-disabled) and keeps the Coming soon tag; at an o3 stored pitched it is the dashed soon look and never on.
- The mock draws no soon chip; its CSS (M:934-935) and the key soon.h (M:3284) are the drawn source, and REPORT.md says so.
- RR-1382 supersedes #12's Rental targets and #17's o8 mention; P6 records it, and so does a dated card note. The rail list keeps the o3/3F and o8/8P targets for the cards that make them live.
- Undo (hide): only P6 changes; the Rental row draws nothing (rail off, as rail.classList.toggle('off', !m)), two P6 tests flip, and P8 drops its Rental soon entry.

Roof chips today (E3), read from the page table (roof_forms 2 only at o3, o4 and o8: report-page.json:3063, :4163, :8723) and from scenes (one stored form each)
- No roof toggle at o3, o4 or o8 is pressable. The stored form's chip is drawn pressed with the Coming soon tag; the other form's chip is the dashed soon look.
- o4 (4/4F): the Flat roof chip is pressed on flat-stored lots (1,898 of 1,917) and soon elsewhere.
- o1's Secondary suite chip targets o4 pitched: live on 12 of 1,917 lots (pitched A 10, pitched B 2), Coming soon on the rest; from o2 it targets o4 flat, live on about 1,898. No operator question is asked: the mock's map stands, and the both-arms read changes the counts (Design ruling H1).
- 6 units at o3 (1,910 lots) is Coming soon. o8 is not ready and draws no page, so it has no line here.
- Live today: New Build o1 Flat roof (to o2) and o2 Flat roof (back to o1); the Secondary suite chip when its target is o4's stored form, and from o4 back to o1 or o2.
- Not offered (RR-1356 item 1, o5 and o6 hidden): the rear chip; the flatRear and rearFlat locks are built and tested on planted o5 fixtures.
- The six Renovate chips (ADD ON, INSIDE) move to task-585 with their rows (Design ruling F1); their targets stay in the P1 rail list.

Open choices E1 to E16, orchestrator decisions unless an operator ruling is quoted (each with its undo)
- E1: orchestrator decision RR-1381 item 3: the shown option is host state in ReportPageHost (Design ruling L1). Undo: a zustand store.
- E2: orchestrator decision RR-1356 item 2: the category chips use the plain mock words. The task-564 digit counts and lock glyph stay behind the named boolean SHOW_CATEGORY_COUNTS in reportPage.ts, default false; the spoken hint house.form_h stays; the zero rule stays outside the setting; the fe.75 counts stay on the closing screen. Undo: turn the setting on.
- E3: operator ruling RR-1388 item 3 (the RR-1382 form): no roof toggle at o3, o4 or o8 is pressable; the stored form's chip is pressed with the tag, the other is soon. Undo: hide the soon chips (one condition in P5 and P6) or drop the pressed look.
- E4: operator ruling RR-1356 item 1: the rear chip is not offered while o5 and o6 are hidden. The rear target by lane is data in the rail list, and viewer rule B10 reads the same list. scenes.lane folds an unknown lane into false, so a lot with no centreline stamp offers the garden suite; the switch-on card brings the o6 rows. Undo: draw it locked with the rearFlat sentence.
- E5: operator ruling RR-1382: 6 units is Coming soon at o3 and never on; this overrides the card's #17 mention of o8. Undo: hide it.
- E6: the lock note uses the toast pattern, with a 2,600 ms hold and a 260 ms fade. Undo: a sheet.
- E7: orchestrator decision RR-1381 item 3: rail text fit uses the captured table railFit.ts. Undo: measure with onLayout at run time.
- E8: orchestrator decision RR-1381 item 3: SurfaceRenderer gains the optional onScroll and onLayout actions and a derived ref, with no new component. Undo: a ChipLoop component listed in bindings.json.
- E9: the three-copy loop marks copies 1 and 3 aria-hidden and not focusable (the mock's tabindex -1, M:6454). Undo: one copy, with no loop.
- E10: the text is 6 units with a lowercase u, as the mock has it (RR-1350 writes 6 Units). Undo: one content value.
- E11: Escape and Back step back through the cost note, then settings. The panel step goes to task-585. Undo: none needed.
- E12: the twins 3/3F, 4/4F and 8/8P only retitle. Option 1 and option 2 are separate pages (#18 corrected, RR-1381). Undo: cross-fade the twins too.
- E13: orchestrator decision RR-1381, mock wins (RR-1347): the options sheet and the phone summary glance are deleted; a dated FE-41 note says the phone draws no glance while web and PDF keep it. Undo: revert the P7 commit.
- E14: the heart is centred in the top bar (#27). Undo: restore the RULED_OPEN_ROW.
- E15: orchestrator decision RR-1385 item 2: dated notes on FE-45 and FE-41, each appended at the end of the last cell; the leading word OWED is kept. Test names are written in plain text with no backticks, so cite-parse locksOf does not move. Undo: a new row FE-77.
- E16: the rail is hidden at ren-0 and while loaders run. Undo: none, this is the mock's behaviour.

M1 to M8 (standard section 5, Design ruling C1)
- M1: answered by trap 15 above and one result line per part (P0 to P8 and the close), written in REPORT.md.
- M2: answered in P8 into m2-compare.txt: (a) the six lots x text 100 and 130 x phones 390 s, 360 s, 390 m, 390 l x states 0, rm, part, empty, nf, plus the 12 storeys-lot-lane triples and the ADOPT.COMPARE switch subset for every option, regenerated at the page-table sha after P1; (b) widths 360, 390 and 768, text 100 to 200, lane 0 and 1; each failed pair fixed or ruled narrowly with its owner card.
- M3: report-schema.mjs --check green at P0, P1 and C1; the RS-13 dry report saved in schema-strict.txt, by P1 first and C1 last; WARN (12) for o7 and o9 to o13 recorded as unchanged and owned by task-579 and the switch-on cards; no option is accepted (Design ruling G1).
- M4: the P2 provenance table traces every shown word, chip state and target to a page-text key, the signed field table or a rail list row; P4 and P5 tests (textProblems, report-no-maths, option-literal-scan) prove no node of the new trees carries literal text or a number.
- M5: C3 writes in REPORT.md the lines added and removed (git diff --numstat) in mobile/src, src/lib and src/components, names the deleted code (summaryItems, optionsBody, the options branch of barProps, barOptions, optionsCap, the glance classes, open_options and close_options, the options sheet state, chipSelected, CATEGORY_CHIP) and the reused parts of the re-use map.
- M6: both seat answers are on record as finding lines: seat-integration-1.md sha256:d2cb4b1a9e13, seat-reality-check-1.md sha256:a1474cf286f7 and seat-regression-1.md sha256:083e25ef92d6, ruled in GROUNDER-PLAN.md; C4 records any later seat answer the same way.
- M7: the re-use map plus a C3 diff scan: no mock page file, no mock sample value (the LABELS v33.ad sample names) and no trial data enters the diff; the P2 keys are page-text keys under the mock's key names.
- M8: the behaviour table below.
- Result line: #19 whole moved to task-585 (MF-170) under RR-1381.

M8 behaviour table (behaviour, mock line, mock setting, test that fails without it; tests in reportNav unless named)

| Behaviour | Mock line | Mock setting | Test |
|---|---|---|---|
| Category press | M:7029 | cat | category press |
| Chip press re-sync | M:7031-7032 | none | resync |
| 420 ms loop slide, shorter way | M:6858-6861 | CCT | loop shorter way |
| 140 ms hand settle | M:6875-6880 | none | hand settle |
| Dup copies aria-hidden, tabindex -1 | M:6454 | none | dup copies |
| Loader and closing hide | M:8174-8184, M:8248 | none | loader hide |
| Rail model nb, rent | M:6766-6783 | railModel | rail model |
| Rail top follows the card | M:6563, M:6524, M:1526 | RAIL_H, RAIL_H2 | rail top |
| Pressed look and aria-pressed | M:6784-6789, M:1396-1399 | none | pressed |
| Last tapped chip kept | M:6815, M:7027 | lastChip | last chip |
| 380 ms centring | M:6836 | T | rail centre |
| Edge fades fl and fr | M:6847 | none | rail fade |
| Lock press shows the note | M:7022-7028 | why | lock note |
| Note 2,600 ms hold, 260 ms fade | M:6855 | none | note timing |
| Rail hidden at ren-0 | M:6767, M:6954 | hd | ren-0 hide |
| Instant across categories, smooth within | M:6951 area | none | smooth same cat |
| Twins only retitle | M:6255 | baseId | twin retitle |
| Reduce Motion instant | M:1433, M:6559 | REDUCE | reduce instant |
| Rental soon | M:934-935 CSS only, M:3284; RR-1382 | none | rent soon |
| Roof soon, stored form pressed | RR-1388 item 3 | none | roof soon |
| Ad inside the option at its end | M:874-876 | none | ad run |
| OPEN_REN deep link | chip=ren&details=entered | OPEN_REN | open ren |
| REN_GROUPS rows ADD ON and INSIDE: full-title aria-label, recentre only, no sideways scroll, two rows at 96, 360 padding | M:6763-6765, M:7026, M:6520, M:1457, M:1462 | REN_GROUPS | on task-585 |
| Page cross-fade 260/300/120 | M:6884 | panelKey | on task-585 |
| Animated 0.3 s rail top move | M:1526 | none | on task-585 |
| Page scroll reset at an option change | M:6900 | none | on task-585 |
| v13-in landing fade | M:8522-8525 | none | on task-576 |
| Equal-mode switch SW.tc | M:6455 | SW.tc | not built, mock-only trial switch |

Build parts in generator order. Each part has tests first, then the build, then a comparison step; it reports its size against the size table, and a test green before the change is named a guard with no red claimed.

P0, commit 0 (11,000 bytes)
- Write prereg-MF-165-1.json, docs/reports/panels/MF-165.json, and the lane TASK and NEXT.md. Link mobile/node_modules.
- Run node scripts/analysis/report-schema.mjs --check, green (M3).
- Each part P1 to P8 writes its own red file (p1-red to p8-red); P6 names its press-does-nothing test a guard, with no red claimed.
- Ruled differences go in as narrow fails-list entries from this first commit (L3).

P1, rail data in the page table (41,500 bytes)
- Tests first:
  - In report-schema.logic, gate RS-17 refuses a rail target that does not name an existing option section, a roof form outside the section's roof_forms, or a category outside categories.
  - RS-17 converse: every option section not hidden by the ready list is the target of exactly one category press or toggle.
  - In build-animation-content, the slice carries rail exactly as the table declares it.
- Build: add the rail list to report-page.json. Add gate RS-17 to report-schema.mjs. Emit the list into the slice in emit-mobile-surfaces.mjs. report-page.schema.json is not edited: it describes the built page tree, not top-level table keys.
- Generator order:
  1. emit-mobile-surfaces --write
  2. report-page-capture --write (40 goldens and web_landing.sample.json)
  3. the props write: REPORT_PROPS_WRITE=1 on a mobile jest run of reportScreens.golden.test.ts, from mobile/. It writes only the props member of the 8 page_* files.
  4. node scripts/analysis/report-schema.mjs --write (adds the RS-17 row to docs/reference/maxbld-report-v2-schema.md)
  5. the registry generator
  6. system-map
  7. node scripts/analysis/report-schema.mjs --check
- After step 7, write schema-strict.txt from the RS-13 dry report for every option touched; C1 writes it again last.
- Record this order in p1-generators.txt, with the reason emit runs first: P2's content keys are read from the slice.
- Compare: the rail data against the mock's railModel and REN_GROUPS (M:6763-6783), row by row. 375px and tablet: data only.

P2, words (12,200 bytes)
- Tests first: reportScreens.golden SCREEN_CONTENT_KEYS holds each new key with its mock value, and options.hint is gone.
- Build: content.json, the descriptor and the slice. The new keys are report.flat_roof, report.6_units, report.secondary_suite, report.garden_suite, report.laneway_suite, report.add, report.inside, report.back_up, report.envelope, report.gut_job, row.basement, report.underpinning, report.flat_rear_not_offered, report.rear_pitched_only, shell.options, shell.categories and soon.h.
- Compare: shell.categories (M:6495) and report.rear_pitched_only (M:6761) are sourced from mock code literals and compared by their quotes; report.flat_rear_not_offered carries its full stop (M:3284); every other value is compared with its LABELS line (M:3284).
- The M4 provenance table: every shown word, chip state and target maps to a page-text key, the signed field table or a rail list row.

P3, shown option as host state (32,800 bytes)
- Traps 16 and 17 bind here.
- Tests first, in reportNav:
  - the start value is the first drawn option in summary order; a press follows chipOpen with the #9 correction; the o3 and o7 rows (#26), with ids taken from the view;
  - the host takes a lot key prop (the parcel id) from mobile/app/(app)/parcel-tool/[parcelId].tsx and resets the shown option, chip and card when it changes: lot A to B with no null view between; the same lot with re-signed pictures keeps the shown option; a null view during the same lot's reload keeps it (Design ruling L1);
  - the shown option is the id plus the roof form read from scenes; the chip's pressed state is computed from that roof form; the twin retitle test uses a planted fixture holding both forms;
  - the shown option is always a drawn section at start, on lot change and on press; a press whose target is not drawn is inert and keeps the shown option; the rail list keeps the hidden targets (o5, o6, o8) for the rear and 6 units chips;
  - the question's shown value is the house_details section id, with the Renovate chip pressed there; with house_details_open false and house_details_entered false the Renovate press is inert (entry_off fixture); a target that is not_evaluated (the o9 case) draws that option's not-evaluated page;
  - the category press never writes ui.chip; closing a detail sheet moves neither the shown option nor the pressed chip;
  - ReportUi gains no key (report-gallery pins REPORT_UI_CLOSED).
- Build: chooseOption(id) in ReportPageHost.tsx is the one press path, with a marked place for the task-576 and task-585 effects; reportProps(view) stays callable with one argument; useReportShell.ts and ReportBinding.tsx. The cost-note close at ReportPageHost.tsx:222 stays.
- Compare: probe the __v12 panelKey and choose hooks. 375px and tablet: unchanged.

P4, category chip loop (46,750 bytes)
- Traps 16 and 18 bind here.
- Tests first:
  - three copies; copies 1 and 3 aria-hidden and not focusable; only the middle copy carries the report-cat-<category> testIDs;
  - pressed follows the shown option's category; the 420 ms slide takes the shorter way; the 140 ms settle driven by the onScroll offset; instant under Reduce Motion; the 18px mask; text 200 stays on one row;
  - the loop node's accessible name is the shell.categories content ref; each chip has an accessible name and a selected or disabled state, with the aria-hidden copies skipped;
  - catChip keeps min-h-[44px] (report-units PHONE list);
  - SurfaceRenderer sets scrollEventThrottle from the reportSizing constant;
  - surfaceRenderer.smoke: a host without onScroll throws unknown action, an existing tree is unchanged, the offset reaches the host as a plain number;
  - Design ruling B1: a zero category chip (the 4 not-permitted lots, the 7 houseplex-floor lots for Rental, a vacant lot's Renovate) is dimmed, aria-disabled and opens nothing; the Renovate press before details goes to the house_details question (count 6); SHOW_CATEGORY_COUNTS has a test for each side; words and counts are looked up by category id in CAT_ORDER, never by index (shuffled-counts test);
  - no chip tree mounts while the loading branch or the closing plays;
  - one 375 wide layout test: the loop neither wraps nor clips;
  - src/tests/property/report-rail.property.test.ts (fast-check): the shorter way never exceeds half the loop, centring clamps to the ends, fit rows are monotone;
  - no numeric or string prop on the loop node (textProblems).
- Guard table (kept, retargeted or deleted, with the guard moved): chipSelected, CATEGORY_CHIP, ui.chip.report and T17 deleted; T13, T15 and the hint half of T14 kept and retargeted to the new press; T16 stays; T-U2 retargeted to the lot-size sheet.
- Build: SurfaceRenderer.tsx (optional onScroll and onLayout, scrollEventThrottle), ReportBinding.tsx categoryChipsProps, reportPage.ts (SHOW_CATEGORY_COUNTS), and the slide maths and numbers in useReportShell.ts and reportSizing.ts.
- Compare: __v12 state().cats {cat, dup, on, rect, text}. 375px and tablet: centred at 375; centred with no scroll at 768.

P5, New Build rail (50,500 bytes)
- Traps 16, 17 and 18 bind here.
- Tests first:
  - toggles and targets per railModel for New Build; the stored roof form from scenes; one fixture per stored form (flat, pitched A, pitched B, none) for o4; a two-lot Secondary suite test (flat o4, pitched o4);
  - the stored form's chip pressed (amber, Check glyph, aria-pressed true, aria-disabled) with the Coming soon tag; the other form's chip dashed soon and never on;
  - the live chips listed above, with aria-pressed and the Check glyph on the pressed chip;
  - the lock note (role status, 2,600 ms and 260 ms, 46 px above the rail top) on planted o5 fixtures; the hide timer is cleared on each locked tap, on unmount and on lot change (double-tap test);
  - the rail chip class keeps min-h-[44px] (report-units PHONE list);
  - the rail top per category from railTopOf, and the 0.25 s opacity instant under Reduce Motion;
  - the last tapped chip is kept as the centring target (lastChip);
  - the amber colours; 380 ms centring; the edge fades; the rail hidden at ren-0 and while the loading branch or the closing plays;
  - an all-hidden category leaves the rail row empty with the three chips still drawn;
  - one 375 wide layout test: the rail neither wraps nor clips; text 200 follows the fit table;
  - each rail chip has an accessible name and a pressed or disabled state;
  - no numeric or string prop on the rail nodes.
- Build: ReportBinding.tsx, ReportPageHost.tsx, reportPage.ts, useReportShell.ts, tailwind.config.js, globals.css (then emit-web-theme --write) and the report-colours test; re-pin the golden colour count from 43 to 46.
- reportSizing.ts holds RAIL_H, RAIL_H2, the 6 gap and railTopOf, the values task-585 reads for its rest line.
- railFit.ts values are copied from the scratch capture script ~/Buildo-scratch/mcfrontend/card578/rail-fit-capture.mjs into mobile/__tests__/fixtures/rail-fit.mock.json, and reportSizing.logic.test.ts pins railFit.ts to it; report-units PHONE sees no 3.28 or 10.76 token.
- Compare: __v12 rail {rect, scroll, shift, max, fl, fr, chips, words}. 375px and tablet: one row at 375; one centred row at 768.

P6, Rental Build rail (16,200 bytes)
- Tests first: the two chips with the mock words; the Coming soon tag; 6 units never on; at o3 the stored form's chip is pressed and the other is soon, with one fixture per stored form (flat, pitched A, pitched B, none); aria-disabled; the press does nothing (a guard, no red claimed).
- Build: ReportBinding.tsx and reportPage.ts (catChipOff and catTextOff plus the .soon-t tag).
- Compare: against the CSS at M:934-935; the narrow ruled entry cites RR-1382.

P7, one-option page (46,300 bytes)
- Traps 16 and 17 bind here.
- Tests first:
  - the run is the shown option section plus every following ad section whose id is ad_ plus the option id or starts with that plus _p; the naming test is a prefix test accepting ad_oN and ad_oN_pK; a planted ad_o1_p2 row draws on o1 only;
  - ad_reno (no option key, report-page.json:8714) is in no run and the binding does not throw on it (Design ruling E1, RR-1386);
  - a shown option with no creative draws no ad section, a not_evaluated option draws none; one switch, ad_position_1, serves all options;
  - lot_size and lot_size_entered draw on every option page after the ad run until task-579 #13 moves them, tested at o1, o4 and a renovation option; house_details draws only as the question page; legal, lot, footer and sheet trail the page, as task-565 drew them;
  - the summary section is not drawn on the phone: it is skipped at the section loop; its data stays for storyRowsOf and shownOptionOf, and the loader closing counts are unchanged;
  - heartOf is keyed to the shown option: with heart.unloaded and o4 shown the line is drawn once and no other option draws it;
  - the press paths walked from option 1, Rental and Renovate at lane 0 and 1 reach every drawn section this card's presses reach on the v21 and renovation fixtures (task-585 #19 carries the press-path walk: from Renovate at lane 0 and 1, with house details entered, pressing the rows reaches option-r2 to option-r6 and every drawn renovation section on the renovation fixtures, so with this card walk every drawn option is reachable once the sheet and list go (regression#4));
  - backProps without the options parameter: skip and gear land on their own props;
  - the state screens' pill keeps its C9 form; T-N2 and T-H5d are re-pinned only where #27 changes the page pill;
  - the glance and the options sheet are absent; the heart is centred; the page changes at once on a page-key change; option 1 and option 2 are separate pages.
- Guard table: the Back half of reportPage.behaviour:732 retargeted to the lot-size sheet; the failed-picture guard re-pointed at the shown option's picture card; the page-tree-places-no-box half of golden:550 kept.
- Build:
  - ReportBinding.tsx: the run helper (template literal, no option literal, no maths); the summary skip; delete summaryItems, optionsBody and the options branch of barProps; remove the backProps options parameter and re-point its positional callers (ReportPageHost.tsx:313, goldens 309 to 324 and 656).
  - ReportPageHost.tsx: delete the options sheet, its state, the Back branch and effect (ReportPageHost.tsx:283-286) and the open_options and close_options actions.
  - SurfaceRenderer.tsx: delete the action cases.
  - reportPage.ts: delete the class barOptions (reportPage.ts:159), optionsCap, the glance classes (glanceList, glanceItem, glanceLabel, glanceTitle, glanceMax, glanceValueRow, glanceValue), summaryItem and the summary tile and sheet-row classes (sheetRow, sheetThumb, sheetText and the summary item classes used only by summaryItems and optionsBody). Keep thumbImage (the gallery dock image draws with it, ReportBinding.tsx:515), BUILD_STAGE_LAYOUT.cellThumb (buildAnimation.behaviour T26 pins it) and the loader text key barOptions (ReportBinding.tsx:1366, BuildAnimation.tsx:216); the thumb function in ReportBinding.tsx goes with summaryItems. Test: the gallery dock still draws its image and the loader band word options still reads build.bar.options.
  - Delete the content key options.hint; re-pin UNSHOWN.summary and golden:547; regenerate the props goldens.
- BottomSheetScrollView stays in use by the detail sheet, so the conformance count of 6 host parts does not move.
- Compare: the page against each option at 390. 375px and tablet: as task-565.

P8, comparison (55,200 bytes)
- Tests first: report-compare.logic and the property tests, for the new ELEMENT_MAP rows cats and rail and for the removed open entries.
- Build: report-compare.mjs, measure.ts, and the harness input <id> in report-compare.tsx. Remove the RULED_OPEN chips entry for task-578, the HIT_RULED_OPEN report-options-open entry and the topbar#heart RULED_OPEN_ROW.
- Narrow entries, each with its owner: the handle and panel stop (task-585 #11); the Renovate rail rows (task-585 #14); the cover title, address, legal and footer rows (task-579); cost.value, nbr.answer and bigger.answer (task-579, Design ruling G1); mock sponsor present, real page absent, nothing served (task-216), closing with task-566 #14; Rental soon (RR-1382); roof soon (RR-1388 item 3).
- Run (a) and (b) of the M2 line into m2-compare.txt; 375 is covered by the P4 and P5 tests.

Close (300 bytes)
- C0: re-read the cites at head.
- C1: report-schema.mjs --check green, then schema-strict.txt written last. Spec notes in 126 (outside its status block and the 11b.3 heading), 90 (after line 60), 98 (outside section 5) and 99 (no section 7 or 8 mandate heading, no section 3.1 row); dated notes on FE-45 and FE-41 in 135, test names in plain text with no backticks. Run generate-surface-handbook --write then --check (the fe.45 and fe.41 status lines of 136 move; the rule map stays unchanged), the registry generator --check and system-map --check.
- C2: report-capture --check (src/tests/fixtures/surfaces/report/ must stay unchanged; its fingerprint list is scripts/surfaces/report-checks.mjs:22-28); the mobile-never-do gate; report-gallery.logic; then the whole property folder, every reader, mobile jest and the src tests, all before the station.
- C3: the lane self-checks below; the M5 line counts and the M7 diff scan, written in REPORT.md.
- C4: review seats, each answer recorded as finding lines with its sha and ruled by the grounder; one fold of all findings; the fix check; commit messages checked for the trap 3 tokens.
- C5: the station, aiming for two runs. Write the panel and REPORT.md last.

L1 to L6 as plan steps
- L1: the station runs only when the card is finished (C5).
- L2: comparison per part (P1 to P8), then the whole (P8) at the M2 settings, before the station.
- L3: ruled differences are narrow fails-list entries from P0.
- L4: one fold of all review findings, with the fix check before the station (C4).
- L5: aim for two station runs.
- L6: size is reported at each part against the size table and the 350,000-byte stop.

Size (Design ruling F1, net of the moves; nothing cut, RR-1221)

| Part | Bytes |
|---|---|
| P0 | 11,000 |
| P1 | 41,500 |
| P2 | 12,200 |
| P3 | 32,800 |
| P4 | 46,750 |
| P5 | 50,500 |
| P6 | 16,200 |
| P7 | 46,300 |
| P8 | 55,200 |
| close | 300 |
| unallocated | 37,000 |
| total | 349,750 against the 350,000 stop |

- If P5 passes its figure, the next move is the lastChip memory and the ad-absent test, to task-566 and task-579.
- Undo: keep the moved items on this card and stop at 350,000 with a report.

Outcome forms (Design ruling D1)
- A MED or higher BUG closes only by fixed:<sha> <path> or by the operator's own words recorded as a decision.
- ruling: is never written for an orchestrator decision (RR-1379 L5).
- task: is only for DEFER; wontfix and pile close only LOW and NIT.
- Quotes are 20 or more characters from one cited line, with no double quote, backtick or asterisk.

Lane self-checks before review
1. A value that differs from the mock.
2. A reader or pin left red or unlisted, including report-no-maths, option-literal-scan and report-mobile.
3. A state the mock has and the build lacks: pressed, disabled, Reduce Motion, text 200, 375px, tablet.
4. A part built new where an existing part fits.
5. An acceptance line settled for less than its words.

Checklist A to F
- A1 size: 349,750 bytes net of the moves, under the 350,000 stop (Design ruling F1). The panel split to task-585 is done under RR-1381.
- A2 files and readers: the Files line, plus the readers list below.
- A3 ids: MF-165 and round-308 are owned by ADOPT.NAV. No FE id is claimed (FE-45 and FE-41 notes).
- A4 open choices: E1 to E16 above, each labelled and each with its undo.
- B: tests are written first and quote mock values.
- C: comparison per part, then the whole in P8 with the full M2 matrix (a) and (b).
- D: failure paths, above.
- E: traps 1 to 18, above.
- F: phone card, below.

Phone card: the phone-install modules are linked at lane launch.
- What the operator newly sees:
  - three category chips in a loop; a chip with nothing behind it is dimmed;
  - the New Build and Rental rail under them: the stored roof form's chip amber with a check and the Coming soon tag, the other roof form dashed Coming soon, 6 units Coming soon;
  - the lock note, on planted fixtures only, since the rear chip is not offered today;
  - one option per page, the page changing at once, each option's ad at its end when one is served (none is served today);
  - at Renovate, the renovation pages without their rail rows until task-585;
  - no Show all options button and no glance list; the heart centred.
- Mock settings to compare: ?chip=nb|ren|rent, &details=entered, lane=1, Reduce Motion on and off, text 100 and 200, widths 360, 390 and 768.

Not built (each owed line names its existing card and acceptance number, RR-1018)
- task-585 (MF-170): #9 is this card's #19 whole; #10 the panel part of #21; #11 the handle and panel-stop rows of #22; #12 the panel return to rest at an option change (the panel part of #20).
- task-585 #14 (new): the Renovate Existing rows with their full-title aria-label (a content ref), the already-on press that only recentres and opens nothing, no sideways scroll, and fit at 360 (this card's #13 and the renovation part of #16). Task-585 #19 carries the press-path walk: from Renovate at lane 0 and 1, with house details entered, pressing the rows reaches option-r2 to option-r6 and every drawn renovation section on the renovation fixtures, so with this card walk every drawn option is reachable once the sheet and list go (regression#4).
- task-585 #15 (new): the 260/300/120 page cross-fade with its single animation owner and the rapid double-press test (the fade part of #20).
- task-585 #16 (new): the animated 0.3 s rail top move (the move part of this card's #11).
- task-585 #17 (new): the page-change announcement, heading and focus retention.
- task-585 #18 (new): the page scroll reset at an option change (M:6900).
- task-586 Part A (MB-124, MF-171; RR-1393): the server read of both roof arms.
- task-575 #29 (owed from task-586): the phone read of both roof arms; the soon chips turn pressable when that form is stored, with the both-forms fixture test.
- task-575 #30 (new): the rear chip's live use under the rear option rule of #10, inert while o5 and o6 are hidden; the switch-on card adds only the ready-list row.
- task-575: the live model and the RR-1374 text cap (#28).
- task-576: the hint, hold and landing (#10); #29 (new): the v13-in landing fade (M:8522-8525) that shows the chips and rail again under #10.
- task-566 #14 (new): the ad_oN_pK draw order, the planted draw and the ad-absent comparison row; also the mock_only words and the ads' contents.
- task-579 #24 (new): the other roof form's page figures, the empty cells of o7 and o9 to o13, and the ruled-open rows of G1; also F13 and the per-option page contents; #13 moves lot_size.
- Not built anywhere: the mock-only trial switch SW.tc (M:6455).
- Nothing else is cut (RR-1221).

Readers not on the Files line, not changed
- .husky/pre-commit-checks.sh: not changed, it runs report-schema.mjs --check as a command, and gate RS-17 keeps that command and its exit codes as they are
- mobile/app/(app)/parcel-tool/account.tsx: not changed, it renders the account tree through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it renders the deletion tree through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it renders the address list through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/index.tsx: not changed, it renders the search page through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it renders the semi question through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/tracked.tsx: not changed, it renders Tracked Lots through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/scripts/check-spec99-matrix.mjs: not changed, it compares the Spec 99 section 3.1 field table with the profile schema; the Spec 99 note adds no field row
- mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it renders the gate screens through SurfaceRenderer and touches no report action or scroll prop
- mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it reads only BUILD_STAGE_LAYOUT of reportPage.ts, none of whose members P7 deletes; cellThumb stays because buildAnimation.behaviour pins it, and the loader text key barOptions stays
- mobile/src/components/surfaces/SearchBinding.tsx: not changed, it reads only REPORT_HEX of reportPage.ts, which this card does not rename or remove
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports binding types and helpers from ReportBinding.tsx that this card neither renames nor removes
- mobile/src/hooks/useWallState.ts: not changed, it renders the wall through SurfaceRenderer and uses none of the removed actions or the new scroll props
- scripts/analysis/gates/mobile-never-do.mjs: not changed, it cites Spec 90 lines 55 to 60, and the Spec 90 note is appended after line 60 so no cited line moves; it also scans ReportBinding, ReportPageHost, SurfaceRenderer, useReportShell and railFit.ts, the new code uses no DOM name, and C2 runs the gate
- scripts/analysis/gates/rule-map.mjs: not changed, it is the shared handbook CLI shell; the regenerated Spec 136 line for fe.45 needs no change to it
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads the FE rows owned and their ids from Spec 135; the FE-45 note adds no row and no id
- scripts/surfaces/emit-mobile-theme.mjs: not changed, it hashes only the role source colours of tailwind.config.js, and the three new report-rail keys are not role sources
- scripts/surfaces/emit-web-theme.mjs: not changed, the generator is run with --write to refresh theme.generated.json for the three new colour vars; its code is unchanged
- scripts/surfaces/generate-surface-handbook.mjs: not changed, the generator is run with --write for the FE-45 dated-note count; its code is unchanged
- scripts/surfaces/house-details-golden-capture.ts: not changed, it calls houseSectionProps and reads the view member of the house details props golden, neither of which this card changes
- scripts/surfaces/report-page-capture.ts: not changed, the writer is run with --write after the rail key lands; its code and its fingerprint list are unchanged
- scripts/violations/generate-surface-registry.mjs: not changed, the registry generator is run to refresh the registry and the queue; its code is unchanged
- src/app/admin/report-preview/goldens.ts: not changed, it imports the v21 and report goldens whole; their content changes only in the page-table fingerprint line
- src/app/layout.tsx: not changed, it imports globals.css as a stylesheet, and three added colour variables need no change to the layout
- src/components/surfaces/web/AdminMantineProvider.tsx: not changed, it merges theme.generated.json, whose colour keys stay the same; only its input sha comment moves
- src/lib/parcels/lot-view-rule.ts: not changed, it reads the lot view rows of the page table, and the new rail list leaves those rows as they are
- src/lib/placements/preview.ts: not changed, it imports two report goldens that report-capture leaves unchanged, since its fingerprint has no page-table file
- src/lib/report-projection/pictures.ts: not changed, it reads scene_facts and option sections of the page table, which the rail list leaves as they are
- src/lib/report-projection/project.ts: not changed, it reads ready, accepted and the sections of the page table; the rail list is not projected to the server view
- src/lib/surfaces/maxbld-landing.ts: not changed, it imports the landing sample, which changes only in its page-table fingerprint lines
- src/lib/surfaces/report/data.ts: not changed, it builds the page from sections and the other table keys it already reads; the rail list is emitted to the phone slice only
- mobile/__tests__/daylightApp.test.ts: not changed, it maps the 18 theme roles to existing report keys of tailwind.config.js, and the new rail keys are not roles
- mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, it renders the lot map through SurfaceRenderer, which keeps every component, icon and action it uses
- mobile/__tests__/lotMapScreens.golden.test.ts: not changed, it reads only the route of the detail descriptor, and this card edits no route in that descriptor
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it reads the view and checked members of two props goldens, and the props write leaves those members as they are
- mobile/__tests__/schemas.test.ts: not changed, it parses the view member of the page_v21 props golden and runs reportProps on it; the view does not change and reportProps still returns
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it imports ReportPageHost only for the semi question route, which draws no chip, rail or options sheet
- mobile/__tests__/spec99.mandates.lint.test.ts: not changed, it reads the Spec 99 sections 7 and 8 mandate headings, and the Spec 99 note adds no mandate heading
- mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx: not changed, it renders the tracked rows through SurfaceRenderer, which keeps every part those rows use
- mobile/__tests__/trackedScreens.golden.test.ts: not changed, it renders the tracked goldens through SurfaceRenderer, which keeps every part and action they use
- mobile/__tests__/useParcelLookup.test.ts: not changed, it serves the view member of the page_v21 props golden, which the props write does not touch
- mobile/__tests__/fixtures/surfaces/: not changed, these are emitted copies of other surfaces goldens; the detail surface has no golden copy, so the emit run rewrites none of them
- mobile/__tests__/fixtures/account.situations.json: not changed, the account situations are a fixture of the account screen, which this card does not draw
- mobile/__tests__/fixtures/lotMap.situations.json: not changed, the lot map situations are a fixture of the lot map screen, which this card does not draw
- mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, the search situations are a fixture of the search screen, which this card does not draw
- mobile/__tests__/fixtures/tracked.situations.json: not changed, the tracked situations are a fixture of Tracked Lots, which this card does not draw
- mobile/__tests__/fixtures/wall.situations.json: not changed, the wall situations are a fixture of the wall screen, which this card does not draw
- src/tests/backlog/: not changed, the backlog tool tests name these card paths as strings in replay, light-path and readers cases; the card renames and deletes no named path
- src/tests/fixtures/surfaces/: not changed, these goldens are fingerprinted on their own descriptor, content and contract files, none edited here; report-capture --check confirms the report folder
- src/tests/fixtures/layer3/golden-25/: not changed, the golden-25 lot fixtures are engine inputs and expectations, read beside the page table but holding none of its keys
- src/tests/fixtures/cost/: not changed, the cost scenario fixtures hold engine areas and cost keys, which the rail list in the page table does not touch
- src/tests/fixtures/mcbylaws-gate/: not changed, the gate driver fixture reads Spec 135 FE row ids, and the FE-45 note adds no row and no id
- src/tests/fixtures/report-lots/: not changed, the six-lot comparison fixture holds lot inputs that the new ELEMENT_MAP rows read without needing a change
- src/tests/admin-report-preview-live.logic.test.ts: not changed, it reads the option sections of the page table for the admin preview; the rail list adds no section
- src/tests/customer-report-read.logic.test.ts: not changed, it reads the sections and flags of the page table, which the rail list leaves as they are
- src/tests/deepseek-exec-policy-parity.infra.test.ts: not changed, it names the system map path as a string, and the map stays at that path
- src/tests/fix-tune.logic.test.ts: not changed, it reads PAGE_SETTINGS and the whitelist in the emitter, and the rail emit changes neither
- src/tests/gate-spec-diff.infra.test.ts: not changed, it names the system map path as a string, and the map stays at that path
- src/tests/hooks-composition.infra.test.ts: not changed, it pins the hook commands and pin routes, and the card adds no hook command; the Spec 98 note sits outside section 5
- src/tests/mcbylaws-frontend.logic.test.ts: not changed, it reads FE row ids and owners from Spec 135, and the FE-45 note adds no row
- src/tests/mcbylaws-gate.logic.test.ts: not changed, it reads FE row ids from Spec 135, and the FE-45 note adds no row
- src/tests/mctest/sweep.logic.test.ts: not changed, it serves the view member of the page_v21 props golden, which the props write does not touch
- src/tests/media-contract.logic.test.ts: not changed, it reads the picture parts of the page table, which the rail list leaves as they are
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, every new non-null assertion in ReportBinding.tsx carries its reason comment, so the pinned count rule holds
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads the cost parts of the page table, which the rail list leaves as they are
- src/tests/parcel-lot-view.logic.test.ts: not changed, it reads the lot view rows of the page table, which the rail list leaves as they are
- src/tests/parcel-tool-meter.logic.test.ts: not changed, it reads the meter config of the detail descriptor, and this card edits no config member
- src/tests/parcels-lookup-page.logic.test.ts: not changed, it reads the view and response fixture members of goldens that change only in the fingerprint line
- src/tests/parcels-tracked.infra.test.ts: not changed, it reads the ready list and option sections of the page table, which the rail list leaves as they are
- src/tests/placements-preview.logic.test.ts: not changed, it reads two report goldens that report-capture leaves unchanged
- src/tests/proof-slice.logic.test.ts: not changed, it names the report-failure test as a string, and that test stays at its path
- src/tests/property/report-counts.property.test.ts: not changed, it reads the categories and option sections of the page table, which the rail list leaves as they are
- src/tests/report-fields.infra.test.ts: not changed, it reads the field whitelist of the detail descriptor, and this card edits no whitelist entry
- src/tests/report-lotset-mirror.logic.test.ts: not changed, it reads the lot set rows of the page table, which the rail list leaves as they are
- src/tests/report-mock-manifest.logic.test.ts: not changed, it reads the standard element bindings of the page table, which the rail list leaves as they are
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, it is the pin test for report-page goldens and is run in C2; the regenerated goldens keep their expiry stamps
- src/tests/report-roof-pair.logic.test.ts: not changed, it reads roof_forms and the roof arms of o3, o4 and o8, which the rail list reads without changing
- src/tests/semi-question-design.logic.test.ts: not changed, it checks that SurfaceRenderer grows only by addition and keeps its icon names; the new props are additions
- src/tests/spec-notes-1b.logic.test.ts: not changed, it finds one 2026-11-20 note in Spec 126 and Spec 135 by its marker; the new notes use other markers
- src/tests/spec134-resolve-bylaws.logic.test.ts: not changed, it names the system map path as a string, and the map stays at that path
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, it reads option section ids of the page table, which the rail list leaves as they are
- src/tests/surface-registry.infra.test.ts: not changed, it checks the registry and queue equal their generator output, and both are regenerated in P1
- src/tests/surfaces/contract-binding.logic.test.ts: not changed, it reads FE rows of Spec 135 and the report-schema exports, and neither the rows nor those exports are renamed
- src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, it checks Spec 136 and the rule map equal the generator output, and Spec 136 is regenerated in C1
- src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, it copies the listed paths into a scratch tree; the paths still exist and railFit.ts is not read by any copied gate
- src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Spec 126 status block and the 11b.3 heading, and the Spec 126 note is appended outside both
- src/tests/surfaces/nav-by-route.logic.test.ts: not changed, the rail and chip presses are disclosure actions, not NAV actions, and select_slide stays in ReportBinding.tsx
- src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, it resolves backticked test paths in Spec 135 lock cells, and the FE-45 note names tests in plain text only
- src/tests/surfaces/render-smoke.logic.test.ts: not changed, it reads FE rows of Spec 135 by id, and the FE-45 note adds no row
- src/tests/surfaces/report-binding.logic.test.ts: not changed, it lists report-schema.mjs among the binding inputs by path, and the file stays at that path
- src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, it imports loadInputs from report-schema.mjs, which keeps its signature
- src/tests/surfaces/report-checked.logic.test.ts: not changed, it reads the checked-screen block of globals.css, and the three new colour vars sit outside that block
- src/tests/surfaces/report-footer-date.logic.test.ts: not changed, it reads the footer rows of the page table and report-schema exports, which keep their shape and names
- src/tests/surfaces/report-gallery.logic.test.ts: not changed, it pins ReportUi and REPORT_UI_CLOSED, which stay byte-identical because the shown option lives outside ui; C2 runs it
- src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, it runs report-schema.mjs --check and needs it green, which P1 keeps with the md row regenerated
- src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, it reads option section parts of the page table, which the rail list leaves as they are
- src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, it reads option section parts of the page table, which the rail list leaves as they are
- src/tests/surfaces/report-image-select.logic.test.ts: not changed, it imports loadInputs from report-schema.mjs, which keeps its signature
- src/tests/surfaces/report-mobile.logic.test.ts: not changed, its props rule passes because the new nodes carry only booleans and action objects and every content ref exists
- src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, it reads the neighbourhood parts of the page table and a v21 web golden whose content does not change
- src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, it imports report-schema.mjs helpers that keep their names and signatures
- src/tests/surfaces/report-page.logic.test.ts: not changed, it names reportScreens.golden.test.ts as the mobile golden test of F02, which stays at that path
- src/tests/surfaces/report-page.ui.test.tsx: not changed, it reads web colour vars by name and the heart words of the content file, which this card keeps
- src/tests/surfaces/report-projects-part.logic.test.ts: not changed, it reads a v21 web golden whose content changes only in the fingerprint line
- src/tests/surfaces/report-sheet-a11y.ui.test.tsx: not changed, it reads existing web colour vars by name, and this card changes no existing value
- src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, it reads a v21 web golden whose content changes only in the fingerprint line
- src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, it reads anchored dated notes in Spec 126 and Spec 135; the new notes go after the anchors it reads
- src/tests/surfaces/screen-fixture.ts: not changed, it is a helper that names Spec 126 as an identity string, which stays at that path
- src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, it reads the tagline text of surfaceRenderer.smoke, which this card leaves as it is
- src/tests/surfaces/spec-paths.infra.test.ts: not changed, it checks that the spec paths cited in Spec 135 exist, and the FE-45 note cites only existing paths
- src/tests/surfaces/surface-conformance.logic.test.ts: not changed, the host keeps its 6 parts, the renderer adds props and no component, and both theme checks pass after the P5 rerun
- src/tests/surfaces/surface-goldens.ts: not changed, it maps F02 to reportScreens.golden.test.ts, which stays at that path
- src/tests/surfaces/surface-validate.infra.test.ts: not changed, it runs the generators by path, and report-schema.mjs and emit-mobile-surfaces.mjs keep their CLIs
- src/tests/surfaces/surface-validate.logic.test.ts: not changed, it lists the generators by path for the S-gen step, and those paths and CLIs stay the same
- src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, it reads the user_input parts of the page table, which the rail list leaves as they are
- src/tests/surfaces/web-daylight.logic.test.ts: not changed, it checks that each report class resolves to a globals.css key, and the new keys resolve
- src/tests/surfaces/web-landing.logic.test.ts: not changed, it reads the landing sample and web colour vars, which change only in the fingerprint line and by three additions
- src/tests/surfaces/web-landing.ui.test.tsx: not changed, it reads existing landing colour vars of globals.css by name, and none of them changes
- src/tests/system-map.infra.test.ts: not changed, it checks the system map equals its generator output, and the map is regenerated in P1
- src/tests/web-library-css.logic.test.ts: not changed, it checks the layer order of globals.css and that no library sheet is imported; adding colour vars changes neither

Plan review round 1: 123 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-578/GROUNDER-PLAN.md; triage docs/reports/reviews/task-578/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded report-schema.mjs --
plan-compliance-agents-s5-1to3#2 HIGH folded the six lots x text
plan-compliance-agents-s5-1to3#3 HIGH folded The M4 provenance ta
plan-compliance-agents-s5-1to3#4 HIGH folded C3 writes in REPORT.
plan-compliance-agents-s5-1to3#5 HIGH folded seat-integration-1.m
plan-compliance-agents-s5-1to3#7 HIGH folded A MED or higher BUG
plan-compliance-agents-s5-1to3#8 HIGH folded the Renovate Existin
plan-compliance-agents-s7-s11#1 HIGH folded Run (a) and (b) of t
plan-compliance-agents-s7-s11#3 HIGH folded M1: answered by trap
plan-compliance-agents-s7-s11#4 MED folded Each part P1 to P8 w
plan-compliance-agents-s7-s11#5 MED folded 349,750 against the
plan-compliance-agents-s7-s11#6 MED folded reportSizing.ts hold
plan-compliance-agents-s7-s11#7 MED folded the already-on press
plan-compliance-inc-1#1 MED folded P4 and P5 mount no c
plan-compliance-inc-1#2 HIGH folded x states 0, rm, part
plan-compliance-inc-1#3 HIGH folded the RS-13 dry report
plan-compliance-inc-1#4 HIGH folded the values task-585
plan-compliance-inc-1#6 HIGH folded in mobile/src, src/l
plan-compliance-inc-1#7 MED folded recentre only, no si
plan-compliance-mobile-90#1 HIGH folded the rail top per cat
plan-compliance-mobile-90#2 MED folded while a request is l
plan-compliance-mobile-90#3 HIGH folded plus the 12 storeys-
plan-compliance-mobile-90#4 MED folded a test green before
plan-compliance-mobile-90#5 MED folded RR-1382 supersedes #
plan-compliance-mobile-90#7 MED folded no sideways scroll,
plan-compliance-mobile-90#8 MED folded wontfix and pile clo
plan-compliance-mobile-98#1 HIGH folded the ADOPT.COMPARE sw
plan-compliance-mobile-98#2 HIGH folded then schema-strict.t
plan-compliance-mobile-98#3 HIGH folded names the deleted co
plan-compliance-mobile-98#4 MED folded the P2 provenance ta
plan-compliance-mobile-98#5 MED folded seat-reality-check-1
plan-compliance-mobile-98#6 MED folded The asked choice of
plan-compliance-mobile-98#7 MED folded no chip tree mounts
plan-compliance-mobile-98#8 MED folded P6 names its press-d
plan-compliance-mobile-99-p1#1 HIGH folded ruling: is never wri
plan-compliance-mobile-99-p1#2 HIGH folded Run node scripts/ana
plan-compliance-mobile-99-p1#3 HIGH folded regenerated at the p
plan-compliance-mobile-99-p1#4 HIGH folded the 0.25 s opacity i
plan-compliance-mobile-99-p1#5 MED folded barOptions, optionsC
plan-compliance-mobile-99-p2#1 HIGH folded (b) widths 360, 390
plan-compliance-mobile-99-p2#2 HIGH folded write schema-strict.
plan-compliance-mobile-99-p2#4 MED folded #19 whole moved to t
plan-compliance-mobile-99-p2#5 HIGH folded seat-regression-1.md
plan-compliance-mobile-99-p2#6 MED folded the rail hidden at r
plan-compliance-mobile-99-p2#7 HIGH folded the options sheet st
plan-compliance-mobile-99-p2#8 HIGH folded no mock sample value
plan-compliance-ms-1#1 HIGH folded C1 writes it again l
plan-compliance-ms-1#2 HIGH folded prove no node of the
plan-compliance-ms-1#3 HIGH folded each failed pair fix
plan-compliance-ms-1#4 MED folded The six Renovate chi
plan-compliance-ms-1#6 MED folded C4 records any later
plan-compliance-ms-1#7 MED folded the re-use map plus
plan-compliance-ms-1#8 MED folded the lane self-checks
plan-compliance-plan-protocol#2 HIGH folded M2: answered in P8 i
plan-compliance-plan-protocol#3 HIGH folded no option is accepte
plan-compliance-plan-protocol#4 MED folded Loader and closing h
plan-compliance-plan-protocol#5 HIGH folded Equal-mode switch SW
plan-compliance-plan-protocol#6 HIGH folded Rail top follows the
plan-compliance-plan-protocol#7 HIGH folded their targets stay i
plan-compliance-plan-protocol#8 MED folded and the reused parts
plan-compliance-step-132#1 HIGH folded the animated 0.3 s r
plan-compliance-step-132#2 HIGH folded then the whole in P8
plan-compliance-step-132#4 MED folded as the mock's .v13-h
plan-compliance-step-132#5 MED folded REN_GROUPS rows ADD
plan-compliance-step-132#6 MED folded by P1 first and C1 l
plan-compliance-step-132#7 MED folded each answer recorded
plan-compliance-step-132#8 MED folded the rear chip's live
plan-compliance-surface-136#1 HIGH folded orchestrator decisio
plan-compliance-surface-136#2 HIGH folded then the whole (P8)
plan-compliance-surface-136#3 MED folded The Coming soon form
plan-compliance-surface-136#5 MED folded the v13-in landing f
plan-compliance-surface-136#6 MED folded so scripts/surfaces/
plan-compliance-surface-136#8 MED folded C1: report-schema.mj
plan-engineering-eng-all#3 MED folded src/tests/property/r
plan-error-paths#1 MED folded a press whose target
plan-error-paths#2 MED folded With no drawn option
plan-error-paths#3 MED folded The page cross-fade
plan-ux#1 MED folded with aria-pressed an
integration#1 HIGH folded the naming test is a
integration#2 MED folded the soon chips turn
integration#3 MED folded the shown option is
integration#4 MED folded SurfaceRenderer sets
integration#5 MED folded ReportUi gains no ke
integration#6 MED folded 2,600 ms and 260 ms,
integration#7 MED folded lot_size and lot_siz
integration#8 MED folded into mobile/__tests_
reality-check#1 HIGH folded so Coming soon is a
reality-check#2 HIGH folded at an o3 stored flat
reality-check#3 MED folded live on 12 of 1,917
reality-check#4 MED folded a zero category chip
reality-check#5 MED folded the question's shown
reality-check#6 MED folded cost.value, nbr.answ
reality-check#7 MED folded a shown option with
regression#1 HIGH folded the host takes a lot
regression#2 MED folded with heart.unloaded
regression#3 MED folded the Renovate press b
regression#4 MED folded RS-17 converse: ever
regression#5 MED folded the Back half of rep
regression#6 HIGH folded the summary section
regression#7 MED folded a dated FE-41 note s
regression#8 MED folded the category press n
regression#9 MED folded never by index (shuf
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): for acceptance #19 replace: ...Escape or Back returns it to rest after the cost note and the settings sheet have closed (task-565, M:7042)...(rest as written).

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): for acceptance #14 replace: ...'The {rear} comes with a pitched roof only.' (key to be added by this card; the mock holds it as a function, rearFlat M:6761)...

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (PLAN-565-v2): task-565 leaves the options sheet opened from the bar address unchanged; #20 here removes it. The task-564 note asking task-565 for chipSelected and chipOpen is met by #8 and #9 here. task-565 adds shownOption and a harness chips group recorded ruled open, closing with this card.

Dated note 2026-12-23 (from task-565 fold): shownOption starts at the first option section the page draws in summary order (no accepted list is sent, report-page.json:684); the roof chip is what makes the o1 and o2 bubble titles differ after the on-phone roof-word drop (O2); the harness top bubble is group topbubble, while bubble stays the concept name bubble; the chips group is ruled open to this card.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.

Dated note 2026-12-24 (RR-1381, orchestrator decision under RR-1238; pre-plan text ~/Buildo-scratch/mcfrontend/card578/SCOPE-GROUNDER-N3.txt, given whole to the planner): SPLIT AT REGISTRATION. This card keeps the chips, the rail, the one shown option, the one-option page, the removal of the options sheet and the glance list, #26 and #27. The swipe-up panel moves to task-585 (MF-170, ADOPT.NAV-2): acceptance #19 whole, the panel part of #21 (the hidden rail at the renovation question stays here), and the handle and panel-stop rows of #22; the plan answers those three as moved to task-585 and rules the handle and panel-stop comparison rows open to it, narrowly. Size after the split: expected about 300,000, stop 350,000 (the size line in the Description is superseded). Corrections, the mock's code wins (RR-1347): #18 option-1 and option-2 are two pages with the cross-fade; only 3/3F, 4/4F and 8/8P share a page (baseId M:6255, panelKey M:6883). #9 a press on the shown category's chip only re-syncs when the shown option is that category's first option; otherwise it opens the first option (M:7031). Open with the operator (RR-1381 item 4): what the Rental Build rail shows while 6 Units is hidden and option 3 holds one roof set; the planner plans it as its own build part so the answer changes one part.

2026-12-24 taken on the board at lane launch (lane mcnav578, worktree /Users/brettpreston_macmini/Buildo-wt-mcnav578, branch wf2/mcnav578), RR-0240

Dated note 2026-12-24 (lane mcnav578, P0 commit 0): report-schema.mjs --check green at the first step (RS-13 WARN 12, no option accepted, M3); prereg-MF-165-1.json (round 308) committed alone with the panel record MF-165.json, the card file, the lane records TASK and NEXT.md and the review context context-r3.md, before any frontend path moves. The CoA totals are copied by script from prereg-MB-122-2.json (round 313, the newest prereg round on this tip).

Dated note 2026-12-24 (lane mcnav578, P1 tests first): RS-17 T1 to T8 in src/tests/report-schema.logic.test.ts and the slice rail test in src/tests/surfaces/build-animation-content.logic.test.ts, shown red by a refused commit (docs/reports/red-evidence/MF-165/p1-red.txt).

Dated note 2026-12-24 (lane mcnav578, P1 build): the rail list in report-page.json (open presses, the nb and rent toggle states, the ren one-of groups: the mock's chipOpen, railModel and REN_GROUPS as data, compared row by row in docs/reports/red-evidence/MF-165/p1-generators.txt, all MATCH); gate RS-17 in report-schema.mjs (a Rental press names no roof form: it opens o3 in its stored form, card #9 as amended); emit-mobile-surfaces carries rail into the slice; generators in the order of p1-generators.txt; report-schema --check green with RS-17 PASS; schema-strict.txt written (RS-13 WARN 12 unchanged, no option accepted). No pin in report-categories.logic moved: it pins no page-table key the rail list touches.

Dated note 2026-12-24 (lane mcnav578, P2 tests first): the P2 words test in mobile/__tests__/reportScreens.golden.test.ts (17 keys with their mock values, and every rail content key in the slice). The options.hint removal moves with its user to P7, where the plan deletes the content key: removing it in P2 would leave the options button's spoken hint unresolved until P7 (reportPage.behaviour pins the slice to SCREEN_CONTENT_KEYS).

Dated note 2026-12-24 (lane mcnav578, P2 build): 17 content keys in mobile_parcel_detail.content.json with the mock values, NAV_CONTENT_KEYS joined to SCREEN_CONTENT_KEYS in ReportBinding.tsx, the slice regenerated; reportScreens.golden and reportPage.behaviour green (184). Compare: shell.categories (M:6495) and report.rear_pitched_only (M:6761) by their quotes, report.flat_rear_not_offered with its full stop (M:3284), the rest by their LABELS line (M:3284): all equal. The descriptor needed no change (it lists no content key).

Dated note 2026-12-24 (lane mcnav578, P3): the shown option is host state in ReportPageHost (chosen with its lot key; chooseOption the one press path with the marked place for task-576 and task-585), read by useReportShell (chosen counts while drawn, else shownOptionOf); openTargetOf, shownPairOf and categoryOfShown in useReportShell.ts; the page view type carries scenes; the route passes lotKey. The category chip press goes through chooseOption and never writes ui.chip; the pressed chip is the shown option's category, handed to categoryChipsProps as a derived choice until P4 replaces the row. reportPage.behaviour T14's select half is retargeted now, because the press changes in this part (prior pin kept in a dated comment); the rest of the P4 guard table stays for P4. The not_evaluated target case (o9) is left to P7, where the one-option page draws it. Tests: reportNav P3 (9, red in p3-red.txt; three named guards), mobile report suites 387 green.

Dated note 2026-12-24 (lane mcnav578, hand-over at a part boundary): P0 to P3 landed (606eaf776, 3d5bbbfd4, 45622a4d1, 6ff6983ec, 5073e8afb); measured review-diff 99,377 bytes against the cumulative budget 97,500 for P0 to P3 (unallocated 37,000 covers it). NEXT.md in docs/reports/lanes/2026-12-24/mcnav578/ holds the state, the deviations and what is left (P4 to P8, close).

2026-12-24 lane mcnav578 (resume at P4), grounder Sonnet-Gate-Panel-G578: (1) panel record docs/reports/panels/MF-165.json kept as committed at P0 and finalised once at C5; trap 11 is read as the final content and verdict written once at C5 (panel.mjs:12-14 needs the record in the commit's own tree; plan P0 line; precedent da121ca74). (2) gate ref move: the gate runs with --allow-ref-move for the lane's own commits and the board move dba49d228 to 0bf4da1ea, reason: that is the orchestrator's records work; no file on task-578's Files line and no task-578 card text was touched by it.

Dated note 2026-12-24 (lane mcnav578, P4): the category chips are the mock's three-copy loop (categoryLoopProps; CAT_ORDER is the rail list's open order); copies l and r hidden from the screen reader and not focusable, only the middle copy carries report-cat ids; words and counts by category id (derived cats.<id>); the zero rule B1 (count 0 or no item: dimmed, disabled, opens nothing); SHOW_CATEGORY_COUNTS (reportPage.ts, false) gates the digit count and the Lock glyph, the hint stays. The press is open_category (chooseOption); chipSelected, CATEGORY_CHIP and the ui.chip.report write are gone, T17 deleted, T12-T16 and T19 retargeted with dated notes. SurfaceRenderer gains onScroll and onLayout (strip_scroll, strip_layout: plain numbers to the host) and sets scrollEventThrottle from reportSizing SCROLL_THROTTLE_MS when a ScrollView has onScroll; the ScrollView ref is derived data (loop.ref). useChipLoop (useReportShell.ts) places the row at once, slides 420 ms (motion.loopMs, 0 under Reduce Motion) the shorter way by requestAnimationFrame and the buildScene ease, settles to the middle copy, and steps a hand scroll back into the middle copy 140 ms after it rests; the loop maths is in reportSizing.ts (loopCentre, loopNearest, loopPeriod, loopSettle, loopShare, loopMaskXml). The 18 px mask is an SvgXml overlay in the page colour (derived loop.mask, shell.loopMask). Deviations: (1) grounder Sonnet-RailFit-G578: the rail-fit capture is the lane's own /Users/brettpreston_macmini/Buildo-scratch/lanes-20261224/mcnav578/capture/rail-fit-capture.mjs (the planned card578 path is outside the write scope and never existed); railFit.ts, rail-fit.mock.json and the monotone property land in P4 (trap 6); the table holds the Renovate two-row step (task-585's rows) and the New Build and Rental scroll room per width and text size. (2) T-U2 retargeted to the settings sheet alone (Back closes it, the page stays): with the lot-size sheet open the Back chain closes the detail first, which is T-U2b, so 'ahead of the lot-size sheet' does not hold. (3) motionOf gains loopMs, T-S6 re-pinned with a dated note. Red: p4-red.txt (17 failed on the HEAD sources).

Dated note 2026-12-24 (lane mcnav578, hand-over at the P4 boundary): P4 landed a95cf1e79; measured review-diff 180,948 bytes against the cumulative budget 144,250 (P4 alone about 78,000 against 46,750; railFit.ts, its fixture and the monotone property came forward from P5 by grounder ruling Sonnet-RailFit-G578). The remaining budgets P5 to close (168,500) leave 349,448 with no unallocated room, so the Design ruling F1 grounder ruling is taken before P5 is built. NEXT.md holds the state.

Dated note 2026-12-24 (lane mcnav578, Size-Grounder-V4 under RR-1238, RR-1311 and mcadopt-standard E2; orchestrator decision, not a ruling; reversible): measured review diff after P4 is 180,948 bytes against the cumulative budget 144,250 (P4 alone 81,571 against 46,750). Re-priced: expected about 394,000, high about 468,000, stop 470,000, from the parts P5 to close. Nothing is cut (RR-1221) and no card is split after its plan (RR-1238); the F1 moves stay held and are named in the Size-Grounder-V4 file. Per-part check at every boundary; any reading over 420,000 before the close goes to a grounder. Undo: restore stop 350,000 and let the lane stop and report at it.

2026-12-24 P5 built (New Build rail): railModelOf (live, lock, soon per stored roof form; rear chip not offered while o5 and o6 are hidden; locks tested on planted o5 and o6), railProps and the lock note (role status, 2,600 ms hold, 260 ms fade, cleared on a new tap, a lot change and unmount), useRail (lastChip, 380 ms centring, cut-chip target, 24 px edge fades, 250 ms fade-in, all instant under Reduce Motion), railTopOf, RAIL_H, RAIL_H2, RAIL_GAP; three amber tokens (report-rail-on, -ring, -check), colour count 43 to 46. Red: docs/reports/red-evidence/MF-165/p5-red.txt. Phone suites 467 passed; mobile typecheck clean. Size is measured after this commit and recorded in NEXT.md.

2026-12-24 size after P5 (commit 49c53b61a): review diff 225,643 bytes cumulative (check 256,000); P5 alone 44,695 (check 62,000). No stop. Scanner rules read by eye against the P5 changes (NEXT.md S9); the five src tests run at the station.

2026-12-24 P6 built (Rental Build rail). Dated note: RR-1382 (operator) supersedes card #12's Rental targets as drawn today and #17's o8 mention: 6 units is drawn Coming soon and never on at o3 while o8 is not ready (Design ruling E5; RAIL_SOON_WHEN_HIDDEN in reportPage.ts, undo: drop the entry); Flat roof at o3 is pressed with the Coming soon tag where o3 is stored flat, the dashed soon look where pitched or unknown; neither is pressable. The rail list keeps the o3/3F and o8/8P targets for the cards that make them live. Red: docs/reports/red-evidence/MF-165/p6-red.txt (the press test is a guard, no red claimed). Phone suites 470 passed.

2026-12-24 size after P6 (69eb0cd47): 231,039 cumulative (check 280,000); P6 alone 5,396 (check 18,000). No stop.

2026-12-24 handover at P7: P5 (49c53b61a) and P6 (69eb0cd47) landed with records; P7 build half saved, not committed, as a patch in the lane scratch dir (named in NEXT.md), with the failure map of the 46 phone tests it moves. Resume: P7 tests first, then the guard table, the goldens, measure.

2026-12-24 Rail-Rulings-Grounder (sonnet, read-only) on three open points. (1) P5 unknown stored roof: CHANGED in part: soon and off stands (card null line, A1, RR-1382, RR-1388 item 3); a chip whose target differs across the candidate states is also soon (o4 Secondary suite), and an unsure chip claims no checked state. Fixed with a re-pinned test. (2) P6: pitched A and B are not lane; the fixtures are flat, pitched, none (one roof word reaches the phone). Under RR-1398 this card still draws Flat roof Coming soon and not pressable; the owed note for task-575 is in NEXT.md. (3) Trap 18: CONFIRMED; dated note: the card's 'no numeric or string prop' means no numeric or string display value; icon, size and color are non-display keys (bindings.json:110), so the rail Icon form stands.

2026-12-24 P7 tests first (9, red: docs/reports/red-evidence/MF-165/p7-red.txt), committed before the build.

2026-12-24 P7 built: the one-option page (cover, the shown option or the house details question, its ad run by prefix, the lot size boxes, the trailing sections); the summary never drawn on the phone; the heart line on the shown option; the options sheet, its bar button, the glance, options.hint and their classes deleted; goldens regenerated (each equals its prior form less the summary node and the options member). The 46 mapped phone failures are listed in NEXT.md with where each went: page-host tests show the option by the real press path; o9 to o13 read on the binding page (task-585 #19). Phone suites 472 passed; mobile typecheck clean.

2026-12-24 size after P7 (51fc7afc8): 347,049 cumulative (check 362,000); P7 part 116,010 over its 64,000 check (the 46-test guard table), so the lane stopped. Size-Grounder-P7 (orchestrator decision under RR-1311): continue under the 470,000 stop; P8 part check 85,000; pre-close reading check 445,000; P8 452,000 and close 468,000 stand; projection about 426,000; undo in NEXT.md.

P8 started 2026-12-24 at 252952b8e (RR-1399 bounds). Chips-Drawn-Grounder ruling A: a real stored or computed lot always carries counts (project.ts:894 categoryCounts, lookup-flow.ts:194-196), so the category chips are drawn; no fix within this card. P8 tests first: compare logic (cats, rail, probes, removals) and the harness route option input.

P8a f824a13b6: compare rows cats and rail, SHELL_PROBES, harness option input, RULED_OPEN chips / HIT_RULED_OPEN options opener / topbar#heart row removed (red p8-red.txt). Size 383,758 cumulative (P8 part so far 36,709; checks 85,000 part, 452,000 cumulative). C1 spec notes 126, 90, 98, 99, FE-41 and FE-45 in 135; handbook regenerated (two status lines move, rule map unchanged); registry, system-map and report-schema checks green. Board merge: not required (the board since the branch point touches no lane file and not this card; fold R6 reads the card only).

P8b: Harness-Fidelity-Grounder (sonnet, read-only): Q1 the harness view carries response_fixture.counts as lookup-flow.ts:194-196 does on the server; Q2 scenes planted with the job override and the mock's own roof read at run time (dev-only input, M7 clean); Q3 rail top/bottom at 360 from the card above: narrow RULED_OPEN_ROWS entry owned by task-575 #26 after the rerun. The first rows also showed the rail chip keeping the shared Button defaults (gaps 40 against the mock's 8): railChip clears them as REPORT_PAGE_LAYOUT.back does; the measure reads the rest scene before the hit pass. Red appended to p8-red.txt.

P8c: the comparison at bdee532a3 showed the chip strip 60 high (chips 4 px low, x -2, 394 wide) and each rail pill 2 px wider than the mock; catRow now 56 high with 2 px above, the strip without the negative margin, the pill padding gives back its border. Size-Grounder-P8 (sonnet, read-only): continue; re-priced for the 135 row-line artefact (53,153 bytes of the C1 notes): stop 486,000, close 482,000, P8 cumulative 482,000, before-close check 470,000 (after the narrow entries, m2-compare and NEXT.md), P8 part 135,000; nothing cut; undo: restore RR-1399 numbers.

P8d: the comparison at text 130 found the pressed category chip 82 px off centre: the text grew after the row was placed and nothing placed it again. useChipLoop and useRail now place again at once when a chip or row changes size after placing (not during a slide). Red appended.

P8e: narrow entries: rail and its chips at 360 ruled open to task-575 (#26, Q3); cats, rail and their chips on nf and err join the page-groups ruled difference (7a; the mock keeps them hidden and covered behind its state screen, lane probe).

Handover in P8 (2026-12-24): M2 shell set at e87977b4e measured (o1 116 open, o2 212, o3 307, o4 212, renovation options 21 each); M2-Open-Rows-Grounder ruled the classes (NEXT.md 'Left for P8'); three items need the orchestrator (category chip font metric drift, cats absent on renovation pages with no counts, the bar heart at 360 text 100); size 469,497 at the 470,000 before-close check (Size-Grounder-P8 bounds: stop 486,000, close 482,000).

P8f (2026-12-24): the M2 open-row entries (M2-Open-Rows-Grounder A, C, D, F, G; orchestrator routing RR-1401 rows 2 and 3 as open rows owned by task-585 and task-575, no ruling, RR-1379 L5); tests T-N6 to T-N9 first (red in p8-red.txt). The category chips about 1 px wider stay open for the operator (row 1).

Size after P8f 3e75c7da5: 489,871 (over the RR-1401 stop 486,000). Size-Grounder-P8f (for the orchestrator to log, not an operator ruling): continue, nothing cut; stop 520,000, close 510,000, P8 cumulative 510,000, before-close check 505,000, P8 part 165,000.

P8g (2026-12-24): M2-Remaining-Rows-Grounder (sonnet, read-only; for the orchestrator to log): F's centreMax corrected 10 to 160 (H1, the page heart at 768 measured 158.7, 135.4, 104.3 px, as the nf and err row); limited shell re-run o1, o3, o9. Recorded only, in m2-compare.txt: B chips (operator), H2 long text 100 (operator), H3 heart 390 l text 130 (orchestrator to assign), O3 card offset at o3 390 and 768 (task-575).

M2 record (2026-12-24): docs/reports/red-evidence/MF-165/m2-compare.txt. Shell open o1 77, o3 214, o9 1 at d63a3ef7f (all 13 options at 3e75c7da5); every open row carries its owner: chips 325 (operator), renovation chips (task-585), heart 360 and o3 rail text 130 (task-575, routed), o3 card offset 112 (task-575), long heart text 100 4 (operator), heart 390 l text 130 10 (orchestrator to assign). Lots, triples and subset: no row of this card's groups open; lots identical to task-565's close.

Station run 1 on 672caffa0: FAIL (suite: §2.3 railFit.ts two undocumented !; report-failure web test missing the reportSizing alias mock). Station-Grounder-578-1: fix as proposed (comments only; two mock lines, G-STATION-1 form). Station again on the fix.

Output review round 1 (Reviewer-N8, 5 findings). review#1 fixed (Outcome-Grounder-R1): a press on the chip of the option already shown re-syncs the loop (M:7029), tests first. review#2, #3 (HIGH) and #4 (MEDIUM) need a decision record before the close (Outcome-Grounder-R1); review#5 LOW wontfix.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built P0 to P8:
- the three category chips as the mock's three-copy loop: a press opens the first option, and a press on the shown chip re-centres it;
- the New Build and Rental Build option rail: toggles, locks with the white note, and Coming soon chips per RR-1382 and RR-1388 item 3;
- the shown option as host state, and the one-option page;
- the options sheet and the glance removed, with the heart centred;
- the rail list in the page table, with RS-17;
- the comparison rows cats and rail.

Station PASS on a256982f8: web 31582 tests, phone 1852.

Review round 1 (Reviewer-N8):
- review#1 fixed at a256982f8, with FIX-CHECK.
- review#2, #3 and #4 ruled by decision-375 (RR-1409, operator, 2026-12-25): the chip font is accepted; the renovation chip rows are open to task-585; the bar heart rows and the o3 card offset with its rail bottom are open to task-575; RS-13 WARN is accepted while no option is accepted.
- review#5 wontfix.

M3: the schema check is green at the start and at the close; RS-13 WARN (12), as ruled.
M5: 897 lines added and 204 removed in the three trees (326 of the added lines are the generated slice); the options sheet and the glance are deleted.

Open with owners:
- #13, #19 and the panel part of #21 belong to task-585 (plan amendment).
- The M2 rows ruled open go to task-575 and task-585 (m2-compare.txt).

UNVERIFIED: nothing was checked on a device; the comparison uses react-native-web with an imitated text size.

Review round 1: 1 fixed, 0 task, 3 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-24/mcnav578/GROUNDER.md; triage docs/reports/lanes/2026-12-24/mcnav578/TRIAGE.md
review#1 MED fixed a256982
review#2 HIGH ruling decision-375
review#3 HIGH ruling decision-375
review#4 MED ruling decision-375
<!-- SECTION:FINAL_SUMMARY:END -->
