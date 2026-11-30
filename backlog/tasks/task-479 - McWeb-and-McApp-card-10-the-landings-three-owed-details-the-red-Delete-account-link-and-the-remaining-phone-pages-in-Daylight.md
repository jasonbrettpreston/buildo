---
id: TASK-479
title: >-
  McWeb and McApp card 10: the landing's three owed details, the red Delete
  account link, and the remaining phone pages in Daylight
status: LATER
assignee: []
created_date: '2026-11-29T16:50:00Z'
updated_date: '2026-11-30T14:29:00Z'
labels:
  - McWeb
  - McApp
milestone: m-2
dependencies:
  - TASK-474
type: build
ordinal: 173210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Follow-up to McWeb card 9 (task-474), by operator ruling RR-0567 (2026-11-29, MORNING-DECISIONS.md), verbatim: "follo-up card approved for card 9, 2. same follow up card - add it 3 3. add this to the follow card as well 4. yes add it - approved". One larger card (RR-0544), three parts, nothing more.

Part 1, the landing matches the approved landing-v11 artifact (~/Buildo-scratch/mcfrontend/landing-v11/src.html) in the three details card 9 recorded as owed (grounder Cairn-Ground-O474 finding g474#1, lane departure D14): (a) the sample frame bar with the house mark and "Sample report" (src.html:138, :429-435); (b) the trial box drawn apart from the other plans: the 2 px amber ring, the deeper shadow and the filled amber "Start free trial" button (src.html:316, :521-523); (c) the landing footer: the full-width band on the band colour, the Max BLD wordmark and the Pricing link beside Terms, Privacy and Help (src.html:331-336, :536-546). Each needs a named part or an exception to the one-footer pin; the plan names each and its reason (build with existing components; a new one needs a named reason and a ruling).

Part 2, the Account page's Delete account link is the red text link the Small Pages v8 mock draws (account.html:130, :282; card 9 departure D22): one danger link class key.

Part 3, the phone: every remaining MaxBLD phone page in Daylight (RR-0545, RR-0546: every MaxBLD web or app page is Daylight; a dark page is a gap). First step: a measured count of which phone pages and tokens are still dark (the search pages were done in task-322). Starting design: Small Pages v8 Daylight.

No plan yet: the planner writes it and it goes through plan review before any lane. Files line: set by the plan.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-29, operator's phone walk of the SDK 58 build (task-467 device walk; his words: "The SignIn screen isn tusing the MaxBLD - ie. the BLD isnt colours. The tagline Lot Intelligence is replace dby Leas for the trades and it's using a dark background."): part 3 (phone pages in Daylight) names the phone sign-in page with three specifics: the two-tone MaxBLD wordmark (BLD coloured), the tagline Lot Intelligence in place of Leads for the trades, and the light background. Not caused by the Expo upgrade (its diff touches no sign-in file). Open, not yet ruled: the app icon (mobile/assets/icon.png from task-313 draws its own rounded frame, so iOS shows a bubble within a bubble; his words: "There should be no border"): asked whether it joins this card or its own; no answer yet.

2026-11-30, RR-0575 (operator, verbatim): "I want to add the (1) APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence (b) UPdate the Sign-In Page to Dalylight mode - App- LOG IN (c) For the app logo for the app screen - I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the "MaxBLD" logo beneath the 2 dimensional house - we needed a simplier icon here. Alternatively, we could had these tasks to the DAYLIGHT CONVERSION". Placed on this card, part 3 (orchestrator's placement from his alternative): (a) the app splash page from Small Pages v8 (opening.html) in Daylight, with MaxBLD bigger and tighter to Lot Intelligence; (b) the app sign-in page in Daylight (Small Pages v8 login.html), which also covers the 2026-11-29 note above; (c) a new, simpler app icon: the two-dimensional house that sits beside Lot Intelligence on the artifact and the landing, with the MaxBLD wordmark beneath it, no border. This settles the open icon question in the note above: the icon is on this card.

2026-11-30 (orchestrator, told to the operator the same turn; not a ruling): the plan's first deliverable is one table of every Small Pages v8 frame, web and phone, marked built in Daylight, built but dark, or not built, with the card that owns it; a frame with no owner is brought to the operator as a gap.
<!-- SECTION:NOTES:END -->
