---
id: TASK-501
title: >-
  Compute worker: measure the slow part of the report request, then move it to a
  child process on the existing pattern
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T12:58:00Z'
labels:
  - LANE-PHONE
  - McApp
milestone: m-3
dependencies:
  - TASK-481
priority: high
type: build
ordinal: 3010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings:
- The server measures where a report's compute time goes, and its log shows when the phone sent each request.
- If the measurement shows the engine's core still holds the server (more than one second on any golden lot after task-82's speed-up), the core runs in a separate node process. Another person's search, sign-in or report read then no longer waits behind someone else's report.
- The person's own report read still waits for their report, as today. The phone's loading animation (task-499) covers that wait.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0696, operator: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (item 12 as put: measure first, then move the slow part to a child process on the existing pattern; MD:3589-3590).
- RR-0686, operator: "Task 481- This is an issue - the requests need to be worked on in parellel" (MD:3539).
- RR-0685, operator: "Task 481 - ... Q2 y" (the worker card also logs the phone's send time; MD:3533-3534).
- RR-0668 Q1, "approved" (the worker on its own card; MD:3423).
- RR-0732, operator: "yes yes (RR-0693)" (this card created).
- RR-0731, operator: "all tasks should have lane labels".

Replaces (RR-0693): the part of task-481 its Final Summary names as owed: "the compute worker (requests in parallel, RR-0686) to its own card (RR-0668)".

Plan: ~/Buildo-scratch/lanes-20261204/mcapp501/PLAN-501-v1.md (Part A, measure: the compute phases and the phone's send time; step M, a no-database measure of the core on the 25 golden lots after task-82; Part B, the child process, only if the core holds the server more than 1,000 ms on any golden lot).

Not in scope:
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling.
- worker_threads.
- A cap on concurrent children.
- Turning on the web live switch.
- task-82's 100-lot timing.
- Any database step.
- The walk read with the switch on, owed to the orchestrator after the fold.

Conflicts:
- task-499: useParcelLookup.ts, its test and Spec 100. Build this card first, and task-499 plans after it folds.
- task-495: customer-report-compute.logic.test.ts, different lines.
- task-489: none.

Depends on: task-481 (BUILT and pushed). task-82 (BUILT, on the board) is read, not changed.

Size: about 55,000 to 65,000 characters, one review part. If it passes 80,000 the cut falls before Part B.

Queue row: claimed by the orchestrator at launch (id not claimed by the planner).

Files: src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute-child.ts, scripts/lib/compute/one-lot-child.js, src/tests/report-compute-phases.logic.test.ts, src/tests/report-compute-child.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/00-architecture/00_system_map.md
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
PLAN-501-v1. task-501, the compute worker. Type build, phone lane, planned lane mcapp501. Read at board HEAD 818fb013cc106db302e8c677b2a67927c188e3fe. The board has since moved to ced5d1c18. The two newer commits are task-489 queue docs and change none of the code files cited below.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

1. THE RULE IT RESTS ON (quoted)
- RR-0696 item 12. Operator, verbatim: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3589). The reading at :3590: "12 yes = compute worker: measure first, then move the slow part to a child process on the existing pattern."
- RR-0686, operator, verbatim, part: "Task 481- This is an issue - the requests need to be worked on in parellel Task82 - yes (the report needs to be ready for after teh animation runs)" (MD:3539).
- RR-0685, operator, verbatim, part: "Task 481 - Q1 - we are running this on a local machine - my question is this what would happen for a normal user Q2 y" (MD:3533). The reading at :3534 says Q2 yes means the worker card also logs the phone's send time.
- RR-0668 Q1, "approved" (MD:3423). Reading: the worker goes on its own card.
- RR-0732, verbatim: "yes yes (RR-0693). ..." (MD:3792). This created the card. RR-0731: "all tasks should have lane labels" (MD:3786).
- RR-0693 (MD:3574) allows a new card only when it replaces part of a card that ran. This card replaces part of task-481. Its Final Summary says: "the compute worker (requests in parallel, RR-0686) to its own card (RR-0668)".
- Principles served: requests run side by side (RR-0686), and every number is measured before any design (the card's "Measure first").

2. WHAT IS TRUE AT HEAD (read, not assumed)
- The switch is off: MAXBLD_WEB_LIVE = false (src/lib/surfaces/maxbld-web.ts:22). computeLot returns null before any read (src/lib/parcels/report-compute.ts:83), and readOrComputeLot returns NOTHING (src/lib/parcels/report-record.ts:142). So no user has a report computed today. Every phase field added below holds a value only in a build with the switch on, such as the operator's walk build or launch through task-287 (trap 8).
- The blocking part is the core call `const out = materializeRows([row], { config, lookups });`, which runs synchronously (report-compute.ts:105). The reads before it are awaited pool queries (:84, :86, :94, :99-100, :102) and do not block Node.
- Measured on the walk, before task-82: compute_ms 21,879 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-SORT-20261126.txt:79-83). task-82 recorded the split at 97 percent of the one-lot time (task-82 card :77).
- task-82 is on the board (92f89d5da is an ancestor of HEAD). Its informative figure, from synthetic pools with no database: "one garden-suite type's split takes at most 1.0 s after (10.8 s before); a lot runs three garden-suite types, so about 3 s plus the 0.25 s of the other rows" (docs/reports/lanes/2026-12-03/mcengine82/measure.out:1). The card asks whether the worker is still needed after task-82. On these figures the core still holds the one Node process for about 3 s on a large pool, and every other user's request waits that long. The lane re-measures this before it builds anything (step M below).
- The existing off-process pattern is the spawn in src/app/api/admin/control-panel/resync/route.ts:25 and :84-117: `spawn('node', [scriptPath, ...])`, an existsSync check, stderr collected, and logError on error and on a non-zero exit. That route does not wait for the child. Nothing in src/ or scripts/lib uses worker_threads (grep). child_process is built into Node, so the CHK.3 dependency rule does not fire.
- The phone: fetchParcelLookup builds the query string and calls `fetchWithAuth(`/api/parcels/lookup?${qs}`)` with no options (mobile/src/hooks/useParcelLookup.ts:41-52). fetchWithAuth merges options.headers (mobile/src/lib/apiClient.ts:23-26). The phone's fetch has no timeout. The report screen gives up after 60 s (useParcelLookup.ts:213, cited by task-492's card :106).
- Lookup log: route.ts:145-167. compute_ms is at :162, pre_ms and started_at at :165-166. The task-481 A1 stamp `const tArrive = Date.now();` is the handler's first statement (:75).

