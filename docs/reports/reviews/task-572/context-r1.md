# Review context for task-572 (no plan id) written 2026-12-23 by backlog-brief.mjs (round 1)

## Task
task-572 McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip, the wrapping check list, the closing with its three numbers and lock marks, and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-PHONE, McApp, McAdopt

## Description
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

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: not applicable, the compare drives the mock at rest with no loader (report-compare.mjs:37) and pairs option containers, so it cannot see a loader or a closing; the evidence is frame tests at the mock's times.
- #3 M3: the schema check is green at the first step and at close; RS-13 strict as the standard states for any option accepted.
- #4 M4: every field the loader and the closing show traces to the signed field table or a page-text key.
- #5 M5: lines added and removed in the three named source trees are reported, with the removed cover named and the existing components named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the loader is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- #8 Item 3 of task-545 is superseded by this card; its acceptance lines 5 to 11 are answered not applicable at its close, citing this card.
- #9 The loader bubble draws in its three size classes from SIZE.of, with the starter state and the working word, proven at each class (phone heights under 770, 770 to 899, 900 and over) and at a width under 375.
- #10 The Skip pill sits in the top bar and shows from the loader's first frame by the server's after_ms; it ends the story at once and goes to the closing, and the closing's View report button opens the report; with the page not in, the stage holds its last frame with the holding end area until it arrives; under Reduce Motion no loader plays, so no Skip and no closing (mock :7434).
- #11 The check list draws 3, 2 or 0 rows by phone height as the mock does (listRowsOf, noListBelowH 700); a row is one line and a long row is cut; none wraps (mock :7601, RR-1198).
- #12 The closing draws the brand line, Your report is ready, the headline, the three numbers from counts with the Locked or Unlocked mark and the View report button, in one closing with a kind parameter; a zero count draws 0 and a missing counts list draws no number row; the closing waits for the page; the Mock 10 cover is gone.
- #13 The closing timings are rows of BUILD_TIMING (a close group) and BUILD_STAGE.listWin, equal to the mock's values (:3322, :3343, :3344, :3372, :3441); buildFrame.ts types none of them; no second timing table exists; a test proves the last piece lands settleBeat before the closing.
- #14 The checklist stages A to F are in the plan (RR-1242).
- #15 The intro and the band of the opening are drawn as the mock draws them (introFrame, bandFrame); no caption is drawn.
- #16 The twenty-five mock-only words (the ten of the ruling's Q4, the fourteen Trade words and build.bubble.start.unit) are added under the mock's keys to the F02 content file; the content-key pins are re-pinned with prior-pin comments.
- #17 The emit step checks each loader row is an object with a string key and option and the pinned length, with a test that plants a bad row (RR-1018 note of 2026-12-23).
- #18 The working word follows the mock's Trade plan (wordsOpen): changes 1.0 to 2.0 seconds apart, never the same word twice running, a 150 ms cross-fade, holds the last word until the closing, drawn at the right of the size row, and at text scale above 1 on its own line, right-aligned, cut at 200 percent.

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126, integration#7): after task-126 C1 a stored lot opens on a picture-less page and the pictures land later, with no height reserved; the From the side box (about 175 px at 375 px) moves content down once. This card draws the loader and shares useParcelLookup.ts and so reserves the picture height or holds the open for pictures. Tests P4 and P10 (reportChecked, reportPage.behaviour) are the locks to re-pin. The three code lines in useParcelLookup.ts (:164, :194, :298) are the owner of when the report read is sent; re-read them on the folded tree. Undo: none; this records the seam.

Dated note 2026-12-23 (Plan-Grounder-K6 for task-564, RR-1018, decision RR-1336, reversible): the compare harness view carries no counts (tests/e2e/report-compare.measure.ts:38), so the mock comparison cannot see the closing row's three numbers until counts reach the harness input; this card names that step for its closing numbers (task-565 adds it for the chips if it runs first). This card also owns the timing re-pin noted by task-563 for the closing timings, and re-pins the loader row count with task-568 when options o9 to o13 gain engine models. Undo: delete this note.

