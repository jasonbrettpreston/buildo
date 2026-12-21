---
id: TASK-276
title: 'CO.6 u rows and drift gate: logic_variables rows u_single, u_multiplex,...'
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-21T15:05:00Z'
due_date: '2026-11-26'
labels:
  - L
  - plan:CO.6
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:RH
  - comp:GO
  - comp:ID
  - comp:STO
  - comp:AV3
  - comp:HS
  - comp:BYL
  - comp:RDG
  - comp:BLD
  - comp:MCP
  - comp:DDV
  - comp:FIT
milestone: m-13
dependencies:
  - TASK-262
  - TASK-188
  - TASK-274
  - TASK-272
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#L/CO.6
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L527
    sha256=30bff42e59d3
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1189
    sha256=59a36f233a6d
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L521
    sha256=3cf8456cefc4
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1
    sha256=d135bbb42913
documentation:
  - backlog/docs/increments/doc-14 - Increment-L-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 14015
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: CO.6 u rows and drift gate: logic_variables rows u_single, u_multiplex, u_single_suite, u_suite (names proposed, confirmed at Q-COAN) with the bound Q-UBOUND sets, settings migration, drift gate (FAIL when a variable differs from its audit or the audit AOR(s) version is stale), values reach users through the settings sha: the settings migration moves it and stored records recompute on next open (no all-lot rerun); a bounded-cohort rerun is kept only if the proof set needs it (UNVERIFIED, checked at the build pass); coa_factor.fit_basis feeds the CoA confidence pill; u_suite has its own cohort (not the M-70 principal-form arm)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1 day build; the all-lot DB job is dropped

Plan text at the snapshot: WAITING CO.5, Q-UBOUND
landingPush: the push that carries L.6 (GUESS push 12); rerun after it
slicePart: SLICE (7); SUPPORT S4
planNote: integrate: dependsOn ["CO.5","CO.2","L.5b"] (Spec 137 rule 9: the CO.6 Layer 3 rerun is a DB job; serial after the MB-38 fill. See finding F-RERUN (one recapture): ruling Q-CORERUN folds it into the fill)
planNote: storage-policy: dependsOn CO.5,CO.2,ST.P2 (u is read at request time and a u change moves the settings sha, so stored records recompute on open: no all-lot rerun to wait for)
planNote: storage-policy: title values reach users through the settings sha: the settings migration moves it and stored records recompute on next open (no all-lot rerun); a bounded-cohort rerun is kept only if the proof set needs it (UNVERIFIED, checked at the build pass) (no refill after a stamp move)
planNote: storage-policy: hours GUESS 1 day build; the all-lot DB job is dropped (no all-lot rerun)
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
DATED NOTE 2026-12-07 (board record by the orchestrator; the O1 line of PLAN-188-v3 on task-188; plan grounder note (g)): this card (CO.6) is the home of the suite AOR read and of the no_suite emission; task-188 stores the suite rows as Not yet evaluated and leaves both here. This card also amends lock L3 in the same commit that fits the factor (PLAN-188-v3: L3 is scoped to the unfitted state).

Dated note 2026-12-09 (orchestrator; operator RR-1023; joined from task-124, closed MERGED): this card registers, in the same commit that connects the CoA answer to the Can you build bigger? line, the status words for not_evaluated:coa_factor_unfitted:single, :multiplex, :single_suite and :suite (ruled word Not yet evaluated, element R+7; the renderer refuses a not_evaluated status with no text, src/lib/surfaces/report/core.ts:345), the filled copy EI-D7 (Possibly. Similar homes nearby were approved by the Committee of Adjustment for up to about {size}. Approval is not guaranteed.) and the estimate, needs a minor variance label. Source: ~/Buildo-scratch/lanes-20261209/plan124/PLAN-124-and-engine-queue-handback.txt and the planner's second hand-back on task-124.

Dated note 2026-12-09 (orchestrator; RR-1018 MD:5409, RR-1023, RR-0762 D2 MD:3968; grounder Sonnet-Rule-P191 RULING 3): two items join this card. (1) The renovation CoA row of LC-49 (131_lot_configuration_policy.md:77; 78:1254, :1261; renovation rows coa_status not_applicable:no_coa_form) stays owed; task-191 does not build it; Option 7's "Can you build bigger?" reads "Not yet available" (RR-0762 D2) until this card answers it. LC-49's text is not amended. (2) The semi renovation CoA line SL-COA-S56 joins here and waits on the semi type (task-160).

