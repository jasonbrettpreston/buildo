---
id: TASK-284
title: >-
  PROOF.8 Proof it works, slice 8 (sixplex route word, badge, no-cost state,
  See-details...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T13:37:00Z'
due_date: '2026-11-26'
labels:
  - '8'
  - plan:PROOF.8
  - unverified
  - R10
  - LANE-REPORT
  - McAdopt
  - McAdopt-SwitchOn
milestone: m-10
dependencies:
  - TASK-205
  - TASK-194
  - TASK-193
  - TASK-279
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#8/PROOF.8
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L711
    sha256=a551450e6f8d
documentation:
  - backlog/docs/increments/doc-11 - Increment-8-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 11042
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: PROOF.8 Proof it works, slice 8 (sixplex route word, badge, no-cost state, See-details disclosure; the S-A-min cohort). Pass criteria (each automatic where a check exists, else REVIEWED-PASS by a fresh reviewer): (a) the scenario page rendered for the 25 golden lots on the test stack through the admin/tester route (10a), one screenshot per lot as evidence; (b) every main and See-details element of the slice shows a number or the exact pending word "Not yet evaluated"; (c) every number equals the McProof key; (d) storage proof: a lot opened once is stored with its stamp, a stale stamp is recomputed, no record exists for an unopened lot; (e) compliance rows marked AUTO-PASS, REVIEWED-PASS or GAP (Airtight V3 / Spec 132, Spec 126/128, McStorage v2, key match, design fit, hooks plus full suite on the current tip); GAP not accepted by the operator means not DONE.

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day (no measured source; size at the build pass)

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
- [ ] #9 (f) report-schema.mjs --check strict for Option 8, the six-plex, and the full comparison set for it green and current to the page-table sha: the bound, served and populated check (the merged task-220).
- [ ] #10 (g) the operator's look on his phone at 100% and 130% text is recorded for Option 8.
- [ ] #11 (h) the flip: Option 8 (o8) is added to accepted in scripts/surfaces/_schema/report-page.json and the outputs are regenerated.
- [ ] #12 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #13 M2: applies: criterion (f), the comparison evidence for Option 8 on every switch, generated, current and green.
- [ ] #14 M3: report-schema.mjs --check strict (RS-13) for Option 8.
- [ ] #15 M4: every field Option 8 shows traces to the signed field table or a page-text key, checked from the evidence.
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
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1269, operator, verbatim: "1. yes", read as list B item 1 (merge the older check cards into the switch-on card of the same increment) and confirmed by RR-1270, operator, verbatim: "1-4 yes" (item 4 also: the six-plex stays hidden until its switch-on card); RR-1267, operator, verbatim: "3. yes" and "4. yes"; RR-1018; RR-0544; adoption plan revision 9, Part 2): this card is the switch-on card for Option 8, the six-plex: it proves the option and then flips it. It is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line and the acceptance lines M1 to M7, each answered for this card. Criteria (a) to (e) stay; (f) to (h) are added as acceptance lines, and (h) is the accepted entry. The line landingPush: none (evidence files; no repo change beyond the tool in PROOF.TOOL) now reads: one repo change, the accepted entry. Lane label LANE-REPORT added. task-220 (the measured check C-8) is merged into this card as criterion (f), and TASK-220 is removed from its dependencies, because a dependency merged into the card that depends on it is never DONE (scripts/analysis/backlog-next.mjs isDone). Not a light card: report-page.json is on the refused list (src/tests/backlog/rule-lists-table.logic.test.ts:563).

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: o5 and o8 have no app test page, so ADOPT.COMPARE writes stub tables and RS-15 reads stub; each card needs a test page before it can go green. o5 starts outside ready by the task-560 card text, not by an operator word.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, plan grounder Plan-Grounder-T4, reality-check#5, reversible): task-557 declares `roof_forms: 2` on o8 in report-page.json. It matches the mock rows option-8 and option-8P and is pinned by task-557's T12. It is the one declared roof-form count that no roof flag backs: o8 has no roof_flat_ or roof_pitched_ flags, so the category gate cannot cross-check it. When this card switches o8 on, cross-check that 2 against o8's roof arms, and add the roof flags or correct the count in the same commit.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, plan grounder Plan-Grounder-T4, regression#2, reversible): task-557 C1 adds `categories` to report-page.json, and `category` and `roof_forms` to every option section. These keys are outside DEFAULT_SHA_EXCLUDES (report-schema.mjs:192), so the drawn sha moves and every existing compare subset table reads stale (report-schema.mjs:372-373). The ten ready options read RS-15 green at 23f9e6f48 and stale after C1; o5, o6 and o8 read stub. RS-15 stays PASS while accepted is empty. Before this card puts an option into accepted, re-run the compare for it on the post-557 table.
<!-- SECTION:NOTES:END -->
