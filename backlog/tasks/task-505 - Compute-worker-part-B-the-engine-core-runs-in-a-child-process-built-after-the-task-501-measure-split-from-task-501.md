---
id: TASK-505
title: >-
  Compute worker part B: the engine core runs in a child process, built after
  the task-501 measure (split from task-501)
status: LATER
assignee: []
created_date: '2026-12-04T14:09:00Z'
updated_date: '2026-12-04T14:22:00Z'
labels:
  - LANE-ENGINE
  - McApp
milestone: m-3
dependencies:
  - TASK-501
priority: high
type: build
ordinal: 2005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Gate: this card launches only after the operator has seen task-501's measured number (docs/reports/lanes/2026-12-04/mcapp501/measure.out). RR-0749's reading says so (MD:3889).

What it brings:
- The engine's core runs in a separate node process, so another person's search, sign-in or report read no longer waits behind someone else's report (RR-0686).
- No user gets any benefit until the web live switch is on (MAXBLD_WEB_LIVE is false, src/lib/surfaces/maxbld-web.ts:22).
- The person's own report read still waits for their report, as it does today. The phone's loading animation (task-499) covers that wait.

type: build

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0749, operator: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (MD:3887; as put: Part B is decided with the real figure from task-501's measure.)
- RR-0696, operator: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (item 12 as put: measure first, then move the slow part to a child process on the existing pattern; MD:3589-3590).
- RR-0686, operator: "Task 481- This is an issue - the requests need to be worked on in parellel" (MD:3539).

Split from task-501 under RR-0749. It depends on task-501.

Plan: ~/Buildo-scratch/lanes-20261204/planners/PLAN-505-v1.md. The plan covers the child module and child script, the time-limit setting, the guards, the tests and the Spec 100 note for the child. It has five open questions for the operator after the measure (plan section 9).

Not in scope:
- The measure and the phone send time (task-501).
- The animation (task-499).
- Any change to what the engine computes.
- A job queue or polling (plan OQ-1, default).
- worker_threads.
- A ceiling on concurrent children and a kill on phone disconnect (plan OQ-5, default). This gap is carried as a line on task-287 before the switch goes on.
- An in-process fallback (plan OQ-3, default).
- Turning on the web live switch.
- Any database step.

Conflicts:
- task-501: report-compute.ts, the gate test and Spec 100. This card is built after task-501 folds.
- task-495: customer-report-compute.logic.test.ts, on different lines (this card :245-248, task-495 :293).
- task-489: scripts/steps/_schema/src-sql-ledger.json. This card adds one file entry, and the second card to fold reruns the generator.
- Any card adding a seed row: logic_variables.json and its two generated outputs. The second card to fold regenerates them.

Depends on: task-501.

Size: GUESS about 43,000 characters, summed from the size of each file each commit touches (plan section 6). That is one review part (docs/specs/00-architecture/137_mcqueue.md:209).

Files: backlog/tasks/task-505 - Compute-worker-part-B-the-engine-core-runs-in-a-child-process-built-after-the-task-501-measure-split-from-task-501.md, src/lib/parcels/report-compute.ts, src/lib/parcels/report-compute-child.ts, scripts/lib/compute/one-lot-child.js, scripts/seeds/logic_variables.json, src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, scripts/steps/_schema/src-sql-ledger.json, src/tests/report-compute-child.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/control-panel.logic.test.ts, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md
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
PLAN-505-v1. task-505, compute worker part B: the engine core runs in a child process. Split from task-501 under RR-0749. The text is moved from PLAN-501-v2, which was reviewed in task-501 plan review round 1 (docs/reports/reviews/task-501/GROUNDER-PLAN.md). Cites were read at board HEAD fad8576a5. They are re-read after task-501 folds, since that card edits report-compute.ts and the gate test.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. GATE
This card launches only after the operator has seen task-501's measured number in docs/reports/lanes/2026-12-04/mcapp501/measure.out (RR-0749, reading at MD:3889). His answers to the open questions in section 9 come after that measure. Each question has a default, which the lane builds if he says nothing different.

1. THE RULE IT RESTS ON (quoted)
- RR-0749. Operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (MD:3887).
- RR-0696 item 12. Operator, verbatim: "1y 2y 3y 4y 5y 6y 7y 8 - please explain 9 y 10 please explain this - it seems imporant 11. y 12 y" (MD:3589). The reading at :3590: "12 yes = compute worker: measure first, then move the slow part to a child process on the existing pattern."
- RR-0686, operator, verbatim, part: "Task 481- This is an issue - the requests need to be worked on in parellel" (MD:3539).
- No ruling gives the 1,000 ms line. It is the planner's proposed threshold, unruled, first written in the task-501 plan before the split (RR-0749); this card now holds it, in section 3 Decision. It is OQ-2 (section 9).

2. WHAT IS TRUE AT HEAD (read, not assumed)
- The input is task-501's measure.out: the maximum in-process core time over the 25 golden lots, the cost of one child round trip, the stdin and stdout bytes and the child's peak memory per lot.
- task-82's figures come from synthetic pools (docs/reports/lanes/2026-12-03/mcengine82/measure.out:1). One garden-suite type takes 624 ms at the golden pool (:57) and 1,002 ms at the 1,271 pool (:61). A lot runs three. The planner derives about 2 s per lot at the golden pool and about 3.3 s at the 1,271 pool; nobody measured these totals. On these figures Part B is the expected outcome.
- The existing off-process pattern is the spawn in src/app/api/admin/control-panel/resync/route.ts:25 and :84-117. The route detaches the child and unrefs it (:117). It passes env: process.env with stdio ignore, ignore, pipe (:88-90). It cuts stderr at 2,000 characters (:107) and logs with the context key event (:111). It never awaits the child, never pipes stdin and never kills on a timer. Part B reuses only the spawn call, the existsSync check and the logError handling.
- The phone's give-up is REPORT_GIVE_UP_MS = SEMI_CONTINUE_WAIT_MS (mobile/src/hooks/useParcelLookup.ts:132, used at :142 and :213). That is the registered setting maxbld_page_continue_wait_ms, default 60,000 (scripts/seeds/logic_variables.json:10957-10958). Only the phone reads it (:10962). The server's own request limit: none known (no maxDuration in next.config, package.json or src/app/api/parcels).
- Lookup route order: rate limit (route.ts:111), flow (:117), meter (:132), record write (:140), log (:145-167), catch to the generic 500 (:176-178).
- The host is one machine with 12 CPUs (CLAUDE.md, the R-CQ note).

3. WHAT IS BUILT
- Decision. The card is built if task-501's golden maximum or the derived 1,271-pool figure is above the OQ-2 line, default 1,000 ms. 1,000 ms means one request holding the single Node event loop for a second, during which no other request is served. A no from the 25 golden lots alone never closes the card. The derived 1,271-pool figure alone passes 1,000 ms.
- B1. A new src/lib/parcels/report-compute-child.ts exports readChildLimitMs(db) and runCoreInChild({ row, config, lookups }, { timeoutMs, script }). script is a test seam. Its default is scripts/lib/compute/one-lot-child.js resolved from process.cwd(), as resync resolves its script (:84).
- Input check: before the spawn, the input must equal its own JSON round trip (util.isDeepStrictEqual). A Date, bigint, NaN or undefined member throws, so the child never computes on a different row.
- Spawn: spawn('node', [script]) with stdio pipe, pipe, pipe and a minimal env holding only PATH and NODE_OPTIONS, so the child holds no database credentials. It is not detached and not unref'd. The input is written to stdin and stdin is closed.
- Guards:
  - A stdin error (EPIPE from a child that died early) is handled.
  - stdout and stderr are kept only up to byte caps. The caps are module constants that bound memory; they are not business values. The precedent is resync's 2,000-character stderr cut (:107).
  - Going past the stdout cap kills the child.
  - The time limit kills the child with SIGKILL.
  - A process exit listener kills the child if the server exits. The listener is removed when the call settles.
  - The call settles exactly once.
- Output check: stdout must parse as JSON with rows.e1 an array and core_ms a whole number of at least 0 (00_engineering_standards.md:46).
- Every failure calls logError(TAG, err, { stage: 'compute_child', exit_code }) and then throws. The failures are: the input check, a missing script by existsSync, a spawn error, a stdin error, a non-zero exit, the time limit, a cap, the parse and the shape. The context key is stage, as report-record.ts uses stage: 'record_write'. The log carries no ref, no address and no stderr text. The thrown Error carries only the first stderr line, cut to a bounded length, so the 500 log still names a missing setting (C4, customer-report-compute.logic.test.ts:211-218).
- Every catch on the child path lives in report-compute-child.ts and rethrows. report-compute.ts stays catch-free (:219-223), so a child failure rejects computeLot itself.
- What a failure means: the throw keeps today's C4 meaning (report-compute.ts:14-15). The result is HTTP 500 with the generic body, no meter (:132 is not reached), no record (:140 is not reached), and no lookup log line, so no compute_phases. The rate-limit slot (:111) is already spent. The phone retries (LOOKUP_RETRY_MAX, useParcelLookup.ts:62), then shows the failed-compute error screen with Try again, not counted (RR-0319 C2, MD:1399-1400; Spec 100:129). Try again re-runs the compute; a failure that repeats fails again. There is no in-process fallback: OQ-3 (section 9).
- B2. A new scripts/lib/compute/one-lot-child.js reads stdin and loads the step's own core with require (the module report-compute.ts:87 imports). It times materializeRows and writes { rows, core_ms } to stdout. On a throw it writes the error's message to stderr and sets process.exitCode = 1. It requires only modules the core already pulls in, and holds no formula, no SQL literal, no database access and no network access. Its header carries a dated note: it is a per-request spawn with no database and no run summary, so the Pipeline SDK rule (00_engineering_standards.md:188) does not bind it, and it holds no console.error. Section 10.2 boundary, checked: this card is not a frontend WF, so 00_engineering_standards.md:224 is not breached. The file lives under scripts/ because the image copies the scripts tree (Dockerfile:33). The compute-purity gates G1-G4 have no site in it (scripts/analysis/gates/compute-purity.mjs:5-12).
- B3. report-compute.ts imports the child module lazily after the gate. It reads the limit with readChildLimitMs(pool) and calls runCoreInChild in place of materializeRows at :105. core_ms becomes the child's own time, and child_ms becomes the round trip (task-501's A1 keys). The SQL and the other lazy imports stay byte-for-byte the same (src-sql-ledger.json:2699-2721). The C7 tests (customer-report-compute.logic.test.ts:282-289) stay green. task-501's constraint line for report-compute.ts applies: no catch, two MAXBLD_ tokens, no column-0 let, no C7 word.
- B4. The child time limit is a registered setting, never a typed number (126_maxbld_surface_standard.md:189; 132_step_standard_handbook.md:154). Default build (OQ-4): a new seed row report_compute_child_timeout_ms, default 45,000, bounds 1,000 to 600,000, on_invalid fail, admin group Parcel Lookup. readChildLimitMs reads it per request with the statement report-record.ts already uses (report-record.ts:42) and fails closed, following the readRecordTimeoutMs pattern (:156-164). The seed loader inserts the key at npm run migrate (scripts/seeds/apply-logic-variables.js:5-9), so no migration is needed. 45,000 is the planner's pick, unruled. It is below the phone's 60,000 give-up, leaving time for the reads and the network. Named place for OQ-4: the constant CHILD_LIMIT_SETTING in report-compute-child.ts and the seed row's default.
- What the person gets on the slowest lot. When a lot's core takes longer than the limit, its first attempt is killed and answers 500. The retry is still running at the screen's 60 s give-up (useParcelLookup.ts:213). So the one ending for a compute that reaches the limit is the screen's give-up (RR-0491 and RR-0493, useParcelLookup.ts:128). It is the same at 45,000 and at 60,000. Nothing is stored for that lot, so it fails on every visit, where today the attempt in flight can still land (useParcelLookup.ts:133).
- Concurrency. There is no ceiling on live children and no kill on phone disconnect: OQ-5, default no. Reason, recorded: RR-0686 gives the intent that requests run in parallel, not the lack of a cap. The host has 12 CPUs. The worst case is the number of live children times the peak memory in task-501's measure.out. The rate limit counts requests per user, not live children (route.ts:107-112). This gap is carried as a line on task-287, the switch card, before the web live switch is turned on.

