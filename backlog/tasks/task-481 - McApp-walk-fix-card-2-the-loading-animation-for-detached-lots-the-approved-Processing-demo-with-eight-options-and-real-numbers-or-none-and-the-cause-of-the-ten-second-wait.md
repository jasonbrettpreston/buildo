---
id: TASK-481
title: >-
  McApp walk-fix card 2: the loading animation for detached lots, the approved
  Processing demo with eight options and real numbers or none, and the cause of
  the ten-second wait
status: LATER
assignee: []
created_date: '2026-11-30T14:22:00Z'
updated_date: '2026-12-01T23:52:00Z'
labels:
  - McApp
milestone: m-2
dependencies:
  - TASK-480
type: build
ordinal: 175210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4 I only see the checks, :19) and his rulings at MORNING-DECISIONS.md:2681, :2685, :2689, :2693, :2747, :2756; put on the board by RR-0575 (2026-11-30). Seen again on 2026-11-30 on 41 Derwyn (only the check lines play). Content source: draft Card B-1, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:65-82, all nine Done-when items: 1 one new animation component plays the approved demo (city, the lot lifts, each option builds on the turntable); 2 eight options in his order, both houseplexes; 3 one wheel under it carrying only this lot's real check lines, finished lines dim, no illustrated numbers; 4 the counter under each option reads Finding the max build and lands only on this lot's real number; 5 about 39 seconds, runs full length, View report appears only when the checks are done and the report is loaded; 6 it stops on the cover, the approved report's own top, with the options at a glance; RR-0575 item 3: the cover shows the six-unit houseplex and the report carries it as not yet evaluated; 7 the ready line carries the report name in brand style; 8 the turn never reverses and option six zooms out like the others; 9 plays for a lot not stored or opened before. Added by RR-0575: find and fix the cause of the ten-second spinner before the checks begin (walk finding L1, 17 Derwyn; his question Why is that is still owed an answer). Not here: semi lots (draft B-2 joins increment 7, when the semi report top exists; ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:84-98, :102); corner, through and ravine versions; the heart. Starts from: ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html whole, the cover from ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. Follows walk-fix card 1 (both change the loading screen files). No plan yet.
Files: .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json, docs/reports/panels/MF-109.json, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-compute.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/report-compute-phases.logic.test.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, mobile/__tests__/semiAnswersStore.test.ts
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
READ FIRST: what overrides the plan body (2026-12-01 evening)
- This is plan v2, split in two phases (operator RR-0677: optimise 1C and 1D so several lanes run). Phase A touches no file a running lane holds except this card's own queue row; Phase B waits for task-484's fold and starts with a board merge done by the orchestrator.
- Rulings folded: RR-0667, RR-0668, RR-0669 (real numbers on the animation; "Not yet evaluated" where there is none). Id MF-109 is claimed for this card (~/Buildo-scratch/ids/MF-109). Lane name: mcapp481.
- Three questions are open for the operator (end of the plan). None blocks Phase A. Phase B's wiring does not start before he has answered questions 1 and 2 and had his look at the mock (question 3); the plan's "built on its recommendation meanwhile" applies to Phase A only.
- The Files line below is the one line the tools read (Phase A). The card's own file and review records are not on it.
Files: .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json, docs/reports/panels/MF-109.json, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-compute.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/report-compute-phases.logic.test.ts, mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/__tests__/buildScene.logic.test.ts, src/lib/parcels/build-card.ts, src/tests/build-card.logic.test.ts, mobile/src/lib/lotForm.ts, mobile/__tests__/lotForm.test.ts, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, mobile/__tests__/semiAnswersStore.test.ts
- Lane practices (RR-0679): only the lane writes this card's file after launch; the orchestrator starts the grounder when the review inputs are committed; commit at a boundary, write NEXT.md early, run the station after each large commit.

# PLAN-481-v2

Planner revision. Read-only. Planned against the board at 7a7df031c, which is also origin/wf1/mb-rulings (task-480 is merged; task-488 is folded). The three running lanes were read at their tips: wf2/mcreport484 bc0f6a0b3 (task-484), wf2/mcreport486 1b9a52436 (task-486), wf2/mcauth476 4d0614d30 (task-476). Worktree /Users/brettpreston_macmini/Buildo-wt-board. Nothing was written. No test, hook, generator, database or env file was run or opened. One command that had Python in it was refused by the hook before it ran.

**Short names**
- M = mobile
- RB = mobile/src/components/surfaces/ReportBinding.tsx
- HOST = mobile/src/components/surfaces/ReportPageHost.tsx
- UPL = mobile/src/hooks/useParcelLookup.ts
- ROUTE = src/app/api/parcels/lookup/route.ts
- RC = src/lib/parcels/report-compute.ts
- CORE = src/lib/surfaces/report/core.ts
- SS = src/components/surfaces/web/sampleScene.ts
- DEMO = ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html (the approved Processing demo, RR-0517 MD:2681)
- COVER = ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md
- S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md
- Q = .cursor/MCFRONTEND-QUEUE.md
- QA = ~/Buildo-scratch/lanes-20261201/QUEUE-ANALYSIS-1C-1D.md
- @484 = read at bc0f6a0b3 (git show bc0f6a0b3:<path>)

**Domain mode:** Cross-Domain. Phone screens, the one web scene engine, one API route's log line, and the server's checked view.

## 0. What changed since v1, and what the card did not expect

**Since v1**
1. **OQ-1 to OQ-8 are answered** (RR-0667, RR-0668, RR-0669, quoted in §1). They are folded in below as fact. The one answer that is still unclear is RR-0667 item 5 "no" on the option names (open question 1).
2. **task-480 is merged.** Every fact below was re-read at 7a7df031c. Most RB, UPL and HB lines did not move; ROUTE, RC and SS lines are corrected in §2.
3. **task-484 built the report shell** (@484). It changes where the eight names and numbers come from (§3 and §11):
 - the page now has eight option sections and eight summary items;
 - each item has a fixed position label (option.oN.label, "Option 1" … "Option 8") and a title (option.oN.title) as page texts. Option 3 reads "Houseplex". Option 8 reads "Houseplex (6 Units)" (RR-0674);
 - Options 5 to 8, and every cost, show the pending text "Not yet available";
 - it adds a favourite heart, a footer date and an address made of several parts;
 - it also edits SS (the sceneCoverOf address join, @484 SS:57) and src/tests/customer-report-compute.logic.test.ts (Option 4 joins).
4. **The build is split.** Phase A touches no file that task-484, task-486 or task-476 holds, apart from this card's own row and the first-value line of Q (§11). Phase A can be launched on its own tomorrow morning. Phase B waits for task-484's fold.
5. **Three v1 items move because of the split:**
 - **The timing table leaves _contracts.json.** task-476 already changed docs/specs/_contracts.json, mobile/src/constants/contracts.ts and contracts.infra.test.ts on its branch (9453fa6da). It appended at the same end of CONTRACTS where v1 would append, so a second block from this card would conflict there at the fold. The table now lives once, in the new phone file mobile/src/constants/buildAnimation.ts, and the web imports it in Phase B. Why that is allowed:
   - RR-0609 "the master will be the phone version";
   - the web already imports pure phone modules (src/components/surfaces/web/SearchBinding.tsx:36-39);
   - engineering standards :292 covers thresholds that cross "spec ↔ SQL ↔ Zod ↔ migration", which an animation timing does not. No literal is copied into a second file, so the rule's intention is kept;
   - Spec 128 §2.1 exception 4 makes this animation timing, with UPL:138 as the precedent.
 - **The web half (v1 commit 7) moves to Phase B**, because task-484 holds and edits SS.
 - **The compute-phases test moves to a new file.** It no longer edits customer-report-compute.logic.test.ts, which both task-484 and task-486 hold.
