---
id: TASK-550
title: >-
  McApp card: the phone loading animation matches the approved Mock 10, with the
  small logo before the cover title and before the report name in the ready line
  (light path, RR-1102, RR-1132)
status: BUILT
assignee:
  - '@lane-mcphone550'
created_date: '2026-12-12T18:47:00Z'
updated_date: '2026-12-13T15:54:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-12/mcphone550/REPORT.md
  - docs/reports/lanes/2026-12-12/mcphone550/GROUNDER.md
  - docs/reports/lanes/2026-12-12/mcphone550/TRIAGE.md
priority: high
type: build
project: McIncrement
ordinal: 221210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: On 11 Dec 2026 the operator walked the phone and found the loading animation differs from the approved Mock 10 (the small pages file loading.html). He ruled that the last screen must look like Mock 10, and on 12 Dec that the small logo goes before the report's title in the line at the bottom as well as before the cover title.

What the operator will see change on the loading screen: the MaxBLD corner mark is smaller and darker (BLD in the darker amber). The option name and the Max Build lines sit in a white bubble at the top, left aligned, not at the bottom. The scene, its bubble and the checklist no longer touch the screen sides, and the scene has rounder corners. The by-law card sits at the bottom of the scene in a white card with a soft shadow. The checklist rows are one smaller size and no longer shrink to fit. On the last screen the report cover is laid out as in Mock 10, with its three-across options left aligned, and the small Lot Intelligence logo sits before The Building Possibilities Report in the cover title and before the same words in the ready line at the bottom. Nothing is added to the report page, Tracked Lots, Lookup or Account.

Path: light

