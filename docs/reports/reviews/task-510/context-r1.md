# Review context for task-510 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 1)

## Task
task-510 McApp card: the loading screen's last frame is the report page's cover, drawn as the page draws it (RR-1017, RR-1018; Small Pages v8, RR-0533)
status: LATER · milestone: m-9 · assignee: none · labels: McApp, LANE-PHONE

## Description
What it brings, in plain words: the phone's loading animation for a detached lot ends its fold on the report page's own cover card. It is drawn at the page's size and in the page's place, so View report opens on the same top the loading ended on. Operator, verbatim (RR-1017, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401): "yes they shouldbe the same". RR-1018 (:5409) adds it to this existing card. The design is the approved Small Pages v8 Daylight artifact (RR-0533 :2751; what-we-checked-demo.html:60 "after the fold the cover IS the top of the report"). The cover the animation ends on is the report's own top (RR-0534 :2755). Every page is Daylight (RR-0545).

type: build

What the cover shows, top to bottom, with the page's own classes (REPORT_PAGE_LAYOUT, referenced, not copied):
- MaxBLD, with BLD in the wordmark amber;
- the 54 px house mark beside the 28 px title, The Building Possibilities Report with the TM;
- the address;
- the eight options 3 across, each with its 56 px picture, Option N, the name, "Max build:" and the value. Before the report arrives the value reads Loading…; an option with no number reads Not yet evaluated.

No heading on the loading cover, as Small Pages v8 draws it. The fold's timing, the story, the check list and the bottom-left mark are unchanged (Mock 10, RR-0757; task-499).

Kept different, each with its owner: the page's heading "8 options" (the page card that next edits the summary); the page glance pictures (task-485); the page word Not yet estimated (task-132); the cover shadow (task-525).

The renovation loading animation (RR-0948 and the rulings after it) is not built here. It is parked on this card in a dated note until the operator has looked at renovation mock v5.

Constraints: existing components, bindings and patterns only (fe.31, fe.46); no maths in BuildAnimation.tsx (fe.05); every word from content (fe.18). Acceptance rests on tests; any phone look is optional (RR-1019).

Lane: phone lane (LANE-PHONE), McFrontend queue, MF-133.

Files: backlog/tasks/task-510 - McApp-card-the-loading-animation-for-semi-detached-lots-a-separate-animation-from-the-detached-one-increment-7.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-133-1.json, docs/reports/panels/MF-133.json, docs/reports/red-evidence/MF-133/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/ReportBinding.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts

## Acceptance criteria

## Implementation Plan
PLAN-510-v2 (phone lane). Read-only, planned at board head wf2/board 67e4fea07.

**What v2 changes from v1:**
- The grounder's rulings in ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt are applied. Q1 parks the renovation loader on this card and the plan builds the cover only. Q2 is answered by RR-0948. Q3 drops the heading. Q4 and Q5 are yes.
- The ids are MF-133 and round-269.

**Board move 63c5f29cf to 67e4fea07:**
- Only six backlog cards changed (git diff --stat). No file under mobile/, src/ or scripts/ moved, so every code cite in v1 holds unchanged.
- The task-132 cites (card :941, :944) still read the same. Its new line (RR-1023) touches only the page's "Can you build bigger?" rows, not shared phone paths.
- task-100 (RUNNING, lane mcdb100) names none of this card's paths on its Files line.
- task-510's dated notes are still at card :63 and :65.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps
1: not applicable, no count pin is moved by two commits: BC2's key list (src/tests/surfaces/build-animation-content.logic.test.ts:45-51) moves once in C1, and the literal-count pin at mobile/__tests__/buildFrame.logic.test.ts:129-134 is re-grepped at launch and re-pinned in C1 only if C2 adds a number to buildFrame.ts
2: applies, §E: the phone slice mobile/src/generated/surfaces/mobile_parcel_detail.json is written by `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`
3: applies, §E: commit messages carry Task: task-510 and McFrontend-Task MF-133, rulings are named in words, and FE ids follow scripts/analysis/mcbylaws/cite-parse.mjs:31
4: applies, header and §J: every cite was read at 63c5f29cf, and the move to 67e4fea07 touched backlog cards only; no RUNNING card's Files line (task-97 and task-100 included) names a path this card changes; every cite is re-read at launch
5: not applicable, no page-table key is added, removed or moved: scripts/surfaces/_schema/report-page.json is untouched, so no response fixture, page golden or landing-sample fill moves
6: not applicable, this card creates no new source file under a chk3 component glob; its only new files are the prereg, the panel and the red-evidence files
7: applies, §D "Re-grepped at launch": every test the change turns red and every exact-list or count pin on the touched files is listed there and re-grepped at launch
8: applies, §C: each shown value and flag states its data source and when it holds a value
9: not applicable, no golden member moves or is carried over: the stage is drawn by the host outside the props trees (ReportPageHost.tsx:129-133), and content-key additions moved no golden in task-532 (its card :447)
10: applies, the list of changed paths is written once, in the card's Description (item (b))
11: not applicable, this card writes no loop round or other tool record; C0 writes the prereg and the panel once
12: applies, §F: the 375 px, 360 px and tablet layout
13: applies, §G: Loading… and Not yet evaluated keep their sources (RR-0578; task-499 F14), and the page's Not yet estimated is task-132's to change (RR-1018)
14: applies, §H: task-532 §H's loading-cover item is carried here; its other items are on task-525 (the shadow and the box frames), task-132 (the page-table items) and task-485 (the badge and the glance picture); task-531's open items are not cover items

