# Review context for task-578 (no plan id) written 2026-12-24 by backlog-brief.mjs (round 3)

## Task
task-578 McAdopt card: the category chips and option rail as the mock draws them, and the swipe-up page showing one option at a time, driven by those chips (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)
status: RUNNING · milestone: m-3 · assignee: @lane-mcnav578 · labels: LANE-PHONE, McApp, McAdopt

## Description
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

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the chips, rail and page touches.
- #4 M4: every field the chips, rail and page shows traces to the signed field table or a page-text key; no literal in a binding.
- #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the chips, rail and page is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- #8 The three category chips are New Build, Renovate Existing, Rental Build in that order (CAT_ORDER, M:6454-6457) as the three-copy loop: the pressed chip is the category of the shown option, not the last tap (syncChips M:6861); the chosen chip slides to the centre over 420 ms by the shorter way and settles to the middle copy 140 ms after a hand scroll (CCT M:6858, M:6875-6880); under Reduce Motion it moves at once; the edges fade; test: __v12.state().cats (cat, on, rect) at each option id.
- #9 A press opens the category's first option: New Build option-1, Rental Build option-3 (the 2 to 4 unit houseplex, pitched), Renovate Existing option-r1 after house details else the renovation question ren-0; pressing the chip already shown, at rest, only re-syncs (chipOpen M:6260, click M:7031-7032); test: __v12.chipOpen and the mock at chip=ren&details=entered and hd=0 and 1.
- #10 The chips and the rail are hidden and inert while a loader or closing plays (v13-hide, M:8174-8184, 8248) and shown again at landing with the panel (task-576 lands them).
- #11 The option rail sits under the picture card, 44 high (96 for the renovation rows), its top following the card's height with a 0.3 s move, hidden at ren-0 and during loaders (M:6790-6812, 6522-6525).
- #12 New Build shows Flat roof, Secondary suite and the rear chip (Garden suite, or Laneway suite on a lane lot: REAR M:6251); Rental Build shows 6 Units and Flat roof; the targets are the mock's map (railModel M:6766-6783: o1/o2/o4/o4F/o5/o6; option-3/3F/8/8P); every combination offered is tested at lane 0 and 1; test: __v12.state().rail.chips (key, text, on, lock, why, to).
- #13 Renovate Existing shows two rows of three, ADD ON: Back + up (option-r2), Back (option-r1, key back.text), Envelope (option-r3); INSIDE: Gut job (option-r4), Basement (option-r6), Underpinning (option-r5); each chip's aria-label is the full option title; pressing the chip already on only recentres; no sideways scroll (REN_GROUPS M:6763-6765, click M:7026).
- #14 A locked combination is dimmed to 40 percent with a lock glyph in place of the check and aria-disabled, and a tap shows a white pill (role status) above the rail for 2.6 s with a 260 ms fade: 'Flat roof is not offered with the {rear}' (key report.flat_rear_not_offered) and 'The {rear} comes with a pitched roof only.' (page-text key to be added; the mock holds it as an English literal, M:6763) (lockNote M:6855).
- #15 The pressed state is the amber fill with a check glyph and aria-pressed and follows the shown option; the look values come from design tokens (chipHTML M:6784-6789, CSS M:1396-1399).
- #16 The rail centres the chosen chip as near as the ends allow, the last visible chip cut part-way, over 380 ms, edge fades only where more chips lie beyond (railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847); at width 360 the renovation rows step tighter (fitRows M:6813).
- #17 Where an option is hidden by the ready list (today o5, o6, o8) its toggle chip is not offered, the other toggles keep the mock's targets, and a category whose options are all hidden shows the chip row empty (OPERATOR Q2 default).
- #18 The shown option is one value; roof twins share one page (option-1/2, 3/3F, 4/4F, 8/8P; baseId M:6255): the page changes only its title and the bubble figures between twins (o.rf).
- #19 The swipe-up panel has two stops, rest and full: a handle (22 px, role button, aria-expanded, key panel.handle.more); a drag locks to vertical after 6 px, clamps FULL minus 20 to rest plus 40, and on release a velocity above 0.3 px/ms decides, otherwise the nearer stop; 300 ms ease-out (1 ms under Reduce Motion); tap or Enter or Space on the handle toggles; Escape or Back returns it to rest before anything else; content scrolls only at full and resets at rest; a drag at full moves the panel only when pulled down from the top (panelTo M:6911-6918, grab M:6906-6950, M:7041).
- #20 The swipe-up page is the one article of the shown option under the rail (detHTML M:6341-6347), replacing the scrolling list and the options sheet from the address; an option change cross-fades the page 260 ms out and 300 ms in with a 120 ms delay, slides the panel to rest if it was up, and re-renders the rail smoothly inside a category and at once across categories (choose M:6951-6972, setPanel M:6884-6901).
- #21 At the renovation question the page is the form, the panel cannot be dragged or opened, and the rail is hidden (M:6912, 6931).
- #22 Tests: the comparison pairs the chips, rail, handle and the panel stop at every option, lane 0 and 1, widths 360, 390, 768 and text 100 to 200; the map gains cats, rail, handle.
- #23 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- #24 The checklist stages A to F are in the plan (RR-1242).
- #25 The category nav carries the page-text key for its accessible name 'Categories' (M:6495); the shown option is host state shownOption added by task-565, driven here.
- #26 The set shell comparison rows for o3 and o7 that task-565 left ruled open (the shown option is the first in summary order, mobile useReportShell) read green once the chips drive shownOption (owed row from task-565, RR-1018)
- #27 The bar pill holds the address and the lot heart only, centred together as the mock (M:924, M:1609, M:1692), once this card removes the options button from the pill; the set shell topbar#heart rows at 390, 360 and 768 that task-565 left ruled open read green (owed row from task-565 output review, RR-1373, RR-1018)

