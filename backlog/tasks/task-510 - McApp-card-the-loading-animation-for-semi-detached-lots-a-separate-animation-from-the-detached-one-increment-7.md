---
id: TASK-510
title: >-
  McApp card: the loading screen's last frame is the report page's cover, drawn
  as the page draws it (RR-1017, RR-1018; Small Pages v8, RR-0533)
status: LATER
assignee: []
created_date: '2026-12-04T18:24:00Z'
updated_date: '2026-12-09T17:06:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-9
dependencies:
  - TASK-499
  - TASK-512
priority: medium
type: build
ordinal: 3005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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

## A. Rule quotes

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

## B. No new component, binding or pattern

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

## C. What the operator sees, frame by frame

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

## D. Tests first (C1 red; current values in brackets)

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

## E. Commits and generated files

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

## F. Layout

- **375 pt:**
- The stage is full width (the host Box has no padding, ReportPageHost.tsx:126; stage w-full, reportPage.ts:299). That is about 461 pt at its base and about 647 pt grown.
- The cover is 343 pt wide at x 16, top 24, with an inner width of 315.
- The title wraps beside the mark in about 251 pt. Each glance item is about 99 pt wide, with a 99×56 picture.
- Estimated cover height is about 640 pt without the heading (UNVERIFIED, arithmetic from the classes). The tail of row 3 sits below the grown stage edge. The Option 8 picture stays inside.
- **360 pt:** the same, about 15 pt narrower.
- **Tablet:** centred at a 430 pt max by the column class. The stage is about 944 pt tall at 768 wide, so the whole cover shows.
- **Optional device look, not a gate:** the stage colour around the cover, the first frame before onLayout, the clipped Reduce Motion cover, the picture scale at 56, and the room left for the ready line and View report.

## G. Words

- New: build.cover_max "Max build:" (Small Pages :287 and page-text summary.max).
- Kept: "Loading…" (build.loading) and "Not yet evaluated" (build.not_evaluated; RR-0578 :2985).
- The alert's "Max Build:" is unchanged.

## H. Not built here

- **The renovation loader.** It is parked as a dated line (item (c)). It waits on his look at mock v5 (REPORT-v5.md §7, ten items) and on its data: task-191 (renovation sizes, RR-0955) and task-97 (the house-details trigger). It becomes its own card when the mock is approved and sized. The analog, task-499, needed five review parts (card :665), which is over Spec 137 §7.1's bound.
- **The semi animation.** Answered by RR-0948; nothing is built.
- **The heading on the loading cover.** Not drawn (Small Pages v8). The page's heading is the page card's difference.
- **The cover shadow**: task-525. A yes there reaches both covers through the shared key.
- **The page glance pictures**: task-485.
- **The page's "Not yet evaluated"**: task-132.
- **The stage colour under the cover**: Mock 10's look.
- **Reduce Motion stage growth**: not built.

## I. Acceptance

The close rests on tests (RR-1019).
1. Every loading-cover class equals its page key by reference (BA16, BA17). There is no heading node. The plants fail.
2. The cover is placed in the page column (BA17). The stage grows from frameOf (BA19, F30).
3. The flip target and the thumb constants equal their derivation (F29, F28).
4. "Max build:" equals page-text (BC5). BC2 lists the new key.
5. No new component, binding or golden. The report-colours pin stays 2. No maths in the binding.
6. Red first, then green. mobile-typecheck and mobile-tests pass. Station PASS.
7. Optional: the operator looks on his phone or the simulator. This is not a gate; with no look, the card closes on 1 to 6.

## J. Queue, collisions, order, size

- **Queue:** MF-133 and round-269 are claimed by the orchestrator by mkdir. The queue row is written by the orchestrator on the board at launch (RR-0690 decision 4).
- **Order:** launch after task-531 folds. task-531 is BUILT at 9ebb86630 and shares no path with this card. task-97 and task-100 are RUNNING with no shared path; rule R5 is re-checked at fold time.
- **Shared files:**
- task-485 (LATER) shares reportPage.ts and ReportBinding.tsx.
- task-132 (LATER) shares ReportBinding.tsx. Its card :941-949 may also move build.option.houseplex_4.title in the content json and slice, which would turn BC5 red.
- task-525 and task-317 (LATER) share reportPage.ts and ReportBinding.tsx.
- This card folds first. Each of them re-reads after the fold, and the second to fold merges by Spec 137 §7.4 (137:218).
- UNVERIFIED: whether the slice is among the fold's regenerated outputs.
- **Size:** the measured analog is task-499 commit L (754b094da), a stage-geometry change: 10 paths, 247 insertions, 41,222 characters. This card is estimated at 35,000 to 60,000 characters, one review part. Time is a guess: half a lane day plus one review round.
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
<!-- SECTION:NOTES:END -->
