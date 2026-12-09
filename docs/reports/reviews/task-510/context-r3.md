# Review context for task-510 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 3)

## Task
task-510 McApp card: the loading screen's last frame is the report page's cover, drawn as the page draws it (RR-1017, RR-1018; Small Pages v8, RR-0533)
status: RUNNING · milestone: m-3 · assignee: @lane-mcphone510 · labels: McApp, LANE-PHONE

## Description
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

## Acceptance criteria

## Implementation Plan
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

#### A. Rule quotes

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

#### B. No new component, binding or pattern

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

#### C. Frame by frame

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

#### D. Tests first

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

#### E. Commits and generated files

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

#### F. Layout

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

#### G. Words

- New: build.cover_max "Max build:" (Small Pages :287; page-text summary.max).
- Kept: Loading… and Not yet evaluated (RR-0578).
- The alert's "Max Build:" is unchanged (BC3).

#### H. Not built here

- The renovation loader is parked (the v2 dated line on this card).
- The heading is not drawn. The page's heading goes to task-132 (v3 item (d)).
- The shadow is task-525's. Its Files line is not written yet; UNVERIFIED.
- The page glance pictures are task-485's.
- The page word "Not yet evaluated" is task-132's.
- The stage surround is the approved look; no card.
- **Gap (landed today, not this card's to fix):** on 667 pt phones, and on the tablet base stage, View report at the end of the loading screen sits under the shelf (§F). The orchestrator places it as a line on an existing card (RR-1018, RR-0694); this plan does not choose the card. If it is asked, the grounder's sentence is in the fold-check hand-back. Its recommendation: accept the mocks' rule and fix the reach of View report separately.

#### I. Acceptance (the close rests on tests, RR-1019)

1. All fifteen keys are equal by identity, and coverPending equals the page's pending class (BA16, BA16b).
2. Every cover is whole by the fit. The stage equals max(base, slotH − rootY − 118) from the measured host slot. At 812 and 844, View report is inside the slot (BA21, property test).
3. The Reduce Motion still cover is whole, with all eight cells (BA20).
4. The scene box and the bottom-left mark hold still while the stage grows (BA19).
5. The address equals the page's; the match address is shown before the page; no node when empty (BA22).
6. The flip target and thumb scale are derived (F29); F23, F28 and :136 are re-pinned in C1.
7. "Max build:" equals page-text (BC5). No new component, binding or golden. No maths in the binding.
8. Red first, then green; station PASS.
9. Optional, not a gate: his look on the phone.

#### J. Order, collisions, size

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

## Implementation Notes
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

## References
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
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch — "A yes B yes C 30 Additional Question - server's off is enough." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4032)
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script — "All of these are approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4117)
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
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot (names RR-0519) — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away (names RR-0527) — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon (names RR-0534) — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch (names RR-0771) — "A yes B yes C 30 Additional Question - server's off is enough." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4032)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script (names task-510, RR-0785) — "All of these are approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4117)

## Prior reviews and lane reports
### task-510 (this task)
- docs/reports/reviews/task-510/FINDINGS-PLAN.md
- docs/reports/reviews/task-510/FOLD-CHECK-2.md
- docs/reports/reviews/task-510/FOLD-CHECK.md
- docs/reports/reviews/task-510/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-510/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-510/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-510/GROUNDER-PLAN.md
- docs/reports/reviews/task-510/TRIAGE-PLAN.md
- docs/reports/reviews/task-510/seat-integration-1.md
- docs/reports/reviews/task-510/seat-reality-check-1.md
- docs/reports/reviews/task-510/seat-regression-1.md
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-510)
### task-499 (dependency)
- docs/reports/reviews/task-499/FINDINGS-PLAN.md
- docs/reports/reviews/task-499/FOLD-CHECK.md
- docs/reports/reviews/task-499/GROUNDER-PLAN.md
- docs/reports/reviews/task-499/TRIAGE-PLAN.md
- docs/reports/reviews/task-499/seat-integration-1.md
- docs/reports/reviews/task-499/seat-reality-check-1.md
- docs/reports/reviews/task-499/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)
- docs/reports/lanes/2026-12-04/mcapp499/REPORT.md (lane report naming task-499)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-499)
### task-512 (dependency)
- docs/reports/reviews/task-512/FINDINGS-PLAN.md
- docs/reports/reviews/task-512/FOLD-CHECK.md
- docs/reports/reviews/task-512/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-512/GROUNDER-PLAN.md
- docs/reports/reviews/task-512/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-512/TRIAGE-PLAN.md
- docs/reports/reviews/task-512/seat-integration-1.md
- docs/reports/reviews/task-512/seat-reality-check-1.md
- docs/reports/reviews/task-512/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcapp512/REPORT.md (lane report naming task-512)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-512)

