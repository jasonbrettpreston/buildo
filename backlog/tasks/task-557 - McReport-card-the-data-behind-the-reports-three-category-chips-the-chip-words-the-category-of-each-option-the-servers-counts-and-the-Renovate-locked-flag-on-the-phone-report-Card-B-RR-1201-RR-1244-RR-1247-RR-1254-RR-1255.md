---
id: TASK-557
title: >-
  McReport card: the data behind the report's three category chips: the chip
  words, the category of each option, the server's counts and the Renovate
  locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254,
  RR-1255)
status: LATER
assignee: []
created_date: '2026-12-21T18:12:00Z'
updated_date: '2026-12-23T01:09:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
  - McAdopt
milestone: m-3
dependencies:
  - TASK-556
priority: high
type: build
ordinal: 228210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the data behind the report's three category chips: the chip words, the category of each option, the server's counts and the Renovate locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254, RR-1255)

What it builds: the data the three category chips need; it draws nothing. The chip words New Build, Renovate Existing and Rental Build as page-text keys (RR-1247). A fixed category on each option section. The count for each category, calculated by the server over what the lot draws (RR-1201). The Renovate locked flag, true until house details are stored: before details the Renovate chip's data is the lot's renovation count with the lock, 6 on a lot that draws all six (RR-1254). The short titles for the top bubble. The counts carried on the page the phone reads, for the loading screen.

Not on this card: anything drawn (the chips, the count display, the locked and unlocked words, the loader closing: Cards C2 and D, task-537); the house-details page, its flags and form (task-556); the renovation sections (task-138, task-554); lot-detail refs, the model key and the corner or lane flags (the engine cards, by the route grounder's ruling of 2026-12-21, pending the operator's word); share controls; any web report change beyond the shared page table, the regenerated landing sample and its pins (RR-1255).

Design source: the approved phone report mock (the chips, their counts and the lock), ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html.

Size, ruled at registration (RR-1238; route grounder Sonnet-Route-CardB, 2026-12-21, ~/Buildo-scratch/plan-phone-adoption-20261216/cardB/ROUTE-RULING-CARDB.txt): one card, not split; expected about 245,000 bytes of review diff, range 165,000 to 335,000; stop 376,000 (the grounder's derivation; a separate grounder rules any new figure at the stop). Re-measured at plan time on the tree that holds the folded task-556.

Order: planned only after task-556 folds; the Files line, the flag names and every pin are taken at plan time from the folded tree, so none is written here. Ids claimed in ~/Buildo-scratch/ids: MF-145, FE-75, round-286. No migration.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
Standard: docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The chip words are page-text keys, read and never typed in a client (fe.31).
- [ ] #2 Every option section has exactly one category; a pin fails on none or two, with a planted twin.
- [ ] #3 The counts are made on the server from what the lot draws; the client counts nothing (fe.05); a hidden option is in no count; a lot with five renovation options gives 5, not 6.
- [ ] #4 Before house details are stored the renovation count is the count for the lot and locked is true; after details locked is false and the count is unchanged (RR-1254).
- [ ] #5 The locked function is total and pinned over its input states, including a lot marked empty only.
- [ ] #6 The counts field is in both strict schemas, the server one and the phone one, with a parse test in both directions.
- [ ] #7 Every new part is placed or listed as not shown on the phone; the phone report draws every state without a throw.
- [ ] #8 The web report and the landing sample keep passing: the sample is rebuilt and each pin is re-pinned with its prior value in a dated comment.
- [ ] #9 The decisions register row and the dated spec notes are recorded; every generator check passes.
- [ ] #10 The checklist stages A to F are in the plan (RR-1242).
- [ ] #11 The operator sees nothing new on the page; the records say so.
- [ ] #12 Owed rows go on existing cards (RR-1018).
- [ ] #13 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #14 M2: not applicable: this card adds the chip data and draws nothing; the chips, counts and lock are drawn by later cards (Description, Not on this card).
- [ ] #15 M3: report-schema.mjs --check green with one category on every option section and the counts field declared; RS-13 strict for each option it touches once task-560 has landed RS-13.
- [ ] #16 M4: the three chip words are page-text keys and every count is served by the server; no word or number is typed in a binding.
- [ ] #17 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the existing page table, schemas and landing sample generator).
- [ ] #18 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #19 M7: the diff holds no mock page file, mock-only text or trial data; the chip words come from page text, not from the mock file.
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
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "3. yes" (placement: shared report parts in 1·D) and "4. yes" (the label McAdopt); RR-1270, operator, verbatim: "1-4 yes"; adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. Milestone m-8 to m-3 (increment 1·D, with the shared report parts). The design source is named by role: the approved phone report mock, pinned by path and sha256 at this card's plan; the v28 file named in the Description is no longer the pointer. The category of each option is one standard element of the standard element set that task-560 (ADOPT.GEN-1) declares, not a field of its own per option. Size, scope and order in the Description are unchanged.
<!-- SECTION:NOTES:END -->
