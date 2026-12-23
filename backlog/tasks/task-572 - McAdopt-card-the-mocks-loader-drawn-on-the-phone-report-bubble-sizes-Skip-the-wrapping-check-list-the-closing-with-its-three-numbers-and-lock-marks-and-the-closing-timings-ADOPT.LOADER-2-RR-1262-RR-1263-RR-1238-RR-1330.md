---
id: TASK-572
title: >-
  McAdopt card: the mock's loader drawn on the phone report: bubble sizes, Skip,
  the wrapping check list, the closing with its three numbers and lock marks,
  and the closing timings (ADOPT.LOADER-2; RR-1262, RR-1263, RR-1238, RR-1330)
status: LATER
assignee: []
created_date: '2026-12-23T02:28:00Z'
updated_date: '2026-12-23T09:37:00Z'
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
1. The loader bubble in its three size classes from the ported size table (SIZE.of; the data is at mobile/src/constants/buildAnimation.ts:335-339 and nothing draws it today).
2. The Skip pill (the existing app text Skip) and its handler.
3. The check list that wraps and takes its row count from the phone height (3, 2 or 0 rows).
4. The closing: the three category numbers from the server's counts (task-557), the Locked and Unlocked marks, the headline and the button, with a locked/unlocked parameter so task-537 reuses it for the renovation closing. The Mock 10 cover grid is removed in its favour.
5. The closing timings (closeReframe, settleBeat, bubbleOut, grow, noListBelowH) as rows beside BUILD_TIMING, not a second table; the ported MOTION rules applied to the camera.
6. The intro, the band and the caption of the mock's opening.
7. Item 3 of task-545.

Not on this card: the option lists and the category chips (task-564); the renovation loader and the unlocked closing (task-537, which reuses this card's closing); moving the loader slot onto the report's own picture, the report frame and the back button (task-565 with task-568); the engine (task-563); the closing's sponsor line (RR-1287: a position draws nothing until per-user data names a sponsor).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: provisional, about 200,000 bytes of review diff expected, stop-and-report 260,000, stop 315,000 (Scope-Grounder-N8, UNVERIFIED; this card's own A1 re-prices by row before its plan, RR-1238).

Order and dependencies: it depends on task-564 and is planned only after task-564 folds (shared files ReportBinding.tsx, ReportPageHost.tsx, useParcelLookup.ts). task-565 and task-537 wait on this card.

Open for the operator, each with a reversible default (scope ruling section H): the closing's wording is mock-only today (the keys build.close.locked, build.close.unlocked, build.now_s_yours_explore, build.start_exploring have no app text), default the mock's words under the mock's keys; the Mock 10 cover is deleted in favour of the closing, default delete; the three numbers and the lock mark of RR-1254 are drawn in the closing row as the mock does.

Ids claimed in the ledger: MF-159, round-300. FE ids are claimed at plan time. No migration.

Known failure points: as on task-564; its own A1 sizing and A2 reader list come first, on the head that holds task-564's fold. M2: the compare drives the mock at rest with no loader (scripts/analysis/report-compare.mjs:36), so the evidence is frame tests at the mock's times.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: not applicable, the compare drives the mock at rest with no loader (report-compare.mjs:36); the evidence is frame tests at the mock's times.
- [ ] #3 M3: the schema check is green at the first step and at close; RS-13 strict as the standard states for any option accepted.
- [ ] #4 M4: every field the loader and the closing show traces to the signed field table or a page-text key.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the removed cover named and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the loader is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 Item 3 of task-545 is met by this card.
- [ ] #9 The loader bubble draws in its three size classes from the ported size table, proven at each class.
- [ ] #10 The Skip control ends the loader and shows the report; Reduce Motion is handled as the mock does.
- [ ] #11 The check list wraps and draws 3, 2 or 0 rows by phone height as the mock does.
- [ ] #12 The closing draws the three numbers from counts with the Locked or Unlocked mark, the headline and the button; one closing serves both kinds by a parameter; the Mock 10 cover is gone.
- [ ] #13 The closing timings are rows beside BUILD_TIMING and equal the mock's values; no second timing table exists.
- [ ] #14 The checklist stages A to F are in the plan (RR-1242).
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
<!-- SECTION:NOTES:END -->