6. **v1 commit 9 (the L1 fix) is dropped.** RR-0668 "Q1. approved" means: measure and answer here, and the worker goes on its own card (QA §5 G5).

**Premises that still hold from v1**
1. **One web scene engine exists**, and this card is its named second user (SS:5-6; RR-0608 MD:3123, RR-0609 MD:3128). SS holds eight build sequences (SS:327-360). Options 2 and 8 were redrawn to the demo's drawings; option 3 is the four-unit houseplex drawing. No new drawing is needed.
2. **The web has no loading page.** The web report route still returns not found until MB-44. The web half is built into the engine only (RR-0667 "2. yes").
3. **The length is ruled at about 39 s** (W4 B). T_OPEN = 7,000 + 8 × 3,450 + 1,250 + 420 + 2,500 = 38,770 ms.
4. **The demo's turn stops go backwards** (DEMO:334 THETA_ALL; SS:98 ISO_TH 116, 108, 100, 92, 80, 70, 96, 100). The stops are now ruled (RR-0667 "4. yes"): 118, 108, 100, 92, 80, 68, 56, 44, always falling.

## 1. RULES QUOTED (operator words verbatim; MD line numbers; "Reading" lines in MD are not used as rulings)

**The answers to v1's open questions**
- RR-0667, MD:3418: "ASK 1 approved.  ASK 2 : Approved - ensure we an existing component - if this is what is planned as opposed to creating one as per our policy ASK 3 Approved. DEFAULTS APPROVED TASK 481 1. Why would the animation have a 10 second delay? 2. yes 3. yes 4. yes 5. no 6. I think you are not understanding - the animation is a sample report - it should have numbers - none of the options should have Not yet or Not yet available.  This is critical.  7. i dont understadn 8. approved"
- Put to him (MD:3419): task-487's asks 1 to 3, and task-481's questions 1 to 8 of PLAN-481-v1.
- What this card takes from it: OQ-2 (web engine now, mount with MB-44), OQ-3 (View report at the end of the still hold, about 38.8 s), OQ-4 (the falling stops) and OQ-8 (the stray prereg block stays, with its reason recorded) are approved.
- The ASK words are task-487's. "ensure we an existing component … as per our policy" is S126 §0b item 4, which this card follows anyway (§5 B1).
- RR-0668, MD:3423: "Q1. approved Q7. approved . Hold on - are we talking about the sample animation for the landing page or the one that runs on the phone - everytime - because that needs the real numbers... the landing page the numbers just need to match asample report"
- Q1: measure and answer here; the worker is its own card. Q7: the still cover under Reduce Motion.
- **This is the PHONE animation, it uses REAL numbers**, and RR-0667 item 6 was about the landing page. This card does not change the landing.
- RR-0669, MD:3427: "A - related point yes that's right"
- As put (MD:3428): on the phone loading animation, "what an option with no real number shows: A "Not yet evaluated" (RR-0519 item 4, RR-0575 item 3) or B leave the option out; related point: a counter whose number has not arrived does not land and hands off, the cover at the end shows every real number (RR-0519)".
- So: an option with no real number shows "Not yet evaluated". A counter whose number has not arrived does not land and hands off. The cover shows every real number.
- **The landing page's sample animation is NOT this card.** It keeps its own sample numbers (RR-0601 MD:3094; RR-0668).

**The card and its scope** (unchanged from v1, lines re-checked)
- RR-0575, MD:2971: "1. yes 2. yes 3. yes - the cover shold show it but the report will have not yet evaluate. 4. yes". Item 3 as put (:2970): the six-unit houseplex on the animation's cover, shown as "Not yet evaluated".
- RR-0515, MD:2673: "Any other sceanrios I should try ... While we make these changes let's start 1C". Walk finding L6: "mock the loading screen again".

**The design to build from**
- RR-0517, MD:2681: "that's not the approved animation- did you just make that up - look at previosu artifacts - also the checks aren't on the cyclinder - if you look at the previous artifact - the previous one dimmed as they completed. Also this view report button only appears after the check are completed."
- RR-0518, MD:2685 "2. y 3 y 4 y"; MD:2687 "option1 Detached house (pitched roof) Option 2 Detached (flat Roof Option 3 Houseplex 4 units Option 4 House with secondary suite Option 5 - Garden Suite Option 6 Laneway Suite Opton 7 REnovation Option 8 houseplex"; MD:2689 "2 Houseplexes - 4 Units and 6 Units".
- RR-0519, MD:2693: "approved" on the four counter points, and "Just one animation".
- RR-0527, MD:2726: "1 a" (one animation per kind of lot).
- RR-0532, MD:2747: "W3 I'm confused here - the only one that looks good is the one in the animation - you either use real numbers in that one or none at all." "W4 B". "W8 A (isnt it almost already built". W8 as put (:2748): "the animation as one new component A yes / B a video". **This is the named ruling for the one new component (BuildAnimation).**
- RR-0533, MD:2752; RR-0534, MD:2756 (the cover is the approved report top; "let's use this icon MaxBuild Lot inelligence artifact").
- 2026-11-18, MD:779: "Even if the load completes quicker the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes". MD:783: "the buttononly appears when the load is done". Confirmed at MD:785: "yes that is correct".

**This card's earlier rulings**
- RR-0578, MD:2987: "TASK 481 - Yes draw teh animation. ... Yes, all options will show on the report but will say not yet evalauted. that's fine if the report build takes less time - the animation is important to run anyways till its length."
- RR-0579, MD:2992: "The animation is seperate from the report - all options will play on the animation. The only caveat is the animation for semi's which will play a seperate animation. ... We are keeping these calculations because these apply to all builds".
- RR-0580, MD:2997: "I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down.. 3. What is the ten-second wait?"
- RR-0584, MD:3014: "yes all the changes to the Phoen apply to the web". RR-0585, MD:3020: "approved".
- RR-0608, MD:3123; RR-0609, MD:3128: "yes 8 options - the master will be the phone version."
- RR-0674, MD:3451: "Option 8 name: Houseplex (6 Units)". RR-0676, MD:3461: "1 belongs to the decision above" (the digits lock gains the kind ruled_name for option.o8.title).

**Process rulings that bind the commit plan**
- RR-0665, MD:3407: "let's close it out as quickly as possible. Also have the next tasks ready to move".
- RR-0666, MD:3414: "Approved - 9 sessions is absurd to close a task approved 1. Which check gives way. Recommendation (UNVERIFIED): the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else. ..." Built by task-488 (e583bffd4; scripts/analysis/mcbylaws-loop/loop-task-file.mjs).
- RR-0670, MD:3432: "yes resolve.  pushing". This is the form for resolving card-file merge conflicts: keep both sides.
- RR-0672, MD:3441: "1 yes as long as these dont circumvent the interntion of the rules 2. yes - push complete". Item 2 as put (:3442): "each new register row lands in the commit that lands its lock test with red evidence; fallback, if the gate's dry run refuses that, describe the rows in words without ids".

