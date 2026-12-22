---
id: TASK-558
title: >-
  McAdopt standard: the one adoption file, Known trap 15 and the mock rule
  notes, landed before any adoption card (card zero; RR-1278, RR-1280, RR-1281)
status: LATER
assignee: []
created_date: '2026-12-22T01:52:00Z'
updated_date: '2026-12-22T01:52:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 229210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card zero of the phone report adoption (McAdopt). It puts into the repo what the operator ruled on 2026-12-21, so that no adoption card is registered the old way (RR-1280, operator, verbatim: "This is my concern - needs to be apart of the task plan or something added now - with the pre-checklist etc and all the planning"; RR-1281, operator, verbatim: "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it").

What it lands, text only, no code beyond one test re-pin:
1. One new file, docs/specs/02-web-admin/mcadopt-standard.md, the single copy of the adoption block: the approved phone report mock as the standard (RR-1263 item 7, RR-1266, RR-1276); the rules that bind a builder, each with its source; the integration seat's backward and forward questions and the reality-check seat's schema and data question with their instruments, written to be pasted into a seat prompt unchanged (RR-1277, RR-1279); the checklist A to F (RR-1242); the fixed acceptance lines every McAdopt card carries.
2. Known trap 15 in Spec 137 section 7.6, naming that file, so the plan review refuses any plan that does not answer it (RR-1281). The list is then full at 15.
3. A dated note on Spec 126 section 0b item 8 (the same line) and on the FE-48 register row: the approved phone report mock is the standard for the report; its engine core only (engine, motion and the engine's numbers) enters the repo once as the one shared engine; its scene, page files, mock-only texts and trial data are never copied; the rule holds for every other mock, brief and export (RR-1278, operator, verbatim: "I agree if the grounder agrees"; the grounder agreed with that change; RR-1281).
4. The regenerated copies (the surface handbook, the system map) and the re-pin of the test that counts the traps.

Not a tool change: no hook, gate or brief tool is edited (RR-1281: no tooling card). Not on the light path: spec files are not on the light list. Land it while no other card's plan is between review and launch.

Sized at registration (RR-1238): expected about 59,000 bytes, stop 80,000. Ids claimed in the ledger: MF-146, round 287. No migration, no register row.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The file docs/specs/02-web-admin/mcadopt-standard.md exists at one path, with no second copy of its text anywhere in the repo, and holds the five parts: the mock as the standard, the builder rules with sources, the two seat questions with instruments, the checklist A to F, the fixed acceptance lines.
- [ ] #2 Spec 137 section 7.6 holds trap 15 naming that file, under 320 characters with a path and line source; the test that counts the traps is re-pinned to 15 and proven red before the edit.
- [ ] #3 Spec 126 line 79 and the FE-48 register row carry the dated note of 2026-12-21 on the same line, with no line moved; the surface handbook and the system map are regenerated and their drift locks pass.
- [ ] #4 Every reader of what this card changes is listed in the plan with its path and line and is either on the Files line or named not changed with a reason.
- [ ] #5 The plan carries the checklist A to F, every item, with the plan section that meets each and a result line for each (RR-1242).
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
