---
id: TASK-541
title: >-
  TOOLS.PLAN - the plan-stage tools: a readers list, a failure-path checklist,
  mock and ruling values by script, ids re-checked at refresh, database steps
  state their grants (RR-1084, RR-1085)
status: LATER
assignee: []
created_date: '2026-12-11T15:18:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-540
priority: high
type: fix
project: McIncrement
ordinal: 212210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: plan-stage errors are the largest class of confirmed findings. About 340 critical/high plan findings over ten days (HIGH-FINDINGS-handback.txt:179-184, ~/Buildo-scratch/process-review-20261211/) group as follows.
- Plan missed a file, test, count or golden that reads what it changes: about 93, 27% (:179).
- Missing failure path: about 74, 22% (:180).
- Plan, card or ruling text disagree: about 71, 21% (:181).
- Wrong assumption about what the code or data already does: about 47, 14% (:182).
- Stale cite or id taken: about 18, 5% (:183).
- Database step: about 18, 5% (:184).
Build-stage evidence: GROUNDER-PROCESS-handback.txt:122-135 (O1 readers, O3 ids, O4 mock departures); MEASURE-B-525-538-539-handback.txt:52 (task-525 stops from plan slips).

What:
P1 READERS LIST.
- Today: no tool exists. A grep of scripts/ for "readers", "impact" and "who reads" found no such tool. scripts/analysis/narrow-panel.mjs does not exist.
- The only form is trap 7 as text (137_mcqueue.md:231) and the seat prompt of RR-0570 (MORNING-DECISIONS.md:2945, "No code, no card").
- The Files-line side is checked (scripts/hooks/check-task-files.mjs, 137 section 7.1). The reader side is not.
- Change: add a script (planner and plan-prep run it) that lists, for each path on the Files line, the importers, tests, snapshots, count and pin tests, generated outputs with their generators, and writers' --check lists. plan-prep review writes the list into the evidence folder for the seat and grounder. A listed reader that is neither on the Files line nor named "not changed, <reason>" in the plan is refused.
P2 FAILURE-PATH CHECKLIST.
- Today: knownTrapsError (rule-lists.mjs:88-107) checks one line per trap. plan-prep review refuses the plan at rule-lists.mjs:760. The list has 14 of 15 traps (137:225-238). Trap 8 and 13 touch null and placeholder values only.
- Change: a fixed block in every plan, same line form as 7.6, with the fixed cases null, link expired, request fails, row absent, user not entitled, Reduce Motion and read error. The planner brief prints it. plan-prep review refuses a plan without it.
P3 MOCK AND RULING VALUES BY SCRIPT.
- Today: none. Trap 13 (137:237) is text only, and backlog-brief.mjs has no "mock" code (grep).
- Change: a tool that copies a quoted number or word from the approved mock file or the rulings log by exact match. plan-prep review refuses a plan whose quoted mock value or ruling text is not found in its source. Where the mock file is and how a plan marks a quote are open (see 5).
P4 IDS AT REFRESH.
- Today: refreshPhase (rule-lists.mjs:1229-1290) re-proves only cites (repointCites, proveMove). It never reads ~/Buildo-scratch/ids. A grep of rule-lists.mjs and backlog-lane.mjs for ids/ledger found no ledger read. The ledger check lives outside the repo (~/Buildo-scratch/ids/check.mjs, README:7-12, used before a push, Spec 08 section 11.8).
- Change: plan-prep refresh and the launch dry run re-check every migration number, MF, FE and MB id the plan claims, against the ledger folders and the board. A taken id or a different owner is a refusal naming the id.
P5 DATABASE STEPS.
- Today: no planner line. Evidence: task-97, a new table was readable by anonymous users because the REVOKE was missing (HIGH-FINDINGS-handback.txt:~127; :184).
- Change: add a planner line, and have plan-prep refuse a plan that adds a table without its grants and row-level-security statement. The repo has no existing rule text on this (grep of the three specs for grant and RLS found only unrelated lines: NOT VERIFIED beyond that).
P6 STATE FILE (candidate).
- Today: task-525's NEXT.md was 38,178 bytes and was re-read at each restart (GROUNDER-PROCESS-handback.txt:~108). The grounder proposed a state file of about 40 lines at each commit (:111), size "small if text only" (:116). The hook for it does not exist, and the time saved is unmeasured (:118).
- Recommendation: it does NOT belong here. It is a build-stage lane practice with a commit rule, and it needs its own measurement. Put it on a later card, or on card 1 if card 1 touches the brief text. Decide on the planner's first read.

