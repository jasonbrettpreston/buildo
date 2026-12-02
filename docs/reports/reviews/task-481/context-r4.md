# Review context for task-481 (no plan id) written 2026-12-02 by backlog-brief.mjs (round 4)

## Task
task-481 McApp walk-fix card 2: the loading animation for detached lots, the approved Processing demo with eight options and real numbers or none, and the cause of the ten-second wait
status: RUNNING · milestone: m-2 · assignee: @lane-mcapp481 · labels: McApp

## Description
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4 I only see the checks, :19) and his rulings at MORNING-DECISIONS.md:2681, :2685, :2689, :2693, :2747, :2756; put on the board by RR-0575 (2026-11-30). Seen again on 2026-11-30 on 41 Derwyn (only the check lines play). Content source: draft Card B-1, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:65-82, all nine Done-when items: 1 one new animation component plays the approved demo (city, the lot lifts, each option builds on the turntable); 2 eight options in his order, both houseplexes; 3 one wheel under it carrying only this lot's real check lines, finished lines dim, no illustrated numbers; 4 the counter under each option reads Finding the max build and lands only on this lot's real number; 5 about 39 seconds, runs full length, View report appears only when the checks are done and the report is loaded; 6 it stops on the cover, the approved report's own top, with the options at a glance; RR-0575 item 3: the cover shows the six-unit houseplex and the report carries it as not yet evaluated; 7 the ready line carries the report name in brand style; 8 the turn never reverses and option six zooms out like the others; 9 plays for a lot not stored or opened before. Added by RR-0575: find and fix the cause of the ten-second spinner before the checks begin (walk finding L1, 17 Derwyn; his question Why is that is still owed an answer). Not here: semi lots (draft B-2 joins increment 7, when the semi report top exists; ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:84-98, :102); corner, through and ravine versions; the heart. Starts from: ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html whole, the cover from ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. Follows walk-fix card 1 (both change the loading screen files). No plan yet.
Files: .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json, docs/reports/panels/MF-109.json, src/app/api/parcels/lookup/route.ts, src/tests/parcel-lookup-gate.infra.test.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, mobile/__tests__/semiAnswersStore.test.ts

## Acceptance criteria

