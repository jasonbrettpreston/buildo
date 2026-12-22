---
id: TASK-563
title: >-
  McAdopt card: the engine's motion on the one shared engine, the loader and web
  landing moved onto it, the old exports and sample scene deleted
  (ADOPT.ENGINE-2; RR-1267, RR-1278, RR-1281)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T19:57:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-562
priority: high
type: build
ordinal: 234210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the engine's motion on the one shared engine, the loader and web landing moved onto it, the old exports and sample scene deleted (ADOPT.ENGINE-2; RR-1267, RR-1278, RR-1281)

This card is ADOPT.ENGINE-2. Engine parity frames are the outputs the repo engine produces for a fixed list of inputs, committed as engine data with the name and sha256 of the mock engine file that gave the same outputs; a test holds the repo engine equal to them. This card adds the motion frames to the frames ADOPT.ENGINE-1 (task-562) wrote. It completes the one shared engine: one engine core in mobile/src/lib/ that the phone report, the loader and the web landing all run.

What it builds:
1. The mock engine's motion ported into mobile/src/lib/buildFrame.ts (403 lines, 34,353 bytes today). buildFrame.ts stays in place, because the light table admits it (src/tests/backlog/rule-lists-table.logic.test.ts:569).
2. The loader and the web landing run on the one engine.
3. The old engine exports are deleted. src/components/surfaces/web/sampleScene.ts (884 lines, 74,914 bytes) is deleted.
4. Engine parity frames for the motion.

Not on this card: the loader's page (ADOPT.LOADER, task-564); Build it on the report (ADOPT.BUILDIT, task-568); any scene, page file, mock-only text or trial data (RR-1281 as amended by RR-1289).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock; its engine files are pinned in the ADOPT.ENGINE-1 port record.

Size: expected about 304,000 bytes of review diff, stop 340,000. R 88k, D 143k, G 3k, F 44k. D = 38.4 + about 30 + 74.9 = 143.3k; deleted bytes count, because the review diff is plain git diff (scripts/analysis/rule-lists.mjs:40). Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.ENGINE-1 (task-562). Card zero (task-558) is built and folded. ADOPT.LOADER (task-564) and ADOPT.BUILDIT (task-568) wait on this card. The board rewrite sets task-16, whose one-engine job moves here, and task-537 to depend on it.

Ids claimed in the ledger: MF-151, round-292. FE ids are claimed at plan time. No migration.

Named readers: every importer of the deleted exports and of sampleScene.ts, including the web landing; every test that reads buildFrame.ts; the light table test at src/tests/backlog/rule-lists-table.logic.test.ts:569. All traced at A2 before the planner starts.

Known failure points: a missed importer of a deleted export. Unverified at registration: that the engine runs on Hermes and in the web build. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies to any report frame the motion change alters; that switch subset's evidence from ADOPT.COMPARE is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close; strict RS-13 is stated for every option touched, by whether ADOPT.GEN-1 has landed.
- [ ] #4 M4: the motion shows no report field; its numbers are engine constants, with no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with sampleScene.ts and the old exports named as deleted and buildFrame.ts as kept in place.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the diff holds engine code and motion parity frames only; no mock page file, mock-only text or trial data.
- [ ] #8 The motion parity frames pass and a test holds buildFrame.ts equal to them, proven red on a planted change.
- [ ] #9 The loader and the web landing import the one engine; no second engine copy remains.
- [ ] #10 sampleScene.ts and the old exports are deleted and every importer is traced and changed or named not changed.
- [ ] #11 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-562 plan PLAN-562-v2; scope follow-up ruling 4a): growU, restsOn and PV enter with rowFix in task-562 (rowFix calls growU and restsOn, v29-motion.js:109, :118, :122; growU reads PV and R.grow). They are exported once from mobile/src/lib/buildScene.ts and mobile/src/constants/buildAnimation.ts, and this card imports them rather than copying them. PA stays with this card: it is read only by needT and allow (v29-motion.js:24-25), which this card ports. The old engine region in buildScene.ts is delimited by ENGINE CORE PORT markers. buildScene.logic.test.ts S9 reads the old region and S9b reads the port; the two merge when this card deletes the old code. The web line of AC14 is re-answered here.

Dated note 2026-12-22 (from task-562's plan): PV enters task-562 with growU, restsOn and xy; PA stays here. The engine files import buildAnimation by relative path, so the web landing reads them by relative path; the root tests' vi.mock aliases still apply to buildFrame.ts's own imports. EngineConfig.lot is metres; the schema has no lot depth and no lane field; the phone page holds display text, not numbers, so do not parse it. Settle with task-568 the report's 13 options against the engine's 8 rows and the height gap. Motion frames add roles to the mocks list of scene.parity.json and append to the motion entry's scope and portedTo (an array of repo paths) in engine-port-record.json. The web landing re-answers the web line of AC14.

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the landing sample draws one sponsor box per shown option after the ad_position_1 rename; this card inherits that when it moves the landing onto the shared engine.

Dated note 2026-12-22 (scope grounder for task-563, RR-1238, RR-1292, RR-1305; not an operator ruling, each point has its undo): (1) Size re-based with tests (the review diff counts tests): expected about 222,000, high about 312,000, stop 340,000; one card, no split. (2) The loader keeps its hold, list end and STORY_MS 39,790 as inputs over the engine's marks; the mock loader's timings are task-564's. (3) sampleScene.ts is edited in place; AC10 and item 3 read: the engine copy in it is deleted; the file stays as the landing's glue and player (a renamed file counts twice in the review diff and would pass the stop). Undo: rename later as its own card. (4) The web imports buildScene.ts by relative path; buildFrame.ts's two @/ lines are not changed. The whole ruling is at lanes-20261222/adopt563/A4-SCOPE-RULING.txt.
<!-- SECTION:NOTES:END -->
