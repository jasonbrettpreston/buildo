---
id: TASK-501
title: >-
  Compute worker: measure the slow part of the report request, then move it to a
  child process on the existing pattern
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-04T13:32:00Z'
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
- No user gets any benefit from this card until the web live switch is on. MAXBLD_WEB_LIVE is false (src/lib/surfaces/maxbld-web.ts:22), so every field below holds a value only in a build with the switch on.
- The server measures where a report's compute time goes. Its log shows when the phone sent each request. That time is for ordering requests from one device and for a rough clock check only. It cannot show a queueing delay.
- The engine's core runs in a separate node process, so another person's search, sign-in or report read no longer waits behind someone else's report. This is the expected outcome: on task-82's figures the core holds the server about 2 to 3 s per lot (a planner estimate, not a measure). The lane measures first. Part B is skipped only if the measure stays under the line (plan section 3 M).
- The person's own report read still waits for their report, as it does today. The phone's loading animation (task-499) covers that wait.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0696, operator: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (item 12 as put: measure first, then move the slow part to a child process on the existing pattern; MD:3589-3590).
- RR-0686, operator: "Task 481- This is an issue - the requests need to be worked on in parellel" (MD:3539).
- RR-0685, operator: "Task 481 - ... Q2 y" (the worker card also logs the phone's send time; MD:3533-3534).
- RR-0668 Q1, "approved" (MD:3423): the task-481 measure of the ten-second search wait (reading at MD:3424). It approves a measure, not a card.
- RR-0732, operator: "yes yes (RR-0693)" (MD:3792): yes to creating the six missing cards (MD:3794). Commit 3f473fbe6 made them and names task-501 among them.
- RR-0731, operator: "all tasks should have lane labels" (MD:3786).

Replaces (RR-0693; its replace-part use is at MD:3677 and MD:3747): the part of task-481 that its lane report names as moved off: "the compute worker (requests in parallel, RR-0686) to its own card (RR-0668)" (docs/reports/lanes/2026-12-02/mcapp481/REPORT.md:22).

Plan: ~/Buildo-scratch/lanes-20261204/planners/PLAN-501-v2.md. It has three parts. Part A measures the compute phases and the phone's send time. Step M is a no-database measure on the 25 golden lots, committed as the gate for Part B. Part B moves the core to a child process. Part B is built if the core holds the server more than 1,000 ms. That line is the planner's proposed threshold and no ruling gives it (plan section 10, OQ-2).

Not in scope:
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling (plan OQ-1, default).
- worker_threads.
- A ceiling on concurrent children and a kill when the phone disconnects (plan OQ-5, default). This gap is carried as a line on task-287 before the switch goes on.
- An in-process fallback (plan OQ-4, default).
- Turning on the web live switch.
- task-82's 100-lot timing.
- Any database step.
- The walk read with the switch on. The orchestrator owes it after the fold.

Conflicts:
- task-499: useParcelLookup.ts, its test and Spec 100. Build this card first. task-499 is planned after this card folds.
- task-495: customer-report-compute.logic.test.ts, on different lines (this card :245-248, task-495 :293).
- task-489: scripts/steps/_schema/src-sql-ledger.json. This card adds one file entry, and the second card to fold reruns the generator.

Depends on: task-481 (BUILT and pushed). task-82 (BUILT, on the board) is read, not changed.

Size: GUESS about 84,000 characters, summed from the size of each file each commit touches (plan section 6). That is above the bound of about 80,000 per part, so the review has two parts (docs/specs/00-architecture/137_mcqueue.md:209). The cut falls between commit 3 and commit 4. Part 1 is A and M (commits 0-3), about 44,000. Part 2 is B (commits 4-5), about 40,000.

Queue row: claimed by the orchestrator at launch (the planner claims no id).

Files: backlog/tasks/task-501 - Compute-worker-measure-the-slow-part-of-the-report-request-then-move-it-to-a-child-process-on-the-existing-pattern.md, .cursor/MCFRONTEND-QUEUE.md, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/report-compute-child.ts, scripts/lib/compute/one-lot-child.js, scripts/seeds/logic_variables.json, src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, scripts/steps/_schema/src-sql-ledger.json, src/tests/report-compute-phases.logic.test.ts, src/tests/report-compute-child.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/control-panel.logic.test.ts, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/useAnswerParcelLookup.hook.test.tsx, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts, docs/reports/lanes/2026-12-04/mcapp501/measure-child.cjs, docs/reports/lanes/2026-12-04/mcapp501/measure.out, docs/reports/lanes/2026-12-04/mcapp501/red.out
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
PLAN-501-v2. task-501, the compute worker. Type build, phone lane, planned lane mcapp501. Plan review round 1 is folded (docs/reports/reviews/task-501/GROUNDER-PLAN.md). Every cite was re-read at board HEAD fad8576a5. git diff --stat 818fb013c..fad8576a5 over src, mobile, scripts, .husky, docs/specs and the Dockerfile is empty.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

1. THE RULE IT RESTS ON (quoted)
- RR-0696 item 12. Operator, verbatim: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3589). The reading at :3590: "12 yes = compute worker: measure first, then move the slow part to a child process on the existing pattern."
- RR-0686, operator, verbatim, part: "Task 481- This is an issue - the requests need to be worked on in parellel Task82 - yes (the report needs to be ready for after teh animation runs)" (MD:3539).
- RR-0685, operator, verbatim, part: "Task 481 - Q1 - we are running this on a local machine - my question is this what would happen for a normal user Q2 y" (MD:3533). The reading at :3534 says Q2 yes means the worker card also logs the phone's send time. It is the source of A2 only.
- RR-0668 Q1, "approved" (MD:3423). Its reading (MD:3424) is the task-481 measure of the ten-second search wait. It approves a measure, not a card.
- Own card. RR-0732, verbatim: "yes yes (RR-0693). ..." (MD:3792). Its ruled line is yes to creating the six missing cards (MD:3794). The commit that made them, 3f473fbe6, names task-501 the compute worker among them. RR-0693's verbatim is only "1 yes 2 yes" (MD:3574). The rule that a new card replaces part of a running card is its use at MD:3677 and MD:3747. task-481's lane report names this part as moved off that card: "the compute worker (requests in parallel, RR-0686) to its own card (RR-0668)" (docs/reports/lanes/2026-12-02/mcapp481/REPORT.md:22). RR-0731: "all tasks should have lane labels" (MD:3786).
- No ruling gives the 1,000 ms line that gates Part B. It is the planner's proposed threshold, unruled, written in the card's Plan line (task file :41). It is open question OQ-2 (section 10).
- Principles served: requests run side by side (RR-0686), and every number is measured before any design (the card's "Measure first").

2. WHAT IS TRUE AT HEAD (read, not assumed)
- The switch is off: MAXBLD_WEB_LIVE = false (src/lib/surfaces/maxbld-web.ts:22). computeLot returns null before any read (src/lib/parcels/report-compute.ts:83), and readOrComputeLot returns NOTHING (src/lib/parcels/report-record.ts:142). So no user has a report computed today, and no user gets any benefit from this card until the web live switch is on. Every phase field added below holds a value only in a build with the switch on, such as the operator's walk build or launch through task-287 (trap 8).
- The core call `const out = materializeRows([row], { config, lookups });` runs synchronously (report-compute.ts:105). The reads before it are awaited pool queries (:84, :86, :94, :99-100, :102). The dynamic imports (:87-89) cost CPU on the first call, and config_ms holds them. The claim that the core blocks the event loop is read from the code, not proven by a measure. The walk source labels its own blocked-loop reading as an inference (PHONE-WALK-SORT-20261126.txt:83).
- Measured on the walk, before task-82: compute_ms 21,879, the whole compute of one request, not the core alone (~/Buildo-scratch/lanes-20261126/PHONE-WALK-SORT-20261126.txt:79-83). task-82 recorded the split at 97 percent of the one-lot time (task-82 card :77).
- task-82 is on the board (92f89d5da is an ancestor of HEAD). Its figures come from synthetic pools with no database and are informative only (docs/reports/lanes/2026-12-03/mcengine82/measure.out:1). After task-82, one garden-suite type takes at most 624 ms at the golden pool (A0170, measure.out:57) and 1,002 ms at the 1,271 pool (:61). A lot runs three garden-suite types plus about 0.25 s of other rows (measure.out:1). So the core takes about 2 s per lot at the golden pool and about 3.3 s at the 1,271 pool. The planner derived those two totals; nobody measured them. On these figures Part B is the expected outcome. The lane still measures first (step M).
- The existing off-process pattern is the spawn in src/app/api/admin/control-panel/resync/route.ts:25 and :84-117: an existsSync check (:86), `spawn('node', [scriptPath, ...])` (:88), stderr collected, and logError on error and on a non-zero exit. The route detaches the child and unrefs it (:117). It passes env: process.env with stdio ignore, ignore, pipe (:88-90). It cuts stderr at 2,000 characters (:107) and logs with the context key event (:111). It never awaits the child, never pipes stdin and never kills on a timer. Part B reuses only the spawn call, the existsSync check and the logError handling. Nothing in src/ or scripts/lib uses worker_threads (grep). child_process is built into Node, so the CHK.3 dependency rule does not fire.
- The phone: fetchParcelLookup calls fetchWithAuth with no options (mobile/src/hooks/useParcelLookup.ts:41-52). fetchWithAuth merges options.headers (mobile/src/lib/apiClient.ts:23-26), and its 401 retry sends the same options again (apiClient.ts:85-93). The phone's fetch has no timeout. The report screen's give-up is REPORT_GIVE_UP_MS = SEMI_CONTINUE_WAIT_MS (useParcelLookup.ts:132, used at :142 and :213). That is the registered setting maxbld_page_continue_wait_ms, default 60,000 (scripts/seeds/logic_variables.json:10957-10958). Only the phone reads it (its seed description, :10962). The server's own request limit: none known (no maxDuration in next.config, package.json or src/app/api/parcels).
- Lookup route order: rate limit (src/app/api/parcels/lookup/route.ts:111), flow (:117), meter (:132), record write (:140), log (:145-167), catch to the generic 500 (:176-178). compute_ms is at :162, and pre_ms and started_at are at :165-166. The task-481 A1 stamp `const tArrive = Date.now();` is the handler's first statement (:75).
- The host is one machine with 12 CPUs (CLAUDE.md, the R-CQ note).

3. WHAT IS BUILT
Part A, measure (always built):
- A1. computeLot returns phases in whole milliseconds, under seven keys: read_ms, config_ms, lookups_ms, batch_sql_ms, core_ms, child_ms, project_ms. core_ms is always the materializeRows call alone. In Part A it is timed in-process. After Part B the child times its own call and returns the number. child_ms is the spawn and JSON round trip as the server sees it. It is null in Part A. phases stays optional on ComputedLot (`phases?:`). LotOutcome gains `phases: ComputePhases | null`. One nullability rule: phases is null exactly when no compute ran to a page (NOTHING, a stored page, and a compute that ends in a miss, report-record.ts:152). It is non-null only when source is computed. lookup-flow.ts passes it on beside computeMs (:109, :136, :162). The route logs it as compute_phases, and it never enters the response body. It holds times only, never a ref, q or address.
- A1 and B3 constraint line for report-compute.ts (from src/tests/customer-report-compute.logic.test.ts). The timers start after the first statement, `if (!MAXBLD_WEB_LIVE) return null;` (:138-141). The file holds exactly two MAXBLD_ tokens, comments included (:143). The word catch appears nowhere, comments included (:219-221). No line starts with let, and the file has no new Map( and no memo (:222). None of the C7 words appear (:287). Every await import( comes after the gate (:145-149).
- A2. The phone's send time. fetchParcelLookup builds the header x-client-sent-at: new Date().toISOString() inside itself on every call, so each retry of the query sends its own time. A 401 retry inside fetchWithAuth sends the first attempt's options again (apiClient.ts:85-93), so that retry logs the first attempt's time. This is intended: the field is the attempt's first send. The route reads the header after tArrive, never before (481 F20). It keeps the value only if it matches the strict ISO form ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$ and Date.parse reads it. It then logs new Date(parsed).toISOString() as client_sent_at. Any other value, including an email or a raw q, logs null, so raw header text never reaches the log. The figure serves same-device ordering and a coarse clock-skew check only. No wait or queueing delay can be derived from it, because the phone and server clocks differ (481 F2; OPT-LANE-PHONE-RECORDS.md:348). The header leaves types.ts, the contract descriptor and the census untouched. The Spec 100 dated note names it (commit 5).
- M. The measure, with no database. It is the gate for Part B and is committed at commit 3, before any B commit. The script is docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts. The lane runs it from the lane root as npx tsx docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts. Its output is docs/reports/lanes/2026-12-04/mcapp501/measure.out. Inputs: the 25 golden batch rows from goldenBatch() in src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:123. The fixtures are in src/tests/fixtures/layer3/golden-25/, and the step's golden-25 test is golden-25.logic.test.ts in the same folder. The config is built the way customer-report-compute.logic.test.ts:73-78 builds it. Per lot, over 3 repetitions, the script records:
- the in-process materializeRows time;
- one spawn-and-JSON round trip through docs/reports/lanes/2026-12-04/mcapp501/measure-child.cjs (node start, core load, materializeRows, JSON both ways);
- the stdin and stdout bytes;
- the child's peak memory (process.resourceUsage().maxRSS).
These are golden-pool figures. measure.out carries beside them the walk figure (21,879 ms, the whole compute, before task-82) and the 1,271-pool figure (3 x 1,002 ms + 250 ms). The 1,271-pool figure is derived from task-82's measure.out:61, not measured.
Decision rule: Part B is built if either the maximum core time over the 25 golden lots or the derived 1,271-pool figure is above 1,000 ms. 1,000 ms means one request holding the single Node event loop for a second, during which no other request is served. This line is the planner's proposed threshold, unruled. The operator's answer to OQ-2 replaces the number in this one line. A no from the 25 golden lots alone never closes the card. On task-82's figures the derived 1,271-pool figure passes the line, so Part B is the expected outcome. Only if both figures are at or under the line does the card close on Part A. In that case RR-0686 (requests in parallel) is carried, with measure.out's numbers, as a line on task-287, the switch card. 137_mcqueue.md:209 says a gap becomes a line on an existing card.
Part B, the child (built under the decision rule; expected):
- B1. A new src/lib/parcels/report-compute-child.ts exports readChildLimitMs(db) and runCoreInChild({ row, config, lookups }, { timeoutMs, script }). script is a test seam. Its default is scripts/lib/compute/one-lot-child.js resolved from process.cwd(), as resync resolves its script (:84).
- Input check: before the spawn, the input must equal its own JSON round trip (util.isDeepStrictEqual). A Date, bigint, NaN or undefined member throws, so the child never computes on a different row.
- Spawn: spawn('node', [script]) with stdio pipe, pipe, pipe and a minimal env holding only PATH and NODE_OPTIONS, so the child holds no database credentials. It is not detached and not unref'd. The input is written to stdin and stdin is closed.
- Guards:
  - A stdin error (EPIPE from a child that died early) is handled.
  - stdout and stderr are kept only up to byte caps. The caps are module constants that bound memory; they are not business values. The precedent is resync's 2,000-character stderr cut (:107).
  - Going past the stdout cap kills the child.
  - The time limit kills the child with SIGKILL.
  - A process exit listener kills the child if the server exits. The listener is removed when the call settles.
  - The call settles exactly once, on whichever of error, close or timer comes first.
- Output check: stdout must parse as JSON with rows.e1 an array and core_ms a whole number of at least 0. Anything else is a failure (00_engineering_standards.md:46).
- Every failure calls logError(TAG, err, { stage: 'compute_child', exit_code }) and then throws. The failures are: the input check, a missing script by existsSync, a spawn error, a stdin error, a non-zero exit, the time limit, a cap, the parse and the shape. The context key is stage, as report-record.ts uses stage: 'record_write'. The log carries no ref, no address and no stderr text. The thrown Error carries only the first stderr line, cut to a bounded length. That way the route's 500 log still names, for example, a missing setting (C4, customer-report-compute.logic.test.ts:211-218).
- Every catch on the child path lives in report-compute-child.ts and rethrows. report-compute.ts stays catch-free (:219-223), so a child failure rejects computeLot itself.
- What a failure means: the throw keeps today's C4 meaning (report-compute.ts:14-15). runLookupFlow throws into the route's catch (route.ts:176-178). The result is HTTP 500 with the generic body, no meter (:132 is not reached), no record (:140 is not reached), and no lookup log line, so no compute_phases (:145 is not reached). The rate-limit slot (:111) is already spent. The phone retries (LOOKUP_RETRY_MAX, useParcelLookup.ts:62), then shows the failed-compute error screen with Try again, not counted (RR-0319 C2, MD:1399-1400; docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:129). Try again re-runs the compute; a failure that repeats (a missing script, a lot slower than the limit) fails again. There is no in-process fallback: OQ-4 (section 10).
- B2. A new scripts/lib/compute/one-lot-child.js reads stdin and loads the step's own core with require (the module report-compute.ts:87 imports). It times materializeRows and writes { rows, core_ms } as JSON to stdout. On a throw it writes the error's message to stderr and sets process.exitCode = 1. It requires only modules the core already pulls in, and holds no formula, no SQL literal, no database access and no network access. Its header carries a dated note: it is a per-request spawn with no database and no run summary, so the Pipeline SDK rule (00_engineering_standards.md:188) does not bind it, and it holds no console.error. Section 10.2 boundary, checked: this card changes an API route the phone calls (Cross-Domain, CLAUDE.md domain table). It is not a frontend WF, so 00_engineering_standards.md:224 is not breached. The file lives under scripts/ because the image copies the scripts tree (Dockerfile:33) and the server spawns it by path from process.cwd(). With no SQL literal, the compute-purity gates G1-G4 have no site in it (scripts/analysis/gates/compute-purity.mjs:5-12).
- B3. report-compute.ts imports the child module lazily after the gate (`await import('@/lib/parcels/report-compute-child')`). It reads the limit with readChildLimitMs(pool) and calls runCoreInChild in place of materializeRows at :105. buildSourceSql, its three SQL statements and the other lazy imports stay byte-for-byte the same, so this file's src-sql-ledger entry (src-sql-ledger.json:2699-2721) does not move. The Core interface still names materializeRows, so C7 (customer-report-compute.logic.test.ts:282-289) stays green unedited. The A1 constraint line applies.
- B4. The child time limit is a registered setting, never a typed number (126_maxbld_surface_standard.md:189; 132_step_standard_handbook.md:154). Default build (OQ-3, section 10): a new seed row report_compute_child_timeout_ms, default 45,000, bounds 1,000 to 600,000 (the envelope the phone setting uses, logic_variables.json:10960-10961), on_invalid fail, admin group Parcel Lookup. readChildLimitMs reads it per request with the statement report-record.ts already uses (report-record.ts:42). It throws on a missing, non-integer or out-of-bounds value, following the readRecordTimeoutMs pattern (:156-164). No migration is needed: the seed loader inserts a new key at npm run migrate (scripts/seeds/apply-logic-variables.js:5-9). task-395 and task-454 set the precedent (control-panel.logic.test.ts:859-863). 45,000 is the planner's pick, unruled. It is below the phone's 60,000 give-up, leaving time for the reads before the compute and for the network. The one named place for OQ-3 is the constant CHILD_LIMIT_SETTING in report-compute-child.ts. A yes sets it to maxbld_page_continue_wait_ms and drops the new seed row and its generated lines from commit 5.
- What the person gets on the slowest lot. When a lot's core takes longer than the limit, its first attempt is killed at the limit and answers 500. The phone retries, and that attempt is still running when the screen's 60 s give-up comes (useParcelLookup.ts:213). So the one ending for a compute that reaches the limit is the screen's give-up (RR-0491 and RR-0493, useParcelLookup.ts:128). It is the same under the default (45,000) and under a yes (60,000). Under either, nothing is stored for that lot, so it fails on every visit. Today the attempt in flight can still land and be stored (useParcelLookup.ts:133). Step M's maximum shows how close any golden lot comes to the limit.
- Concurrency. There is no ceiling on live children and no kill when the phone disconnects: OQ-5 (section 10), default no. Reason, recorded: RR-0686 gives the intent that requests run in parallel, not the lack of a cap. The host has 12 CPUs. Step M records each child's peak memory, and the worst case is the number of live children times that memory. Above the host's free memory or its 12 CPUs, every child and the server slow down together. The rate limit counts requests per user, not live children (route.ts:107-112). This gap is carried as a line on task-287, the switch card, before the web live switch is turned on.
- The route still holds the person's own request open until their report is ready, as it does today: OQ-1 (section 10).
- This card claims no phone build, so the fresh-worktree proof of 98_mobile_testing_protocol.md:128 is not invoked.

4. TESTS (written first, proven red, then green)
- Commands. One web suite: npx vitest run <path>. The phone suites: npm --prefix mobile run test:ci -- --coverage=false useParcelLookup useAnswerParcelLookup.
- New mock rows use the typed factories of src/tests/factories.ts where one exists. The scripted pools (customer-report-compute.logic.test.ts:93-107) and the gate test's mocks are reused as they are (00_engineering_standards.md:100).
- New src/tests/report-compute-phases.logic.test.ts, P1-P6. They use the scripted pool and the vi.mock core the existing test uses.
- computeLot returns phases with the seven keys. Each is a whole number of at least 0, and child_ms is null in Part A.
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
- New L1-i (Part B, commit 4): readOrComputeLot rejects with a child error. The test asserts HTTP 500, no error text in the body, logError called (the logger mock, :86), zero meter calls, zero inserts and no consumer parcel lookup log line (00_engineering_standards.md:38).
- The readOrComputeLot mock (:72-79) carries phases: null in all four returns.
- The spies at :84-86 and :341-358 stay green.
- src/tests/report-record.logic.test.ts: readOrComputeLot passes phases on from computeLot, and gives null for NOTHING, a stored page and a compute miss.
- src/tests/report-record.infra.test.ts: the toEqual at :310 gains phases: null, with a dated note.
- src/tests/parcels-lookup-page.logic.test.ts: served() at :57 gains phases: null, with a dated note. Without it, a required LotOutcome.phases fails the typecheck.
- src/tests/customer-report-compute.logic.test.ts:
- The C6 lazy-import list (:245-248) gains '@/lib/parcels/report-compute-child' (red until added; dated note). STATIC_OK (:239) is unchanged: the child module is imported lazily, so it is never loaded while the switch is off.
- A vi.mock of the child module runs the core in-process and answers readChildLimitMs with a fixed number, so C1-C9 stay as they are.
- FLOW_ONLY (:262) is unchanged.
- src/tests/control-panel.logic.test.ts: EXPECTED_LOGIC_VAR_KEYS (:859-865) gains report_compute_child_timeout_ms, with a dated note (red until the seed row lands).
- New src/tests/report-compute-child.logic.test.ts (Part B). Each case is red before B1 and B2 exist.
- CH1, parity on all 25 golden lots (goldenBatch, golden25-harness.ts:123). For each lot, two runs of computeLot go through the scripted pool: one with the real child, one with the child module mocked to run the core in-process. The real child gives rows (the toStoredRow output, report-compute.ts:108) deep-equal to the mocked run. Each case's time limit comes from step M's per-lot times. The file's own note (customer-report-compute.logic.test.ts:63) records 4 to 16 s per golden lot before task-82.
- CH2, input check: a row holding a Date, a bigint, NaN or an undefined member throws before any spawn, and logs.
- CH3, a planted child that exits non-zero throws an Error carrying only its first stderr line, bounded. It logs with stage and exit_code but no ref and no stderr. A planted child whose stdout is not JSON, or lacks rows.e1, throws and logs.
- CH4, a missing script throws and logs.
- CH5, time limit: a planted slow child is killed with SIGKILL, and the call throws and logs.
- CH6, a child failure rejects computeLot itself, not only runCoreInChild.
- CH7, guards: a child that exits before reading a large stdin rejects once (EPIPE handled). stdout over its cap kills and throws. stderr is kept to its cap. A planted child that reports whether DATABASE_URL is set sees it unset. The call settles exactly once. The source holds no unref(.
- CH8, parent exit: the exit listener is added while a child runs and removed after the call settles (the listener count returns to its start).
- CH9, requests in parallel: while a planted child runs for 2 s, a second async task on the server (a timer plus an awaited call) completes before the child call returns.
- CH10: the child script (B2) holds no require of the db client, no fetch, no write verb and no console.error. Also, only src/lib/parcels/report-compute.ts names the child module outside the tests (the twin of the FLOW_ONLY lock).
- mobile/__tests__/useParcelLookup.test.ts: SEND1 checks that fetchParcelLookup passes x-client-sent-at as an ISO time on the q and parcelId forms. Eight exact-argument pins turn red because of the new second argument, in two files: useParcelLookup.test.ts:111, :113, :119, :126, :135, :203, :249 and mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:36. Each is re-pinned with expect.objectContaining for the header, with a dated note.
- These stay green and are not edited:
- src/tests/customer-report-read.logic.test.ts (T6, :337-345, fences report-compute.ts; the child module is outside its file list);
- src/tests/parcels-tracked.infra.test.ts (:440; phases? is optional on ComputedLot);
- mobile/__tests__/reportChecked.behaviour.test.tsx;
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx;
- mobile/__tests__/apiClient.test.ts.
- When they run. Pre-commit runs typecheck, lint and the related run of staged src and scripts files (.husky/pre-commit:54-85). It has no phone step, so the phone tests run at pre-push (pre-push-checks.sh:12-13). Commit 5 stages a file under scripts/lib/compute/, so pre-commit also runs the whole src/tests/steps/ suite (gate J2, .husky/pre-commit:57-66), step-validate --staged (:49), step-churn-complexity (:20) and the mcbylaws gate (:19). The lane proves the child file clean under each. If one refuses it, the work stops and the refusal is reported.

5. COMMITS
0. Task file to RUNNING, alone. The orchestrator writes the queue row on the board before launch (RR-0690 decision 4).
1. A, red: P1-P6, L1-d to L1-h, the report-record case and SEND1, staged and refused by the hooks. The red output goes to docs/reports/lanes/2026-12-04/mcapp501/red.out.
2. A, green: report-compute.ts, report-record.ts, lookup-flow.ts, route.ts, useParcelLookup.ts and the re-pins (the gate mock, report-record.infra.test.ts:310, parcels-lookup-page.logic.test.ts:57, the eight phone pins).
3. M: measure-core.mts, measure-child.cjs and measure.out, committed under docs/reports/lanes/2026-12-04/mcapp501/ (allowed beside the Files line, scripts/hooks/check-task-files.mjs:70). A task-notes line cites that path, so the decision can be re-read later. If the rule says no, the Spec 100 dated note for the Part A fields lands in this commit and the card goes to commit 6.
4. B, red: CH1-CH10, L1-i, the C6 lazy-list line and the control-panel key line.
5. B, green. This commit holds:
- report-compute-child.ts, one-lot-child.js and report-compute.ts (B3);
- the seed row;
- the regenerated src/features/admin-controls/generated/logic-variable-groups.json (npm run logic-var-groups) and docs/reference/logic-variables-registry.md (npm run logic-vars-docs);
- scripts/steps/_schema/src-sql-ledger.json (node scripts/analysis/src-sql-ledger.mjs --write; one new file entry for report-compute-child.ts);
- the Spec 100 section 2 item 8 dated note. The note names compute_phases, client_sent_at, the x-client-sent-at request header, the child, and its departure from resync: it awaits, pipes stdin and kills on a timer, and reuses only the spawn call, existsSync and the logError handling. It quotes RR-0696 item 12.
Staging the spec meets the spec-diff rule for the scripts/lib/compute/ path (scripts/hooks/check-spec-diff.mjs:38-42, :78). The system map does not move: Spec 100's Target Files (:203) is not edited, and the map is generated from Target Files only (src/tests/system-map.infra.test.ts:28).
6. Review and close, at BUILT. Owed afterwards, as an orchestrator step and not a lane step: one walk read with the switch on in a walk build, to read compute_phases and client_sent_at from the real log.
Commit messages name no M-, LC-, R-XX, INV- or BOOT- token. The queue row is named in words.
Push review:
- Push 1 holds commits 0 to 3. Push 2 holds commits 4 and 5. The close commit goes with the close.
- Each push runs .husky/pre-push-checks.sh:7-14 in order: the mcbylaws gate, step-validate staged and all, spec-split, typecheck, the phone typecheck, the phone tests, and the full web suite at 8 forks.
- Trailers: Task: task-501 on every commit (scripts/hooks/check-backlog-task.mjs; CLAUDE.md Prime Directive 12). Operator-Ruling: RR-0696 on commits 2 and 5 (the form of commit 3f473fbe6). No Spec-diff line, because commit 5 stages the spec.
- The lane does not push, because the lane guard refuses a push (137_mcqueue.md §7.3). The orchestrator pushes through the push station, which runs the gate in --ci mode (pre-push-checks.sh:4-5). Operator tty step: none.

6. SIZE (GUESS: summed from the size of each file each commit touches; MEASURED only on the lane branch)
- A, commits 0-2: about 36,000 characters (route 2,500; lookup-flow 1,500; report-compute 3,000; report-record 2,000; useParcelLookup 1,500; phases test 9,000; gate test 4,000; report-record logic test 1,500; report-record infra re-pin 500; parcels-lookup-page re-pin 300; phone test 4,500; hook test 400; red.out 2,000; task file 3,000).
- M, commit 3: about 8,000 (measure-core.mts 4,000; measure-child.cjs 1,000; measure.out 3,000).
- B, commits 4-5: about 40,000 (child module 9,000; child script 3,000; child test 18,000; report-compute B3 500; C6 line 600; control-panel line 200; seed row 1,500; logic-variable-groups.json 300; logic-variables-registry.md 1,500; src-sql-ledger.json 600; Spec 100 note 2,500; gate case L1-i 2,000).
- Whole: about 84,000 characters. That is above the bound of about 80,000 per part, two parts at most (docs/specs/00-architecture/137_mcqueue.md:209). So the review has two parts, cut between commit 3 and commit 4. Part 1 is A and M (commits 0-3), about 44,000. Part 2 is B (commits 4-5), about 40,000.

7. CONFLICTS AND ORDER
- task-499 (phone, not launched; Files not set). By task-492's carried list (~/Buildo-scratch/lanes-20261203/mcapp492/DESC-492-v2.md:5 and the task-492 cut note), it will change three of this card's paths: mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts and docs/specs/03-mobile/100_mobile_parcel_cost_tool.md. It also changes src/app/api/parcels/lookup/types.ts, which this card avoids by using a header. Neither card depends on the other. This card can be built first. task-499's plan is then written, or re-read, after this card folds.
- task-495 (engine, about to launch) shares src/tests/customer-report-compute.logic.test.ts. task-495 re-pins the row count at :293. This card changes the lazy-import list at :245-248. These are different lines, and the second card to fold merges.
- task-489 (report, about to launch). It changes src/lib/report-projection/read-stored.ts, whose readLotFacts and readRecordInputs report-compute.ts imports (:26). This card does not edit that file. task-489 also regenerates src-sql-ledger.json and consumer-registry.json. This card adds one file entry to src-sql-ledger.json (report-compute-child.ts), and the second card to fold reruns node scripts/analysis/src-sql-ledger.mjs --write. consumer-registry.json holds no logic_variables entry (grep count 0), so this card does not move it.
- The seed and its two generated outputs: a card that adds a seed row in the same window regenerates them. The second card to fold reruns npm run logic-var-groups and npm run logic-vars-docs.
- task-82 is BUILT and on the board. Nothing is held.

8. NOT BUILT
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling (OQ-1, default).
- worker_threads (a new pattern; RR-0696 item 12 says "existing pattern").
- A ceiling on concurrent children and a kill on phone disconnect (OQ-5, default). This gap is carried as a line on task-287.
- An in-process fallback (OQ-4, default).
- Turning on MAXBLD_WEB_LIVE.
- The 100-lot timing owed by task-82 (O3).
- Any database step. The new seed row reaches the database through the seed loader at the next npm run migrate, an orchestrator step.
- The system map (Spec 100's Target Files is not edited).

9. CARRIED ITEMS
- From task-481: F1 (worker card owed: this card). F2 (log both raw times, never prove a wait): A2. F20 (tArrive first): A2 and the gate cases.
- The analysis traps (OPT-LANE-PHONE-RECORDS.md:342-348):
- The log spies require no raw q (parcel-lookup-gate.infra.test.ts:348-358).
- The security lens fires on Files entries matching SEC_WORDS (scripts/analysis/rule-lists.mjs:276, :280; the earlier cite :193 was the JOINED_ID export). A2 bounds the header with the strict ISO form.
- Every new catch uses logError: B1.

10. OPEN QUESTIONS (each OPEN; the lane builds the default unless the operator answers otherwise)
Search of the record (plan-protocol.md:31). The file searched is ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, 3,878 lines. Searches and hits:
- 'in-process fallback': 0 hits.
- 'fallback' and 'fall back': 11 hits, none on the compute or a child.
- 'child limit' and 'child time': 0.
- '1,000 ms', '1000 ms' and 'one second': 0.
- 'concurrency', 'cap on concurrent' and 'concurrent child': 0.
- 'disconnect': 0.
- 'job queue' and 'polling': 0.
- 'timeout' and 'time limit': hits on other work only, such as the semi page wait (RR-0456, MD:2360-2363).
- 'parallel': 19 hits. The only one on this compute is RR-0686 (MD:3539-3540).
Rulings read: RR-0696 item 12 (MD:3589-3590), RR-0686 (MD:3539-3540), RR-0685 (MD:3533-3534), RR-0668 (MD:3423-3424), RR-0319 (MD:1399-1400), RR-0491 and RR-0493 as cited at useParcelLookup.ts:128, and RR-0456 (MD:2360-2363). None of them answers any question below.
- OQ-1 (OPEN, from v1). Should the route keep holding the person's own report request open until the report is ready, with no job queue and no polling? Default: yes. Named place: section 3, the line on the route. A no is its own card.
- OQ-2 (OPEN). Is Part B built when the core holds the server more than 1,000 ms (the golden maximum or the derived 1,271-pool figure)? Default: yes, at 1,000 ms. Named place: the decision-rule line of step M. Another number replaces 1,000 there, and nothing else moves.
- OQ-3 (OPEN). Should the child time limit be the existing setting maxbld_page_continue_wait_ms (60,000)? Default: no, the new setting report_compute_child_timeout_ms at 45,000. Named place: the constant CHILD_LIMIT_SETTING in report-compute-child.ts (B4).
- OQ-4 (OPEN). May a child that cannot start, fails or is killed fall back to computing in the server process? Default: no, it answers 500 (C4). Named place: the failure branch of runCoreInChild in report-compute-child.ts (B1). A yes runs the core there, in-process, after the logError.
- OQ-5 (OPEN). Should this card add a ceiling on concurrent children and a kill on phone disconnect? Default: no, as the card's not-in-scope says. Named place: runCoreInChild in report-compute-child.ts (B1). A yes adds the ceiling and the kill there and passes the request's abort signal down to it.

Known traps:
1: not applicable, no test count is moved by two commits of this card; the count and list pins moved here (the C6 lazy list, the control-panel key list) each move once, in commit 4, and the C7 row count at :293 is task-495's
2: applies, commit 5: the seed row moves src/features/admin-controls/generated/logic-variable-groups.json (npm run logic-var-groups) and docs/reference/logic-variables-registry.md (npm run logic-vars-docs), and the new statement moves scripts/steps/_schema/src-sql-ledger.json (node scripts/analysis/src-sql-ledger.mjs --write); all are on the Files line; the system map does not move
3: applies, section 5: commit messages carry no M-, LC-, R-XX, INV- or BOOT- token and name the queue row in words
4: applies, header and section 2: every cite re-read at fad8576a5, with no code or spec change since 818fb013c; no cite points into a file a running lane is changing (task-489 and task-495 are not running yet)
5: not applicable, no page-table key is added or removed; the change is the lookup log, the phone request header, one setting and the compute's process boundary
6: not applicable, no new file under a chk3 glob (src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*) and child_process is built in, not a new dependency
7: applies, section 4: pins found by grep are the C6 lazy list (:245-248), the gate mock (:72-79, four returns), report-record.infra.test.ts:310, parcels-lookup-page.logic.test.ts:57, the eight phone pins in two files and control-panel.logic.test.ts:859-865; each file is on the Files line and each pin is re-pinned with a dated note
8: applies, section 2 first bullet, A2 and B4: phases read the compute only when MAXBLD_WEB_LIVE (maxbld-web.ts:22) is true; client_sent_at comes from the request header and is null from an older phone build; the child limit comes from its logic_variables row per request, which holds a value once the seed loader has run (apply-logic-variables.js:5-9)
9: not applicable, no golden is captured or carried over; step M and CH1 read goldenBatch as it is and write no fixture
10: applies, the Files line is written once, in the Description (DESC-501-v2); this plan refers to it and does not repeat it
11: not applicable, no loop round or prereg record is written by this card (no scripts/surfaces or src/lib/surfaces path); UNVERIFIED against the protected-paths policy file, see the report
12: not applicable, no screen changes; the phone change is one request header in fetchParcelLookup with no layout at 375px or tablet
13: not applicable, no no-value or placeholder copy is added or changed; the person sees the existing failed-compute screen and give-up screen, cited in B1 and B4
14: applies, section 9: task-481 F1, F2 and F20 and the analysis build-error traps are carried; worker_threads, the job queue, the cap and the fallback are in the not-built list with their open questions
<!-- SECTION:PLAN:END -->
