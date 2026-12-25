---
id: TASK-545
title: >-
  McApp card: the phone's non-report pages match their approved mocks: the
  splash and connecting screen, the lookup bottom two lines, the loading
  animation departures from Mock 10, Tracked Lots, and Account layout (RR-1101)
status: LATER
assignee: []
created_date: '2026-12-11T16:47:00Z'
updated_date: '2026-12-25T03:55:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
priority: high
type: fix
project: McIncrement
ordinal: 216210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: On 11 Dec 2026 the operator walked the phone (RR-1090) and ruled that one card holds the non-report fixes (RR-1101, MD:5982). He states the Splash, Lookup, Tracked Lots and Account mocks are approved and the Loading mock is Mock 10 (RR-0757, RR-1026). The report page is not here (RR-1100: its phone mock is still in progress). The phone must match each approved mock (RR-1090 (c)). For several items the code already equals the mock, so the first step of those items is to prove the cause, not to guess a fix.

What (today-state, then the change), in his order:
Step 0, proof first. Before any code, the operator or lane does these checks and records the result in the task:
(a) Settings > Display > Text Size on the walk phone. No text-size cap exists in the app (grep of mobile/src and mobile/app for maxFontSizeMultiplier, allowFontScaling, defaultProps, fontScale: no hits). If Text Size is above default, every page grows. Reset to default and look again at the lookup pill and legal line, the Tracked Lots title, Manage and rows, and the loading list. If that explains them, the fix is one cap in the Text component or none.
(b) Release build for the animation (W1 jerky zoom). Play it in a release build on the phone, not the bundler build. The frame loop calls setState on every frame (BuildAnimation.tsx:155) and the bundler build is slower. If it is smooth in release, W1 is closed with no code.
(c) Rebuild for the launch image (item 1). The operator rebuilds the app so ios regenerates from mobile/assets/splash-lockup.png (app.json:46). The generated native image is the 7 Dec one (finding F). If the big-logo flash is gone, item 1 is closed with no code.

1) Splash and connecting. Today the JS Opening matches the mock (table 1). The change is the rebuild above, plus task-523 AC #5 proven on the 375 simulator. If the flash remains after the rebuild, the next lead is another first-paint screen: SubscriptionLoadingGuard draws a dark full-screen spinner (mobile/src/components/paywall/SubscriptionLoadingGuard.tsx:13-19) and app/_layout.tsx:244 shows it while the profile loads. That is a dark screen, not a big logo, so it is a lead to rule out, not a fix.

2) Lookup bottom two lines. Sizes, weights, padding and spacing already equal the mock (table 2). The only measured differences: (i) the pill words ("until {date}" is extra), (ii) text colour on the estimate line (mock #8a8172, code #655f55, a deliberate AA choice, parcelSearch.ts:321 comment). Change: after step 0(a), if the sizes still look wrong, drop "until {reset}" from the pill only on his yes (Open question 1).

3) Animation. Build departures from Mock 10 (W2, W4, W5, W6, W7, the list text, and the last screen). The last screen is drawn to Mock 10's own cover (V9/loading.html:86-102, :111-113, :148), measured below, not by reference to the report page cover. A loading-only set of cover keys is added to BUILD_STAGE_LAYOUT (reportPage.ts:407-424 point at REPORT_PAGE_LAYOUT today); REPORT_PAGE_LAYOUT is not edited. RR-1102 comes later and names Mock 10's own last screen as the target, so task-510's rule of "the page cover by reference" is overridden for the loading last screen only; the report page cover is not changed by this card. (RR-1102, operator, verbatim: "The animation last screen should look like the small pages MOCK 11 - Loading ... the formatting of the final screen of the animation is correct ... Just the phone version is weird".) The ready line carries no icon: Mock 10 draws none. Change them to Mock 10 values in table 3. All inside BUILD_STAGE_LAYOUT and the host. W1 closes by step 0(b). No new loader or component (task-537's build rule, RR-1039).

4) Tracked Lots. The code already equals the mock for every size on the box rows and the Manage button (table 4). Two small measured differences remain: the title tracking (-0.01em) and the top bar shadow. Change: apply those two after step 0(a); the rest waits on his font-size check.

5) Account. Layout-only items are buildable now from data the phone already has; the rest needs a ruling or another card (tables 5 and 6). Build only the layout items.

