---
id: TASK-572
title: >-
  McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip,
  the wrapping check list, the closing with its three numbers and lock marks,
  and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)
status: BUILT
assignee:
  - '@lane-mcloader572'
created_date: '2026-12-23T02:28:00Z'
updated_date: '2026-12-23T14:10:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-564
references:
  - docs/reports/reviews/task-572/seat-integration-1.md
  - docs/reports/reviews/task-572/seat-reality-check-1.md
  - docs/reports/reviews/task-572/seat-regression-1.md
  - docs/reports/reviews/task-572/GROUNDER-PLAN.md
  - docs/reports/reviews/task-572/TRIAGE-PLAN.md
  - docs/reports/reviews/task-572/FOLD-CHECK.md
  - docs/reports/reviews/task-572/GROUNDER-PLAN-2.md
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
  - docs/reports/lanes/2026-12-23/mcloader572/REPORT.md
  - docs/reports/lanes/2026-12-23/mcloader572/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mcloader572/TRIAGE.md
  - docs/reports/lanes/2026-12-23/mcloader572/FIX-CHECK.md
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

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-159-1.json, docs/reports/panels/MF-159.json, docs/reports/red-evidence/MF-159/, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, scripts/surfaces/emit-mobile-surfaces.mjs, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildScene.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/useParcelLookup.test.ts, src/tests/property/buildFrame.property.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md