#### A. Rule quotes

The rulings are in MORNING-DECISIONS.md:
- **RR-1017** (:5401): "yes they shouldbe the same". Ruled: the loading screen's last frame and the page cover are the same.
- **RR-1018** (:5409): what is not in a card is added to an existing card.
- **RR-0533** (:2751): plan from the approved artifact.
- **RR-0534** (:2755): the end cover is the report's own top.
- **RR-0964** (:5086): nothing invented.
- **RR-0545 and RR-0546** (:2818, :2823): Daylight everywhere.
- **RR-0757** (:3938): Mock 10 is approved. Timing, story, list and the bottom-left mark stay.
- **RR-0770** (:4025): the check list is fixed content.
- **RR-0771 B** (:4031): Reduce Motion shows the still cover and the still list.
- **RR-0601 to RR-0603** (:3093-3103): sample content is illustrative. Here that covers only the pictures and the alert roll's sample.
- **RR-0948** (:4984): the semi mock becomes a renovation loader for users who enter the house details.
- **RR-0929** (:4833): task-510 starts.
- **RR-1019** (:5414): a walk is not a close gate.

The artifacts:
- **Small Pages v8 demo:** "after the fold the cover IS the top of the report" (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html:60). The .rc-cover is drawn at :91-114: padding 24/14/16, radius 24, gap 8, glance 3 across with 56 px pictures, "Max build:" (:287), and no visible heading.
- **Mock 10:** its v5 cover shrink (loading-animation-mock-v10.html:295-300) is overtaken by RR-1017.

Principles: P6 same everywhere (fe.07, Spec 136:52), P4 single source (fe.05, :46), P5 honest display (fe.06, :49).

#### B. No new component, binding or pattern

