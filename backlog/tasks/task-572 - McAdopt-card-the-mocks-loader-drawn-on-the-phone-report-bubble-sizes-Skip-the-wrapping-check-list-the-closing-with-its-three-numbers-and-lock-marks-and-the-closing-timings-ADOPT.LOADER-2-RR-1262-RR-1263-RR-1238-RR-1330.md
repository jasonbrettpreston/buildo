---
id: TASK-572
title: >-
  McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip,
  the wrapping check list, the closing with its three numbers and lock marks,
  and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)
status: LATER
assignee: []
created_date: '2026-12-23T02:28:00Z'
updated_date: '2026-12-23T10:34:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-564
priority: high
type: build
ordinal: 243210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip, the wrapping check list, the closing with its three numbers and lock marks, and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)

This card is ADOPT.LOADER-2, split from task-564 at registration (RR-1238; RR-0693, it replaces a registered part of task-564; Scope-Grounder-N8, 2026-12-22, ~/Buildo-scratch/lanes-20261222/card564/A4-SCOPE-RULING.txt). Dated note 2026-12-22 (RR-1330, operator, verbatim: "if 557 land and 126 - can you also run 564 tonight - so 557,126,564 amd teh databse gap cards - if possible"; RR-1238; RR-0693): split from task-564 at registration.

