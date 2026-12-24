---
id: TASK-578
title: >-
  McAdopt card: the category chips and option rail as the mock draws them, and
  the swipe-up page showing one option at a time, driven by those chips
  (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)
status: LATER
assignee: []
created_date: '2026-12-23T15:43:00Z'
updated_date: '2026-12-24T18:48:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-565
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

Files: mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/hooks/useReportShell.ts, mobile/src/lib/reportSizing.ts, mobile/src/constants/reportPage.ts, mobile/src/constants/railFit.ts, mobile/app/(auth)/report-compare.tsx, mobile/tailwind.config.js, src/app/globals.css, src/lib/surfaces/web/theme.generated.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/emit-mobile-surfaces.mjs, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, mobile/__tests__/reportNav.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportShell.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportSizing.logic.test.ts, mobile/__tests__/fixtures/report-sizing.mock.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/report-compare.logic.test.ts, src/tests/property/report-compare.property.test.ts, src/tests/surfaces/report-units.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/surfaces/report-failure.logic.test.ts, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/report-categories.logic.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/specs/00-architecture/00_system_map.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/03-mobile/99_mobile_state_architecture.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-165-1.json, docs/reports/panels/MF-165.json, docs/reports/red-evidence/MF-165/p1-red.txt, docs/reports/red-evidence/MF-165/p1-generators.txt, docs/reports/red-evidence/MF-165/p4-red.txt, docs/reports/red-evidence/MF-165/p5-red.txt, docs/reports/red-evidence/MF-165/p7-red.txt, docs/reports/red-evidence/MF-165/m2-compare.txt, docs/reports/red-evidence/MF-165/schema-strict.txt, docs/reports/lanes/2026-12-24/mcnav578/TASK, docs/reports/lanes/2026-12-24/mcnav578/NEXT.md, docs/reports/lanes/2026-12-24/mcnav578/REPORT.md, docs/reports/lanes/2026-12-24/mcnav578/TRIAGE.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the chips, rail and page touches.
- [ ] #4 M4: every field the chips, rail and page shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the chips, rail and page is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 The three category chips are New Build, Renovate Existing, Rental Build in that order (CAT_ORDER, M:6454-6457) as the three-copy loop: the pressed chip is the category of the shown option, not the last tap (syncChips M:6861); the chosen chip slides to the centre over 420 ms by the shorter way and settles to the middle copy 140 ms after a hand scroll (CCT M:6858, M:6875-6880); under Reduce Motion it moves at once; the edges fade; test: __v12.state().cats (cat, on, rect) at each option id.
- [ ] #9 A press opens the category's first option: New Build option-1, Rental Build option-3 (the 2 to 4 unit houseplex, pitched), Renovate Existing option-r1 after house details else the renovation question ren-0; pressing the chip already shown, at rest, only re-syncs (chipOpen M:6260, click M:7031-7032); test: __v12.chipOpen and the mock at chip=ren&details=entered and hd=0 and 1.
- [ ] #10 The chips and the rail are hidden and inert while a loader or closing plays (v13-hide, M:8174-8184, 8248) and shown again at landing with the panel (task-576 lands them).
- [ ] #11 The option rail sits under the picture card, 44 high (96 for the renovation rows), its top following the card's height with a 0.3 s move, hidden at ren-0 and during loaders (M:6790-6812, 6522-6525).
- [ ] #12 New Build shows Flat roof, Secondary suite and the rear chip (Garden suite, or Laneway suite on a lane lot: REAR M:6251); Rental Build shows 6 Units and Flat roof; the targets are the mock's map (railModel M:6766-6783: o1/o2/o4/o4F/o5/o6; option-3/3F/8/8P); every combination offered is tested at lane 0 and 1; test: __v12.state().rail.chips (key, text, on, lock, why, to).
- [ ] #13 Renovate Existing shows two rows of three, ADD ON: Back + up (option-r2), Back (option-r1, key back.text), Envelope (option-r3); INSIDE: Gut job (option-r4), Basement (option-r6), Underpinning (option-r5); each chip's aria-label is the full option title; pressing the chip already on only recentres; no sideways scroll (REN_GROUPS M:6763-6765, click M:7026).
- [ ] #14 A locked combination is dimmed to 40 percent with a lock glyph in place of the check and aria-disabled, and a tap shows a white pill (role status) above the rail for 2.6 s with a 260 ms fade: 'Flat roof is not offered with the {rear}' (key report.flat_rear_not_offered) and 'The {rear} comes with a pitched roof only.' (page-text key to be added; the mock holds it as an English literal, M:6763) (lockNote M:6855).
- [ ] #15 The pressed state is the amber fill with a check glyph and aria-pressed and follows the shown option; the look values come from design tokens (chipHTML M:6784-6789, CSS M:1396-1399).
- [ ] #16 The rail centres the chosen chip as near as the ends allow, the last visible chip cut part-way, over 380 ms, edge fades only where more chips lie beyond (railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847); at width 360 the renovation rows step tighter (fitRows M:6813).
- [ ] #17 Where an option is hidden by the ready list (today o5, o6, o8) its toggle chip is not offered, the other toggles keep the mock's targets, and a category whose options are all hidden shows the chip row empty (OPERATOR Q2 default).
- [ ] #18 The shown option is one value; roof twins share one page (option-1/2, 3/3F, 4/4F, 8/8P; baseId M:6255): the page changes only its title and the bubble figures between twins (o.rf).
- [ ] #19 The swipe-up panel has two stops, rest and full: a handle (22 px, role button, aria-expanded, key panel.handle.more); a drag locks to vertical after 6 px, clamps FULL minus 20 to rest plus 40, and on release a velocity above 0.3 px/ms decides, otherwise the nearer stop; 300 ms ease-out (1 ms under Reduce Motion); tap or Enter or Space on the handle toggles; Escape or Back returns it to rest before anything else; content scrolls only at full and resets at rest; a drag at full moves the panel only when pulled down from the top (panelTo M:6911-6918, grab M:6906-6950, M:7041).
- [ ] #20 The swipe-up page is the one article of the shown option under the rail (detHTML M:6341-6347), replacing the scrolling list and the options sheet from the address; an option change cross-fades the page 260 ms out and 300 ms in with a 120 ms delay, slides the panel to rest if it was up, and re-renders the rail smoothly inside a category and at once across categories (choose M:6951-6972, setPanel M:6884-6901).
- [ ] #21 At the renovation question the page is the form, the panel cannot be dragged or opened, and the rail is hidden (M:6912, 6931).
- [ ] #22 Tests: the comparison pairs the chips, rail, handle and the panel stop at every option, lane 0 and 1, widths 360, 390, 768 and text 100 to 200; the map gains cats, rail, handle.
- [ ] #23 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #24 The checklist stages A to F are in the plan (RR-1242).
- [ ] #25 The category nav carries the page-text key for its accessible name 'Categories' (M:6495); the shown option is host state shownOption added by task-565, driven here.
- [ ] #26 The set shell comparison rows for o3 and o7 that task-565 left ruled open (the shown option is the first in summary order, mobile useReportShell) read green once the chips drive shownOption (owed row from task-565, RR-1018)
- [ ] #27 The bar pill holds the address and the lot heart only, centred together as the mock (M:924, M:1609, M:1692), once this card removes the options button from the pill; the set shell topbar#heart rows at 390, 360 and 768 that task-565 left ruled open read green (owed row from task-565 output review, RR-1373, RR-1018)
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planned at board head 1c5644b91; readers re-checked with the tool at that head. Mock sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Known traps block
1: applies, P5 adds three colour tokens. The golden colour count in reportScreens.golden.test.ts moves from 43 to 46 in the same commit as the report-colours MAP test. P1 moves the page-table pins in report-schema.logic and report-categories.logic. Each pin is re-pinned in the commit that moves it.
2: applies, P1 lists each generated output with its generator. Slice: emit-mobile-surfaces. The 40 report-page goldens and web_landing.sample.json: report-page-capture. The 8 page props goldens: the props write. docs/reference/maxbld-report-v2-schema.md: report-schema --write. Registry and review queue: the registry generator. System map: system-map.
3: applies, C4 checks every commit message for these tokens before each commit.
4: applies, every cite was re-read at head 1c5644b91, and C0 re-reads them at lane launch. No cite names a file that a running lane is changing. The lane checks the list of running lanes at launch.
5: applies, P1 adds the `rail` key to the page table and regenerates all 40 report-page goldens, web_landing.sample.json and the page props goldens. The fingerprint is PAGE_FP_FILES in scripts/surfaces/report-page-capture.ts:28.
6: applies, P4 adds the new file mobile/src/constants/railFit.ts and adds its row to the PHONE list in report-units.logic.test.ts. The new test file reportNav.behaviour.test.tsx needs no ledger row because no chk3 glob covers mobile/__tests__.
7: applies, every red test and count pin is on the Files line or is named under readers with its reason. C2 runs the whole property folder and every reader before the station.
8: applies, the data sources for the flags:
- P5 reads the stored roof arm and the lane from view.scenes (mobile/src/lib/schemas.ts:458). scenes holds a value once the report read has returned, and it holds one roof form per option.
- A chip whose target roof form is not the stored one is drawn Coming soon (E3).
- P3's shown option reads view.sections, which hold a value only after the read.
9: applies, the 32 report-page goldens for admin, pdf and web change only in the page-table fingerprint line. Their named writer is report-page-capture --write, run in P1.
10: applies, the Files line is written once, in the Description. This plan refers to it and never repeats it.
11: applies, the panel MF-165.json and the lane REPORT.md are each written once, last, at C5.
12: applies, every build part states its 375px and tablet (768) layout. P8 compares at 360, 390 and 768.
13: applies, every placeholder text is a mock text quoted below. The Coming soon text is the mock key soon.h (M:3284), used under RR-1382 and RR-1385 item 1.
14: applies, F19 and F13 of the earlier fold are on the not-built list. F19 goes to task-585 (panel) and F13 to task-579 (option page contents).
15: applies, the McAdopt standard is applied whole, with M1 to M8 answered below.
16 (named trap, report-no-maths): applies in P3, P4, P5 and P7. src/tests/surfaces/report-no-maths.logic.test.ts scans SurfaceRenderer.tsx, ReportBinding.tsx, ReportPageHost.tsx and BuildAnimation.tsx. In those files it bans arithmetic, compound operators, Math, Number, parseInt, .reduce, .toFixed, string + joins and any numeric literal except 0 and 1. All rail and loop numbers and all centring, slide and fade maths therefore go in useReportShell.ts, reportSizing.ts, railFit.ts or reportPage.ts, never in the four scanned files.
17 (named trap, option-literal-scan): applies in P3, P5 and P7. src/tests/surfaces/option-literal-scan.logic.test.ts fails on any quoted 'o1' to 'o13' or 'ad_o1' to 'ad_o13' in a non-test .ts or .tsx file under mobile/src, src/lib, src/components or src/app. Every option id must come from the page table, the slice or the view. The baseline does not move.
18 (named trap, report-mobile props rule): applies in P4 and P5. The props judge is scripts/surfaces/screen-checks.mjs propsProblems, mirrored in reportScreens.golden textProblems and in src/tests/surfaces/report-mobile.logic.test.ts:30.
- The new loop ScrollView and rail nodes carry no numeric or string prop, only booleans and `{action}` objects.
- The SurfaceRenderer action wrapper (SurfaceRenderer.tsx:238-241) throws the event away. onScroll therefore needs a new action signature that carries the scroll offset to the host.
- If any numeric or string prop proves needed, scripts/surfaces/_schema/bindings.json (non_display_keys) joins the Files line.

