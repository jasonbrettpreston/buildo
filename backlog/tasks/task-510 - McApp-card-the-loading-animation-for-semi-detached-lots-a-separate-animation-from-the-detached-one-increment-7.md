---
id: TASK-510
title: >-
  McApp card: the loading screen's last frame is the report page's cover, drawn
  as the page draws it (RR-1017, RR-1018; Small Pages v8, RR-0533)
status: LATER
assignee: []
created_date: '2026-12-04T18:24:00Z'
updated_date: '2026-12-09T17:29:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-3
dependencies:
  - TASK-499
  - TASK-512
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
PLAN-510-v3 (phone lane, milestone m-3, increment 1 d). Read-only, planned at board head 67e4fea07.

v3 folds every CONFIRMED finding of plan review round 1 (grounder Sonnet-Rule-P510, ~/Buildo-scratch/lanes-20261209/plan510/GROUNDER-PLAN-r1-handback.txt), by fold key F1 to F14, in the order of RULING 4. RULING 1 (fit plus room budget, measured from the artifacts) and RULING 3 (the address source) are applied as ruled. The plan is written against the inc-1 and ms-1 lists:
- inc-1: backlog/docs/increments/doc-4 - Increment-1-requirements.md:25, F-CHECKED.
- ms-1: backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md. :95 is the loading screen up to 35,000 ms. :113-114 are RR-0174 and RR-0176, the full set length. Both hold because no timing moves.

The Files line changes, so the full new Description is at the end, item (b).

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
10: applies, the list of changed paths is written once, in the card's Description (item (b))
11: not applicable, this card writes no loop round or other tool record; C0 writes the prereg and the panel once
12: applies, §F: the room budget at 667, 812 and 844 pt, the widths 375, 360 and 768, and the BA21 case that drives them
13: applies, §G: Loading… and Not yet evaluated keep their sources (RR-0578; task-499 F14), and the page's Not yet estimated is task-132's to change (RR-1018)
14: applies, §H: task-532 §H's loading-cover item is carried here; the page heading goes to task-132 (item (d)), the shadow to task-525 and the glance pictures to task-485; task-531's open items are not cover items

## A. Rule quotes

**RR-1017** (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401), verbatim:
- Asked (b): "should the loading screen's last frame be redrawn at the page cover's size so the page opens on what the loading ended on".
- Answer: "yes. I f you look at the small page mocks they are the same - maybe we are looking at different macks - yes they shouldbe the same".
- RULING 1 reads it: the cover is drawn as the small page mocks draw it. That is the page's own cover tree, whole, fitted to the stage by one uniform scale. It is never clipped.

**Other rulings** (same file):
- RR-0519 item 4 (:2692): the end cover lists every option with this lot's real size.
- RR-0668 Q7 (:3422): the still cover.
- RR-0669 (:3426).
- RR-0771 B (:4031): Reduce Motion shows the still cover and the still list.
- RR-0533 (:2751): plan from the approved artifact.
- RR-0534 (:2755): the end cover is the report's own top.
- RR-0757 (:3938): Mock 10 approved, including the stage surround and the bottom-left mark.
- RR-0964 (:5086): nothing invented.
- RR-1018 (:5409): what is not in this card goes on an existing card.
- RR-1019 (:5414): no walk gate.
- RR-0545 (:2818): Daylight everywhere.
- RR-0948 (:4984): the renovation loader is parked on this card.

**What the artifacts do (measured):**
- **Small Pages v8** (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html):
- The phone is 390 × 844 (:43). Main padding is 4 above (:52).
- The stage grows to the room left: `hMax = Math.max(424, pm.clientHeight - 4 - 16 - 64)` (:809), reached by lerp (:810).
- Cover fit: `fit = Math.min(1, (H - 20) / cover.offsetHeight)` (:874), centred with `translateY(-50%) scale(fit)` (:154, :877).
- Calm (Reduce Motion): stage = `cover.offsetHeight + 24` (:813). The end area comes first (:236) and the main area scrolls (:238).
- **Mock 10** (loading-animation-mock-v10.html):
- The same phone (:37), with a 44 pt status bar (:39).
- `END_H = 120` (:8672). `hMax = Math.max(424, pslot.clientHeight - 4 - 16 - END_H)` (:8683). Calm stage = cover + 24 (:8682).
- The same fit (:8769-8772).
- Neither artifact clips the cover. Neither draws it 1:1 on a short stage.