**Handbook and spec rules** (HB lines re-checked at 7a7df031c; unchanged)
- fe.05 :46; fe.18 :85; fe.31 :124; fe.35 :136; fe.36 :139; fe.41 :154; fe.45 :166; fe.47 :172; fe.48 :175; fe.54 :193; fe.56 :199; fe.57 :202; fe.61 :214.
- **Status in Spec 135:**
- RULED: FE-05 (:27), FE-18 (:40), FE-31 (:53), FE-35 (:57), FE-36 (:58), FE-41 (:63), FE-54 (:76), FE-61 (:83).
- OWED: FE-45 (:67), FE-47 (:69), FE-56 (:78), FE-57 (:79). Commit messages and the prereg never name the OWED ones by id (§5).
- S126 §0b item 4 (:75): "Existing components only. Every build reuses the existing components, bindings and patterns; nothing new is built where an existing one serves ... a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built."
- Spec 128 §2.1 exception 4 "Animation / gesture"; Spec 99:25 (the five client-side things, animation among them) and :101 ("Layer 5 ... NEVER drives routing, gating, or business logic"); Spec 90:39 (reanimated named; this card departs, dated note in B1).
- Engineering standards :292 (see §0 item 5).
- Spec 137 Rule 3 (the status line moves with the work), the two-commit close, Rule 10 (a ruling enters as a verbatim dated note).
- M-321 (69a:465) and the loop check: a prereg commit holds the prereg, plus at most the card's own task file named by its Task: trailer (RR-0666; loop-task-file.mjs).
- The McFrontend cite check (scripts/analysis/mcbylaws/cite-arms.mjs:148-172):
- every frontend commit needs its MF prereg at the PARENT commit (findFrontendPrereg(parentRev));
- every prereg rule must be RULED, or have its lock land with red evidence under docs/reports/red-evidence/;
- every FE id a message names must be in the prereg's rules (cite-not-in-rules), and an OWED id is refused unless its lock lands.
- The Q id check (scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:288-310): a new heading at or above the FIRST "Next free id: **MF-N**" value fails id-unclaimed.

## 2. FACTS FOUND (board 7a7df031c unless marked @484)

**The loading screen today**
- F1. checkedProps (RB:437) draws:
- the label and the check lines;
- one end area: ready (RB:451 draws `{derived: 'checked.ready.text'}`, then View report and the dates), holding or error;
- for a miss, the centred no-report screen.
- There is no animation. @484 does not change checkedProps.
- F2. The stale comment is at RB:422-423 ("the dates line from its delay_ms"). It is fixed in B2.

**The clock and the gate**
- F3. UPL:138 TICK_MS 250. UPL:139 reportClock. UPL:177 useReportScreen. UPL:189 the kept pick mark. UPL:203 linesDone. UPL:205 running. UPL:207-211 the tick and AppState refresh. UPL:213 the 60 s give-up. UPL:221 ready. UPL:222 the Reduce Motion announcement. UPL:239 all lines at once.
- reportScreenState (RB:528) holds the same linesDone rule (RB:530). The two must change in one commit (B2).
- F4. report_check_min_ms is bounded 1,000 to 30,000 (src/lib/parcels/report-check-pace.ts:16).

**Libraries**
- F5. Reanimated is swapped for a JS shim (mobile/metro.config.js:13-16).
- F6. react-native-svg 15.16.0 (mobile/package.json:62). Svg, SvgLine and SvgPolygon are in COMPONENTS (SurfaceRenderer.tsx:21, :29). The REPORT extras pin is ['Svg','SvgPolygon','SvgLine'] (surface-conformance.logic.test.ts:863).
- F6b. **ErrorBoundary exists**: mobile/src/components/ErrorBoundary.tsx (closes a v1 UNVERIFIED item).
- F6c. LayoutAnimation is used nowhere in mobile/. v2 does not use it: lines appear by presence, the existing checkedProps pattern, and the Android flag risk goes away.

**What the demo draws**
- F7 to F10 unchanged from v1:
- the time-driven city, lift, turntable, camera, pieces, by-law card, label and counter, fold, cover, facts and ready line;
- calm() at DEMO:980-986;
- the made-up counts at DEMO:312 are not shown;
- the by-law roll is 14 entries and the settle is 4 (DEMO:318-321);
- the ready line's brand form is READY_HTML at DEMO:316, the name with ™;
- the demo's own cover size reads "Not yet evaluated" (DEMO:317 REPORT_OPT).

**The cover and the eight options (@484)**
- F11. The page summary has eight items (o1 to o8). Each item has item.label (ref label), item.title (ref title), item.max (content summary.max "Max build:"), item.value (ref size.value, with ne → summary.not_evaluated) and item.unit (@484 report-page.json:236-420).
- Options 5 to 8 have no stored rows, so their value part is pending "available" → "Not yet available".
- A lot that was not evaluated reads "Not yet estimated" (report-presentation.json:368).
- RB tells a pending part by isPending (RB:60).
- F11b. The page texts (@484 page-text.json:96-111) are option.o1.label "Option 1" … option.o8.label "Option 8", and the titles "Detached House (Pitched Roof)", "Detached House (Flat Roof)", "Houseplex", "House with a Secondary Suite", "Garden Suite + Detached house", "Laneway Suite", "Renovation (Expand Envelope)", "Houseplex (6 Units)".
- F11c. **Timing of the real numbers:** they arrive about 21 s after the pick on a new lot. A stored lot opens at once (UPL:180-185).
- F12. The ready text is one server string, "The Building Possibilities Report for {address} is ready." (report-presentation.json:141). It is pinned verbatim by report-checked.logic.test.ts:204-210 (RULED.ready) and CORE:208. The report name is page.title (:284).
- F12b. The checked tree is built in CORE (:29 CheckedTree, :187 ready). @484 edits CORE (:604-609). CORE is on task-484's Files line.

**Lot form**
- F13. lotForm.detected ∈ semi_half | detached (src/app/api/parcels/lookup/types.ts:145). The remembered answers are yes | no | not_sure (mobile/src/lib/lotForm.ts:16). answerToOverride is at lotForm.ts:56.

**The ten-second wait (L1)**
- F14. The search handler took 13 to 29 ms for 17 Derwyn, and was logged 25 ms after another lot's 23 s compute ended (PHONE-WALK-SORT-20261126.txt:79-83).
- RC:82 computeLot. RC:84-102 are awaits. RC:105 materializeRows runs synchronously; the split pass runs inside it.
- The pool is POOL_MAX 20 (src/lib/db/client.ts:32).
- ROUTE:73 is the handler. ROUTE:76 auth, :83 access, :109-110 the rate limit, :112 t0, :143-164 the "consumer parcel lookup" log with compute_ms at :160.
- Time before the handler runs is not logged.
- F14b. task-82 (backlog/tasks/task-82 …) speeds up the split pass in scripts/lib/compute/maxbld/split.js ("97 percent of the one-lot time"). It runs in another lane tomorrow and shares no file with this card.

