---
id: TASK-572
title: >-
  McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip,
  the wrapping check list, the closing with its three numbers and lock marks,
  and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)
status: LATER
assignee: []
created_date: '2026-12-23T02:28:00Z'
updated_date: '2026-12-23T10:08:00Z'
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

Size: expected about 265,000 bytes of review diff, stop-and-report 305,000, stop 335,000 (Scope-Grounder-H5, 2026-12-23, RR-1238, at registration before the plan; prior provisional text 200,000, 260,000, 315,000 kept).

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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126, integration#7): after task-126 C1 a stored lot opens on a picture-less page and the pictures land later, with no height reserved; the From the side box (about 175 px at 375 px) moves content down once. This card draws the loader and shares useParcelLookup.ts and so reserves the picture height or holds the open for pictures. Tests P4 and P10 (reportChecked, reportPage.behaviour) are the locks to re-pin. The three code lines in useParcelLookup.ts (:164, :194, :298) are the owner of when the report read is sent; re-read them on the folded tree. Undo: none; this records the seam.

Dated note 2026-12-23 (Plan-Grounder-K6 for task-564, RR-1018, decision RR-1336, reversible): the compare harness view carries no counts (tests/e2e/report-compare.measure.ts:38), so the mock comparison cannot see the closing row's three numbers until counts reach the harness input; this card names that step for its closing numbers (task-565 adds it for the chips if it runs first). This card also owns the timing re-pin noted by task-563 for the closing timings, and re-pins the loader row count with task-568 when options o9 to o13 gain engine models. Undo: delete this note.

Dated note 2026-12-23 (RR-1018, owed rows go on existing cards; from the output review of task-564, finding review#1 LOW, piled; reversible): the emit step scripts/surfaces/emit-mobile-surfaces.mjs checks only that the page table's loader value is a list, and loaderOf in mobile/src/components/surfaces/ReportBinding.tsx checks the same single thing; an empty or reordered list or a row with a missing key or option would be written into the slice (the suite pin BC10 in src/tests/surfaces/build-animation-content.logic.test.ts fails on any such slice today). This card, the next that edits the loader rows and the emit step, adds the shape check in the emit step (rows are objects with a string key and option, the pinned length) with a test that plants a bad row. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, scope ruling, decision RR-1337): one card, re-priced by the method at registration (RR-1238); Skip goes to the closing as the mock does (mock :8355; RR-1163 item 1 and RR-1166 supersede the lane's no Skip reading of RR-0176, which says only that the open button shows when the load is done); the check list never wraps (RR-1198); Reduce Motion plays no loader (mock :7434). The Q9 note of 2026-12-22 is superseded: the picture height seam is task-565's. Prior acceptance lines 8 to 13 are replaced by the ruled text and lines 15 to 18 are added; the prior text is in git at board commit 149247d6e. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5): the K6 note of 2026-12-23 is met already: page_v21.mobile.json and six other page fixtures carry counts and inputOf passes the view whole, so tests/e2e/report-compare.measure.ts is not edited; the timing re-pin is an assertion that settleBeat holds, not a change. Undo: delete this note.

Dated note 2026-12-23 (Scope-Grounder-H5, RR-1292, re-ruling): the working word of the loader bubble is in this card, with the bubble's starter state, by RR-1175 (operator, verbatim: Working Words - Trade; ruled Working words: Trade) and RR-1173 (operator, verbatim: beside the Max Build Square Ft in the right side); the mock draws it by default at ld=1 (v34 :6178). Undo: delete this note and the word row.
<!-- SECTION:NOTES:END -->