3. WHAT IS BUILT
Part A, measure (always built):
- A1. computeLot returns `phases`, in whole milliseconds: read_ms (readLotFacts plus readRecordInputs), config_ms (the dynamic imports plus resolveConfig), lookups_ms, batch_sql_ms (the :102 query), core_ms (materializeRows, or the child round trip after Part B), project_ms (projectStoredPage plus pageForVerdict). The type is optional, `phases?:` on ComputedLot. LotOutcome gains `phases: ComputePhases | null`, and NOTHING has null. lookup-flow.ts passes it on beside computeMs (:109, :136, :162). The route logs it as `compute_phases` (null when no compute ran). Times only, never a ref, q or address.
- A2. The phone's send time. fetchParcelLookup sends the header `x-client-sent-at: new Date().toISOString()` on every lookup. The route reads it after tArrive, never before (481 F20). It keeps the value only if it is at most 40 characters and Date.parse reads it, and then logs `new Date(parsed).toISOString()` as `client_sent_at`. Any other value logs null, which also keeps raw header text out of the log. A header leaves types.ts, the contract descriptor and the census untouched. The log carries both raw times and never a computed wait, because the phone and server clocks differ (481 F2; OPT-LANE-PHONE-RECORDS.md:348).
- M. The lane's measurement, no database: a lane-folder script that times materializeRows on the 25 golden lots of src/tests/steps/<the step's test folder>/golden25-harness, 3 repetitions each, at the board head. It also times one child round trip per lot after Part B. The output goes to the lane folder as measure.out, marked informative. Decision rule (operator question Q2): Part B is built if the core holds the process for more than 1,000 ms on any golden lot. Otherwise the card closes on Part A, and the measured numbers go in the task notes.
Part B, the child (only under the decision rule):
- B1. A new src/lib/parcels/report-compute-child.ts exports runCoreInChild({ row, config, lookups }, { timeoutMs }). It spawns `node scripts/lib/compute/one-lot-child.js` with the resync pattern, but awaits it. The input goes as JSON on stdin and the output `{ rows: { e1 } }` comes back as JSON on stdout. stderr is collected, and a non-zero exit, a spawn error or a missing script (existsSync) each call logError(TAG, err, { stage: 'compute_child', exit_code }) with no ref and no address, then throw. The time limit kills the child (SIGKILL) and throws. A throw keeps today's C4 meaning: the route answers 500, nothing is stored, nothing is counted. There is no in-process fallback (operator question Q4).
- B2. A new scripts/lib/compute/one-lot-child.js reads stdin, loads the step's own core with require (the same module report-compute.ts:87 imports), calls materializeRows, and writes JSON. It contains no formula, no database access and no network access.
- B3. report-compute.ts:105 calls runCoreInChild in place of materializeRows. buildSourceSql, the three SQL statements and the lazy imports stay byte-for-byte the same, so src-sql-ledger.json and consumer-registry.json do not move (their entries are fingerprints of the statements, src-sql-ledger.json:2699-2721). The Core interface still names materializeRows, so C7 (customer-report-compute.logic.test.ts:283-289) stays green unedited.
- B4. The time limit: operator question Q3. If he answers no, it is a module constant of 60,000 ms, matching the phone's 60 s give-up, with that reason in a comment.
- The route still holds the person's own request open until their report is ready, as it does today. Other people's requests no longer wait behind it. See operator question Q1.