4. TESTS (written first, proven red, then green)
- Commands. One web suite: npx vitest run <path>. New mock rows use the typed factories of src/tests/factories.ts where one exists.
- src/tests/customer-report-compute.logic.test.ts:
- The C6 lazy-import list (:245-248) gains '@/lib/parcels/report-compute-child' (dated note). STATIC_OK (:239) is unchanged, because the child module is imported lazily.
- A vi.mock of the child module runs the core in-process, so C1-C9 stay as they are.
- src/tests/control-panel.logic.test.ts: EXPECTED_LOGIC_VAR_KEYS (:859-865) gains report_compute_child_timeout_ms.
- src/tests/parcel-lookup-gate.infra.test.ts: L1-i. readOrComputeLot rejects with a child error. The test asserts HTTP 500, no error text in the body, logError called (:86), zero meter calls, zero inserts and no consumer parcel lookup log line (00_engineering_standards.md:38).
- New src/tests/report-compute-child.logic.test.ts:
- CH1, parity on all 25 golden lots (goldenBatch, src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:123). For each lot, computeLot runs with the real child and with the child module mocked in-process. The real child gives rows (the toStoredRow output, report-compute.ts:108) deep-equal to the mocked run. Each case's time limit comes from task-501's measure.out.
- CH2, input check: a Date, a bigint, NaN or an undefined member throws before any spawn, and logs.
- CH3, a planted non-zero exit throws an Error carrying only its first stderr line, bounded. It logs with stage and exit_code but no ref and no stderr. Bad stdout JSON or a missing rows.e1 throws and logs.
- CH4, a missing script throws and logs.
- CH5, time limit: a slow child is killed with SIGKILL, and the call throws and logs.
- CH6, a child failure rejects computeLot itself.
- CH7, guards: EPIPE handled with one rejection; the stdout cap kills; the stderr cap holds; DATABASE_URL is unset in the child; the call settles once; the source holds no unref(.
- CH8, the parent exit listener is removed after the call settles.
- CH9, requests in parallel: while a planted child runs for 2 s, a second async task completes before the child call returns.
- CH10, the child script holds no db client, no fetch, no write verb and no console.error. Also, only src/lib/parcels/report-compute.ts names the child module outside the tests.
- These stay green and are not edited: src/tests/customer-report-read.logic.test.ts (T6, :337-345, fences report-compute.ts only).
- When they run. Commit 2 stages scripts/lib/compute/, so pre-commit also runs the whole src/tests/steps/ suite (gate J2, .husky/pre-commit:57-66), step-validate --staged (:49), step-churn-complexity (:20) and the mcbylaws gate (:19). If one refuses the file, the work stops and the refusal is reported.

5. COMMITS
0. Task file to RUNNING, alone.
1. Red: CH1-CH10, L1-i, the C6 lazy-list line and the control-panel key line.
2. Green. This commit holds:
- report-compute-child.ts, one-lot-child.js and report-compute.ts (B3);
- the seed row;
- the regenerated logic-variable-groups.json (npm run logic-var-groups) and logic-variables-registry.md (npm run logic-vars-docs);
- src-sql-ledger.json (node scripts/analysis/src-sql-ledger.mjs --write);
- the Spec 100 section 2 item 8 dated note for the child and its departure from resync: it awaits, pipes stdin and kills on a timer, and reuses only the spawn call, existsSync and the logError handling. It quotes RR-0696 item 12 and RR-0749.
Staging the spec meets the spec-diff rule (scripts/hooks/check-spec-diff.mjs:38-42, :78). The system map does not move (Spec 100 :203 is not edited).
3. Review and close, at BUILT.
Push review: one push holds commits 0 to 2. It runs .husky/pre-push-checks.sh:7-14 in order. Trailers: Task: task-505; Operator-Ruling: RR-0696 and RR-0749 on commit 2. The lane does not push; the orchestrator pushes through the push station in --ci mode. Operator tty step: none.

6. SIZE (GUESS: summed from the size of each file each commit touches)
About 43,000 characters: child module 9,000; child script 3,000; child test 18,000; report-compute 700; C6 line 600; control-panel line 200; seed row 1,500; logic-variable-groups.json 300; logic-variables-registry.md 1,500; src-sql-ledger.json 600; Spec 100 note 2,000; L1-i 2,000; task file 3,000. That is one review part (137_mcqueue.md:209).

7. CONFLICTS AND ORDER
- This card is built after task-501 folds.
- task-495 shares customer-report-compute.logic.test.ts, on different lines.
- task-489 shares src-sql-ledger.json. The second card to fold reruns --write.
- Any card adding a seed row: the second card to fold regenerates the two outputs.

8. NOT BUILT
- worker_threads.
- A job queue (OQ-1, default).
- A ceiling and a kill on disconnect (OQ-5, default).
- An in-process fallback (OQ-3, default).
- Turning on MAXBLD_WEB_LIVE.
- Any database step.

9. OPEN QUESTIONS (each OPEN; these are the operator's after task-501's measure)
Search of the record (plan-protocol.md:31). The file searched is ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Searches and hits:
- 'in-process fallback': 0.
- 'fallback' and 'fall back': 11, none on the compute.
- 'child limit' and 'child time': 0.
- '1,000 ms' and 'one second': 0.
- 'concurrency' and 'cap on concurrent': 0.
- 'disconnect': 0.
- 'job queue' and 'polling': 0.
- 'parallel': only RR-0686 on this compute.
Rulings read: RR-0696, RR-0686, RR-0685, RR-0668, RR-0319, RR-0456 and RR-0749. None answers these.
- OQ-1 (OPEN). Should the route keep holding the person's own report request open until the report is ready, with no job queue and no polling? Default: yes.
- OQ-2 (OPEN). Is this card built when the core holds the server more than 1,000 ms (task-501's golden maximum or the derived 1,271-pool figure)? Default: yes, at 1,000 ms. Named place: the decision line of section 3.
- OQ-3 (OPEN). May a child that cannot start, fails or is killed fall back to computing in the server process? Default: no, it answers 500. Named place: the failure branch of runCoreInChild (B1).
- OQ-4 (OPEN). Should the child time limit be the existing setting maxbld_page_continue_wait_ms at 60,000? Default: no, the new setting report_compute_child_timeout_ms at 45,000. Named place: CHILD_LIMIT_SETTING and the seed default (B4).
- OQ-5 (OPEN). Should this card add a ceiling on concurrent children and a kill on phone disconnect? Default: no. Named place: runCoreInChild (B1). A yes also passes the request's abort signal down to it.

10. Findings carried from the task-501 plan review
- plan-compliance-inc-1#2: section 9, OQ-4.
- plan-compliance-inc-1#3: commit 2, the Spec 100 note on the departure from resync.
- plan-compliance-mobile-90#1 (CONFLICT): section 9, OQ-2.
- plan-compliance-mobile-90#2: section 9, OQ-3 and OQ-4.
- plan-compliance-mobile-98#1 (CONFLICT): section 9, OQ-3.
- plan-compliance-mobile-98#2 (CONFLICT): section 9, OQ-4.
- plan-compliance-mobile-98#4: section 3, Decision (RR-0686 is delivered here).
- plan-compliance-mobile-99-p1#1: B4, a registered setting.
- plan-compliance-mobile-99-p1#2: section 9, OQ-3.
- plan-compliance-mobile-99-p1#3: section 1, the 1,000 ms line, the planner's proposal held on this card.
- plan-compliance-mobile-99-p2#1: section 9, the record search.
- plan-compliance-mobile-99-p2#2: CH1, the golden25-harness path.
- plan-compliance-mobile-99-p2#4: B3, core_ms and child_ms.
- plan-compliance-ms-1#2: section 3, Decision.
- plan-compliance-ms-1#3: section 1, the 1,000 ms line.
- plan-compliance-ms-1#4: B3, core_ms and child_ms.
- plan-compliance-ms-1#5: CH1, all 25 golden lots.
- plan-compliance-ms-1#6: CH1, the harness path.
- plan-compliance-plan-protocol#1: section 9, the record search.
- plan-compliance-plan-protocol#3: section 4, Commands.
- plan-compliance-plan-protocol#4: section 5, Push review.
- plan-compliance-plan-protocol#5: section 6, GUESS.
- plan-compliance-step-132#1: section 9.
- plan-compliance-step-132#4: B4.
- plan-compliance-step-132#5: CH9.
- plan-compliance-step-132#6: B1, Input check.
- plan-compliance-surface-136#1: B4.
- plan-compliance-surface-136#2: section 0, GATE (task-501's committed measure.out).
- plan-compliance-surface-136#3: B1, What a failure means.
- plan-engineering-eng-all#1: L1-i.
- plan-engineering-eng-all#2: B2, Section 10.2 boundary.
- plan-engineering-eng-all#3: B1, Output check.
- plan-engineering-eng-all#4: B2, the dated note.
- plan-engineering-eng-all#5: section 4, typed factories.
- plan-error-paths#1 (CONFLICT): section 9, OQ-5.
- plan-error-paths#2: B1, Input check; CH2.
- plan-error-paths#3: B1, Guards, stdin error.
- plan-error-paths#4: B4, 45,000 below 60,000.
- plan-error-paths#5: B1, Guards, byte caps.
- plan-security#1: section 3, Concurrency, the line on task-287.
- plan-security#2: B1, the first stderr line.
- plan-ux#1: B4, What the person gets on the slowest lot.
- plan-ux#2: B1, Try again.
- plan-ux#3: B4, the one ending.
- integration#5: commit 2, the spec-diff rule.
- integration#6: section 4, gate J2.
- integration#7: B3, task-501's constraint line.
- integration#8: B3, C7 at :282-289; C6 at :245-248.
- integration#9: section 4, T6 stays green.
- integration#12: B1, Spawn, stdin closed.
- integration#13: B1, Spawn, minimal env, not unref'd; the stage key.
- integration#14: section 2, useParcelLookup.ts:132.
- integration#15: commit 2, the system map does not move.
- integration#17: B2, modules the core already pulls in.
- reality-check#2: section 3, Decision, what 1,000 ms means.
- reality-check#3: section 2, Part B is the expected outcome.
- reality-check#4: section 3, A no from the golden lots alone never closes the card.
- reality-check#7: section 2, the server's request limit.
- reality-check#8: section 3, Concurrency reason.
- reality-check#12: section 2, the pattern reuse.
- regression#1: CH6 and B1.
- regression#2: CH1.
- regression#3: section 4, C6 lazy list.
- regression#4: CH3.
- regression#6: B1, What a failure means.
- regression#9: B4.
- regression#10: B1, Guards; CH7, CH8.
- regression#11: section 3, Concurrency.
- regression#12: CH10.

Known traps:
1: not applicable, each count or list pin (C6 lazy list, control-panel key list) moves once, in commit 1
2: applies, commit 2: logic-variable-groups.json, logic-variables-registry.md and src-sql-ledger.json are regenerated by their named commands and are on the Files line
3: applies, section 5: no M-, LC-, R-XX, INV- or BOOT- token
4: applies, header: cites are re-read after task-501 folds, because that card edits report-compute.ts and the gate test
5: not applicable, no page-table key changes; the change is the compute's process boundary and one setting
6: not applicable, no file under a chk3 glob; child_process is built into Node
7: applies, section 4: C6 lazy list (:245-248) and control-panel.logic.test.ts:859-865, each re-pinned with a dated note
8: applies, B4: the limit is read from its logic_variables row per request and holds a value once the seed loader has run
9: not applicable, CH1 reads goldenBatch as it is and writes no fixture
10: applies, the Files line is in the Description only
11: not applicable, no loop round or prereg record is written by this card
12: not applicable, no screen changes on this card
13: not applicable, no new copy; the person sees the existing failed-compute and give-up screens (B1, B4)
14: applies, section 10 carries every confirmed task-501 finding whose change lives here
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0749 · task-505 · Backlog; operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc.")
<!-- SECTION:NOTES:END -->
