---
id: TASK-16
title: LS.7 Landing sample regenerated from one typical real lot (launch-list line)
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T23:57:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.7
  - evidence:ready
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:DN
  - comp:REN
milestone: m-13
dependencies:
  - TASK-563
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.7
  - .cursor/MCFRONTEND-QUEUE.md#L498 sha256=2fccb3e82d5d
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day

Plan text at the snapshot: OPEN (lane word; the launch list is silent on build versus operator step and on dependencies)
landingPush: launch (see PUSHES.md)
slicePart: launch: landing
planNote: integrate: status OPEN (lane word; the launch list is silent on build versus operator step and on dependencies) (LS-F: origin:.cursor/MCFRONTEND-QUEUE.md:498 "Launch list (not build blockers")
who (plan text): lane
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
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): moved to the last increment (launch gate) by the operator's ruling on the Increment 1-C plan.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1264, operator, verbatim: "Isn't the mock then also valuable if we do proceed with the web version or the sample for the landing page because this is the web copy we can use."; adoption plan revision 9, Part 2): moving the web landing onto the one shared engine is the job of task-563 (ADOPT.ENGINE-2), not this card. This card depends on task-563 and keeps its own job: the landing sample regenerated from one typical real lot. It stays at m-13.

Dated note 2026-12-22 (from the scope grounder for task-563): the one-engine job for the landing is done in task-563 (the engine copy in sampleScene.ts is deleted; the file stays as glue and player); the sponsor boxes are in the sample json and ReportView.tsx, not in the scene.

Dated note 2026-12-22 (from the plan grounder for task-563, PLAN-563-v2): ADOPT.ENGINE-2 moved the landing onto the one engine; the web keeps its own timing through engineTimeOf (2400 ms each mapped onto the engine's 3450, 1.4375 times faster; retune is yours); on a built subset (T13) the engine grows an option from its own previous row; the sponsor boxes are drawn by ReportView.tsx and the sample json, not by the scene; report-no-maths.logic.test.ts:82 and the FE-05 note still call sampleScene.ts the one web scene engine module and need rewording.

Dated note 2026-12-22 (RR-1306, RR-1307, operator, verbatim: "the mock itself is a web version and it is what the sample report should look like. the user should be able to use it like I do on the mock. teh only difference is its not connected to the database we have a sample for one address."): the landing sample is the signed mock (v34, RR-1303) as a working web report for one sample address, not connected to the database. Orchestrator reading, reversible: this card owns the working sample (options, concepts window, swipe up, Build, hearts, blueprints, bubbles as the mock shows them), re-sized at registration before its plan (RR-1238) and built after the drawing cards task-564 to task-568 so it reuses their schema fields and the one engine; task-563 only moves the build animation onto the engine with the mock look and pace. Mock page files are not copied into the repo (FE-48).

Dated note 2026-12-22 (RR-1308, operator, verbatim: "essentially an exact replica of the mock.."; and from the plan grounder for task-563 under RR-1306, replacing the pace part of the note above): the landing sample is essentially an exact replica of the signed mock, measured by the comparison against it. ADOPT.ENGINE-2 moved the landing onto the one engine at the engine own pace (each 3450, RR-1306), so the sample looks like the mock; engineTimeOf now only maps a built subset onto the engine rows, and its web fold is 34,600 ms (prior 2400 each, 26,200 ms).

Dated note 2026-12-22 (RR-1309, operator, verbatim: "as we change the app in the future - so shold the landing page sample within reason"): the sample follows the app. Orchestrator reading, reversible: the sample is drawn from the same report schema, standard element set and one engine as the app report, fed by one stored sample for one address, so app changes reach it through the same generator and checks; parts that need a signed-in user or the database may differ and each difference is named on this card.

Dated note 2026-12-22 (from task-563, folded at 912f1bfa0; lane report docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md; evidence docs/reports/red-evidence/MF-151): the landing animation now plays the one engine at the mock pace (each option 3,450 ms, fold 34,600 ms) through src/components/surfaces/web/sampleScene.ts, with the engine's shadow filters mapped to the landing's own filter ids. Not proven by any test: how it looks in a real browser at 360 and 1280 px (the operator's look). The working sample of RR-1307 to RR-1309 is still this card's.
<!-- SECTION:NOTES:END -->