Ruling (verbatim from MORNING-DECISIONS.md):
- RR-1084. Asked: "5. Plan-stage tools and front-end tests: plan them as cards?" Operator: "1-4 yes. Let's do one card for 5.  which is more valuable or can we done both on one card.  Teh test make sense to the report page but we need flexibility to continually update the report page if we make changes. Thoughts. Pushing"
- RR-1085. Asked: Card 1 tooling, Card 2 the report page tests, "If you want item 5 strictly as one card holding both parts, say so". Operator: "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane". The log's reading is that the report-page tests are not placed by this card and are asked about once.
- RR-1091. Asked: "2. Go on Card 1 and task-126 planning now?" Operator: "Both tooling cards should have TASK numbers and lane lables.  Start Tooling TASK 1 and have Tooling TASK 2 Next.  start the fix widened TASK 126 - and then complete TASK 100. how long will each of TASK 163,496 and TASK 530 take?"
- RR-0570 is the basis for P1 (file-list check, 2026-11-29): "add it."
- RR-1083 is the yardstick: about 30% faster is worth about 5% quality. This card is time moved to plan stage with no quality cost (O1 and O4 say "Quality cost: none").

Order: second in the tooling lane (RR-1085, RR-1091). It launches only after card 1 folds, because shared files are likely: scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/rule-lists.mjs and 137_mcqueue.md. Spec 137 section 7.4 bars a change to a tool a running lane uses (cited in task-538's description).

Files: scripts/analysis/plan-readers.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/plan-readers.logic.test.ts, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts
(The planner must add generated outputs that move, for example rule-lists-by-kind.md, and any spec 08 or plan-protocol line.)

Spec lines that gain rule text (one copy each):
- 137 section 7.1 (:208), one sentence on the readers list and the id re-check at refresh.
- 137 section 7.6 (:223-238), the failure-path block, the mock/ruling quote rule and the database line. Trap 15 is the one free slot of 15.
- plan-protocol.md is only a possible home: no matching lines found.

OUTSIDE THE REPO (the drafter's text):
- The ledger ~/Buildo-scratch/ids/check.mjs changes under RR-1082 (several lane names). This card reads the ledger and must not depend on that change landing. The ledger must be read, not edited.
- No database step.

Open questions for the planner and what the drafter did not verify (Sonnet-Draft-Tools2, a read-only drafter; its text, not a ruling):
- Not read: the full text of every checked test; the lane-guard hook; where the approved mock file lives and its form (P3).
- The tooling card 1 number, and exactly which files it changes. The overlap above is likely, not read.
- HIGH-FINDINGS was read at the table (:179-184). Its "about 340" total is stated by the caller. The file itself says 338 distinct errors.
- The HIGH-FINDINGS line number for the task-97 grants finding is about :127 (not re-read exactly).
- Whether the readers list should run importer greps only or also the writers' --check lists (O1 proposes both).
- The 15-trap cap leaves one slot. The failure-path block and the database line must be a block outside the list, or the list is re-cut.
- A list is only as good as its greps, so it will not catch a reader found by a string built at run time (trap 8, "wrong assumption"). The planner should state this limit.
- The front-end test card of RR-1084 item 5 is not placed by this card (RR-1085 reading). The operator has not answered which of the two parts is the more valuable.
- P6 placement is open (the grounder's recommendation is separate).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The readers list, given a Files line, prints each reader with file:line, grouped as importer, test, snapshot or golden, count or pin, and generated output with its generator. It writes no file outside the evidence folder.
- [ ] #2 Replay: run on task-485's Files line (docs/reports/reviews/task-485/context-r1.md:59) at the commit before its fold, it lists the five props goldens and the other files the grounder found. The grounder's file (docs/reports/reviews/task-485/GROUNDER-PLAN.md:19) names the golden finding, where the plan said "no stored snapshot moves". The list must show mobile/src/constants/reportPage.ts:120 and its goldens. The test fixture is that range.
- [ ] #3 plan-prep review refuses a plan whose readers list holds a path that is neither on the Files line nor named "not changed, <reason of 30+ characters>". A red-then-green test exists.
- [ ] #4 plan-prep review refuses a plan without the failure-path block, or one with a missing case line. Tested in both directions. backlog-brief --planner prints the block.
- [ ] #5 A plan quoting a mock value or ruling text absent from its source file is refused. One quoting a present value passes. The copy tool returns the exact line.
- [ ] #6 plan-prep refresh and the launch dry run refuse a plan claiming an id with an owner other than the plan's lane, or a migration number already in migrations/. A test uses a fixture ledger. No ledger file is edited.
- [ ] #7 A plan adding a table with no grants and RLS statement is refused. One with it passes.
- [ ] #8 Every new rule line sits once in the spec. The existing tests in src/tests/backlog/ stay green. The real commit hooks pass.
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
