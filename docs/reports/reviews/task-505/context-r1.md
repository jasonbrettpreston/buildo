# Review context for task-505 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-505 Compute worker part B: the engine core runs in a child process, built after the task-501 measure (split from task-501)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-ENGINE, McApp

## Description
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

## Acceptance criteria

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-04 (M-246, prior text kept; RR-0749 · task-505 · Backlog; operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc.")

## References
- (none)

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted — "1 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1399)
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once — "Q4 add a limit Q5 retry once auto at zero" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2362)
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred — "Teh mock looks great! 1 Change (1) Still building - Loading the report shuld be centered horizontally as opposed to left justified. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2563)
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read) — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2571)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505 — "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3887)
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0319 C2 failed compute: error screen with Try again, not counted (names RR-0319) — "1 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1399)
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once (names RR-0456) — "Q4 add a limit Q5 retry once auto at zero" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2362)
- RR-0491 loading screen endings mock approved, loading line centred (names RR-0491) — "Teh mock looks great! 1 Change (1) Still building - Loading the report shuld be centered horizontally as opposed to left justified. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2563)
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read) (names RR-0493) — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2571)
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505 (names task-505, RR-0749) — "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc." (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3887)

## Prior reviews and lane reports
### task-505 (this task)
- docs/reports/lanes/2026-12-04/mcapp501/REPORT.md (lane report naming task-505)
### task-501 (dependency)
- docs/reports/reviews/task-501/FINDINGS-PLAN.md
- docs/reports/reviews/task-501/FOLD-CHECK.md
- docs/reports/reviews/task-501/GROUNDER-PLAN.md
- docs/reports/reviews/task-501/TRIAGE-PLAN.md
- docs/reports/reviews/task-501/seat-integration-1.md
- docs/reports/reviews/task-501/seat-reality-check-1.md
- docs/reports/reviews/task-501/seat-regression-1.md
- docs/reports/lanes/2026-12-04/mcapp501/REPORT.md (lane report naming task-501)

## Dependencies
- task-501 Compute worker part A: measure the slow part of the report request · status: BUILT
  final summary: task-501 Part A built (PLAN-501-v3 commits 0 to 3; RR-0696 item 12, RR-0749). ca461c027: computeLot returns seven whole-ms phases (child_ms null), LotOutcome.phases non-null exactly when computed, the lookup log carries compute_phases and client_sent_at (x-client-sent-at, strict ISO else null). 44405a720: measure.out (25 golden lots, no database): max core 2,468 ms (lot 258388), median 1,523 ms; one child round trip max 3,146 ms; the child's real extra cost +309 to +375 ms median (fresh process), 70 ms of it spawn and JSON; Spec 100 section 2 item 8 dated note. d0c5ee4e0: hook line count kept after station 1 failed on the entitlement call-site cite. Red: red.out (typecheck refusal; phone 8 of 29). Green: related run 544 passed, phone 93 of 93. Station PASS d0c5ee4e0 (STATION.pass). Carried to task-505: no test ties a phase value to a real span.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-04/mcapp501/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp501/TRIAGE.md