What it builds, on the one shared engine and in the host's existing stage slot (the grounder's table of what the phone draws today is section 1 of the scope ruling):
1. The loader bubble in its three size classes from the ported size table (SIZE.of; the data is at mobile/src/constants/buildAnimation.ts:335-339 and nothing draws it today), with its number badge, title, size row, the starter state before Option 1 (the pin, the address and the by-laws count) and the working word at the right of the size row (Working words, Trade set A, RR-1175 and RR-1173), changing about every 1.5 seconds with a 150 ms cross-fade.
2. The Skip pill in the top bar, shown from the loader's first frame (the server's after_ms, 0 today), with the existing checked.skip text; it ends the story at once and goes to the closing; a new closed action skip and a backProps parameter carry it.
3. The check list draws 3, 2 or 0 rows by phone height (the mock's listRowsOf and noListBelowH 700); a row is one line, a long row is cut, none wraps (mock :7601, RR-1198).
4. The closing, the mock's scene 1 full layer: the brand line, Your report is ready, the headline, the three numbers from the server's counts with the Locked or Unlocked mark, and the existing View report button; one closing with a locked or unlocked parameter so task-537 reuses it. A zero count draws 0; no counts, no number row. The closing draws only when the page is in. The Mock 10 cover is removed (the report page keeps BUILD_STAGE_LAYOUT.cellThumb and readyMark).
5. The closing timings as rows in BUILD_TIMING (a close group: closeReframe 900, settleBeat 300, fade 250, bubbleOut 360, grow 700) and noListBelowH 700 in BUILD_STAGE.listWin; the ported MOTION rules govern the closing reframe only.
6. The intro and the band of the mock's opening. The caption is not drawn, the mock draws none (v23, RR-1200).
7. Item 3 of task-545 is superseded by this card.

Not on this card: the option lists and the category chips (task-564); the renovation loader and the unlocked closing (task-537, which reuses this card's closing); moving the loader slot onto the report's own picture, the report frame and the back button (task-565 with task-568); the engine (task-563); the closing's sponsor line (RR-1287: a position draws nothing until per-user data names a sponsor); the opening's governed camera and the picture height seam (task-565 with task-568).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 285,000 bytes of review diff, stop-and-report 315,000, stop 345,000 (Scope-Grounder-H5, 2026-12-23, RR-1238, re-priced once at registration before the plan by the method 1.3 R + D + G + F with the task-564 calibration, R 92,800, D 85,000, G 7,000, F 44,000, plus the Achieved and tick deletion; the ceiling is RR-1270 item 1, about 350,000; prior provisional text 200,000, 260,000, 315,000 and the re-ruling figures 265,000, 305,000, 335,000 kept).

Order and dependencies: it depends on task-564 and is planned only after task-564 folds (shared files ReportBinding.tsx, ReportPageHost.tsx, useParcelLookup.ts). task-565 and task-537 wait on this card.

Ruled by Scope-Grounder-H5 on 2026-12-23 under RR-1292, each reversible: the mock's words are added under the mock's keys (standard section 1); the Mock 10 cover is deleted; Skip goes to the closing; Reduce Motion plays no loader (mock :7434); the numbers and the lock mark are drawn in the closing row as the mock does. Scope rulings: ~/Buildo-scratch/lanes-20261223/card572/A4-SCOPE-RULING.txt and A4-H2-RERULING.txt.

Ids claimed in the ledger: MF-159, round-300. FE ids are claimed at plan time. No migration.

Known failure points: see section G of the scope ruling and of its re-ruling. M2: the compare drives the mock at rest with no loader (scripts/analysis/report-compare.mjs:36-37) and pairs option containers; the evidence is frame tests at the mock's times.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-159-1.json, docs/reports/panels/MF-159.json, docs/reports/red-evidence/MF-159/, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, scripts/surfaces/emit-mobile-surfaces.mjs, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/useParcelLookup.test.ts, src/tests/property/buildFrame.property.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: not applicable, the compare drives the mock at rest with no loader (report-compare.mjs:37) and pairs option containers, so it cannot see a loader or a closing; the evidence is frame tests at the mock's times.
- [ ] #3 M3: the schema check is green at the first step and at close; RS-13 strict as the standard states for any option accepted.
- [ ] #4 M4: every field the loader and the closing show traces to the signed field table or a page-text key.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the removed cover named and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the loader is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 Item 3 of task-545 is superseded by this card; its acceptance lines 5 to 11 are answered not applicable at its close, citing this card.
- [ ] #9 The loader bubble draws in its three size classes from SIZE.of, with the starter state and the working word, proven at each class (phone heights under 770, 770 to 899, 900 and over) and at a width under 375.
- [ ] #10 The Skip pill sits in the top bar and shows from the loader's first frame by the server's after_ms; it ends the story at once and goes to the closing, and the closing's View report button opens the report; with the page not in, the stage holds its last frame with the holding end area until it arrives; under Reduce Motion no loader plays, so no Skip and no closing (mock :7434).
- [ ] #11 The check list draws 3, 2 or 0 rows by phone height as the mock does (listRowsOf, noListBelowH 700); a row is one line and a long row is cut; none wraps (mock :7601, RR-1198).
- [ ] #12 The closing draws the brand line, Your report is ready, the headline, the three numbers from counts with the Locked or Unlocked mark and the View report button, in one closing with a kind parameter; a zero count draws 0 and a missing counts list draws no number row; the closing waits for the page; the Mock 10 cover is gone.
- [ ] #13 The closing timings are rows of BUILD_TIMING (a close group) and BUILD_STAGE.listWin, equal to the mock's values (:3322, :3343, :3344, :3372, :3441); buildFrame.ts types none of them; no second timing table exists; a test proves the last piece lands settleBeat before the closing.
- [ ] #14 The checklist stages A to F are in the plan (RR-1242).
- [ ] #15 The intro and the band of the opening are drawn as the mock draws them (introFrame, bandFrame); no caption is drawn.
- [ ] #16 The twenty-five mock-only words (the ten of the ruling's Q4, the fourteen Trade words and build.bubble.start.unit) are added under the mock's keys to the F02 content file; the content-key pins are re-pinned with prior-pin comments.
- [ ] #17 The emit step checks each loader row is an object with a string key and option and the pinned length, with a test that plants a bad row (RR-1018 note of 2026-12-23).
- [ ] #18 The working word follows the mock's Trade plan (wordsOpen): changes 1.0 to 2.0 seconds apart, never the same word twice running, a 150 ms cross-fade, holds the last word until the closing, drawn at the right of the size row, and at text scale above 1 on its own line, right-aligned, cut at 200 percent.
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
PLAN-572-v1 (task-572, ADOPT.LOADER-2, lane mcloader572). Read at wf2/board head 144e879b3. Nothing was written or run apart from read-only commands. The plan-readers check and its reader block are in section 9.

0. BASIS

0.1 Rules, quoted first
Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
Ruling: RR-1163 "With skip button"
Ruling: RR-1166 "Ensure there is a skip option"
Ruling: RR-1175 "Working Words - Trade"
Ruling: RR-1198 "We don't want more lines"
- RR-1221: nothing is cut or deferred. Every acceptance line is built here or named in CONFLICTS with its owner.
- RR-1337: the orchestrator's logged decisions are the scope rulings as written (A4-SCOPE-RULING, A4-H2-RERULING). Each is kept with its undo (NOTES).
- Also cited by the scope ruling: RR-1292, 1238, 0544, 1018, 0693, 1200, 1191, 1185, 0771 B, 1287, 1254, 1173.
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var V21_RF = false;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "noListBelowH: 700"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "closeReframe: 900"
- Mock sha256 156fcf35...d076, 10,371 lines.
- Every quote above was copied with `node scripts/analysis/rule-lists.mjs quote`.
- The mock path must be given as ~/..., because the absolute path is refused by the tool.

0.2 Prereg rules (C0)
- rules[] = FE-02, FE-05, FE-06, FE-15, FE-18, FE-31, FE-35, FE-54, FE-74, FE-75.
- Each was read RULED at 144e879b3 by the repo's isRuled: parseRegisterRows over Spec 135 (cite-parse.mjs:98, :116), all ten true.
- FE-54 reads RULED by isRuled even though the ruling flags its mixed cell. Kept in the list, and the lane re-reads it at C0's parent.
- FE-44, FE-45, FE-47 and FE-48 read OWED. They are named in words in the prereg comment and are never in rules[].
- An empty list is refused with FAIL:C:no-rules (cite-arms.mjs:157), so the list is never empty.
Ids claimed: MF-159
- Format copied from prereg-MF-152-1.json. CoA totals are copied by script from the newest prereg at C0's parent, not typed. Pre-registered by-law moves: none.

Database: adds no table, the card moves phone drawing code, one content file and its generated slice; nothing is stored or read from a new place.

0.4 M2 is ruled not applicable. There is no comparison step.

1. WHAT THE CODE DOES TODAY (file:line at 144e879b3)

| Area | Today |
|---|---|
| Stage draw | BuildAnimation.tsx draws only through COMPONENTS :53, which already has Button and Icon. alertNode :96-112. listRowOf :115-125, numberOfLines 1 :122. Frame loop :163-186 stops at storyOver. Label bubble :225-235, one size, no class. Cover tree :237-279. Reduce Motion still scroll and still list :284-290. List window :292-296 at f.grow.listH. |
| Frame maths | buildFrame.ts: marks() :54-58 (T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790). STORY_END_MS/elapsedAt/storyOver :114-118. planOf :200-216. listAt :222-246 (6 rows of 28). Cover helpers coverCellsOf :175, thumbXmls :256, coverOf :299, flipOf :331, roomOf :337, stageGrowOf :340, coverWOf/coverMeasureOf/listSizeOf :345-357, stillStageHOf :359, coverPlaceOf :366. markXmlOf :262, readyParts :383, wordmarkParts :387. stillFrameOf :395, STILL_FRAME :403. frameOf :409-462 (label only when k > 0 :440; cover :459; grow :460). MOTION :569 and SIZE :571-577 are exported and unused by any phone file. |
| Tables | constants/buildAnimation.ts: BUILD_TIMING :23-44 (list end 35000, beat 300). BUILD_LIST :119-122 (regulations 4356). BUILD_STAGE :127-184 (label :129; listWin :152-155 rows 6, rowH 28, height 186, clip 168; cover block :162-183). ENGINE_RAW :199-320. ENGINE_SIZES :335-340 (Shorter, Standard and Large bubble 1/2/3, head 19.5/21/23, closeNum 31/34/38, narrow 0.92). |
| Layout | reportPage.ts BUILD_STAGE_LAYOUT :440-506: label keys :446-450, alert :451-459, cover keys :472-488, cellThumb :489, listWin/listClip :492-493 (h-[168px]), readyMark :505. shadow-report-card appears 7 times as a literal (:129, :176, :209, :212, :322, :333, :461). |
| Host | ReportPageHost.tsx: header :18 says no Skip. Actions :186-224, submit :197. top = backProps :239. Loading branch :240-259: staged :242, stage props :248-251, end-area Renderer :256. |
| Binding | ReportBinding.tsx: CheckedView :83-86 has skip {text, after_ms}, unused. Comment "No Skip (RR-0176)" :1043. checkedProps :1079-1128, ready end area holds Button report-open. backProps :1146-1166. loaderOf :1178-1181 checks only Array.isArray. STORY_* keys :1183-1192, STORY_CONTENT_KEYS :1188. storyWordsOf :1197. reportScreenState :1302-1312. |
| Renderer | SurfaceRenderer.tsx: ICONS :42 (Lock, MapPin). SurfaceActions :45-74 and ReportActions :76-104. Closed action switch :158-229, with the optional heart case :197-198 as the pattern. |
| Hook | useParcelLookup.ts useReportScreen :184-260 (linesDone :216, storyDone :218, stage :257). storyDoneOf :286-288 reads marks().STORY_MS. The task-126 lines :164, :194 and :298 are not touched. |
| Route | [parcelId].tsx: reportScreenState :55-59 (storyDone ?? true). Host props :80-85, story :84. |
| Emit | emit-mobile-surfaces.mjs :126-131: the report slice loader is checked only with Array.isArray. |

2. THE CHANGE, FILE BY FILE (each names what it reuses, RR-1329)

2.1 constants/buildAnimation.ts
- New BUILD_TIMING groups:
  - word {fade 150, each 1500, min 1000, max 2000};
  - close {bubbleOut 360, grow 700, reframe 900, skipOut 220, listOut 300, fade 250, settleBeat 300};
  - intro {step 140, in 380, out 2900, outDur 480, end 3400};
  - band {fade 300}.
- New BUILD_STAGE entries:
  - word.pick [3,3,2,2,1,1,0,0];
  - listWin.noListBelowH 700, listWin.shortAt 770, listWin.bigText 1.45, listWin.pad 18;
  - intro {lh1 1.25, lh2 1.3, share 0.62};
  - band {w 4}.
- The cover block :162-183 is deleted except the members markXmlOf, wordmarkParts and readyParts read.
- Reuses the existing tables. ENGINE_RAW and ENGINE_SIZES are untouched.
- Every timing lives here because F10 refuses typed numbers of 100 or more.
- Checked by grep: none of the new values is typed outside the motion region of buildFrame.ts or the port region of buildScene.ts. 0.45 is typed at buildFrame.ts:43 and :326, so the locked dim is a class (opacity-45), not a table number. That keeps the F10 pin [0.5,0.7,0.3,0.35,0.7,0.3] unmoved.

2.2 F02 content file plus slice (generated)
- 25 keys with the mock LABELS text:
  - the 14 Trade keys of the re-ruling (5 pre, 8 step, 1 last);
  - build.now_s_yours_explore (U+2019), build.close.locked, build.close.unlocked, shell.skip_loading_animation, build.lot, build.laws, build.complete, build.watch_lot_become_options, build.then_tap_explore, build.bar.options ("Options · {pct}% complete"), build.bubble.start.unit.
- Reuses the content file and emit path. There is no list in code.

2.3 emit-mobile-surfaces.mjs
- At :128 the shape check grows to: each loader row is an object, key and option are non-empty strings, and there are exactly 8 rows.
- A failure throws with the row index, in the existing throw form.
- Reuses the existing throw. RR-1018 emit shape.

2.4 ReportBinding.tsx
- loaderOf :1178 gets the same shape test and returns [] on a bad row. The stage then draws no list.
- STORY_TEXT_KEYS gains the 11 non-Trade build keys. A new STORY_TRADE_KEYS (pre, step, last) is appended to STORY_CONTENT_KEYS (57 to 82), and storyWordsOf returns words.trade. Reuses storyWordsOf and the lookup.
- backProps(title, track, options, skip = false): when skip is true it adds one Button, testID report-skip, className L.skip, text {derived checked.skip.text}, accessibilityLabel {content shell.skip_loading_animation}, onPress {action skip}.
- The default false gives byte-identical trees, proven in T30.
- Reuses Button from COMPONENTS and the bar row.
- The comment at :1043 is updated: RR-0176 is superseded on the story stage by RR-1163 and RR-1166.

2.5 SurfaceRenderer.tsx
- ReportActions gains an optional skip?: () => void.
- The switch :158-229 gets case 'skip', guarded with `in` like heart :197-198.
- Named reason: a closed action switch cannot press anything unnamed, and no existing action means "end the story here". select_slide and submit carry other meanings.

2.6 useParcelLookup.ts
- useReportScreen gains `skipped` state and skip().
- skipped makes storyDone and linesDone true.
- storyDoneOf :287 reads CLOSE_AT instead of marks().STORY_MS.
- Return :253-259 adds skipped and skip.
- Reuses the hook's clock. The task-126 lines stay.

2.7 [parcelId].tsx
- Passes r.skip, r.skipped and onOpen into the host story object at :84. reportScreenState is unchanged.

2.8 ReportPageHost.tsx
- The skip action calls story.skip.
- top = backProps(..., showSkip). showSkip is staged && !reduceMotion && !skipped && elapsed ≥ checked.skip.after_ms && the closing is not over.
- The stage gets onOpen and counts (story.page.counts) and screen.
- While the closing shows (staged && screen === 'ready' && !reduceMotion) the end-area Renderer :256 is not drawn, so there is exactly one View report.
- The header comment :18 is updated.
- Reuses the actions map and the existing submit handler.

2.9 buildFrame.ts (pure; report-no-maths holds)
- CLOSE_AT = HOLD_AT + HOLD_MS (35,300).
- STORY_END_MS and storyOver use CLOSE_AT, and elapsedAt clamps to it. marks() keeps its shape and its 39,790.
- wordsOf(plan, trade) ports mock wordsOpen :7724-7745 exactly. It returns [{t, w}].
- wordAt(t, plan) returns {cur, prev, q} with q = prog over word.fade.
- wordSizeOf(len, room, base, scale): at scale ≤ 1 it takes 0.5 steps down to 10 (re-ruling rule, arithmetic). At scale > 1 it returns base, and the row cuts with an ellipsis (V21_RF false).
- sizeOf(h, w) is SIZE.of. bubbleClass maps bubble 1/2/3 to the layout key.
- listRowsOf(h, scale) ports mock :7594: 0 when h < 700, 2 when scale ≥ 1.45 and h < 770, else 3. listHOf = rows*rowH + pad.
- starterOf(t) returns the pin, the address and the count rolling to BUILD_LIST regulations 4356, eased like rulesCountHTML :8044, shown after u ≥ PRE_END-400 while the label is null.
- introOf(t) gives opacities and translateX per kid (mock :8126-8146).
- bandOf(t, tClose) gives three segments, pct, and Complete at the closing (mock :8147-8164).
- closeFrameOf(tc, h, w, H0) gives:
  - bubble 1 - eOut(tc/360);
  - skip 1 - prog(tc/220);
  - list 1 - prog(tc/300);
  - reframe x = MOTION.at over the governed 900;
  - grow y over govT = max(700, 1000*MOTION.needT(px, MOTION.lims(w).P));
  - band fading with the grow;
  - done when tc ≥ max(reframe, grow).
- Deleted with the cover: coverCellsOf, thumbXmls, coverOf, flipOf, coverWOf, coverMeasureOf, coverPlaceOf, stillStageHOf, the cover part of stillFrameOf and frameOf, and roomOf/stageGrowOf where no closing reads them.
- KEPT: markXmlOf, wordmarkParts, readyParts, elapsedAt, storyOver, and alertOf's rolling digits (RR-0668, R2).
- C3b: alertOf's achieved kind (forms number, late and none, the tick and the word fade, buildFrame.ts:133-167) is deleted. After the landing the size row holds the landed digits and unit; for a pending option or an unreadable figure it holds build.not_evaluated.
- Reuses planOf/listAt/titleAt/prog/eOut/groupDigits/MOTION/SIZE.
- Named reasons for anything new:
  - closeFrameOf is new because no closing exists; mock closing() :8409-8424.
  - wordsOf is new because no word schedule exists.

2.10 BuildAnimation.tsx
- Label bubble: classes come from bubbleClass(SIZE.of(window h, w)) through useWindowDimensions (L.label1/2/3 and their text twins).
- Starter state: Icon MapPin, the address T (no node when empty), and count plus unit T, in the label nodes.
- Size row (mock Loader bubble 2: markup :8008 holds r1 the badge and title, r2 only the size span and the word; Loader bubble 1 at :8009 has a max build size label, bubble 2 has none; formFrame :8055-8070; fmtSz :8049; the word comment :7708-7712 says no spinner, tick or Achieved):
  - line 1: the option number badge and the title;
  - line 2: the size digits (bold), the unit, then the working word at the right;
  - C3b: no Max Build label, no tick, no Achieved. alertNode (:96-112) is trimmed to the digits and unit; the tick and Achieved nodes are deleted. The keys build.max and build.achieved, their slice entries and their content pins stay (not drawn; size and Achieved ruling).
  - In the no-number form the digits roll to the sample and then read build.not_evaluated (standard rule 6).
- Word row: two stacked T nodes (cur at q, prev at 1-q), a sibling at the right of line 2. numberOfLines 1 with an ellipsis at scale > 1; fontSize from wordSizeOf at scale <= 1.
- Intro and band nodes: View and T from COMPONENTS.
- List window height comes from listHOf. Rows 0 means no window node.
- The cover tree :237-279 is deleted.
- Closing node: the brand line (wordmarkParts + markXmlOf SvgXml + build.report_name), checked.summary, build.now_s_yours_explore, the number row (three counts in CAT_ORDER, each the number through groupDigits and its counts word; the locked one dimmed in L.closeNumOff with a chip of Icon Lock + build.close.locked, spoken as number, word, Locked: house.form_h, mock lockedLi :8392-8393; no Unlocked chip, which is the renovation closing's, task-537), and Button testID report-open (text checked.open.text, onPress onOpen).
- Frame loop :163-186 runs until storyOver, then while closeFrameOf is not done.
- On skip it draws frameOf(CLOSE_AT) with a 250 ms fade, even if no frame was drawn yet.
- Named reasons for anything new:
  - The closing node is new because no closing exists. It is built only from COMPONENTS (View, T, Button, Icon, SvgXml), with no new component.
  - The word row is new because no word exists. It is two T nodes.

2.11 reportPage.ts
- Cover keys :472-488 are deleted. cellThumb :489 and readyMark :505 are kept.
- New keys: label1/2/3 and their text twins, word1/2/3 (12.5/18, 13/18, 13.5/19), starterRow, introBox, introLine1/2, bandRow, bandSeg, bandLabel, skip (pill min-w 64, h 44, inner 32, px 14, rounded-full), closeLayer (box class by reference to REPORT_PAGE_LAYOUT.box, so shadow-report-card stays at 7), closeHead, closeNum, closeNumOff (opacity-45), closeLock (bg #efe9df hex twin by reference), closeBrand.
- listClip becomes height by style from listHOf.
- Reuses existing classes by reference wherever one exists.

2.12 Layout (trap 12)
- Width under 375: SIZE narrow 0.92 on text sizes, proven by T6.
- Bubble width is min(292/304/316, 100%-48).
- Tablet: the bubble keeps its max width and the closing layer keeps the page max width (box class).
- Large text never adds lines (RR-1198): the word cuts, and the list goes to 2 rows on short phones.

2.13 Story-end readers at 144e879b3 (grep of STORY_MS, STORY_END_MS, storyOver, elapsedAt)
| Reader | Moves? | Commit |
|---|---|---|
| buildFrame.ts:54-59 marks() | no; keeps 39,790 | n/a |
| buildFrame.ts:114 STORY_END_MS | yes, becomes CLOSE_AT | C5 |
| buildFrame.ts:116 elapsedAt clamp | yes, to CLOSE_AT | C5 |
| buildFrame.ts:118 storyOver | yes, at CLOSE_AT | C5 |
| buildFrame.ts:396 stillFrameOf sceneAt(STORY_MS) | yes, the resting frame at HOLD_AT with no cover | C4 |
| buildFrame.ts:405 comment | yes | C5 |
| BuildAnimation.tsx:11 comment, :143, :169, :173 | yes; the loop runs on through closeFrameOf until done | C5 |
| useParcelLookup.ts:179, :285 comments, :287 | yes, CLOSE_AT | C5 |
| buildScene.ts:251 engine marks | no; engine (web landing, engineParity) | n/a |
| buildScene.logic :71, :74 | no | n/a |
| useParcelLookup.test :362-380 | S re-pinned to CLOSE_AT (prior-pin comment); :380 marks().STORY_MS 39790 stays true | C5 |
| buildFrame.logic :7, :43, :76-81 F1 | yes, CLOSE_AT | C5 |
| buildFrame.logic :226-227 F15 | :226 stays true; CLOSE_AT < SEMI_CONTINUE_WAIT_MS added; STILL_FRAME cover lines removed | C4/C5 |
| buildFrame.logic :391 F27 | re-pointed to CLOSE_AT-100 | C4 |
| buildFrame.logic :475 F30 | deleted (cover) | C4 |
| buildAnimation.behaviour :54, :182-189 BA8 | yes; no frame after the closing ends; closing instead of the cover | C5 |
| buildAnimation.behaviour :205 BA10 | yes; the stage draws exactly one press, the closing's View report | C5 |
| buildAnimation.behaviour :376 BA19, :415-417 BA21, :439 BA22 | deleted or rewritten with the cover | C4 |
| buildAnimation.behaviour :471 bylawIn | no | n/a |
| buildAnimation.behaviour :557-559 BA28 | deleted (the last-screen cover) | C4 |
| reportChecked :413, :438, :464, :470, :474, :622, :632 | yes, CLOSE_AT (prior-pin comments) | C5 |
| buildFrame.property :29, :51, :58-61 | no code change; it reads STORY_END_MS by name, title words only | C5 |
| web-landing.ui, engineParity | no; they read the engine's marks only | n/a |
What the user sees, 35,300 to 39,790 ms:
- Today: the hold ends at 35,300; the neighbours fade, the model flips into the cover, the cover's eight option cells settle by about 36,870 and hold; at 39,790 storyDone turns true and the end-area View report appears under the stage (page in).
- After: at 35,300 the closing starts. Skip fades (220 ms), the bubble fades (360 ms), the house reframes over 900 ms (governed), the layer grows over govT, and the box shows the brand line, the headline, the three counts and View report, pressable from the closing start, about 4.5 s earlier than today. With the page not in, the end frame holds with no button until the page arrives.

3. KNOWN TRAPS
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, each count moves in one commit only (BC2 and T2 in C1; F24, BA11 and BA27 in C3; F15 and useParcelLookup :378-380 in C5), each with a prior-pin comment
2: applies, mobile/src/generated/surfaces/mobile_parcel_detail.json is on the Files line with its writer and check (section 8)
3: applies, commit messages carry the task id and plain words, with no M-n or FE token (section 6)
4: applies, every cite here was re-read at 144e879b3; the lane re-reads after each board merge
5: not applicable, report-page.json and its loader rows are not edited; the emit shape check only reads them so no page golden moves
6: not applicable, no new component file is added; every node is drawn inside BuildAnimation.tsx from COMPONENTS
7: applies, red tests and count pins were found by grep and are listed in section 7
8: applies, skipped comes from useReportScreen, the counts from story.page.counts, reduceMotion from the hook, the size class from useWindowDimensions
9: applies, the golden copies under mobile/__tests__/fixtures/surfaces are written by emit-mobile-surfaces.mjs and do not move
10: applies, the Files line is written once in the Description, before C0
11: applies, the review-fix record is written once, last, in the one fix commit
12: applies, the width under 375 and the tablet width are covered in 2.12 and T6
13: applies, every new word is the mock LABELS text named by key in 2.2; there is no placeholder copy
14: applies, FE-44, FE-45, FE-47 and FE-48 (OWED) are carried in words; the task-126 lines of the hook are kept
15: applies, the McAdopt standard is answered whole in sections 10 and 11

4. FAILURE PATHS
null: applies, counts null, or a page with no counts, gives a closing with no number row; an empty texts.address gives no starter address node
link expired: not applicable, the loader reads no signed link or expiring address; the page read is the existing hook's own request
request fails: applies, reportScreenState gives error and the host error branch is drawn; Skip and the closing are never drawn
row absent: applies, a bad loader row throws in emit and loaderOf returns [] in the binding, so the stage draws no list (T20 and T21)
user not entitled: not applicable, the stage runs only on the entitled report route behind MaxbldAppGate, which this card does not touch
Reduce Motion: applies, no loader, no Skip, no closing, no intro and no band; the still list and the end-area View report stay (T27)
read error: applies, a throw inside frameOf or closeFrameOf calls onFailed once and shows the existing error state (BA1b form, T28)

5. TESTS (red before means against the head; green after means after its commit)
| T | File | Name | Asserts | Red before / planted change that turns it red |
|---|---|---|---|---|
| T1 | buildFrame.logic | closing frame at 0 ms | closeFrameOf(0): bubble 1, skip 1, list 1, band label Complete, reframe x 0 | Red: no closeFrameOf. Plant: bubbleOut read as 0 |
| T2 | buildFrame.logic | closing frame at 900 ms | bubble 0, skip 0, list 0, reframe done (governed f ≥ 1, so done at ≥ 900, exactly 900 ungoverned) | Red: no export. Plant: reframe read from grow |
| T3 | buildFrame.logic | closing frame at 1200 ms | grow y between H0 and the top at govT share, band fading, done false while govT > 1200 | Red: no export. Plant: grow ungoverned (700) |
| T4 | buildFrame.logic | word plan | wordsOf on the real plan: gaps in [1000, 2000] except the held last; no word equals the previous; starts S.pre then S.step[0]; last S.last holds past the last tick | Red: no wordsOf. Plant: remove the no-repeat swap |
| T5 | buildFrame.logic | word cross-fade | wordAt at word start q 0, +75 q 0.5, +150 q 1; prev is the previous word | Plant: fade read as each |
| T6 | buildAnimation.behaviour | bubble sizes | heights 700, 800, 950 give classes label1, label2, label3 and word fonts 12.5/13/13.5; width 360 gives head and closeNum ×0.92 | Red: one class. Plant: cls threshold 900 changed to 901 |
| T7 | buildAnimation.behaviour | starter state | before Option 1: MapPin, address, count rolling to 4,356 by-laws; no address node when empty | Red: label null. Plant: drop the address guard |
| T8 | buildFrame.logic | list rows | listRowsOf(650,1)=0, (760,1.5)=2, (760,1)=3, (900,1.5)=3; listHOf = rows*28+18 | Red: no export. Plant: 1.45 changed to 1.5 |
| T9 | buildAnimation.behaviour | list window 3/2/0 | window node height 102/74, and no window node at h 650 | Red: 186. Plant: rows fixed at 3 |
| T10 | reportPage.behaviour | Skip before the first frame | press report-skip before any frame: frameOf(CLOSE_AT) is drawn, storyDone true, no throw | Red: no report-skip. Plant: skip guarded on a drawn frame |
| T11 | reportPage.behaviour | Skip mid-story | at 12 s Skip goes to the closing (page in); the Skip pill fades out over 220 | Plant: skip not setting linesDone |
| T12 | reportPage.behaviour | Skip with the page not in | the end frame holds, no closing, no View report; the closing starts when the page arrives | Plant: closing without the screen === ready guard |
| T13 | reportPage.behaviour | Skip after after_ms only | no report-skip before checked.skip.after_ms; present after | Plant: after_ms ignored |
| T14 | reportPage.behaviour | exactly one View report | in the closing, getAllByTestId('report-open') has length 1 and its press calls onOpen once | Red: 0 in the stage. Plant: end-area Renderer kept |
| T15 | buildAnimation.behaviour | counts zero and missing | counts [0,3,2] draws 0; counts null or missing draws no number row, with the headline and button still drawn | Plant: hide zero counts |
| T16 | buildAnimation.behaviour | lock marks | the locked count is in closeNumOff with Icon Lock and Locked, spoken with house.form_h; the other two counts show number and word with no chip | Plant: lock read from index |
| T17 | buildAnimation.behaviour | intro and band | intro kids fade in at i*140; hidden at 3400; band segments The lot / The by-laws / Options · pct% complete; Complete at the closing | Red: none. Plant: intro end read as out |
| T18 | buildAnimation.behaviour | word row place | two word T nodes in the alert line, numberOfLines 1; at fontScale 2 no second line | Plant: numberOfLines removed |
| T19 | build-animation-content | BC2 re-pin | the want list gains the 24 build keys (prior-pin comment) | Red: keys absent |
| T20 | build-animation-content | emit shape planted bad row | buildOutputs over a planted loader row {key: 7} or 7 rows throws with the index | Red: Array.isArray only. Plant: remove the check |
| T21 | reportPage.behaviour | loaderOf bad row | a planted bad row gives [] and no list | Plant: drop the shape test |
| T22 | reportPage.behaviour | T2 and slice re-pins | STORY_CONTENT_KEYS = the PRIOR 57 + 25 (82), prior-pin comment; the :212-215 slice pin re-derived | Red: 57 |
| T23 | buildScene.logic | marks kept, group pin | :71 still 39790; :157-164 number set gains word.pick (prior-pin comment) | Plant: change marks() |
| T24 | useParcelLookup.test | storyDone at CLOSE_AT | storyDone flips at 35,300 (prior pin STORY_MS 39790 kept in the comment); skipped makes it true at once | Red: 39790 |
| T25 | reportChecked.behaviour | ticks re-pinned | :413-474 and :622-632 use CLOSE_AT (prior-pin comments); the cover tests :483-500 deleted; C2 kept (no story, no Skip) | Plant: storyDoneOf back to STORY_MS |
| T26 | buildAnimation.behaviour | cover deleted, kept parts | no cover testIDs; cellThumb and readyMark still in BUILD_STAGE_LAYOUT; markXmlOf and wordmarkParts still exported and drawn by the closing brand line | Plant: delete wordmarkParts |
| T27 | buildAnimation.behaviour | Reduce Motion | no frame requested, no report-skip, no closing, no intro or band; the still list of 19 rows; end-area View report present | Plant: closing drawn under reduceMotion |
| T28 | buildAnimation.behaviour | throw in the closing | closeFrameOf throwing calls onFailed once | Plant: no try |
| T29 | surfaceRenderer.smoke | skip action | {action skip} calls actions.skip; with no skip in actions nothing throws | Red: unknown action |
| T30 | reportScreens.golden | backProps default off | backProps(a,b,c) toStrictEqual backProps(a,b,c,false) for every golden call; `git diff --exit-code src/tests/fixtures/report-page/` empty after the emit run | Plant: default true |
| T31 | report-colours | count 7 kept | the :117 pin of 7 stays; the closing class is by reference | Plant: the literal copied into closeLayer |
| T32 | buildFrame.property | cover lines removed; CLOSE_AT | :29-32 and :84-89 deleted; elapsedAt ≤ CLOSE_AT for all inputs; closeFrameOf opacities in [0,1] | Plant: clamp removed |
| T33 | buildFrame.logic | F15, F16, F23, F24, F29-F31 re-pin | F15 asserts CLOSE_AT and no cover; F24 becomes 3 rows; F23 and F29-F31 cover parts deleted (prior-pin comments) | Red at C3/C5 |
| T34 | buildFrame.logic | F10 kept | typedIn pin unchanged after the new tables | Plant: type 0.45 in buildFrame |
| T35 | buildFrame.logic | settleBeat fits | turnStart(8)+landAt(8)+close.settleBeat ≤ CLOSE_AT | If red: stop and report (lSettleFix not ported) |
| T36 | buildAnimation.behaviour (C3b) | size row as the mock | after a landing the bubble shows digits, unit and word only: no Max Build text, no tick node, no Achieved; a pending option reads Not yet evaluated after the landing; build.achieved and build.max stay in the slice and STORY_TEXT_KEYS, not drawn | Red: Achieved drawn today (BA4, BA6). Plant: restore the Achieved node |
| T37 | buildAnimation.behaviour | closing has no Unlocked chip | the main closing draws Locked once and Unlocked nowhere | Plant: draw unlockedLi on the main closing |

6. COMMITS (each leaves the phone suite green; sizes are expected review-diff bytes, calibrated)
| C | Content | Paths | Tests | Size | Running |
|---|---|---|---|---|---|
| C0 | prereg, panel record, review context | prereg-MF-159-1.json, docs/reports/panels/MF-159.json, docs/reports/reviews/task-572/context-r1.md | none | 8,000 | 8,000 |
| C1 | tables, 25 words, emit shape check, binding keys and loaderOf, slice | constants/buildAnimation.ts, content file, emit, slice, ReportBinding.tsx, tests | T19-T23, T34 | 38,000 | 46,000 |
| C2 | pure frame functions (word, size, rows, starter, intro, band, close, CLOSE_AT not yet read by the hook) | buildFrame.ts, buildFrame.logic, property | T1-T5, T8, T32 part, T35 | 62,000 | 108,000 |
| C3a | stage drawing: sizes, starter, word row, intro, band, list rows | BuildAnimation.tsx, reportPage.ts, behaviour tests | T6, T7, T9, T17, T18, T33 part | 45,000 | 153,000 |
| C3b | the tick, Achieved forms and Max Build label leave the bubble (own commit, undo by reverting it) | BuildAnimation.tsx, buildFrame.ts, buildAnimation.behaviour, buildFrame.logic, red-evidence | T36; re-pins of section 7 | 8,000 | 161,000 |
| C4 | cover deletion | BuildAnimation.tsx, buildFrame.ts, constants, reportPage.ts, tests | T26, T32, T33 part, T25 cover part | 28,000 | 189,000 |
| C5 | closing whole: node, host one-button rule, counts, lock marks, timings, CLOSE_AT end | BuildAnimation.tsx, ReportPageHost.tsx, useParcelLookup.ts, route, reportPage.ts, tests | T14-T16, T37, T24, T25, T27, T28, T31 | 48,000 | 237,000 |
| C6 | Skip whole: action, backProps param, host pill, hook skip, route | SurfaceRenderer.tsx, ReportBinding.tsx, ReportPageHost.tsx, useParcelLookup.ts, route, tests | T10-T13, T29, T30 | 36,000 | 273,000 |
| fix | the one review-fix commit plus evidence | covered paths + red-evidence | per findings | 12,000 | 285,000 |
- After every commit, compare the running total with 315,000 (stop and report) and 345,000 (stop).
- Clean stop-and-report points: after C4 (the loader without the closing), after C5 (task-537 can start, since the closing is whole), and after C6.
- The closing and Skip each land as one commit; the tick and Achieved deletion is its own commit (C3b).
- Plan expected total 285,000 equals the registered expected. Registered lines, re-priced once at registration before the plan (Scope-Grounder-H5, RR-1238): expected 285,000, stop-and-report 315,000, stop 345,000; the ceiling is RR-1270 item 1, about 350,000. They are not changed after the plan.

7. RE-PINS FOUND BY GREP
| Pin | Where | Commit |
|---|---|---|
| BC2 want list (+24 build keys) | build-animation-content.logic :51-59 | C1 |
| BC5 | same file | C1 |
| T2 57 to 82 | reportPage.behaviour :1431 | C1 |
| slice pin | reportPage.behaviour :212-215 | C1 |
| number set | buildScene.logic :157-164 | C1 |
| list rows | F24 and BA27 | C3 |
| cover parts | BA16-BA22, F15, F23, F29-F31 | C4 |
| STORY_MS 39790 | useParcelLookup.test :378-380 | C5 |
| tick sums | reportChecked :413-474, :622-632 | C5 |
| bubble forms: F4-F8, F12-F14, F20, BA4, BA6 (tick and Achieved assertions deleted or re-pointed to the digits and Not yet evaluated, prior-pin comments) | buildFrame.logic, buildAnimation.behaviour | C3b |
Kept unchanged: buildScene.logic :71 marks(); F10; report-colours :117; C2 :154; non-null pins (ReportBinding 5, useParcelLookup 1).

8. GENERATED FILES
| File | Writer | Check |
|---|---|---|
| mobile/src/generated/surfaces/mobile_parcel_detail.json | node scripts/surfaces/emit-mobile-surfaces.mjs --write | node scripts/surfaces/emit-mobile-surfaces.mjs --check |
- After each run, run the changed-line check `git diff --stat -- mobile/src/generated/surfaces/ mobile/__tests__/fixtures/surfaces/`. Expected: only this slice moves (the input_sha line plus 25 content lines).
- Keep the output in docs/reports/red-evidence/MF-159/.
- 00_system_map.md: not changed, no new test file (npm run system-map shows no diff).

9. CHECK BY NAME AND READERS
- 00_system_map.md: not changed, no test file is added.
- surface-rule-map.json and Spec 136: not changed, both are generated from Spec 135 FE rows and no row is edited.
- 127-surface-registry.md: not changed, it reads the census and surface.schema.json, not content files.
- Report page goldens and props goldens: not changed. backProps' 4th parameter defaults off, proven by T30.
- Landing sample: not changed, there is no server or report-page.json edit.
- web-landing.ui.test.tsx and engineParity: not changed, ENGINE_RAW and the engine are untouched.
- non-null-assertion-comment.logic.test.ts: not changed, no non-null assertion is added.
- report-no-maths: not changed. It scans BuildAnimation, the host and ReportBinding as binding modules (bindings.json); every number stays in buildFrame; the lane confirms the scan stays clean after the alertNode trim.
- src/tests/api.infra.test.ts: not changed, it reads no phone file.
- src/tests/customer-report-read.logic.test.ts: not changed, it reads report-page.json only (:925, :1002).
Reader block (plan-readers.mjs on the final Files line: entries 26, named 50, unexplained 0):
mobile/app/(app)/parcel-tool/account.tsx: not changed, it imports SurfaceRenderer and useParcelLookup hooks other than useReportScreen; the added optional skip action and the additive skipped field change neither
mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it imports SurfaceRenderer and the entitlement hook; the optional skip action is never named in its trees
mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it imports SurfaceRenderer and the lookup hooks; no tree of its names the new skip action and no hook it reads changes
mobile/app/(app)/parcel-tool/index.tsx: not changed, it imports SurfaceRenderer and the search hooks; the new skip case is optional like heart and no search tree names it
mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it imports SurfaceRenderer and useAnswerParcelLookup; neither the renderer cases it uses nor that hook changes
mobile/app/(app)/parcel-tool/tracked.tsx: not changed, it imports SurfaceRenderer only for the tracked list; the added skip case is optional and unnamed there
mobile/app/(auth)/report-compare.tsx: not changed, it mounts ReportPageHost with a props golden view and no story, so no stage, Skip or closing is drawn and the new props default off
mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it imports SurfaceRenderer and the entitlement hook; neither its trees nor that hook read the skip action or the skipped field
mobile/src/components/surfaces/SearchBinding.tsx: not changed, it imports REPORT_HEX only from reportPage.ts; this card edits BUILD_STAGE_LAYOUT keys and no hex twin
mobile/src/hooks/useTrackedLots.ts: not changed, it imports the HeartState type and the lookup query helpers, none of which this card touches
mobile/src/hooks/useWallState.ts: not changed, it imports the SurfaceTree type and the entitlement hook; neither changes, the new action is optional
mobile/src/lib/buildScene.ts: not changed, the one shared engine; the close, word, intro and band groups are added to the phone BUILD_TIMING, never to ENGINE_RAW it reads
mobile/src/lib/buildSections.ts: not changed, it reads SECTION_MATERIALS and SECTION_SKINS of buildAnimation.ts, which this card does not edit
scripts/surfaces/house-details-golden-capture.ts: not changed, it imports houseSectionProps and HOUSE_STATES; the house tree is untouched so its goldens stay byte-equal
mobile/__tests__/accountPage.behaviour.test.tsx: not changed, it mocks useParcelLookup hooks for the account page; the additive skipped field is never read there
mobile/__tests__/engineParity.logic.test.ts: not changed, it compares the engine and ENGINE_NUMBERS against the parity fixtures; ENGINE_RAW and the engine are untouched
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, it mounts the lot map with SurfaceRenderer; the optional skip case is not named in that tree
mobile/__tests__/maxbldAppGate.behaviour.test.tsx: not changed, it mocks the entitlement hook and renders the gate trees; no skip action or skipped field is read
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx: not changed, it mounts the search screen; no search tree names skip and the search hooks are not edited
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the route with a mocked hook that has no skipped field (read as false) and compares two mounts at the same state
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it mounts the route with a mocked hook; M2 to M4 assert View report only with no story or story not done, which this card keeps
mobile/__tests__/schemas.test.ts: not changed, the checked view already carries skip.text and after_ms (schemas.ts:498) and the page view already carries counts
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it replaces ReportPageHost with a jest mock, so the host Skip and closing never render in it
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx: not changed, it renders tracked rows through SurfaceRenderer; the optional skip case is unnamed there
mobile/__tests__/trackedScreens.golden.test.ts: not changed, it reads BUILD_OPTION_KEYS and renders tracked goldens; that list and those trees do not move
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx: not changed, it tests the semi answered read options; useAnswerParcelLookup and its options are not edited
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, it names the lot route path as a string for the nav map; the route keeps its path and its imports
src/tests/surfaces/report-failure.logic.test.ts: not changed, it reads the host failure-state declarations and the slice lifecycle words; neither changes
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, the COMPONENTS keys of BuildAnimation and the host are the same (Button is already listed) and every emit output still exists
src/tests/surfaces/web-landing.ui.test.tsx: not changed, it reads ENGINE_NUMBERS.BUILD_TIMING and loaderEngine marks; the new groups are in the phone BUILD_TIMING only
src/tests/fix-tune.logic.test.ts: not changed, it greps the give-up constant of useParcelLookup.ts and PAGE_SETTINGS of the emit step; neither line is edited
src/tests/hooks-composition.infra.test.ts: not changed, it pins which pin test a golden path maps to; no pin row, golden folder or hook moves in this card
src/tests/non-null-assertion-comment.logic.test.ts: not changed, it pins five undocumented non-null assertions in ReportBinding.tsx and one in useParcelLookup.ts; this card adds none
src/tests/report-fields.infra.test.ts: not changed, it names the lot route as a string in its field map; the route keeps its path and the fields it passes
src/tests/semi-question-design.logic.test.ts: not changed, it greps SurfaceRenderer.tsx for the semi page component kinds; the new action case adds no component kind
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, it greps ReportBinding.tsx for the select_slide action, which stays; the skip action is a screen-local press, not navigation
src/tests/surfaces/report-favourite.logic.test.ts: not changed, it checks the heart texts and no user key in the content file and route; the new words are not user keys
src/tests/surfaces/report-mobile.logic.test.ts: not changed, it reads the heart and lifecycle words of the content file; the added build words leave those reads true
src/tests/surfaces/report-page.logic.test.ts: not changed, it names reportScreens.golden.test.ts as a string in a golden map; report-page.json and its goldens are not edited
src/tests/surfaces/report-page.ui.test.tsx: not changed, it reads the heart texts of the content file at :295 and :1254; the added build words change neither read
src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, it names surfaceRenderer.smoke.test.tsx as a string for the search follow-ups; the search cases there are kept
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, it greps useParcelLookup.ts for the entitlement read and its retry; those lines are not edited
src/tests/surfaces/surface-goldens.ts: not changed, it maps report_house_details_entry to reportScreens.golden.test.ts; the mapping and those goldens do not move
src/tests/surfaces/surface-validate.infra.test.ts: not changed, it runs the generators in a temp copy; emit-mobile-surfaces.mjs keeps its CLI, outputs and check mode
src/tests/surfaces/surface-validate.logic.test.ts: not changed, it names the emit step as the slice generator and pins the content file path; both names stay
tests/e2e/report-compare.measure.ts: not changed, it builds the harness content from the content file and views from props goldens; an added content key is harmless to it
src/tests/backlog/: not changed, these tooling tests hold the paths only as sample text in made-up Files lines and tool inputs, never reading the files contents
mobile/__tests__/fixtures/: not changed, other surfaces situations, engine parity frames and golden copies; emit copies them from goldens that do not move and ENGINE_RAW is untouched
src/tests/fixtures/surfaces/: not changed, the surface goldens read by tests that also read a Files path; no tree, props or capture input of theirs is edited by this card
src/tests/fixtures/report-page/: not changed, report-page.json is not edited and backProps gains a fourth parameter that defaults off, so every page and props golden stays byte-identical

10. CHECKLIST A TO F (RR-1242; every item of the standard's section 4 by its id, the section that meets it, a result line)
- A1 Size at registration: result: done 04:53 by the sizing agent, file by file from git with tests apart and the floor added (CHECKLIST-RESULTS.txt). Re-priced once at registration, before the plan, by Scope-Grounder-H5 to expected 285,000, stop-and-report 315,000, stop 345,000 (ceiling RR-1270 item 1, about 350,000). The plan's expected equals the registered expected (section 6, NOTES); the card's Size line carries the three figures before the plan is saved; they are not changed after the plan (RR-1238).
- A2 Every file and reader gathered first: result: done 05:08 on the ruled Files line (26 paths, board 144e879b3), plan-readers exit 0, 1,965 reader lines, file A2-READERS-ruled.out; re-run by the planner on the final Files line with the section 9 reader block: 26 entries, 50 named lines, unexplained 0.
- A3 Ids claimed and confirmed free: result: done. MF-159 and round-300 are in the ids ledger (~/Buildo-scratch/ids); at 144e879b3 no prereg-MF-159-k.json and no docs/reports/panels/MF-159.json exist. No FE row is claimed (scope ruling Q10). Section 0.2.
- A4 Choices settled, grounder first: result: done. Scope ruling, re-ruling and the size and Achieved ruling (Scope-Grounder-H5) saved; card text applied at board commit 144e879b3, decision RR-1337. Remaining departures are in CONFLICTS with undos.
- A5 Spec 137 section 7.6 texts: result: the Known traps sha a3e9643dc17f matches the printed brief (section 3); the orchestrator confirms at plan save that no 7.6 text landed between the brief and this plan.
- B1 Not-changed readers traced by reading: result: done; each of the 50 lines in section 9 names what the reader reads and why it does not move, from a file read at 144e879b3; folder lines only where one reason holds for every file.
- B2 Generators: result: section 8. emit-mobile-surfaces.mjs --write, then --check, then the changed-line check, after C1 and after any later content edit; an off-list write is restored and named in red-evidence. No other generator runs (section 9).
- B3 Files line: result: plain paths, the generated slice included, 26 paths as ruled; no system map (no new spec path, no new test file) and no queue file.
- B4 Id row, test and red evidence in one commit; id left out of the message: result: no register row (Q10); each code commit carries its tests and red evidence (docs/reports/red-evidence/MF-159/cN-*.txt); commit messages carry no M-n or FE token (trap 3).
- B5 Size by group with the registration figures and the stop: result: section 6 and NOTES; plan expected 285,000 equals the registered expected; stop-and-report 315,000, stop 345,000; no split.
- B6 Database steps: result: none (section 0, Database line).
- B7 Known traps and failure-path block in the tool's form: result: sections 3 and 4.
- B8 No cite of the queue file or a card file in the plan or the grounder's brief: result: none in this plan.
- B9 Prereg rules RULED, OWED named in words: result: done; the ten FE rows read RULED by parseRegisterRows and isRuled (cite-parse.mjs:98, :116); FE-44, 45, 47, 48 OWED, named in words; FE-54's mixed cell re-read at C0's parent (section 0.2).
- B10 Migration refresh: result: not applicable, no migration.
- C1 Lens prompt measured, bound set once: result: the orchestrator's step before the first review run; the plan text is under 95,000 bytes.
- C2 plan-readers, then the plan-prep dry run: result: plan-readers run by the planner, unexplained 0 (section 9); the dry run and real run are the orchestrator's; ruling quotes placed under ## RR-NNNN ( headings at save.
- C3 Seats asked as in section 3: result: the orchestrator's step at plan review; the integration seat is asked backward and forward as worded, for all files and tests that read what this plan moves (input: A2-READERS-ruled.out, section 7 and 2.13); the reality seat with report-schema.mjs and stored data.
- C4 The grounder rules every finding before any fold: result: the orchestrator's step after the seats.
- C5 One planner fold, replacing text, length before and after: result: the one fold follows the grounder's ruling; this pre-review assembly is not that fold.
- C6 A plan edit wipes the review block: result: noted for the orchestrator; the post step is run again after any edit.
- D1 Queue row committed before the grounder's final re-issue and fold check: result: the orchestrator's launch step.
- D2 Card notes before the fold check: result: the orchestrator's launch step (the Achieved dated note and the Size line go on before the plan is saved).
- D3 Fold check and re-issue; save by dry run then save; plan-prep commit dry run then real: result: the orchestrator's launch step.
- D4 Name scan of the brief text: result: the orchestrator's launch step.
- D5 Launch dry run, launch, one Agent call with the BRIEF-FILE line, one Task trailer per card touched: result: the orchestrator's launch step; one card (task-572).
- E1 NEXT.md checklist and a wide related test run at the first edit: result: section 12, steps 1 and 2.
- E2 Off-list path, size over the stop or a contradiction: result: a grounder rules, the lane goes on, not asked of the operator (section 6, section 12 step 5).
- E3 Station before the output review; reviewer file committed before any fix: result: section 12, steps 7 and 9.
- E4 Reviewer brief with the close rules in full; a re-issued record takes the next number: result: section 12, step 9.
- E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line: result: section 12, step 11.
- E6 No board write after the push line until he has pushed: result: section 12, step 12.
- F1 Counts from the file, result lines, unverified marked: result: every count came from a file read or a command at 144e879b3; no test was run by the planner, and reds are asserted from code reading, marked unverified until the lane runs them (NOTES).

11. M1 TO M7 (by id, as the standard's section 5 and card acceptance lines 1 to 7 carry them)
- M1 (trap 15 answered, standard applied whole): met. Trap 15 in section 3; standard section 2 rules applied: rule 2 (cut text at 200 %, no added line: the word cuts, 2 list rows on short phones), rule 4 (existing components: 2.x, M5), rule 5 (no maths in the UI: F10, report-no-maths), rule 6 (Not yet evaluated, never 0: size row, starter count), rule 10 (a visible state for each failure: section 4), rule 11 (nothing cut, no split: section 6). Checklist item by item in section 10; departures in CONFLICTS.
- M2 (switch-subset evidence once ADOPT.COMPARE has folded): not applicable; ruled not applicable for this card (acceptance 2); no comparison step.
- M3 (report-schema.mjs --check green; RS-13 strict for every option touched; RS-14): met by two plan steps: section 12 step 2, first step, node scripts/analysis/report-schema.mjs --check green, kept as red-evidence/MF-159/m3-first.txt; section 12 step 11, at close, the same command green, kept as m3-close.txt. RS-13 strict as stated applies to every option in accepted; accepted is [] at 144e879b3 (report-page.json:684) and this card adds no option, so it holds vacuously. RS-14 prints PASS at both steps; no binding of the 12 standard elements is added.
- M4 (every shown field traces to the signed field table or a page-text key; no literal text or number in a binding): met.
| Shown | Source | If absent |
|---|---|---|
| count number (three) | page view counts[].count, server chip data (ReportBinding.tsx:54-56; task-564), grouped in buildFrame | no number row |
| count word | counts[].word, page-text key the server fills | no number row |
| lock | counts[].locked (FE-75); chip word build.close.locked (page text, Q4); spoken reason house.form_h (existing app key, text equal to the mock's report.add_house_details_unlock) | no chip |
| Skip text | checked.skip.text, server checked view (core.ts:31) | no Skip node |
| Skip spoken label | shell.skip_loading_animation (page text, Q4) | the visible text names the node |
| View report | checked.open.text, server checked view | existing end-area rule (screen not ready: no button) |
| headline | checked.summary (server) and build.now_s_yours_explore (page text, Q4) | empty server text: no node |
| starter address | texts.address, the page's address as bound today (task-510 BA22) | no address node |
| starter figure 4,356 and unit | BUILD_LIST regulations n (constants/buildAnimation.ts:120), a TABLE CONSTANT, not a stored value; unit build.bubble.start.unit (page text) | no count node, never 0 (rule 6) |
| size digits and unit | alertOf's roll to the lot figure or the option sample (RR-0668, R2; existing); unit build.unit (field table, manifest :188, :227) | after the landing the row reads build.not_evaluated (field table, manifest :187) |
| band words | build.lot, build.laws, build.bar.options, build.complete (page text, Q4); pct made in buildFrame | no label |
| intro words | build.watch_lot_become_options, build.then_tap_explore, build.a11y (page text) | no node |
| working words | the 14 Trade keys (page text, re-ruling) | no word node |
  - 4,356 is an illustrative count, the same for every lot (RR-0601 to RR-0603; RR-0770, the check list pulls no live information), already shown today as the regulations row of section one (listAt, buildFrame.ts:238). FE-05 allows it: FE-05 bars maths in the UI and literal numbers in a binding, and this number is table data in constants, rolled and grouped in buildFrame.ts as listAt does today; no component types it.
  - No literal text or number is added to a binding; classes are layout tokens and every timing is in BUILD_TIMING (F10).
- M5 (lines added and removed in mobile/src, src/lib, src/components; what is deleted and reused): met at close; the lane reports git diff --numstat over the three trees in the close record. Deleted: the cover tree (BuildAnimation.tsx:237-279); the cover helpers (coverCellsOf, thumbXmls, coverOf, flipOf, coverWOf, coverMeasureOf, coverPlaceOf, stillStageHOf, the cover parts of stillFrameOf and frameOf); the cover keys (reportPage.ts:472-488) and the BUILD_STAGE cover block; the bubble's tick, Achieved forms and Max Build label (C3b). Reused: COMPONENTS (View, T, Button, Icon, SvgXml), ICONS MapPin and Lock, planOf, listAt, titleAt, prog, eOut, groupDigits, alertOf's roll, MOTION, SIZE, ENGINE_SIZES, markXmlOf, wordmarkParts, readyParts, storyWordsOf, backProps, the closed action switch pattern (heart), the box class by reference, cellThumb, readyMark. src/lib and src/components unchanged.
- M6 (both seat answers on record as finding lines and ruled): met at plan review by the orchestrator's C3 and C4 steps. Recorded difference, ruled before review: the main closing shows no Unlocked chip (mock unlockedLi :8394 is the renovation closing only, RR-1191 (11)); the tick, Achieved and Max Build label leave the bubble (size and Achieved ruling, RR-1175 over RR-1164).
- M7 (existing components; no mock page file, mock-only text or trial data in the diff): met. No mock page file, scene, trial data or sample value (Q11, RR-1287). The 25 words are the mock's LABELS rows with app null; under scope ruling Q4 they enter as page text under the mock's keys, words awaiting app text, not mock-only labels (basis: standard section 1, RR-1263 item 7, RR-1292, and the operator naming the words, RR-1200, RR-1191). None of the 25 keys is a mock_only row in report-mock-manifest.json (count 0 each). build.close.unlocked enters as Q4 rules and is drawn by task-537. Every node is an existing component (RR-1329).

12. LANE PROCESS (in order)
1. ai-env-check; read the card and this plan; copy checklist A to F into NEXT.md and tick it in order (E1).
2. First step: node scripts/analysis/report-schema.mjs --check green with RS-14 PASS, output kept as m3-first.txt (M3); a wide related test run at the first edit (E1).
3. Stage nothing before a board merge. C0 is committed alone (records only) and lands on the board by a board merge before any code commit.
4. C1, C2, C3a, C3b, C4, C5, C6 in order. For each: write the test and run it red at the parent; save the red output in docs/reports/red-evidence/MF-159/cN-*.txt; write the code; run the generator, its --check and the changed-line check (section 8); run green; commit with the Task trailer; re-measure the running total against 315,000 and 345,000.
5. Clean stop-and-report points are after C4, C5 and C6 (section 6). Over a line, an off-list path or a contradiction: a grounder rules and the lane goes on (E2).
6. Before the station, a self-skeptical PASS or FAIL list of 5 to 10 items against the diff in NEXT.md.
7. The station suite on the lane head writes STATION.pass before any review input (E3).
8. Review inputs (context file, reviewer brief with the close rules in full and the fix commit's files from git) are made after the station. From then on, no commit under a covered path except the one fix commit.
9. Output review by one separate reviewer, whose file is committed before any fix (E3, E4). Review-fix evidence goes in the one fix commit, then a signed fix check and a station re-run. A re-issued record takes the next number.
10. The operator's phone walk (section 13) is requested with the review result.
11. Close: report-schema.mjs --check green again, kept as m3-close.txt (M3); the M5 numstat; the close record; fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line (E5). --allow-ref-move only when the only moves are board records commits and the lane's own.
12. After the push line, no board write until the operator has pushed (E6).

13. OPERATOR-ONLY AND OPEN
- The phone walk of the loader, Skip and the closing is operator-only (owner task-572 at lane close): three heights, 200 % text, Reduce Motion.
- Open items, with owners:
  - the opening's governed camera: task-565 with task-568;
  - the closing's consumer and the renovation closing's Unlocked chip: task-537;
  - the reno band word build.bar.house: task-537;
  - FE-44/45/47/48 OWED: their Spec 135 rows;
  - deleting build.achieved and build.max (kept, not drawn): a later card with its own ruling.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126, integration#7): after task-126 C1 a stored lot opens on a picture-less page and the pictures land later, with no height reserved; the From the side box (about 175 px at 375 px) moves content down once. This card draws the loader and shares useParcelLookup.ts and so reserves the picture height or holds the open for pictures. Tests P4 and P10 (reportChecked, reportPage.behaviour) are the locks to re-pin. The three code lines in useParcelLookup.ts (:164, :194, :298) are the owner of when the report read is sent; re-read them on the folded tree. Undo: none; this records the seam.

Dated note 2026-12-23 (Plan-Grounder-K6 for task-564, RR-1018, decision RR-1336, reversible): the compare harness view carries no counts (tests/e2e/report-compare.measure.ts:38), so the mock comparison cannot see the closing row's three numbers until counts reach the harness input; this card names that step for its closing numbers (task-565 adds it for the chips if it runs first). This card also owns the timing re-pin noted by task-563 for the closing timings, and re-pins the loader row count with task-568 when options o9 to o13 gain engine models. Undo: delete this note.

Dated note 2026-12-23 (RR-1018, owed rows go on existing cards; from the output review of task-564, finding review#1 LOW, piled; reversible): the emit step scripts/surfaces/emit-mobile-surfaces.mjs checks only that the page table's loader value is a list, and loaderOf in mobile/src/components/surfaces/ReportBinding.tsx checks the same single thing; an empty or reordered list or a row with a missing key or option would be written into the slice (the suite pin BC10 in src/tests/surfaces/build-animation-content.logic.test.ts fails on any such slice today). This card, the next that edits the loader rows and the emit step, adds the shape check in the emit step (rows are objects with a string key and option, the pinned length) with a test that plants a bad row. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, scope ruling, decision RR-1337): one card, re-priced by the method at registration (RR-1238); Skip goes to the closing as the mock does (mock :8355; RR-1163 item 1 and RR-1166 supersede the lane's no Skip reading of RR-0176, which says only that the open button shows when the load is done); the check list never wraps (RR-1198); Reduce Motion plays no loader (mock :7434). The Q9 note of 2026-12-22 is superseded: the picture height seam is task-565's. Prior acceptance lines 8 to 13 are replaced by the ruled text and lines 15 to 18 are added; the prior text is in git at board commit 149247d6e. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5): the K6 note of 2026-12-23 is met already: page_v21.mobile.json and six other page fixtures carry counts and inputOf passes the view whole, so tests/e2e/report-compare.measure.ts is not edited; the timing re-pin is an assertion that settleBeat holds, not a change. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, re-ruling): the working word of the loader bubble is in this card, with the bubble's starter state, by RR-1175 (operator, verbatim: Working Words - Trade; ruled Working words: Trade) and RR-1173 (operator, verbatim: beside the Max Build Square Ft in the right side); the mock draws it by default at ld=1 (v34 :6178). Undo: delete this note and the word row.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1238, decision RR-1338): size re-priced once more at registration, before the plan was saved, to expected 285,000, stop-and-report 315,000, stop 345,000, from the planner table verified against the mock; one card stands (RR-0544); the ceiling is RR-1270 item 1, about 350,000. Undo after the plan is saved: the grounded raise route only.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, decision RR-1338): the bubble tick and Achieved forms (RR-1164, operator, verbatim: the Total Cost to Build gets replaced by the Achived Check mark) are superseded by Loader bubble 2 (RR-1175, operator, verbatim: Loader Bubble - 2 New Top Bubble), whose size row draws digits, unit and the working word only (mock :7710, :8049). The tick and Achieved forms and the Max Build label leave the bubble in their own commit; the keys build.achieved and build.max stay. Undo: revert that commit.

Dated note 2026-12-23 (planner, mock checked; RR-1198, decision RR-1338): acceptance line 18 is read as the mock draws it: at large text the working word stays on the size line and is cut, it does not take a line of its own (mock V21_RF false, :6202). The plan review rules on this reading. Undo: the word on its own line at large text.
<!-- SECTION:NOTES:END -->