4. TESTS (written first, proven red, then green)
- New src/tests/report-compute-phases.logic.test.ts, cases P1-P5: computeLot returns phases with the six keys, all integers of at least 0, using the scripted pool and the vi.mock core the existing test uses. NOTHING has phases null. lookup-flow passes phases on. The route log carries compute_phases and client_sent_at. A malformed header and an over-long header log null, and the log never contains the raw header text.
- src/tests/parcel-lookup-gate.infra.test.ts: two cases beside L1-a to L1-c (:27-28): client_sent_at is logged as ISO when the header is present and null when it is absent, and tArrive stays the first statement. The existing spies at :81-86, :323-357 must stay green. Their readOrComputeLot mock (:73-78) gains `phases: null`.
- src/tests/report-record.logic.test.ts: readOrComputeLot passes phases on from computeLot.
- src/tests/customer-report-compute.logic.test.ts:
  - The C6 STATIC_OK allow-list (:239) gains '@/lib/parcels/report-compute-child' (red until it is added; dated note).
  - A vi.mock of that module runs the core in-process, so C1-C9 stay as they are.
  - Lazy imports (:247): unchanged. FLOW_ONLY (:262): unchanged.
- New src/tests/report-compute-child.logic.test.ts (Part B):
  - CH1, parity: the real child on golden lot 428050 returns rows deep-equal to in-process materializeRows, including after the JSON round trip of `row` (this catches any Date or undefined member in the batch row; UNVERIFIED whether the real batch row carries one).
  - CH2, time limit: the child is killed and the call throws.
  - CH3: a non-zero exit throws and logs, and the log carries stderr but no ref.
  - CH4: a missing script throws and logs.
  - CH5: the child script contains no require of the db client, no fetch and no write verb.
  - Each is red before B1/B2 exist.
- mobile/__tests__/useParcelLookup.test.ts: SEND1, fetchParcelLookup passes the x-client-sent-at header as an ISO time on both the q and parcelId forms. Every existing `toHaveBeenCalledWith('/api/parcels/lookup?...')` pin turns red because of the new second argument. The lane greps them and re-pins each with a dated note (UNVERIFIED count; trap 7).
- Phone tests run at commit when phone files are staged, and pre-push runs the phone typecheck and the phone tests (CLAUDE.md, the 2026-11-24 note). The A2 commit therefore runs the whole phone suite.

5. COMMITS
0. Task file to RUNNING, alone. The queue row is written by the orchestrator on the board before launch (RR-0690 decision 4).
1. A, red: P1-P5, the two gate cases, the report-record case and SEND1, staged and refused by the hooks. Red output goes to lane out files.
2. A, green: report-compute.ts, report-record.ts, lookup-flow.ts, route.ts, useParcelLookup.ts and the test re-pins; station.
3. M: the measure in the lane folder, plus the task-notes line (no code). Stop here if the decision rule says no.
4. B, red: CH1-CH5 and the C6 allow-list line.
5. B, green: report-compute-child.ts, one-lot-child.js and report-compute.ts:105; station.
6. A Spec 100 §2.8 dated note naming the new log fields (compute_phases, client_sent_at) and the child, with RR-0696 item 12 quoted. Regenerate the system map if B adds files (npm run system-map).
7. Review and close, at BUILT. Owed afterwards, an orchestrator step and not a lane step: one walk read with the switch on in a walk build, to read compute_phases and client_sent_at from the real log.
Commit messages name no M-, LC-, R-XX, INV- or BOOT- token. The queue row is named in words.