**Spec 136:** fe.05 (:46), fe.06 (:49), fe.07 (:52), fe.18 (:85), fe.31 (:124), fe.39 (:148), fe.41 (:154), fe.45 (:166), fe.46 (:169), fe.48 (:175), fe.54 (:193), fe.56 (:199), fe.57 (:202). Spec 136 ends at fe.67.

Principles: P6 same everywhere (fe.07), P4 single source (fe.05), P5 honest display (fe.06).

## B. No new component, binding or pattern

**COMPONENTS.** BuildAnimation.tsx keeps its 12-part COMPONENTS table (:35; fe.31). The Reduce Motion scroll uses its ScrollView entry, which is already in the table and the REPORT mapping (fe.46 holds). No library is added. useWindowDimensions comes from react-native and useSafeAreaInsets from react-native-safe-area-context; BuildAnimation.tsx already imports both packages (:19-20). The prereg omits FE-46, which is OWED (task-532 commit 0b).

**The fifteen cover keys.** BUILD_STAGE_LAYOUT's fifteen cover keys are references (identity, `===`) to REPORT_PAGE_LAYOUT: cover, coverWordmark, coverWordmarkTail, coverHead, coverMark, title, titleTm, address, glanceList, glanceItem, glanceLabel, glanceTitle, glanceMax, glanceValueRow, glanceValue. The literal-count pin on 'shadow-report-card' (report-colours.logic.test.ts:100) stays at 2.

**coverPending (F7)** is built in reportPage.ts by the page's own append: `` `${REPORT_PAGE_LAYOUT.glanceValue} ${REPORT_PENDING}` ``, the template of ReportBinding.tsx:96. It is a reference plus the same append, not a written copy.

**New BUILD_STAGE_LAYOUT keys:**
- cellThumb `h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky` (Small Pages .rc-th :95);
- scene `absolute left-0 right-0 top-0`: the base-aspect box for the city, the model, the label, the by-law card and the bottom-left mark;
- coverLayer `absolute inset-0 items-center`;
- stillScroll: the Reduce Motion scroll.

**New BUILD_STAGE entries** (buildAnimation.ts): endH 118 and barH 56, each typed with its class derivation (§C). Mock 10 types END_H the same way.

**ReportBinding.tsx** changes in two places:
- STORY_TEXT_KEYS gains coverMax: 'build.cover_max'. storyWordsOf is the stage's only word path (:798-818), and no existing key reads "Max build:".
- New pure storyAddressOf(page), beside storyRowsOf (:823). It joins the page's own address section parts in page order (RULING 3).

**ReportPageHost.tsx** (StoryStage at :66 gains `address: string | null`, and texts.address becomes `storyAddressOf(story.page) ?? story.address ?? ''`) and **[parcelId].tsx** (story gains `address: r.address`, the stored match address, not addrParam, at :77) change by one prop each.

## C. Frame by frame

Times are wall clock from the pick (task-499 card :55-87).

**First render, before the first frame (F4).** As today, drawn is null and nothing is drawn. The stage takes its base box from aspectRatio STAGE_ASPECT. The scene box's onLayout sets sizeRef. sizeRef only ever sees the base box, never a grown height. flipOf and thumbScaleOf read the base box and the column width (F4, regression#5).