Dated note 2026-12-23 (lane mcloader572, output review round 1, review#4 and #5; RR-0570 route): the Files line gains the entitlement contract descriptor, its census twin and the generated 127 registry, because re-wrapping the useReportScreen comment in useParcelLookup.ts moves useParcelEntitlement from line 354 to 362, which those files cite (fix-tune.logic.test.ts D15 and search-reports-left.logic.test.ts read the line from the hook); only the cite changes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: not applicable, the compare drives the mock at rest with no loader (report-compare.mjs:37) and pairs option containers, so it cannot see a loader or a closing; the evidence is frame tests at the mock's times.
- [x] #3 M3: the schema check is green at the first step and at close; RS-13 strict as the standard states for any option accepted.
- [x] #4 M4: every field the loader and the closing show traces to the signed field table or a page-text key.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the removed cover named and the existing components named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the loader is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 Item 3 of task-545 is superseded by this card; its acceptance lines 5 to 11 are answered not applicable at its close, citing this card.
- [x] #9 The loader bubble draws in its three size classes from SIZE.of, with the starter state and the working word, proven at each class (phone heights under 770, 770 to 899, 900 and over) and at a width under 375.
- [x] #10 The Skip pill sits in the top bar and shows from the loader's first frame by the server's after_ms; it ends the story at once and goes to the closing, and the closing's View report button opens the report; with the page not in, the stage holds its last frame with the holding end area until it arrives; under Reduce Motion no loader plays, so no Skip and no closing (mock :7434).
- [x] #11 The check list draws 3, 2 or 0 rows by phone height as the mock does (listRowsOf, noListBelowH 700); a row is one line and a long row is cut; none wraps (mock :7601, RR-1198).
- [x] #12 The closing draws the brand line, Your report is ready, the headline, the three numbers from counts with the Locked or Unlocked mark and the View report button, in one closing with a kind parameter; a zero count draws 0 and a missing counts list draws no number row; the closing waits for the page; the Mock 10 cover is gone.
- [x] #13 The closing timings are rows of BUILD_TIMING (a close group) and BUILD_STAGE.listWin, equal to the mock's values (:3322, :3343, :3344, :3372, :3441); buildFrame.ts types none of them; no second timing table exists; a test proves the last piece lands settleBeat before the closing.
- [x] #14 The checklist stages A to F are in the plan (RR-1242).
- [x] #15 The intro and the band of the opening are drawn as the mock draws them (introFrame, bandFrame); no caption is drawn.
- [x] #16 The twenty-five mock-only words (the ten of the ruling's Q4, the fourteen Trade words and build.bubble.start.unit) are added under the mock's keys to the F02 content file; the content-key pins are re-pinned with prior-pin comments.
- [x] #17 The emit step checks each loader row is an object with a string key and option and the pinned length, with a test that plants a bad row (RR-1018 note of 2026-12-23).
- [ ] #18 The working word follows the mock's Trade plan (wordsOpen): changes 1.0 to 2.0 seconds apart, never the same word twice running, a 150 ms cross-fade, holds the last word until the closing, drawn at the right of the size row, and at text scale above 1 on its own line, right-aligned, cut at 200 percent.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-572-v2 (task-572, ADOPT.LOADER-2, lane mcloader572; the one planner fold of PLAN-572-v1b after Plan-Grounder-R4). Read at board head 3dfff7973; the two commits since 144e879b3 touch docs only, so every code cite below holds at both. Nothing was written or run apart from read-only commands. The plan-readers check and its reader block are in section 9.

0. BASIS

0.1 Rules, quoted first
Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
Ruling: RR-1163 "With skip button"
Ruling: RR-1166 "Ensure there is a skip option"
Ruling: RR-1175 "Working Words - Trade"
Ruling: RR-1198 "We don't want more lines"
- RR-1221: nothing is cut or deferred. Every acceptance line is built here or named in section 14 with its owner.
- RR-1337: the orchestrator's logged decisions are the scope rulings as written (A4-SCOPE-RULING, A4-H2-RERULING, A4-SIZE-ACHIEVED-RULING) and the design rulings D1 to D16 of the plan review; each is kept with its undo (section 14).
- RR-1292: every design ruling D1 to D16 is reversible; none cuts or defers anything.
- Also cited by the scope ruling: RR-1238, 0544, 1018, 0693, 1200, 1191, 1185, 0771 B, 1287, 1254, 1173.
- Engineering standard 10.2 binds the frontend workflow phase; emit-mobile-surfaces.mjs and the F02 content file are the surface generator and its content, named on the card's Files line (scope ruling item 9, RR-1018 note); no pipeline, migration or scripts/lib file is edited.
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var V21_RF = false;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "noListBelowH: 700"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "closeReframe: 900"
- Mock sha256 156fcf35...d076, 10,371 lines. Every quote above was copied with `node scripts/analysis/rule-lists.mjs quote`; the mock path is given as ~/..., because the tool refuses the absolute path.

0.2 Prereg rules (C0)
- rules[] = FE-02, FE-05, FE-06, FE-15, FE-18, FE-31, FE-35, FE-54, FE-74, FE-75, each read RULED by the repo's isRuled (parseRegisterRows over Spec 135; cite-parse.mjs:98, :116).
- FE-54 reads RULED although the ruling flags its mixed cell; kept, re-read at C0's parent.
- FE-44, FE-45, FE-47 and FE-48 read OWED: named in words in the prereg comment, never in rules[].
- An empty list is refused with FAIL:C:no-rules (cite-arms.mjs:157), so the list is never empty.
Ids claimed: MF-159
- Format copied from prereg-MF-152-1.json. CoA totals are copied by script from the newest prereg at C0's parent, not typed. Pre-registered by-law moves: none.

Database: adds no table, the card moves phone drawing code, one content file and its generated slice; nothing is stored or read from a new place.

0.4 M2 is ruled not applicable. There is no comparison step.

1. WHAT THE CODE DOES TODAY (file:line, identical at 144e879b3 and 3dfff7973)

| Area | Today |
|---|---|
| Stage draw | BuildAnimation.tsx draws only through COMPONENTS :53 (Button and Icon included). alertNode :96-112 with tickOf :92. listRowOf :115-125. arrivedRef :137, :143. Frame loop :163-186 stops at storyOver. Stage node with accessibilityElementsHidden :196. Label bubble :225-235, one size. Cover tree :237-279. Root accessible with role image :283. Still scroll and still list :284-290. List window :292-296. |
| Frame maths | buildFrame.ts: marks() :54-58 (T_FOLD 34600, T_READY 35850, HOLD_AT 34280, HOLD_MS 1020, STORY_MS 39790). STORY_END_MS, elapsedAt, storyOver :114-118. alertOf :133-170 (forms number, late, none). planOf :200-216. listAt :222-246, scroll offset :228 counts W.rows 6. Cover helpers coverCellsOf :175, thumbXmls :256, coverOf :299, flipOf :331, coverWOf/coverMeasureOf/listSizeOf :345-357, stillStageHOf :359, coverPlaceOf :366. Kept helpers markXmlOf :262, roomOf :337, stageGrowOf :340, readyParts :383, wordmarkParts :387, stillFrameOf :395, STILL_FRAME :403. frameOf :409-462 (corner mark reads ST.cover.wordmark :455). MOTION :569 and SIZE :571-577 inside MOTION PORT BEGIN :470 and END :578. |
| Tables | constants/buildAnimation.ts: BUILD_TIMING :23-44. BUILD_LIST :119-122 (regulations 4356). BUILD_STAGE :127-184 (listWin :152-155 rows 6, rowH 28, height 186, clip 168; cover block :162-183). ENGINE_RAW :199-320. ENGINE_SIZES :335-340. |
| Layout | reportPage.ts BUILD_STAGE_LAYOUT :440-506: label :446-450, alert :451-459, cover keys :472-488, cellThumb :489, listWin/listClip :492-493 (h-[168px]), readyMark :505. shadow-report-card appears 7 times as a literal. |
| Host | ReportPageHost.tsx: header :18 says no Skip. storyAddress :183 (story?.page read with ?.). Actions :186-224. top = backProps :239. Loading branch :240-259, end-area Renderer :256. |
| Binding | ReportBinding.tsx: PageCount :58 (comment :55: the phone never draws the number). CheckedView :83-86 (skip required). dates node :1090. checkedProps :1079-1128. backProps :1146-1166. loaderOf :1178-1181. STORY_* keys :1183-1192. storyWordsOf :1197, absent key reads '' :1198. SHELL_CONTENT_KEYS :1242 (4 keys). categoryChipsProps :1261, zero wins over lock :1268. reportScreenState :1302-1312, linesDone from min_ms :1304. |
| Renderer | SurfaceRenderer.tsx: ICONS :42. ReportActions :76-104. Closed action switch :158-229, optional heart case :197-198. |
| Hook | useParcelLookup.ts: REPORT_GIVE_UP_MS :133. reportClock :140-150 (mark, end, reset). Give-up comment :182. useReportScreen :184-260. storyDoneOf :286-288 reads marks().STORY_MS. task-126 lines :164, :194, :298 untouched. |
| Route | [parcelId].tsx: reportScreenState :55-59 (storyDone ?? true :58). Host props :80-85. |
| Emit | emit-mobile-surfaces.mjs :126-131: loader checked only with Array.isArray. |

2. THE CHANGE, FILE BY FILE (each names what it reuses, RR-1329)

2.1 constants/buildAnimation.ts
- word group {fade 150, each 1500, min 1000, max 2000, minPx 10}.
- close group: bubbleOut 360, grow 700, settleBeat 300 (mock :3322-3372).
- close group: closeReframe 900, the card's key and the mock's (mock :3322).
- close group: listOut 300, the checklist leaving as the Box comes in (mock :8421), beside the five rows of acceptance 13.
- skipOut 220 (mock :8413) is not added: D8 draws no pill fade, so no code would read it; the D8 undo adds it back.
- close group: fade 250, the frame fade when Skip jumps to the end (mock :3343).
- intro {step 140, in 380, out 2900, outDur 480, end 3400}; band {fade 300}.
- BUILD_STAGE: word.pick [3,3,2,2,1,1,0,0]; listWin.noListBelowH 700, shortAt 770, bigText 1.45, pad 18; intro {lh1 1.25, lh2 1.3, share 0.62}; band {w 4}; units.msPerS 1000 (read by the governed grow instead of a typed 1000, D10).
- CLOSE_KINDS (D9): locked {chip build.close.locked, lock icon yes, dim yes}; unlocked {chip build.close.unlocked, lock icon no, dim no}.
- The cover block :162-183 keeps only wordmark 0.88 and wordmarkOut 300, which frameOf :455 reads for the corner mark (BA23 stays); the rest is deleted.
- ENGINE_RAW and ENGINE_SIZES are untouched. Every timing lives here because F10 refuses typed numbers of 100 or more.
- The locked dim is a class (opacity-45), not a table number, because 0.45 is typed at buildFrame.ts:43 and :326.
- F10 is re-pinned at C4 with a prior-pin comment (prior [0.5, 0.7, 0.3, 0.35, 0.7, 0.3]); the cover deletion removes the caption shares and markGap, and the new value is read from the final text (D10).

2.2 F02 content file plus slice (generated)
- 25 keys with the mock LABELS text: the 14 Trade keys of the re-ruling (5 pre, 8 step, 1 last); 10 other build keys: build.now_s_yours_explore (U+2019), build.close.locked, build.close.unlocked, build.lot, build.laws, build.complete, build.watch_lot_become_options, build.then_tap_explore, build.bar.options (Options · {pct}% complete), build.bubble.start.unit; and shell.skip_loading_animation.
- Reuses the content file and emit path; no list in code.

2.3 emit-mobile-surfaces.mjs
- At :128 the shape check grows to: each loader row is an object, key and option are non-empty strings, exactly 8 rows; a failure throws with the row index in the existing throw form (RR-1018 emit shape).

2.4 ReportBinding.tsx
- loaderOf :1178 gets the same shape test and returns [] on a bad row; the stage then draws no list.
- STORY_TEXT_KEYS gains the 10 non-Trade build keys; a new STORY_TRADE_KEYS (pre, step, last) is appended, so STORY_CONTENT_KEYS goes 57 to 81 (D11).
- shell.skip_loading_animation joins SHELL_CONTENT_KEYS (4 to 5), so SCREEN_CONTENT_KEYS gains 25.
- build.cover_max, build.max and build.achieved stay with their slice entries, pins and texts.coverMax in the Texts type and the TEXTS fixture, undrawn (D11; size and Achieved ruling).
- backProps(title, track, options, skip = false): skip true adds one Button, testID report-skip, className L.skip, text {derived checked.skip.text}, accessibilityLabel {content shell.skip_loading_animation}, onPress {action skip}. The default false gives byte-identical trees (T30).
- The comment at :55 says the closing is the first drawer of the count number; the comment at :1043 says RR-0176 is superseded on the story stage by RR-1163 and RR-1166.

2.5 SurfaceRenderer.tsx
- ReportActions gains an optional skip?: () => void; the switch :158-229 gets case 'skip', guarded with `in` like heart :197-198.
- Named reason: a closed action switch cannot press anything unnamed, and no existing action means end the story here.

2.6 useParcelLookup.ts
- useReportScreen gains skipped and skip(); skip() is one-way for the visit and does not set the hook's linesFull (stage is plays && !linesFull).
- skipped makes the hook's storyDone and linesDone true.
- reportClock gains skip(id) and skipped(id) over a Set cleared by end(id) and reset(); the hook starts skipped from it, so Skip survives reopening the lot on the same mark (D8).
- storyDoneOf :287 reads CLOSE_AT instead of marks().STORY_MS.
- The give-up comment at :182 reads (CLOSE_AT 35,300 is under 60,000; marks().STORY_MS 39,790 stays only as a retained export).

2.7 [parcelId].tsx
- Passes r.skip, r.skipped and onOpen into the host story object at :84.
- reportScreenState is unchanged; [parcelId].tsx passes linesFull: r.linesFull || r.skipped, so the min_ms gate of RR-0176 is knowingly bypassed on the Skip path only (RR-1163, RR-1166); the page must still be in for screen ready (D1).

2.8 ReportPageHost.tsx
- The skip action calls story.skip.
- top = backProps(..., showSkip). showSkip is staged && !reduceMotion && !story.storyDone && story.elapsedMs >= checked.skip.after_ms (the hook's storyDone is true at CLOSE_AT, on Skip, on an ending and on a failed stage), so the pill leaves at once on press and at the closing's first frame (D8).
- The stage gets onOpen, screen, kind 'locked' and counts as story.page?.counts ?? null, so the host never throws while the page is out.
- While the closing shows (staged && screen === 'ready' && !reduceMotion) the end-area tree is not drawn, so there is exactly one View report; the staged ready branch of checkedProps is kept undrawn and BUILD_STAGE_LAYOUT.readyMark is kept (D7).
- Reduce Motion and non-story paths draw the end area as today. The header comment :18 is updated.

2.9 buildFrame.ts (pure; report-no-maths holds)
- CLOSE_AT = HOLD_AT + HOLD_MS (35,300). STORY_END_MS and storyOver use CLOSE_AT and elapsedAt clamps to it; marks() keeps its shape and 39,790.
- HOLD_MS already adds list.beat (:56), so the last landing plus close.settleBeat is at or before CLOSE_AT; lSettleFix is not needed.
- New pure functions sit after the MOTION PORT END marker (:578), so F10b does not move; none types a number a table holds (D10).
- wordsOf(plan, trade) ports mock wordsOpen :7724-7745; it returns [] unless the five pre, eight step and last words are all non-empty (D14).
- wordAt(t, plan) returns {cur, prev, q}, q = prog over word.fade. wordSizeOf is not built (D14).
- sizeOf(h, w) is SIZE.of; bubbleClass maps bubble 1/2/3 to the layout key.
- listRowsOf(h, scale) ports mock :7594: 0 below 700, 2 when scale >= 1.45 and h < 770, else 3; listHOf = rows times rowH plus pad.
- listAt(t, words, still, rows = W.rows): off = max(0, FL - rows times rowH); the under fade is unchanged (D2).
- starterOf(t): the pin, the latched address and the count rolling to BUILD_LIST regulations, eased like rulesCountHTML :8044, shown after u >= PRE_END-400 while the label is null.
- introOf(t) (mock :8126-8146); bandOf(t, tClose) (mock :8147-8164).
- closeFrameOf(tc, h, w, H0, kind = 'locked'): bubble 1 - eOut(tc/bubbleOut); list 1 - prog(tc/listOut); reframe over the governed closeReframe; grow over govT = max(grow, units.msPerS times MOTION.needT(px, MOTION.lims(w).P)); band fading with the grow; kind row from CLOSE_KINDS; done when tc >= max(reframe, grow). It returns no skip output (D8).
- stillFrameOf(w) returns frameOf(HOLD_AT) with label null and no by-law card: at HOLD_AT the model is drawn in full, the fold starts 320 ms later at T_FOLD (D5). STILL_FRAME and stillFrameOf keep their names and type; roomOf stays (task-565 reads it); stageGrowOf stays where closeFrameOf reads it.
- C3b: alertOf's achieved kind (forms number, late and none, the tick and the word fade) is deleted; alertOf keeps the roll and one landed state with a row-ready test at the drawn time (D3).
- After the landing the size row shows the lot's digits and unit only when the row is in and readable at the drawn time; for a pending option, an unreadable figure and a row not yet in (the page arrives after the landing) it shows build.not_evaluated; arrivedRef stays and feeds this and the roller.
- Deleted with the cover: coverCellsOf, thumbXmls, coverOf, flipOf, coverWOf, coverMeasureOf, coverPlaceOf, stillStageHOf, listSizeOf, the cover part of frameOf.
- KEPT: markXmlOf, wordmarkParts, readyParts, elapsedAt, storyOver, roomOf, stageGrowOf, alertOf's rolling digits (RR-0668, R2).
- C2 adds a grep step that no barred marker (window.V2, V33T and the rest of BARRED_MARKERS) is in the ported comments.
- Named reasons: closeFrameOf is new because no closing exists (mock closing() :8409-8424); wordsOf is new because no word schedule exists.

2.10 BuildAnimation.tsx
- Label bubble: classes from bubbleClass(SIZE.of(window h, w)) through useWindowDimensions (L.label1/2/3 and their text twins).
- Starter state: Icon MapPin, the address T and count plus unit T in the label nodes. The stage latches the first non-empty address in a ref for the starter's life, and the address Text is numberOfLines 1 with an ellipsis (mock fitNm :8029); an empty address is reachable only when the match address is empty (D12).
- Size row (mock Loader bubble 2: markup :8008 holds r1 the badge and title, r2 only the size span and the word; Loader bubble 1 at :8009 has a max build size label, bubble 2 has none; formFrame :8055-8070; fmtSz :8049; the word comment :7708-7712 says no spinner, tick or Achieved):
  - line 1: the option number badge and the title;
  - line 2: the size digits (bold), the unit, then the working word at the right;
  - C3b: no Max Build label, no tick, no Achieved; alertNode (:96-112) is trimmed to the digits and unit.
- Word row: two stacked T nodes (cur at q, prev at 1-q), drawn only for a non-empty word. At text scale 1 or less: numberOfLines 1 with adjustsFontSizeToFit and a minimum scale of word.minPx over the class base; above 1: numberOfLines 1, an ellipsis and no shrink (D14). The starter word takes the room left beside the count and never pushes it.
- Intro and band nodes: View and T from COMPONENTS.
- List window and its clip take listHOf(rows) by style; the fixed listClip class h-[168px] is retired; rows 0 draws no window node and calls no listAt; the Reduce Motion still list keeps all 19 rows in flow (D2).
- The cover tree :237-279 is deleted.
- Reduce Motion: the stage draws stillFrameOf(w), the house at rest (no label, no by-law card), the still scroll keeps style maxHeight: room, the still list of 19 rows stays, the end-area View report stays; no Skip, closing, intro or band (D5).
- Closing layer: a child of the root and a sibling of the stage node, not inside the stage (which keeps its no-hide-descendants); the root's accessible and accessibilityRole props are set only while no closing shows, and the closing Button keeps role button (D4).
- Closing contents: the brand line (wordmarkParts + markXmlOf SvgXml + build.report_name), the ready line checked.summary, the headline build.now_s_yours_explore, the number row, Button testID report-open (text checked.open.text, onPress onOpen), and under the button the node dates (the existing node form, class L.checkDates, derived checked.dates.text) when checked.dates is present (D7).
- Number row: three counts in CAT_ORDER; each number is the server's integer drawn as its text with no UI grouping (D12); each word is numberOfLines 2 at text scale 1 or less and numberOfLines 1 with an ellipsis above 1 (mock :2024); the chip sits under the word in its own column and never widens it.
- The closing node and closeFrameOf take kind 'locked' or 'unlocked', default 'locked', read from one CLOSE_KINDS row; the main page passes it (D9).
- The locked kind: a count above 0 with locked true is dimmed in L.closeNumOff with a chip of Icon Lock + build.close.locked, spoken as number, word, Locked: house.form_h (mock lockedLi :8392-8393).
- The Unlocked chip is drawn by the unlocked kind; task-537 passes that kind and owns the renovation headline and button words. It draws build.close.unlocked with no Lock icon and the number not dimmed (mock unlockedLi :8394), spoken as number, word, Unlocked.
- A count of 0 is drawn as 0 in closeNumOff with no chip and no spoken reason, whatever its lock, as the chip row does (ReportBinding.tsx:1268) (D13).
- Closing clock: closeStart is set the first time the closing is drawn (screen ready and the story at CLOSE_AT, or skipped); tc = max(0, min(now - closeStart, closing end)); the loop stops on unmount and in the background (the existing AppState stop and start) and resumes from the ref (D6).
- Before the page the stage holds frameOf(CLOSE_AT); that hold ends only at the 60 s give-up (REPORT_GIVE_UP_MS), where the error state replaces the stage.
- On Skip it draws frameOf(CLOSE_AT) with the close.fade frame fade, even if no frame was drawn yet.
- Named reasons: the closing node is new because no closing exists, built only from COMPONENTS (View, T, Button, Icon, SvgXml); the word row is two T nodes.

2.11 reportPage.ts
- Cover keys :472-488 are deleted; cellThumb :489 and readyMark :505 are kept.
- New keys: label1/2/3 and text twins, word1/2/3 (12.5/18, 13/18, 13.5/19), starterRow, introBox, introLine1/2, bandRow, bandSeg, bandLabel, skip (pill min-w 64, h 44, inner 32, px 14, rounded-full), closeLayer (box class by reference to REPORT_PAGE_LAYOUT.box, so shadow-report-card stays at 7), closeHead, closeNum, closeNumOff (opacity-45), closeBrand, closeWord.
- closeLock (bg-report-sky, existing token; the report is Daylight only, RR-0545); no new hex twin.
- listClip becomes height by style from listHOf.

2.12 Layout (trap 12)
- Width under 375: SIZE narrow 0.92 on text sizes (T6). Bubble width min(292/304/316, 100%-48).
- Tablet: the bubble keeps its max width and the closing layer the page max width (box class).
- Large text never adds lines (RR-1198): the word, the address and the count words cut above 1; the list goes to 2 rows on short phones.

2.13 Story-end readers and moved symbols (grep of STORY_MS, STORY_END_MS, storyOver, elapsedAt and every deleted helper, key and testID over mobile/__tests__ and src/tests)
| Reader | Moves? | Commit |
|---|---|---|
| buildFrame.ts:54-59 marks() | no; keeps 39,790 | n/a |
| buildFrame.ts:114, :116, :118 STORY_END_MS, elapsedAt, storyOver | yes, CLOSE_AT | C5 |
| buildFrame.ts:395 stillFrameOf | yes, frameOf(HOLD_AT) with no cover | C4 |
| buildFrame.ts:405 comment | yes | C5 |
| BuildAnimation.tsx:11 comment, :143, :169, :173 | yes; the loop runs on through closeFrameOf from closeStart | C5 |
| useParcelLookup.ts:179, :182, :285 comments, :287 | yes, CLOSE_AT | C5 |
| buildScene.ts:251 engine marks | no; engine (web landing, engineParity) | n/a |
| buildScene.logic :71, :74 | no | n/a |
| useParcelLookup.test :362-380 | S re-pinned to CLOSE_AT; :380 marks().STORY_MS 39790 stays true | C5 |
| buildFrame.logic F1 (:76-81) | yes, CLOSE_AT | C5 |
| buildFrame.logic F15 (:225-231) | :226 stays true; CLOSE_AT below SEMI_CONTINUE_WAIT_MS added; STILL_FRAME cover lines removed | C4 |
| buildFrame.logic F27 (:391) | re-pointed to CLOSE_AT-100 | C4 |
| buildFrame.logic F8 (:142-144), F11 (:197), F23, F28 (:389), F28 (:415), F29, F30, F31 | cover lines deleted or re-pointed | C4 |
| buildFrame.logic F4-F8 alert lines, F12, F13, F14, F20 | re-pointed to the one landed state and Not yet evaluated | C3b |
| buildFrame.logic F24, F21 | F24 to 3 rows; F21 re-run, it reads the still list only and stays | C3a |
| buildFrame.logic F10 | re-pinned | C4 |
| buildAnimation.behaviour BA2, BA2b | re-pointed to the Reduce Motion stage and still list | C4 |
| buildAnimation.behaviour BA4, BA6 | re-pointed to the landed state (D3) | C3b |
| buildAnimation.behaviour BA7 (:173 allowed xml with thumbXmls) | thumbXmls leaves the allowed set | C4 |
| buildAnimation.behaviour BA8, BA10 | BA8: no frame after the closing ends; BA10: the stage draws one press, the closing's View report | C5 |
| buildAnimation.behaviour BA9, BA14 | BA9 cover lines removed; BA14 deleted at C4; its brand line assertion moves to T14 at C5 | C4 |
| buildAnimation.behaviour BA11, BA27 | list window rows | C3a |
| buildAnimation.behaviour BA16, BA16b, BA17, BA18, BA19, BA20, BA21, BA21b, BA22, BA28 | deleted with the cover (BA20 replaced by T27) | C4 |
| buildAnimation.behaviour BA25 (:509-515 stillFrameOf spy, build-cover width) | spy re-pointed, cover width line removed | C4 |
| buildAnimation.behaviour BA23 (:480 BUILD_STAGE.cover.wordmark) | no; the member stays | n/a |
| reportChecked W1 (:444-451 report-ready-mark, :438 STORY_MS) | re-pointed to the closing's brand line and CLOSE_AT | C5 |
| reportChecked W2, W3, W17b, W18 | STORY_MS to CLOSE_AT | C5 |
| reportChecked W4 (:483, :487), W4b (:500) | only the coverCellsOf lines go; the storyRowsOf pins stay by id | C4 |
| reportChecked W17 (:605 build-cover) | re-pointed to build-still-list and the stage node | C4 |
| buildFrame.property :29, :51, :58-61 | reads STORY_END_MS by name; title words only | C5 |
| buildFrame.property task-510 case (:83-93) | coverPlaceOf and stillStageHOf parts removed; roomOf and stageGrowOf parts kept | C4 |
| report-colours :116 comment | loadCover named as gone; count 7 stays | C4 |
| web-landing.ui, engineParity, report-page.ui, reportScreens.golden glance and cover | no; they read the web landing, the engine or the page cover | n/a |
What the user sees, 35,300 to 39,790 ms:
- Today: the hold ends at 35,300; the neighbours fade, the model flips into the cover, the eight option cells settle by about 36,870 and hold; at 39,790 storyDone turns true and the end-area View report appears (page in).
- After: at 35,300 the closing starts; the bubble fades (360 ms), the house reframes over 900 ms (governed), the layer grows over govT, and the box shows the brand line, the ready line, the headline, the three counts, View report and the dates line; View report is pressable from the closing start, about 4.5 s earlier than today. With the page out, the end frame holds with no button until the page arrives or the 60 s give-up.

3. KNOWN TRAPS
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, each count moves in one commit only (section 7), each with a prior-pin comment
2: applies, mobile/src/generated/surfaces/mobile_parcel_detail.json is on the Files line with its writer and check (section 8)
3: applies, commit messages carry the task id and plain words, with no M-n or FE token (section 6)
4: applies, every cite was re-read at 3dfff7973 (code identical to 144e879b3); the lane re-reads after each board merge
5: not applicable, report-page.json and its loader rows are not edited; the emit shape check only reads them so no page golden moves
6: not applicable, no new component file is added; every node is drawn inside BuildAnimation.tsx from COMPONENTS
7: applies, red tests and count pins were found by grep and are listed in section 7 and 2.13
8: applies, skipped from useReportScreen and reportClock, counts from story.page?.counts, reduceMotion from the hook, the size class from useWindowDimensions
9: applies, the golden copies under mobile/__tests__/fixtures/surfaces are written by emit-mobile-surfaces.mjs and do not move
10: applies, the Files line is written once in the Description, before C0
11: applies, the review-fix record is written once, last, in the one fix commit
12: applies, the width under 375 and the tablet width are covered in 2.12, T6 and T41
13: applies, every new word is the mock LABELS text named by key in 2.2; there is no placeholder copy
14: applies, FE-44, FE-45, FE-47 and FE-48 (OWED) are carried in words; the task-126 lines of the hook are kept
15: applies, the McAdopt standard is answered whole in sections 10 and 11

4. FAILURE PATHS
null: applies, counts null or absent (story.page?.counts ?? null) gives a closing with no number row; an empty latched address gives no starter address node (T12, T15)
link expired: not applicable, the loader reads no signed link or expiring address; the page read is the existing hook's own request
request fails: applies, reportScreenState gives error and the host error branch is drawn; before the page the stage holds frameOf(CLOSE_AT) until the 60 s give-up (REPORT_GIVE_UP_MS) shows the error state (T39)
row absent: applies, a bad loader row throws in emit and loaderOf returns []; absent Trade keys give no word node; a count of 0 draws 0 with no chip (T20, T21, T42, T16)
user not entitled: not applicable, the stage runs only on the entitled report route behind MaxbldAppGate, which this card does not touch
Reduce Motion: applies, the house at rest, the still list of 19 rows and the end-area View report; no Skip, closing, intro or band (T27)
read error: applies, a throw inside frameOf or closeFrameOf calls onFailed once and shows the existing error state (BA1b form, T28)
- Skip with the page out: screen holding; the stage holds frameOf(CLOSE_AT) with the holding end area until the page arrives (T11, T12).
- The checked view without skip fails schema validation (schemas.ts:498), so checked is null and no stage is staged; the Skip predicate is never reached with skip absent.

5. TESTS (red before means against the head; green after means after its commit)
| T | File | Name | Asserts | Red before / planted change that turns it red |
|---|---|---|---|---|
| T1 | buildFrame.logic | closing frame at 0 ms | closeFrameOf(0): bubble 1, list 1, band label Complete, reframe x 0 | Red: no closeFrameOf. Plant: bubbleOut read as 0 |
| T2 | buildFrame.logic | closing frame at 900 ms | bubble 0, list 0, reframe done (governed f >= 1, exactly 900 ungoverned) | Red: no export. Plant: reframe read from grow |
| T3 | buildFrame.logic | closing frame at 1200 ms | grow y between H0 and the top at the govT share, band fading, done false while govT > 1200 | Red: no export. Plant: grow ungoverned |
| T4 | buildFrame.logic | word plan | wordsOf on the real plan: gaps in [1000, 2000] except the held last; never the previous word; starts S.pre then S.step[0]; S.last holds past the last tick | Red: no wordsOf. Plant: remove the no-repeat swap |
| T5 | buildFrame.logic | word cross-fade | wordAt at word start q 0, +75 q 0.5, +150 q 1; prev is the previous word | Plant: fade read as each |
| T6 | buildAnimation.behaviour | bubble sizes | heights 700, 800, 950 give label1, label2, label3 and word fonts 12.5/13/13.5; the label and word text sizes x0.92 at width 360 | Red: one class. Plant: 900 changed to 901 |
| T7 | buildAnimation.behaviour | starter state | before Option 1: MapPin, address, count rolling to 4,356 by-laws; a long address with city at width 320 and fontScale 2 stays one line cut; the address does not swap when the page's address arrives | Red: label null. Plant: drop the latch ref |
| T8 | buildFrame.logic | list rows | listRowsOf(650,1)=0, (760,1.5)=2, (760,1)=3, (900,1.5)=3; listHOf = rows*28+18 | Red: no export. Plant: 1.45 to 1.5 |
| T9 | buildAnimation.behaviour | list window 3/2/0 | window height 102/74, no window node and no throw at h 650; at 3 and 2 rows the newest ticking row has y + rowH within the window at every 100 ms from list start to list.end plus beat | Red: 186. Plant: offset counts 6 rows |
| T10 | reportPage.behaviour | Skip before the first frame | press report-skip before any frame: frameOf(CLOSE_AT) drawn, storyDone true, no throw | Red: no report-skip. Plant: skip guarded on a drawn frame |
| T11 | reportPage.behaviour | Skip through reportScreenState | at elapsedMs 12,000 with min_ms 23,000: screen ready with the page in, holding with it out; with no Skip, checking until min_ms; the pill is gone at once on press | Plant: drop the linesFull or skipped argument |
| T12 | reportPage.behaviour | Skip with the page not in | the end frame holds, no closing, no View report, the host does not throw with story.page absent; the closing starts when the page arrives | Plant: read story.page.counts without ?. |
| T13 | reportPage.behaviour | Skip after after_ms only | no report-skip before checked.skip.after_ms; present after; gone at CLOSE_AT | Plant: after_ms ignored |
| T14 | reportPage.behaviour | exactly one View report | in the closing, report-open has length 1, its press calls onOpen once; the dates line sits under it; the brand line draws wordmarkParts and markXmlOf and build.report_name; report-open has no ancestor accessible with role image and none that hides elements | Red: 0 in the stage. Plant: closing inside the stage node |
| T15 | buildAnimation.behaviour | counts zero, integer and missing | counts 0, 9 and 15 drawn as their text with no grouping; counts null or absent draws no number row, headline and button still drawn | Plant: hide zero counts |
| T16 | buildAnimation.behaviour | lock marks and vacant lot | a count above 0 locked: closeNumOff, Icon Lock, Locked, spoken house.form_h; vacant 0 locked true and 0 locked false: 0 dimmed, no chip, no spoken reason; Renovate unlocked: no chip in the default kind | Plant: lock without the zero test |
| T17 | buildAnimation.behaviour | intro and band | intro kids fade in at i*140; hidden at 3400; band segments The lot / The by-laws / Options · pct% complete; Complete at the closing | Red: none. Plant: intro end read as out |
| T18 | buildAnimation.behaviour | word row fit | at fontScale 1 the word Text has adjustsFontSizeToFit and minimumFontScale minPx over the class base; at fontScale 2 numberOfLines 1 and no shrink; the longest word at 320 and 430 for classes 1, 2, 3 | Plant: adjustsFontSizeToFit above 1 |
| T19 | build-animation-content | BC2 re-pin | the want list gains the 24 build keys (prior-pin comment) | Red: keys absent |
| T20 | build-animation-content | emit shape planted bad row | buildOutputs over a planted loader row {key: 7} or 7 rows throws with the index | Red: Array.isArray only. Plant: remove the check |
| T21 | reportPage.behaviour | loaderOf bad row | a planted bad row gives [] and no list | Plant: drop the shape test |
| T22 | reportPage.behaviour | T2 and slice re-pins | STORY_CONTENT_KEYS = the PRIOR 57 + 24 (81), prior-pin comment; T2's title counts updated; SHELL_CONTENT_KEYS 5; the :212-215 slice pin re-derived | Red: 57 |
| T23 | buildScene.logic | marks kept, group pin | :71 still 39790; S9 unchanged and green with the new phone groups (it types no number of BUILD_TIMING outside the port) | Plant: change marks() |
| T24 | useParcelLookup.test | storyDone at CLOSE_AT | storyDone flips at 35,300 (prior pin STORY_MS 39790 in the comment); skipped makes it true at once | Red: 39790 |
| T25 | reportChecked.behaviour | story ticks and cover readers | W1, W2, W3, W17b, W18 use CLOSE_AT; W1's ready mark re-pointed to the closing brand line; W4 and W4b lose only their coverCellsOf lines and keep the storyRowsOf pins; W17 reads build-still-list and the stage node; C2 kept (no story, no Skip); prior-pin comments | Plant: storyDoneOf back to STORY_MS |
| T26 | buildAnimation.behaviour | cover deleted, kept parts | no cover testIDs; cellThumb and readyMark still in BUILD_STAGE_LAYOUT; markXmlOf and wordmarkParts exported | Plant: delete wordmarkParts |
| T27 | buildAnimation.behaviour | Reduce Motion | no frame requested, no report-skip, no closing, intro or band; the stage node draws the model (no label, no cover testID); still scroll maxHeight room; 19 rows; end-area View report | Plant: closing drawn under reduceMotion |
| T28 | buildAnimation.behaviour | throw in the closing | closeFrameOf throwing calls onFailed once | Plant: no try |
| T29 | surfaceRenderer.smoke | skip action | {action skip} calls actions.skip; with no skip in actions nothing throws | Red: unknown action |
| T30 | reportScreens.golden | backProps default off | backProps(a,b,c) toStrictEqual backProps(a,b,c,false) for every golden call; git diff --exit-code src/tests/fixtures/report-page/ empty after the emit run | Plant: default true |
| T31 | report-colours | count 7 kept | the :117 pin of 7 stays; the closing class is by reference | Plant: the literal copied into closeLayer |
| T32 | buildFrame.property | properties | elapsedAt within 0..CLOSE_AT; closeFrameOf opacities in [0,1]; wordsOf gaps within word.min and word.max except the held last, never the same word twice running; listRowsOf in {0, 2, 3}, 0 only below noListBelowH, never more rows as the height falls; listHOf = rows times rowH plus pad | Plant: clamp removed |
| T33 | buildFrame.logic | cover and list re-pins | F15, F23, F24, F27, F28 (both), F29, F30, F31, F8 cover lines, F11 thumb line as in 2.13 (prior-pin comments) | Red at C3a/C4 |
| T34 | buildFrame.logic | F10 re-pinned at C4 | typedIn equals the value read from the final text (prior [0.5, 0.7, 0.3, 0.35, 0.7, 0.3]); F10b unchanged | Plant: type 0.45 in buildFrame |
| T35 | buildFrame.logic | settleBeat fits | assert only; HOLD_MS already adds list.beat, so last landing plus close.settleBeat is at or before CLOSE_AT; if red the lane fixes the one formula in marks() or reports under E2 | Plant: settleBeat 2000 |
| T36 | buildAnimation.behaviour (C3b) | size row as the mock | after a landing: digits, unit and word only, no Max Build text, no tick, no Achieved; a pending option and a row arriving after the landing read Not yet evaluated, then the late row's digits; build.achieved and build.max stay in the slice, undrawn | Red: Achieved drawn today (BA4, BA6). Plant: restore the Achieved node |
| T37 | buildAnimation.behaviour | default kind | the main closing (kind locked by default) draws Locked once and Unlocked nowhere | Plant: default kind unlocked |
| T38 | buildAnimation.behaviour | both closing kinds | the unlocked kind draws Unlocked once, no Locked chip, no Lock icon, numbers not dimmed, spoken number, word, Unlocked; the locked kind as T16 | Red: no kind. Plant: CLOSE_KINDS rows swapped |
| T39 | buildAnimation.behaviour | closing clock | a page at 45 s plays the 360, 700 and 900 ms motions from that moment (tc 0 at first draw); a clock set back gives no negative tc; unmount draws no frame; the hold ends at the 60 s give-up | Plant: tc from the pick mark |
| T40 | useParcelLookup.test | Skip survives reopening | reportClock.skip(id) then a remount on the same mark starts skipped and takes the closing path; end(id) and reset() clear it | Plant: skipped as plain state |
| T41 | buildAnimation.behaviour | count word width | Renovate Existing with Locked at 320 for fontScale 1 (2 lines), 1.3 and 2 (1 line, cut): the chip sits under the word and the column never widens; closeHead and closeNum x0.92 at width 360 | Plant: numberOfLines removed |
| T42 | buildAnimation.behaviour | Trade keys absent | with the 14 keys absent wordsOf returns [], no word node is drawn and nothing throws | Plant: index empty words |

6. COMMITS (each leaves the phone suite green; sizes are expected review-diff bytes, calibrated)
| C | Content | Paths | Tests | Size | Running |
|---|---|---|---|---|---|
| C0 | prereg, panel record, review context | prereg-MF-159-1.json, docs/reports/panels/MF-159.json, docs/reports/reviews/task-572/context-r1.md | none | 8,000 | 8,000 |
| C1 | tables, 25 words, emit shape check, binding keys and loaderOf, slice | constants/buildAnimation.ts, content file, emit, slice, ReportBinding.tsx, tests | T19-T23 | 39,000 | 47,000 |
| C2 | pure frame functions (word, size, rows, starter, intro, band, close with kinds; CLOSE_AT not yet read by the hook), barred-marker grep | buildFrame.ts, buildFrame.logic, property | T1-T5, T8, T32, T35 | 60,500 | 107,500 |
| C3a | stage drawing: sizes, starter latch, word row fit, intro, band, list rows and offset | BuildAnimation.tsx, reportPage.ts, buildFrame.ts, behaviour tests | T6, T7, T9, T17, T18, T42, T33 part | 48,500 | 156,000 |
| C3b | the tick, Achieved forms and Max Build label leave the bubble; one landed state (own commit, undo by reverting it) | BuildAnimation.tsx, buildFrame.ts, buildAnimation.behaviour, buildFrame.logic, red-evidence | T36; C3b rows of section 7 | 10,500 | 166,500 |
| C4 | cover deletion; Reduce Motion stage; F10 re-pin | BuildAnimation.tsx, buildFrame.ts, constants, reportPage.ts, tests | T26, T27, T33, T34, T25 cover part | 34,500 | 201,000 |
| C5 | closing whole: node, kinds, clock, a11y, dates line, one-button rule, counts and vacant states, CLOSE_AT end | BuildAnimation.tsx, ReportPageHost.tsx, useParcelLookup.ts, route, reportPage.ts, ReportBinding.tsx comment, tests | T14-T16, T24, T25, T28, T31, T37, T38, T39, T41 | 65,000 | 266,000 |
| C6 | Skip whole: action, backProps param, host pill, hook skip and reportClock, route linesFull | SurfaceRenderer.tsx, ReportBinding.tsx, ReportPageHost.tsx, useParcelLookup.ts, route, tests | T10-T13, T29, T30, T40 | 36,500 | 302,500 |
| fix | the one review-fix commit plus evidence | covered paths + red-evidence | per findings | 12,000 | 314,500 |
- Registered lines, re-priced once at registration before the plan (Scope-Grounder-H5, RR-1238): expected 285,000, stop-and-report 315,000, stop 345,000; the ceiling is RR-1270 item 1, about 350,000. They are not changed after the plan.
- After this fold the plan's expected total is 314,500: 29,500 above the registered expected and 500 under stop-and-report. If the running total passes 315,000 the lane reports under E2 and goes on; it does not split and does not ask.
- After every commit, compare the running total with 315,000 (stop and report) and 345,000 (stop).
- Clean stop-and-report points: after C4 (the loader without the closing), after C5 (task-537 can start, the closing with its kinds is whole), and after C6.
- The closing and Skip each land as one commit; the tick and Achieved deletion is its own commit (C3b).

7. RE-PINS FOUND BY GREP (each with a prior-pin comment)
| Pin | Where | Commit |
|---|---|---|
| BC2 want list (+24 build keys) | build-animation-content.logic :49-56 | C1 |
| T2 57 to 81 and its title counts | reportPage.behaviour :1420-1450 | C1 |
| slice pin (SCREEN_CONTENT_KEYS +25) | reportPage.behaviour :212-215 | C1 |
| list rows: F24, BA11, BA27 | buildFrame.logic, buildAnimation.behaviour | C3a |
| bubble forms: F4-F8, F12-F14, F20, BA4, BA6 (re-pointed to the one landed state and Not yet evaluated) | buildFrame.logic, buildAnimation.behaviour | C3b |
| cover parts: BA2, BA2b, BA7, BA9, BA14, BA16-BA22, BA25, BA28; F8 cover lines, F11 :197, F15, F23, F27, F28 twice, F29-F31; property task-510 case | buildAnimation.behaviour, buildFrame.logic, buildFrame.property | C4 |
| F10 typedIn pin | buildFrame.logic :171 | C4 |
| W4, W4b coverCellsOf lines; W17 build-cover | reportChecked | C4 |
| story end: F1, BA8, BA10; W1, W2, W3, W17b, W18 | buildFrame.logic, buildAnimation.behaviour, reportChecked | C5 |
| STORY_MS storyDone | useParcelLookup.test :362-380 | C5 |
Kept unchanged: buildScene.logic :71 marks() and S9 (reads ENGINE_NUMBERS); BC5; BA23; F21; report-colours :117; C2 :154; non-null pins (ReportBinding 5, useParcelLookup 1).

8. GENERATED FILES
| File | Writer | Check |
|---|---|---|
| mobile/src/generated/surfaces/mobile_parcel_detail.json | node scripts/surfaces/emit-mobile-surfaces.mjs --write | node scripts/surfaces/emit-mobile-surfaces.mjs --check |
- After each run: the changed-line check git diff --stat -- mobile/src/generated/surfaces/ mobile/__tests__/fixtures/surfaces/; expected only this slice (the input_sha line plus 25 content lines); output kept in docs/reports/red-evidence/MF-159/.
- 00_system_map.md: not changed, no new test file.

9. CHECK BY NAME AND READERS
- 00_system_map.md: not changed, no test file is added.
- surface-rule-map.json and Spec 136: not changed, both are generated from Spec 135 FE rows and no row is edited.
- 127-surface-registry.md: not changed, it reads the census and surface.schema.json, not content files.
- Report page goldens and props goldens: not changed. backProps' 4th parameter defaults off, proven by T30.
- Landing sample: not changed, there is no server or report-page.json edit.
- web-landing.ui.test.tsx and engineParity: not changed, ENGINE_RAW and the engine are untouched.
- engine-port-record.json, engineParity.logic.test.ts and scratch-mocks-not-in-repo.logic.test.ts: not changed, the record covers the v29 engine, motion and settings files, not v34 loader text; the C2 grep keeps every barred marker out.
- non-null-assertion-comment.logic.test.ts: not changed, no non-null assertion is added.
- report-no-maths: not changed; it scans BuildAnimation, the host and ReportBinding as binding modules (bindings.json); every number stays in buildFrame; the lane confirms the scan stays clean after the alertNode trim.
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
- The vacant-lot and integer count states are inline inputs in buildAnimation.behaviour (on the line); no new response fixture is added.

10. CHECKLIST A TO F (RR-1242; every item of the standard's section 4 by its id, the section that meets it, a result line)
- A1 Size at registration: result: done 04:53 (CHECKLIST-RESULTS.txt); re-priced once at registration before the plan by Scope-Grounder-H5 to expected 285,000, stop-and-report 315,000, stop 345,000 (ceiling RR-1270 item 1); not changed after the plan (RR-1238); after this fold the plan expects 314,500 (section 6).
- A2 Every file and reader gathered first: result: done 05:08 on the ruled Files line (26 paths), plan-readers exit 0, 1,965 reader lines (A2-READERS-ruled.out); re-run on this plan's Files line and section 9 block: unexplained 0.
- A3 Ids claimed and confirmed free: result: done; MF-159 and round-300 in the ids ledger; no prereg-MF-159-k.json and no panels/MF-159.json at the head; no FE row claimed (Q10).
- A4 Choices settled, grounder first: result: done; scope ruling, re-ruling, size and Achieved ruling, design rulings D1 to D16; card text applied at 144e879b3 (RR-1337).
- A5 Spec 137 section 7.6 texts: result: the Known traps sha a3e9643dc17f matches the printed brief; the orchestrator confirms at save that no 7.6 text landed between.
- B1 Not-changed readers traced by reading: result: done; 50 lines in section 9 plus the named not-changed files; folder lines only where one reason holds.
- B2 Generators: result: section 8; one generator with --write, --check and the changed-line check; an off-list write is restored and named.
- B3 Files line: result: plain paths, the generated slice included, 26 paths, unchanged by this fold; no system map and no queue file.
- B4 Id row, test and red evidence in one commit; id left out of the message: result: no register row (Q10); red evidence per commit; no M-n or FE token in messages.
- B5 Size by group with the registration figures and the stop: result: section 6; registered 285,000 / 315,000 / 345,000; plan 314,500; no split.
- B6 Database steps: result: none (Database line).
- B7 Known traps and failure-path block in the tool's form: result: sections 3 and 4.
- B8 No cite of the queue file or a card file: result: none.
- B9 Prereg rules RULED, OWED named in words: result: done (section 0.2).
- B10 Migration refresh: result: not applicable, no migration.
- C1 Lens prompt measured, bound set once: result: done by the orchestrator before the review run (ten lens files ruled by the grounder).
- C2 plan-readers, then the plan-prep dry run: result: done; plan-readers unexplained 0; dry run and real run made by the orchestrator.
- C3 Seats asked as in section 3: result: done; integration (backward and forward, all files and tests that read what the plan moves), reality-check and regression seats in docs/reports/reviews/task-572/.
- C4 The grounder rules every finding before any fold: result: done; Plan-Grounder-R4, 73 findings, 55 CONFIRMED, 18 REJECTED, plus design rulings D1 to D16.
- C5 One planner fold, replacing text; plan length before and after: result: done; this v2 is the one fold, replacing text; before 54,924 bytes (PLAN-572-v1b), after in the planner's CHECKS line.
- C6 A plan edit wipes the review block: result: noted for the orchestrator; the post step runs again after this fold.
- D1 Queue row committed before the grounder's final re-issue and fold check: result: the orchestrator's step.
- D2 Card notes before the fold check: result: the fold's dated note (CARD TEXT) goes on before the fold check.
- D3 Fold check and re-issue; save by dry run then save; plan-prep commit dry run then real: result: the orchestrator's step.
- D4 Name scan of the brief text: result: the orchestrator's step.
- D5 Launch dry run, launch, one Agent call with the BRIEF-FILE line, one Task trailer per card touched: result: the orchestrator's step; one card (task-572).
- E1 NEXT.md checklist and a wide related test run at the first edit: result: section 12, steps 1 and 2.
- E2 Off-list path, size over the stop or a contradiction: result: a grounder rules, the lane goes on, not asked (section 6, section 12 step 5).
- E3 Station before the output review; reviewer file committed before any fix: result: section 12, steps 7 and 9.
- E4 Reviewer brief with the close rules in full; a re-issued record takes the next number: result: section 12, step 9.
- E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line: result: section 12, step 11.
- E6 No board write after the push line until he has pushed: result: section 12, step 12.
- F1 Counts from the file, result lines, unverified marked: result: every count came from a file read or a command; reds are asserted from code reading and unverified until the lane runs them (section 15).

11. M1 TO M7 (by id, as the standard's section 5 and card acceptance lines 1 to 7 carry them)
- M1: met. Trap 15 in section 3; standard section 2 rules applied: rule 2 (cut text at 200 %, no added line: word, address and count words cut, 2 list rows on short phones), rule 4 (existing components, M5), rule 5 (no maths in the UI: F10, report-no-maths, the count drawn as the server's integer), rule 6 (Not yet evaluated, never 0: size row after the landing), rule 10 (a visible state for each failure, section 4), rule 11 (nothing cut, no split, section 6). Departures in section 14.
- M2: not applicable; ruled not applicable for this card (acceptance 2); no comparison step.
- M3: met by two plan steps: section 12 step 2 and step 11 run node scripts/analysis/report-schema.mjs --check, green, kept as m3-first.txt and m3-close.txt. RS-13 strict applies to every option in accepted; accepted is [] (report-page.json:684) and this card adds no option, so it holds vacuously. RS-14 PASS at both steps; no binding of the 12 standard elements is added.
- M4: met.
| Shown | Source | If absent |
|---|---|---|
| count number (three) | counts[].count, the server's integer (ReportBinding.tsx:54-58; counts.ts), drawn as its text with no UI grouping | no number row |
| count word | counts[].word, page-text key the server fills | no number row |
| lock | counts[].locked (FE-75); chip word build.close.locked or build.close.unlocked by kind (page text, Q4); spoken reason house.form_h | a count of 0: no chip |
| Skip text | checked.skip.text, server checked view (schemas.ts:498 requires it) | checked view null: no stage |
| Skip spoken label | shell.skip_loading_animation (page text, Q4) | the visible text names the node |
| View report | checked.open.text, server checked view | existing end-area rule |
| ready line | checked.summary (server text, Your report is ready. in report-presentation.json) | no node when the server sends none, a sentence is never invented |
| headline | build.now_s_yours_explore (page text, Q4) | always drawn |
| dates line | checked.dates.text, server checked view (RR-0576) | no node |
| starter address | texts.address, the page's address as bound today, latched once (task-510 BA22) | no address node |
| starter figure 4,356 and unit | BUILD_LIST regulations n (constants/buildAnimation.ts:120), a table constant, not a stored value; unit build.bubble.start.unit (page text); a fixed illustrative figure, not the live rule count, the same as the check list's regulations row (RR-0601 to RR-0603, RR-0770) | no count node, never 0 |
| size digits and unit | alertOf's roll to the lot figure or the option sample (RR-0668, R2); unit build.unit (field table, manifest :188) | build.not_evaluated after the landing (field table, manifest :187) |
| band words | build.lot, build.laws, build.bar.options, build.complete (page text, Q4); pct made in buildFrame | no label |
| intro words | build.watch_lot_become_options, build.then_tap_explore, build.a11y | no node |
| working words | the 14 Trade keys (page text, re-ruling) | no word node |
  - FE-05 allows the 4,356 figure: it is table data rolled in buildFrame.ts as listAt does today; no component types it. No literal text or number is added to a binding.
- M5: met at close; git diff --numstat over mobile/src, src/lib and src/components in the close record. Deleted: the cover tree, the cover helpers, the cover keys and most of the BUILD_STAGE cover block, the tick, the Achieved forms and the Max Build label of the bubble. Reused: COMPONENTS, ICONS MapPin and Lock, planOf, listAt, titleAt, prog, eOut, alertOf's roll, MOTION, SIZE, ENGINE_SIZES, markXmlOf, wordmarkParts, readyParts, roomOf, stageGrowOf, stillFrameOf, storyWordsOf, backProps, reportClock, the dates node form, the heart action pattern, the box class and bg-report-sky by reference, cellThumb, readyMark. src/lib and src/components unchanged.
- M6: met; the integration, reality-check and regression seat answers are on record as finding lines (docs/reports/reviews/task-572/) and ruled by Plan-Grounder-R4; this fold carries every CONFIRMED finding (TRIAGE).
- M7: met. No mock page file, scene, trial data or sample value (Q11, RR-1287). The 25 words are LABELS rows with app null and enter as page text under the mock's keys (scope ruling Q4: standard section 1, RR-1263 item 7, RR-1292, RR-1200, RR-1191); none is a mock_only manifest row. The renovation headline and button words are not added (task-537). Every node is an existing component (RR-1329).

12. LANE PROCESS (in order)
1. ai-env-check; read the card and this plan; copy checklist A to F into NEXT.md and tick it in order (E1).
2. First step: node scripts/analysis/report-schema.mjs --check green with RS-14 PASS, kept as m3-first.txt (M3); a wide related test run at the first edit (E1).
3. Stage nothing before a board merge. C0 is committed alone (records only) and lands on the board by a board merge before any code commit.
4. C1, C2, C3a, C3b, C4, C5, C6 in order. For each: the test red at the parent; the red output in docs/reports/red-evidence/MF-159/cN-*.txt; the code; the generator, its --check and the changed-line check (section 8); green; commit with the Task trailer; the running total against 315,000 and 345,000.
5. Clean stop-and-report points after C4, C5 and C6. Over a line, an off-list path or a contradiction: a grounder rules and the lane goes on (E2).
6. Before the station, a self-skeptical PASS or FAIL list of 5 to 10 items against the diff in NEXT.md.
7. The station suite on the lane head writes STATION.pass before any review input (E3).
8. Review inputs (context file, reviewer brief with the close rules in full and the fix commit's files from git) after the station; from then on no commit under a covered path except the one fix commit.
9. Output review by one separate reviewer, whose file is committed before any fix (E3, E4); review-fix evidence in the one fix commit, then a signed fix check and a station re-run; a re-issued record takes the next number.
10. The operator's phone walk (section 13) is requested with the review result.
11. Close: report-schema.mjs --check green again (m3-close.txt); the M5 numstat; answer task-545 acceptance lines 5 to 11 not applicable, citing task-572, in the close record; fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line (E5); --allow-ref-move only when the only moves are board records commits and the lane's own.
12. After the push line, no board write until the operator has pushed (E6).

13. OPERATOR-ONLY AND OPEN
- The phone walk of the loader, Skip and the closing is operator-only (owner task-572 at lane close): three heights, 200 % text, Reduce Motion, a count word cut to three letters or fewer at 320 (T41), the starter address cut.
- The lane at close owns the step answer task-545 acceptance lines 5 to 11 not applicable (acceptance 8: this card deletes Mock 10's last screen).
- Open items, with owners:
  - the opening's governed camera: task-565 with task-568;
  - task-537 passes the unlocked kind and adds the renovation headline and button words;
  - the reno band word build.bar.house: task-537;
  - FE-44/45/47/48 OWED: their Spec 135 rows;
  - deleting build.achieved, build.max and build.cover_max (kept, not drawn): a later card with its own ruling.

14. CONFLICTS (each departure with its undo)
1. Size: registered 285,000 / 315,000 / 345,000 (re-priced once before the plan, RR-1238); the plan now expects 314,500; the lane reports under E2 at 315,000 and goes on. Undo: none after the plan; the grounded raise route only.
2. Story end: marks() keeps 39,790 (buildScene.logic :71) while the hook's end moves to CLOSE_AT 35,300 (mock :8169-8173, :8216); every reader is in 2.13. Undo: storyDoneOf back to marks().STORY_MS.
3. Acceptance 18's tail: ruled by the plan grounder: the word at text scale above 1 stays on the size line and is cut with an ellipsis where it does not fit (mock handling 1, :1992-1993; RR-1198). Undo: draw the word on its own full-width line at scale above 1 (about +1,200 bytes).
4. MOTION governs the closing reframe and the layer's grow, as the mock's govT does (mock :8445, :8448-8459), against item 5's reframe only. Undo: the grow fixed at close.grow 700 and T3 loses its governed case.
5. The kind parameter and the Unlocked chip are built now (D9, acceptance 12, task-537's note). Undo: remove the kind argument; the default draws the main closing (about 4,500 bytes).
6. Skip bypasses min_ms on the Skip path only (D1, RR-1163 and RR-1166 over RR-0176's minimum; the page must still be in). Undo: drop the linesFull or skipped argument.
7. After the landing the size row reads Not yet evaluated for a row not yet in, then the late row's digits (D3); the mock has no such state. Undo: restore the late form from C3b's revert.
8. The tick, Achieved forms and Max Build label leave the bubble (size and Achieved ruling; RR-1175 over RR-1164). Undo: revert C3b.
9. The dates line is drawn in the closing under View report (D7, RR-0576); the mock's closing draws none; the ready line and its mark are retired, the closing's brand line meets RR-1132. Undo: delete the dates node.
10. No fade on the Skip pill (D8); the mock fades it over 220 ms (:8413). Undo: pass an opacity to the host and add the transition class with skipOut 220.
11. The word fits by adjustsFontSizeToFit at scale 1 or less (D14) where the mock measures scrollWidth (:8024). Undo: an onLayout measure plus a pure shrink function.
12. build.cover_max, build.max and build.achieved stay undrawn (D11). Undo: delete the keys with their slice entries and pins (57 to 80 for cover_max).
13. A count of 0 draws no Locked chip (D13); the mock's lockedLi draws it on any count. Undo: draw the chip on 0.
14. Count words wrap to two lines at text scale 1 or less and cut above 1; the starter address is cut to one line (D12). Undo: numberOfLines 1 at all scales.
15. The 4,356 figure is fixed and illustrative (D15, RR-0770). Undo: bind it to a page-table count (a server change, not this card).
16. Reduce Motion shows the house at rest from frameOf(HOLD_AT) (D5). Undo: no stage under Reduce Motion, list only.
17. Acceptance 8 (task-545 lines 5 to 11) is met by this card's cover deletion; owner task-572, the close step of section 12 step 11.
18. The closing button reads View report (checked.open); the mock says View interactive report. The app text stays.
19. RR-0176 No Skip still stands for a lot with no story (C2 :154 kept); it is superseded on the story stage by RR-1163 and RR-1166.

15. NOTES (the dated notes on the card and what stays unverified)
- Dated notes on the card: the scope ruling and re-ruling (Scope-Grounder-H5), the size and Achieved ruling, and this fold's note (acceptance 18 reading, item 5 reading, Skip, the late size row, Reduce Motion, the dates line, the pill, the kinds, the vacant 0, the count words, the address, the 4,356 figure).
- Unverified: no test was run; reds are asserted from code reading. adjustsFontSizeToFit in a flex row on iOS and Android is unrun (T18; undo in section 14). The post-fold F10 value is read from the final text at C4. Whether a vacant lot's owner row sets house_details_entered (T16 covers both values).

Plan review round 1: 55 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-572/GROUNDER-PLAN.md; triage docs/reports/reviews/task-572/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded The Unlocked chip is
plan-compliance-inc-1#4 MED folded 14. CONFLICTS (each
plan-compliance-mobile-90#2 HIGH folded The closing node and
plan-compliance-mobile-90#3 MED folded MOTION governs the c
plan-compliance-mobile-98#2 HIGH folded CLOSE_KINDS (D9): lo
plan-compliance-mobile-98#3 MED folded 15. NOTES (the dated
plan-compliance-mobile-99#2 HIGH folded the unlocked kind dr
plan-compliance-ms-1#2 HIGH folded the main closing (ki
plan-compliance-plan-protocol#1 MED folded stays on the size li
plan-compliance-plan-protocol#2 HIGH folded The kind parameter a
plan-compliance-surface-136#2 HIGH folded task-537 passes the
plan-engineering-eng-all#4 MED folded listRowsOf in {0, 2,
plan-error-paths#2 MED folded counts as story.page
plan-error-paths#3 MED folded it returns [] unless
plan-ux#2 MED folded showSkip is staged &
integration#1 HIGH folded The locked kind: a c
integration#2 MED folded F10 is re-pinned at
integration#3 MED folded New pure functions s
integration#4 MED folded W4 and W4b lose only
integration#5 MED folded cover parts: BA2, BA
integration#6 MED folded reportChecked W17 (:
integration#7 MED folded build.cover_max, bui
reality-check#1 HIGH folded passes linesFull: r.
reality-check#2 MED folded that hold ends only
reality-check#3 MED folded The stage latches th
reality-check#4 MED folded each word is numberO
reality-check#6 MED folded A count of 0 is draw
regression#1 HIGH folded at elapsedMs 12,000
regression#2 HIGH folded listAt(t, words, sti
regression#3 HIGH folded and a row not yet in
regression#4 HIGH folded the root's accessibl
regression#5 MED folded stillFrameOf(w) retu
regression#6 MED folded closeStart is set th
regression#7 MED folded under the button the
regression#8 MED folded No fade on the Skip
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

Dated note 2026-12-23 (PLAN-572-v2, the one planner fold after Plan-Grounder-R4; design rulings D1 to D16, each reversible under RR-1292). What the operator will see on the phone:
- Skip goes straight to the closing once the page is in, without waiting for the minimum time (D1; RR-1163, RR-1166 over the minimum of RR-0176; undo: Skip waits for min_ms).
- If the page is late, the size row reads Not yet evaluated after the landing and then shows the real digits when they arrive. A sample figure never stands as the lot's (D3; RR-0669 A, standard rule 6; undo: revert C3b).
- Reduce Motion shows the house at rest with the still check list and View report. There is no Skip and no closing (D5; RR-0771 B; undo: list only).
- The dates line sits under View report in the closing. The separate ready line and its mark are retired; the closing's brand line carries the mark and name (D7; RR-0576, RR-1132; undo: delete the dates node).
- The Skip pill leaves at once, with no fade, and Skip survives reopening the lot (D8; undo: pass an opacity to the host and add the transition).
- The closing takes a locked or an unlocked kind. The main report uses locked; task-537 passes unlocked for the renovation closing (D9; RR-1191; undo: remove the kind argument).
- A count of 0 shows no Locked chip (D13; undo: draw the chip on 0).
- Count words wrap to two lines at normal text size and are cut above it. The starter address is cut to one line (D12; RR-1198; undo: one line at all sizes).
- The 4,356 figure is fixed and illustrative, not the live rule count (D15; RR-0770; undo: bind it to a page-table count).
Card text readings ruled by the plan grounder:
- Acceptance 18: the words and at text scale above 1 on its own line, right-aligned, cut at 200 percent read and at text scale above 1 stays on the size line and is cut with an ellipsis where it does not fit (mock handling 1, RR-1198). The words The plan review rules on this reading read ruled by the plan grounder, see CONFLICTS. Undo: draw the word on its own full-width line.
- Description item 5: the words the ported MOTION rules govern the closing reframe only read the ported MOTION rules govern the closing reframe and the layer's grow, as the mock's govT does. Undo: a fixed grow of 700 ms.

2026-12-23 taken on the board at lane launch (lane mcloader572, worktree /Users/brettpreston_macmini/Buildo-wt-mcloader572, branch wf2/mcloader572), RR-0240

2026-12-23 commit 0 (lane mcloader572): prereg-MF-159-1.json (round 300) with rules FE-02, FE-05, FE-06, FE-15, FE-18, FE-31, FE-35, FE-54, FE-74, FE-75 each read RULED by cite-parse.mjs isRuled at the parent 76bfe948e (FE-44, FE-45, FE-47, FE-48 read OWED, named in words); CoA totals copied by script from prereg-MF-158-2.json (round 301); docs/reports/panels/MF-159.json; the launch review context docs/reports/reviews/task-572/context-r2.md. Records only.

2026-12-23 C1 (lane mcloader572): the loader and closing tables in buildAnimation.ts (BUILD_TIMING word, close, intro, band; BUILD_STAGE listWin rows by height, word, intro, band, units; CLOSE_KINDS), the 25 mock words under the mock's keys in the F02 content file and the slice, the emit loader shape check (checkLoader), loaderOf's shape test, STORY_CONTENT_KEYS 57 to 81 and SHELL_CONTENT_KEYS 4 to 5. Red: docs/reports/red-evidence/MF-159/c1-red.txt and c1-red-mobile.txt.

2026-12-23 C2 (lane mcloader572): the pure frame functions in buildFrame.ts after the motion port: CLOSE_AT (35,300), wordsOf and wordAt (the Trade schedule), sizeOf and bubbleClass, listRowsOf and listHOf, starterOf, introOf, bandOf, closeFrameOf with the kinds. Departure (standard E2, NEXT.md): on this engine's clock Option 4's late first block put one option word 2,102 ms after the last; each option word is held within word.min and word.max of the word before (the mock's own rule, :7708); T4's opening line reads the pool's words (no opening word falls within a fade of Option 1's start on the shipped clock).

2026-12-23 C3a (lane mcloader572): the stage drawing. The bubble by the window's size class (label1-3, sizes as styles from bubbleOf, x0.92 under 375): row 1 the option's number badge and name on one line (titleLines 2 to 1), row 2 the size and the working word (cross-fade; shrink to fit at text scale 1 or less, cut above); the starter before Option 1 (pin, latched address cut to one line, the by-law count to 4,356 with its unit); the intro over the stage top (brand line, two lines, the build.a11y tag as the mock's q3); the band above the stage; the list window by listRowsOf (3, 2 or none) with listClip's fixed height retired. Departures (standard E2, NEXT.md): the band sits in flow above the stage, so the stage's room loses its 28 pt row (bandRoomOf; BA19 and BA21 re-pinned); BA7 (6 xml sites), BA16 (min-h-[54px] is not the mark) and BA24 re-pinned, which the plan's grep list missed; Complete in the band is the closing's (C5); SIZE.of returns its narrow factor k (no literal added; F10b green).

2026-12-23 C3a evidence trim (lane mcloader572): c3a-red-mobile.txt held react fiber dumps (213,857 bytes) and pushed the review diff past the stop line; trimmed to the failing names, first assertion lines and totals (the full run kept in the lane folder). No code moves.

2026-12-23 C3b (lane mcloader572): the tick, Achieved forms and Max Build label leave the bubble; alertOf has one landed state (the lot's digits and unit when its row is in and readable at the drawn time, else Not yet evaluated); pulseOf and labEnd deleted; the alertLabel, alertTick, alertTickHd, alertLate and alertNone keys deleted. Also fixes C3a's intro size pick, which typed the number 2 in the binding (FE-05; caught by a lane copy of the no-maths walk before the station). BUILD_STAGE.alert's pulse members stay until C4's F10 re-pin.

2026-12-23 C4 (lane mcloader572): the cover deleted (coverCellsOf, thumbXmls, coverOf, flipOf, coverWOf, coverMeasureOf, coverPlaceOf, stillStageHOf, the cover part of frameOf, the cover tree, the cover layout keys and table members); the stage draws the frame held at the closing mark (heldAt); Reduce Motion draws the house at rest (stillFrameOf(w) = frameOf(HOLD_AT) with no label and no card). F10 re-pinned from the final text to [0.5, 0.7]. Departures (standard E2, NEXT.md): listSizeOf is kept (it sizes the list rows, BA27 and F32 read it; the plan's deletion line names it with the cover); BA8 and BA9's cover lines re-pointed here (BA8's closing lines stay for C5); BUILD_STAGE.alert's pulse members removed here with the F10 re-pin.

2026-12-23 lane mcloader572 C5: the closing drawn in the stage once the screen is ready (brand line, ready line, headline, three server counts with the locked kind, View report, dates); the story ends at CLOSE_AT 35,300 in buildFrame and useParcelLookup; the host hides the end area while the closing shows. T14 written in reportChecked.behaviour (the story host harness), not reportPage.behaviour: E2, intent kept. Re-pin BA7 xml 4 to 5 (the closing's mark).

2026-12-23 lane mcloader572 C6: the Skip pill in the top bar (backProps 4th parameter, default off; the closed skip action), from checked.skip.after_ms until the story ends; Skip ends the story at once, passes the lines minimum (route linesFull or skipped), and the stage jumps to the closing mark's frame with a 250 ms fade; Skip is kept per lot in reportClock so reopening on the same mark starts skipped. T10-T13 and the T40 remount written in reportChecked.behaviour (the route harness): E2, intent kept. useParcelLookup.ts and the route keep their line counts so the cited entitlement call site (:354) and route lines do not move.

2026-12-23 lane mcloader572 station fix: the station suite on C6 failed at engineParity (the ported size record gained a k member at C3a); SIZE.of returns its prior record and the narrow factor is read from SIZE.kOf. No visible change.

2026-12-23 lane mcloader572 station fix 2: surface-conformance C-2b read the JSX ellipsizeMode string attribute as display text; moved into a prop object. No visible change.

2026-12-23 lane mcloader572 output review round 1 inputs: docs/reports/lanes/2026-12-23/mcloader572/in-out-single.txt (check-lane-close --review-diff task-572 at d7ffb72dd, 329,737 bytes over 47 files, nothing cut), TASK and REPORT.md. STATION PASS on 463434b5c came first; the later commits are records only.

2026-12-23 output review round 1: GROUNDER.md from Output-Grounder-T7 saved by save-report (9383 bytes, byte-identical): 12 findings (3 MEDIUM review#1, #6, #9; 9 LOW), 8 dropped after verifying. Committed before any fix.

2026-12-23 lane mcloader572 review round 1 fix: all 12 findings fixed in one commit (tests first). MEDIUM: review#1 a non-zero after_ms case; review#6 numberOfLines 1 on live and still rows at text scale 1 and 2; review#9 the Skip pill as the mock draws it. LOW: #2 #3 table data, #4 #5 re-wrapped (useParcelEntitlement moves to :362; the entitlement contract descriptor, its census twin and the 127 registry re-pinned; Files line widened with a dated note), #7 T20 through buildOutputs, #8 exact narrowed sizes, #10 intro layered fills and margins, #11 band track, #12 chip type.

2026-12-23 output review round 1: FIX-CHECK.md (Output-Grounder-T7, 25 Fixed lines at c9fd51871, all 12 findings) saved by save-report, byte-identical; STATION.pass of the fix c9fd51871 committed with it.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcloader572, MF-159, ADOPT.LOADER-2): the phone report's loader drawn as the mock v34 draws it: the bubble by phone size (SIZE.of classes 1 to 3) with the address starter and the working word on the Trade plan; the opening's intro and the progress band; the check list by phone height (3, 2 or 0 rows, one line each); the tick, Achieved, the Max Build label and the Mock 10 cover deleted; the closing at 35.3 s (CLOSE_AT): the report card grows over the stage with the brand line, the ready line, the headline, the three server counts (a locked count above 0 dimmed with Lock and Locked, 0 dimmed with no chip) and View report with the dates line; the Skip pill in the top bar from the server's after_ms, which ends the story at once and goes to the closing once the page is in; Reduce Motion: the house at rest, the still list and the end-area View report, no Skip and no closing.

Work commits: C0 04912c28e, C1 3bc7c0613, C2 da09fd0b9, C3a 27ba6fc0b (evidence trimmed 2f4e1678a), C3b 33ab8e643, C4 fba736982, C5 c917784bb, C6 c5d145c64; station fixes b7c745fd7 (engine parity: SIZE.of's record restored, SIZE.kOf) and 463434b5c (surface conformance C-2b: ellipsizeMode as a prop object); records d7ffb72dd, review inputs 3b7898a8e (in-out-single.txt, 329,737 bytes over 47 files); grounder file 3142d8649; review fix c9fd51871; round records d768d710e (STATION.pass, FIX-CHECK.md) and dab86d631 (TRIAGE.md).
Size: 341,600 at c9fd51871 (check-lane-close --review-diff), over the 315,000 report line from C6 on, under the 345,000 stop.
Station: FAIL c5d145c64 (engineParity), FAIL b7c745fd7 (surface-conformance C-2b), PASS 463434b5c, PASS c9fd51871.
M5 (#5): mobile/src +672 -308, src/lib 0, src/components 0 (git diff --numstat 76bfe948e..c9fd51871); mobile/app +7 -2, scripts/surfaces +46 -8. Deleted: the cover tree, the cover helpers and keys, most of the BUILD_STAGE cover block, the tick, the Achieved forms and the Max Build label. Reused: COMPONENTS (View, Text, Button, Icon, SvgXml), the end area's classes, the page box class (closeLayer by reference), the Track and report tokens.
M3 (#3): report-schema.mjs --check exit 0 at the first step (m3-first.txt) and at close (docs/reports/lanes/2026-12-23/mcloader572/m3-close.txt): RS-13 WARN (12), RS-14 PASS; accepted is empty.
task-545 (#8): its acceptance lines 5 to 11 are answered not applicable, citing task-572, which supersedes its item 3; the tick of #8 waits for task-545's own close (owner task-545).
Not met at the close: #18 as written: at text scale above 1 the working word stays on the size line, cut with an ellipsis, by the ruled departure of plan section 14 item 3 (the reviewer dropped it as settled); the undo is in section 14. Nothing is claimed as seen on a device: the operator's phone walk (plan section 13) is owed.
Departures (NEXT.md, each E2, reversible): T14, T10 to T13 and the T40 remount in reportChecked.behaviour; listSizeOf kept; BA7, BA16, BA19, BA21, BA24, BA8 and BA9 re-pins outside plan section 7; the route does not add onOpen to the story object; the card's Files line widened (dated note) for the entitlement call-site cite moved to :362 by review#4.
Hand-overs: task-537 passes the unlocked kind (CLOSE_KINDS unlocked) and owns the renovation headline and button words; task-545 answers its lines 5 to 11; task-565 is the next card that edits useParcelLookup.ts and the route.
UNVERIFIED on a device: the intro's fade drawn as three layered fills, the Skip pill, the closing chip, adjustsFontSizeToFit of the working word, the closing grow at three heights, 200 percent text.
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: rows T1 to T42 read; T13, T16, T20, T41 gaps became findings 1, 7 and 8.
- findings: ReportPageHost.tsx:250, buildFrame.ts:630, BuildAnimation.tsx:175 and 206, useParcelLookup.ts:180, [parcelId].tsx:84, reportPage.ts:88, 481, 492 and 544, build-animation-content.logic.test.ts:166, buildAnimation.behaviour.test.tsx:707.
- descriptors: none.
- milestone: M1 to M7 answered in plan section 11.
- exploit: Skip with after_ms above 0, list row wrap, planted loader row, narrow factor, counts 0, null or absent, Reduce Motion, late page, backgrounded app, thrown closing frame, clock set back.

Review round 1: 12 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mcloader572/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcloader572/TRIAGE.md

review#1 MED fixed c9fd518
review#6 MED fixed c9fd518
review#9 MED fixed c9fd518
<!-- SECTION:FINAL_SUMMARY:END -->
