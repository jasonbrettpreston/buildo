---
id: TASK-570
title: >-
  McAdopt data card: the houseplex pitched-roof height when the main wall limit
  does not apply, each reading tested against the answer keys first (MB-122;
  RR-1324, RR-1325)
status: LATER
assignee: []
created_date: '2026-12-23T01:43:00Z'
labels:
  - LANE-ENGINE
  - McBylaws
  - McAdopt
milestone: m-3
dependencies: []
type: build
ordinal: 241210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Why: the field check of 2026-12-22 found the pitched-roof height fit (height_fit_pitched_m) filled on only 332 of the 1,921 stored houseplex lots; the detached house has it on 1,901. On 1,368 houseplex lots it is refused with the reason condition_unknown:unlimited_or_unregulated_in_comparison: the roof allowance row (scripts/seeds/bylaw/layer3-catalogue.json:379) reads the main wall height limit, which for these lots is a ruled not applicable (Spec 69a M-190: an RM houseplex has no main-wall cap), and the comparison (scripts/analysis/bylaw/evaluate-l3.mjs:204, :331) refuses any operand that is not a number. No card owned it. task-495 proved the pitched fit on five golden houseplex lots only.

What: decide, by test, what the pitched-roof height fit does when the main wall height limit does not apply to a houseplex: (a) drop the wall-limit term, (b) use the overall height limit as the datum, or (c) correctly stay not evaluated, with a clearer reason. Each reading is tested first against the answer keys: the golden lots (src/tests/fixtures/bylaw-golden-lots), the five example lots of the catalogue row, the CoA expected sets (scripts/analysis/bylaw-validation/coa-expected) for decided houseplex applications among the affected lots, and new-build permits as a lower bound. The winner is written as an edit of the two catalogue rows with a switchboard reading row carrying confidence and evidence. If no reading reaches high confidence on the tests, reading (c) stays, which is today's behaviour.

Ruling: RR-1324, operator, verbatim: "Also I don't want to lost the real databse gaps - can we add a card for this as part of the adoption process - this would also use another lane.  We need a better understanding of this - ie renovations - did all teh cards from this increment run.  etc. Mcincrement,McBylaws and McProof - completely different process. These have to be fixed - how- when etc." RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name" RR-1325 accepted this card in these words: "1. By-law card, new, small: the houseplex pitched-height rule. It needs a by-law reading tested against the answer keys first." RR-1221: nothing is cut. RR-1238: sized at registration.

Not in scope: the undecided by-law cells that need the Layer 2 resolver (the design-option cells and the front-yard chain, McBylaws queue rows near :43-44), which keep their own queue rows; any dev database write; the recompute (its own card, which depends on this one); the report page.

Size at registration (RR-1238): two catalogue rows, one switchboard row, five existing tests extended, one prereg, one panel record; about 90,000 bytes of review diff expected, stop 150,000 (the grounder's estimate; the planner re-prices by row before the plan review).

Ids: MB-122 (claimed). Queue: the McBylaws queue; the row is written at launch.

Source: the field check and the trace of 2026-12-22 (~/Buildo-scratch/lanes-20261222/field-db-check/FIELD-DB-CHECK.txt, GAP-TRACE.txt) and the ruling of Gap-Grounder-R7 (~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt). Database counts below are the trace's and were not re-run by the grounder.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The rule is quoted with file:line in the plan (Spec 69a M-190, evaluate-l3.mjs:204 and :331, the two catalogue rows).
- [ ] #2 Before any edit, the three readings are each run on the golden lots, the five example lots and every CoA-expected lot among the affected lots; the result table is committed with the query that finds the affected lots.
- [ ] #3 The chosen reading never gives a fitted pitched height above the height limit and contradicts no answer-key lot; otherwise reading (c) stays and the card closes with that finding.
- [ ] #4 The switchboard reading row has an id, ruling, reason, confidence and evidence, and the switchboard confidence test is green.
- [ ] #5 The changed rows are proven by tests that are red before the edit and green after, on the real hooks.
- [ ] #6 The refused houseplex lots are counted by reason before and after on the test stack, read-only; no dev write.
- [ ] #7 If no answer-key lot decides the reading, the operator is asked once, with the evidence, and reading (c) is the reversible default.
- [ ] #8 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #9 M2: not applicable, the card changes two by-law catalogue rows and draws nothing on the report.
- [ ] #10 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [ ] #11 M4: not applicable, no report binding is added or changed by this card.
- [ ] #12 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected) and what it reused.
- [ ] #13 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #14 M7: no mock page file, mock-only text or trial data is in the diff.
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