Not in scope: the report page and its Track this lot bar and heart (RR-1099, RR-1100); the renovation animation (task-537, LATER); Notifications (task-270, LATER); a Full name edit (own Account card, RR-0918); the plan name from the server and any entitlement change (a server-contract step; own card, RR-0477); the no-plan page (task-357); refreshing the mocks themselves, including removing the bottom-right mark from Mock 10 (mock lane); the Small Pages artifact upload; the crash on lot 41 Derwyn (W10, no exception in the log; needs a device crash log); Help page reach (W21, walk setup). Anything needing the app rebuild is done by the operator.

Files: mobile/src/constants/authPage.ts, mobile/app.json, mobile/assets/splash-lockup.png, scripts/surfaces/brand-images.ts, mobile/src/constants/parcelSearch.ts, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/lotMap.ts, scripts/surfaces/_schema/static-page.json, mobile/src/components/surfaces/AccountBinding.tsx, mobile/src/components/surfaces/TrackedBinding.tsx, mobile/__tests__/openingScreens.golden.test.ts, mobile/__tests__/daylightSearchPages.golden.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/appIcon.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json (written by scripts/surfaces/emit-mobile-surfaces.mjs, which also writes the generated mobile/src/generated/surfaces/mobile_parcel_account.json), mobile/__tests__/fixtures/account.situations.json. The planner confirms each; brand-images.ts is the only writer of splash-lockup.png and is touched only if the rebuild proves the PNG itself wrong (it is not expected to be).

Dependency and size (drafter): Depends on: nothing unbuilt (tasks 499, 510, 512, 523, 531 are BUILT). Mock 10 and the Splash, Search, Tracked Lots frames are approved. Must go before task-537 (LATER), which reuses BuildAnimation.tsx and reportPage.ts (task-537 line 139). Also coordinate with task-525 and task-532, which edit reportPage.ts (report page keys; the glance keys are shared by reference, table 3 row W7). Operator action: rebuild the app (item 1). Lane label suggestion: McApp phone lane, "mcphone-pages", frontend. Size: one card is likely about 30,000 to 55,000 hand-written characters plus generated goldens; I did not measure. It could pass two review parts of 80,000 only if the loading group grows. If it does, split the loading animation group (items W2, W4, W5, W6, W7, W9, list) off first, because it is the largest and has its own proof (screenshots against Mock 10).

Open questions put to the operator on 2026-12-11, not decided on this card until he answers: the lookup pill words (drop "until {date}"); the Account plan name, Full name box, Notifications row and extra-report limit row (each needs data or another card).