Dated note 2026-12-23 (RR-1018, owed rows go on existing cards; from the output review of task-564, finding review#1 LOW, piled; reversible): the emit step scripts/surfaces/emit-mobile-surfaces.mjs checks only that the page table's loader value is a list, and loaderOf in mobile/src/components/surfaces/ReportBinding.tsx checks the same single thing; an empty or reordered list or a row with a missing key or option would be written into the slice (the suite pin BC10 in src/tests/surfaces/build-animation-content.logic.test.ts fails on any such slice today). This card, the next that edits the loader rows and the emit step, adds the shape check in the emit step (rows are objects with a string key and option, the pinned length) with a test that plants a bad row. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, scope ruling, decision RR-1337): one card, re-priced by the method at registration (RR-1238); Skip goes to the closing as the mock does (mock :8355; RR-1163 item 1 and RR-1166 supersede the lane's no Skip reading of RR-0176, which says only that the open button shows when the load is done); the check list never wraps (RR-1198); Reduce Motion plays no loader (mock :7434). The Q9 note of 2026-12-22 is superseded: the picture height seam is task-565's. Prior acceptance lines 8 to 13 are replaced by the ruled text and lines 15 to 18 are added; the prior text is in git at board commit 149247d6e. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5): the K6 note of 2026-12-23 is met already: page_v21.mobile.json and six other page fixtures carry counts and inputOf passes the view whole, so tests/e2e/report-compare.measure.ts is not edited; the timing re-pin is an assertion that settleBeat holds, not a change. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, re-ruling): the working word of the loader bubble is in this card, with the bubble's starter state, by RR-1175 (operator, verbatim: Working Words - Trade; ruled Working words: Trade) and RR-1173 (operator, verbatim: beside the Max Build Square Ft in the right side); the mock draws it by default at ld=1 (v34 :6178). Undo: delete this note and the word row.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1238, decision RR-1338): size re-priced once more at registration, before the plan was saved, to expected 285,000, stop-and-report 315,000, stop 345,000, from the planner table verified against the mock; one card stands (RR-0544); the ceiling is RR-1270 item 1, about 350,000. Undo after the plan is saved: the grounded raise route only.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, decision RR-1338): the bubble tick and Achieved forms (RR-1164, operator, verbatim: the Total Cost to Build gets replaced by the Achived Check mark) are superseded by Loader bubble 2 (RR-1175, operator, verbatim: Loader Bubble - 2 New Top Bubble), whose size row draws digits, unit and the working word only (mock :7710, :8049). The tick and Achieved forms and the Max Build label leave the bubble in their own commit; the keys build.achieved and build.max stay. Undo: revert that commit.

Dated note 2026-12-23 (planner, mock checked; RR-1198, decision RR-1338): acceptance line 18 is read as the mock draws it: at large text the working word stays on the size line and is cut, it does not take a line of its own (mock V21_RF false, :6202). The plan review rules on this reading. Undo: the word on its own line at large text.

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0770 animation check list is fixed content — "The checklist on the animation no longer pulls" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4026)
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
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen — "yes that is correct" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0770 animation check list is fixed content (names RR-0770) — "The checklist on the animation no longer pulls" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4026)
- RR-0176 Loading screen (names RR-0176) — "yes that is correct" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785)

## Prior reviews and lane reports
### task-572 (this task)
- docs/reports/reviews/task-572/READERS-PLAN.md
### task-564 (dependency)
- docs/reports/reviews/task-564/FINDINGS-PLAN.md
- docs/reports/reviews/task-564/FOLD-CHECK-2.md
- docs/reports/reviews/task-564/FOLD-CHECK.md
- docs/reports/reviews/task-564/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-564/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-564/GROUNDER-PLAN.md
- docs/reports/reviews/task-564/READERS-PLAN.md
- docs/reports/reviews/task-564/TRIAGE-PLAN.md
- docs/reports/reviews/task-564/seat-integration-1.md
- docs/reports/reviews/task-564/seat-reality-check-1.md
- docs/reports/reviews/task-564/seat-regression-1.md
- docs/reports/lanes/2026-12-22/mcadoptmanifest/REPORT.md (lane report naming task-564)
- docs/reports/lanes/2026-12-23/mcchips564/REPORT.md (lane report naming task-564)

