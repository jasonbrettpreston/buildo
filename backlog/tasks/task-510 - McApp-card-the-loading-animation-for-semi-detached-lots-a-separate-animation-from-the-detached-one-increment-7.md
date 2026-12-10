---
id: TASK-510
title: >-
  McApp card: the loading screen's last frame is the report page's cover, drawn
  as the page draws it (RR-1017, RR-1018; Small Pages v8, RR-0533)
status: BUILT
assignee:
  - '@lane-mcphone510'
created_date: '2026-12-04T18:24:00Z'
updated_date: '2026-12-09T20:21:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-499
  - TASK-512
references:
  - docs/reports/reviews/task-510/GROUNDER-PLAN.md
  - docs/reports/reviews/task-510/TRIAGE-PLAN.md
  - docs/reports/reviews/task-510/seat-integration-1.md
  - docs/reports/reviews/task-510/seat-reality-check-1.md
  - docs/reports/reviews/task-510/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-09/mcphone510/REPORT.md
  - docs/reports/lanes/2026-12-09/mcphone510/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcphone510/TRIAGE.md
priority: medium
type: build
ordinal: 3005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings, in plain words: the phone's loading animation for a detached lot ends its fold on the report page's own cover card, as the approved Small Pages v8 and Mock 10 draw it.
- Operator, verbatim (RR-1017, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401): "yes. I f you look at the small page mocks they are the same - maybe we are looking at different macks - yes they shouldbe the same". RR-1018 (:5409) adds it to this existing card.
- The cover is the page's own cover tree, by reference to the page's classes. It is drawn whole, fitted to the stage by one scale, as both mocks do (what-we-checked-demo.html:809-813, :874-877; loading-animation-mock-v10.html:8682-8683, :8769-8772). The stage grows to the room left above the ready line and View report.
- Under Reduce Motion the stage is the cover plus 24 pt and shows every option (RR-0771 B).
- Top to bottom: MaxBLD with BLD in the wordmark amber; the 54 px house mark beside the title with the TM; the address (the page's own parts once the report is in, the stored match address before); the eight options 3 across, each with its 56 px picture, Option N, the name, Max build: and the value, Loading… or Not yet evaluated.
- No heading, as Small Pages v8 draws it. The fold's timing, the story, the check list and the bottom-left mark are unchanged (Mock 10, RR-0757; task-499).
- Kept different, with owners: the page's heading (task-132), the page glance pictures (task-485), the page word Not yet estimated (task-132), the cover shadow (task-525).
- The renovation loading animation is parked on this card in a dated note until the operator has looked at renovation mock v5.

type: build

Constraints: existing components, bindings and patterns only (fe.31, fe.46); no maths in BuildAnimation.tsx (fe.05); every word from content and every value from its source (fe.18). Acceptance rests on tests; any phone look is optional (RR-1019).

Lane: phone lane (LANE-PHONE), McFrontend queue, MF-133, milestone m-3.

Files: backlog/tasks/task-510 - McApp-card-the-loading-animation-for-semi-detached-lots-a-separate-animation-from-the-detached-one-increment-7.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-133-1.json, docs/reports/panels/MF-133.json, docs/reports/red-evidence/MF-133/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/property/buildFrame.property.test.ts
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
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-510-v3b (phone lane, milestone m-3, increment 1 d). Read-only, planned at board head 67e4fea07. This is the full replacement text for v3.

It changes only the five points of the fold check, items 2 and 3 of ~/Buildo-scratch/lanes-20261209/plan510/GROUNDER-route-and-foldcheck-v3-handback.txt, in the grounder's order:
1. The room comes from measuring the host slot, as Mock 10 measures its slot (:8683), not from the window. Re-reading the host turned up no reason this cannot be done.
2. Room below the base stage (the 667 pt class) is defined. The landed screen today was checked against the code.
3. BA21 drives the slot height, and every fit figure is recomputed.
4. The §B import sentence is corrected.
5. The small-phone consequence is stated in plain words in §F.

Everything else is v3 as folded (F1 to F14, in RULING 4's order).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps
1: not applicable, no count pin is moved by two commits: the typed-number pin (buildFrame.logic.test.ts:136), F23 (:258-262), F28 (:330-336) and BC2 (build-animation-content.logic.test.ts:45-51) are each re-pinned once, in C1, against the planned code, and C2 changes no test
2: applies, §E: the phone slice mobile/src/generated/surfaces/mobile_parcel_detail.json is written by `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`
3: applies, §E: commit messages carry Task: task-510 and McFrontend-Task MF-133, rulings are named in words, and FE ids follow scripts/analysis/mcbylaws/cite-parse.mjs:31
4: applies, header and §J: every cite was read at 67e4fea07, and no RUNNING card's Files line (task-97 and task-100 included) names a path this card changes; every cite is re-read at launch
5: not applicable, no page-table key is added, removed or moved: scripts/surfaces/_schema/report-page.json is untouched, so no response fixture, page golden or landing-sample fill moves
6: not applicable, this card creates no new source file under a chk3 component glob; its only new files are the prereg, the panel and the red-evidence files
7: applies, §D "Pins and readers": every test the change turns red and every exact-list or count pin on the touched files is listed with its re-pin or its unaffected reason
8: applies, §C: each shown value and each measured size states its source and when it holds a value
9: not applicable, no golden member moves or is carried over: the stage is drawn by the host outside the props trees (ReportPageHost.tsx:129-133), and content-key additions moved no golden in task-532 (its card :447)
10: applies, the list of changed paths is written once, in the card's Description, which stands as placed
11: not applicable, this card writes no loop round or other tool record; C0 writes the prereg and the panel once
12: applies, §F: the measured room and the fit at 375×812, 390×844, 375×667 and 768×1024, and the BA21 case that drives them
13: applies, §G: Loading… and Not yet evaluated keep their sources (RR-0578; task-499 F14), and the page's Not yet estimated is task-132's to change (RR-1018)
14: applies, §H: task-532 §H's loading-cover item is carried here; the page heading goes to task-132 (v3 item (d)), the shadow to task-525 and the glance pictures to task-485; task-531's open items are not cover items

## A. Rule quotes

**RR-1017** (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401), verbatim.
- Asked (b): "should the loading screen's last frame be redrawn at the page cover's size so the page opens on what the loading ended on".
- Answer: "yes. I f you look at the small page mocks they are the same - maybe we are looking at different macks - yes they shouldbe the same".
- Read by RULING 1: the cover is drawn as the small page mocks draw it. That is the page's own cover tree, whole, fitted to the stage by one uniform scale, never clipped.

**Other rulings:**
- RR-0519 item 4 (:2692): the end cover lists every option with this lot's real size.
- RR-0668 Q7 (:3422), RR-0669 (:3426).
- RR-0771 B (:4031): Reduce Motion shows the still cover and the still list.
- RR-0533 (:2751), RR-0534 (:2755), RR-0757 (:3938), RR-0964 (:5086), RR-1018 (:5409), RR-1019 (:5414), RR-0545 (:2818).
- RR-0948 (:4984): the renovation loader is parked here.

**What the artifacts do (measured):**
- Small Pages v8 (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html):
- phone 390 × 844 (:43); main padding 4 above (:52);
- the stage grows to the room left in the main slot, `hMax = Math.max(424, pm.clientHeight - 4 - 16 - 64)` (:809, :810);
- fit `Math.min(1, (H - 20) / cover.offsetHeight)` (:874), centred `translateY(-50%) scale(fit)` (:154, :877);
- calm: stage = cover + 24 (:813), end area first (:236), scroll (:238).
- Mock 10 (loading-animation-mock-v10.html):
- `END_H = 120` (:8672);
- `hMax = Math.max(424, pslot.clientHeight - 4 - 16 - END_H)` (:8683), with the slot measured above its 82 pt tab bar (:47);
- calm stage = cover + 24 (:8682); the same fit (:8769-8772).
- Neither artifact clips the cover. Both floor the stage at its base height (424). Neither shows a phone shorter than 844.

**Spec 136:** fe.05 (:46), fe.06 (:49), fe.07 (:52), fe.18 (:85), fe.31 (:124), fe.39 (:148), fe.41 (:154), fe.45 (:166), fe.46 (:169), fe.48 (:175), fe.54 (:193), fe.56 (:199), fe.57 (:202). There is no fe.68.

Principles: P6 same everywhere (fe.07), P4 single source (fe.05), P5 honest display (fe.06).

## B. No new component, binding or pattern

- BuildAnimation.tsx keeps its 12-part COMPONENTS table (:35; fe.31). The Reduce Motion scroll uses its ScrollView entry, already in the table and the REPORT mapping (fe.46). No library is added. The prereg omits FE-46 (OWED; task-532 commit 0b).
- **Imports (corrected).**
- BuildAnimation.tsx adds no import. It measures with onLayout, whose LayoutChangeEvent type is already imported from react-native (:19), and the room arrives as a prop.
- ReportPageHost.tsx adds `type LayoutChangeEvent` to its existing react-native import (:35). It adds one React.useState and an onLayout on its own host Box (:84, `COMPONENTS['View']`). This measures its slot as Mock 10 measures pslot.
- No window or safe-area hook is used anywhere. The v3 sentence "already imports both packages" was wrong and is withdrawn.
- BUILD_STAGE_LAYOUT's fifteen cover keys are references (identity) to REPORT_PAGE_LAYOUT: cover, coverWordmark, coverWordmarkTail, coverHead, coverMark, title, titleTm, address, glanceList, glanceItem, glanceLabel, glanceTitle, glanceMax, glanceValueRow, glanceValue. The literal-count pin on 'shadow-report-card' (report-colours.logic.test.ts:100) stays at 2.
- coverPending (F7) is built in reportPage.ts by the page's own append, `` `${REPORT_PAGE_LAYOUT.glanceValue} ${REPORT_PENDING}` ``, the template of ReportBinding.tsx:96. It is a reference plus the same append, not a written copy.
- New BUILD_STAGE_LAYOUT keys:
- cellThumb `h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky` (Small Pages .rc-th :95);
- scene `absolute left-0 right-0 top-0`, the base-aspect box for the city, model, label, by-law card and bottom-left mark;
- coverLayer `absolute inset-0 items-center`;
- stillScroll.
- New BUILD_STAGE entry (buildAnimation.ts): endH 118. It is typed from the end-area classes, as Mock 10 types END_H. The bar is not typed: it is measured (§C).
- ReportBinding.tsx: STORY_TEXT_KEYS gains coverMax: 'build.cover_max' (storyWordsOf is the stage's only word path, :798-818). It also gains a pure storyAddressOf(page) beside storyRowsOf (:823), RULING 3.
- ReportPageHost.tsx: StoryStage (:66) gains `address: string | null`. texts.address becomes `storyAddressOf(story.page) ?? story.address ?? ''`. Stage gains the prop `slotH`, from the host Box's measured height.
- [parcelId].tsx: story gains `address: r.address`, the stored match address, not addrParam (:77).

## C. Frame by frame

Times are wall clock from the pick (task-499 card :55-87).

**The slot (change 1).**
- The lot route sits in ParcelToolLayout: a flex-1 View holding the Stack, then ParcelShelf (mobile/app/(app)/parcel-tool/_layout.tsx:54-65). The shelf is shown on the lot route, because activeParcelTab maps [parcelId] to lookup (src/lib/parcelSearchMatch.ts:263-271).
- The shelf is an 82 pt row (PARCEL_SHELF_HEIGHT, src/constants/parcelSearch.ts:73), a 1 pt top border, and bottom padding max(24, bottom inset) (src/components/parcel/ParcelShelf.tsx:98-105).
- The host Box (flex-1, reportPage.ts:56) is the Stack screen, so its measured height is the slot above the shelf. The shelf and the bottom inset are excluded automatically.
- The stage root is a direct child of the host Box (ReportPageHost.tsx:129-133). Its onLayout y is therefore the measured height of the top block above it: top inset plus the bar's real height.
- room = slotH − rootY − endH 118. This is Mock 10's pslot.clientHeight − END_H with the app's own parts. The host has no 4 + 16 padding, so neither is subtracted. buildFrame computes it (fe.05).
- Before the first host layout, slotH is null and the stage keeps its base box, as today.

**First render (F4).** As today, nothing is drawn until the first frame. The stage takes its base box from aspectRatio STAGE_ASPECT. The scene box's onLayout sets sizeRef, which only ever holds the base box. flipOf and thumbScaleOf read the base box and the column width.

**0 to 35.30 s: unchanged.** The scene layer sits in the base-aspect, top-anchored box. The bottom-left MaxBLD mark is anchored to it and does not slide.

**35.30 to 35.90 s: the stage grows (F1).**
- Grown stage = lerp(base, max(base, room), g), where g is stageGrowOf's share (buildFrame.ts:258, timing unchanged). The base floor is the mocks' Math.max(424, …): the stage never shrinks below its base box.
- The list window shrinks by 186 × (1 − g), as landed.

**From 35.62 s: the fold, at the landed timing.**
- The cover is the page-class tree laid out at the page column width (REPORT_PAGE_LAYOUT.column: 343 at 375, at most 398) and measured by onLayout.
- fit = min(1, (stageH − 20) / coverH), centred in the stage.
- Top to bottom: MaxBLD; the 54 pt mark beside the 28 pt title with ™; the address; the eight options 3 across. Each option shows a 56 pt picture, Option N, its name in two lines, "Max build:", and the value and unit (or Loading… / Not yet evaluated in coverPending). There is no heading.
- The seven pictures are dealt. The live model flies to Option 8's picture. In points from the stage top, that target is the scaled position of x = cover right edge − 14 − itemW/2 (itemW = (columnW − 28) × 0.315) and y = coverH − 16 − 147 + 28. Its end scale is the thumb's drawn width × fit over the base width.
- thumbScale = min(itemW / ISO_VB[2], 56 / ISO_VB[3]) × fit. THUMB_ASPECT leaves the cell; its export is removed if a re-grep finds no other reader.

**Data, and when each value holds:**
- Wordmark, title, ™, and the option labels and names: content, pinned by BC5 to page-text. They hold from mount.
- "Max build:": build.cover_max, equal to page-text summary.max.
- Value and unit: the page's summary item.value and item.unit (storyRowsOf; the stored headline size, fe.39). They hold once the report read has answered and the option is priced. Before that: Loading…, or Not yet evaluated for a pending option.
- Address (RULING 3): the page's own address parts once the page view is in (address_number, sep, linear_name_full, city; report-page.json A2 to A2.3). Before that, the stored match address r.address. With no address, no node.
- Pictures: illustrative thumbXmls (RR-0601 to RR-0603).
- Mark: markXmlOf, the same drawing the page uses (ReportPageHost.tsx:143).

**The cover's height.** Arithmetic from the classes, UNVERIFIED: about 683 pt with a three-line title, 649 with a two-line title.

**Room and fit (change 3).** Arithmetic, UNVERIFIED. Conditions: insets top/bottom 47/34 on 812 and 844, 20/0 on 667, about 24/20 on an iPad. Shelf = 82 + 1 + max(24, bottom inset). rootY = top inset + 56. Base = width × 440 / 358.

| Phone | Slot | rootY | Room | Base | Stage | Fit (3-line / 2-line title) |
|---|---|---|---|---|---|---|
| 375×812 | 695 | 103 | 474 | 461 | 474 | (474 − 20) / 683 ≈ 0.66 / 0.70 |
| 390×844 | 727 | 103 | 506 | 479 | 506 | ≈ 0.71 / 0.75 |
| 375×667 | 560 | 76 | 366 | 461 | 461 (base floor) | ≈ 0.65 / 0.68 |
| 768×1024 | 917 | 80 | 719 | 944 | 944 (base floor) | 1 |

**36.87 s ready line; 39.79 s View report: unchanged.**

**Reduce Motion (F2).**
- The stage is the cover height + 24 (stillStageH, Small Pages :813, Mock 10 :8682). The whole cover is drawn at fit 1, with all eight cells and values. The still list sits below it.
- Both sit inside the stillScroll ScrollView, whose max height is the measured room, so the end area stays under it.
- Before the cover's first layout, the still stage shows its base box for one layout pass.

**At View report.** The page opens on the same cover tree, at fit 1, at the column top. The loading frame shows that tree scaled to fit and centred, as the approved mocks do (RULING 1). Kept differences:
- the page's "8 options" heading: task-132;
- the page glance's missing pictures: task-485;
- "Not yet estimated" on the page: task-132;
- the stage surround: the approved look (RR-0757, RR-0533), no card.

There is no clip (F3).

## D. Tests first

**C1 red, current values in brackets.**

buildAnimation.behaviour.test.tsx:
- BA16 (F7): all fifteen keys, by identity. Red today, for example: cover ['absolute inset-0 … pt-[12px]', reportPage.ts:327], cells [gap-y-[6px]], cell [w-[48.5%]], mark [h-[18px]].
- BA16b: coverPending equals the page's pending glance value class (reportProps on the page_not_evaluated view).
- BA17: node order is wordmark, head (mark, then title with ™), address, list. No heading node. Each item: thumb, label, title (numberOfLines 2), max, value row.
- BA18: "Max build:" on its own line; Loading… and Not yet evaluated in coverPending.
- BA19 (F4): the scene box keeps aspectRatio and top 0 while the stage grows; the bottom-left mark's parent is the scene box; sizeRef.h stays the base height.
- BA20 (F2): Reduce Motion stage = laid-out cover height + 24, with all eight build-cell, their values and the still list.
- BA21 (F11, change 3): drives slotH, the stage root's onLayout y, the stage width and the cover's onLayout. Inputs (width, slotH, rootY, coverH): (375, 695, 103, 683 and 649), (390, 727, 103, 683), (375, 560, 76, 683), (768, 917, 80, 683). It reads back:
- stage heights 474 / 506 / 461 / 944;
- fits to 2 places: 0.66 (0.70) / 0.71 / 0.65 / 1;
- coverH × fit ≤ stageH − 20;
- the flip target inside the stage;
- thumbScale;
- the end-area check stageH + 118 ≤ slotH − rootY: true at 812 and 844, false at 667 and 768. The false cases pin the known consequence of §F; they are not a pass condition to be met.
- BA22 (F6): the cover address equals the page's address text; the match address shows before the page; an empty address draws no node.
- Plants that must fail: a clip (fit forced to 1 on a 474 stage); the 2-across cell; a written-out coverPending; a heading node; the mark under a grown layer; the route parameter used as the address; a room taken from the window (ignores slotH).

buildFrame.logic.test.ts:
- F29: the flip target and the thumb scale equal their derivation at 375, 360 and 768.
- F30: roomOf(slotH, rootY) = slotH − rootY − 118; grown stage = max(base, room); stillStageH = cover + 24.
- Re-pinned in C1:
- F23: flipOf at :258-260 (the new signature takes the target in points); stageGrowOf at :262 (returns stageH in place of stageExtra; today `{ share: 1, listH: 0, listOpacity: 0, stageExtra: 186 }`).
- F28 (:330-336): to the capped derivation.
- :136, today `[0.5, 0.7, 0.5, 0.35, 0.7]`: flipOf's first 0.5 leaves; the new list is written in C1.

build-animation-content.logic.test.ts:
- BC2 (:45-51) gains build.cover_max.
- BC5 gains build.cover_max === pageText('summary.max'), which is "Max build:" today.

src/tests/property/buildFrame.property.test.ts. Ranges: width 320-1024, slotH 450-1300, rootY 60-120, coverH 560-760. It asserts:
- fit in (0, 1];
- when fit < 1, coverH × fit ≤ stageH − 20;
- stageH = max(base, room) ≥ base;
- the flip target inside the stage;
- stillStageH = coverH + 24.

**Pins and readers re-grepped at launch** (each unaffected unless noted):
- BA7 keeps five xml sites (:151-153);
- BA2, BA2b, BA14 keep the build-cover, build-cell and build-cover-mark testIDs;
- report-colours.logic.test.ts:100 (2);
- surface-conformance.logic.test.ts:901, :950-951;
- report-no-maths over BuildAnimation.tsx;
- reportPage.behaviour.test.tsx:47 and :172;
- reportChecked.behaviour.test.tsx:56 and :512-534 (the host now passes slotH);
- reportScreen.mount.behaviour.test.tsx:56;
- buildScene.logic.test.ts:214;
- reportScreens.golden.test.ts:537 and :545;
- F15 (buildFrame.logic.test.ts:182-184).

**Red commands (F14):**
- `npm --prefix mobile run test:ci -- --coverage=false __tests__/buildAnimation.behaviour.test.tsx __tests__/buildFrame.logic.test.ts` → docs/reports/red-evidence/MF-133/c1-phone-red.txt
- `npx vitest run src/tests/surfaces/build-animation-content.logic.test.ts src/tests/property/buildFrame.property.test.ts` → c1-root-red.txt

**C2 self-check (F14), each PASS or FAIL:**
1. A pending option reads Not yet evaluated in the page's pending look.
2. Loading… shows while the page is out.
3. The Reduce Motion still cover is whole, with eight cells.
4. An empty address draws no node, and the page's address is used once the page is in.
5. At 360 pt the names hold two lines.
6. At 768 the fit is 1.
7. At 812 and 844, View report is inside the slot.
8. At 667 the stage stays at its base floor, as §F states.
9. No maths in the binding; COMPONENTS and bindings.json unchanged.
10. No props golden moves.
11. mobile-typecheck and mobile-tests green.

## E. Commits and generated files

- **C0**, alone with the card: prereg-MF-133-1.json (round 269; FE-05, FE-06, FE-07, FE-18, FE-31, each RULED [re-read at launch]) and docs/reports/panels/MF-133.json.
- **C1:** the four test files and the red evidence.
- **C2:**
- BuildAnimation.tsx, reportPage.ts (the BUILD_STAGE_LAYOUT block only), buildAnimation.ts, buildFrame.ts, ReportBinding.tsx, ReportPageHost.tsx, [parcelId].tsx, and the content json;
- the slice by emit-mobile-surfaces --write, then --check;
- `npx tsx scripts/surfaces/report-page-capture.ts --check`;
- `node scripts/violations/generate-surface-registry.mjs --check`, after task-531 folds.
- **Not moved:** seed-report-v2, report-presentation.json, web_landing.sample.json, every page and props golden.
- **Then:** station, output review, grounder, close. Never push.
- **Round:** no new round. v3b is this round's fold. The grounder writes TRIAGE-PLAN, then FOLD-CHECK and GROUNDER-PLAN-2 at the post hash; the inc-1 and ms-1 lenses follow (RULING 2, the route of the fold-check hand-back).
- **fps:** task-499's step M (30 frames a second, the operator's, Spec 90:110) is measured with this frame when he runs it. It is not a gate.

## F. Layout

- **375×812:** column 343, inner 315, glance item 99, picture 99×56, title beside the mark in 251. Stage 474, fit about 0.66 (0.70 with a two-line title). The ready line and View report sit inside the slot, above the shelf.
- **390×844:** stage 506, fit about 0.71 (0.75). End area inside the slot.
- **360×780 (Android class):** inner 300, item about 94. Names take two lines over min-h-32. Fit is about 0.62 to 0.66 (arithmetic, insets UNVERIFIED).
- **Tablet 768×1024:** the column is centred at 430 and the fit is 1. The base stage of 944 is above the slot room, so the base floor holds.

**The small-phone consequence, in plain words (change 2 and change 5).**

On a 667 pt phone (iPhone SE class), the room above the shelf is only about 366 pt after the bar and the ready area.
- The approved mocks never shrink the stage below its base box (their Math.max(424, …)), so the stage stays about 461 pt tall.
- The cover is drawn whole at about two thirds of the page's size (fit about 0.65).
- The ready line ("Your report is ready…") shows just above the shelf. The View report button sits below it, about 95 pt under the shelf's top edge, so it is hidden behind the shelf. UNVERIFIED on a device.
- The same holds on the tablet base stage (944 against a 917 slot).

**What the user sees today, on the landed screen, by the code.**
- The stage is 461 pt plus the grown block of 186 (BuildAnimation.tsx:153, :225; buildFrame.ts:258-260), so it reaches about 723 pt from the slot top against a 560 pt slot.
- The whole end area (ready line and View report) is already below the shelf at the end of the story.
- During the story, the lower part of the list window is under the shelf too.
- This card makes the ready line visible on 667 but does not bring View report into view there.

Shrinking the stage below its base (fit about 0.51), or scrolling the end frame, is not ruled by any artifact or ruling. It is not built here (RR-0964). It is recorded in §H as a gap for an existing card.

BA21 and the property test pin all of the above; a device look is optional.

## G. Words

- New: build.cover_max "Max build:" (Small Pages :287; page-text summary.max).
- Kept: Loading… and Not yet evaluated (RR-0578).
- The alert's "Max Build:" is unchanged (BC3).

## H. Not built here

- The renovation loader is parked (the v2 dated line on this card).
- The heading is not drawn. The page's heading goes to task-132 (v3 item (d)).
- The shadow is task-525's. Its Files line is not written yet; UNVERIFIED.
- The page glance pictures are task-485's.
- The page word "Not yet evaluated" is task-132's.
- The stage surround is the approved look; no card.
- **Gap (landed today, not this card's to fix):** on 667 pt phones, and on the tablet base stage, View report at the end of the loading screen sits under the shelf (§F). The orchestrator places it as a line on an existing card (RR-1018, RR-0694); this plan does not choose the card. If it is asked, the grounder's sentence is in the fold-check hand-back. Its recommendation: accept the mocks' rule and fix the reach of View report separately.

## I. Acceptance (the close rests on tests, RR-1019)

1. All fifteen keys are equal by identity, and coverPending equals the page's pending class (BA16, BA16b).
2. Every cover is whole by the fit. The stage equals max(base, slotH − rootY − 118) from the measured host slot. At 812 and 844, View report is inside the slot (BA21, property test).
3. The Reduce Motion still cover is whole, with all eight cells (BA20).
4. The scene box and the bottom-left mark hold still while the stage grows (BA19).
5. The address equals the page's; the match address is shown before the page; no node when empty (BA22).
6. The flip target and thumb scale are derived (F29); F23, F28 and :136 are re-pinned in C1.
7. "Max build:" equals page-text (BC5). No new component, binding or golden. No maths in the binding.
8. Red first, then green; station PASS.
9. Optional, not a gate: his look on the phone.

## J. Order, collisions, size

- **Order:** launch after task-531 folds, the re-milestone to m-3, the inc-1 and ms-1 lenses, and GROUNDER-PLAN-2. task-97 and task-100 are RUNNING and share no path; R5 is re-checked at fold time.
- **Overlaps (F10):**
- task-317 (LATER) names ReportPageHost.tsx, [parcelId].tsx, reportPage.ts, ReportBinding.tsx, the content json and the slice. The slice is a generated-file conflict: the second to fold re-runs `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`, after the merge (§7.4, 137:218).
- task-485 (LATER): reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx.
- task-132 (LATER): ReportBinding.tsx, and possibly the content json, the slice and BC5 (its card :941-949).
- task-525: no Files line; UNVERIFIED.
- This card folds first.
- **Size:** analogs are task-532's C2 code at 51,315 characters and its C1 tests at 29,718; task-499's F at 123,314. Estimate 70,000 to 110,000 characters: two review parts of at most 80,000 each. Time: GUESS, one lane day plus one review round.

The Description stands as placed with v3: its Files line is unchanged, and the measured slot needs no new path.

Superseded plan review round 1: 66 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-510/GROUNDER-PLAN.md; triage docs/reports/reviews/task-510/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-7#2 MED folded It is a reference pl
Superseded round 1 plan-compliance-inc-7#3 HIGH folded the page's own addre
Superseded round 1 plan-compliance-mobile-90#1 HIGH folded The stage is the cov
Superseded round 1 plan-compliance-mobile-90#4 MED folded thumbScale = min(ite
Superseded round 1 plan-compliance-mobile-90#5 MED folded The page's heading g
Superseded round 1 plan-compliance-mobile-98#1 HIGH folded Both sit inside the
Superseded round 1 plan-compliance-mobile-98#2 HIGH folded Every cover is whole
Superseded round 1 plan-compliance-mobile-98#4 MED folded Before that, the sto
Superseded round 1 plan-compliance-mobile-99-p1#1 HIGH folded The cover is the pag
Superseded round 1 plan-compliance-mobile-99-p1#2 HIGH folded Reduce Motion stage
Superseded round 1 plan-compliance-mobile-99-p1#3 MED folded ReportPageHost.tsx:
Superseded round 1 plan-compliance-mobile-99-p1#4 MED folded BA16b: coverPending
Superseded round 1 plan-compliance-mobile-99-p1#6 MED folded the page heading goe
Superseded round 1 plan-compliance-mobile-99-p2#1 HIGH folded with all eight build
Superseded round 1 plan-compliance-mobile-99-p2#3 MED folded BA16 (F7): all fifte
Superseded round 1 plan-compliance-ms-7#1 MED folded milestone moved from
Superseded round 1 plan-compliance-ms-7#4 HIGH folded The whole cover is d
Superseded round 1 plan-compliance-ms-7#5 HIGH folded Neither artifact cli
Superseded round 1 plan-compliance-ms-7#6 MED folded task-132 (LATER): Re
Superseded round 1 plan-compliance-ms-7#7 MED folded coverPending (F7) is
Superseded round 1 plan-compliance-plan-protocol#3 MED folded Grown stage = lerp(b
Superseded round 1 plan-compliance-plan-protocol#4 HIGH folded Read by RULING 1: th
Superseded round 1 plan-compliance-surface-136#1 HIGH folded the match address sh
Superseded round 1 plan-compliance-surface-136#3 MED folded the template of Repo
Superseded round 1 plan-engineering-eng-all#2 MED folded BA21 (F11, change 3)
Superseded round 1 plan-engineering-eng-all#3 MED folded src/tests/property/b
Superseded round 1 plan-error-paths#1 HIGH folded The Reduce Motion st
Superseded round 1 plan-error-paths#4 MED folded coverH × fit ≤ stage
Superseded round 1 plan-ux#1 HIGH folded The still list sits
Superseded round 1 plan-ux#4 MED folded BA22 (F6): the cover
Superseded round 1 plan-ux#5 MED folded (reportProps on the
Superseded round 1 integration#1 MED folded flipOf's first 0.5 l
Superseded round 1 integration#2 MED folded F23: flipOf at :258-
Superseded round 1 integration#3 MED folded because this card no
Superseded round 1 integration#4 MED folded task-317 (LATER) nam
Superseded round 1 reality-check#1 MED folded room = slotH − rootY
Superseded round 1 reality-check#2 MED folded about 683 pt with a
Superseded round 1 reality-check#3 MED folded the stored match add
Superseded round 1 reality-check#4 HIGH folded (stillStageH, Small
Superseded round 1 reality-check#5 MED folded x = cover right edge
Superseded round 1 regression#1 HIGH folded The bottom-left MaxB
Superseded round 1 regression#2 HIGH folded the stage never shri
Superseded round 1 regression#3 MED folded stageGrowOf at :262
Superseded round 1 regression#4 MED folded F28 (:330-336): to t
Superseded round 1 regression#5 MED folded Before the first hos

Plan review round 1: 72 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-510/GROUNDER-PLAN.md; triage docs/reports/reviews/task-510/TRIAGE-PLAN.md
plan-compliance-inc-7#2 MED folded It is a reference pl
plan-compliance-inc-7#3 HIGH folded the page's own addre
plan-compliance-mobile-90#1 HIGH folded The stage is the cov
plan-compliance-mobile-90#4 MED folded thumbScale = min(ite
plan-compliance-mobile-90#5 MED folded The page's heading g
plan-compliance-mobile-98#1 HIGH folded Both sit inside the
plan-compliance-mobile-98#2 HIGH folded Every cover is whole
plan-compliance-mobile-98#4 MED folded Before that, the sto
plan-compliance-mobile-99-p1#1 HIGH folded The cover is the pag
plan-compliance-mobile-99-p1#2 HIGH folded Reduce Motion stage
plan-compliance-mobile-99-p1#3 MED folded ReportPageHost.tsx:
plan-compliance-mobile-99-p1#4 MED folded BA16b: coverPending
plan-compliance-mobile-99-p1#6 MED folded the page heading goe
plan-compliance-mobile-99-p2#1 HIGH folded with all eight build
plan-compliance-mobile-99-p2#3 MED folded BA16 (F7): all fifte
plan-compliance-ms-7#1 MED folded milestone moved from
plan-compliance-ms-7#4 HIGH folded The whole cover is d
plan-compliance-ms-7#5 HIGH folded Neither artifact cli
plan-compliance-ms-7#6 MED folded task-132 (LATER): Re
plan-compliance-ms-7#7 MED folded coverPending (F7) is
plan-compliance-plan-protocol#3 MED folded Grown stage = lerp(b
plan-compliance-plan-protocol#4 HIGH folded Read by RULING 1: th
plan-compliance-surface-136#1 HIGH folded the match address sh
plan-compliance-surface-136#3 MED folded the template of Repo
plan-engineering-eng-all#2 MED folded BA21 (F11, change 3)
plan-engineering-eng-all#3 MED folded src/tests/property/b
plan-error-paths#1 HIGH folded The Reduce Motion st
plan-error-paths#4 MED folded coverH × fit ≤ stage
plan-ux#1 HIGH folded The still list sits
plan-ux#4 MED folded BA22 (F6): the cover
plan-ux#5 MED folded (reportProps on the
plan-compliance-inc-1#1 HIGH folded Before the cover's f
plan-compliance-inc-1#2 HIGH folded At 812 and 844, View
plan-compliance-inc-1#5 MED folded With no address, no
plan-compliance-ms-1#3 MED folded storyAddressOf(story
integration#1 MED folded flipOf's first 0.5 l
integration#2 MED folded F23: flipOf at :258-
integration#3 MED folded because this card no
integration#4 MED folded task-317 (LATER) nam
reality-check#1 MED folded room = slotH − rootY
reality-check#2 MED folded about 683 pt with a
reality-check#3 MED folded the stored match add
reality-check#4 HIGH folded (stillStageH, Small
reality-check#5 MED folded x = cover right edge
regression#1 HIGH folded The bottom-left MaxB
regression#2 HIGH folded the stage never shri
regression#3 MED folded stageGrowOf at :262
regression#4 MED folded F28 (:330-336): to t
regression#5 MED folded Before the first hos
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0785 · task-510 · Backlog; operator, verbatim: "All of these are approved")

Dated note 2026-12-09 (operator, RR-1018; RR-1017, verbatim: "yes they shouldbe the same"; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also makes the loading screen's last frame the same cover as the page opens with, as the approved Small Pages v8 mock draws both (RR-0533); the "Not in scope: the detached animation" line is amended for the cover only. Paths: mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts (BUILD_STAGE_LAYOUT cover keys), mobile/src/lib/buildFrame.ts only if timing moves, mobile/__tests__/buildAnimation.behaviour.test.tsx, buildFrame.logic.test.ts. Starts after task-532 folds.

Dated note 2026-12-09 (orchestrator; RR-0948, operator, verbatim: "I want to change the mock animation from the semi to renovtion loading screen for any user that inputs the details of the existing house", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4984; RR-0929 :4833; RR-1014 :5386; grounder ruling ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt; prior text kept, M-246):
- The renovation loading animation, this card's subject before RR-1017, is parked here. It is not built by this card. It waits on the operator's look at renovation mock v5 (~/Buildo-scratch/lanes-20261208/mock-animation-reno-v2/loading-animation-reno-mock-v5.html; REPORT-v5.md section 7, ten items).
- Its data waits on task-191 (renovation size per option, RR-0955 :5025) and on task-97 (the entered house details that trigger it).
- When the mock is approved and sized, it becomes its own phone card. Its analog, task-499, took five review parts, which is over Spec 137 section 7.1's two-part bound (RR-0688 item 3; RR-0694).
- The semi-only animation (RR-0579, RR-0527) is answered by RR-0948: users who enter house details get the renovation loader, and others keep today's loading screen. Nothing is built for it.

Dated note 2026-12-09 (orchestrator; grounder Sonnet-Rule-P510 ruling 2 and fold F12, ~/Buildo-scratch/lanes-20261209/plan510/GROUNDER-PLAN-r1-handback.txt; M-246, prior value kept here): milestone moved from m-9 (increment 7, semi and renovation) to m-3, the milestone task-531, task-532 and task-499 carry, because this card now builds the detached loading cover (RR-1017, RR-1018) and the tools attach rule lists by milestone. Fold F13 of the same ruling: the list of changed paths is the Files line of the Description; the narrower Paths wording of the dated note of 2026-12-09 above (buildFrame.ts only if timing moves) is superseded by it.

Dated note 2026-12-09 (orchestrator; RR-1018, RR-0694; grounder Sonnet-Rule-P510 on PLAN-510-v3b section H; prior text kept, M-246): a gap in the landed screen, found by reading the code and not built by this plan. At the end of the loading story the stage is 461 pt plus the grown block of 186 pt (BuildAnimation.tsx:153, :225; buildFrame.ts:258-260), so the end area (the ready line and View report) starts below the room above the parcel-tool shelf (_layout.tsx:54-65; shelf 82 pt row, 1 pt border, bottom padding max(24, inset)). By arithmetic, View report is under the shelf or off the screen on today's build, on 375x812, 390x844 and 375x667 phones, and on the tablet base stage. UNVERIFIED on a device. This plan fixes 812 and 844 by sizing the stage to the measured slot. It leaves 667-class phones and the tablet base stage open because the mocks' Math.max(424, ...) floor keeps the stage at its base box. Two compliant ways to close it, both from existing parts, neither ruled: (A) let the stage shrink below its base to the measured room (the cover fits at about 0.5 on 667); (B) keep the base stage and scroll the end frame as the Reduce Motion path does. Recommended A. Pending the operator's answer; a no changes nothing built here.

2026-12-09 taken on the board at lane launch (lane mcphone510, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone510, branch wf2/mcphone510), RR-0240

2026-12-09 lane mcphone510 commit 0: prereg-MF-133-1.json (round 269, claimed in ~/Buildo-scratch/ids/round-269 for task-510 by mkdir; CoA totals copied by script from prereg-MF-131-2.json, round 268, the newest prereg on this tip; rules FE-05, FE-06, FE-07, FE-18, FE-31, each RULED in Spec 135 at launch; FE-46 omitted, its row OWED) and docs/reports/panels/MF-133.json, committed alone with the card before any frontend path moves; the launch context file docs/reports/reviews/task-510/context-r2.md is committed with it.

2026-12-09 lane mcphone510 C1 (tests first): the phone tests buildAnimation.behaviour (BA16-BA22, BA21b) and buildFrame.logic (F29, F30; F10, F23, F28 re-pinned to the planned code) run red on the HEAD code 53100562c (14 failed, 42 passed; docs/reports/red-evidence/MF-133/c1-phone-red.txt). The root tests build-animation-content.logic (BC2, BC5 gain build.cover_max) and buildFrame.property (the cover placement property) are proven red by a commit attempt with only them and the card staged, which the pre-commit related run refuses (docs/reports/red-evidence/MF-133/c1-root-red.txt). Deviation from plan section E (C1 holds the four test files): the root two cannot land red, because the pre-commit related run refuses a red root test (rule 18 form), so they land with the code in C2, green; the phone two land red here (the phone tests run at the push, not at the commit).

2026-12-09 lane mcphone510 C2 (the code, the root two tests and the generated slice): BuildAnimation.tsx, reportPage.ts (the BUILD_STAGE_LAYOUT block only), buildAnimation.ts, buildFrame.ts, ReportBinding.tsx, ReportPageHost.tsx, [parcelId].tsx and the content json (build.cover_max), the slice by emit-mobile-surfaces --write then --check (surfaces ok). Checks before the commit: phone typecheck exit 0; the seven phone suites buildAnimation.behaviour, buildFrame.logic, reportChecked.behaviour, reportPage.behaviour, reportScreen.mount.behaviour, reportScreens.golden and buildScene.logic green (241 passed); report-page-capture --check: page goldens current; generate-surface-registry --check: clean (task-531 is folded). Self-check (plan section D, C2): 1 PASS a pending option reads Not yet evaluated in the page pending class (BA16b, BA18); 2 PASS Loading... while the page is out (BA9, BA18); 3 PASS the Reduce Motion still cover is whole with eight options (BA20); 4 PASS an empty address draws no node, the page address once in (BA22); 5 PASS by the page's two-line limit (REPORT_GLANCE.titleLines, BA17), the 360 pt look UNVERIFIED on a device; 6 PASS fit 1 at 768 (BA21, F29); 7 PASS at 812 and 844 the end area fits under the stage in the slot (BA21); 8 PASS at 667 the stage stays at its base floor (BA21, plan section F); 9 PASS COMPONENTS and bindings.json unchanged, no operator or number literal in BuildAnimation.tsx (report-no-maths runs at the station); 10 PASS no props or page golden moves; 11 phone typecheck and the named phone suites green, the full phone suite runs at the station. Deviations, recorded: (a) BuildAnimation.tsx takes REPORT_GLANCE (the page's two-line title limit) on its existing reportPage import line, so the cover's names wrap as the page's do; no new module is imported; (b) BUILD_STAGE gains cover.column, cover.fitPad, cover.stillPad and the derived picture place (cover.live right, bottom, item; cover.thumb share 0.315 and h 56) beside endH, the numbers the plan's derivation reads, typed from the classes in BUILD_STAGE (buildFrame types none, F10); (c) the fit is rounded down to four places (a rounded-up fit passed the stage by 0.02 pt, F29); (d) BA19 reads the scene's top anchor from its class (the test renderer does not resolve classes to styles).

2026-12-09 station (lane mcphone510): STATION PASS on 55151775f (C2, the last work commit; mcbylaws-gate, step-validate-staged, step-validate-all, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); STATION.pass in the lane folder docs/reports/lanes/2026-12-09/mcphone510/ holds that pass file. The output review round 1 is made at HEAD next (the code-review lens on the whole range).

2026-12-09 output review round 1 (lane mcphone510): after STATION PASS on 55151775f, the whole-range diff (check-lane-close.mjs --review-diff task-510: 107,058 characters, 17 paths) went through lens-input in two parts cut at file boundaries; the review tool ran once per part with lens-code-review.md, --context docs/reports/reviews/task-510/context-r3.md and the five sections. 7 findings (MED 2, LOW 4, NIT 1) in docs/reports/lanes/2026-12-09/mcphone510/FINDINGS.md; part 2 has VERDICT PASS and no DEFER finding (three plain NIT lines, not counted by the findings list). None triaged or folded: grounder owed (RR-0359).

2026-12-09 dated note (lane mcphone510, the close): the separate grounder Sonnet-Rule-O510 ruled output review round 1 at 16e4b74fe: 7 ids, 6 CONFIRMED (5 LOW, 1 NIT), 1 REJECTED (p1#2), 0 CONFLICT; GROUNDER.md placed unedited by the save tool (fd9e7a471). Outcomes in TRIAGE.md: 6 pile; check-lane-close.mjs --outcomes: checked 6 ids. One round; no round 2 (no MED stands, no code or test change after the review). STATION PASS on 55151775f, after which only records changed. As the grounder ruled, the View report reach gap of plan section H (667 pt phones and the tablet base stage: View report under the shelf at the end of the loading screen) is the orchestrator's item to place on an existing card (RR-1018, RR-0694), with its A or B question for the operator; it is not this lane's. Definition of Done 6 (the queue row) is the orchestrator's on the board; 9 and 10 are left open as in the task-532 close.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcphone510: 53100562c commit 0, prereg-MF-133-1 (round 269) and the MF-133 panel with the card; 2fc878378 C1 red (the two phone tests on the HEAD code: 14 failed, 42 passed; docs/reports/red-evidence/MF-133/c1-phone-red.txt; the root two red by a refused commit, c1-root-red.txt); 55151775f C2, the loading cover drawn as the page cover tree (BuildAnimation.tsx, reportPage.ts BUILD_STAGE_LAYOUT, buildAnimation.ts, buildFrame.ts, ReportBinding.tsx, ReportPageHost.tsx, [parcelId].tsx, build.cover_max and the phone slice), hook related run green (2 files, 14 passed); a2b7892c8 STATION.pass (STATION PASS on 55151775f: mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); 16e4b74fe output review round 1 inputs and outputs; fd9e7a471 GROUNDER.md and TRIAGE.md. Report: docs/reports/lanes/2026-12-09/mcphone510/REPORT.md.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/lanes/2026-12-09/mcphone510/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcphone510/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