Text: drafter Sonnet-Draft-PhonePages (read-only), ~/Buildo-scratch/lanes-20261211/cards/DRAFT-PHONEPAGES-handback.txt and its amendment DRAFT-PHONEPAGES-amend-handback.txt for RR-1102 (the difference tables are there); its text, not a ruling. The plan is made and reviewed before any lane.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The task records the three step-0 results: Text Size setting and before/after screenshots at default size; release-build playback of the zoom (W1); the post-rebuild splash and connecting flash (yes/no).
- [ ] #2 After the operator's rebuild, the first screen the phone shows before the JS Opening is the 8 Dec splash image (wordmark centre at y 228-322 of the 600 canvas), proven by a screenshot, and no larger-logo flash is seen on three cold starts. If not, the task names the next cause and stops (no guess).
- [ ] #3 task-523 AC #5 is proven: on the 375 simulator the wordmark baseline in the native splash and in the Connecting frame is within 1 pt.
- [ ] #4 Lookup: the pill and the legal line equal search.html:48-55 at default Text Size (a test pins the class strings: 12/16 600, py 6, px 14, mt 10, 11/15). The pill words equal the mock's only if he says yes to Open question 1.
- [ ] #5 Loading, W2: the corner mark's BLD is #b45309 (text-report-wordmark) at 800 weight, 13/16, tracking -0.03em, bottom 14, left 16 (M10:119); a test pins it.
- [ ] #6 Loading, W4: the option bubble is at the top: left 14, right 14, top 14; white at 0.92; radius 16; padding 12/16/13; width at most 300; kicker 12/16 600 tracking 0.02em; title 18/24 700 tracking -0.015em, two-line clamp; Max build line 14/22 with the number 20/24 700 (M10:120-128). Option name and Max Build leave the bottom centre.
- [ ] #7 Loading, W5: the stage and the list card have 16 px side margins at 390 (M10:48 .pmain padding 4 16 0); the stage radius is 22 (M10:52). A host layout test at 375 and 390 pins it.
- [ ] #8 Loading, W6: the by-law card is white, no border, radius 16, padding 14/14/12, width min(304, stage-32), centred, bottom 18 (M10:134-135); rows keep 26 high and the window 104 (already equal). The 3 s to 6 s frames are shown side by side with Mock 10 to the operator.
- [ ] #9 The final cover on the phone equals the table above row by row, by a test that pins the loading-only keys (wordmark 800 16/20, title 28 with line 30 and tracking -0.84 px, mark 53, grid three columns gap 12/8) and by a screenshot at 390 beside frame 11.
- [ ] #10 Loading list: every row has one fixed size, 14/20 at tracking -0.02em (13 at widths of 380 or less), no adjustsFontSizeToFit (M10:167, :303); left padding 26 on the phone; the bottom list card is fully visible under the stage at 375, 390 and 430 (screenshot).
- [ ] #11 No icon precedes the ready line (Mock 10 draws none).
- [ ] #12 Tracked Lots: the title carries tracking -0.22 px and the top bar has the --sh-1 shadow (tracked-lots.html:97, :89); the rest equals the mock by test; at default Text Size the page equals the mock by screenshot at 390.
- [ ] #13 Account layout-only items per table 5 are built and golden-tested; the rows that need data or a ruling are not drawn.
- [ ] #14 Every golden and generated file on the Files line equals its writer's output. Each commit carries red evidence and goes through the real hooks; the full suite and phone tests pass.
- [ ] #15 A converted surface whose descriptor declares the mobile platform cannot carry the placeholder word UNRESEARCHED in any config page setting: the refusal that already exists (scripts/surfaces/screen-checks.mjs SV-DESC through unresearchedCount, which counts config) is proved for a page setting by a planted-defect test that is red with the word in debounce_ms, min_query_len or lookup_stale_ms of a converted mobile descriptor and green without it, and the emitter (scripts/surfaces/emit-mobile-surfaces.mjs, converted ids only) refuses the same case unless the planner shows the screen checks always run first; draft descriptors keep the word (Spec 126:398) and the two validator tests in src/tests/surfaces/surface-conformance.logic.test.ts that pin the draft case (:1273 and :1333) are not changed; owed from task-378 and task-395 (MED, latent: no generated slice carries the word today and mobile/src/lib/sliceConfig.ts throws at module load if one did); RR-1018; its planner adds the schema, emitter and test paths to the Files line at its plan, and the line may wait long because this card's subject is matching the phone pages to their mocks.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-11 (orchestrator, records only; RR-1104, operator, verbatim: "1. changed text size to normal 2. load the right version of the app 3. where is the release build? so i can see it . Wha tis diffrent about the animation is also Not only the option name is not in the top bubble the top bubble doesn't exist.  We should also add the addition of the corner lot loading animation as well to this card.  Questions 1. Keep but reduce the size both on the mock and the phone screen 2. 5. this should be removed. Let's leave the other issues with the account page for now"). For the planner: (a) step 0 (a): he set the phone's text size to normal; what still differs after that is read from his next look. (b) The top bubble of the loading animation does not exist on the phone (the card's W4 item). (c) ADDED to this card: the corner-lot loading animation (the corner report loading mock, latest file ~/Buildo-scratch/lanes-20261209/mock-animation-corner/loading-animation-mock-v12.html, made on RR-1054 (2); no approval of v12 is on record, and RR-1090 wants the mock approved before the build). (d) Lookup pill: the words stay and the pill is made smaller, on the mock and on the phone; the new size is shown to him on the mock first. (e) Account: the monthly extra-report limit row is removed from the mock; the other Account differences are left for now, so only the layout items of the draft's table 5 stay on this card. (f) Step 0 (b) and (c): a release build with the regenerated launch image is being put on his phone (scratch lane phone-build-2).

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "2. yes"; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add"; adoption plan revision 9, Part 2): item 3 (the loading animation departures from Mock 10) is DROPPED from this card, superseded by task-564 (ADOPT.LOADER), which builds the approved phone report mock's loader. Its acceptance lines #5 to #11 stay in the text and are answered not applicable at close, citing this note. The other items stay on this card.

Dated note 2026-12-22 (Scope-Grounder-N8, RR-1238): item 3's supersession by task-564 now reads ADOPT.LOADER-2 (task-572; the loader draw, split from task-564 at registration); task-564 no longer meets it.

Dated note 2026-12-23 (Scope-Grounder-H5): item 3 is superseded by task-572 (ADOPT.LOADER-2), which draws the approved mock's loader and deletes Mock 10's last screen; its acceptance lines 5 to 11 are not applicable at this card's close, citing task-572. Undo: delete this note.
<!-- SECTION:NOTES:END -->