## Dependencies
- task-564 McAdopt card: the option lists moved from code into page-table data and the three category chips drawn from the server counts (ADOPT.LOADER part 1; RR-1262, RR-1263, RR-1267, RR-1330) · status: BUILT
  final summary: Built (lane mcchips564, MF-152, ADOPT.LOADER part 1): the story's option lists (STORY_OPTION_KEYS, STORY_OPTION_IDS) deleted from ReportBinding.tsx and read from the page table's loader rows, emitted into the phone slice; the six VIEW-S owed entries tagged task-126 removed with their pins; the server's chip counts on the eight response fixtures; the three category chips drawn from the server counts (word and lock only, a zero chip dimmed and disabled, a locked chip pressable with the Lock icon and the house.form_h hint, no row without counts, no chip tree while the loading branch shows; the press selects only, the opening is task-565); the proof slice's load-failure row repointed to the landed failure-page test in its own code commit (decision RR-1336 D4).

M5: mobile/src/components/surfaces/ReportBinding.tsx +61 -12 (the two option lists deleted; categoryChipsProps and chipSelected reuse node, the Button/Text/Icon kinds, select_chip and chipOn); mobile/src/components/surfaces/ReportPageHost.tsx +5 -1 (a third Renderer); mobile/src/constants/reportPage.ts +9 -0 (six chip classes in the existing table); mobile/src/generated/surfaces/mobile_parcel_detail.json +37 -2 (generated); src/lib 0; src/components 0 (git diff --numstat ca17d434c 26093eb75 -- mobile/src src/lib src/components).
M3 (#3): report-schema.mjs --check current at the first step and at close (RS-13 WARN 12, RS-14 PASS, RS-15 PASS; docs/reports/red-evidence/MF-152/close-generators.txt).
M2: the comparison ran to a result on the second attempt with a private temp folder (the first served the Expo starter page from the shared Metro cache; docs/reports/lanes/2026-12-23/mcchips564/M2.md): o1 open 209, o3 open 203, o7 open 186, none ruled, no green claimed; the chips were not measured (the drawn props pages carry no counts), owner task-565.
Size: in-out-single.txt 151,044 bytes over 47 files against the 185,000 report line, nothing cut.
Not met at the close: #10 (moved to ADOPT.LOADER-2, RR-1238). Not proven: the chip row on a device and at 375 px (the three chips may be wider than the screen, so the third is reached by scroll, as plan 2.6 states); counts on a real lot; both for the operator's walk, task-544.
Departures (the reviewer judged and accepted 2, 4 and 5): (1) parcels-lookup-page needed two re-pins the plan did not list (no-concepts, counts-absent) plus T11; (2) T31 in report-page.logic pinned counts absent, a reader the plan missed, re-pinned to the fixture with counts deleted (c3-refused-t31.txt); (3) T6b is a planted assertion inside the test; (4) the lock icon colour follows the chip text (ink, white when pressed); (5) T20 reads the text rule with onPress removed (category is action data, bindings.json off the Files line); (6) each commit's green hook tail is committed with the following commit; (7) M2 needed a second attempt with a fresh Metro cache.
Decisions: RR-1336 (the plan decisions D1 to D6, D4 the proof-slice row).
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: read the card, plan v2 sections 0 to 2.7, and in-out-single.txt lines 1 to 1878 whole.
- findings: scripts/surfaces/emit-mobile-surfaces.mjs:130, mobile/src/components/surfaces/ReportBinding.tsx:1179, build-animation-content.logic.test.ts diff lines 1624 to 1660.
- descriptors: none (no descriptor file in the diff; the generated slice read at diff lines 1143 to 1202).
- milestone: the card Milestone m-3 line; acceptance lines 1 to 13 checked against the diff.
- exploit: none found; the planted cases T1, T2, T4, T6b, TG3 twin, gallery plant c, T10, T20, T22 read for ability to fail.
- red-green: docs/reports/red-evidence/MF-152/c1-red.txt, c2-red.txt, c2-survive-green.txt, c3-red.txt, c3-refused-t31.txt, c4-red.txt, c5-red.txt.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-23/mcchips564/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcchips564/TRIAGE.md
