---
id: TASK-474
title: >-
  McWeb card 9: MaxBLD web in Daylight: the landing matches the approved Lot
  Intelligence artifact, the built dark pages move to their approved Daylight
  designs, and web account delete
status: LATER
assignee: []
created_date: '2026-11-28T15:07:00Z'
labels:
  - McWeb
milestone: m-2
dependencies:
  - TASK-466
  - TASK-468
references:
  - >-
    decision:RR-0545 RR-0546
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
type: build
ordinal: 168210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's rulings RR-0545, RR-0546 and RR-0547 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, grep '^## RR-0545', '^## RR-0546'; verbatim "ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page"; "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion"). McWeb card 9, one larger card (RR-0544: larger cards work better with the process).
What it brings: (1) the landing page on maxbld.ca matches the approved "MaxBLD Lot Intelligence" artifact in Daylight (source ~/Buildo-scratch/mcfrontend/landing-v11), checked frame by frame against the built page (MF-76 names landing v9; every difference found is listed and built, not only the colour); (2) the built web pages that draw dark today move to their approved Daylight designs (Small Pages v8, RR-0533): Help, Terms, Privacy, and, where the check finds them dark, the sign-in family (log in, create account, set and reset password, accept terms), the refused and not-found pages and the web search page; (3) web account delete on the web Account page (ruled out of card 8 by RR-0544 Q3 b and placed here by RR-0546), with Keep my account for a person inside the 30 days, per Spec 96 section 10 and the approved delete-account frame.
Measured 2026-11-28 on wf2/board: src/components/surfaces/web/StaticBinding.tsx:78 and SearchBinding.tsx:68 paint bg-zinc-950; src/app/(maxbld)/parcel-tool/layout.tsx:15-16 forces the dark scheme. Card 7 (task-466) builds the Daylight look value of the static page binding; this card is cut after cards 7 and 8 fold. No dark look is planned, kept as a fallback or offered as an option.
Files: to be set by the planner.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The landing on maxbld.ca matches the Lot Intelligence artifact in Daylight, every frame checked and every difference built or ruled
- [ ] #2 No MaxBLD web page draws dark: Help, Terms, Privacy, the sign-in family, refused, not-found and the web search page are in their approved Daylight designs
- [ ] #3 A signed-in person can ask for account deletion on the web Account page and can keep the account inside the 30 days, per Spec 96 section 10
- [ ] #4 Existing behaviour of each restyled page is unchanged (same words, same links, same states); goldens re-stamped and reviewed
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