## Implementation Plan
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b
- RR-1377 MB-54, MB-55 and MB-56 are dropped; one records card trues up stale queue rows; increments 7 and 8 run after the adoption cards; the stage after McAdopt is labelled McAdopt-SwitchOn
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- (none)

## Prior reviews and lane reports
### task-578 (this task)
- docs/reports/reviews/task-578/FINDINGS-PLAN.md
- docs/reports/reviews/task-578/FOLD-CHECK.md
- docs/reports/reviews/task-578/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-578/GROUNDER-PLAN.md
- docs/reports/reviews/task-578/READERS-PLAN.md
- docs/reports/reviews/task-578/TRIAGE-PLAN.md
- docs/reports/reviews/task-578/seat-integration-1.md
- docs/reports/reviews/task-578/seat-reality-check-1.md
- docs/reports/reviews/task-578/seat-regression-1.md
- docs/reports/lanes/2026-12-23/mcshell565/REPORT.md (lane report naming task-578)
### task-565 (dependency)
- docs/reports/reviews/task-565/FINDINGS-PLAN.md
- docs/reports/reviews/task-565/FOLD-CHECK-2.md
- docs/reports/reviews/task-565/FOLD-CHECK.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-565/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-565/GROUNDER-PLAN.md
- docs/reports/reviews/task-565/READERS-PLAN.md
- docs/reports/reviews/task-565/TRIAGE-PLAN.md
- docs/reports/reviews/task-565/seat-integration-1.md
- docs/reports/reviews/task-565/seat-reality-check-1.md
- docs/reports/reviews/task-565/seat-regression-1.md
- docs/reports/lanes/2026-12-22/mcadoptmanifest/REPORT.md (lane report naming task-565)
- docs/reports/lanes/2026-12-23/mclotset574/REPORT.md (lane report naming task-565)
- docs/reports/lanes/2026-12-23/mcshell565/REPORT.md (lane report naming task-565)

## Dependencies
- task-565 McAdopt card: the mock report frame on the phone: top bar with heart and settings button, settings sheet with Units, top bubble, 430 px column removed (ADOPT.SHELL; RR-1263, RR-1349, RR-1352) · status: BUILT
  final summary: Built (lane mcshell565, MF-153, ADOPT.SHELL): the mock's report frame on the phone: the top bar (back circle 44, address pill with the lot heart, gear 44), the settings sheet with Units (both units sent by the server, no maths), the Tracked toast with Undo, the top bubble for the shown option, the cost note "The cost is an estimate." (RR-1367 item 1), the wordmark, the error and not-found screens under the bar, reportSizing.ts (one pure function) and the 430 px column removed; Back and, on web, Escape close the cost note then the settings sheet.