6. SIZE (estimated from file sizes; UNVERIFIED until measured on the lane branch)
- A: about 30,000 characters (route 2,000; lookup-flow 1,500; report-compute 3,000; report-record 1,500; useParcelLookup 1,500; phases test 9,000; gate test 3,000; report-record test 1,500; phone test 4,000; task file 3,000).
- B: about 25,000 (child module 6,000; child script 3,000; child test 10,000; C6 line 500; Spec 100 note 2,000; system map 1,000).
- Whole: about 55,000 to 65,000 characters against the bound of about 80,000 per part, two parts at most (docs/specs/00-architecture/137_mcqueue.md:209). One part.
- If the measured range passes 80,000, the cut falls between commit 3 and commit 4: A and M are one part, B is the second.

7. CONFLICTS AND ORDER
- task-499 (phone, not launched; Files not set). By task-492's carried list (~/Buildo-scratch/lanes-20261203/mcapp492/DESC-492-v2.md:5 and the task-492 cut note), it will change mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts and docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, which are three of this card's paths. It also changes src/app/api/parcels/lookup/types.ts, which this card avoids by using a header. Neither card depends on the other. This card can be built first, and task-499's plan is then written, or re-read, after this card folds.
- task-495 (engine, about to launch). Shared: src/tests/customer-report-compute.logic.test.ts. task-495 re-pins the row count at :293, and this card adds one allow-list entry at :239. These are different lines, and the second to fold merges.
- task-489 (report, about to launch). No shared path. It changes src/lib/report-projection/read-stored.ts, whose readLotFacts and readRecordInputs report-compute.ts imports (:26). This card does not edit that file. It also regenerates src-sql-ledger.json and consumer-registry.json, which this card leaves alone because no SQL text moves.
- task-82 is BUILT and on the board. Nothing is held.

8. NOT BUILT
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling (operator question Q1).
- worker_threads (a new pattern; RR-0696 item 12 says "existing pattern").
- A cap on concurrent children.
- An in-process fallback (Q4).
- Turning on MAXBLD_WEB_LIVE.
- The 100-lot timing owed by task-82 (O3).
- Any database step.

9. CARRIED ITEMS
- From task-481: F1 (worker card owed: this card). F2 (log both raw times, never prove a wait): A2. F20 (tArrive first): A2 and the gate case.
- The analysis traps (OPT-LANE-PHONE-RECORDS.md:342-348): the log spies require no raw q (:323-357); ROUTE trips the security lens (rule-lists.mjs:193): A2 bounds and validates the header; every new catch uses logError: B1.

Known traps:
1: not applicable, no test count is moved by two commits of this card; the only count pin nearby (C7 row count 385, customer-report-compute.logic.test.ts:293) is task-495's and is untouched here
2: applies, section 3 B3 and commit 6: SQL text stays byte-equal so src-sql-ledger.json and consumer-registry.json do not move; the system map is on the Files line with npm run system-map
3: applies, section 5 last line: commit messages carry no M-, LC-, R-XX, INV- or BOOT- token and name the queue row in words
4: applies, header and section 2: every cite read at 818fb013c; no cite points into a file a running lane is changing (task-489 and task-495 are not running yet)
5: not applicable, no page-table key is added or removed; the change is the lookup log, the phone request header and the compute's process boundary
6: not applicable, no new file under a chk3 glob (src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*) and child_process is built in, not a new dependency
7: applies, section 4: the C6 allow-list (:239), the gate-test readOrComputeLot mock (:73-78) and every exact fetchWithAuth call pin in useParcelLookup.test.ts are found by grep and re-pinned with dated notes
8: applies, section 2 first bullet and A2: the phase fields read the compute only when MAXBLD_WEB_LIVE (compile-time constant, maxbld-web.ts:22) is true; client_sent_at is read from the request header, null from an older phone build
9: not applicable, no golden is captured or carried over; the card touches no fixture under src/tests/fixtures or any props golden
10: applies, the Files line is written once, in the Description (DESC-501-v1); this plan refers to it and does not repeat it
11: not applicable, no loop round or prereg record is written by this card (no scripts/surfaces or src/lib/surfaces path); UNVERIFIED against the protected-paths policy file, see the report
12: not applicable, no screen changes; the phone change is one request header in fetchParcelLookup with no layout at 375px or tablet
13: not applicable, no no-value or placeholder copy is added or changed; the only new text is two log field names
14: applies, section 9: task-481 F1, F2 and F20 and the analysis build-error traps are carried; worker_threads and the job queue are in the not-built list
<!-- SECTION:PLAN:END -->
