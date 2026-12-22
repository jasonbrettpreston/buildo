---
id: TASK-564
title: >-
  McAdopt card: the mock's loader on the phone report, and the option lists
  moved from code into page-table data (ADOPT.LOADER; RR-1262, RR-1263, RR-1267)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T23:57:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-563
  - TASK-561
  - TASK-557
priority: high
type: build
ordinal: 235210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the mock's loader on the phone report, and the option lists moved from code into page-table data (ADOPT.LOADER; RR-1262, RR-1263, RR-1267)

This card is ADOPT.LOADER, card 6 of the 11 McAdopt cards.

What it builds:
1. The loader of the approved phone report mock on the phone report, running on the one shared engine.
2. The option lists move into data. STORY_OPTION_KEYS and STORY_OPTION_IDS at mobile/src/components/surfaces/ReportBinding.tsx:1169 and :1172 move into page-table data in scripts/surfaces/_schema/report-page.json.
3. scripts/analysis/proof-slices.json:14, which reads blockedBy task-317, is repointed in its own code commit.
4. It takes item 3 of task-545. The board rewrite drops that item from task-545 as superseded by this card.

Not on this card: the report frame and the back button (ADOPT.SHELL, task-565); the option component (ADOPT.OPTION, task-566); the data behind the category chips and their counts (task-557); the engine itself (ADOPT.ENGINE-2, task-563).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 269,000 bytes of review diff, stop 325,000. R 150k, D 20k, G 10k, F 44k. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.ENGINE-2 (task-563), ADOPT.GEN-2 (task-561) and task-557. Card zero (task-558) is built and folded. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.SHELL (task-565) waits on this card.

Ids claimed in the ledger: MF-152, round-293. FE ids are claimed at plan time. No migration.

Named readers: the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx; every reader of STORY_OPTION_KEYS and STORY_OPTION_IDS; scripts/analysis/proof-slices.json and its readers. The reader list comes first, at A2.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the loader's switch subset's evidence from ADOPT.COMPARE is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the loader touches.
- [ ] #4 M4: every field the loader shows traces to the signed field table or a page-text key; the option lists are data, not literals in code.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the two option lists named as deleted from code and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the loader is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 STORY_OPTION_KEYS and STORY_OPTION_IDS are gone from ReportBinding.tsx and the lists are read from page-table data.
- [ ] #9 proof-slices.json:14 is repointed in its own code commit.
- [ ] #10 Item 3 of task-545 is met by this card.
- [ ] #11 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the option-literal scan baseline is a sorted literal list per file inside src/tests/surfaces/option-literal-scan.logic.test.ts; this card edits that list as it moves the option lists to data.

Dated note 2026-12-22 (from the scope grounder for task-563): ADOPT.ENGINE-2 keeps the old loader's hold (HOLD_MS 1020), list end 35,000 ms and STORY_MS 39,790 as buildFrame.ts inputs over the engine's marks (STORY_MS 38,770); this card adopts the mock loader's timings and re-pins them.

Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): From task-561: report-mock-manifest.json (scripts/surfaces/_schema) holds legacy rows, which are page keys and fields of the 12 standard elements that the signed table does not show for that element, each naming an owner in task-564 to task-568 and a kind (content, field or position). RS-14 refuses growth (legacy_max, pinned shrink-only in src/tests/report-mock-manifest.logic.test.ts) and refuses a legacy row that no page part binds. When this card moves a binding to a table key it deletes or re-keys its legacy row and re-pins with a prior-pin comment. The lot_size and lot_details legacy rows are owned by task-566, not this card. Its Files line gains scripts/surfaces/_schema/report-mock-manifest.json, src/tests/report-mock-manifest.logic.test.ts and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies. The bindings outside the 12 elements (sections address, summary, title page, lot_size_entered, house_details, legal, footer and sheet; the builder prints the count, the plan read 73 parts) are not under RS-14 and are owed here, the shell ones to task-565. The signed table prints only the first six keys of each list and fields for three elements, so most legacy field rows stay legacy until he signs a re-printed table with every key and field; then one builder commit re-pins and shrinks them.

Dated note 2026-12-22 (from task-563, folded at 912f1bfa0; lane report docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md; evidence docs/reports/red-evidence/MF-151): the phone loader now runs loaderEngine in mobile/src/lib/buildScene.ts through mobile/src/lib/buildFrame.ts (marks, sceneAt, titleAt, the screen-width pass, the shadow defs); the old engine exports are deleted. This card draws the mock loader on that engine and adds no second timing table. The phone dependency folder the lanes link to lacks the web renderer the comparison needs; a lane runs the comparison through a folder that has it.
<!-- SECTION:NOTES:END -->