Rulings (operator, verbatim, with ids; log: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
RR-1090 (2026-12-11, :5915-5917; the full message is in ~/Buildo-scratch/lanes-20261211/walk/WALK-FINDINGS-20261211.md, line 10): "(2) MaxBLD logo in the animation the "BLD" has the wrong colour (2) Teh animation is not centered on the page properly the bottom checklist isnt completely visible as in the mock - also the font is too large on the checklist and different items have different font sizes (3) The top bubble with the option names - does not exist - the Title for the options and Max Build are centered but in the botoom of the animation (4) Also the Bubble for the main animation and the bottom checklist touch the side of the screen.  (5) The bylaws bubble- doesn't appear where it should it coveres the animation as well.  (6) The final screen - Option 8 is not in the right location (7) The branding report font size and psoitioning is not correct or match the mock. (7) The title The Building possibilies report text just above the view report - is missing the small logo that precedes The building possibilies report." and, closing: "Once approved then ensure the changes adhere to approved macks for each."
RR-1101 (2026-12-11, :5982-5985; operator line :5984): "(3) The animation issues" and "Let's create a card with all these fixes seperate from the REPORT issues - need to finalize the Phone MOCK"
RR-1102 (2026-12-11, :5987-5990; operator line :5989): "The animation last screen should look like the small pages MOCK 11 - Loading (after the lot is known - although there is something wrong here the animation doesnt play which is fine but the formatting of the final screen of the animation is correct and I would imagine the last screen of the approved mack animvation is correct too.  Just the phone version is weird"
RR-1104 (2026-12-11, :5997-6000; operator line :5999): "Wha tis diffrent about the animation is also Not only the option name is not in the top bubble the top bubble doesn't exist."
RR-0757 (2026-12-04, :3938-3941; operator line :3939): "Mock 10 (1) B:these four lines as plain check marks (2) Remove the icon + Lot Intelligence - we don't want either - just leave blank. Mock Approved"
RR-1132 (2026-12-12, :6161-6165; operator line :6163): "Goes in both.. for some reason we have the title of the report at the bottom but forgot the logo"
Ruled (RR-1132, the log's Ruled line): the small logo goes in both places on the last loading screen, before the cover title and before the report's title in the line at the bottom. The mock's bottom line without the logo is an omission, not the design. The grounder ruled both placements light (the existing logo drawn through existing nodes, no new component, text, asset or table part).

Approved mock: Mock 10, ~/Buildo-scratch/mcfrontend/small-pages-v9/loading.html (Small Pages v9 frame 11; byte-identical to ~/Buildo-scratch/lanes-20261204/mock-animation-v10/loading-animation-mock-v10.html; approved by RR-0757). It is outside the repo. Its values are copied below. The mock's own bottom line lacks the logo; RR-1132 overrides that line only. Mock lines are in loading.html; plan lines are in ~/Buildo-scratch/lanes-20261211/plan545/PLAN-545-v1.md.

Values and changes (today, then the new value; each with its source). Phone files: BUILD_STAGE_LAYOUT in mobile/src/constants/reportPage.ts, BuildAnimation.tsx, buildFrame.ts, buildAnimation.ts.
- Corner mark (row P6; mock :119; plan 1.3 W2): today bottom 12, 700 13/18, BLD in text-report-amber. New: absolute bottom-[14px] left-[16px] text-[13px] leading-[16px] font-extrabold tracking-[-0.39px] text-report-ink, tail font-extrabold text-report-wordmark. The 0.88 opacity already exists.
- Top bubble (row P7; mock :120-125; plan 1.3 W4 and Part C): the label moves from the bottom to absolute top-[14px] left-[14px] right-[14px] items-start. The bubble box is w-full max-w-[300px] gap-[1px] rounded-[16px] bg-report-card/[0.92] px-[16px] pt-[12px] pb-[13px] shadow-report-small. The option line is 600 12/16 in report-soft with 0.02em tracking, not uppercase. The title is 700 18/24 at -0.27 px, two-line clamp (numberOfLines 2). The Max Build alert becomes items-start; its sizes already equal the mock.
- Edges (row P8; mock :46, :52; plan 1.3 W5): root gets w-full px-[16px] pt-[4px]; stage rounded-[22px] (today 16); list window mt-[16px] (today 12). The stage width used for the still frame comes from the scene's measured width. The listWin gap of 16 goes into the room maths as data only.
- By-law card (row P9; mock :135-143; plan 1.3 W6): card becomes absolute bottom-[18px] self-center w-full max-w-[304px] rounded-[16px] bg-report-card px-[14px] pt-[14px] pb-[12px] shadow-report-card, no border, inside a wrapper absolute left-[16px] right-[16px] bottom-[18px] items-center. Id column w-[88px]. Row text text-[13px] leading-[18px] font-medium text-report-soft. The plan chose shadow-report-card (the mock's own shadow is slightly different); the lane keeps that choice.
- Checklist (row P10; mock :167-168 and :303; plan 1.3 List): remove adjustsFontSizeToFit (BuildAnimation.tsx:113). Rows 14/20 at -0.28 px, or the twin keys 13/20 at -0.26 px when the measured root width is 380 or less, chosen by buildFrame. Row padding-left 26 (sub rows keep 56). The list card takes shadow-report-small.
- Last screen cover (row P12; RR-1102; mock :350-358, :88-111, :8768-8772; plan 1.3 Last screen and Part C): loading-only keys are added to BUILD_STAGE_LAYOUT (loadCover, loadWordmark, loadHead, loadTitle, loadMark, loadAddress, loadGrid, loadItem, loadText, loadOptionTitle, with the literals in plan Part C). Cover width min(340, stage width). Title 18 pt on screen (the four-pass fit, at most four re-measures, then fixed), cover padding-top 18, wordmark 800 16/20 at -0.48 px, three equal left-aligned columns with 12 row gaps and 8 column gaps, option titles 600 12.5/16 at -0.19 px, two lines. The cover card is placed so its title line meets the bubble title line, never closer than 4 pt to the stage top. REPORT_PAGE_LAYOUT is not edited.
- Logo before the cover title (RR-1132; row P11; mock :356-358): the 54 px mark node leaves the loading cover. The same Lot Intelligence mark (markXmlOf) is drawn inline before the first word of the title at 1em, margin-right .3em, vertical-align -.16em.
- Logo before the report's title in the ready line (RR-1132): in the animated last screen's ready line only, the same mark is drawn at 1em before the report name, aria-hidden, with a new BUILD_STAGE_LAYOUT key for its class. ReportPageHost gives the loading tree the mark (derived.mark = markXmlOf(), as the page tree already has it). The plain ready line of a lot with no animation, the report page and REPORT_PAGE_LAYOUT are unchanged. Mock 10 draws neither logo placement in the ready line, so no mock value exists for its gap; the lane uses the cover title's inline values (1em, .3em).

Limits:
- roomOf, stageGrowOf, coverPlaceOf and stillStageHOf keep their signatures, and coverPlaceOf keeps its fields fit, y and target, so the property test under src/tests/property, which is off the light path, needs no edit. If it goes red, the lane stops and reports; it does not edit it.
- REPORT_PAGE_LAYOUT is not edited. No new content key, text, asset, component or file.
- The stage base height stays 440. Mock 10's 424 (plan Q9) is NOT on this card. It would change the scene's frame and needs its own ruling.

Not on this card: P5, the jerky zoom (only if the operator reports it again on the release build); the report page and its cover; Tracked Lots (the card of lane mcphone549); the Lookup pill; the corner-lot animation; the Account page; the connecting screen; the plain ready line of a lot with no animation.

Text: read-only drafter Sonnet-Grounder-Light1, from the sort handback (GROUNDER-SORT-547-handback.txt, card 1), PLAN-545-v1.md, Mock 10 and RR-1132. Nothing here is an operator ruling except the quoted lines. This is the second card on the light path (task-547) and is timed (RR-1128).

Files: backlog/tasks/task-550 - McApp-card-the-phone-loading-animation-matches-the-approved-Mock-10-with-the-small-logo-before-the-cover-title-and-before-the-report-name-in-the-ready-line-light-path-RR-1102-RR-1132.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-137-1.json, docs/reports/panels/MF-137.json, docs/reports/red-evidence/MF-137/, mobile/src/constants/reportPage.ts, mobile/src/constants/buildAnimation.ts, mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, src/tests/surfaces/report-colours.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 In the loading animation each value in the Description is drawn: the corner mark classes and colour, the top bubble (position, box, option line, two-line title), the edges (root padding, stage radius, list gap), the by-law card (position, width, shadow), the checklist (no shrinking text, the two sizes by width, left padding) and the last-screen cover (width, title size, three-across grid). The phone tests pin them and are red on the old code, then green.
- [x] #2 The small Lot Intelligence logo is drawn inline before the cover title and before the report name in the ready line of the animated last screen, and in no other place; the report page, the plain ready line and the shared page layout table are unchanged (a pinned test fails if they change).
- [ ] #3 The list card is fully visible above the ready line at 375 x 667, 390 x 844 and 430 x 932, and the cover width is 340 (343 stage at 375) and fits whole; if it fails at 390 the lane stops and reports (the stage base is not changed on this card).
- [x] #4 Every file off the Files line is unchanged, including the property test for the stage maths; no generated file, fixture or golden moved, and no content key, text, asset, component or table part was added.
- [x] #5 The station suite passed on the last work commit; the single-form review file is committed; every hook ran as for any card, including the McFrontend gate (queue row, pre-registration, panel record whose plan text reads Path: light, no plan review (Spec 137 7.1)).
- [ ] #6 The operator has looked at the last loading screen on his phone and says it matches Mock 10 with the logo in both places, or names what still differs. A defect he reports pauses the light path until he rules.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12 taken on the board at lane launch (lane mcphone550, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone550, branch wf2/mcphone550), RR-0240

Dated note 2026-12-12 session 1 (lane mcphone550; light path, Spec 137 7.1): operator rulings recorded verbatim. RR-1090 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5915-5917): "Once approved then ensure the changes adhere to approved macks for each." RR-1102 (MORNING-DECISIONS.md:5989): "The animation last screen should look like the small pages MOCK 11 - Loading". RR-1104 (MORNING-DECISIONS.md:5999): "Not only the option name is not in the top bubble the top bubble doesn't exist." RR-1132 (MORNING-DECISIONS.md:6163): "Goes in both.. for some reason we have the title of the report at the bottom but forgot the logo". Records commit: prereg-MF-137-1.json (round 276, claimed in ~/Buildo-scratch/ids/round-276) and docs/reports/panels/MF-137.json (plan field: Path: light, no plan review (Spec 137 7.1)), written once by a lane script from prereg-MF-135-1.json (round 274, the newest prereg on this tip; the MF-136 records of lane mcphone549 are not on this tip), alone with the card before any surface path moves. rules[] holds FE-05 and FE-31, RULED at this commit.

Dated note 2026-12-12 session 1 (lane mcphone550): red before code. The phone tests buildAnimation.behaviour (BA16, BA17, BA19-BA21 re-pinned; BA23-BA28 new), buildFrame.logic (F10, F28-F30 re-pinned; F31, F32 new) and reportChecked.behaviour (W1 the ready-line mark; C2 the plain line has none) fail on the HEAD code: 18 failed, 78 passed (red.out, from mobile/, the mcphone549 phone-run form; the pre-commit hook runs no phone test). The root pin report-colours.logic (shadow-report-card 6 -> 7) is proven red by a refused commit with only the tests and this file staged.

Dated note 2026-12-12 session 1 (lane mcphone550): green. The code set in BUILD_STAGE_LAYOUT (reportPage.ts; REPORT_PAGE_LAYOUT not edited), BUILD_STAGE (buildAnimation.ts), buildFrame.ts (coverWOf min(340, stage), coverMeasureOf, listSizeOf, coverPlaceOf with the title-line placing and the title member; the four signatures and the fields fit, y and target kept), BuildAnimation.tsx, ReportBinding.tsx (the animated ready line only) and ReportPageHost.tsx (derived.mark for the loading tree). Phone tests 96 passed (docs/reports/red-evidence/MF-137/red-green.txt). Departures, each for the review: (1) the by-law card class drops the card line's absolute bottom-[18px], because inside the card line's own wrapper (absolute bottom-[18px], no height of its own) it would sit 36 from the stage bottom, not Mock 10's 18 (:135); the wrapper keeps bottom-[18px] and the card sits in it in flow. (2) labelMove (new key, gap-[1px]) carries the text's swap move inside the bubble so the bubble stays while the text swaps (Mock 10 :121 .lab-in > *). (3) loadMark is an empty class: no literal is given for it in the card or the plan; its size, gap and drop come from buildFrame as a style. (4) roomOf takes off the list gap 16 only (the card); Mock 10 also takes off the root's 4 pt top padding (:8683). AC #3 is not proven by a test: no measured slot height exists for the three phones; by the task-510 arithmetic (UNVERIFIED, BA21 slots 695, 727, 560 with rootY 103, 103, 76) the list card bottom (rootY + 4 + stage + 16 + 186) is 730.6 against 695 at 375 x 812, 749 against 727 at 390 x 844 and 703.6 against 560 at 375 x 667, so it would be cut off at 390; reported to the orchestrator (the stage base stays 440 on this card, Q9).

Dated note 2026-12-12 session 1 (lane mcphone550): the station suite on a61079ff5 failed (STATION FAIL, ~/Buildo-scratch/push-station/fail/a61079ff50bda23bf22f557987d003d91ea18f09.fail): report-no-maths (FE-05 widened to binding modules: one finding) and mcfront-proof canary b, from the bubble title's numberOfLines={2} typed in BuildAnimation.tsx (a number literal in a binding module). Fixed before any review: the count is data, BUILD_STAGE.label.titleLines 2 (Mock 10 :125 line-clamp 2), pinned in BA24; phone tests 96 passed.

Dated note 2026-12-12 session 1 (lane mcphone550): STATION PASS on acb16a716 (~/Buildo-scratch/push-station/pass/acb16a716c93a0a02a8b726492c6ff52f7803b90.pass). Output review round 1 inputs: the single-form review diff (check-lane-close.mjs --review-diff task-550 at acb16a716, 98,412 characters) saved once as docs/reports/lanes/2026-12-12/mcphone550/in-out-single.txt beside the TASK file; the orchestrator launches the one separate reviewer.

Dated note 2026-12-12 session 1 (lane mcphone550): output review round 1 grounder file (Sonnet-Reviewer-550-Out) saved unedited by save-report (dry run, then the save; 6395 bytes, byte-identical, sha256 2efd5ac1ae3a) as docs/reports/lanes/2026-12-12/mcphone550/GROUNDER.md: 5 CONFIRMED (review#1 HIGH, review#2 LOW, review#3 LOW, review#4 LOW, review#5 NIT), 5 dropped. review#1 (acceptance item 3) and review#2 wait for the operator; no outcome, fix or TRIAGE.md yet.

Dated note 2026-12-13 (M-246, prior text kept; RR-1135 · task-550 · Backlog; operator, verbatim: "1")

Round 1 outcomes (TRIAGE.md, check-lane-close --outcomes: checked 5 ids, single form): review#1 (HIGH, acceptance item 3) ruling:RR-1135 (decision-370): lands as built, item 3 closes as not met, a fit card follows if the operator's phone look shows the checklist still cut off; review#2, review#3, review#4 (LOW) and review#5 (NIT) piled; no code or test change after the review round. STATION.pass of acb16a716 copied into the lane dir (no covered path changed after it).

Close 2026-12-13 (lane mcphone550): acceptance item 3 (the list card fully visible above the ready line at 375 x 667, 390 x 844 and 430 x 932) is NOT MET, closed so by the operator's ruling RR-1135 (decision-370; operator, verbatim: "1", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6178): the card lands as built with no fix on it; follow-up: if the operator's look on his phone shows the checklist still cut off, the fit becomes its own card (the 4 pt root padding of review#2 and the BA21 pin of review#4 go with it). Acceptance item 6 (the operator's phone look) stays open. DoD #6 (the queue row is the orchestrator's), #7 and #9 stay open.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-550 (MF-137), lane mcphone550, light path. Records commit fc47b844e: prereg-MF-137-1.json (round 276) and the panel record MF-137.json (Path: light, no plan review). Work commit a61079ff5: the phone loading stage set to Mock 10 (the corner mark, the white top bubble, the 16 pt edges and 22 pt corners, the by-law card at the bottom, the list rows 14 or 13 pt with no shrinking, the last-screen cover 340 wide with the title 18 pt on screen, three left-aligned columns, and the small Lot Intelligence mark before the cover title and before the report name in the animated ready line); phone tests red 18 failed then green 96 passed, the root shadow pin red by a refused commit then green. Fix commit acb16a716 (the bubble title line count moved to data after the station failed on report-no-maths); STATION PASS on acb16a716. Output review single form: GROUNDER.md (Sonnet-Reviewer-550-Out) in 54dd0c657, 5 confirmed, 5 dropped; outcomes in eae4ac586. Acceptance item 3 is not met, closed so by RR-1135 (decision-370); a fit card follows if the operator's phone look shows the checklist still cut off. Acceptance item 6 (his look) open.

Review round 1: 0 fixed, 0 task, 1 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-12-12/mcphone550/GROUNDER.md; triage docs/reports/lanes/2026-12-12/mcphone550/TRIAGE.md
review#1 HIGH ruling RR-1135
<!-- SECTION:FINAL_SUMMARY:END -->
