---
id: TASK-481
title: >-
  McApp walk-fix card 2: the loading animation for detached lots, the approved
  Processing demo with eight options and real numbers or none, and the cause of
  the ten-second wait
status: BUILT
assignee:
  - '@lane-mcapp481'
created_date: '2026-11-30T14:22:00Z'
updated_date: '2026-12-03T21:19:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-2
dependencies:
  - TASK-480
references:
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
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-12-02/mcapp481/REPORT.md
  - docs/reports/lanes/2026-12-02/mcapp481/GROUNDER.md
  - docs/reports/lanes/2026-12-02/mcapp481/TRIAGE.md
type: build
ordinal: 175210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4 I only see the checks, :19) and his rulings at MORNING-DECISIONS.md:2681, :2685, :2689, :2693, :2747, :2756; put on the board by RR-0575 (2026-11-30). Seen again on 2026-11-30 on 41 Derwyn (only the check lines play). Content source: draft Card B-1, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:65-82, all nine Done-when items: 1 one new animation component plays the approved demo (city, the lot lifts, each option builds on the turntable); 2 eight options in his order, both houseplexes; 3 one wheel under it carrying only this lot's real check lines, finished lines dim, no illustrated numbers; 4 the counter under each option reads Finding the max build and lands only on this lot's real number; 5 about 39 seconds, runs full length, View report appears only when the checks are done and the report is loaded; 6 it stops on the cover, the approved report's own top, with the options at a glance; RR-0575 item 3: the cover shows the six-unit houseplex and the report carries it as not yet evaluated; 7 the ready line carries the report name in brand style; 8 the turn never reverses and option six zooms out like the others; 9 plays for a lot not stored or opened before. Added by RR-0575: find and fix the cause of the ten-second spinner before the checks begin (walk finding L1, 17 Derwyn; his question Why is that is still owed an answer). Not here: semi lots (draft B-2 joins increment 7, when the semi report top exists; ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:84-98, :102); corner, through and ravine versions; the heart. Starts from: ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html whole, the cover from ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. Follows walk-fix card 1 (both change the loading screen files). No plan yet.
Files: .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json, docs/reports/panels/MF-109.json, src/app/api/parcels/lookup/route.ts, src/tests/parcel-lookup-gate.infra.test.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, mobile/__tests__/semiAnswersStore.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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

# PLAN-481-v3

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

## 0. One fact found in the re-check, and its effect on Phase A

The computed lot does not reach ROUTE straight from RC. lookup-flow.ts:133 calls readOrComputeLot in RR-FILE (:141). That function returns LotOutcome {response, source, computeMs, pending} (RR-FILE:84). It times the compute itself (RR-FILE:151). So v2's A1 compute-phases change cannot reach the log without editing RR-FILE.

RR-FILE is on task-484's Files line (wf2/mcreport484, its task file). Its two tests, report-record.infra and report-record.logic, are in task-484's diff. So editing RR-FILE breaks the rule that Phase A touches no held file.

v2 already had a fallback for the RC half: "the RC half of A1 moves to Phase B" (v2 §16). v3 applies that fallback. A1 keeps the route half: pre_ms and started_at. The RC phases, the lookup-flow pass-through, RR-FILE and the phases test move to Phase B. The choice is recorded under Cut notes.

## 1. Rulings the Phase A build rests on (verbatim)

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

## 2. Facts Phase A relies on (re-checked at 738e5145c)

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

## 3. Every element Phase A touches: illustrative or real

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

## 4. Phase A: the change, commit by commit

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

## 5. Phase A tests (red = fails on the parent; guard = green before and after)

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

## 6. Lock-out, failure paths, security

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

## 7. What the operator must do for Phase A

Nothing. No GO, no database, no walk. The L1 numbers come from the next walk's server log.

## 8. Phase B (outline only)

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

## 9. UNVERIFIED (Phase A only)

- That a check accepts A0a before the MF-109 row exists. The fallback is in A0a.
- How phone red is shown on a phone-only commit. The task-480 form is assumed; task-483 owns the gap.
- The cause of L1 beyond the inference in A1. A1 measures it.
- That round-229 is still free when A0a is committed.

## Cut notes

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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