Failure paths
null: applies, P5 and P6 draw a chip whose target roof form has no stored data in the Coming soon form, never as a false on or off. P7 draws the task-565 null mark for a null option value.
link expired: not applicable, the rail and the chips read only the report already loaded, so no link or token is followed here.
request fails: applies, P7 keeps the task-565 error screen. P5 hides the rail while a request is loading or has failed, as the mock's .v13-hide does during loaders.
row absent: applies, P3 falls back to the first option in summary order when the shown option's section is absent. A two-lots test covers it.
user not entitled: not applicable, the entitlement gate sits before the report page; this card draws nothing for a user who has no report.
Reduce Motion: applies, P4 and P5 make the 420 ms and 380 ms scrolls, the fades and the rail slide instant through motionOf. P7 makes the 260/300 ms cross-fade instant.
read error: applies, P3 and P7 reuse the task-565 read-error screen unchanged, and the chips are not drawn on it.

Database: adds no table, the card changes phone drawing, one page-table list and the comparison tool only

Ids claimed: MF-165

(round-308 is owned in the ids ledger but is not a token the tool reads. The register entry is a dated note on FE-45 under RR-1385 item 2, so no FE id is claimed.)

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
- Ruling: RR-1382 "task-578 draws both Rental Build chips as the mock draws them"
- Ruling: RR-1382 "each becomes pressable on the card that switches its data on"
- Ruling: RR-1385 "A roof chip whose roof form has no stored data"
- Ruling: RR-1385 "is drawn in the RR-1382 Coming soon form, not pressable"
- Ruling: RR-1350 "When you press rental build, two chips appear 6 Units and Flat roof and we you press them the animation changes depending on the option."
- Ruling: RR-1347 "the app should mirror the mock 100%"
- Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
- Ruling: RR-1349 "also ensure the settings button is capture and the chips for Rental Build, New Build and Renovate Existing"
- Ruling: RR-1238 "seperating a card after the plan"
- Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add"
- Ruling: RR-1354 "its an incredibly easy guide to getting this right the first time"