## Dependencies
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: BUILT
  final summary: Landed on wf2/mcapp499: 59a0675ff commit 0; 62a00a4cc D; 571b98b61 F and 88b8b03d4 its fix; 5293c39f2 RR-0784 note; 3b15c696e W (the report screen mounts the loading animation) and a7ea6996d its fix; 259b41cd1 N (spec notes, Spec 136 regenerated); 754b094da L (stage line widths); f0a1fec9b output review round 1 records (code-review lens, 5 parts, 21 findings); 3ba533625 the test-only fix of out-code-review-p2#2; 87ffe1561 STATION.pass of 3ba533625. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: D, F, W and L red/green files in docs/reports/lanes/2026-12-04/mcapp499/. Station PASS on 3ba533625 (every step rc=0; mobile-tests 84 suites, 1397 tests); only records changed after it. Grounder Finch-Rule-O499 (separate): 14 CONFIRMED, 7 REJECTED (the HIGH p3#1 rejected, reason on the card); outcomes pre-check rc=0, 14 ids. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366; check-lane-close.mjs:606-617). DoD 1 plan section 1; 2 and 3 the red/green files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 plan Principles line. OPEN: Step M, the frame rate on the operator's iPhone (RR-0771 C, 30 frames a second), is the operator's own step; fps.out says not run; no figure invented.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
out-code-review-p2#2 MED fixed 3ba5336
- task-512 McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with the MaxBLD brand beneath it, and the splash image, in Daylight (the later half of task-479) · status: BUILT
  final summary: Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 10 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcapp512/grounder-r1/GROUNDER.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcapp512/grounder-r1/TRIAGE.md

Landed: C0 81f062f80 (prereg-MF-103-2), C1 4d1091baf and its follow-up 838400bcb (the two-tone Opening, px margins), C2 67498b27f (the brand image script), C3 38584c056 (icon, adaptive icon, splash image, app.json), C4 7942e5043 (account-linking sheet descriptor), C5 e2aa4912e (non_display_keys), round 1 fix f0c6203e0; each red then green through the real hooks (red/green files in docs/reports/lanes/2026-12-06/mcapp512). STATION PASS on e354584d2 (~/Buildo-scratch/push-station/pass/e354584d2cdeca5a2daf0cc66670e2f4c687a752.pass, every step rc 0). Images rendered by the repo's Chromium (binding note 4); S1 waived by RR-0823, the look is the operator's phone walk-through.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-12-06/mcapp512/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcapp512/TRIAGE.md

MED history: round 1 out-code-review-p3#1 (the lookbehind) fixed in f0c6203e0; round 2 out-code-review-p3#1 (the tail key) lowered to LOW by the grounder and piled; round 2 out-code-review-p4#1 (the house box bottom edge) REJECTED.

Open, not ticked: Spec 98:128 fresh-build proof on a simulator or device (PENDING the operator); milestone m-9 title does not match this card's subject; DoD #6 (the MF-103 queue row) and #9 left to the orchestrator on the board.