Round 1 fix (2026-12-02, session 2): grounder Sorrel-Rule-B5 FIX-LIST, out-code-review-p1#2 LOW, test-only. S9 in mobile/__tests__/buildScene.logic.test.ts now also collects the non-integer timing-table values (4.6, 0.45, 0.5, 0.55) and keeps integers of 100 or more; the five geometry decimals already in buildScene.ts (0.5 x4, 0.55 x1, the same lines as sampleScene.ts:113/119/127/278/385) are pinned by count; a planted 4.6 and 0.45 in a copy of the source string are caught. Red/green: lane evidence fix1-red.out (1 failed), fix1-green.out (13 passed). No non-test file changed.

2026-12-02 review round 1 ruled by the separate grounder Sorrel-Rule-B5 (docs/reports/lanes/2026-12-02/mcapp481/GROUNDER.md): 5 findings, 2 CONFIRMED (both LOW), 3 REJECTED (the HIGH out-code-review-p1#1 among them: option 8's front pieces drop in, the faithful port of the web scene and the approved demo). Outcomes (docs/reports/lanes/2026-12-02/mcapp481/TRIAGE.md): out-code-review-p1#2 fixed test-only in 86f85ed52 (S9 also guards the table decimals; red lane evidence fix1-red.out, 1 failed of 13; green fix1-green.out, 13 passed; node scripts/hooks/check-lane-close.mjs --outcomes docs/reports/lanes/2026-12-02/mcapp481: checked 2 ids, clean); out-code-review-p2#2 wontfix (the unused helper vol stays). No round 2: the only fix after the reviewed commit 13705e64e is the test file (scripts/hooks/check-lane-close.mjs:497-507, 940); STATION.pass of the fix or a later commit is owed in the lane folder. Phase B is owed (its own plan text and plan review round on this card); the card stays RUNNING.

2026-12-02 L2 (grounder lane item): every lane commit d5ca35dbc..86f85ed52 ends Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>, the name the lane session's own instructions give; no hook reads that name (grounder: .husky and scripts/hooks).

2026-12-02 L3 (grounder lane item, correction): RR-0527 is dated 2026-11-26 (MORNING-DECISIONS.md:2725).

2026-12-02 L5 (grounder lane item): F17 and F18 say run by name; no route ran one web test by name, so the guard test files ran inside the two station suites that passed (da70dddc5 and 13705e64e), the only route available.

2026-12-02 L4 (for the operator's look at the mock): the measured camera scales per option at the phone view (358 by 440, K 1): option 1 6.98, option 2 6.98, option 3 6.98, option 4 6.98, option 5 5.93 (zooms out), option 6 5.93 (holds), option 7 5.91, option 8 5.97 (a one-way rise of 0.06 inside option 8's own turn; S4 holds). They are data rows, changed with S4 and S10 after his look if he wants.

2026-12-02, RR-0691 (operator, verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."): Phase B (the loading animation on the phone: plan section 8, the between-the-phases mock block and open questions 1 to 3) moves to a new card the orchestrator creates after the fold; the compute worker (requests in parallel, RR-0686) is its own card (RR-0668)

2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 1 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mcapp481/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mcapp481/TRIAGE.md

Closed BUILT on Phase A (2026-12-02, session 3). Landed: d5ca35dbc A0a prereg-MF-109-1.json; dc8478f6f A0b MF-109 row and panels/MF-109.json; 0593b4bb2 A1 lookup route tArrive, pre_ms, started_at (the ten-second wait answered as an inference); da70dddc5 A2 buildAnimation.ts and buildScene.ts (S1 to S10); 8f4062943 A3 build-card.ts (K1 to K3); 79f00d943 A4 playsStory (PS1 to PS7); 13705e64e A5 carried test items; 86f85ed52 round 1 fix (test-only). No round 2: STATION.pass (station PASS on 55505cc67) is in the lane folder. Moved to new cards (RR-0691): Phase B, the loading animation on the phone (plan section 8, the between-the-phases mock block, open questions 1 to 3), to a card the orchestrator creates after the fold; the compute worker (requests in parallel, RR-0686) to its own card (RR-0668). DoD 6, 8, 9 and 10 are not ticked: Phase A does not prove them.

Review round 2: 1 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mcapp481/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mcapp481/TRIAGE.md
(The line above is the form the close check asks for: it numbers the round by the round lines already on the page at HEAD (scripts/hooks/check-lane-close.mjs:318). No second review ran: the counts are round 1 repeated, and round 2 was skipped under the test-only rule with STATION.pass.)
<!-- SECTION:FINAL_SUMMARY:END -->
