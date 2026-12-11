---
id: TASK-126
title: >-
  GAP.2 Produce and upload the report image files in phases: first the standard
  main...
status: LATER
assignee:
  - '@operator'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-11T14:16:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:GAP.2
  - evidence:planned
  - unverified
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-485
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.2
  - >-
    ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1150
    sha256=932a3124c51d
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: GAP.2 Produce and upload the report image files in phases: first the standard main image and the side image per scenario (houseplex shows its units, suite house shows the suite in a second colour); then the 3 concept photos per scenario once the lot-size rule is ruled; uploaded through the admin media library (MF-37)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape
landingPush: none (admin uploads, no commit)
slicePart: (3) page section and binding (the files)
planNote: gaps-r1: status READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape (Q-GAP-0 yes, Q-GAP-3 small/medium/large)
who (plan text): operator (lifts the image hold) + image production; upload via MF-37
element ids delivered: PIC, GAL, VIEW-S
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
Dated note 2026-12-10 (orchestrator; RR-1066, operator, verbatim: "Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5700; RR-1067, operator, verbatim: "yes,yes,yes", :5706, to items 1 to 3 asked at :5705; RR-1065 :5694; RR-0544; RR-1018; PLAN-485-v11 sections 2 and 7): this card builds the batch import (RR-1067 item 1): one run loads a whole folder of named pictures into the picture store. It is an admin-run tool, not a page. It reads a local folder of files. For a concept photo it parses the name concept__o<option number>__<house type>-<form>__<corner|interior>__<N>storey__<lot-size band id>__p<position>-<style>.jpeg (.jpg also; the option part per RR-1067 item 2), for example concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg. For a main picture it reads the manifest.json that task-485's tool writes. Each file becomes one media_assets row through the same contract task-485 builds (role, picture key option / house type / form, rule corner, storeys, lot_size_band, position; style into the alt words, not a selector, RR-0877), and its bytes go into the store through the existing MediaStorage seam (storage.ts:50). It refuses, by name and before any write:
- a name that does not parse;
- an option, house type, form, storeys count or lot-size band not in the closed lists of report-images.json;
- a file over the upload limit.
A dry run lists what it would load. It loads the under-3 MB copies the operator exports (RR-1067 item 3); a copy above 2,000,000 bytes needs media_upload_max_bytes set to its bound, 3,000,000. Files named before the option part was added are renamed before loading. The store stays as it is (files copied in): whether a row holds only a reference to an outside location is not ruled (RR-1067 item 4 unanswered), so no reference column is built here.
The card for the batch import is the task-485 planner's placement (hand-back of 2026-12-10, ~/Buildo-scratch/lanes-20261209/plan485/PASS3-485-v11-handback.txt); the task-485 plan grounder confirms it.

Dated note 2026-12-10 (orchestrator; task-485 plan grounder, round 2, integration#7 and fold check point e; RR-1067 item 1): this card runs after task-485, because the batch import reads task-485 closed lists and its manifest; TASK-485 added to the dependencies, priority set high, label LANE-REPORT in place of dead. The card needs a Files line and a reviewed plan before any lane. Whether the TASK-125 dependency stays is not decided.

Dated note 2026-12-11 (orchestrator): the dependency on task-125 is removed; task-125 is DROPPED under RR-1088 (its work was done by task-502 and task-485). This card depends on task-485 only (BUILT). RR-1088, operator, verbatim: "1 - google drive you access them yesterday 2. yes made - the tuner laready created them - use the same artifact for this.": the concept pictures are on Google Drive; the side pictures are made by the picture tuner, the same artifact as the main pictures.
<!-- SECTION:NOTES:END -->