Work commits: C1 to C11 as REPORT.md lists; output review fold: a9184f7f3 (app), 6dc6a220b (tool), 15b096cf6 (docs, census, spec 135), 0ccc6b92a (review#7 Escape, web), 992356539, 47c4132d6 and 2e1106c40 (comparison tool rows and harness); records 796321b55 (M2), a5c13fc17 and 855a525ca (TRIAGE, STATION.pass), 8f07d446c (FIX-CHECK.md), 2fac43fe3 (REPORT), c75eba86c (the task-575 note of 1ba3f6340 reverted; the coordinator puts it on the board card).
Size: 558,464 at 855a525ca (check-lane-close --review-diff), under the 600,000 stop (RR-1373 item 6 amended).
Station: 8 runs, 1 FAIL (run 1, 04f62da0d), 7 PASS; the last on 2e1106c40 (STATION.pass).
M3 (#3): report-schema.mjs --check at the first step and at close (c75eba86c): "report-schema current; ... RS-13 WARN (12) · RS-14 PASS · RS-15 PASS · RS-16 PASS"; --dry-report at close: o1 to o4 ready yes, RS-13 empty none; o7, o9 to o13 RS-13 empty bylaw_specs, bigger; o5, o8 bylaw_specs, above, side; o6 concepts, bylaw_specs, above, side; accepted is empty.
M5 (#5): git diff --numstat 673076fdd..c75eba86c: mobile/src +1018 -99, mobile/app +82 -21, src (outside src/tests) 0; scripts/analysis +336 -23, scripts/surfaces +79 -17. Deleted: the 430 px column class (reportPage.ts, prior value in a dated comment). Reused: BottomSheet, REPORT_SHEET, the scrim, REPORT_HEART and the existing icons; one Settings icon added to the renderer's list.
M2 (#2): shell 290 jobs (58 layouts) and lots 1320 jobs passed on 47c4132d6 (m2-compare-shell.txt); shell open o1 16, o2 16, o3 80, o4 16, o7 40, card and wordmark rows only (task-575 #26 at 360; task-578 #26 for o3 and o7); acceptance #27 met in set lots (other at nf 0 open per option). The loader start is measured in the lots set. The heart caps of 2e1106c40 were checked by an offline recompute over the 47c4132d6 tables, not a re-measurement.
#13 and #24 ticked as amended: the lot heart draws on the miss and error screens too (grounder ruling G-C9-HEART: the mock keeps it there).
Not met at the close, open as written: #10 the card height at width 360 and at the 430 px l height and for o3 and o7 (owners task-575 #26 and #27, task-578 #26); #11 the more-preferences note is not drawn by the operator's ruling RR-1367 item 2 (review#15 wontfix); #23 the panel step of the Escape chain (owner task-578 #19), and Escape is built for web only.
Text growth: the state buttons, the bar address and the not-found title grow with the phone's text size where the mock caps them at x1.15; built as is under RR-1373 item 4; the operator has since said cap it at the mock's size (RR-1374), which task-575 #28 builds.
Hand-overs: task-575 (the card's live model extents, the cap, the board note of the review); task-578 (shownOption from the chips, the options button out of the pill so the heart centres, the panel step); task-576 (the bubble change trigger).
UNVERIFIED: nothing seen on a device; the bubble's real-phone text scaling; a cut at text 200 adding a line is not measured; the wordmark letter-spacing on iOS (React Native iOS does not scale it, up to 2.34 px at text 200); Escape on a device keyboard.
Validation (the reviewer's, GROUNDER.md "## Validation"): plan none; findings, descriptors, milestone, exploit and red-green as listed there.

Review round 1: 20 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mcshell565/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcshell565/TRIAGE.md

review ... (cut; read the rest in backlog/tasks/task-565 - McAdopt-card-the-mocks-report-frame-on-the-phone-with-the-back-button-at-the-bottom-left-and-the-430-px-column-removed-ADOPT.SHELL-RR-1263-RR-1286.md)