## Implementation Plan
PLAN REVIEW ROUND 1 FOLDS (2026-12-01 night; these override the READ FIRST block and the body where they differ; each fold names the text it makes void). Ruled by the separate plan grounder Rowan-Rule-T4 (docs/reports/reviews/task-481/GROUNDER-PLAN.md): 102 findings, 50 confirmed, 52 rejected.
Open for the operator (the grounder's questions; each recommended yes; none is decided, and Phase A does not wait for them): Grounder question G1: is it enough for this card to answer why the next search waits about ten seconds as most likely the previous lot's report still being worked out on the server, consistent with the log and not yet proven. Grounder question G2: should the separate worker card also add the phone's send time so the wait is measured.
ORCHESTRATOR'S LAUNCH NOTES (the orchestrator's instructions, not the grounder's rulings; they only settle which text a builder follows where the folds and the older text below leave it open; fold check round 1 items 4 to 8):
N1. Grounder questions G1 and G2 above are numbered apart from the body's "open questions 1, 2 and 3" (the option names from the report, the counter reading the real number, the look at the playing mock). Where READ FIRST, F5 or the body says "open question 2" it means the body's (the counter reading the real number). None of the five is answered.
N2. F2 in plain terms. Void in A1: the sentence that begins with pre_ms equals t0 minus tArrive and says "This is the time spent on auth, access and the rate limit, which all wait on the pool" (however its symbols are typed); the bullet "whether the wait sits before the handler starts work (pre_ms)"; and the whole "Expected answer, to be confirmed" bullet including its quoted sentence beginning "The wait is not the animation", which must not be pasted as fact. A1 still adds the handler stamp const tArrive and the two log fields pre_ms and started_at; "no arrival stamp is added in Phase A" in F2 means no phone send time and no stamp from outside the handler. The answer the lane writes in the task notes for RR-0667 item 1 is: "Most likely the next search waited behind the previous lot's report, which the one server was still working out. This is an inference: it is consistent with the 2026-11-26 log lines and with the new log fields, and it is not proven, because the server's stamps cannot see a wait before the handler runs. Worker card owed, to be opened by the orchestrator at close." Section 9's unverified line saying A1 measures the cause is read the same way: A1 does not measure it.
N3. F4 in plain terms. The line "Gates met: the loop task-file rule; the trailer hook; no FE id, so the cite check has nothing to judge." is KEPT for A0a. From A0b on every commit moves the MF-109 status line in the queue AND the task file (Spec 137 Rule 3). Section 7 is replaced once, by F4's last clause together with F2's last sentence; "the owner" there is the operator, at his own terminal.
N4. PS7 (red, A4): a lot detected detached and marked unsure, with no remembered answer, gives playsStory true: the form rule alone. Whether the question is asked first is needsSemiQuestion's job, which runs before it (F21). PS5 (no lotForm plays) stays and is the explicit no-lotForm branch of F21.
N5. The body line "No timing literal is typed outside buildAnimation.ts" applies to the new Phase A phone files only (buildScene.ts and anything that reads the table); TICK_MS in useParcelLookup.ts and the web sampleScene.ts are untouched (F22, F23). Where A2's heading and test S10 say "the ruled stops", read "the current data rows": S10 pins the eight rows as they stand, and a change after the operator's look at the mock updates the rows and S10 together (F3).
N6. Round id (F14): claim the next free round by mkdir in ~/Buildo-scratch/ids at the moment A0a is written; the owner file decides, whatever number the body names.
F1 (section 1, after the RR-0667 and RR-0668 lines; voids nothing, adds): "Section 1 gains the put-question text of OQ-1, OQ-4 and OQ-8 from PLAN-481-v1 beside RR-0667 items 1, 4 and 8 and RR-0668 Q1, and the L1 answer in the task notes ends with the line: worker card owed, to be opened by the orchestrator at close."
F2 (A1 and section 7; voids: "pre_ms = t0 minus tArrive. This is the time spent on auth, access and the rate limit, which all wait on the pool;", "- whether the wait sits before the handler starts work (pre_ms);", "The numbers come from the walk server's log on the next walk, so no GO is needed.", "Expected answer, to be confirmed:", and "Nothing. No GO, no database, no walk. The L1 numbers come from the next walk's server log."): "pre_ms is the time inside the handler before t0, covering auth, access, the query parse, the settings read and the rate limit, so it cannot see any wait before the handler runs; a small pre_ms with a started_at that falls within milliseconds of the other lot's compute end is consistent with a queue behind that compute and does not prove it. A1 gives the answer to RR-0667 item 1 now as an inference marked consistent with, built from the 2026-11-26 log lines (PHONE-WALK-SORT-20261126.txt:76-86); no walk is scheduled by this card and no arrival stamp is added in Phase A, because a phone send time needs a phone edit outside the Files line and the phone and server clocks differ, and it is the first item of the worker card. If the next walk's log has no overlapping other-lot compute line, the note says not shown. Section 7 reads: the operator does nothing for the log fields; the owner answers y at the A2 and A5 push stations (F4)."
F3 (section 3 Timing table row and A2 stops; voids: "DEMO:303 with each 3,450 (RR-0609), held once in buildAnimation.ts"): "The operator's own numbers are about 39 seconds with eight options (RR-0532 W4 B), eight options (RR-0609) and yes to the falling stops as put in OQ-4 with the words Shown in the mock (RR-0667 item 4); the 7,000 start and 3,450 per option are the approved demo's own values at DEMO:303 for two options, and the marks 34,600, 35,850 and 38,770 are derived for eight, held with the stops as data rows until his look at the mock (only 118, 108 and 100 are the demo's values)."
F4 (section 4 and section 7; voids "Each commit moves the MF-109 status line in Q and the task file (Spec 137 Rule 3).", "Gates met: the loop task-file rule; the trailer hook; no FE id, so the cite check has nothing to judge." stays, and "Nothing." in section 7): "Gates per commit: A0a (prereg and task file, task file flipped LATER to RUNNING in the same commit, Spec 137 Rule 3, so its Task trailer names a RUNNING task) runs the gate, typecheck and lint but no related-tests run, and has no Q row to move; from A0b on every commit moves the MF-109 status line in Q; A0b adds the Q row, the id line and a panel record whose output is the literal text output owed, and arms the McFrontend trailer, the A0a prereg at the parent and the id check; A1 and A3 run related tests; A2 and A4 stage only mobile files, so the hook runs no phone jest and no phone typecheck (their reds are separate jest runs captured to an out file); A5 runs related tests for its two src/tests files and none for its mobile edit, and arms the McFrontend trailer, the A0a prereg at the parent and the panel record because src/tests/surfaces is a frontend path; the owner answers y at the push of A2 and A5, because the gate asks on a protected or frontend path (gate.mjs:580-584) and refuses with FAIL:S:no-tty when there is no tty."
F5 (A2 rollerAt and tests S5 to S7): "rollerAt has no caller before Phase B, so no real number reaches it in Phase A; its target branch (S6, S7) pins the function only and the wiring waits for the operator's answer to open question 2; S5 to S7 pin a target present for the whole turn, and a target that arrives mid-turn or after the turn ends is shown in the mock and pinned in Phase B."
F6 (S1): "S1 names the eight options and asserts both houseplexes (options 3 and 8) are among them."
F7 (voids Cut note 1: "The Phase A Files line below has three fewer paths than the card's current line, and the card needs that edit through the backlog CLI."): "The Phase A Files line equals the card's current line (fifteen paths) and needs no edit in Phase A; the card's Files line is widened by RC, lookup-flow.ts, report-record.ts and the phases test in Phase B through the backlog CLI."
F8 (section 4, new line): "Commands per commit: server tests by name through the hook's related run on commit; phone tests by npm --prefix mobile run test:ci -- --coverage=false with the one test file, captured to an out file for the red proof; the A1 guard files are run by name before the A1 commit."
F9 (A4; voids none, adds sources): "The A4 branches are sourced: the semi exclusion is RR-0527 and RR-0579 (semi lots play their own animation, increment 7); no lotForm yields detached is a planner default, flagged as such, and Phase B revisits it, with an unknown-form marker if needed, when UPL wires playsStory."
F10 (A2): "buildScene.ts and buildAnimation.ts each open with a SPEC LINK header naming the spec and section they serve (Spec 128 section 2.1 exception 4), as A3 does."
F11 (A0b and section 6): "Re-running A0b's note replaces the existing note found by its dated header line instead of appending a second."
F12 (A1; voids "If tArrive is somehow missing, the line still writes and pre_ms is a number ≥ 0 by construction."): "pre_ms is written as Math.max(0, t0 - tArrive); duration_ms is unchanged."
F13 (section 1 Process and RR-0670 and item 6 lines; voids "Item 6 was about the landing page (RR-0668)." and "This is the form for card-file and Q conflicts: keep both sides."): "RR-0670 (MD:3432) answered a question about lane merge conflicts, so keep the largest first value at Q:5 is a planner default; the RR-0665 and RR-0672 uses are applied by analogy, not rulings for this card; item 6 of RR-0667 is settled for the phone by RR-0669 A (MD:3427), the landing-page reading being the orchestrator's (MD:3424)."
F14 (A0a round line and section 6): "Round id: task-481 takes the next free round at claim time; round-229 is only the one free tonight, and task-487 also plans it."
F15 (Phase B outline wiring list): "Carried item 3, the stale comment at ReportBinding.tsx:423, is not in Phase A because RB is held by task-486; the comment is fixed in Phase B with the RB wiring."
F16 (A1): "The Spec 100 note for pre_ms and started_at lands with Phase B's Spec 100 note, because lane mcreport484 holds Spec 100 and no hook or rule needs it in A1."
F17 (A2, A3, A4 and guards): "A2, A3 and A4 files carry no undocumented non-null assertion, each one has a why comment on its line or the line above, and src/tests/non-null-assertion-comment.logic.test.ts is run by name before A2, A3 and the push."
F18 (A1 guards): "The A1 guard list adds consumer-parcel-lookup.infra.test.ts, customer-report-read.logic.test.ts and parcel-lot-form.logic.test.ts, and the new fields' comments carry no standalone q."
F19 (section 2 rule-list line): "The review attaches the rule-list rows surface-contract-routes and storage to ROUTE, storage to build-card.ts, and surfaces (surface-136 and eng-all) to A5's search-web-binding.ui.test.tsx."
F20 (A1; adds to guards): "The A1 stamp const tArrive is the handler's first statement, above the auth comment, and its comment never contains the word await before the auth call; consumer-parcel-lookup.infra.test.ts is run as an unedited guard."
F21 (A4; voids "the effective form is the remembered answer through answerToOverride (:56); if that gives null, lotForm.detected; if there is no lotForm, detached;"): "playsStory calls lotFormEffective(detected, answerToOverride(remembered)) with the no-lotForm branch explicit and is only the form rule; needsSemiQuestion and the cache skip stay where they are and run first, and PS7 pins an unsure detached lot with no answer as the form rule alone."
F22 (A2): "After A2 the phone constants in buildAnimation.ts are the master for the timing table and the eight sequences, and sampleScene.ts is a port that task-484 holds, so it is left to drift until Phase B, whose web loading mode imports the phone table; no guard test is added in Phase A."
F23 (A2): "TICK_MS stays in useParcelLookup.ts until Phase B reconciles it with the table, the 60 s give-up stays a registered setting, and Phase A does not compare the 38.77 s story with it."
F24 (A5 p7#3): "A5's golden loop lists only the mobile.json files of the folder, and its assert-8 message says to update the count together with the loop."
Outcome of plan review round 1: 46 folded, 4 pile.
plan-compliance-mobile-98#3 MED folded no walk is scheduled
plan-compliance-plan-protocol#6 MED folded the operator does no
plan-error-paths#4 MED folded If the next walk's l
plan-ux#6 MED folded is consistent with a
integration#1 MED folded the owner answers y 
integration#2 MED folded files carry no undoc
reality-check#1 HIGH folded cannot see any wait 
reality-check#2 MED folded held with the stops 
regression#1 MED folded its comment never co
regression#3 MED folded needsSemiQuestion an
regression#4 MED folded the phone constants 

READ FIRST (2026-12-01 night): this is plan v3, the same decisions and build as v2, cut so the plan review fits the tool's size bound (the v2 review input was refused at 134,371 characters against 120,000; the size setting was not raised). Phase A is planned in full and is what this lane builds now. Phase B is an outline: it gets its own plan text and its own plan review round on this card before any Phase B commit, and does not start before task-484 has folded, the operator has answered open questions 1 and 2, and he has had his look at the mock. The full v2 text stays at ~/Buildo-scratch/lanes-20261201/mcapp481/PLAN-481-v2.md. Id MF-109 is claimed for this card; lane name mcapp481. The one Files line the tools read is at the end of the plan and in the Description. Lane practices (RR-0679): only the lane writes this card's file after launch; the orchestrator starts the grounder when the review inputs are committed; commit at a boundary, write NEXT.md early, run the station after each large commit.

#### PLAN-481-v3

Planner revision of PLAN-481-v2. It has the same decisions and the same build, cut to fit the review bound. Phase A is planned in full. Phase B is an outline only.

Board: wf2/board at 738e5145c. Since v2's base (7a7df031c) the board changed only in backlog/tasks/ and docs/reports/reviews/. I re-read every Phase A fact below at 738e5145c.

Lanes as read tonight:
- wf2/mcreport484 2d479ff88 (task-484)
- wf2/mcreport486 a3521ff67 (task-486)
- wf2/mcauth476 4d0614d30 (task-476)
None of them has folded.

Read-only. Nothing was written, run or opened beyond reading.

**Short names**
- ROUTE = src/app/api/parcels/lookup/route.ts
- RC = src/lib/parcels/report-compute.ts
- RR-FILE = src/lib/parcels/report-record.ts
- UPL = mobile/src/hooks/useParcelLookup.ts
- SS = src/components/surfaces/web/sampleScene.ts
- Q = .cursor/MCFRONTEND-QUEUE.md
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- DEMO = ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html (the approved Processing demo, RR-0517)

#### 0. One fact found in the re-check, and its effect on Phase A

The computed lot does not reach ROUTE straight from RC. lookup-flow.ts:133 calls readOrComputeLot in RR-FILE (:141). That function returns LotOutcome {response, source, computeMs, pending} (RR-FILE:84). It times the compute itself (RR-FILE:151). So v2's A1 compute-phases change cannot reach the log without editing RR-FILE.

RR-FILE is on task-484's Files line (wf2/mcreport484, its task file). Its two tests, report-record.infra and report-record.logic, are in task-484's diff. So editing RR-FILE breaks the rule that Phase A touches no held file.

v2 already had a fallback for the RC half: "the RC half of A1 moves to Phase B" (v2 §16). v3 applies that fallback. A1 keeps the route half: pre_ms and started_at. The RC phases, the lookup-flow pass-through, RR-FILE and the phases test move to Phase B. The choice is recorded under Cut notes.

#### 1. Rulings the Phase A build rests on (verbatim)

**The answers to v1's questions**
- **RR-0667, MD:3418:** "ASK 1 approved.  ASK 2 : Approved - ensure we an existing component - if this is what is planned as opposed to creating one as per our policy ASK 3 Approved. DEFAULTS APPROVED TASK 481 1. Why would the animation have a 10 second delay? 2. yes 3. yes 4. yes 5. no 6. I think you are not understanding - the animation is a sample report - it should have numbers - none of the options should have Not yet or Not yet available.  This is critical.  7. i dont understadn 8. approved"
- What Phase A uses:
- item 1: A1 measures the delay and answers it;
- item 4: the falling stops 118, 108, 100, 92, 80, 68, 56, 44;
- item 8: the stray block in prereg-MF-102-1.json stays, and its reason is recorded.
- Item 6 was about the landing page (RR-0668). Item 5 is open question 1.
- **RR-0668, MD:3423:** "Q1. approved Q7. approved . Hold on - are we talking about the sample animation for the landing page or the one that runs on the phone - everytime - because that needs the real numbers... the landing page the numbers just need to match asample report"
- Q1 means: measure and answer here, and the worker goes on its own card. This is the phone animation, with real numbers. The landing page is not this card.
- **RR-0669, MD:3427:** "A - related point yes that's right"
- As put to him (MD:3428): "what an option with no real number shows: A "Not yet evaluated" (RR-0519 item 4, RR-0575 item 3) or B leave the option out; related point: a counter whose number has not arrived does not land and hands off, the cover at the end shows every real number (RR-0519)."

**The animation itself (used by A2 and A3)**
- **RR-0580, MD:2997:** "1. I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down.. 3. What is the ten-second wait?"
- **RR-0609, MD:3128:** "yes 8 options - the master will be the phone version."
- **RR-0579, MD:2992:** "The animation is seperate from the report - all options will play on the animation. ... We are keeping these calculations because these apply to all builds". This covers the by-law card data.
- **RR-0578, MD:2987:** "... that's fine if the report build takes less time - the animation is important to run anyways till its length."
- **RR-0532, MD:2747:** "W3 I'm confused here - the only one that looks good is the one in the animation - you either use real numbers in that one or none at all." and "W4 B". W4 B is the ruled length of about 39 s.
- **RR-0519, MD:2693:** "approved" on the four counter points, and "Just one animation".

**Process**
- **RR-0665, MD:3407:** "let's close it out as quickly as possible. Also have the next tasks ready to move".
- **RR-0666, MD:3414:** "Approved - 9 sessions is absurd to close a task approved 1. Which check gives way. Recommendation (UNVERIFIED): the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else. ..."
- **RR-0670, MD:3432:** "yes resolve.  pushing". This is the form for card-file and Q conflicts: keep both sides.
- **RR-0672, MD:3441:** "1 yes as long as these dont circumvent the interntion of the rules 2. yes - push complete"
- Item 2 as put (MD:3442): each new register row lands in the commit that lands its lock test, with red evidence.

**Cited by id only (Phase B):** RR-0515, RR-0517, RR-0518, RR-0527, RR-0533, RR-0534, RR-0575, RR-0584, RR-0585, RR-0608, RR-0674, RR-0676, and the MD:779 / :783 / :785 gate rulings. Their full text is in v2 §1 in the scratch file.

**Spec rules**
- Spec 128 §2.1 exception 4 "Animation / gesture": docs/specs/02-web-admin/128_surface_standard_policy.md:56.
- Engineering standards :292 (docs/specs/00_engineering_standards.md) covers thresholds that cross "spec ↔ SQL ↔ Zod ↔ migration". An animation timing does not cross that line.
- Spec 137 Rule 3: the status line moves with the work. Spec 137 Rule 10: a ruling enters as a verbatim dated note. Spec 137 also sets the two-commit close.

#### 2. Facts Phase A relies on (re-checked at 738e5145c)

**The route and the log**
- ROUTE:73 is the handler (`withApiEnvelope(async function GET`).
- ROUTE:75-76 is auth and :83 is access. The awaits that use the pool start at :75.
- ROUTE:109-110 is the rate limit. ROUTE:112 sets `const t0 = Date.now()`.
- ROUTE:143-164 is the "consumer parcel lookup" log. compute_ms is at :160. uid is already logged at :144.
- The phrase `parcels/(?:lookup` is in SEC_WORDS at scripts/analysis/rule-lists.mjs:193, so security fires on ROUTE in review.
- parcel-lookup-gate.infra.test.ts spies on logInfo (:81-83) and reads the lookup log (:323, :347). :349 checks that the raw q is absent.
- Nothing logs the time before the handler runs.
- POOL_MAX is 20 (src/lib/db/client.ts:32).

**The compute chain (why the RC half moves to B)**
- RC:82 is computeLot. RC:85 is the gate. RC:84-102 are the awaits. RC:105 calls materializeRows synchronously; the split pass runs inside it.
- RC:111 returns {response, parcel_pk, stamp, rows, inputs}.
- lookup-flow.ts:133 calls readOrComputeLot (RR-FILE:141). RR-FILE times the compute at :151 and returns LotOutcome (:84).
- RR-FILE is held by task-484 (§0).

**Phone code**
- UPL:138: `TICK_MS = 250`. It is the precedent for animation timing as a phone constant.
- mobile/src/lib/lotForm.ts:
- :15-16 SEMI_ANSWERS = yes | no | not_sure;
- :56 answerToOverride: yes → semi_half, no → detached, not_sure → null.
- lotForm.detected is semi_half or detached (src/app/api/parcels/lookup/types.ts:145).

**What A2 and A3 port**
- DEMO:303 TIMING: options {start 7000, each 3450}, readyAfterFold 1250, readyMove 420, hold 2500.
- DEMO:306 T_FOLD = start + N × each.
- From these: T_FOLD 34,600, T_READY 35,850 and T_OPEN = STORY_MS 38,770.
- DEMO:334 THETA_ALL [118, 108, 100, 114, 86, 64, 40]. It goes backwards; the ruled stops replace it.
- DEMO:700-718 is the camera, with the per-option frame at :713-718.
- DEMO:977 is calm(). The mock uses it.
- DEMO:318-322 is the by-law card: ROLL (14 entries, :320-321) and SETTLED (4 entries, :322).
- SS:61 is the landing's TIMING (each 2400 at :71). It stays the landing's own.
- SS:98 is ISO_TH. SS:324-365 are the eight build sequences, with option 2 and option 8 redrawn to the demo.

**Gates and ids**
- Q:5 reads "Next free id: **MF-105**".
- ~/Buildo-scratch/ids/MF-109/owner reads "task-481 (McApp loading animation), claimed by the orchestrator 2026-12-01 ...". MF-110 is task-487's.
- Unfolded lanes hold MF-105 (task-476), MF-106 and MF-107 (task-484), and MF-108 (task-486). At the lane tips, Q:5 reads MF-108 on task-484, MF-109 on task-486 and MF-109 on task-476.
- The queue check (scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:288-310) fails id-unclaimed for any new heading at or above the FIRST "Next free id" value.
- The cite check (scripts/analysis/mcbylaws/cite-arms.mjs:148-172) needs three things:
- the MF prereg at the PARENT commit;
- every rule in it RULED, or its lock landing;
- every FE id the message names present in rules[]. An OWED id is refused.
- Spec 135 rows on the board:
- RULED: FE-05 (:27), FE-18 (:40), FE-31 (:53), FE-35 (:57), FE-36 (:58), FE-41 (:63), FE-54 (:76), FE-61 (:83).
- OWED: FE-45 (:67), FE-47 (:69), FE-56 (:78), FE-57 (:79).
- The loop task-file rule (scripts/analysis/mcbylaws-loop/loop-task-file.mjs:2-6) lets a prereg commit hold the one task file named by its `Task:` trailer. This is RR-0666.
- loop-oracle.mjs:132-139: preregOnly is exempt from record_missing.
- **Round ids:** round-228 is now claimed by task-82 (~/Buildo-scratch/ids/round-228/owner). round-229 is unclaimed tonight.
- Rule-list rows exist on the board for every Phase A path (scripts/analysis/rule-lists.json):
- src/app/api/** and src/lib/** (:105);
- mobile/** (:156);
- .cursor/*QUEUE* and backlog/** (:162);
- docs/reports/panels/** and prereg-MF-*.json (:206);
- src/tests/** (:236);
- docs/reports/reviews/** (:241).
- There is no docs/reports/red-evidence/** row on the board; it exists only on task-486 (f5dab2670). Phase A needs none.
- The panel record form is task-486's commit f5dab2670 (docs/reports/panels/MF-108.json: plan ruled, output owed).

**The carried items**
- p5#1: prereg-MF-102-1.json:39-45 stays (RR-0667 "8. approved").
- p7#3: src/tests/semi-question-design.logic.test.ts:89 checks five named goldens. The folder src/tests/fixtures/surfaces/mobile_parcel_semi_question holds 8 files.
- p7#6: nodesOf is defined four times in src/tests/surfaces/search-web-binding.ui.test.tsx (:233, :277, :294, :333).
- p7#7: two describes named "(g)", at :276 and :293.
- p3#5 (MD:3411): the title at mobile/__tests__/semiAnswersStore.test.ts:72 reads as per-key filtering, but the case pins all-or-nothing.

**Overlap check.** None of these appears on the Files line or in the diff of task-484, task-486, task-476, task-82, task-483 or task-487:
- ROUTE;
- parcel-lookup-gate.infra.test.ts;
- buildScene.ts and buildAnimation.ts;
- build-card.ts;
- lotForm.ts and lotForm.test.ts;
- semi-question-design.logic.test.ts;
- search-web-binding.ui.test.tsx;
- semiAnswersStore.test.ts;
- the new test files.

Q is the one shared path.

#### 3. Every element Phase A touches: illustrative or real

"Illustrative" means drawn as the demo draws it, with no figure about this lot.

| Element | Kind | Source (Phase A file) |
|---|---|---|
| Timing table | animation timing | DEMO:303 with each 3,450 (RR-0609), held once in buildAnimation.ts |
| City, lift, plinth, trees | illustrative | the demo's seeded city on the typical 7.6 × 37 m lot, never this lot's shape (buildScene.ts) |
| Eight sequences and turntable | illustrative | SS:324-365 as data rows; stops 118, 108, 100, 92, 80, 68, 56, 44 (RR-0667 "4. yes") |
| Counter digits while rolling | illustrative motion, never at rest | rollerAt (RR-0580) |
| Counter target | real, for motion only | the server's text, read only to know where to roll (open question 2); the resting frame draws the server text verbatim (Phase B) |
| Counter with no target | none | rises and never rests; does not land (RR-0669, RR-0519) |
| By-law card ids and titles | real rules, not lot results | build-card.ts, 14 + 4 pairs (DEMO:318-322, RR-0579), each pinned to docs/reference/bylaw-provisions.json |
| Cover mark | drawing | the bpr-mark drawing as data in buildAnimation.ts |

Phase A adds no page text, no checked-view text and no phone content key.

#### 4. Phase A: the change, commit by commit

**Rules for every commit**
- Each commit moves the MF-109 status line in Q and the task file (Spec 137 Rule 3).
- The message carries `Task: task-481`, plus `McFrontend-Task: MF-109` on every commit after A0a. Operator-Ruling trailers give the RR id, the date, the MD path:line and the verbatim words.
- A message names an FE id only if that id is RULED and in prereg rules[]. The OWED rows are described in words: "the client-is-glass rule", "tunables are data", "locks are proven red", "the accessibility floor".
- This card adds no register row. If plan review asks for one, it lands with its lock test and a red-evidence file, and the message describes it in words (RR-0672). That commit then waits for task-486's fold (§2).
- **Red first.**
- Server and web tests are proven red by a refused commit attempt with only the test file and the task file staged.
- Phone tests are shown red in the task-480 form (~/Buildo-scratch/lanes-20261201/mcapp480/red-c2-phone.out).
- The push station runs after A2 and after A5. Its pass files are kept for the close.

**A0a: the prereg, alone with the task file (RR-0666)**
- Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json and the task file. Nothing else.
- Message: no FE id. Trailer `Task: task-481` (read by loop-task-file.mjs).
- Prereg content:
- round-229 (claim it in ~/Buildo-scratch/ids at commit time; re-check first);
- rules[]: FE-05, FE-18, FE-31, FE-35, FE-36, FE-41, FE-54, FE-61, all RULED;
- rulings: the §1 list here, plus v2 §1's Phase B ids;
- expected_tests: the Phase A tests in §5 here, plus v2 §6's Phase B tests;
- expected_other_moves: this card's moves only. Those are the four loading props goldens, the string pins and the census and registry lines, plus "no by-law, lot-size or engine move";
- totals: copied from the newest prereg on the base, named in $comment.
- No block is copied from another prereg's expected_other_moves (the p5#1 lesson).
- Gates met: the loop task-file rule; the trailer hook; no FE id, so the cite check has nothing to judge.
- **Failure path:** if a check refuses A0a because no MF-109 row exists yet (UNVERIFIED), A0b goes first. A0b is records only.

**A0b: the row, the id line, the panel**
- **Q row MF-109**, "McApp walk-fix card 2: the loading animation for detached lots", at RUNNING. FE rows owned: none.
- **Q:5:** change the first value to **MF-111**. At the end of the same line, append this dated note:
- "Dated note 2026-12-02 (M-246, prior text kept; MF-109 · McFrontend queue · lane mcapp481, task-481; RR-0578 …, RR-0665 …): the line read "Next free id: **MF-105**" before this note. MF-105 is held by lane mcauth476 (task-476), MF-106 and MF-107 by lane mcreport484 (task-484), MF-108 by lane mcreport486 (task-486), none yet landed; MF-109 is taken by this row (~/Buildo-scratch/ids/MF-109); MF-110 is claimed for task-487 (~/Buildo-scratch/ids/MF-110); next free id **MF-111**; whichever of these rows lands last keeps the larger value."
- MF-109 is below MF-111, so id-unclaimed passes.
- **The OQ-8 outcome:** a dated note on Q row MF-102, prior text kept, saying:
- the block at prereg-MF-102-1.json:39-45 stays;
- a prereg is one commit (M-321);
- an edit would be an oracle-path change that needs a loop record (loop-oracle.mjs:132-139);
- nothing reads expected_other_moves;
- this is RR-0667 "8. approved".
The same note goes on the task file.
- docs/reports/panels/MF-109.json, in the f5dab2670 form.
- The launch context docs/reports/reviews/task-481/context-r1.md.
- The task notes gain p3#5 as carried.
- Gates met:
- the queue id check;
- the cite check (the prereg is at the parent; the message names RULED ids only, or none);
- a rule-list row for every path.

**A1: L1, measure only, the route half**
- ROUTE: `const tArrive = Date.now()` becomes the handler's first statement (inside ROUTE:73, before :75).
- The log at :143 gains:
- `pre_ms` = t0 − tArrive. This is the time spent on auth, access and the rate limit, which all wait on the pool;
- `started_at` = new Date(tArrive).toISOString().
- Times only. No q, address or email is added. There is no new catch; any catch would use logError.
- Not edited in Phase A: RC, lookup-flow.ts, RR-FILE (§0). Also not edited: contract_parcels_lookup.descriptor.json; its route cites are already stale, and the fix regenerates census/contracts.json, which task-484 holds.
- **What it measures:**
- whether the wait sits before the handler starts work (pre_ms);
- when it started, which the lane lines up with the other lot's compute log line (compute_ms with its time). This is the case where the next search arrived while the server still computed the lot the person had just left.
- The numbers come from the walk server's log on the next walk, so no GO is needed.
- The answer goes in the task notes in plain words, for RR-0667 item 1.
- **Expected answer, to be confirmed:** "The wait is not the animation. It is the search for the next address waiting on the server, because the server was still working out the report for the lot you had just left; one server does one heavy piece at a time."
- **What it leaves:**
- which compute phase the wait sits in (the RC phases, Phase B);
- the worker, on its own card (RR-0668 Q1);
- the split speed-up (task-82).

**A2: the phone engine (pure), its data and the ruled stops**
- mobile/src/lib/buildScene.ts ports the demo's maths as pure functions of t, with no DOM and no React:
- cityLayer (cached), camAt, thetaAt, piecesAt, modelSVG, thumbSVG;
- the marks (T_FOLD, T_READY, STORY_MS), computed from the table;
- rollerAt(t, turn, target | null).
- mobile/src/constants/buildAnimation.ts holds:
- the timing table: DEMO:303 with each 3,450, held once;
- the materials;
- the eight sequences as data rows (from SS:324-365);
- the bpr-mark drawing;
- the stops 118, 108, 100, 92, 80, 68, 56, 44;
- the option-6 frame, measured at its stop angle, with one eased scale.
- rollerAt behaviour:
- with no target, it rises slowly and never rests;
- with a target, it lands exactly at the turn's last piece, and rolls down if it has passed the target.
- No timing literal is typed outside buildAnimation.ts.
- The table lives on the phone because of four sources:
- RR-0609 "the master will be the phone version";
- Spec 128 §2.1 exception 4;
- the precedent UPL:138;
- the engineering standards :292 scope, which an animation timing is outside.
It is not in _contracts.json because task-476 holds and edits that file.
- The push station runs after this commit.

**A3: the by-law card's server data**
- src/lib/parcels/build-card.ts: the 14 roll pairs and 4 settle pairs (id, title) from DEMO:318-322, as data (RR-0579). It carries a SPEC LINK to Spec 126 §11a.7 and FE-35. It has no consumer until Phase B.

**A4: who plays the story**
- mobile/src/lib/lotForm.ts gains `playsStory(lotForm, remembered)`:
- the effective form is the remembered answer through answerToOverride (:56); if that gives null, lotForm.detected; if there is no lotForm, detached;
- it plays unless the effective form is semi_half.
- It is pure. UPL wires it in Phase B.

**A5: the carried test items (test-only)**
- p7#3: loop over readdirSync of the semi golden folder, and assert 8 files.
- p7#6: one nodesOf at file scope.
- p7#7: rename the second "(g)" to "(g2)" and add it to the header list (:15).
- p3#5: retitle semiAnswersStore.test.ts:72 to say all-or-nothing.
- The push station runs after this commit. That ends Phase A.

**Between the phases: the playing mock (no commit; fe.48)**
- The lane builds it in scratch from the A2 data rows. It shows:
- the eight sequences, the falling stops and option 6;
- the roller;
- the cover with real values or "Not yet evaluated";
- the branded ready line;
- the 38.77 s run;
- early, late and reduced-motion variants.
- It is one look, not a GO.

#### 5. Phase A tests (red = fails on the parent; guard = green before and after)

**A1: src/tests/parcel-lookup-gate.infra.test.ts**
- L1-a (red): the lookup log carries pre_ms, a whole number ≥ 0.
- L1-b (red): it carries started_at as an ISO time.
- L1-c (guard): it still carries no q, address or email.
- Unedited guards: customer-report-compute.logic.test.ts and parcel-tool-meter.logic.test.ts.

**A2: new mobile/__tests__/buildScene.logic.test.ts**
- S1 (red): eight options, in the ruled order.
- S2 (red): the marks are 34,600, 35,850 and 38,770, computed from the table.
- S3 (red): θ never rises between 7,000 ms and T_FOLD, sampled every 16 ms. Proven both ways: a planted copy of DEMO:334 fails.
- S4 (red): in each option's turn, the camera scale moves one way only, so option 6 zooms out. A planted demo frame (DEMO:713-718) fails.
- S5 (red): rollerAt with no target never repeats within a turn and never rests.
- S6 (red): with a target, it ends exactly on the target.
- S7 (red): when it has passed the target, it rolls back down.
- S8 (guard): the same t gives the same paths.
- S9 (guard): buildScene.ts types no number from the timing table.
- S10 (red): the stops equal the ruled list.

**A3: new src/tests/build-card.logic.test.ts**
- K1 (red): every pair exists, with that title, in docs/reference/bylaw-provisions.json. A planted wrong id fails.
- K2 (red): 14 roll and 4 settle, in DEMO order.
- K3 (guard): a pair holds only id and title, never a lot value.

**A4: mobile/__tests__/lotForm.test.ts**
- PS1 (red): a detached lot plays.
- PS2 (red): semi_half does not play.
- PS3 (red): a remembered "no" on a semi-detected lot plays.
- PS4 (red): a remembered "yes" on a detached-detected lot does not play.
- PS5 (red): no lotForm plays.
- PS6 (guard): the result matches the answerToOverride form.

**A5**
- p7#3 (red): a planted ninth golden with a Continue node fails; it is then removed.
- p7#6, p7#7, p3#5 (guard): no behaviour change.

#### 6. Lock-out, failure paths, security

**Lock-out**
- Phase A shares no path with a running lane except Q. In Q it touches this card's row, the MF-102 note and the first value of line 5.
- If a lane's Files line widens to a Phase A path before launch, that commit waits for the lane's fold.
- If a lane folds during Phase A, the lane merges the board first. Q:5 is resolved in the RR-0670 form:
- keep the largest first value;
- keep every dated note, in landing order;
- keep every row, in id order.
The orchestrator resolves this at the fold.

**Gate failures**
- If the cite check or the panel check refuses A0a, A0b goes first (§4).
- If id-unclaimed fires, re-read Q:5 at the tip and re-run A0b's note.
- If round-229 has been taken, claim the next free round.

**Failure paths in the code**
- A1 adds no branch. The log line is written as before. If tArrive is somehow missing, the line still writes and pre_ms is a number ≥ 0 by construction.
- A2 to A4 are pure, with no I/O.
- If a red test is not red on the parent, that commit stops and goes back to review.

**Security and privacy**
- No new route, query or user data.
- The log gains two times only.
- Review applies the security items because of ROUTE's path.

**DB impact:** none.

#### 7. What the operator must do for Phase A

Nothing. No GO, no database, no walk. The L1 numbers come from the next walk's server log.

#### 8. Phase B (outline only)

**What it builds**
- BuildAnimation.tsx, the one new component. W8 A, RR-0532 MD:2747, as put at :2748. It is built from existing kinds only (S126 §0b item 4). It is registered in SurfaceRenderer, bindings.json and the binding descriptor, and is wrapped in the existing ErrorBoundary.
- The wiring:
- CORE's checked tree gains options, bylaws and ready.name / ready.rest;
- RB checkedProps and reportScreenState;
- UPL storyMs;
- HOST and [parcelId].tsx;
- the three content keys and the regenerated slices;
- the four loading props goldens;
- the string pins.
- The web loading mode in SS, with the timing imported from buildAnimation.ts.
- p2#5.
- The RC compute phases through lookup-flow.ts and RR-FILE, with tests P1-P5 and L1-d (moved here, §0).
- The spec dated notes: 135, 90, 126, 100, 99.
- The contract descriptor cites and census/contracts.json.
- The row goes to BUILT, then the close.

**Files:** v2's Phase B Files line, plus RC, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-record.ts and src/tests/report-compute-phases.logic.test.ts.

**Dependencies**
- task-484's fold. task-484 holds CORE, SS, RR-FILE, reportChecked.behaviour and census/contracts.json.
- Order against task-486 (RB, goldens) and against task-476 (spec notes).
- The operator's answers to the three questions below.
- His one look at the mock.

**Its own round.** Phase B gets its own plan text and its own plan review round on this card before any Phase B commit. The card's Files line is widened at that time through the backlog CLI. The starting draft is v2's full Phase B text, which stays in ~/Buildo-scratch/lanes-20261201/mcapp481/PLAN-481-v2.md (§4, §5 B1-B5, §6 B1-B3, §10-§12).

#### 9. UNVERIFIED (Phase A only)

- That a check accepts A0a before the MF-109 row exists. The fallback is in A0a.
- How phone red is shown on a phone-only commit. The task-480 form is assumed; task-483 owns the gap.
- The cause of L1 beyond the inference in A1. A1 measures it.
- That round-229 is still free when A0a is committed.

#### Cut notes

1. **A fact forced one choice.** The RC phases cannot reach the log without RR-FILE, which task-484 holds (§0). v3 applies v2's own fallback: "the RC half of A1 moves to Phase B". So RC, lookup-flow.ts, report-compute-phases.logic.test.ts, P1-P5 and L1-d leave Phase A. The Phase A Files line below has three fewer paths than the card's current line, and the card needs that edit through the backlog CLI.
 - The other way is to keep RC in A and add RR-FILE. That would make Phase A share a held file, and it is not taken.
2. The round moved from round-228 to round-229. task-82 took round-228; v2 said to re-check at claim time.
3. Two DEMO cites are corrected at the tip: calm() is at :977 (v2 said :980-986), and the by-law card is at :318-322.
4. For the prereg's Phase B tests and rulings, v2's §6 and §1 are used as written in the scratch file, so no decision changes.
5. The Files line leaves out the task file and the context file (a review path). It keeps the panel record, which is a gate file the commit adds and is already on the card's line.

Files: .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json, docs/reports/panels/MF-109.json, src/app/api/parcels/lookup/route.ts, src/tests/parcel-lookup-gate.infra.test.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, mobile/__tests__/semiAnswersStore.test.ts

**Open questions for the operator** (none blocks Phase A)
1. Should the animation show the report's own option names, read from the report? Your RR-0667 item 5 was "no", but that item bundled the names with "Not yet evaluated", which RR-0669 A has since settled. Recommendation: yes, so there is one source for the names (fe.41, RR-0674).
2. May the counter read this lot's real number from the report text only to know where to roll, so it can "rool back down" (RR-0580)? It always rests on the report's own text. Recommendation: yes.
3. Do you want one look at the playing mock before the phone wiring starts (L6, RR-0515)? Recommendation: yes, as a look, not a GO.

Plan review round 1: 46 folded, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/reviews/task-481/GROUNDER-PLAN.md; triage docs/reports/reviews/task-481/TRIAGE-PLAN.md
plan-compliance-mobile-98#3 MED folded no walk is scheduled
plan-compliance-plan-protocol#6 MED folded the operator does no
plan-error-paths#4 MED folded If the next walk's l
plan-ux#6 MED folded is consistent with a
integration#1 MED folded the owner answers y
integration#2 MED folded files carry no undoc
reality-check#1 HIGH folded cannot see any wait
reality-check#2 MED folded held with the stops
regression#1 MED folded its comment never co
regression#3 MED folded needsSemiQuestion an
regression#4 MED folded the phone constants

## Implementation Notes
2026-11-30 RR-0578 (operator, verbatim): "TASK 481 - Yes draw teh animation. That's correct, the report has only three options but we are creating the animation as previously stated for all the options. The report details are determined in 1D increment. Yes, all options will show on the report but will say not yet evalauted. that's fine if the report build takes less time - the animation is important to run anyways till its length." Reading (orchestrator): the animation is drawn (PLAN-v1 Q1, the SVG approach) for all eight options; cover rows for options the report does not hold read Not yet evaluated (Q2); it runs full length even when the report is ready early; the report's contents are increment 1D. Open: Q3, Q4, Q5, Q6 and the playing mock before the build (RR-0515). Plan: ~/Buildo-scratch/lanes-20261130/mcapp-481/PLAN-v1.md.

2026-11-30 RR-0579 (operator): the by-law card inside the animation keeps its regulation ids and titles as the approved demo draws them (what-we-checked-demo.html:318-321, real Zoning By-law 569-2013 ids from docs/reference/bylaw-provisions.json); they apply to all builds. PLAN-v1 Q3 is ruled: keep the numbers. All options play on the animation whatever the report holds; semi lots play their own animation (increment 7).

2026-11-30 RR-0580 (operator, verbatim): "I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down". PLAN-v1 Q4 ruled: the counter rolls upward slowly like a pinball score roller until the lot's real number arrives, and rolls back down to it if it has passed it. The plan proposes, and the mock shows, what it does when an option's turn ends before the number arrives.

RR-0584/RR-0585 (2026-11-30): this card covers phone and web: the loading animation is also built for the web loading page.

2026-12-01 carried from task-480's output review (rounds 1 and 2; separate grounders Granite-Check-Q1 and Quartz-Check-R2). (1) out-code-review-p5#1 (MED, confirmed in both rounds): scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json lines 40 to 45 carry a lot-size expected_other_moves block copied from prereg-MF-104-1.json; the card moves no lot-size or by-law path. Not edited on task-480: a prereg is one commit (M-321, docs/specs/01-pipeline/69a_mcbylaw_register.md:465); changing an existing prereg is an oracle-path change that needs a McBylaws loop record (scripts/analysis/mcbylaws-loop/loop-oracle.mjs:132-139) and the loop gate refused the edit (record_missing); nothing reads expected_other_moves, so no wrong pass or fail follows. This card decides how it is corrected lawfully (a loop record at the loop owner's seat, or an operator ruling that the block stays with this note). The withheld one-line edit is ~/Buildo-scratch/lanes-20261201/mcapp480/p5-1-prereg-withheld.patch. (2) Piled test items: out-code-review-p7#3 (src/tests/semi-question-design.logic.test.ts:89 loops five of the eight semi goldens; loop over the folder), out-code-review-p2#5 (quote style, reportChecked.behaviour.test.tsx:390), out-code-review-p7#6 (four copies of nodesOf in search-web-binding.ui.test.tsx), out-code-review-p7#7 (a second describe labelled g in the same file). (3) Stale comment at mobile/src/components/surfaces/ReportBinding.tsx:423 (the dates line no longer waits on delay_ms).

2026-12-02 taken on the board at lane launch (lane mcapp481, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp481, branch wf2/mcapp481), RR-0240

2026-12-02 A0a (lane mcapp481): prereg-MF-109-1.json committed alone with this task file (RR-0666, loop-task-file.mjs). Round 230 claimed by mkdir in ~/Buildo-scratch/ids/round-230 (owner file names task-481); round-229 was claimed by task-487 (lane mcreport487) minutes before (N6, F14). rules[] holds the eight RULED rows FE-05, FE-18, FE-31, FE-35, FE-36, FE-41, FE-54, FE-61; the owed register rows are named in words only. increment "1-2". Totals copied from prereg-MF-102-1.json, the newest prereg on the branch.

2026-12-02 A0b (lane mcapp481): the MF-109 row (RUNNING, FE rows owned: none), the Next free id line moved to MF-111 with a dated note (MF-105 to MF-108 held by unlanded lanes, MF-110 claimed for task-487), and the panel record docs/reports/panels/MF-109.json (plan ruled, output owed). OQ-8 outcome, RR-0667 item 8 (MORNING-DECISIONS.md:3418, operator, verbatim: "8. approved"): the lot-size block at scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json:39-45 stays as committed. A prereg is one commit (M-321, docs/specs/01-pipeline/69a_mcbylaw_register.md:465); an edit would be an oracle-path change that needs a McBylaws loop record (scripts/analysis/mcbylaws-loop/loop-oracle.mjs:132-139); nothing reads expected_other_moves. The same dated note is on Q row MF-102. Carried item p3#5 (MD:3411): the title at mobile/__tests__/semiAnswersStore.test.ts:72 reads as per-key filtering while the case pins all-or-nothing; retitled in A5.

2026-12-02 A1 (lane mcapp481), the answer to RR-0667 item 1 ("Why would the animation have a 10 second delay?"), marked as an INFERENCE: Most likely the next search waited behind the previous lot's report, which the one server was still working out. This is an inference: it is consistent with the 2026-11-26 log lines and with the new log fields, and it is not proven, because the server's stamps cannot see a wait before the handler runs. Worker card owed, to be opened by the orchestrator at close. (Source of the log lines: ~/Buildo-scratch/lanes-20261126/PHONE-WALK-SORT-20261126.txt:76-86. A1 adds the handler stamp tArrive and the log fields pre_ms, the time inside the handler before t0, and started_at; it does not measure a wait before the handler runs. If the next walk's log has no overlapping other-lot compute line, the cause is noted as not shown.)

2026-12-02 A2 (lane mcapp481): mobile/src/constants/buildAnimation.ts (the timing table DEMO:303 with each 3,450; piece motions; the roller; the eight option keys; the falling stops 118 to 44; camera, city and material rows; the eight sequences from sampleScene.ts specsAll; the bpr-mark) and mobile/src/lib/buildScene.ts (pure: marks, optionAt, piecesAt, landAt, thetaAt, optFrame, fitScale, camAt, rollerAt, cityLayer cached, modelSVG, thumbSVG). Each option's camera frame is measured once at its stop angle. Measured at the phone view (358 by 440, K 1): the turntable fit bounds options 1 to 4 at scale 6.98; option 5 zooms out to 5.93 and option 6 holds it; option 7 eases to 5.91 and option 8 to 5.97; every turn moves one way (S4), and the demo frame measured at the current angle does not (S4 lock). Test buildScene.logic.test.ts S1 to S10: red with the two files absent (evidence A2-red.out), green 13 of 13 (A2-green.out). The station runs on this commit.

2026-12-02 station PASS on A2 da70dddc5 (~/Buildo-scratch/push-station/pass/da70dddc59b715cb0c5b86b0d1678907763f1a58.pass). A3 (lane mcapp481): src/lib/parcels/build-card.ts, the by-law card's 14 roll and 4 settle pairs (DEMO:318-322, RR-0579), each pinned to docs/reference/bylaw-provisions.json (article and article_title) by src/tests/build-card.logic.test.ts K1 to K3; no consumer before Phase B.

2026-12-02 A4 (lane mcapp481): playsStory(lotForm, remembered) in mobile/src/lib/lotForm.ts, the form rule only (F21): lotFormEffective(detected, answerToOverride(remembered)) !== semi_half; no lotForm plays (planner default, flagged, F9; revisited in Phase B). needsSemiQuestion and the cache skip are unchanged and run first. Tests PS1 to PS7 in mobile/__tests__/lotForm.test.ts: red 7 failed of 23 (evidence A4-red.out), green 23 of 23 (A4-green.out).

2026-12-02 A5 (lane mcapp481), the carried test items, test-only: p7#3 the no-Continue case loops over every mobile.json golden of the semi folder and pins 8; p7#6 one nodesOf at file scope in search-web-binding.ui.test.tsx; p7#7 the second (g) describe is (g2), named in the header list; p3#5 semiAnswersStore.test.ts retitled all or nothing. Red for p7#3: a planted ninth golden with a Continue node (zz_planted.mobile.json, never committed) fails the case (evidence A5-red.out); removed before the green commit.

## References
- docs/reports/reviews/task-481/GROUNDER-PLAN.md
- docs/reports/reviews/task-481/TRIAGE-PLAN.md
- docs/reports/reviews/task-481/seat-integration-1.md
- docs/reports/reviews/task-481/seat-reality-check-1.md
- docs/reports/reviews/task-481/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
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
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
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
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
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
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted — "Any other sceanrios I should try - Good progress! While we make these changes let's start 1C" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2673)
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept — "perhaps 2. y 3 y 4 y - can Agreed let's see it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2685)
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)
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
m-2 Increment 1·C Launch-shared parts [1-2]

### Description

Launch-shared (1-2): report page, search, public route parts

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Launch-shared work (search fixes, billing, account, tracked lots, landing, lawyer check, McTest harness) has its own home (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "LAUNCH-SHARED home: work that serves the finished product but no single scenario"
- What the customer sees: the report page parts every scenario shares (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3579) "Report page parts shared by every scenario (header, lot facts, lot-size box, ads, footer)"
- The launch list is MCFRONTEND-QUEUE.md line 498 (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "McFrontend launch list MCFRONTEND-QUEUE.md:498"
- Tracked lots (MF-51) and alert delivery (MF-59) are on the launch list (origin:.cursor/MCFRONTEND-QUEUE.md:498) "MF-51 and MF-59 live"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: LS.9: McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua (~/Buildo-scratch/plan-gen/out/finalplan.json:104) "McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua"
- Measurable check: LS.12: Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1 (~/Buildo-scratch/plan-gen/out/finalplan.json:144) "Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1"
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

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
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 136 McFrontend handbook: origin:docs/specs/02-web-admin/136_mcfrontend_handbook.md (front-end handbook)
- MCFRONTEND-QUEUE.md (launch list at line 498): origin:.cursor/MCFRONTEND-QUEUE.md (front-end rows and launch list)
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
- gap-register REGISTER.md and SITTING.md: ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md (gap questions Q1-Q12)
- SEARCH-AVAILABILITY.md (search design availability): ~/Buildo-scratch/lanes-20261117/avail-search/SEARCH-AVAILABILITY.md (search surfaces and what they need)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Page-level rulings after the brief (theme, brand, summary, units switch, one lot-size box, one disclaimer) are in CHANGES.md (~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md:1) "Report element rulings after the layout brief"
- Theme: Daylight B (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model"
- Status word for a number with no stored row: Not yet estimated (amends the earlier label) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- One short disclaimer everywhere (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1073) "2 one disclaimer everywhere: yes"
- Open question 34 (ONE-SITTING.md): Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:64) "Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only"
- Open question 35 (ONE-SITTING.md): Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:65) "Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0170 2026-11-18: W5 (choose your parcel) on the web: deferred; the web live switch stays off (ONE-35 b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0180 2026-11-18: Web recent-search chips (E.6) stay deferred. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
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
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)

### Documents
- Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1-2
- McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted (names RR-0515) — "Any other sceanrios I should try - Good progress! While we make these changes let's start 1C" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2673)
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button (names RR-0517) — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept (names RR-0518) — "perhaps 2. y 3 y 4 y - can Agreed let's see it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2685)
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot (names RR-0519) — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away (names RR-0527) — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown (names RR-0532) — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon (names RR-0534) — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records (names RR-0666) — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)

## Prior reviews and lane reports
### task-481 (this task)
- docs/reports/reviews/task-481/FINDINGS-PLAN.md
- docs/reports/reviews/task-481/FOLD-CHECK.md
- docs/reports/reviews/task-481/GROUNDER-PLAN.md
- docs/reports/reviews/task-481/TRIAGE-PLAN.md
- docs/reports/reviews/task-481/seat-integration-1.md
- docs/reports/reviews/task-481/seat-reality-check-1.md
- docs/reports/reviews/task-481/seat-regression-1.md
- docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md (lane report naming task-481)
- docs/reports/lanes/2026-12-01/mcapp480/REPORT.md (lane report naming task-481)
### task-480 (dependency)
- docs/reports/reviews/task-480/FINDINGS-PLAN.md
- docs/reports/reviews/task-480/FOLD-CHECK.md
- docs/reports/reviews/task-480/GROUNDER-PLAN.md
- docs/reports/reviews/task-480/PLAN-ADDITION-web-v2.md
- docs/reports/reviews/task-480/TRIAGE-PLAN.md
- docs/reports/reviews/task-480/seat-integration-2.md
- docs/reports/reviews/task-480/seat-reality-check-2.md
- docs/reports/reviews/task-480/seat-regression-2.md
- docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md (lane report naming task-480)
- docs/reports/lanes/2026-12-01/mcapp480/REPORT.md (lane report naming task-480)

## Dependencies
- task-480 McApp walk-fix card 1: the search page and semi page fixes from the 26 Nov phone walk (fourteen items, with the server change for the semi check lines) · status: BUILT
  final summary: Review round 1: 4 fixed, 1 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcapp480/grounder-r1/GROUNDER.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcapp480/grounder-r1/TRIAGE.md

Landed on wf2/mcapp480: the fourteen walk-fix items (commits 8fb0fd4b6 to d8d8eb04c), the station fix 85d5370c8 and the round 1 fix 2ef9b87af; station PASS on 2ef9b87af. Deferred to task-481: out-code-review-p5#1 and the piled test items.

Review round 2: 0 fixed, 1 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-01/mcapp480/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcapp480/TRIAGE.md