- BuildAnimation.tsx keeps its 12-part COMPONENTS table (:35; fe.31, Spec 136:124) and still draws only View, Text and SvgXml.
- No library or component kind is added (fe.46, :169). The prereg omits FE-46, which is OWED (task-532 commit 0b, card :449).
- In reportPage.ts, BUILD_STAGE_LAYOUT's cover keys become references to the REPORT_PAGE_LAYOUT keys, not copies. The keys are: cover, coverWordmark, coverWordmarkTail, coverHead, coverMark, title, titleTm, address, glanceList, glanceItem, glanceLabel, glanceTitle, glanceMax, glanceValueRow, glanceValue. Being the same holds by construction.
- The literal-count pin on 'shadow-report-card' stays at 2 (src/tests/surfaces/report-colours.logic.test.ts:100), because references add no literal.
- The placement wrapper is REPORT_PAGE_LAYOUT.column (reportPage.ts:58).
- Two keys are new inside BUILD_STAGE_LAYOUT:
- cellThumb: `h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky` (Small Pages .rc-th :95).
- coverPending: the merge of glanceValue with REPORT_PENDING (:11), written out and pinned equal to cn(glanceValue, REPORT_PENDING).
- One new content key: build.cover_max "Max build:".
- **ReportBinding.tsx is still needed for one line.** The stage gets its words only through storyWordsOf, which reads STORY_TEXT_KEYS (ReportBinding.tsx:798-804). No existing key holds "Max build:" (build.max is the alert's "Max Build:", BC3 :54-56). STORY_TEXT_KEYS therefore gains coverMax: 'build.cover_max', and STORY_CONTENT_KEYS and SCREEN_CONTENT_KEYS follow automatically.
- ReportPageHost.tsx is not changed.

#### C. What the operator sees, frame by frame

Times are wall clock from the pick (task-499 card :55-87).

**0 to 35.30 s: unchanged.** Mock 10 and task-499.

**35.30 to 35.90 s: the stage grows over the list window, at the landed timing** (stageGrowOf, buildFrame.ts:258).
- Now the stage node itself takes the grown height, which frameOf returns (buildFrame.ts:283). Today the stage has a fixed aspect plus an empty block below it (BuildAnimation.tsx:153, :225).
- No maths happens in the binding: FE-05, and report-no-maths scans BuildAnimation.tsx.

**From 35.62 s: the fold, same timing.** The white card rises at the page cover's size and place: 16 pt from the sides, 24 pt under the bar, max width 430. Top to bottom it shows:

1. **"MaxBLD"**: 24/28 bold, BLD in text-report-wordmark (reportPage.ts:122-123).
 - Source: content build.wordmark (mobile_parcel_detail.content.json:23).
 - The stage's own bottom-left mark keeps report-amber.
2. **The 54 px house mark and the 28/34 title with ™, wrapping beside it.**
 - The mark is markXmlOf() (buildFrame.ts:189), the page's own drawing (ReportPageHost.tsx:141).
 - The title is build.report_name, which BC5 pins equal to page-text page.title (:66). The ™ is build.tm.
3. **The address**: 17/24 medium, muted.
 - Source: the host's bar address (ReportPageHost.tsx:132).
 - [re-read at launch] The page draws address_number + linear_name_full + ", Toronto" (page_v21 props view, parts A2 to A2.3). If the bar string differs, the lane stops and asks; it builds no join.
4. **No heading.** Small Pages v8 draws none (grounder Q3).
5. **The glance, 3 across: eight items**, each with:
 - the 56 px picture (illustrative thumbXmls, as landed);
 - "Option N" at 13/16 amber ink;
 - the name at 12/16, two lines, min-h-32. Both label and name come from build.option.*, which BC5 pins equal to page-text;
 - "Max build:" at 13/17 soft (build.cover_max, pinned equal to page-text summary.max);
 - the value and unit at 14/18 bold.
 - Value source: the page's summary item.value and item.unit parts (storyRowsOf, ReportBinding.tsx:823). That is the option's stored headline size (fe.39, Spec 136:148). It holds a value once the report read has answered and the option is priced.
 - While the page is not in: "Loading…". For a pending option: "Not yet evaluated". Both are in coverPending (coverCellsOf, buildFrame.ts:100).

**The deal and the flip, same timing.**
- The seven pictures are dealt. The live model shrinks into Option 8's picture, which sits at the right of row 3 (justify-between).
- BUILD_STAGE.cover.live (buildAnimation.ts:260, today x .75 y .8 scale .4) is re-derived from the page classes at PHONE_VIEW 358 (buildScene.ts:350). It is held in points from the stage top (a flipOf change, buildFrame.ts:253), so the growing stage does not move the target.
- thumb {pad, share, inset} (:263) is re-derived for the 16+14 insets, 31.5 % share, no inset, capped by the 56 pt height. [re-read at launch: ISO_VB's aspect]

**36.87 s ready line; 39.79 s View report: unchanged.**

**Reduce Motion:** the same keys and placement. The stage stays at its base height and the still list stays below, as landed (RR-0771 B).

**After View report**, the page opens on the same top. These differences remain, each with its owner:
- The page shows the "8 options" heading and the loading cover does not. Owner: the page card that next edits the summary section. The page keeps it today under fe.41 (Spec 136:154); B5 draws it and Small Pages v8 does not.
- The page glance has no pictures until task-485.
- The page reads "Not yet estimated" until task-132 (RR-1018 note).
- The surround: stage colour #efe9df on the loading screen, page colour #f4f1eb on the page (tailwind.config.js:23, :55).
- The page shows the cover's lower part. The loading frame clips it at the end area (RR-1017 b, grounder Q4).

#### D. Tests first (C1 red; current values in brackets)

**mobile/__tests__/buildAnimation.behaviour.test.tsx**

BA16: each loading-cover node's className equals its page key. Red today:
- card [absolute inset-0 … pt-[12px], reportPage.ts:327, against :121]
- wordmark [13/18 against 24/28]
- tail [text-report-amber against text-report-wordmark]
- mark [h-[18px] w-[18px] against mt-[8px] h-[54px] w-[54px]]
- title [16/20 against 28/34]
- address [13/18 against 17/24 medium]
- list [gap-y-[6px] against gap-y-[12px]]
- item [w-[48.5%] bordered p-6 against w-[31.5%] gap-[2px]]

BA17: the wrapper is REPORT_PAGE_LAYOUT.column. Node order: wordmark, head (mark before title, ™ nested), address, list, with no heading node. Each item is thumb, label, title (numberOfLines 2), max, value row.

BA18: "Max build:" sits on its own line. The pending and loading texts carry coverPending.

BA19: the grown stage height comes from the frame.

Plants that must fail: the 2-across cell, the 16 px title, the amber tail, a shadow key on the cover, the cover outside the column, and a heading node on the cover.

Kept green: BA2 and BA2b eight cells (:92, :108), the BA7 xml regex (:151), BA14 (:217-221).

**mobile/__tests__/buildFrame.logic.test.ts**
- F29: the live target and thumb constants equal their derivation.
- F30: the grown height is the base plus listWin.height (186).
- F23 (:255-265) is re-pinned only if stageGrowOf's return shape changes. Today it is `{ share: 1, listH: 0, listOpacity: 0, stageExtra: 186 }`.
- F28 (:330-336) stays as it is.

**src/tests/surfaces/build-animation-content.logic.test.ts**
- BC2 (:45-51) gains build.cover_max.
- BC5 (:62-66) gains build.cover_max === pageText('summary.max'), which is "Max build:" today.
- BC3 is unchanged.

**Re-grepped at launch**
- report-colours.logic.test.ts:100 (2)
- surface-conformance.logic.test.ts:901, :950-951
- report-no-maths over BuildAnimation.tsx
- reportPage.behaviour.test.tsx:172 (it follows STORY_CONTENT_KEYS)
- reportChecked.behaviour.test.tsx:512-534
- STILL_FRAME (buildFrame.logic.test.ts:182-184)

**Red evidence:** docs/reports/red-evidence/MF-133/c1-phone-red.txt and c1-root-red.txt.

**C2 self-check, each PASS or FAIL:**
1. COMPONENTS, bindings.json and SurfaceRenderer.tsx are unchanged.
2. The props/ diff is empty, and `npx tsx scripts/surfaces/report-page-capture.ts --check` passes.
3. The report-colours pin is still 2.
4. There is no maths in BuildAnimation.tsx.
5. mobile-typecheck and mobile-tests are green (.husky/pre-push-checks.sh:12-13).

#### E. Commits and generated files

- **C0**, alone with the card: prereg-MF-133-1.json (round 269) and docs/reports/panels/MF-133.json. The rules listed are FE-05, FE-06, FE-07, FE-18 and FE-31, each RULED [re-read at launch], with no FE-46.
- **C1 red**: the three test files and the red evidence.
- **C2 green**:
- BuildAnimation.tsx;
- reportPage.ts (the BUILD_STAGE_LAYOUT block only);
- buildAnimation.ts (BUILD_STAGE.cover);
- buildFrame.ts (flipOf and the stage height; no timing change);
- ReportBinding.tsx (one STORY_TEXT_KEYS entry);
- the content json;
- the slice, by emit-mobile-surfaces `--write` then `--check`.
- **The 127 registry**: `--check` is run once.
- **Not run and not moved**: seed-report-v2, report-presentation.json, web_landing.sample.json, and all page and props goldens.
- **After C2**: station, output review in one part, grounder, close. Never push.

#### F. Layout

- **375 pt:**
- The stage is full width (the host Box has no padding, ReportPageHost.tsx:126; stage w-full, reportPage.ts:299). That is about 461 pt at its base and about 647 pt grown.
- The cover is 343 pt wide at x 16, top 24, with an inner width of 315.
- The title wraps beside the mark in about 251 pt. Each glance item is about 99 pt wide, with a 99×56 picture.
- Estimated cover height is about 640 pt without the heading (UNVERIFIED, arithmetic from the classes). The tail of row 3 sits below the grown stage edge. The Option 8 picture stays inside.
- **360 pt:** the same, about 15 pt narrower.
- **Tablet:** centred at a 430 pt max by the column class. The stage is about 944 pt tall at 768 wide, so the whole cover shows.
- **Optional device look, not a gate:** the stage colour around the cover, the first frame before onLayout, the clipped Reduce Motion cover, the picture scale at 56, and the room left for the ready line and View report.

#### G. Words

- New: build.cover_max "Max build:" (Small Pages :287 and page-text summary.max).
- Kept: "Loading…" (build.loading) and "Not yet evaluated" (build.not_evaluated; RR-0578 :2985).
- The alert's "Max Build:" is unchanged.

#### H. Not built here

- **The renovation loader.** It is parked as a dated line (item (c)). It waits on his look at mock v5 (REPORT-v5.md §7, ten items) and on its data: task-191 (renovation sizes, RR-0955) and task-97 (the house-details trigger). It becomes its own card when the mock is approved and sized. The analog, task-499, needed five review parts (card :665), which is over Spec 137 §7.1's bound.
- **The semi animation.** Answered by RR-0948; nothing is built.
- **The heading on the loading cover.** Not drawn (Small Pages v8). The page's heading is the page card's difference.
- **The cover shadow**: task-525. A yes there reaches both covers through the shared key.
- **The page glance pictures**: task-485.
- **The page's "Not yet evaluated"**: task-132.
- **The stage colour under the cover**: Mock 10's look.
- **Reduce Motion stage growth**: not built.

#### I. Acceptance

The close rests on tests (RR-1019).
1. Every loading-cover class equals its page key by reference (BA16, BA17). There is no heading node. The plants fail.
2. The cover is placed in the page column (BA17). The stage grows from frameOf (BA19, F30).
3. The flip target and the thumb constants equal their derivation (F29, F28).
4. "Max build:" equals page-text (BC5). BC2 lists the new key.
5. No new component, binding or golden. The report-colours pin stays 2. No maths in the binding.
6. Red first, then green. mobile-typecheck and mobile-tests pass. Station PASS.
7. Optional: the operator looks on his phone or the simulator. This is not a gate; with no look, the card closes on 1 to 6.

#### J. Queue, collisions, order, size

- **Queue:** MF-133 and round-269 are claimed by the orchestrator by mkdir. The queue row is written by the orchestrator on the board at launch (RR-0690 decision 4).
- **Order:** launch after task-531 folds. task-531 is BUILT at 9ebb86630 and shares no path with this card. task-97 and task-100 are RUNNING with no shared path; rule R5 is re-checked at fold time.
- **Shared files:**
- task-485 (LATER) shares reportPage.ts and ReportBinding.tsx.
- task-132 (LATER) shares ReportBinding.tsx. Its card :941-949 may also move build.option.houseplex_4.title in the content json and slice, which would turn BC5 red.
- task-525 and task-317 (LATER) share reportPage.ts and ReportBinding.tsx.
- This card folds first. Each of them re-reads after the fold, and the second to fold merges by Spec 137 §7.4 (137:218).
- UNVERIFIED: whether the slice is among the fold's regenerated outputs.
- **Size:** the measured analog is task-499 commit L (754b094da), a stage-geometry change: 10 paths, 247 insertions, 41,222 characters. This card is estimated at 35,000 to 60,000 characters, one review part. Time is a guess: half a lane day plus one review round.

## Implementation Notes
Dated note 2026-12-04 (M-246, prior text kept; RR-0785 · task-510 · Backlog; operator, verbatim: "All of these are approved")

Dated note 2026-12-09 (operator, RR-1018; RR-1017, verbatim: "yes they shouldbe the same"; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also makes the loading screen's last frame the same cover as the page opens with, as the approved Small Pages v8 mock draws both (RR-0533); the "Not in scope: the detached animation" line is amended for the cover only. Paths: mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/constants/reportPage.ts (BUILD_STAGE_LAYOUT cover keys), mobile/src/lib/buildFrame.ts only if timing moves, mobile/__tests__/buildAnimation.behaviour.test.tsx, buildFrame.logic.test.ts. Starts after task-532 folds.

Dated note 2026-12-09 (orchestrator; RR-0948, operator, verbatim: "I want to change the mock animation from the semi to renovtion loading screen for any user that inputs the details of the existing house", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4984; RR-0929 :4833; RR-1014 :5386; grounder ruling ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt; prior text kept, M-246):
- The renovation loading animation, this card's subject before RR-1017, is parked here. It is not built by this card. It waits on the operator's look at renovation mock v5 (~/Buildo-scratch/lanes-20261208/mock-animation-reno-v2/loading-animation-reno-mock-v5.html; REPORT-v5.md section 7, ten items).
- Its data waits on task-191 (renovation size per option, RR-0955 :5025) and on task-97 (the entered house details that trigger it).
- When the mock is approved and sized, it becomes its own phone card. Its analog, task-499, took five review parts, which is over Spec 137 section 7.1's two-part bound (RR-0688 item 3; RR-0694).
- The semi-only animation (RR-0579, RR-0527) is answered by RR-0948: users who enter house details get the renovation loader, and others keep today's loading screen. Nothing is built for it.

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
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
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
- RR-0770 animation check list is fixed content — "The checklist on the animation no longer pulls" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4026)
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
m-9 Increment 7: semi-detached (renovation only) [7]

### Description

Increment 7: semi-detached (renovation only)

### Problems
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Cost lines exist for only 5 scenarios" is overtaken: task-79 added the 16 new cost lines (fold c9fbc07ea).

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 7 is semi-detached (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Semi means renovation only in increment 7 (origin:.cursor/MCBYLAWS-QUEUE.md:866) "(semi = renovation only, increment 7)"
- What the customer sees: renovation cards on a semi half (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3425) "Semi-detached: renovation only (uses the renovation cards of increment 6"
- Semi scope ruling (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "for semi"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 7.26: S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t (~/Buildo-scratch/plan-gen/out/finalplan.json:21143) "S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"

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
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- inc-plan/7 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/7/SITTING.md (the increment plan reviewed under the protocol)
- inc-semi BUILD-PLAN.md: ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md (semi build plan)
- optimize-7 DECISIONS-7.md: ~/Buildo-scratch/lanes-20261117/optimize-7/DECISIONS-7.md (increment 7 sitting)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- The increment 7 ON word comes before the single Layer 3 recapture (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:628) "the increment 7 ON word comes BEFORE the single Layer 3 recapture"
- J3 reach-settings migration is required (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:634) "J3 MB-94(d) reach-settings migration is required"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 2 (ONE-SITTING.md): J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:12) "J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w"
- Open question 22 (ONE-SITTING.md): Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:37) "Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Semi renovation: same path as group 6 from the owner footprint and storeys; the one-lot semi time is measured in 7.26 (~/Buildo-scratch/plan-gen/sequence.json (task 7.26)) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0080 2026-11-15: Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- RR-0081 2026-11-15: One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0182 2026-11-18: Increment 1·B builds A.6 (reports-left line, app search page) and C.12 (help link) as their own tasks; the search identifies two-or-more parcels, a mis-typed address, or a possible semi lot; the search portion and the semi question page are done now with the wiring (link) to the report; the semi calculation stays in Increment 7 (7.25). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- RR-0184 2026-11-18: The semi question page is designed like the other small pages (small-pages-v8 Daylight): a mock from the v8 template for operator approval, then built (SRCH.SEMI). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:801) "also need a semi question page similar to a min page"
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
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)
- NIGHT: At most one Layer 2 night per increment; close only when green in the loop (MCINC-5, MCINC-6) (origin:docs/specs/00-architecture/08_agents.md:491)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)

### Documents
- Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md#L21) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#7
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L114-L114 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#7

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away (names RR-0527) — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon (names RR-0534) — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch (names RR-0771) — "A yes B yes C 30 Additional Question - server's off is enough." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4032)
- RR-0770 animation check list is fixed content (names RR-0770) — "The checklist on the animation no longer pulls" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4026)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script (names task-510, RR-0785) — "All of these are approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4117)

## Prior reviews and lane reports
### task-510 (this task)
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