Re-use map (RR-1329)
- Category chip loop: the existing categoryChipsProps (ReportBinding.tsx:1463), its ScrollView key report-cats, and the catChip, catText and chipOn classes (reportPage.ts:367-385). The three copies are drawn in the same ScrollView. No new component.
- Scroll motion (420 ms slide, 380 ms rail centring): the requestAnimationFrame pattern of the useReportShell bubble roll, and the `ease` (smootherstep) export at mobile/src/lib/buildScene.ts:972, which is the mock's one easing curve. The maths lives in useReportShell.ts (trap 16).
- Scroll, layout and ref hooks: SurfaceRenderer ACTION_PROPS (SurfaceRenderer.tsx:267) gains onScroll and onLayout, with a new action signature that carries the offset. The ref is passed through derived data. No new component name (E8). Reason: no existing renderer path offers scroll or a ref. No test pins ACTION_PROPS.
- Rail chips: the SurfaceRenderer Button and Text nodes, using the Check and Lock icons already in ICONS. The classes go in reportPage.ts beside catChip.
- Lock note pill: the cost-note toast pattern already in ReportPageHost.tsx (costNoteOpen state, role status). The hold and fade numbers go in the reportSizing.ts motion block.
- Pressed amber look: three tokens added to the existing report-* family in tailwind.config.js and globals.css.
- Coming soon form: catChipOff and catTextOff (reportPage.ts:383-384, from the mock's .v4-chip.soon), plus one tag Text with the .soon-t values (M:935).
- Shown option state: useReportShell shownOptionOf as the start value, held as host state. The REPORT_UI.selectChip reducer (ReportPageHost.tsx:78) is the one press path.
- Rail data: a new `rail` list in the existing page table, carried into the slice by the loader precedent (emit-mobile-surfaces.mjs:129-139). The table already holds the rear-by-lane rule data. The viewer card (rule B10, SCOPE-GROUNDER-V7 :275, :387) reads it from this list, not from a second list.
- Ads of an option: one pure helper in ReportBinding.tsx that uses the page table's ad id naming (`ad_` followed by the option id, as a template literal). No server change (RR-1385 item 3).
- Text-fit table: one new constants file, mobile/src/constants/railFit.ts. Reason: no existing table holds the mock's measured rail widths at 360 and at each text size. The capture follows the reportSizing fixture pattern.
- Page cross-fade: the RN Animated opacity already used by the task-565 host fades.
- Comparison: ELEMENT_MAP, SHELL_PRESS and the RULED_* lists in report-compare.mjs, and the probes in measure.ts, are extended.
- New test file mobile/__tests__/reportNav.behaviour.test.tsx. Reason: reportPage.behaviour is about 1,500 lines and navigation is a new area. It reuses the reportShell.behaviour render helpers.

Rental Build rail as its own build part (RR-1350, RR-1382): this is P6.
- Ruled form: both chips, "6 units" and "Flat roof", are drawn in the .v4-chip.soon look with the .soon-t tag "Coming soon". They are aria-disabled, not pressable, and never drawn on or off. Each becomes pressable on the card that switches its data on.
- The mock itself draws no soon chip. Only the CSS (M:934-935) and the key soon.h (M:3284) exist, so the phone copies a CSS definition, not a drawn state. REPORT.md says this too.
- If the answer were "hide": only P6 changes. The Rental row draws nothing (rail off, as rail.classList.toggle('off', !m)), two P6 tests flip, and P8 drops its Rental soon entry.

Chips under E3 (RR-1385 item 1) at head, read from the page table (only o3, o4 and o8 have roof_forms 2, at report-page.json:3063, :4163 and :8723) and from scenes (one stored roof form each).

Coming soon today:
- every roof toggle at o3, o4 and o8, for both roof forms;
- at o4 (the detached house pair, 4/4F), the Flat roof toggle;
- at o3 (2-to-4-unit rental, 3/3F), the Flat roof toggle;
- at o8 (sixplex), both chips;
- 6 units, everywhere it appears (RR-1382; o8 is hidden);
- at o1 and o2, the Secondary suite chip whenever its target is o4's form that is not stored.

Live today:
- at New Build o1, the Flat roof chip (it goes to o2);
- at o2, the Flat roof chip (it goes back to o1);
- the Secondary suite chip when its target is o4's stored form, and from o4 back to o1 or o2;
- all six Renovate chips in the two groups Add on and Inside (o7, o9 to o13).

Not offered (RR-1356, o5 and o6 hidden): the rear chip. So the flatRear and rearFlat locks do not show today. They are built and tested on planted o5 fixtures.

Open choices E1 to E16 as ruled (each with its undo)
- E1: the shown option is host state in ReportPageHost. Undo: a zustand store.
- E2: the category chips use the plain mock words (RR-1356, RR-1357 item 4). The task-564 counts and lock stay behind one setting. Undo: turn the setting on.
- E3: a roof chip whose roof form has no stored data is drawn in the RR-1382 Coming soon form, not pressable (RR-1385 item 1, an orchestrator decision under RR-1292 and RR-1311, on the operator's morning list). Undo: hide the chip (the RR-1356 reading), which is one condition in P5 plus its tests.
- E4: the rear chip is not offered while o5 and o6 are hidden (RR-1356). The rear target by lane is data in the rail list, and viewer rule B10 reads the same list. Undo: draw it locked with the rearFlat sentence.
- E5: 6 units at o8 is Coming soon (RR-1382), which overrides the card's #17 mention of o8. Undo: hide it.
- E6: the lock note uses the toast pattern, with a 2,600 ms hold and a 260 ms fade. Undo: a sheet.
- E7: rail text fit uses the captured table railFit.ts. Undo: measure with onLayout at run time.
- E8: SurfaceRenderer gains onScroll and onLayout (the offset-carrying action) and a derived ref, with no new component. Undo: a ChipLoop component listed in bindings.json.
- E9: the three-copy loop marks copies 1 and 3 aria-hidden. Undo: one copy, with no loop.
- E10: the text is 6 units with a lowercase u, as the mock has it (RR-1350 writes 6 Units). Undo: one content value.
- E11: Escape and Back step back through the cost note, then settings. The panel step goes to task-585. Undo: none needed.
- E12: the twins 3/3F, 4/4F and 8/8P only retitle. Option 1 and option 2 are separate pages (#18 corrected, RR-1381). Undo: cross-fade the twins too.
- E13: the options sheet and the summary glance are deleted. Undo: revert the P7 commit.
- E14: the heart is centred in the top bar (#27). Undo: restore the RULED_OPEN_ROW.
- E15: a dated note on FE-45, appended at the end of the last cell. The leading word OWED is kept. Test names are written in plain text with no backticks, so cite-parse locksOf does not move; the 136 handbook moves only in the fe.45 status line (its dated-note count) and is on the Files line (RR-1385 item 2). Undo: a new row FE-77.
- E16: the rail is hidden at ren-0 and while loaders run. Undo: none, this is the mock's behaviour.

M1 to M8 (McAdopt standard)
- M1, the mock area: the category chips (M:6454-6495), the rail (M:6759-6861), page change (M:6883-6954), clicks (M:7022-7041), the test hooks __v12 (M:10213) and the ads inside each option (M:874-876).
- M2, comparison: per part, then the whole, at widths 360, 390 and 768, text 100 to 200, lane 0 and 1. Evidence goes in docs/reports/red-evidence/MF-165/m2-compare.txt.
- M3, words: every text uses the mock keys (P2).
- M4, states: pressed, disabled (lock and soon), Reduce Motion, text 200, 375px and tablet, each tested in P4 to P7.
- M5, re-use: see the map above.
- M6, rulings: quoted above.
- M7, not built: see the list below.
- M8, behaviour table, as (behaviour, mock line, mock setting, reportNav test that fails without it):

| Behaviour | Mock line | Mock setting | Test |
|---|---|---|---|
| Category press | M:7029 | cat | "category press" |
| 420 ms loop slide, shorter way | M:6858-6861 | CCT | "loop shorter way" |
| 140 ms hand settle | M:6875-6880 | none | "hand settle" |
| Rail model nb, ren, rent | M:6766-6783 | railModel | "rail model" |
| 380 ms centring | M:6836 | T | "rail centre" |
| Edge fades fl and fr | M:6847 | none | "rail fade" |
| Lock press shows the note | M:7022-7028 | why | "lock note" |
| Note 2,600 ms hold, 260 ms fade | M:6855 | none | "note timing" |
| Two rows at 96 | M:6520, M:1457 | RAIL_H2 | "two rows" |
| 360 padding | M:1462 | none | "narrow" |
| Rail hidden at ren-0 | M:6767, M:6954 | hd | "ren-0 hide" |
| Instant across categories, smooth within | M:6951 area | none | "smooth same cat" |
| Cross-fade 260/300/120 | M:6884 | panelKey | "page fade" |
| Twins only retitle | M:6255 | baseId | "twin retitle" |
| Reduce Motion instant | M:1433, M:6559 | REDUCE | "reduce instant" |
| Rental soon | M:934-935 CSS only, M:3284; RR-1382 | none | "rent soon" |
| Roof soon | RR-1385 item 1 | none | "roof soon" |
| Ad inside the option at its end | M:874-876 | none | "ad run" |
| OPEN_REN deep link | chip=ren&details=entered | OPEN_REN | "open ren" |

Build parts in generator order. Each part has tests first, then the build, then a comparison step, and reports its size against the 350,000-byte stop.

P0, commit 0 (about 8,000 bytes)
- Write prereg-MF-165-1.json, docs/reports/panels/MF-165.json, and the lane TASK and NEXT.md.
- Link mobile/node_modules.
- Run `node scripts/analysis/report-schema.mjs --check`, which must be green.
- Ruled differences go in as narrow fails-list entries from this first commit (L3).

P1, rail data in the page table (about 40,000 bytes with goldens)
- Tests first:
  - In report-schema.logic, gate RS-17 refuses a rail target that does not name an existing option section, a roof form outside the section's roof_forms, or a category outside `categories`.
  - In build-animation-content, the slice carries `rail` exactly as the table declares it.
- Build: add the `rail` list to report-page.json. Add gate RS-17 to report-schema.mjs. Emit the list into the slice in emit-mobile-surfaces.mjs. report-page.schema.json is not edited: it describes the built page tree, not top-level table keys.
- Generator order:
  1. emit-mobile-surfaces --write
  2. report-page-capture --write (40 goldens and web_landing.sample.json)
  3. the props write: REPORT_PROPS_WRITE=1 on a mobile jest run of reportScreens.golden.test.ts, from mobile/. It writes only the props member of the 8 page_* files.
  4. `node scripts/analysis/report-schema.mjs --write` (adds the RS-17 row to docs/reference/maxbld-report-v2-schema.md)
  5. the registry generator
  6. system-map
  7. `node scripts/analysis/report-schema.mjs --check`
- Record this order in p1-generators.txt, with the reason emit runs first: P2's content keys are read from the slice.
- Compare: the rail data against the mock's railModel and REN_GROUPS (M:6763-6783), row by row.
- 375px and tablet: data only.

P2, words (about 12,000 bytes)
- Tests first: reportScreens.golden SCREEN_CONTENT_KEYS holds each new key with its mock value, and options.hint is gone.
- Build: content.json, the descriptor and the slice. The new keys are report.flat_roof, report.6_units, report.secondary_suite, report.garden_suite, report.laneway_suite, report.add, report.inside, report.back_up, report.envelope, report.gut_job, row.basement, report.underpinning, report.flat_rear_not_offered, report.rear_pitched_only, shell.options, shell.categories and soon.h.
- Compare: each value against its mock LABELS line (M:3284).

P3, shown option as host state (about 25,000 bytes)
- Traps 16 and 17 bind here.
- Tests first, in reportNav: the start value is the first option in summary order; it resets on a lot change (two lots); a press follows chipOpen with the #9 correction; and the o3 and o7 rows (#26), with ids taken from the view and not from literals.
- Build: ReportPageHost.tsx, useReportShell.ts and ReportBinding.tsx.
- Compare: probe the __v12 panelKey and choose hooks.
- 375px and tablet: unchanged.

P4, category chip loop (about 40,000 bytes)
- Traps 16 and 18 bind here.
- Tests first: three copies, two of them aria-hidden; pressed follows the shown option's category; the 420 ms slide takes the shorter way; the 140 ms settle, driven by the onScroll action carrying the offset; instant under Reduce Motion; the 18px mask; text 200 stays on one row; no numeric or string prop on the loop node (textProblems).
- Build: SurfaceRenderer.tsx (ACTION_PROPS, the offset-carrying signature), ReportBinding.tsx categoryChipsProps, and the slide maths and numbers in useReportShell.ts and reportSizing.ts.
- Compare: __v12 state().cats {cat, dup, on, rect, text}.
- 375px and tablet: centred at 375; centred with no scroll at 768.

P5, New Build and Renovate rail (about 70,000 bytes)
- Traps 16, 17 and 18 bind here.
- Tests first:
  - toggles and targets per railModel;
  - the stored roof form comes from scenes;
  - E3 roof soon for every toggle whose target form is not stored (o3, o4 and o8 today);
  - the live chips listed above;
  - the lock note (role status, 2,600 ms and 260 ms) on planted o5 fixtures;
  - the amber colours;
  - 380 ms centring;
  - the edge fades;
  - two rows at 96;
  - padding 12 at 360;
  - hidden at ren-0 and during loaders;
  - Reduce Motion instant;
  - text 200 follows the fit table;
  - no numeric or string prop on the rail nodes.
- Build: ReportBinding.tsx, ReportPageHost.tsx, reportPage.ts, reportSizing.ts, useReportShell.ts, railFit.ts, tailwind.config.js, globals.css and the report-colours test. Re-pin the golden colour count from 43 to 46.
- Compare: __v12 rail {rect, scroll, shift, max, fl, fr, chips, words}.
- 375px and tablet: one row at 375, or two where the fit table says so; one centred row at 768.

P6, Rental Build rail (about 15,000 bytes)
- Tests first: two chips with the mock words; the soon tag reads "Coming soon"; aria-disabled; a press does nothing; never drawn on.
- Build: ReportBinding.tsx and reportPage.ts (catChipOff and catTextOff plus the .soon-t tag).
- Compare: against the CSS at M:934-935. The mock draws no soon chip; the narrow ruled entry cites RR-1382.

P7, one-option page (about 45,000 bytes)
- Traps 16 and 17 bind here.
- Tests first:
  - The page draws only the shown option's run: the option section, plus the following sections of kind ad whose id is `ad_` followed by that option's id.
  - A naming test fails if any ad row in the page table that has an option key has an id other than `ad_` plus that option.
  - ad_reno is drawn on no one-option page. The mock puts each ad inside its option (M:874), hides separate ad blocks (M:875), and the ren-0 question has no option entry. This is the one point for the plan grounder.
  - lot_size, lot_size_entered and house_details keep their own rules. legal, lot, footer and sheet trail the page, as task-565 drew them.
  - The glance and the options sheet are absent.
  - The heart is centred.
  - The 260/300/120 cross-fade runs on a page-key change.
  - The twins only retitle.
  - Option 1 and option 2 are separate pages.
- Build:
  - ReportBinding.tsx: the run helper (template literal, no option literal, no maths); delete summaryItems, optionsBody and the options branch of barProps.
  - ReportPageHost.tsx: delete the options sheet, its state, the Back branch and the open_options and close_options actions.
  - SurfaceRenderer.tsx: delete the action cases.
  - reportPage.ts: delete barOptions, optionsCap and the glance classes.
  - Delete the content key options.hint.
  - Regenerate the props goldens.
- BottomSheetScrollView stays in use by the detail sheet, so the conformance count of 6 host parts does not move.
- Compare: the page against each option at 390.
- 375px and tablet: as task-565.

P8, comparison (about 50,000 bytes)
- Tests first: report-compare.logic and the property tests, for the new ELEMENT_MAP rows cats and rail and for the removed open entries.
- Build: report-compare.mjs, measure.ts, and the harness input `<id>` in report-compare.tsx.
- Remove the RULED_OPEN chips entry for task-578, the HIT_RULED_OPEN report-options-open entry and the topbar#heart RULED_OPEN_ROW.
- Add narrow entries:
  - the handle and panel stop, to task-585;
  - the cover title, address, legal and footer rows, to task-579;
  - Rental soon (RR-1382);
  - roof soon (RR-1385 item 1).
- Run 360, 390 and 768, text 100 to 200, lane 0 and 1, into m2-compare.txt.

Close
- C0: re-read the cites at head.
- C1: spec notes in 126, 90, 98 and 99, and the dated FE-45 note in 135. Run generate-surface-handbook --write, then --check (the FE-45 dated note moves the fe.45 status line of 136; the rule map must stay unchanged), the registry generator --check and system-map --check.
- C2: run report-capture --check (src/tests/fixtures/surfaces/report/ must stay unchanged; its fingerprint list is scripts/surfaces/report-checks.mjs:22-28). Then run the whole property folder, every reader, mobile jest and the src tests, all before the station.
- C3: the lane self-checks below.
- C4: review seats, then one fold of all findings, then the fix check. Check commit messages for the trap 3 tokens.
- C5: the station, aiming for two runs. Write the panel and REPORT.md last.

L1 to L6 as plan steps
- L1: the station runs only when the card is finished (C5).
- L2: comparison per part (P1 to P8), then the whole (P8), before the station.
- L3: ruled differences are narrow fails-list entries from P0.
- L4: one fold of all review findings, with the fix check before the station (C4).
- L5: aim for two station runs.
- L6: size is reported at each part against the 350,000-byte stop (expected about 300,000).

Outcome forms
- A MED bug closes by `fixed:<sha> <path>`, or by `ruling:` with a decision record.
- `task:` is only for DEFER.
- wontfix or pile is only for LOW and NIT.
- Quotes are 20 or more characters from one cited line, with no double quote, backtick or asterisk.

Lane self-checks before review
1. A value that differs from the mock.
2. A reader or pin left red or unlisted, including report-no-maths, option-literal-scan and report-mobile.
3. A state the mock has and the build lacks: pressed, disabled, Reduce Motion, text 200, 375px, tablet.
4. A part built new where an existing part fits.
5. An acceptance line settled for less than its words.

Checklist A to F
- A1 size: about 300,000 bytes, under the 350,000 stop. The split to task-585 is done under RR-1381.
- A2 files and readers: the Files line, plus the readers list below.
- A3 ids: MF-165 and round-308 are owned by ADOPT.NAV. No FE id is claimed (FE-45 note).
- A4 open choices: E1 to E16 as ruled above, each with its undo.
- B: tests are written first and quote mock values.
- C: comparison per part.
- D: failure paths, above.
- E: traps 1 to 18, above.
- F: phone card, below.

Phone card: the phone-install modules are linked at lane launch.
- What the operator newly sees:
  - three category chips in a loop;
  - the rail under them with the amber pressed look;
  - the lock note, on planted fixtures only, since the rear chip is not offered today;
  - the Rental chips and every roof toggle at o3, o4 and o8 in the Coming soon form;
  - one option per page, each with its ad at its end, with a cross-fade between pages;
  - no "Show all options" button and no glance list;
  - the heart centred.
- Mock settings to compare: ?chip=nb|ren|rent, &details=entered, lane=1, Reduce Motion on and off, text 100 and 200, widths 360, 390 and 768.

Not built (each owed row names its existing card, RR-1018)
- To task-585 (MF-170): F19, the panel part of #20 and #21, the Escape and Back panel step, the handle and panel stop, and #12.
- To task-579: F13 and the per-option page contents.
- To task-566: the mock_only words and the ads' contents.
- To task-576: the hint, hold and landing (#10).
- To task-575: the live model and the RR-1374 text cap.
- The rear chip's live use goes to the card that switches on o5 and o6. The rule data stays in the rail list for viewer rule B10.
- Nothing else is cut (RR-1221).

Readers not on the Files line, not changed
- .husky/pre-commit-checks.sh: not changed, it runs report-schema.mjs --check as a command, and gate RS-17 keeps that command and its exit codes as they are
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it mounts ReportPageHost and passes reportProps output through; the host's props and the binding exports it names keep their names
- mobile/app/(app)/parcel-tool/account.tsx: not changed, it renders the account tree through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it renders the deletion tree through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it renders the address list through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/index.tsx: not changed, it renders the search page through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it renders the semi question through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/app/(app)/parcel-tool/tracked.tsx: not changed, it renders Tracked Lots through SurfaceRenderer and uses none of the removed actions or the new scroll props
- mobile/scripts/check-spec99-matrix.mjs: not changed, it compares the Spec 99 section 3.1 field table with the profile schema; the Spec 99 note adds no field row
- mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it renders the gate screens through SurfaceRenderer and touches no report action or scroll prop
- mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it reads the loader and bar members of reportPage.ts, and this card adds rail and soon classes beside them without renaming any
- mobile/src/components/surfaces/SearchBinding.tsx: not changed, it reads the shared layout members of reportPage.ts, which this card leaves with their names and values
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports binding types and helpers from ReportBinding.tsx that this card neither renames nor removes
- mobile/src/hooks/useWallState.ts: not changed, it renders the wall through SurfaceRenderer and uses none of the removed actions or the new scroll props
- scripts/analysis/gates/mobile-never-do.mjs: not changed, it cites Spec 90 lines 55 to 60, and the Spec 90 note is appended after line 60 so no cited line moves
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

Additions from the readers revision (planner, same head)
- P5: run emit-web-theme --write after the globals.css edit.
- Close and notes: every spec note is appended after the lines other files cite.
  - Spec 90: after line 60, which mobile-never-do.mjs cites at lines 55 to 60.
  - Spec 98: outside section 5, where hooks-composition counts one note.
  - Spec 99: adds no section 7 or 8 mandate heading and no section 3.1 field row (spec99.mandates.lint, check-spec99-matrix).
  - Spec 126: outside its status block and the 11b.3 heading.
  - FE-45: the note names tests in plain text, with no backticks (register-locks-resolve).
- C1: generate-surface-handbook --write, then --check.
- Trap 2 (generators on the Files line) gains theme.generated.json with emit-web-theme, and 136 with the handbook generator.
- Files line form: the report-page goldens and the report golden folder are folder entries, as on task-564 and task-574, because the readers tool accepts no other form for a generated folder; report-capture --check in C2 must show src/tests/fixtures/surfaces/report/ unchanged.
- Size: the lane reports size at each part as the close measures it (review diff on covered paths); expected about 342,000 against the 350,000 stop.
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
<!-- SECTION:NOTES:END -->
