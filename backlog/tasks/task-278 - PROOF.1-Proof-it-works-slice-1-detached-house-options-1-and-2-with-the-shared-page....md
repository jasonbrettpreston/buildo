---
id: TASK-278
title: >-
  PROOF.1 Proof it works, slice 1 (detached house, options 1 and 2, with the
  shared page...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T22:38:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:PROOF.1
  - unverified
  - LANE-REPORT
  - McAdopt
  - McAdopt-SwitchOn
milestone: m-3
dependencies:
  - TASK-74
  - DRAFT-6
  - TASK-485
  - TASK-484
  - TASK-487
  - TASK-276
  - TASK-123
  - TASK-272
  - TASK-277
  - TASK-68
  - DRAFT-15
  - TASK-559
  - TASK-560
  - TASK-561
  - TASK-562
  - TASK-563
  - TASK-564
  - TASK-565
  - TASK-566
  - TASK-567
  - TASK-568
  - TASK-569
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/PROOF.1
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L711
    sha256=a551450e6f8d
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 4015
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: PROOF.1 Proof it works, slice 1 (detached house, options 1 and 2, with the shared page parts: summary, About this lot rows, lot-size box, footer, See details). Pass criteria (each automatic where a check exists, else REVIEWED-PASS by a fresh reviewer): (a) the scenario page rendered for the 25 golden lots on the test stack through the admin/tester route (10a), one screenshot per lot as evidence; (b) every main and See-details element of the slice shows a number or the exact pending word "Not yet evaluated"; (c) every number equals the McProof key; (d) storage proof: a lot opened once is stored with its stamp, a stale stamp is recomputed, no record exists for an unopened lot; (e) compliance rows marked AUTO-PASS, REVIEWED-PASS or GAP (Airtight V3 / Spec 132, Spec 126/128, McStorage v2, key match, design fit, hooks plus full suite on the current tip); GAP not accepted by the operator means not DONE.

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1 day (no measured source; size at the build pass)

Plan text at the snapshot: PLANNED (approved: S1/S2/Q-H4 a, 2026-11-18)
landingPush: none (evidence files; no repo change beyond the tool in PROOF.TOOL)
slicePart: (9) measured check + section 10 "Proof it works"
planNote: holistic-r1: status PLANNED (approved: S1/S2/Q-H4 a, 2026-11-18) (operator answers 2026-11-18 on the answer page (MORNING-DECISIONS.md, "Operator answers saved on the answer page": Q-H1 a, Q-H2 a, Q-H3 a, Q-H4 a, Q-H5 a, S1 a, S2 a))
who (plan text): fresh lane (no builder context) with the page-proof tool; operator sees the screenshots and the pass lines only
Standard: docs/specs/02-web-admin/mcadopt-standard.md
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
- [ ] #9 (f) report-schema.mjs --check strict for Options 1 and 2, and the full comparison set for them green and current to the page-table sha: the bound, served and populated check.
- [ ] #10 (g) the operator's look on his phone at 100% and 130% text is recorded for Options 1 and 2.
- [ ] #11 (h) the flip: Options 1 and 2 (o1, o2) are added to accepted in scripts/surfaces/_schema/report-page.json and the outputs are regenerated.
- [ ] #12 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #13 M2: applies: criterion (f), the comparison evidence for Options 1 and 2 on every switch, generated, current and green.
- [ ] #14 M3: report-schema.mjs --check strict (RS-13) for Options 1 and 2.
- [ ] #15 M4: every field Options 1 and 2 show traces to the signed field table or a page-text key, checked from the evidence.
- [ ] #16 M5: one repo change, the accepted entry; lines in mobile/src, src/lib and src/components are reported (none expected).
- [ ] #17 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #18 M7: evidence files and the accepted entry only; no mock page file, mock-only text or trial data.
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
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1267, operator, verbatim: "3. yes" (each later option's switch-on card in its own increment) and "4. yes" (the label McAdopt); RR-1270, operator, verbatim: "1-4 yes" (item 4: laneway and six-plex hidden until each has a switch-on card); RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add"; RR-0544; adoption plan revision 9, Part 2): this card is the switch-on card for Options 1 and 2 (o1, o2) at m-3: it proves them and then flips them. It is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line and the acceptance lines M1 to M7, each answered for this card. Criteria (a) to (e) stay; (f) to (h) are added as acceptance lines, and (h) is the accepted entry. The line landingPush: none (evidence files; no repo change beyond the tool in PROOF.TOOL) now reads: one repo change, the accepted entry. Lane label LANE-REPORT added. It gains the eleven adoption cards task-559 to task-569 as dependencies. The laneway option o6 has no switch-on card and stays hidden. Not a light card: report-page.json is on the refused list (src/tests/backlog/rule-lists-table.logic.test.ts:563).

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the mcfront-proof gate copy has no docs/reports/lanes (src/tests/surfaces/mcfront-proof.infra.test.ts:50). The card that first adds an id to accepted adds the lanes evidence path to that copy list. Each accepted edit restamps page goldens and the landing sample sha lines.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, plan grounder Plan-Grounder-T4, regression#2, reversible): task-557 C1 adds `categories` to report-page.json, and `category` and `roof_forms` to every option section. These keys are outside DEFAULT_SHA_EXCLUDES (report-schema.mjs:192), so the drawn sha moves and every existing compare subset table reads stale (report-schema.mjs:372-373). The ten ready options read RS-15 green at 23f9e6f48 and stale after C1; o5, o6 and o8 read stub. RS-15 stays PASS while accepted is empty. Before this card puts an option into accepted, re-run the compare for it on the post-557 table.

Dated note 2026-12-24 (M-246, prior text kept; task-278 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): dependency TASK-124 replaced by TASK-276; status stays LATER. task-124 reads DROPPED; its 2026-12-09 note names the carry: operator RR-1023, verbatim: "TASK-124 - CLOSE it"; the four CoA status words, the filled CoA copy (EI-D7) and the needs-a-minor-variance label go to task-276. DRAFT-6 and DRAFT-15 kept (the edit was tried on a dry copy first and both survived).
<!-- SECTION:NOTES:END -->