**0 to 35.30 s: unchanged.** The scene layer sits in a base-aspect, top-anchored box. The bottom-left MaxBLD mark is anchored to that box, so it does not slide while the stage grows (regression#1).

**35.30 to 35.90 s: the stage grows to the room left (F1).**
- Grown stage = lerp(base, max(base, room), g), where g is stageGrowOf's share (buildFrame.ts:258, timing unchanged).
- room = window height − top inset − bottom inset − barH 56 − endH 118. Mock 10 computes the same room with its END_H.
- barH 56 is the bar's min-h-[56px] (reportPage.ts:69).
- endH 118 is the ready-screen end area: checkEnd pt 10 + ready line 22 + gap 6 + View report 48 + gap 6 + dates 14 + pb 12 (reportPage.ts:96-102). [re-read at launch]
- The list window shrinks by 186 × (1 − g) as landed. Window size comes from useWindowDimensions and the insets from useSafeAreaInsets. The arithmetic is done in buildFrame (fe.05).

**From 35.62 s: the fold, at the landed timing.** The cover is the page-class tree, laid out at the page column width (REPORT_PAGE_LAYOUT.column: 343 at 375, at most 398 inside the 430 column) and measured by onLayout (cover height).
- frameOf returns `fit = min(1, (stageH − 20) / coverH)` and the offset that centres the scaled card in the stage. These are the mocks' :874 and :8769.
- Top to bottom the cover shows:
1. MaxBLD (coverWordmark, with BLD in report-wordmark);
2. the 54 pt mark beside the 28 pt title with ™;
3. the address;
4. the 3-across glance of eight items. Each item has a 56 pt picture, Option N, the name in two lines, "Max build:", and the value and unit (or Loading… / Not yet evaluated in coverPending).
- No heading.
- The seven pictures are dealt. The live model flies to Option 8's picture (F5). In points from the stage top, the target is the scaled position of:
- x = cover right edge − 14 − itemW/2, where itemW = (columnW − 28) × 0.315;
- y = coverH − 16 − 147 + 28, because row 3 is the last row and an item is 56 + 16 + 32 + 17 + 18 + 4 × 2 = 147 high.
- The live model's end scale is the thumb's drawn width × fit over the base stage width.
- thumbScale = min(itemW / ISO_VB[2], 56 / ISO_VB[3]) × fit. This keeps the 56 pt cap and drops THUMB_ASPECT from the cell. THUMB_ASPECT's export is removed if a re-grep finds no other reader.

**Data, and when each value holds:**
- Wordmark, title, ™ and the option labels and names come from content. BC5 pins them equal to page-text, so they hold from mount.
- "Max build:" is build.cover_max, pinned equal to page-text summary.max. It holds from mount.
- Value and unit are the page's summary item.value and item.unit (storyRowsOf). These are the option's stored headline size (fe.39). They hold once the report read has answered and the option is priced. Before that the line reads Loading… (build.loading); for a pending option it reads Not yet evaluated (build.not_evaluated).
- Address (RULING 3):
- once the page view is in: the page's own address parts (address_number, sep, linear_name_full, city; report-page.json A2 to A2.3), joined as the page draws them;
- before that: the stored match address r.address. The typed route param is a user_input source, so it is not used;
- when empty: no node.
- Pictures: illustrative thumbXmls (RR-0601 to RR-0603).
- Mark: markXmlOf, the drawing the page also uses (ReportPageHost.tsx:143).

**Room budget and fit (F8).** Cover heights are arithmetic from the classes. At 375 wide: head 102 if the title takes three lines in 251 pt, 68 if two, so the cover is about 683 (or 649). The grown stage is max(base, room). Base = width × 440 / 358 (461 at 375, 479 at 390). Insets are top 20/44/47 and bottom 0/34/34.
- 667 pt (375 wide): room 473 → stage 473 → fit (473 − 20) / 683 ≈ 0.66 (0.70 at 649).
- 812 pt (375 wide): room 560 → stage 560 → fit ≈ 0.79 (0.83).
- 844 pt (390 wide): room 589 → stage 589 → fit ≈ 0.83 (0.88).
- Tablet 768 × 1024: base 944 → fit 1. The whole cover shows at full size, centred in the 430 column.
- All of these are UNVERIFIED arithmetic, pinned by BA21 and the property test. Under this budget the ready line and View report stay on screen, and the cover is always whole.

**36.87 s ready line; 39.79 s View report: unchanged.**

**Reduce Motion (F2).** The stage height is cover height + 24. buildFrame gives stillStageH(coverH) with the typed 24, as Small Pages :813 and Mock 10 :8682 do. The cover is drawn whole at fit 1 with all eight cells and values, and the still list sits below it. Both are inside the stillScroll ScrollView, whose max height is the room, so the end area stays in view under it. Before the cover's first layout, the still stage shows its base box for one layout pass.

**At View report.** The page opens on the same cover tree at fit 1 at the column top. The loading frame shows the same tree, scaled to fit, centred in the stage, as the approved mocks do (RULING 1). Kept differences, each with its basis:
- the page's "8 options" heading: task-132 (item (d));
- the page glance's missing pictures: task-485;
- the page word "Not yet estimated": task-132 (RR-1018);
- the stage surround (report-stage #efe9df against the page's #f4f1eb, tailwind.config.js:55, :23): the approved artifacts' look (RR-0757, RR-0533). No card is owed.

There is no clip (F3).

## D. Tests first

**C1 red, current values in brackets.**

buildAnimation.behaviour.test.tsx:
- **BA16 (F7):** all fifteen keys are asserted by identity: `expect(BUILD_STAGE_LAYOUT.x).toBe(REPORT_PAGE_LAYOUT.y)` for each pair. Red today, for example: cover ['absolute inset-0 … pt-[12px]', reportPage.ts:327], cells [gap-y-[6px]], cell [w-[48.5%]], mark [h-[18px]].
- **BA16b:** coverPending equals the className the page draws on a pending glance value. Read from reportProps on the page_not_evaluated view.
- **BA17:** node order is wordmark, head (mark, then the title with ™ nested), address, list, with no heading node. Each item holds thumb, label, title (numberOfLines 2), max, value row.
- **BA18:** "Max build:" sits on its own line. Loading… and Not yet evaluated carry coverPending.
- **BA19 (F4):** the scene box keeps aspectRatio and top 0 while the stage grows. The bottom-left mark's parent is the scene box. sizeRef.h equals the base height after growth.
- **BA20 (F2):** under Reduce Motion the still stage height is the cover's laid-out height + 24, and all eight build-cell with their values and the still list render. The current STILL_FRAME, with stageExtra 0, fails it.
- **BA21 (F11):** onLayout and useWindowDimensions are driven at 375 × 812, 360 × 780 and 768 × 1024, with cover heights 683 and 649. The test reads the cover scale (≤ 1, and 1 at 768), cover height × fit ≤ stage − 20, the flip target inside the stage, thumbScale, and the ready-room check (stage + endH + barH + insets ≤ window).
- **BA22 (F6):** the cover address equals the page's address text for the same view. The match address is used before the page; an empty address draws no node.
- **Plants that must fail:** a clip (fit fixed at 1 on a 560 stage); the old 2-across cell; a written-out coverPending; a heading node; the mark under a grown layer; the route param used as the address.

buildFrame.logic.test.ts:
- F29: the flip target and the thumb scale equal their derivation at 375, 360 and 768.
- F30: grown stage = max(base, room); stillStageH = cover + 24.
- Re-pinned in C1:
- F23: flipOf at :258-260 (the new signature takes the target in points) and stageGrowOf at :262 (returns stageH in place of stageExtra; today `{ share: 1, listH: 0, listOpacity: 0, stageExtra: 186 }`).
- F28 (:330-336): to the capped derivation.
- The typed-number pin at :136, today `[0.5, 0.7, 0.5, 0.35, 0.7]`: flipOf's first 0.5 leaves. The new list is written in C1 from the planned code.

build-animation-content.logic.test.ts:
- BC2 (:45-51) gains build.cover_max.
- BC5 gains build.cover_max === pageText('summary.max'), which is "Max build:" today.

src/tests/property/buildFrame.property.test.ts (F11), for random width 320-1024, window height 600-1400 and cover height 400-900:
- fit is in (0, 1];
- when fit < 1, coverH × fit ≤ stageH − 20;
- grown stage ≥ base;
- the flip target lies inside the stage;
- stillStageH = coverH + 24.

**Pins and readers re-grepped at launch, unaffected unless noted:**
- BA7 keeps exactly five xml sites (:151-153).
- BA2, BA2b and BA14 keep the build-cover, build-cell and build-cover-mark testIDs.
- report-colours.logic.test.ts:100 stays 2.
- surface-conformance.logic.test.ts:901, :950-951.
- report-no-maths over BuildAnimation.tsx.
- reportPage.behaviour.test.tsx:47 and :172 (the slice keys follow STORY_CONTENT_KEYS, ReportBinding.tsx:843).
- reportChecked.behaviour.test.tsx:56 and :512-534.
- reportScreen.mount.behaviour.test.tsx:56.
- buildScene.logic.test.ts:214.
- reportScreens.golden.test.ts:537 and :545.
- STILL_FRAME's F15 fields (buildFrame.logic.test.ts:182-184).

**Red commands (F14):**
- `npm --prefix mobile run test:ci -- --coverage=false __tests__/buildAnimation.behaviour.test.tsx __tests__/buildFrame.logic.test.ts` → docs/reports/red-evidence/MF-133/c1-phone-red.txt
- `npx vitest run src/tests/surfaces/build-animation-content.logic.test.ts src/tests/property/buildFrame.property.test.ts` → c1-root-red.txt

**C2 self-check (F14), each PASS or FAIL against the artifact and RR-1017:**
1. A pending option reads Not yet evaluated in the page's pending look.
2. Loading… shows while the page is out.
3. The Reduce Motion still cover is whole, with eight cells.
4. An empty address draws no node; the page address is used once in.
5. At 360 pt the names hold two lines and nothing overflows.
6. At 768 pt the fit is 1.
7. At 667 pt View report is on screen.
8. No maths in the binding; COMPONENTS and bindings.json are unchanged.
9. No props golden moves.
10. mobile-typecheck and mobile-tests are green.

## E. Commits and generated files

- **C0**, alone with the card: prereg-MF-133-1.json (round 269; rules FE-05, FE-06, FE-07, FE-18, FE-31, each RULED [re-read at launch]) and docs/reports/panels/MF-133.json.
- **C1:** the four test files and the red evidence.
- **C2:**
- BuildAnimation.tsx, reportPage.ts (the BUILD_STAGE_LAYOUT block only), buildAnimation.ts, buildFrame.ts, ReportBinding.tsx, ReportPageHost.tsx, [parcelId].tsx;
- the content json; the slice by emit-mobile-surfaces --write then --check;
- then `npx tsx scripts/surfaces/report-page-capture.ts --check`;
- then `node scripts/violations/generate-surface-registry.mjs --check`, run after task-531 folds, because 531's branch rewrites the 127 registry files.
- **Not moved:** seed-report-v2, report-presentation.json, web_landing.sample.json, every page and props golden.
- **After C2:** station, output review, grounder, close. Never push.

**Round:** no new round. v3 is this round's fold (RULING 4; the task-532 precedent). The orchestrator runs the inc-1 and ms-1 compliance lenses after the re-milestone (RULING 2). The grounder re-grounds as GROUNDER-PLAN-2 at the new Plan hash.

**fps:** task-499's step M (30 frames a second on his iPhone, owed by the operator, Spec 90:110) is measured with this frame when he runs it. It is not a gate. No xml site is added.

## F. Layout

- **375 × 812:** column 343, inner 315, glance item 99, picture 99 × 56, title beside the mark in 251. Stage 560, fit about 0.79. End area and bar in view.
- **375 × 667:** stage 473, fit about 0.66.
- **360 × 780:** inner 300, item about 94. Names take two lines over min-h-32. Fit is about 0.75 (arithmetic).
- **390 × 844:** stage 589, fit about 0.83.
- **Tablet 768 × 1024:** the column is centred at 430, fit 1.
- All pinned by BA21 and the property test. A device look is optional.

## G. Words

- New: build.cover_max "Max build:" (Small Pages :287 and page-text summary.max).
- Kept: Loading… and Not yet evaluated (RR-0578).
- The alert's "Max Build:" is unchanged (BC3).

## H. Not built here

- **The renovation loader:** parked by the dated line on this card (v2 item (c)).
- **The heading:** not drawn. The page's heading goes to task-132 (item (d)).
- **The shadow:** task-525. Its Files line is not written yet, so the shared paths are UNVERIFIED.
- **The page glance pictures:** task-485.
- **The page word "Not yet evaluated":** task-132.
- **The stage surround:** the approved look, no card.

## I. Acceptance (the close rests on tests, RR-1019)

1. All fifteen keys equal the page's by identity, and coverPending equals the page's pending class (BA16, BA16b).
2. Every cover is whole, by the fit, at 667, 812 and 844 and on tablet; View report stays in view (BA21, property test).
3. The Reduce Motion still cover is whole, with all eight cells (BA20).
4. The scene box and the bottom-left mark hold still while the stage grows (BA19).
5. The address equals the page's; the match address is used before; no node when empty (BA22).
6. The flip target and the thumb scale are derived (F29). F23, F28 and :136 are re-pinned in C1.
7. "Max build:" equals page-text (BC5). No new component, binding or golden. No maths in the binding.
8. Red first, then green; station PASS.
9. Optional, not a gate: his look on the phone.

## J. Order, collisions, size

**Order:** launch after task-531 folds, the re-milestone to m-3, the inc-1 and ms-1 lenses, and GROUNDER-PLAN-2. task-97 and task-100 are RUNNING with no shared path; rule R5 is re-checked at fold.

**Overlaps (F10):**
- **task-317 (LATER):** its Files line names ReportPageHost.tsx, [parcelId].tsx, reportPage.ts, ReportBinding.tsx, the content json and the slice. The slice is a generated-file conflict: the second to fold re-runs `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`, after the merge (§7.4, 137:218).
- **task-485 (LATER):** reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx (v2 dated note (d)).
- **task-132 (LATER):** ReportBinding.tsx. Its card :941-949 may also move the content json, the slice and BC5.
- **task-525:** no Files line yet; UNVERIFIED.
- This card folds first. The others re-read after it.

**Size:**
- Measured analogs: task-532 C2 code (mobile/src and the content) is 51,315 characters, and its C1 tests are 29,718. task-499 F is 123,314 across 15 files.
- Estimate: 70,000 to 110,000 characters, so two review parts of at most 80,000 each (§7.1).
- Time: GUESS, one lane day plus one review round.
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
<!-- SECTION:NOTES:END -->