Dated note 2026-12-19 (orchestrator, records only; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add"; RR-0544, larger cards; RR-1192 item 3 and RR-1195; owed row iv of task-553; RR-1007 item 3, RR-0762 D2; placed by the route grounder Sonnet-Route-Owed-553): task-553 builds the How? link and the Building bigger sheet on Options 1 to 4 only. The page table has no How? part on Options 5 to 8, and the page texts (how.h, how.step.1 to how.step.3, how.note) are common keys. When this card connects the real "Can you build bigger?" answer to Options 5 to 8, it also adds the How? link and the sheet there from those same keys, and no new wording is needed. Until the answer is real those options keep their waiting text and no How? link. This note adds no new card.

Dated note 2026-12-20 (orchestrator; RR-1222 item 2, operator, verbatim: "I think this question is relevant for the back, back and up and expand envelope but not for the rest - the expand envelope is the same as detached house - but I think we should wait on this for a future iteration - its not urgent"; RR-1018; RR-0544; the earlier notes are kept): one more item joins this card with the renovation CoA row of LC-49 of the note of 2026-12-09. The Can you build bigger? block on the renovation options is for Back, Back and up and Expand envelope only; Gut job and the two basement options keep the stored status not_applicable with reason no_coa_form and draw no block. It is a future iteration and not urgent. task-138 builds the six renovation sections without the block and retags its owed entry to this card.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1222 item 2; RR-1224; RR-1225; plan ruling Sonnet-Pre-554): the future iteration of the renovation sections (B12 on o7, o9, o10) also carries the From above and From the side figure rows of o9 to o13, built by task-554 as waiting rows tagged task-276; their binding waits for the engine rows of the five types and for the operator's look at mock v27 (RR-1233). o9's four from-above figures (Addition, Width, Rear, Footprint) are stored today under renovation_addition and wait only for that look.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1025; RR-1229; plan ruling Sonnet-Plan-554, round 1, reality-check#1, reality-check#2 and reality-check#6): added to the note above. The row set of o10 to o13 is a placeholder pending the operator's answer (item 1). A no changes only the table: the pending rows of o10 to o13 become what he names, as words and parts only; no code changes. o9 and o10 with a computed 0 (no up part and no Back; no gain) show 0 sq ft today; their Not yet evaluated rule is owed here. Also owed here: the See details sentence for the missing_input and house row reasons, which have no status text today.

Dated note 2026-12-20 (orchestrator; plan fold check Sonnet-Plan-554): item 1 of the note above is this: on Expand Envelope, Full Gut Job and the two basement options, the From above and From the side views carry seven waiting rows that read Not yet evaluated because the engine works out no such figures for these types; he is asked at the close look item whether to keep the seven, show fewer, or show none on each of the four; the question and its recommendation are in docs/reports/reviews/task-554/GROUNDER-PLAN.md, Operator items.

Dated note 2026-12-20 (orchestrator; RR-1018; task-554 Final Summary, the note it left owed; route ruling Sonnet-Route-554-C3): the lock R2c of src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts now judges the renovation sections. A later card that binds Back figures on o9 (building type renovation_addition) is green under R2c; binding reno_back rows on o10 to o13 would be red, because the stored rows exist only for renovation_addition. task-555 changes none of this card's items: o9 and o10 with a computed 0 still show 0 sq ft, and the See details sentences for the missing_input and house row reasons are still owed here. Once real entries exist (after the switch flip) these states can reach a user, so they are settled before the flip.

Dated note 2026-12-21 (orchestrator; RR-1018; plan review round 1 of task-555, ruling Sonnet-Grounder-555, regression#3; PLAN-555-v4 section 3.9): the note of 2026-12-20 on this card said its states are settled before the flip. That is now condition 4 of the flip rule, and the flip has a card: task-556 raises the seed max bound of house_details_entry_enabled and turns the switch on only when, among its five conditions, this card's states are settled: o9 and o10 with a computed 0 (Back and up, Expand Envelope) no longer show 0 sq ft, and the See details sentences for the missing_input and house row reasons are written.
<!-- SECTION:NOTES:END -->