**Rule lists, ids, gates**
- F15. Every Phase A path is matched by a scripts/analysis/rule-lists.json row on the board: mobile/**, src/tests/**, src/lib/**, src/app/api/**, docs/reports/panels/**, prereg-MF-*.json, .cursor/*QUEUE*, backlog/**.
- The docs/reports/red-evidence/** row exists only on task-486's branch (f5dab2670), not on the board, so Phase A must not need a red-evidence file. It does not: Phase A adds no register row.
- ROUTE's path makes the security items apply to the review (rule-lists.mjs:193 parcels/lookup).
- F16. **Ids.**
- Q:5 on the board reads "Next free id: **MF-105**".
- ~/Buildo-scratch/ids holds MF-105 to MF-110. MF-109 says "task-481 (McApp loading animation), claimed by the orchestrator 2026-12-01"; MF-110 is task-487.
- Lanes not yet folded hold MF-105 (task-476), MF-106 and MF-107 (task-484), and MF-108 (task-486). Each changed the first value of Q:5 and appended a dated note to that line: @484 Q:5 reads MF-108; task-486's reads MF-109.
- Rounds: round-224 to round-227 are taken by task-486. The next round id is **round-228** (re-check the ledger at claim time).
- F17. **The carried items, at the board tip:**
- p5#1: prereg-MF-102-1.json:39-45 (stays; RR-0667 "8. approved").
- p7#3: src/tests/semi-question-design.logic.test.ts:89 loops five of eight goldens.
- p2#5: mobile/__tests__/reportChecked.behaviour.test.tsx:390 `OWN["checks.label"]`. task-484 holds and edits this file.
- p7#6: nodesOf four times in src/tests/surfaces/search-web-binding.ui.test.tsx (:233, :277, :294, :333).
- p7#7: two describes "(g)" at :276 and :293.
- **New since v1:** out-code-review-p3#5 (NIT, piled to task-481 by Marble-Check-T3, MD:3411): the title of mobile/__tests__/semiAnswersStore.test.ts:72 reads as per-key filtering while the case pins all-or-nothing. Retitle only. It is not yet on the card.
- F18. **The digits lock** (@484 src/tests/admin-report-preview-live.logic.test.ts:203-255, B2):
- it scans every key of the presentation registry's `page` block;
- it lists the three old entries, the eight option.oN.label as kind position, and option.o8.title as kind ruled_name;
- it does NOT scan the phone content files or the `checked` block. The `checked` block is scanned by report-checked.logic.test.ts C2 (:212-224: no digit in a label, except inside {value}, {types} or {address}).

## 3. EVERY ELEMENT: ILLUSTRATIVE OR REAL

"Illustrative" means drawn as the demo draws it, with no figure about this lot. "Real" means a stored field passed through as the server formatted it. "Page text" means a key of task-484's page block, used by reference.

| Element | Kind | Source |
|---|---|---|
| City, lift, plinth, neighbours, trees | illustrative | ported seeded city (DEMO, SS); the typical 7.6 × 37 m lot, never this lot's shape |
| Eight build sequences and turntable | illustrative | SS's eight sequences; ruled stops 118, 108, 100, 92, 80, 68, 56, 44 (RR-0667 "4. yes") |
| Option label and name during the turns | page text | option.oN.label and option.oN.title. The server copies them into the checked view (B2), because the page has not arrived yet. Once the page is in, the summary item.label and item.title refs are used (fe.41). Open question 1 confirms the names. |
| Counter digits while rolling | illustrative motion, never at rest | the roller (RR-0580) |
| Counter resting value | real | the summary item.value text for that option, verbatim, plus item.unit; only when the page is in and the part is not pending |
| Counter at turn end, page in, part pending | content | "Not yet evaluated" (RR-0669 A) |
| Counter at turn end, page not in | none | it does not land; it hands off (RR-0669, RR-0519 item 3) |
| Counter words | content | "Finding the max build…" (RR-0519 item 1) |
| By-law card ids and titles | real rules (not lot results) | server data src/lib/parcels/build-card.ts (14 roll + 4 settle, DEMO:318-321, RR-0579), each pinned to docs/reference/bylaw-provisions.json by a test, and sent in the checked view (B2). They are not phone content, so the loading-state rule "content templates with no digits" (fe.35) holds. |
| Check wheel | real | the server's whatWeChecked lines; finished lines dim (RR-0517) |
| Dates line | real | checked.dates.text, in the ready block (built) |
| Cover mark and wordmark | drawing and page text | the bpr-mark drawing as Svg kinds (data in buildAnimation.ts); the wordmark is page.title by ref |
| Cover rows 1–8 | real or content | label and title by ref (above); the value is item.value when real, else "Not yet evaluated"; "Finding the max build…" while the page is not in. The cover reuses the summary section's node shapes and report-* classes (RB summary case): existing View and Text only. |
| Cover thumbnails | illustrative | engine thumbnails, no figures |
| Ready line | real | the ruled server sentence, unchanged. The server also sends it in two parts, ready.name (page.title's words) and ready.rest, so the name can be drawn in brand style (B2; the RULED lock is kept: name + " " + rest must equal the ruled text) |
| View report | content | checked.open.text (built) |
| Heart, footer date | not on the animation | task-484's report only; card "Not here: … the heart" |
| Demo chrome (clock, Replay, Skip, calm box) and sample sheet / auto-open | not built | RR-0176, RR-0518 item 2 |

**Texts this card adds, and the digits lock (gate lesson 6)**
- **Page block** (report-presentation.json `page`, scanned by B2): **none added.** The names and labels are task-484's existing page texts by reference. The digit-holding ones are already covered: option.oN.label is kind position (@484 admin-report-preview-live :216-223) and option.o8.title is kind ruled_name (:224). **No B2 entry and no new ruling are needed.**
- **Checked block** (scanned by C2): no new text. ready.name and ready.rest are server values cut from the existing ruled template and page.title; the option names and by-law pairs are server values. C2's rule "no digit outside {value}" applies to templates, and no template is added.
- **Phone content** (mobile_parcel_detail.content.json): three keys, "Finding the max build…", "Not yet evaluated" and the stage's screen-reader label. None holds a digit, and a new test (B2) pins that.

## 4. TIMING AND THE STATES

**Timing source.** One table, the demo's TIMING (DEMO:303) with options.each 3,450 (the phone master, RR-0609), lives once in mobile/src/constants/buildAnimation.ts (Phase A).
- The phone engine reads it. The web loading mode imports it in Phase B (the SearchBinding.tsx:36-39 pattern).
- SS's landing value each: 2,400 (SS:71) stays the landing's own.
- Marks are pure functions of the table with N = 8: T_FOLD 34,600; T_READY 35,850; STORY_MS = T_OPEN 38,770.
- View report appears at STORY_MS (RR-0667 "3. yes").

**Two clocks (Spec 99:101)**
- The frame clock is requestAnimationFrame inside BuildAnimation, at t = Date.now() − pick mark. It never gates.
- The gate clock is the hook's 250 ms timestamps, unchanged.
- For a story lot: storyDone = elapsed ≥ STORY_MS, and ready = page in && linesDone && storyDone.

**Who plays the story**
- The story plays only when:
- there is a checked view; and
- the effective form is not semi_half. The effective form is the remembered or route answer through answerToOverride, else lotForm.detected; no lotForm counts as detached.
- Everything else keeps today's screen:
- semi lots get the lines only (B-2 is increment 7);
- a stored or cached lot opens at once;
- with no checked view, the page or the spinner shows.

**States** (each is a test in B2, red on the parent because the story gate is absent)

| Case | What shows |
|---|---|
| Page early (before T_FOLD) | The story runs full length (MD:779, RR-0578). A counter whose turn has not ended rolls to the real value and lands as the roof lands; if it has passed the value it rolls back down (RR-0580). Rows are real or "Not yet evaluated". The ready line is at T_READY; View report at STORY_MS. |
| Page during the cover | The rows fill in place. The ready line is at max(T_READY, arrival). View report at STORY_MS. |
| Page late (after STORY_MS) | The story stops on the cover. The rows read "Finding the max build…". The built holding block shows. When the page arrives, the rows fill and the ready line and View report appear together (MD:783). |
| Turn ends before its number | The counter does not land; its digits keep rolling while the label slides out (RR-0669, RR-0519 item 3). |
| Page in, option pending (for example o5 to o8) | At its turn end the counter shows "Not yet evaluated" (RR-0669 A). |
| Error or the 60 s give-up | The frame loop stops and the stage is removed. Lines stay as far as they got. The error area and Try again show. |
| Try again | The still cover with the holding area, then ready. |
| Miss mid-story | The stage unmounts; the centred no-report screen shows. |
| Screen left mid-story | Unmount cancels the frame. A return resumes at now − mark. |
| App in background | Frames pause; on return t jumps to now − mark. |
| Offline | No checked view, so no story; the built error path runs (fe.54). |
| Reduced motion | No frame loop. One still cover (DEMO calm()), all lines, rows real or fixed, the summary announced. The story gate is skipped (RR-0668 "Q7. approved"); the line gate stays. |
| Screen reader | Treated as Reduce Motion for the stage. The stage is role image with one content label; the wheel stays readable text. |

## 5. THE CHANGE, IN BUILD ORDER

**Rules for every commit**
- Every commit moves the MF-109 status line in Q and the task file (Spec 137 Rule 3).
- Messages carry `Task: task-481` and `McFrontend-Task: MF-109`, plus Operator-Ruling trailers with RR ids and MD lines.
- A message names an FE id only if it is RULED and in prereg-MF-109-1.json rules[]: FE-05, FE-18, FE-31, FE-35, FE-36, FE-41, FE-54, FE-61. The OWED rows are described in words, never by id: "the client-is-glass rule", "tunables are data", "locks are proven red", "the accessibility floor".
- **This card adds no register row.** If plan review asks for one, it lands in one commit with its lock test and a new file under docs/reports/red-evidence/MF-109/, and the message describes it in words without its id (RR-0672). That commit then waits for task-486's fold, because the red-evidence rule-list row is only on that branch (F15).
- Red first. Web and server tests are proven red by a refused commit attempt (only the test and task files staged), as the lane brief says. Phone tests get no run from the commit hook on a phone-only commit, so:
- red is shown the way task-480 did it (~/Buildo-scratch/lanes-20261201/mcapp480/red-c2-phone.out form);
- **the push station runs after each large commit**: after A2, after A5 (the end of Phase A), after B1, after B2 and after B3. Its pass file is kept for the close.

### PHASE A: launchable alone tomorrow morning (no task-484, task-486 or task-476 file)

**A0a (v1 0, first half): the prereg, alone with the task file (RR-0666)**
- Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-109-1.json and the task file only.
- Message: no FE id. Trailer `Task: task-481` (loop-task-file.mjs reads it).
- prereg content:
- round 228;
- rules[] as listed above;
- rulings = the §1 list;
- expected_tests = §6;
- expected_other_moves holds this card's moves only: the four loading props goldens, the string pins, the census and registry lines; "no by-law, lot-size or engine move";
- totals copied from the newest prereg on the lane's base and named in $comment. No block is copied from another prereg's expected_other_moves (the p5#1 lesson).
- If the cite check refuses because MF-109 has no row yet (UNVERIFIED), A0b goes first. It is records only and has no frontend path.

**A0b (v1 0, second half): the row, the id line, the panel**
- **The MF-109 row** "McApp walk-fix card 2: the loading animation for detached lots" goes in at RUNNING. FE rows owned: none.
- **The id line (Q:5).** The check reads the FIRST "Next free id: **MF-N**" value, and a new heading at or above it fails. Today it reads MF-105, so commit 0 must change it.
- Done in the form task-484 and task-486 used: change the first value to **MF-111**, and append at the end of the same line a dated note: "Dated note 2026-12-02 (M-246, prior text kept; MF-109 · McFrontend queue · lane mcapp481, task-481; RR-0578 …, RR-0665 …): the line read "Next free id: **MF-105**" before this note. MF-105 is held by lane mcauth476 (task-476), MF-106 and MF-107 by lane mcreport484 (task-484), MF-108 by lane mcreport486 (task-486), none yet landed; MF-109 is taken by this row (~/Buildo-scratch/ids/MF-109); MF-110 is claimed for task-487 (~/Buildo-scratch/ids/MF-110); next free id **MF-111**; whichever of these rows lands last keeps the larger value."
- **No id collides:** every held id is named, and MF-111 is above all of them.
- **The text will conflict at the fold:** each unfolded lane rewrote the same line. The fold resolves it in the RR-0670 form: keep the largest first value, and keep every dated note in landing order (board text, then lane notes). The MF-109 row is inserted where task-484 and task-486 also insert rows, and the fold keeps all rows in id order. The orchestrator resolves this at the fold, not the lane.
- Not chosen: a second "Next free id" line above line 5. It would avoid the text conflict but leave two id lines, which confuses readers.
- **OQ-8 outcome recorded:** a dated note on Q row MF-102 (prior text kept): the block in prereg-MF-102-1.json:39-45 stays, because a prereg is one commit (M-321), an edit is an oracle-path change needing a loop record (loop-oracle.mjs:132-139), and nothing reads expected_other_moves. RR-0667 "8. approved". The same note goes on the task file.
- docs/reports/panels/MF-109.json, in the form of task-486's f5dab2670.
- The launch context docs/reports/reviews/task-481/context-r1.md (task-484 committed its context with commit 0).
- p3#5 is added to the task notes as carried.

**A1 (v1 1): L1, measure only (server)**
- ROUTE: `const tArrive = Date.now()` as the handler's first line (ROUTE:73). The existing log (:143) gains `pre_ms` (tArrive → t0) and `started_at` (ISO).
- RC: computeLot returns `phases` {facts_ms, inputs_ms, config_ms, lookups_ms, batch_ms, materialize_ms}, taken around RC:84, :86, :94, :99-100, :102 and :105.
- src/lib/parcels/lookup-flow.ts passes the phases through, and ROUTE logs them beside compute_ms. Times only; no address, q or uid is added.
- Not edited in Phase A: contract_parcels_lookup.descriptor.json. Its route line cites are already stale (it says :57 for the first await; it is :76), and fixing them regenerates census/contracts.json, which task-484 holds. The fix rides B5.
- Not edited: customer-report-compute.logic.test.ts (task-484 and task-486 hold it). It must stay green; see the UNVERIFIED list.
- **What this card measures, and what it leaves:**
- It measures where the wait sits: before the handler (pre_ms), or inside the other lot's compute and which phase (materialize_ms holds the split pass).
- The numbers come from the walk server's log on the next walk (§12 step 4), so Phase A needs no GO. The answer goes in the task notes in plain words for "Why is that?" and RR-0667 item 1 ("Why would the animation have a 10 second delay?").
- Expected answer, to be confirmed by the numbers: "The wait is not the animation. It is the search for the next address waiting on the server, because the server was still working out the report for the lot you had just left; one server does one heavy piece at a time."
- **It leaves** the worker that moves the work-out off the request to its own card (QA §5 G5, RR-0668 Q1), and the split pass speed-up to task-82. The phases give task-82 a before number, and the same log measures after.

**A2 (v1 3 + 4): the phone engine (pure), its data and the ruled stops**
- mobile/src/lib/buildScene.ts: a port of the demo's maths as pure functions of t, with no DOM and no React. Functions: cityLayer (cached), camAt, thetaAt, piecesAt, modelSVG, thumbSVG, the marks, rollerAt, and storyMs (from the table).
- mobile/src/constants/buildAnimation.ts: the timing table (§4), materials, the eight sequences as data rows (from SS:327-360), the bpr-mark drawing, the ruled stops 118, 108, 100, 92, 80, 68, 56, 44, and the option-6 frame measured at its stop angle with one eased scale.
- rollerAt(t, turn, target | null):
- no target: it rises slowly and never rests;
- a target: it lands exactly at the turn's last piece, and rolls down if it has passed.
- The number it rolls toward is read from the server text for motion only (open question 2). The resting frame always draws the server text verbatim.
- No timing literal is typed outside buildAnimation.ts.

**A3 (new): the by-law card's server data**
- src/lib/parcels/build-card.ts: the 14 roll and 4 settle (id, title) pairs of DEMO:318-321, as data (RR-0579), with a SPEC LINK to Spec 126 §11a.7 and FE-35. No consumer until B2.
- Test src/tests/build-card.logic.test.ts (§6).

**A4 (new; v1 6's pure part): who plays the story**
- mobile/src/lib/lotForm.ts: `playsStory(lotForm, remembered)` through answerToOverride (lotForm.ts:56). This is a pure function; UPL wires it in B2.

**A5 (v1 8, the part no lane holds): the carried test items, test-only**
- p7#3: loop over readdirSync of the semi golden folder, asserting 8 files.
- p7#6: one nodesOf at file scope.
- p7#7: re-letter the second (g) to (g2) and add it to the header list.
- p3#5: retitle semiAnswersStore.test.ts:72 to say all-or-nothing.
- Then a station run (the end of Phase A).

**Between the phases: the playing mock (no commit; fe.48)**
- The lane builds a scratch mock from the A2 data rows: the eight sequences, the falling stops, option 6, the roller, the real-or-"Not yet evaluated" cover, the branded ready line, 38.77 s, with early, late and reduced-motion variants.
- It is one look, not a GO (open question 3; RR-0665). His words, if any, go in as a dated note in B2.

### PHASE B: after task-484 folds (the lane merges the board first)

**B1 (v1 5): the one new component and its registration**
- **The named reason:** W8 A (RR-0532 MD:2747, as put :2748 "the animation as one new component"). Everything inside it is built from existing kinds (View, Text, Svg, SvgPolygon, SvgLine, Button) and report-* classes (S126 §0b item 4; RR-0667's "existing component … as per our policy"):
- no LinearGradient: the wheel's top fade is opacity classes on the top rows;
- no LayoutAnimation;
- no new library.
- mobile/src/components/surfaces/BuildAnimation.tsx:
- react-native-svg and requestAnimationFrame;
- props: startAt, reduceMotion, option rows, cover rows, wheel children (resolved refs);
- no arithmetic (it calls buildScene);
- it cancels the frame on unmount;
- it is wrapped in the existing mobile/src/components/ErrorBoundary.tsx, falling back to the lines and the end area.
- Registered in:
- SurfaceRenderer COMPONENTS (re-read @484 :29 after the fold);
- scripts/surfaces/_schema/bindings.json (mapping.mobile.REPORT; modules, owner binding_mobile_report);
- binding_mobile_report.descriptor.json.
- Regenerated: census mobile-product.json, the two 127 pages, HB, surface-rule-map.json.
- **Spec 135 FE-05 dated note:**
- the phone engine draws illustrative motion only;
- every resting figure is a server string;
- BuildAnimation.tsx is scanned at zero findings;
- buildScene.ts is the phone master of SS (RR-0609) and the second exempt illustrative path, like SS;
- the roller reads the server number for motion only (open question 2).
- Spec 90 :39 dated note: react-native-svg on a JS frame clock, because reanimated is a shim (F5); RR-0578.
- docs/reports/generated/rule-lists-by-kind.md is regenerated in this commit (it edits specs).

**B2 (v1 6): wiring (phone and the server's checked view)**
- **CORE** (task-484's file, after its fold). The checked tree gains:
- `options`: eight {label, title}, from the registry's page texts option.oN.label and option.oN.title, so there is one source and no copied value (fe.41);
- `bylaws`: from build-card.ts;
- `ready.name` and `ready.rest`: the filled ruled sentence cut at page.title's words. CORE :208's check is extended so name + " " + rest equals the text.
- The tree schema file is updated if one exists (UNVERIFIED).
- RB checkedProps:
- for a story lot, a BuildAnimation node holding the label, counter, cover rows (summary refs, or the content "Not yet evaluated" / "Finding the max build…") and the wheel;
- the ready line as name (brand class) and rest;
- the stale comment RB:422-423 is fixed;
- SCREEN_CONTENT_KEYS gains the three keys (@484 already added the four heart keys).
- reportScreenState gains the story signal.
- UPL useReportScreen: storyMs when the story plays (playsStory); running continues to STORY_MS; announce unchanged.
- HOST and [parcelId].tsx pass the signal (beside @484's heart prop).
- mobile/src/constants/reportPage.ts: Daylight report-* classes only (fe.61).
- Content: mobile_parcel_detail.content.json gains the three keys; re-emitted into the generated slice; the descriptor lists them.
- Re-captured: the four loading props goldens (checking, holding, ready, error_lines). miss, miss_lines and loading stay byte-equal.
- Strings pins (surface-conformance, surface-validate) are re-measured with --check after the fold, keeping the prior pin as text. The line numbers move about +6 at @484.

**B3 (v1 7): the web half, engine only**
- SS gains a loading mode: {lines, rows real or null, stops and timing imported from mobile/src/constants/buildAnimation.ts}. The landing call path is unchanged, and so is @484's address join.
- SS stays the exempt illustrative path; no new exemption.

**B4 (v1 8, the held part): p2#5**
- Single quotes in reportChecked.behaviour.test.tsx:390 (task-484 holds the file).

**B5 (v1 10): the specs and the row**
- Dated notes, prior text kept: S126 §11a.7 and the §11b.3 mobile_parcel_detail row; Spec 100 §4; Spec 99 Layer 5 (the frame clock is not a SharedValue and never gates).
- contract_parcels_lookup.descriptor.json: its stale route cites are fixed and the log fields described; census/contracts.json is regenerated.
- contract_parcels_entitlement.descriptor.json: its UPL line cite is re-checked.
- rule-lists-by-kind.md is regenerated.
- The row goes to BUILT.

**Close:** one separate closing commit (§15).

## 6. TESTS FIRST (each case named; red = fails on the parent, guard = green before and after)

**A1**
- src/tests/parcel-lookup-gate.infra.test.ts:
- L1-a the lookup log carries pre_ms, a whole number ≥ 0 (red);
- L1-b it carries started_at as an ISO time (red);
- L1-c it still carries no q, address or email (guard);
- L1-d the phases appear only when the compute ran, and are null on a stored or fast read (red).
- New src/tests/report-compute-phases.logic.test.ts (mocks in the customer-report-compute form):
- P1 computeLot returns the six named phases (red);
- P2 each is a whole number ≥ 0 (red);
- P3 their sum is at most the wall time around the call (red);
- P4 no address, uid or parcel text in phases (guard);
- P5 an unknown lot still returns null (guard).
- Guards, unedited: customer-report-compute.logic.test.ts, parcel-tool-meter.logic.test.ts.

**A2** new mobile/__tests__/buildScene.logic.test.ts:
- S1 eight options in the ruled order (red);
- S2 marks equal 34,600 / 35,850 / 38,770 from the table (red);
- S3 θ never rises from 7,000 ms to T_FOLD, sampled every 16 ms (red; proven both ways on a planted copy of DEMO:334 THETA_ALL);
- S4 for each option the camera scale moves one way in its turn, so option 6 zooms out (red; planted demo frame DEMO:706-716 fails);
- S5 rollerAt with no target never repeats in a turn and never rests (red);
- S6 with a target it ends exactly on it (red);
- S7 when passed it rolls back down (red);
- S8 the same t gives the same paths (guard);
- S9 buildScene.ts types no number of the timing table (guard);
- S10 the stops equal the ruled list (red).

**A3** new src/tests/build-card.logic.test.ts:
- K1 every pair exists with that title in docs/reference/bylaw-provisions.json (red; planted wrong id fails);
- K2 14 roll and 4 settle, in DEMO order (red);
- K3 a pair holds only id and title, no lot value (guard).

**A4** mobile/__tests__/lotForm.test.ts:
- PS1 detached plays (red);
- PS2 semi_half does not (red);
- PS3 a remembered "no" on a semi-detected lot plays (red);
- PS4 a remembered "yes" on a detached-detected lot does not (red);
- PS5 no lotForm plays (red);
- PS6 the result equals the route's answerToOverride form (guard).

**A5**
- p7#3: red on a planted ninth golden with a Continue node, then removed.
- p7#6, p7#7, p3#5: guard (no behaviour change).

**B1**
- surface-conformance: the module list, and the REPORT extras ['Svg','SvgPolygon','SvgLine','BuildAnimation'] (red).
- surfaceRenderer.smoke renders it (red).
- report-no-maths holds BuildAnimation.tsx at zero findings (red on a planted `+`).
- New mobile/__tests__/buildAnimation.behaviour.test.tsx (fake timers, frame spy):
- BA1 the frame request is cancelled on unmount (red);
- BA2 Reduce Motion starts no loop and draws the still cover (red);
- BA3 a throw inside the stage falls back to the lines (red).

**B2**
- reportChecked.behaviour: every §4 row (red each).
- reportScreen.mount: a story lot mounts the stage, a semi lot and a stored lot do not (red).
- reportScreen.gateStability: the gate never reads a frame value, and View report never shows before STORY_MS (red).
- reportScreens.golden (red, then re-captured).
- useParcelLookup.test: the story gate, the remount resume, Reduce Motion (red).
- report-mobile.logic (red).
- nav-by-route: no view swap by state (guard).
- The string pins (red, re-measured).
- report-checked.logic.test.ts: C-R1 ready.name + " " + ready.rest equals the RULED sentence, and the RULED text is unchanged (red); C-R2 options equal the page texts option.oN.label and title (red).
- New src/tests/surfaces/build-animation-content.logic.test.ts:
- BC1 no digit in the three new phone keys (red on a planted digit);
- BC2 the cover reads "Not yet evaluated" for a pending part and never "Not yet available" or "Not yet estimated" (red).

**B3** new src/tests/surfaces/web-build-animation.ui.test.tsx:
- W1 falling stops (red);
- W2 the roller never rests without a target (red);
- W3 the resting text equals the given server string (red);
- W4 the calm frame under reduced motion (red);
- W5 the timing comes from the phone table (red).
- web-landing.ui and web-landing.logic stay green, unedited (guard).

**Must stay green, unedited (guards)**
- reportPage.behaviour, semiQuestionPage.behaviour, non-null-assertion-comment, report-failure, spec99.mandates.lint, report-check-producer, web-daylight, and contracts.infra (no longer touched).

## 7. THE CARRIED REVIEW ITEMS
1. **p5#1:** route A, ruled by RR-0667 "8. approved". The block stays, and the reason is recorded on the task file and Q row MF-102 in A0b. The prereg is not touched.
2. **p7#3, p7#6, p7#7, p3#5:** A5. **p2#5:** B4.
3. **The stale comment:** B2.

## 8. SECURITY, PRIVACY, FAILURE PATHS, PERFORMANCE
- **No new route, query or user data.** The log gains times and one timestamp only (no q, address or email). Any new catch uses logError. ROUTE's path brings the security items into the review.
- **No blank stage:** the existing ErrorBoundary (F6b) wraps the stage.
- **Performance:**
- the demo's frame cache, θ in 0.2° steps, and a city drawn once;
- the lane checks at least 30 fps with no gap over 100 ms on a simulator Perf Monitor;
- if that fails, a coarser θ step comes first; Skia would be a question to him (not added).
- Daylight only. 44 px on View report and Try again (built).

## 9. DB IMPACT
None. No migration, table, setting row or DB job. The timing is a phone constant table.

## 10. FILE-LIST CHECK (RR-0570): what moves and who reads it

| What moves | Readers |
|---|---|
| ROUTE log, RC phases, lookup-flow (A1) | parcel-lookup-gate.infra, report-compute-phases.logic (new), customer-report-compute.logic and parcel-tool-meter.logic (unedited guards), contract_parcels_lookup.descriptor (fixed in B5) |
| buildScene.ts, buildAnimation.ts (A2) | buildScene.logic; later BuildAnimation.tsx and SS (B1, B3) |
| build-card.ts (A3) | build-card.logic; CORE (B2) |
| lotForm.ts (A4) | lotForm.test; UPL (B2); semiQuestionPage.behaviour and reportChecked.behaviour (guards) |
| CORE checked tree (B2) | report-checked.logic, reportChecked.behaviour, report-page goldens (re-checked with --check), the four loading props goldens |
| RB, HOST, UPL, [parcelId].tsx (B2) | as v1 §10, plus @484's heart tests (reportPage.behaviour) |
| bindings.json and the module (B1) | surface-conformance, report-no-maths, surfaceRenderer.smoke, census mobile-product.json, the 127 pages |
| detail content, slice, descriptor (B2) | the string pins, report-mobile.logic, reportScreens.golden, census files, the 127 pages |
| SS (B3) | web-landing.ui, web-landing.logic, report-no-maths (exempt path), web_landing goldens (must not move) |
| Specs 135, 90 (B1); 126, 100, 99 (B5) | HB, surface-rule-map.json, rule-lists-by-kind.md (on each spec commit's Files) |

## 11. SHARED FILES AND ORDER (checked against each lane's Files line at its tip, and against its actual diff)

**Phase A against the three lanes**
- **Held by nobody:** ROUTE, lookup-flow.ts, RC, parcel-lookup-gate.infra, the new test files, buildScene.ts, buildAnimation.ts, build-card.ts, lotForm.ts, lotForm.test.ts, semi-question-design.logic, search-web-binding.ui, semiAnswersStore.test.
- None of these appears on the Files line of task-484, task-486 or task-476.
- None appears in their diffs, except mobile/src/lib/ files of other names: task-484's trackedLots.ts, task-476's auth files.
- **Shared, by necessity:** only Q (this card's own row, the MF-102 note, and the first value of line 5; §5 A0b).
- **Moved out of Phase A because a lane holds them:**
- SS (task-484 holds and edits it) → B3;
- customer-report-compute.logic.test.ts (task-484 and task-486) → not edited; new test file instead;
- _contracts.json, contracts.ts, contracts.infra.test.ts (task-476 holds and edits all three) → not used at all. So no order with task-476 is needed;
- census/contracts.json (task-484) → B5;
- reportChecked.behaviour.test.tsx (task-484) → B4;
- rule-lists-by-kind.md (all three) → Phase A edits no spec, so the page does not go stale.
- **task-487** (MF-110) Set B (migration 338, logic_variables, neighbours.ts) shares nothing with Phase A.
- **task-82** (split.js) shares nothing.

**Phase B order**
- B1 to B5 start after task-484's fold. The lane merges the board, re-reads every @484 line, and re-runs the generators with --check, keeping each prior pin as text.
- task-486's report half also runs after task-484's fold and shares RB, reportPage.ts and reportScreens.golden. The two touch different parts of RB (task-486: the option rows; this card: checkedProps and reportScreenState). The second to fold merges the board and re-captures.
- task-476's last two commits (the Spec 126 / 99 notes and the FE-62 note) share Specs 126, 99, 135, 136 and rule-lists-by-kind.md with B1 and B5. These are dated-note appends; the second to land merges, then regenerates HB and the rule-lists page.

## 12. OPERATOR STEPS AND THE WALK
- **Phase A:** nothing. No GO, no database, no walk. The L1 numbers come from the next walk's server log.
- **Between the phases:** the mock look (open question 3), one look, no GO.
- **After Phase B**, the walk on the phone (Release build from the board tip), on a lot never opened before:
1. Check:
   - city, lift, eight options turning only one way;
   - option 6 zooms out;
   - the counters roll and land only on real numbers;
   - a counter whose number has not come hands off;
   - the cover with real rows and "Not yet evaluated" (Options 5 to 8 and the six-unit houseplex);
   - the branded ready line;
   - View report at about 39 s.
2. Then:
   - a semi lot (lines only);
   - a stored lot (opens at once);
   - Reduce Motion (still cover);
   - airplane mode (error);
   - leave and return mid-story (resumes).
3. Then:
   - search 17 Derwyn right after opening 39 Derwyn; the lane reads the log and gives the plain answer to "Why is that?".

## 13. NOT BUILT HERE
- The semi animation (B-2, increment 7). Corner, through and ravine versions. The heart.
- The web mount (MB-44).
- The landing's own stops (task-474's; unchanged; brought to him as a note).
- The compute worker (own card, QA G5).
- The split speed-up (task-82).
- Skip and Replay.

## 14. RISKS
- Frame pace on older iPhones (UNVERIFIED).
- The Q line 5 text conflict at every fold (§5 A0b; resolved in the RR-0670 form).
- Pin churn after task-484 and task-486 (§11).
- On a new lot (about 21 s), counters 1 to 3 rarely land (RR-0578 accepted the run length).
- The cover says "Not yet evaluated" while the report says "Not yet available" / "Not yet estimated". This is ruled (RR-0669 A; RR-0661 A2) and is now intended.

## 15. CLOSE (process)
- The two-commit close. Each review round's "Review round N" line is committed before the next round's inputs are made; after the last inputs, no commit touches the task file until the one closing commit.
- p5#1 is recorded as §7 says.

## 16. UNVERIFIED
- That the cite check accepts A0a (prereg + task file) before the MF-109 row exists; fallback in A0a.
- That adding `phases` to computeLot's return leaves customer-report-compute.logic.test.ts green unedited. If it compares the whole object, the RC half of A1 moves to Phase B.
- That no checker reads the route or lookup-flow line cites in contract_parcels_lookup.descriptor.json (none found by grep; its cites are already stale).
- Whether the checked tree has a JSON schema file that B2 must extend.
- Frame pace with react-native-svg.
- How phone red is shown on a phone-only commit: the task-480 red-cN-phone.out form is assumed. task-483 owns the gap.
- The cause of L1 beyond F14's inference (A1 measures it).
- That round-228 is still free at claim time.
- That COVER's top matches DEMO's cover.

**Phase A Files line**
See the Files line in READ FIRST (Phase A).

**Phase B Files line**
Phase B paths (not yet on the Files line; the lane widens its Files line with these, through the backlog CLI, in the first commit of Phase B): .cursor/MCFRONTEND-QUEUE.md, src/lib/surfaces/report/core.ts, src/tests/surfaces/report-checked.logic.test.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, scripts/surfaces/_schema/bindings.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_report.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/converted-surfaces.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/report-no-maths.logic.test.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/reportPage.ts, mobile/src/hooks/useParcelLookup.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useParcelLookup.test.ts, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/components/surfaces/web/sampleScene.ts, src/tests/surfaces/web-build-animation.ui.test.tsx, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/reports/generated/rule-lists-by-kind.md

**Overlap:** Phase A's only path that a running lane also holds is .cursor/MCFRONTEND-QUEUE.md: this card's own row, a note on MF-102, and line 5's first value. **Phase A is launchable alone.**

**WHAT THE OPERATOR MUST DO**
- **Phase A:** nothing. No GO, no walk, no database.
- **Between the phases:** answer the three questions below; one look at the mock (no GO).
- **After Phase B:** the walk in §12, and read the plain answer to "Why is that?".
- **No database GO** on this card at all.

**OPEN QUESTIONS FOR THE OPERATOR** (each is built on its recommendation meanwhile; none blocks Phase A)
1. **The option names on the animation.** Should they be the report's own names, read from the report (Option 3 "Houseplex" until its card lands; Option 5 "Garden Suite + Detached house"; Option 7 "Renovation (Expand Envelope)"; Option 8 "Houseplex (6 Units)")? Yes/no.
 - Recommendation: **yes.**
 - Why it is asked: your RR-0667 answer to question 5 was "no", and question 5 bundled two things. The "Not yet evaluated" half is now settled by RR-0669 "A". The names half is still open.
 - Why yes: one source for the names (fe.41), and your later RR-0654 and RR-0674 named the report's titles. "No" would mean the demo's names ("Garden Suite", "Renovation (Rear Addition)", "Houseplex 4 Units"). Those would be kept as separate phone texts and would differ from the report.
2. **The counter's roll target.** May the counter read this lot's real number from the report's text only to know where to roll, so it can roll up and "rool back down" (RR-0580)? It always stops on the report's own text, exactly as the report shows it. Yes/no.
 - Recommendation: **yes.**
 - Why: without it, the roller cannot know when it has passed the number. Animation is one of the five things allowed on the phone (Spec 99:25, Spec 128 §2.1 exception 4). No number it draws while moving is ever left on screen.
3. **The mock.** Do you want one look at the playing mock (falling turn, option 6 zooming out, the roller, the cover with "Not yet evaluated", the branded ready line) before the phone wiring starts? Yes/no.
 - Recommendation: **yes, as a look, not a GO.**
 - Why: your walk note L6 "mock the loading screen again" (RR-0515). These five things have never been shown to you, and seeing them before the wiring is cheaper than a walk-fix after it.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-30 RR-0578 (operator, verbatim): "TASK 481 - Yes draw teh animation. That's correct, the report has only three options but we are creating the animation as previously stated for all the options. The report details are determined in 1D increment. Yes, all options will show on the report but will say not yet evalauted. that's fine if the report build takes less time - the animation is important to run anyways till its length." Reading (orchestrator): the animation is drawn (PLAN-v1 Q1, the SVG approach) for all eight options; cover rows for options the report does not hold read Not yet evaluated (Q2); it runs full length even when the report is ready early; the report's contents are increment 1D. Open: Q3, Q4, Q5, Q6 and the playing mock before the build (RR-0515). Plan: ~/Buildo-scratch/lanes-20261130/mcapp-481/PLAN-v1.md.

2026-11-30 RR-0579 (operator): the by-law card inside the animation keeps its regulation ids and titles as the approved demo draws them (what-we-checked-demo.html:318-321, real Zoning By-law 569-2013 ids from docs/reference/bylaw-provisions.json); they apply to all builds. PLAN-v1 Q3 is ruled: keep the numbers. All options play on the animation whatever the report holds; semi lots play their own animation (increment 7).

2026-11-30 RR-0580 (operator, verbatim): "I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down". PLAN-v1 Q4 ruled: the counter rolls upward slowly like a pinball score roller until the lot's real number arrives, and rolls back down to it if it has passed it. The plan proposes, and the mock shows, what it does when an option's turn ends before the number arrives.

RR-0584/RR-0585 (2026-11-30): this card covers phone and web: the loading animation is also built for the web loading page.

2026-12-01 carried from task-480's output review (rounds 1 and 2; separate grounders Granite-Check-Q1 and Quartz-Check-R2). (1) out-code-review-p5#1 (MED, confirmed in both rounds): scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json lines 40 to 45 carry a lot-size expected_other_moves block copied from prereg-MF-104-1.json; the card moves no lot-size or by-law path. Not edited on task-480: a prereg is one commit (M-321, docs/specs/01-pipeline/69a_mcbylaw_register.md:465); changing an existing prereg is an oracle-path change that needs a McBylaws loop record (scripts/analysis/mcbylaws-loop/loop-oracle.mjs:132-139) and the loop gate refused the edit (record_missing); nothing reads expected_other_moves, so no wrong pass or fail follows. This card decides how it is corrected lawfully (a loop record at the loop owner's seat, or an operator ruling that the block stays with this note). The withheld one-line edit is ~/Buildo-scratch/lanes-20261201/mcapp480/p5-1-prereg-withheld.patch. (2) Piled test items: out-code-review-p7#3 (src/tests/semi-question-design.logic.test.ts:89 loops five of the eight semi goldens; loop over the folder), out-code-review-p2#5 (quote style, reportChecked.behaviour.test.tsx:390), out-code-review-p7#6 (four copies of nodesOf in search-web-binding.ui.test.tsx), out-code-review-p7#7 (a second describe labelled g in the same file). (3) Stale comment at mobile/src/components/surfaces/ReportBinding.tsx:423 (the dates line no longer waits on delay_ms).
<!-- SECTION:NOTES:END -->
