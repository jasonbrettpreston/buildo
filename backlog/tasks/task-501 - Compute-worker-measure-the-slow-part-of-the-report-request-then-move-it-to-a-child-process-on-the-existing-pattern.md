---
id: TASK-501
title: 'Compute worker part A: measure the slow part of the report request'
status: BUILT
assignee:
  - '@lane-mcapp501'
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T15:43:00Z'
labels:
  - LANE-PHONE
  - McApp
milestone: m-3
dependencies:
  - TASK-481
references:
  - docs/reports/reviews/task-501/GROUNDER-PLAN.md
  - docs/reports/reviews/task-501/TRIAGE-PLAN.md
  - docs/reports/reviews/task-501/seat-integration-1.md
  - docs/reports/reviews/task-501/seat-reality-check-1.md
  - docs/reports/reviews/task-501/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-04/mcapp501/REPORT.md
  - docs/reports/lanes/2026-12-04/mcapp501/GROUNDER.md
  - docs/reports/lanes/2026-12-04/mcapp501/TRIAGE.md
priority: high
type: build
ordinal: 3010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings:
- No user gets any benefit from this card until the web live switch is on. MAXBLD_WEB_LIVE is false (src/lib/surfaces/maxbld-web.ts:22), so every field below holds a value only in a build with the switch on.
- The server measures where a report's compute time goes (the compute phases in the lookup log).
- Its log shows when the phone sent each request. That time is for ordering requests from one device and for a rough clock check only. It cannot show a queueing delay.
- The core's time on the 25 golden lots is measured with no database, and so is the cost of one child-process round trip. The figures are committed at docs/reports/lanes/2026-12-04/mcapp501/measure.out, where a summary can quote them.
- Part B, moving the core into a child process, is task-505. This card builds no child.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0749, operator: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (MD:3887; as put: build Part A, the measure, only now, and bring the measured number before Part B.)
- RR-0696, operator: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (item 12 as put: measure first, then move the slow part to a child process on the existing pattern; MD:3589-3590).
- RR-0686, operator: "Task 481- This is an issue - the requests need to be worked on in parellel" (MD:3539). task-505 carries it.
- RR-0685, operator: "Task 481 - ... Q2 y" (the worker card also logs the phone's send time; MD:3533-3534).
- RR-0668 Q1, "approved" (MD:3423): the task-481 measure of the ten-second search wait (reading at MD:3424). It approves a measure, not a card.
- RR-0732, operator: "yes yes (RR-0693)" (MD:3792): yes to creating the six missing cards (MD:3794). Commit 3f473fbe6 made them and names task-501 among them.
- RR-0731, operator: "all tasks should have lane labels" (MD:3786).

Replaces (RR-0693; its replace-part use is at MD:3677 and MD:3747): the part of task-481 that its lane report names as moved off: "the compute worker (requests in parallel, RR-0686) to its own card (RR-0668)" (docs/reports/lanes/2026-12-02/mcapp481/REPORT.md:22). Under RR-0749 this card holds the measure, and task-505 holds the child.

Plan: ~/Buildo-scratch/lanes-20261204/planners/PLAN-501-v3.md. It has Part A, which measures the compute phases and the phone's send time, and step M, a no-database measure of the core and of one child round trip on the 25 golden lots. The card ends at commit 3, with measure.out committed.

Not in scope:
- The child process, its time limit and its setting, the concurrency questions and the in-process fallback (task-505).
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling.
- worker_threads.
- Turning on the web live switch.
- task-82's 100-lot timing.
- Any database step.
- The walk read with the switch on. The orchestrator owes it after the fold.

Conflicts:
- task-499: useParcelLookup.ts, its test and Spec 100. Build this card first. task-499 is planned after this card folds.
- task-505: depends on this card and edits report-compute.ts after it.
- task-495 and task-489: no shared path.

Depends on: task-481 (BUILT and pushed). task-82 (BUILT, on the board) is read, not changed.

Size: GUESS about 45,000 characters, summed from the size of each file each commit touches (plan section 6). That is under the bound of about 80,000 per part, so the review has one part (docs/specs/00-architecture/137_mcqueue.md:209).

Queue row: claimed by the orchestrator at launch (the planner claims no id).

Files: backlog/tasks/task-501 - Compute-worker-measure-the-slow-part-of-the-report-request-then-move-it-to-a-child-process-on-the-existing-pattern.md, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/tests/report-compute-phases.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/parcels-lookup-page.logic.test.ts, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/useAnswerParcelLookup.hook.test.tsx, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts, docs/reports/lanes/2026-12-04/mcapp501/measure-child.cjs, docs/reports/lanes/2026-12-04/mcapp501/measure.out, docs/reports/lanes/2026-12-04/mcapp501/red.out
<!-- SECTION:DESCRIPTION:END -->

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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-501-v3. task-501, the compute worker, Part A: the measure. Type build, phone lane, planned lane mcapp501. This is plan v3, cut under RR-0749 (MD:3887): this card is commits 0 to 3, and Part B is task-505. Plan review round 1 is folded (docs/reports/reviews/task-501/GROUNDER-PLAN.md). Every cite was re-read at board HEAD fad8576a5. git diff --stat 818fb013c..fad8576a5 over src, mobile, scripts, .husky, docs/specs and the Dockerfile is empty.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

1. THE RULE IT RESTS ON (quoted)
- RR-0749. Operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (MD:3887). As put to him: build Part A, the measure, only now. Part B is task-505.
- RR-0696 item 12. Operator, verbatim: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3589). The reading at :3590: "12 yes = compute worker: measure first, then move the slow part to a child process on the existing pattern." This card is the "measure first".
- RR-0685, operator, verbatim, part: "Task 481 - Q1 - we are running this on a local machine - my question is this what would happen for a normal user Q2 y" (MD:3533). The reading at :3534 says Q2 yes means the worker card also logs the phone's send time. It is the source of A2.
- RR-0668 Q1, "approved" (MD:3423). Its reading (MD:3424) is the task-481 measure of the ten-second search wait. It approves a measure, not a card.
- Own card. RR-0732, verbatim: "yes yes (RR-0693). ..." (MD:3792). Its ruled line is yes to creating the six missing cards (MD:3794). The commit that made them, 3f473fbe6, names task-501 the compute worker among them. RR-0693's verbatim is only "1 yes 2 yes" (MD:3574). The rule that a new card replaces part of a running card is its use at MD:3677 and MD:3747. task-481's lane report names this part as moved off that card (docs/reports/lanes/2026-12-02/mcapp481/REPORT.md:22). RR-0731: "all tasks should have lane labels" (MD:3786).
- RR-0686 (requests in parallel, MD:3539) is carried by task-505, which reads measure.out.
- Principles served: every number is measured before any design (the card's "Measure first").

2. WHAT IS TRUE AT HEAD (read, not assumed)
- The switch is off: MAXBLD_WEB_LIVE = false (src/lib/surfaces/maxbld-web.ts:22). computeLot returns null before any read (src/lib/parcels/report-compute.ts:83), and readOrComputeLot returns NOTHING (src/lib/parcels/report-record.ts:142). So no user has a report computed today, and no user gets any benefit from this card until the web live switch is on. Every phase field added below holds a value only in a build with the switch on (trap 8).
- The core call `const out = materializeRows([row], { config, lookups });` runs synchronously (report-compute.ts:105). The reads before it are awaited pool queries (:84, :86, :94, :99-100, :102). The dynamic imports (:87-89) cost CPU on the first call, and config_ms holds them. The claim that the core blocks the event loop is read from the code, not proven by a measure. The walk source labels its own blocked-loop reading as an inference (PHONE-WALK-SORT-20261126.txt:83).
- Measured on the walk, before task-82: compute_ms 21,879, the whole compute of one request, not the core alone (~/Buildo-scratch/lanes-20261126/PHONE-WALK-SORT-20261126.txt:79-83).
- task-82's figures come from synthetic pools with no database and are informative only (docs/reports/lanes/2026-12-03/mcengine82/measure.out:1). After task-82, one garden-suite type takes at most 624 ms at the golden pool (:57) and 1,002 ms at the 1,271 pool (:61). A lot runs three garden-suite types plus about 0.25 s of other rows (:1).
- The phone: fetchParcelLookup calls fetchWithAuth with no options (mobile/src/hooks/useParcelLookup.ts:41-52). fetchWithAuth merges options.headers (mobile/src/lib/apiClient.ts:23-26), and its 401 retry sends the same options again (apiClient.ts:85-93). The report screen's give-up is REPORT_GIVE_UP_MS (useParcelLookup.ts:132, used at :142 and :213).
- Lookup log: src/app/api/parcels/lookup/route.ts:145-167. compute_ms is at :162, and pre_ms and started_at are at :165-166. The task-481 A1 stamp `const tArrive = Date.now();` is the handler's first statement (:75).

3. WHAT IS BUILT
- A1. computeLot returns phases in whole milliseconds, under seven keys: read_ms, config_ms, lookups_ms, batch_sql_ms, core_ms, child_ms, project_ms. core_ms is always the materializeRows call alone. child_ms is the spawn and JSON round trip as the server sees it. It is null on this card, and task-505 fills it. phases stays optional on ComputedLot (`phases?:`). LotOutcome gains `phases: ComputePhases | null`. One nullability rule: phases is null exactly when no compute ran to a page (NOTHING, a stored page, and a compute that ends in a miss, report-record.ts:152). It is non-null only when source is computed. lookup-flow.ts passes it on beside computeMs (:109, :136, :162). The route logs it as compute_phases, and it never enters the response body. It holds times only, never a ref, q or address.
- Constraint line for report-compute.ts (src/tests/customer-report-compute.logic.test.ts, unedited on this card). The timers start after the first statement, `if (!MAXBLD_WEB_LIVE) return null;` (:138-141). The file holds exactly two MAXBLD_ tokens, comments included (:143). The word catch appears nowhere, comments included (:219-221). No line starts with let, and the file has no new Map( and no memo (:222). None of the C7 words appear (:287; C7 is :282-289).
- A2. The phone's send time. fetchParcelLookup builds the header x-client-sent-at: new Date().toISOString() inside itself on every call, so each retry of the query sends its own time. A 401 retry inside fetchWithAuth sends the first attempt's options again (apiClient.ts:85-93), so that retry logs the first attempt's time. This is intended: the field is the attempt's first send. The route reads the header after tArrive, never before (481 F20). It keeps the value only if it matches the strict ISO form ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$ and Date.parse reads it. It then logs new Date(parsed).toISOString() as client_sent_at. Any other value, including an email or a raw q, logs null. The figure serves same-device ordering and a coarse clock-skew check only. No wait or queueing delay can be derived from it, because the phone and server clocks differ (481 F2; OPT-LANE-PHONE-RECORDS.md:348). The header leaves types.ts, the contract descriptor and the census untouched. The Spec 100 dated note names it (commit 3).
- M. The measure, with no database. It is committed at commit 3, the last commit of this card. The script is docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts. The lane runs it from the lane root as npx tsx docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts. Inputs: the 25 golden batch rows from goldenBatch() in src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:123. The fixtures are in src/tests/fixtures/layer3/golden-25/, and the step's golden-25 test is golden-25.logic.test.ts in the same folder. The config is built the way customer-report-compute.logic.test.ts:73-78 builds it. Per lot, over 3 repetitions, the script records:
- the in-process materializeRows time;
- one spawn-and-JSON round trip through docs/reports/lanes/2026-12-04/mcapp501/measure-child.cjs (node start, core load, materializeRows, JSON both ways);
- the stdin and stdout bytes;
- the child's peak memory (process.resourceUsage().maxRSS).
These are golden-pool figures. measure.out carries beside them the walk figure (21,879 ms, the whole compute, before task-82). measure.out records the maximum core time over the 25 lots and, beside it, the derived 1,271-pool figure (3 x 1,002 ms + 250 ms, derived from task-82's measure.out:61, not measured).
The card ends here. The figures are written to docs/reports/lanes/2026-12-04/mcapp501/measure.out, the path a summary quotes. This card has no decision rule and builds no child. task-505 reads measure.out.
- This card claims no phone build, so the fresh-worktree proof of 98_mobile_testing_protocol.md:128 is not invoked.

4. TESTS (written first, proven red, then green)
- Commands. One web suite: npx vitest run <path>. The phone suites: npm --prefix mobile run test:ci -- --coverage=false useParcelLookup useAnswerParcelLookup.
- New mock rows use the typed factories of src/tests/factories.ts where one exists. The scripted pools (customer-report-compute.logic.test.ts:93-107) and the gate test's mocks are reused as they are (00_engineering_standards.md:100).
- New src/tests/report-compute-phases.logic.test.ts, P1-P6. They use the scripted pool and the vi.mock core the existing test uses.
- computeLot returns phases with the seven keys. Each is a whole number of at least 0, and child_ms is null.
- NOTHING, a stored page and a compute miss give phases null; source computed gives non-null phases (the pair asserted).
- lookup-flow passes phases on.
- The route log carries compute_phases and client_sent_at.
- A malformed header and an over-long header log null, and the log never holds the raw header text.
- src/tests/parcel-lookup-gate.infra.test.ts. The L1 pins are at :958-987.
- New L1-d to L1-h sit beside them:
  - an ISO header logs ISO;
  - no header logs null;
  - a malformed header and an over-long header log null;
  - a header holding an email or the raw q (RAW_Q, :107) logs null, and its text is absent from the log (the L1-c pattern, :980-987);
  - tArrive stays the first statement.
- The readOrComputeLot mock (:72-79) carries phases: null in all four returns.
- The spies at :84-86 and :341-358 stay green.
- src/tests/report-record.logic.test.ts: readOrComputeLot passes phases on from computeLot, and gives null for NOTHING, a stored page and a compute miss.
- src/tests/report-record.infra.test.ts: the toEqual at :310 gains phases: null, with a dated note.
- src/tests/parcels-lookup-page.logic.test.ts: served() at :57 gains phases: null, with a dated note. Without it, a required LotOutcome.phases fails the typecheck.
- mobile/__tests__/useParcelLookup.test.ts: SEND1 checks that fetchParcelLookup passes x-client-sent-at as an ISO time on the q and parcelId forms. Eight exact-argument pins turn red because of the new second argument, in two files: useParcelLookup.test.ts:111, :113, :119, :126, :135, :203, :249 and mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:36. Each is re-pinned with expect.objectContaining for the header, with a dated note.
- These stay green and are not edited:
- src/tests/customer-report-compute.logic.test.ts (C1-C9, under the constraint line);
- src/tests/parcels-tracked.infra.test.ts (:440; phases? is optional on ComputedLot);
- mobile/__tests__/reportChecked.behaviour.test.tsx;
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx;
- mobile/__tests__/apiClient.test.ts.
- When they run. Pre-commit runs typecheck, lint and the related run of staged src and scripts files (.husky/pre-commit:54-85). It has no phone step, so the phone tests run at pre-push (pre-push-checks.sh:12-13).

5. COMMITS
0. Task file to RUNNING, alone. The orchestrator writes the queue row on the board before launch (RR-0690 decision 4).
1. A, red: P1-P6, L1-d to L1-h, the report-record case and SEND1, staged and refused by the hooks. The red output goes to docs/reports/lanes/2026-12-04/mcapp501/red.out.
2. A, green: report-compute.ts, report-record.ts, lookup-flow.ts, route.ts, useParcelLookup.ts and the re-pins (the gate mock, report-record.infra.test.ts:310, parcels-lookup-page.logic.test.ts:57, the eight phone pins).
3. M: measure-core.mts, measure-child.cjs and measure.out, committed under docs/reports/lanes/2026-12-04/mcapp501/ (allowed beside the Files line, scripts/hooks/check-task-files.mjs:70). A task-notes line quotes the maximum core time and cites the measure.out path. The same commit holds the Spec 100 section 2 item 8 dated note. The note names compute_phases, client_sent_at and the x-client-sent-at request header, and quotes RR-0696 item 12 and RR-0749. The system map does not move: Spec 100's Target Files (:203) is not edited, and the map is generated from Target Files only (src/tests/system-map.infra.test.ts:28). Review and close follow, at BUILT. Owed afterwards, as an orchestrator step: one walk read with the switch on in a walk build, to read compute_phases and client_sent_at from the real log.
Commit messages name no M-, LC-, R-XX, INV- or BOOT- token. The queue row is named in words.
Push review:
- One push holds commits 0 to 3.
- The push runs .husky/pre-push-checks.sh:7-14 in order: the mcbylaws gate, step-validate staged and all, spec-split, typecheck, the phone typecheck, the phone tests, and the full web suite at 8 forks.
- Trailers: Task: task-501 on every commit (scripts/hooks/check-backlog-task.mjs; CLAUDE.md Prime Directive 12). Operator-Ruling: RR-0696 and RR-0749 on commits 2 and 3. No Spec-diff line is owed, because no staged path is under scripts/lib/compute/.
- The lane does not push, because the lane guard refuses a push (137_mcqueue.md §7.3). The orchestrator pushes through the push station, which runs the gate in --ci mode (pre-push-checks.sh:4-5). Operator tty step: none.

6. SIZE (GUESS: summed from the size of each file each commit touches; MEASURED only on the lane branch)
- A, commits 0-2: about 36,000 characters (route 2,500; lookup-flow 1,500; report-compute 3,000; report-record 2,000; useParcelLookup 1,500; phases test 9,000; gate test 4,000; report-record logic test 1,500; report-record infra re-pin 500; parcels-lookup-page re-pin 300; phone test 4,500; hook test 400; red.out 2,000; task file 3,000).
- M, commit 3: about 8,000 (measure-core.mts 4,000; measure-child.cjs 1,000; measure.out 3,000), plus the Spec 100 note at about 1,500.
- Whole: about 45,000 characters. That is under the bound of about 80,000 per part (docs/specs/00-architecture/137_mcqueue.md:209), so the review has one part.

7. CONFLICTS AND ORDER
- task-499 (phone, not launched; Files not set). By task-492's carried list (~/Buildo-scratch/lanes-20261203/mcapp492/DESC-492-v2.md:5), it will change mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts and docs/specs/03-mobile/100_mobile_parcel_cost_tool.md. This card can be built first. task-499's plan is then written, or re-read, after this card folds.
- task-505 depends on this card. It edits report-compute.ts after this card and reads measure.out.
- task-495 and task-489: no shared path on this card. task-489 changes read-stored.ts, whose readers report-compute.ts imports (:26). This card does not edit that file.
- task-82 is BUILT and on the board. Nothing is held.

8. NOT BUILT
- The child process, its tests, its time limit and setting, the in-process fallback, the concurrency ceiling and the kill on disconnect (task-505).
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling.
- worker_threads.
- Turning on MAXBLD_WEB_LIVE.
- The 100-lot timing owed by task-82 (O3).
- Any database step.
- The system map.

9. CARRIED ITEMS
- From task-481: F1 (worker card owed: this card and task-505). F2 (log both raw times, never prove a wait): A2. F20 (tArrive first): A2 and the gate cases.
- The analysis traps (OPT-LANE-PHONE-RECORDS.md:342-348):
- The log spies require no raw q (parcel-lookup-gate.infra.test.ts:348-358).
- The security lens fires on Files entries matching SEC_WORDS (scripts/analysis/rule-lists.mjs:276, :280; the earlier cite :193 was the JOINED_ID export). A2 bounds the header with the strict ISO form.

10. OPEN QUESTIONS
None on this card.

Known traps:
1: not applicable, no test count is moved by two commits of this card; each re-pin (gate mock, report-record.infra :310, parcels-lookup-page :57, the phone pins) moves once, in commit 2
2: not applicable, no generated output moves: no seed row, no SQL statement and no Target Files edit, so src-sql-ledger.json, the logic-variable outputs and the system map stay unchanged
3: applies, section 5: commit messages carry no M-, LC-, R-XX, INV- or BOOT- token and name the queue row in words
4: applies, header and section 2: every cite re-read at fad8576a5, with no code or spec change since 818fb013c; no cite points into a file a running lane is changing
5: not applicable, no page-table key is added or removed; the change is the lookup log, the phone request header and a lane measure
6: not applicable, no new file under a chk3 glob (src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*) and no new dependency
7: applies, section 4: pins found by grep are the gate mock (:72-79, four returns), report-record.infra.test.ts:310, parcels-lookup-page.logic.test.ts:57 and the eight phone pins in two files; each file is on the Files line and each pin is re-pinned with a dated note
8: applies, section 2 first bullet and A2: phases read the compute only when MAXBLD_WEB_LIVE (maxbld-web.ts:22) is true; client_sent_at comes from the request header and is null from an older phone build
9: not applicable, no golden is captured or carried over; step M reads goldenBatch as it is and writes no fixture
10: applies, the Files line is written once, in the Description (DESC-501-v3); this plan refers to it and does not repeat it
11: not applicable, no loop round or prereg record is written by this card (no scripts/surfaces or src/lib/surfaces path); UNVERIFIED against the protected-paths policy file, see the report
12: not applicable, no screen changes; the phone change is one request header in fetchParcelLookup with no layout at 375px or tablet
13: not applicable, no no-value or placeholder copy is added or changed; the only new text is two log field names and a request header name
14: applies, section 9: task-481 F1, F2 and F20 and the analysis build-error traps are carried; the child and its questions are named in the not-built list as task-505

Plan review round 1: 40 folded, 27 task, 26 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-501/GROUNDER-PLAN.md; triage docs/reports/reviews/task-501/TRIAGE-PLAN.md
plan-compliance-inc-1#4 MED folded One nullability rule
plan-compliance-mobile-90#1 MED ruling RR-0749
plan-compliance-mobile-90#2 MED task task-505
plan-compliance-mobile-90#3 MED folded The note names compu
plan-compliance-mobile-98#1 HIGH ruling RR-0749
plan-compliance-mobile-98#2 MED ruling RR-0749
plan-compliance-mobile-98#3 MED folded Eight exact-argument
plan-compliance-mobile-98#4 MED folded RR-0686 (requests in
plan-compliance-mobile-98#6 MED folded These are golden-poo
plan-compliance-mobile-99-p1#1 MED task task-505
plan-compliance-mobile-99-p2#1 HIGH ruling RR-0749
plan-compliance-mobile-99-p2#2 HIGH folded the 25 golden batch
plan-compliance-mobile-99-p2#3 MED folded NOTHING, a stored pa
plan-compliance-mobile-99-p2#4 MED folded core_ms is always th
plan-compliance-ms-1#2 MED folded RR-0686 (requests in
plan-compliance-ms-1#3 MED task task-505
plan-compliance-ms-1#4 MED folded child_ms is the spaw
plan-compliance-ms-1#5 MED task task-505
plan-compliance-ms-1#7 MED folded readOrComputeLot pas
plan-compliance-plan-protocol#1 HIGH ruling RR-0749
plan-compliance-plan-protocol#3 MED folded Commands. One web su
plan-compliance-plan-protocol#4 MED folded The push runs .husky
plan-compliance-step-132#1 MED task task-505
plan-compliance-step-132#3 MED folded committed under docs
plan-compliance-step-132#4 MED task task-505
plan-compliance-step-132#5 MED task task-505
plan-compliance-step-132#6 MED task task-505
plan-compliance-surface-136#1 MED task task-505
plan-compliance-surface-136#2 MED folded It is committed at c
plan-engineering-eng-all#1 HIGH ruling RR-0749
plan-engineering-eng-all#2 MED ruling RR-0749
plan-engineering-eng-all#3 MED ruling RR-0749
plan-engineering-eng-all#4 MED ruling RR-0749
plan-error-paths#1 HIGH ruling RR-0749
plan-error-paths#2 HIGH ruling RR-0749
plan-error-paths#3 MED task task-505
plan-error-paths#4 MED task task-505
plan-security#1 MED task task-505
plan-security#2 MED task task-505
plan-ux#1 HIGH ruling RR-0749
plan-ux#2 MED task task-505
integration#1 HIGH folded served() at :57 gain
integration#2 HIGH folded the toEqual at :310
integration#3 HIGH folded and mobile/__tests__
integration#5 HIGH ruling RR-0749
integration#6 HIGH ruling RR-0749
integration#7 HIGH folded Constraint line for
integration#10 MED folded a compute that ends
integration#11 MED folded The readOrComputeLot
integration#12 MED ruling RR-0749
integration#13 MED ruling RR-0749
integration#14 MED folded useParcelLookup.ts:1
integration#15 MED folded The system map does
reality-check#1 HIGH folded Its reading (MD:3424
reality-check#2 HIGH ruling RR-0749
reality-check#3 MED ruling RR-0749
reality-check#4 HIGH folded measure.out records
reality-check#5 MED folded the whole compute of
reality-check#6 MED folded one spawn-and-JSON r
reality-check#7 MED ruling RR-0749
reality-check#10 MED folded No user gets any ben
regression#1 HIGH ruling RR-0749
regression#2 HIGH ruling RR-0749
regression#3 MED ruling RR-0749
regression#4 MED ruling RR-0749
regression#5 HIGH folded It keeps the value o
regression#6 HIGH ruling RR-0749
regression#7 MED folded It is non-null only
regression#8 HIGH folded fetchParcelLookup bu
regression#9 MED ruling RR-0749
regression#10 HIGH ruling RR-0749
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0749 · task-501 · Backlog; operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc.")

2026-12-04 taken on the board at lane launch (lane mcapp501, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp501, branch wf2/mcapp501), RR-0240

2026-12-04 lane mcapp501 session 1: building PLAN-501-v3 commits 0 to 3 (Part A, the measure, RR-0749); commit 0 is the launch take (f5ea14080) plus this note and the launch context context-r2.md. No child process is built here (task-505).

2026-12-04 lane mcapp501 commit 1 (red): P1 to P6 (src/tests/report-compute-phases.logic.test.ts), L1-d to L1-i (gate test), the report-record P4 case and SEND1 with the eight phone re-pins, staged with this card and refused by the hooks (red.out); the phone set is red under jest (8 failed of 29), as the pre-commit has no phone step. Deviation, recorded: the route-log cases of plan P5/P6 sit in the gate test (L1-d to L1-i, where the route harness lives); P5/P6 of the phases file pin the header reader readClientSentAt (lookup-flow.ts).

2026-12-04 lane mcapp501 commit 2 (green): A1 phases (report-compute.ts, report-record.ts, lookup-flow.ts, route.ts compute_phases) and A2 (useParcelLookup.ts sends x-client-sent-at; lookup-flow.ts readClientSentAt; route.ts client_sent_at), the re-pins (report-record.infra.test.ts, parcels-lookup-page.logic.test.ts); the gate mock's phases null and the eight phone re-pins landed with the red set in the same files. Phone set green under jest: 93 of 93 over useParcelLookup, useAnswerParcelLookup, reportChecked, semiQuestionPage, apiClient; phone typecheck clean.

2026-12-04 lane mcapp501 commit 3 (M): measure-core.mts, measure-child.cjs and measure.out under docs/reports/lanes/2026-12-04/mcapp501/, no database. measure.out (run 3, load average 5.7 at start): max core time over the 25 golden lots 2,468 ms (lot 258388, median of 3); median 1,523 ms; one child round trip max 3,146 ms, its cost over the child's own core 70 ms median (87 max), and against the warm in-process core +375 ms median (+678 max: a fresh process has no warm JIT); stdin about 124 KB, stdout about 0.51 to 0.58 MB; child peak memory 132 to 269 MB. Beside it: the walk figure 21,879 ms (whole compute, before task-82) and the derived 1,271-pool figure 3,256 ms. Run-to-run spread, recorded: run 1 under a 15-minute load average of about 13.5 gave a max of 4,535 ms (lot 153191); runs 2 and 3 gave 2,321 and 2,468 ms. The Spec 100 section 2 item 8 dated note names compute_phases, client_sent_at and x-client-sent-at.

2026-12-04 lane mcapp501 station 1 on 44405a720 FAIL (before any review input): fix-tune.logic.test.ts D15 and search-reports-left.logic.test.ts A.6 (e) read the line of useParcelEntitlement in mobile/src/hooks/useParcelLookup.ts against the entitlement contract's call-site cite (:321); the two comment lines of commit 2 moved it to :323. Fix: the A2 comment rides on the fetch line itself, so the hook keeps its line count and no descriptor or census file is touched.

2026-12-04 lane mcapp501 output review round 1: station PASS on d0c5ee4e0 (~/Buildo-scratch/push-station/pass/d0c5ee4e074ffa1dc0ed1f9b1cf70c6dff599a5c.pass) before any review input; context-r3.md written by backlog-brief.mjs; one part (review diff 54,773 chars); lens code-review out-code-review-p1.txt, 5 findings (3 LOW, 2 NIT, 0 MED or above), listed in FINDINGS.md. Grounder owed (a separate seat); the lane rules no finding.

2026-12-04 lane mcapp501 output review round 1 rerun: the first lens run lacked --context and the five --section flags, so its prompt hash did not bind the committed context (the close check refused it, check-lane-close.mjs:91); re-run with context-r3.md and the sections: 4 findings (2 LOW, 2 NIT).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-501 Part A built (PLAN-501-v3 commits 0 to 3; RR-0696 item 12, RR-0749). ca461c027: computeLot returns seven whole-ms phases (child_ms null), LotOutcome.phases non-null exactly when computed, the lookup log carries compute_phases and client_sent_at (x-client-sent-at, strict ISO else null). 44405a720: measure.out (25 golden lots, no database): max core 2,468 ms (lot 258388), median 1,523 ms; one child round trip max 3,146 ms; the child's real extra cost +309 to +375 ms median (fresh process), 70 ms of it spawn and JSON; Spec 100 section 2 item 8 dated note. d0c5ee4e0: hook line count kept after station 1 failed on the entitlement call-site cite. Red: red.out (typecheck refusal; phone 8 of 29). Green: related run 544 passed, phone 93 of 93. Station PASS d0c5ee4e0 (STATION.pass). Carried to task-505: no test ties a phase value to a real span.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-04/mcapp501/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp501/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
